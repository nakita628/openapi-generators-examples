import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(v.union([ScrapeResponseSchema, AlexandriaScrapeResponseSchema])),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({
                        examples: [
                          'Bad request. `alexandria` cannot be combined with `url`, `formats`, or other scrape options, and only recognizes `provider`, `capability`, and `options`.',
                        ],
                      }),
                    ),
                    code: v.string(),
                    chargeId: v.string(),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Payment required to access this resource.'] }),
                    ),
                    code: v.pipe(v.string(), v.metadata({ examples: ['insufficient_credits'] })),
                    chargeId: v.string(),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.string(),
                    code: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['THIRD_PARTY_DATA_TERMS_REQUIRED'] }),
                    ),
                    requiresAction: v.pipe(
                      v.object({
                        type: v.pipe(
                          v.literal('accept_terms'),
                          v.description('The action to take. Always `accept_terms`.'),
                        ),
                        terms: v.pipe(
                          v.string(),
                          v.description('The provider whose terms must be accepted.'),
                        ),
                        version: v.pipe(
                          v.string(),
                          v.description(
                            "The version of the provider's terms that must be accepted.",
                          ),
                        ),
                        url: v.pipe(
                          v.pipe(v.string(), v.url()),
                          v.description(
                            'The dashboard page where a human (an organization admin) accepts the terms. Send this URL to a person; do not accept the terms automatically.',
                          ),
                        ),
                      }),
                      v.description(
                        'Present with `THIRD_PARTY_DATA_TERMS_REQUIRED`. Tells you which provider terms an organization admin must accept before you retry this request.',
                      ),
                    ),
                    chargeId: v.string(),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.string(),
                    code: v.pipe(v.string(), v.metadata({ examples: ['unknown_provider'] })),
                    chargeId: v.string(),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.string(),
                    code: v.pipe(v.string(), v.metadata({ examples: ['duplicate_request'] })),
                    chargeId: v.pipe(
                      v.string(),
                      v.description('The charge ID of the in-flight or original request.'),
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
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    code: v.pipe(v.string(), v.metadata({ examples: ['UNKNOWN_ERROR'] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['An unexpected error occurred on the server.'] }),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.string(),
                    code: v.pipe(v.string(), v.metadata({ examples: ['request_unresolved'] })),
                    chargeId: v.pipe(
                      v.string(),
                      v.description(
                        'The charge ID of the unresolved request. Reuse the same `x-request-id` to retry; do not create a new request.',
                      ),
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
      v.intersect([
        v.object({ url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to scrape')) }),
        ScrapeOptionsSchema,
        v.object({
          zeroDataRetention: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
            ),
          ),
        }),
        v.object({
          alexandria: v.optional(
            v.pipe(
              v.union([
                AlexandriaCallSchema,
                v.pipe(v.array(AlexandriaCallSchema), v.minLength(1), v.maxLength(10)),
              ]),
              v.description(
                'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
              ),
            ),
          ),
          domainTools: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
            ),
          ),
          toolDetail: v.optional(
            v.pipe(
              v.picklist(['compact', 'summary', 'full']),
              v.description(
                'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
              ),
            ),
          ),
        }),
      ]),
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
                v.partial(
                  v.object({
                    success: v.boolean(),
                    cdpUrl: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Raw Chrome DevTools Protocol (CDP) WebSocket URL for the browser session. Use it to connect directly with Playwright, Puppeteer, or any CDP client.',
                      ),
                    ),
                    liveViewUrl: v.pipe(
                      v.nullable(v.string()),
                      v.description('Read-only live view URL for the browser session'),
                    ),
                    interactiveLiveViewUrl: v.pipe(
                      v.nullable(v.string()),
                      v.description('Interactive live view URL (viewers can control the browser)'),
                    ),
                    output: v.pipe(
                      v.nullable(v.string()),
                      v.description("AI agent's final response (only present when using prompt)"),
                    ),
                    stdout: v.pipe(
                      v.nullable(v.string()),
                      v.description('Standard output from the code execution'),
                    ),
                    result: v.pipe(
                      v.nullable(v.string()),
                      v.description('Standard output (alias for stdout)'),
                    ),
                    stderr: v.pipe(
                      v.nullable(v.string()),
                      v.description('Standard error output from the code execution'),
                    ),
                    exitCode: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Exit code of the executed process'),
                    ),
                    killed: v.pipe(
                      v.boolean(),
                      v.description('Whether the process was killed due to timeout'),
                    ),
                    error: v.pipe(
                      v.nullable(v.string()),
                      v.description('Error message if the code raised an exception'),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(v.string(), v.metadata({ examples: ['Invalid job ID format.'] })),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Payment required to access this resource.'] }),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(v.string(), v.metadata({ examples: ['Forbidden.'] })),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(v.string(), v.metadata({ examples: ['Job not found.'] })),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Browser session has been destroyed.'] }),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Failed to execute code in browser session.'] }),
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
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        code: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
          v.description('Code to execute in the scrape-bound browser sandbox'),
        ),
        language: v.pipe(
          v.optional(v.picklist(['python', 'node', 'bash']), 'node'),
          v.description(
            'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
          ),
        ),
        timeout: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)), 30),
          v.description('Execution timeout in seconds'),
        ),
        origin: v.optional(
          v.pipe(v.string(), v.description('Optional origin label used for execution telemetry')),
        ),
      }),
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
            'application/json': { schema: resolver(v.partial(v.object({ success: v.boolean() }))) },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(v.string(), v.metadata({ examples: ['Forbidden.'] })),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Browser session not found.'] }),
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
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(ScrapeResponseSchema) } },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.string(),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.string(),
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    error: v.string(),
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
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
