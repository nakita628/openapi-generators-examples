import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type(ScrapeResponseSchema).or(AlexandriaScrapeResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'boolean',
                  'error?': 'string',
                  'code?': 'string',
                  'chargeId?': 'string',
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
                type({
                  'success?': 'boolean',
                  'error?': 'string',
                  'code?': 'string',
                  'chargeId?': 'string',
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
                type({
                  'success?': 'boolean',
                  'error?': 'string',
                  'code?': 'string',
                  'requiresAction?': type({
                    type: type("'accept_terms'").describe(
                      'The action to take. Always `accept_terms`.',
                    ),
                    terms: type('string').describe('The provider whose terms must be accepted.'),
                    version: type('string').describe(
                      "The version of the provider's terms that must be accepted.",
                    ),
                    url: type('string.url').describe(
                      'The dashboard page where a human (an organization admin) accepts the terms. Send this URL to a person; do not accept the terms automatically.',
                    ),
                  }).describe(
                    'Present with `THIRD_PARTY_DATA_TERMS_REQUIRED`. Tells you which provider terms an organization admin must accept before you retry this request.',
                  ),
                  'chargeId?': 'string',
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
                type({
                  'success?': 'boolean',
                  'error?': 'string',
                  'code?': 'string',
                  'chargeId?': 'string',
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
                type({
                  'success?': 'boolean',
                  'error?': 'string',
                  'code?': 'string',
                  'chargeId?': type('string').describe(
                    'The charge ID of the in-flight or original request.',
                  ),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'success?': 'boolean', 'code?': 'string', 'error?': 'string' }),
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
                type({
                  'success?': 'boolean',
                  'error?': 'string',
                  'code?': 'string',
                  'chargeId?': type('string').describe(
                    'The charge ID of the unresolved request. Reuse the same `x-request-id` to retry; do not create a new request.',
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      type(
        type(
          type(type({ url: type('string.url').describe('The URL to scrape') })).and(
            ScrapeOptionsSchema,
          ),
        ).and(
          type({
            'zeroDataRetention?': type('boolean').describe(
              'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
            ),
          }),
        ),
      ).and(
        type({
          'alexandria?': type(AlexandriaCallSchema)
            .or(type(type(AlexandriaCallSchema).array()).and(type('1 <= unknown[] <= 10')))
            .describe(
              'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
            ),
          'domainTools?': type('boolean').describe(
            "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
          ),
          'toolDetail?': type("'compact' | 'summary' | 'full'").describe(
            'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
          ),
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
                type({
                  'success?': 'boolean',
                  'cdpUrl?': type('string | null').describe(
                    'Raw Chrome DevTools Protocol (CDP) WebSocket URL for the browser session. Use it to connect directly with Playwright, Puppeteer, or any CDP client.',
                  ),
                  'liveViewUrl?': type('string | null').describe(
                    'Read-only live view URL for the browser session',
                  ),
                  'interactiveLiveViewUrl?': type('string | null').describe(
                    'Interactive live view URL (viewers can control the browser)',
                  ),
                  'output?': type('string | null').describe(
                    "AI agent's final response (only present when using prompt)",
                  ),
                  'stdout?': type('string | null').describe(
                    'Standard output from the code execution',
                  ),
                  'result?': type('string | null').describe('Standard output (alias for stdout)'),
                  'stderr?': type('string | null').describe(
                    'Standard error output from the code execution',
                  ),
                  'exitCode?': type('number.integer | null').describe(
                    'Exit code of the executed process',
                  ),
                  'killed?': type('boolean').describe(
                    'Whether the process was killed due to timeout',
                  ),
                  'error?': type('string | null').describe(
                    'Error message if the code raised an exception',
                  ),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid job ID',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
        '404': {
          description: 'Scrape job not found',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
        '409': {
          description: 'Scrape replay context is unavailable or session could not be initialized',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
        '410': {
          description: 'Scrape browser session has already been destroyed',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
        '429': {
          description: 'Too many active browser sessions',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
        '502': {
          description: 'Failed to communicate with browser service',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
      },
    }),
    validator('param', type({ jobId: 'string.uuid' })),
    validator(
      'json',
      type({
        code: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
          )
          .describe('Code to execute in the scrape-bound browser sandbox'),
        'language?': type("'python' | 'node' | 'bash'").describe(
          'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
        ),
        'timeout?': type('number.integer >= 1 & number.integer <= 300').describe(
          'Execution timeout in seconds',
        ),
        'origin?': type('string').describe('Optional origin label used for execution telemetry'),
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
          content: { 'application/json': { schema: resolver(type({ 'success?': 'boolean' })) } },
        },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
        '404': {
          description: 'Interactive scrape browser session not found',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
      },
    }),
    validator('param', type({ jobId: 'string.uuid' })),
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
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
            },
          },
        },
      },
    }),
    validator('param', type({ jobId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
