import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ScrapeOptionsSchema,
  ScrapeResponseSchema,
  AlexandriaCallSchema,
  AlexandriaScrapeResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const scrapeHandler = new Hono()
  .post(
    '/scrape',
    describeRoute({
      summary: 'Scrape a single URL and optionally extract information using an LLM',
      operationId: 'scrapeAndExtractFromUrl',
      tags: ['Scraping'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([ScrapeResponseSchema, AlexandriaScrapeResponseSchema]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(
                      Type.String({
                        examples: [
                          'Bad request. `alexandria` cannot be combined with `url`, `formats`, or other scrape options, and only recognizes `provider`, `capability`, and `options`.',
                        ],
                      }),
                    ),
                    code: Type.Optional(Type.String()),
                    chargeId: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        '402': {
          description:
            'Payment required. Also returned as `insufficient_credits` when the team lacks the credits to execute an `alexandria` request; in that case nothing is executed.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(
                      Type.String({ examples: ['Payment required to access this resource.'] }),
                    ),
                    code: Type.Optional(Type.String({ examples: ['insufficient_credits'] })),
                    chargeId: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            'Forbidden. Returned when `alexandria` execution or `domainTools` is not enabled for the team, when zero data retention is active, or when third-party data terms have not been accepted (`THIRD_PARTY_DATA_TERMS_REQUIRED`, which includes `requiresAction`).',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String()),
                    code: Type.Optional(
                      Type.String({ examples: ['THIRD_PARTY_DATA_TERMS_REQUIRED'] }),
                    ),
                    requiresAction: Type.Optional(
                      Type.Object(
                        {
                          type: Type.Literal('accept_terms', {
                            description: 'The action to take. Always `accept_terms`.',
                          }),
                          terms: Type.String({
                            description: 'The provider whose terms must be accepted.',
                          }),
                          version: Type.String({
                            description:
                              "The version of the provider's terms that must be accepted.",
                          }),
                          url: Type.String({
                            format: 'uri',
                            description:
                              'The dashboard page where a human (an organization admin) accepts the terms. Send this URL to a person; do not accept the terms automatically.',
                          }),
                        },
                        {
                          description:
                            'Present with `THIRD_PARTY_DATA_TERMS_REQUIRED`. Tells you which provider terms an organization admin must accept before you retry this request.',
                        },
                      ),
                    ),
                    chargeId: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description:
            'Not found. Returned as `unknown_provider` when an `alexandria` call references a provider or capability that does not exist; nothing is executed.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String()),
                    code: Type.Optional(Type.String({ examples: ['unknown_provider'] })),
                    chargeId: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description:
            'Conflict. Returned as `duplicate_request` or `request_in_flight` when the same `x-request-id` is reused while the original request is still being processed or was already completed with different parameters.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String()),
                    code: Type.Optional(Type.String({ examples: ['duplicate_request'] })),
                    chargeId: Type.Optional(
                      Type.String({
                        description: 'The charge ID of the in-flight or original request.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({
                        examples: ['Request rate limit exceeded. Please wait and try again later.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    code: Type.Optional(Type.String({ examples: ['UNKNOWN_ERROR'] })),
                    error: Type.Optional(
                      Type.String({ examples: ['An unexpected error occurred on the server.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '503': {
          description:
            'Service unavailable. Returned as `request_unresolved` when the outcome of an in-flight `alexandria` request with this `x-request-id` could not be determined — keep the same `x-request-id` and retry rather than issuing a new request. Also returned as `billing_unavailable` when credits could not be charged.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String()),
                    code: Type.Optional(Type.String({ examples: ['request_unresolved'] })),
                    chargeId: Type.Optional(
                      Type.String({
                        description:
                          'The charge ID of the unresolved request. Reuse the same `x-request-id` to retry; do not create a new request.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Intersect([
          Type.Object({ url: Type.String({ format: 'uri', description: 'The URL to scrape' }) }),
          ScrapeOptionsSchema,
          Type.Object({
            zeroDataRetention: Type.Optional(
              Type.Boolean({
                description:
                  'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
                default: false,
              }),
            ),
          }),
          Type.Object({
            alexandria: Type.Optional(
              Type.Union(
                [
                  AlexandriaCallSchema,
                  Type.Array(AlexandriaCallSchema, { minItems: 1, maxItems: 10 }),
                ],
                {
                  description:
                    'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
                },
              ),
            ),
            domainTools: Type.Optional(
              Type.Boolean({
                description:
                  "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
                default: false,
              }),
            ),
            toolDetail: Type.Optional(
              Type.Union([Type.Literal('compact'), Type.Literal('summary'), Type.Literal('full')], {
                description:
                  'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
              }),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrape/:jobId/interact',
    describeRoute({
      summary: 'Interact with the browser session associated with a scrape job',
      operationId: 'interactWithScrapeBrowserSession',
      tags: ['Scraping'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Code executed successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    cdpUrl: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Raw Chrome DevTools Protocol (CDP) WebSocket URL for the browser session. Use it to connect directly with Playwright, Puppeteer, or any CDP client.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    liveViewUrl: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'Read-only live view URL for the browser session',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    interactiveLiveViewUrl: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Interactive live view URL (viewers can control the browser)',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    output: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: "AI agent's final response (only present when using prompt)",
                        }),
                        Type.Null(),
                      ]),
                    ),
                    stdout: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Standard output from the code execution' }),
                        Type.Null(),
                      ]),
                    ),
                    result: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Standard output (alias for stdout)' }),
                        Type.Null(),
                      ]),
                    ),
                    stderr: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'Standard error output from the code execution',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    exitCode: Type.Optional(
                      Type.Union([
                        Type.Integer({ description: 'Exit code of the executed process' }),
                        Type.Null(),
                      ]),
                    ),
                    killed: Type.Optional(
                      Type.Boolean({
                        description: 'Whether the process was killed due to timeout',
                      }),
                    ),
                    error: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'Error message if the code raised an exception',
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid job ID',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String({ examples: ['Invalid job ID format.'] })),
                  }),
                ),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(
                      Type.String({ examples: ['Payment required to access this resource.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String({ examples: ['Forbidden.'] })),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Scrape job not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String({ examples: ['Job not found.'] })),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description: 'Scrape replay context is unavailable or session could not be initialized',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(
                      Type.String({
                        examples: [
                          'Replay context is unavailable for this scrape job. Please rerun the scrape.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '410': {
          description: 'Scrape browser session has already been destroyed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(
                      Type.String({ examples: ['Browser session has been destroyed.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description: 'Too many active browser sessions',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(
                      Type.String({
                        examples: [
                          'You have reached the maximum number of active browser sessions.',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '502': {
          description: 'Failed to communicate with browser service',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(
                      Type.String({ examples: ['Failed to execute code in browser session.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          code: Type.String({
            minLength: 1,
            maxLength: 100000,
            description: 'Code to execute in the scrape-bound browser sandbox',
          }),
          language: Type.Optional(
            Type.Union([Type.Literal('python'), Type.Literal('node'), Type.Literal('bash')], {
              description:
                'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
              default: 'node',
            }),
          ),
          timeout: Type.Optional(
            Type.Integer({
              minimum: 1,
              maximum: 300,
              description: 'Execution timeout in seconds',
              default: 30,
            }),
          ),
          origin: Type.Optional(
            Type.String({ description: 'Optional origin label used for execution telemetry' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scrape/:jobId/interact',
    describeRoute({
      summary: 'Stop the interactive browser session associated with a scrape job',
      operationId: 'stopInteractiveScrapeBrowserSession',
      tags: ['Scraping'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Interactive scrape browser session stopped successfully',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String({ examples: ['Forbidden.'] })),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Interactive scrape browser session not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String({ examples: ['Browser session not found.'] })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrape/:jobId',
    describeRoute({
      summary: 'Get the status of a scrape job',
      operationId: 'getScrapeStatus',
      tags: ['Scraping'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Scrape job status',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ScrapeResponseSchema)) },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(Type.String()),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
