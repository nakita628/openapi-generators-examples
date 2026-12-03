import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ScrapeOptionsSchema,
  ScrapeResponseSchema,
  AlexandriaCallSchema,
  AlexandriaScrapeResponseSchema,
} from '../components'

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
                Schema.toStandardSchemaV1(
                  Schema.Union([ScrapeResponseSchema, AlexandriaScrapeResponseSchema]),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'Bad request. `alexandria` cannot be combined with `url`, `formats`, or other scrape options, and only recognizes `provider`, `capability`, and `options`.',
                        ],
                      }),
                    ),
                    code: Schema.optionalKey(Schema.String),
                    chargeId: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Payment required to access this resource.'],
                      }),
                    ),
                    code: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['insufficient_credits'] }),
                    ),
                    chargeId: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(Schema.String),
                    code: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['THIRD_PARTY_DATA_TERMS_REQUIRED'],
                      }),
                    ),
                    requiresAction: Schema.optionalKey(
                      Schema.Struct({
                        type: Schema.Literal('accept_terms').annotate({
                          description: 'The action to take. Always `accept_terms`.',
                        }),
                        terms: Schema.String.annotate({
                          description: 'The provider whose terms must be accepted.',
                        }),
                        version: Schema.String.annotate({
                          description: "The version of the provider's terms that must be accepted.",
                        }),
                        url: Schema.String.check(
                          Schema.makeFilter((input) => URL.canParse(input)),
                        ).annotate({
                          description:
                            'The dashboard page where a human (an organization admin) accepts the terms. Send this URL to a person; do not accept the terms automatically.',
                        }),
                      }).annotate({
                        description:
                          'Present with `THIRD_PARTY_DATA_TERMS_REQUIRED`. Tells you which provider terms an organization admin must accept before you retry this request.',
                      }),
                    ),
                    chargeId: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(Schema.String),
                    code: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['unknown_provider'] }),
                    ),
                    chargeId: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(Schema.String),
                    code: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['duplicate_request'] }),
                    ),
                    chargeId: Schema.optionalKey(
                      Schema.String.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'Request rate limit exceeded. Please wait and try again later.',
                        ],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    code: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['UNKNOWN_ERROR'] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['An unexpected error occurred on the server.'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(Schema.String),
                    code: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['request_unresolved'] }),
                    ),
                    chargeId: Schema.optionalKey(
                      Schema.String.annotate({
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
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL to scrape',
            }),
          })
          const M1 = ScrapeOptionsSchema
          const M2 = Schema.Struct({
            zeroDataRetention: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
            }),
          })
          const M3 = Schema.Struct({
            alexandria: Schema.optionalKey(
              Schema.Union([
                AlexandriaCallSchema,
                Schema.Array(AlexandriaCallSchema).check(
                  Schema.isMinLength(1),
                  Schema.isMaxLength(10),
                ),
              ]).annotate({
                description:
                  'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
              }),
            ),
            domainTools: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
            }),
            toolDetail: Schema.optionalKey(
              Schema.Literals(['compact', 'summary', 'full']).annotate({
                description:
                  'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
              }),
            ),
          })
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
            Schema.is(M0)(input) &&
            Schema.is(M1)(input) &&
            Schema.is(M2)(input) &&
            Schema.is(M3)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                  Schema.decodeUnknownEffect(M3)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    cdpUrl: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Raw Chrome DevTools Protocol (CDP) WebSocket URL for the browser session. Use it to connect directly with Playwright, Puppeteer, or any CDP client.',
                      }),
                    ),
                    liveViewUrl: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Read-only live view URL for the browser session',
                      }),
                    ),
                    interactiveLiveViewUrl: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Interactive live view URL (viewers can control the browser)',
                      }),
                    ),
                    output: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: "AI agent's final response (only present when using prompt)",
                      }),
                    ),
                    stdout: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Standard output from the code execution',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Standard output (alias for stdout)',
                      }),
                    ),
                    stderr: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Standard error output from the code execution',
                      }),
                    ),
                    exitCode: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description: 'Exit code of the executed process',
                      }),
                    ),
                    killed: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the process was killed due to timeout',
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Error message if the code raised an exception',
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Invalid job ID format.'] }),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Payment required to access this resource.'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Forbidden.'] }),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Job not found.'] }),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Browser session has been destroyed.'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Failed to execute code in browser session.'],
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
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100000, {
              expected: 'a string of at most 100000 characters',
            }),
          ).annotate({ description: 'Code to execute in the scrape-bound browser sandbox' }),
          language: Schema.Literals(['python', 'node', 'bash'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('node')))
            .annotate({
              description:
                'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
            }),
          timeout: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(300),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
            .annotate({ description: 'Execution timeout in seconds' }),
          origin: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional origin label used for execution telemetry',
            }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Forbidden.'] }),
                    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Browser session not found.'],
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
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScrapeResponseSchema)),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
