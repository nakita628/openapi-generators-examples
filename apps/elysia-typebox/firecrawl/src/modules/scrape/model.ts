import { t, type UnwrapSchema } from 'elysia'
import {
  AlexandriaCallSchema,
  AlexandriaScrapeResponseSchema,
  ScrapeOptionsSchema,
  ScrapeResponseSchema,
} from '../../components/schemas'

export const ScrapeModel = {
  scrapeAndExtractFromUrlBody: t.Intersect([
    t.Object({ url: t.String({ format: 'uri', description: 'The URL to scrape' }) }),
    ScrapeOptionsSchema,
    t.Object({
      zeroDataRetention: t.Optional(
        t.Boolean({
          description:
            'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
          default: false,
        }),
      ),
    }),
    t.Object({
      alexandria: t.Optional(
        t.Union(
          [AlexandriaCallSchema, t.Array(AlexandriaCallSchema, { minItems: 1, maxItems: 10 })],
          {
            description:
              'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
          },
        ),
      ),
      domainTools: t.Optional(
        t.Boolean({
          description:
            "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
          default: false,
        }),
      ),
      toolDetail: t.Optional(
        t.UnionEnum(['compact', 'summary', 'full'], {
          description:
            'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
          default: undefined,
        }),
      ),
    }),
  ]),
  scrapeAndExtractFromUrlResponse200: t.Union([
    ScrapeResponseSchema,
    AlexandriaScrapeResponseSchema,
  ]),
  scrapeAndExtractFromUrlResponse400: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.String({
        example:
          'Bad request. `alexandria` cannot be combined with `url`, `formats`, or other scrape options, and only recognizes `provider`, `capability`, and `options`.',
      }),
    ),
    code: t.Optional(t.String()),
    chargeId: t.Optional(t.String()),
  }),
  scrapeAndExtractFromUrlResponse402: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
    code: t.Optional(t.String({ example: 'insufficient_credits' })),
    chargeId: t.Optional(t.String()),
  }),
  scrapeAndExtractFromUrlResponse403: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String()),
    code: t.Optional(t.String({ example: 'THIRD_PARTY_DATA_TERMS_REQUIRED' })),
    requiresAction: t.Optional(
      t.Object(
        {
          type: t.Literal('accept_terms', {
            description: 'The action to take. Always `accept_terms`.',
          }),
          terms: t.String({ description: 'The provider whose terms must be accepted.' }),
          version: t.String({
            description: "The version of the provider's terms that must be accepted.",
          }),
          url: t.String({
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
    chargeId: t.Optional(t.String()),
  }),
  scrapeAndExtractFromUrlResponse404: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String()),
    code: t.Optional(t.String({ example: 'unknown_provider' })),
    chargeId: t.Optional(t.String()),
  }),
  scrapeAndExtractFromUrlResponse409: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String()),
    code: t.Optional(t.String({ example: 'duplicate_request' })),
    chargeId: t.Optional(
      t.String({ description: 'The charge ID of the in-flight or original request.' }),
    ),
  }),
  scrapeAndExtractFromUrlResponse429: t.Object({
    error: t.Optional(
      t.String({ example: 'Request rate limit exceeded. Please wait and try again later.' }),
    ),
  }),
  scrapeAndExtractFromUrlResponse500: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    code: t.Optional(t.String({ example: 'UNKNOWN_ERROR' })),
    error: t.Optional(t.String({ example: 'An unexpected error occurred on the server.' })),
  }),
  scrapeAndExtractFromUrlResponse503: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String()),
    code: t.Optional(t.String({ example: 'request_unresolved' })),
    chargeId: t.Optional(
      t.String({
        description:
          'The charge ID of the unresolved request. Reuse the same `x-request-id` to retry; do not create a new request.',
      }),
    ),
  }),
  interactWithScrapeBrowserSessionParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  interactWithScrapeBrowserSessionBody: t.Object({
    code: t.String({
      minLength: 1,
      maxLength: 100000,
      description: 'Code to execute in the scrape-bound browser sandbox',
    }),
    language: t.Optional(
      t.UnionEnum(['python', 'node', 'bash'], {
        description:
          'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
        default: 'node',
      }),
    ),
    timeout: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 300,
        description: 'Execution timeout in seconds',
        default: 30,
      }),
    ),
    origin: t.Optional(
      t.String({ description: 'Optional origin label used for execution telemetry' }),
    ),
  }),
  interactWithScrapeBrowserSessionResponse200: t.Object({
    success: t.Optional(t.Boolean()),
    cdpUrl: t.Optional(
      t.Union([
        t.String({
          description:
            'Raw Chrome DevTools Protocol (CDP) WebSocket URL for the browser session. Use it to connect directly with Playwright, Puppeteer, or any CDP client.',
        }),
        t.Null(),
      ]),
    ),
    liveViewUrl: t.Optional(
      t.Union([
        t.String({ description: 'Read-only live view URL for the browser session' }),
        t.Null(),
      ]),
    ),
    interactiveLiveViewUrl: t.Optional(
      t.Union([
        t.String({ description: 'Interactive live view URL (viewers can control the browser)' }),
        t.Null(),
      ]),
    ),
    output: t.Optional(
      t.Union([
        t.String({ description: "AI agent's final response (only present when using prompt)" }),
        t.Null(),
      ]),
    ),
    stdout: t.Optional(
      t.Union([t.String({ description: 'Standard output from the code execution' }), t.Null()]),
    ),
    result: t.Optional(
      t.Union([t.String({ description: 'Standard output (alias for stdout)' }), t.Null()]),
    ),
    stderr: t.Optional(
      t.Union([
        t.String({ description: 'Standard error output from the code execution' }),
        t.Null(),
      ]),
    ),
    exitCode: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Exit code of the executed process' }),
        t.Null(),
      ]),
    ),
    killed: t.Optional(t.Boolean({ description: 'Whether the process was killed due to timeout' })),
    error: t.Optional(
      t.Union([
        t.String({ description: 'Error message if the code raised an exception' }),
        t.Null(),
      ]),
    ),
  }),
  interactWithScrapeBrowserSessionResponse400: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Invalid job ID format.' })),
  }),
  interactWithScrapeBrowserSessionResponse402: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Payment required to access this resource.' })),
  }),
  interactWithScrapeBrowserSessionResponse403: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Forbidden.' })),
  }),
  interactWithScrapeBrowserSessionResponse404: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Job not found.' })),
  }),
  interactWithScrapeBrowserSessionResponse409: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.String({
        example: 'Replay context is unavailable for this scrape job. Please rerun the scrape.',
      }),
    ),
  }),
  interactWithScrapeBrowserSessionResponse410: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Browser session has been destroyed.' })),
  }),
  interactWithScrapeBrowserSessionResponse429: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.String({ example: 'You have reached the maximum number of active browser sessions.' }),
    ),
  }),
  interactWithScrapeBrowserSessionResponse502: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Failed to execute code in browser session.' })),
  }),
  stopInteractiveScrapeBrowserSessionParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  stopInteractiveScrapeBrowserSessionResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  stopInteractiveScrapeBrowserSessionResponse403: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Forbidden.' })),
  }),
  stopInteractiveScrapeBrowserSessionResponse404: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Browser session not found.' })),
  }),
  getScrapeStatusParams: t.Object({ jobId: t.String({ format: 'uuid' }) }),
  getScrapeStatusResponse402: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String()),
  }),
  getScrapeStatusResponse429: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String()),
  }),
  getScrapeStatusResponse500: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String()),
  }),
} as const

export type ScrapeModel = { [k in keyof typeof ScrapeModel]: UnwrapSchema<(typeof ScrapeModel)[k]> }
