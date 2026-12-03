import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(z.xor([ScrapeResponseSchema, AlexandriaScrapeResponseSchema])),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({
                      examples: [
                        'Bad request. `alexandria` cannot be combined with `url`, `formats`, or other scrape options, and only recognizes `provider`, `capability`, and `options`.',
                      ],
                    })
                    .exactOptional(),
                  code: z.string().exactOptional(),
                  chargeId: z.string().exactOptional(),
                }),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                  code: z
                    .string()
                    .meta({ examples: ['insufficient_credits'] })
                    .exactOptional(),
                  chargeId: z.string().exactOptional(),
                }),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z.string().exactOptional(),
                  code: z
                    .string()
                    .meta({ examples: ['THIRD_PARTY_DATA_TERMS_REQUIRED'] })
                    .exactOptional(),
                  requiresAction: z
                    .object({
                      type: z
                        .literal('accept_terms')
                        .meta({ description: 'The action to take. Always `accept_terms`.' }),
                      terms: z
                        .string()
                        .meta({ description: 'The provider whose terms must be accepted.' }),
                      version: z
                        .string()
                        .meta({
                          description: "The version of the provider's terms that must be accepted.",
                        }),
                      url: z
                        .url()
                        .meta({
                          description:
                            'The dashboard page where a human (an organization admin) accepts the terms. Send this URL to a person; do not accept the terms automatically.',
                        }),
                    })
                    .meta({
                      description:
                        'Present with `THIRD_PARTY_DATA_TERMS_REQUIRED`. Tells you which provider terms an organization admin must accept before you retry this request.',
                    })
                    .exactOptional(),
                  chargeId: z.string().exactOptional(),
                }),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z.string().exactOptional(),
                  code: z
                    .string()
                    .meta({ examples: ['unknown_provider'] })
                    .exactOptional(),
                  chargeId: z.string().exactOptional(),
                }),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z.string().exactOptional(),
                  code: z
                    .string()
                    .meta({ examples: ['duplicate_request'] })
                    .exactOptional(),
                  chargeId: z
                    .string()
                    .meta({ description: 'The charge ID of the in-flight or original request.' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({
                      examples: ['Request rate limit exceeded. Please wait and try again later.'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  code: z
                    .string()
                    .meta({ examples: ['UNKNOWN_ERROR'] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['An unexpected error occurred on the server.'] })
                    .exactOptional(),
                }),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z.string().exactOptional(),
                  code: z
                    .string()
                    .meta({ examples: ['request_unresolved'] })
                    .exactOptional(),
                  chargeId: z
                    .string()
                    .meta({
                      description:
                        'The charge ID of the unresolved request. Reuse the same `x-request-id` to retry; do not create a new request.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.intersection(
        z.intersection(
          z.intersection(
            z.object({ url: z.url().meta({ description: 'The URL to scrape' }) }),
            ScrapeOptionsSchema,
          ),
          z.object({
            zeroDataRetention: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
              })
              .exactOptional(),
          }),
        ),
        z.object({
          alexandria: z
            .xor([AlexandriaCallSchema, z.array(AlexandriaCallSchema).min(1).max(10)])
            .meta({
              description:
                'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
            })
            .exactOptional(),
          domainTools: z
            .boolean()
            .default(false)
            .meta({
              description:
                "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
            })
            .exactOptional(),
          toolDetail: z
            .enum(['compact', 'summary', 'full'])
            .meta({
              description:
                'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
            })
            .exactOptional(),
        }),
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
                z.object({
                  success: z.boolean().exactOptional(),
                  cdpUrl: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Raw Chrome DevTools Protocol (CDP) WebSocket URL for the browser session. Use it to connect directly with Playwright, Puppeteer, or any CDP client.',
                    })
                    .exactOptional(),
                  liveViewUrl: z
                    .string()
                    .nullable()
                    .meta({ description: 'Read-only live view URL for the browser session' })
                    .exactOptional(),
                  interactiveLiveViewUrl: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Interactive live view URL (viewers can control the browser)',
                    })
                    .exactOptional(),
                  output: z
                    .string()
                    .nullable()
                    .meta({
                      description: "AI agent's final response (only present when using prompt)",
                    })
                    .exactOptional(),
                  stdout: z
                    .string()
                    .nullable()
                    .meta({ description: 'Standard output from the code execution' })
                    .exactOptional(),
                  result: z
                    .string()
                    .nullable()
                    .meta({ description: 'Standard output (alias for stdout)' })
                    .exactOptional(),
                  stderr: z
                    .string()
                    .nullable()
                    .meta({ description: 'Standard error output from the code execution' })
                    .exactOptional(),
                  exitCode: z
                    .int()
                    .nullable()
                    .meta({ description: 'Exit code of the executed process' })
                    .exactOptional(),
                  killed: z
                    .boolean()
                    .meta({ description: 'Whether the process was killed due to timeout' })
                    .exactOptional(),
                  error: z
                    .string()
                    .nullable()
                    .meta({ description: 'Error message if the code raised an exception' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid job ID',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Invalid job ID format.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Forbidden.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Scrape job not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Job not found.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '409': {
          description: 'Scrape replay context is unavailable or session could not be initialized',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({
                      examples: [
                        'Replay context is unavailable for this scrape job. Please rerun the scrape.',
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '410': {
          description: 'Scrape browser session has already been destroyed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Browser session has been destroyed.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'Too many active browser sessions',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({
                      examples: ['You have reached the maximum number of active browser sessions.'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '502': {
          description: 'Failed to communicate with browser service',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Failed to execute code in browser session.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ jobId: z.uuid() })),
    validator(
      'json',
      z.object({
        code: z
          .string()
          .min(1)
          .max(100000)
          .meta({ description: 'Code to execute in the scrape-bound browser sandbox' }),
        language: z
          .enum(['python', 'node', 'bash'])
          .default('node')
          .meta({
            description:
              'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
          })
          .exactOptional(),
        timeout: z
          .int()
          .min(1)
          .max(300)
          .default(30)
          .meta({ description: 'Execution timeout in seconds' })
          .exactOptional(),
        origin: z
          .string()
          .meta({ description: 'Optional origin label used for execution telemetry' })
          .exactOptional(),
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
            'application/json': {
              schema: resolver(z.object({ success: z.boolean().exactOptional() })),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Forbidden.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Interactive scrape browser session not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ examples: ['Browser session not found.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ jobId: z.uuid() })),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z.string().exactOptional(),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z.string().exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [false] })
                    .exactOptional(),
                  error: z.string().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ jobId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
