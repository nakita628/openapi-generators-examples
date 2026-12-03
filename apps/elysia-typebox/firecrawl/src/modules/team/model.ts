import { t, type UnwrapSchema } from 'elysia'

export const TeamModel = {
  getCreditUsageResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    data: t.Optional(
      t.Object({
        remainingCredits: t.Optional(
          t.Number({ example: 1000, description: 'Number of credits remaining for the team' }),
        ),
        planCredits: t.Optional(
          t.Number({
            example: 500000,
            description:
              'Number of credits in the plan. This does not include coupon credits or credits added by pay-as-you-go.',
          }),
        ),
        billingPeriodStart: t.Optional(
          t.Union([
            t.Date({
              example: '2025-01-01T00:00:00Z',
              description: 'Start date of the current billing period.',
            }),
            t.Null(),
          ]),
        ),
        billingPeriodEnd: t.Optional(
          t.Union([
            t.Date({
              example: '2025-01-31T23:59:59Z',
              description: 'End date of the current billing period.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
  }),
  getCreditUsageResponse404: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Could not find credit usage information' })),
  }),
  getCreditUsageResponse500: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Internal server error while fetching credit usage' })),
  }),
  getHistoricalCreditUsageQuery: t.Object({ byApiKey: t.Optional(t.Boolean({ default: false })) }),
  getHistoricalCreditUsageResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    periods: t.Optional(
      t.Array(
        t.Object({
          startDate: t.Optional(
            t.Date({
              example: '2025-01-01T00:00:00Z',
              description: 'Start date of the billing period',
            }),
          ),
          endDate: t.Optional(
            t.Date({
              example: '2025-01-31T23:59:59Z',
              description: 'End date of the billing period',
            }),
          ),
          apiKey: t.Optional(
            t.Union([
              t.String({
                description:
                  'Name of the API key used for the billing period. null if byApiKey is false (default)',
              }),
              t.Null(),
            ]),
          ),
          totalCredits: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1000,
              description: 'Total number of credits used in the billing period',
            }),
          ),
        }),
      ),
    ),
  }),
  getHistoricalCreditUsageResponse500: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.String({ example: 'Internal server error while fetching historical credit usage' }),
    ),
  }),
  getTokenUsageResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    data: t.Optional(
      t.Object({
        remainingTokens: t.Optional(
          t.Number({ example: 1000, description: 'Number of tokens remaining for the team' }),
        ),
        planTokens: t.Optional(
          t.Number({
            example: 500000,
            description: 'Number of tokens in the plan. This does not include coupon tokens.',
          }),
        ),
        billingPeriodStart: t.Optional(
          t.Union([
            t.Date({
              example: '2025-01-01T00:00:00Z',
              description: 'Start date of the current billing period.',
            }),
            t.Null(),
          ]),
        ),
        billingPeriodEnd: t.Optional(
          t.Union([
            t.Date({
              example: '2025-01-31T23:59:59Z',
              description: 'End date of the current billing period.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
  }),
  getTokenUsageResponse404: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Could not find token usage information' })),
  }),
  getTokenUsageResponse500: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'Internal server error while fetching token usage' })),
  }),
  getHistoricalTokenUsageQuery: t.Object({ byApiKey: t.Optional(t.Boolean({ default: false })) }),
  getHistoricalTokenUsageResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    periods: t.Optional(
      t.Array(
        t.Object({
          startDate: t.Optional(
            t.Date({
              example: '2025-01-01T00:00:00Z',
              description: 'Start date of the billing period',
            }),
          ),
          endDate: t.Optional(
            t.Date({
              example: '2025-01-31T23:59:59Z',
              description: 'End date of the billing period',
            }),
          ),
          apiKey: t.Optional(
            t.Union([
              t.String({
                description:
                  'Name of the API key used for the billing period. null if byApiKey is false (default)',
              }),
              t.Null(),
            ]),
          ),
          totalTokens: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1000,
              description: 'Total number of tokens used in the billing period',
            }),
          ),
        }),
      ),
    ),
  }),
  getHistoricalTokenUsageResponse500: t.Object({
    success: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(
      t.String({ example: 'Internal server error while fetching historical token usage' }),
    ),
  }),
  getQueueStatusResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    jobsInQueue: t.Optional(t.Number({ description: 'Number of jobs currently in your queue' })),
    activeJobsInQueue: t.Optional(t.Number({ description: 'Number of jobs currently active' })),
    waitingJobsInQueue: t.Optional(t.Number({ description: 'Number of jobs currently waiting' })),
    maxConcurrency: t.Optional(
      t.Number({ description: 'Maximum number of concurrent active jobs based on your plan' }),
    ),
    mostRecentSuccess: t.Optional(
      t.Union([t.Date({ description: 'Timestamp of the most recent successful job' }), t.Null()]),
    ),
  }),
  getActivityQuery: t.Object({
    endpoint: t.Optional(
      t.UnionEnum(
        [
          'scrape',
          'crawl',
          'batch_scrape',
          'search',
          'extract',
          'llmstxt',
          'deep_research',
          'map',
          'agent',
          'browser',
          'interact',
        ],
        { default: undefined },
      ),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    cursor: t.Optional(t.String()),
  }),
  getActivityResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    data: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({
              description:
                'The job ID. Use this with the corresponding GET endpoint to retrieve results.',
            }),
          ),
          endpoint: t.Optional(
            t.UnionEnum(
              [
                'scrape',
                'crawl',
                'batch_scrape',
                'search',
                'extract',
                'llmstxt',
                'deep_research',
                'map',
                'agent',
                'browser',
                'interact',
              ],
              { description: 'The endpoint used for this job', default: undefined },
            ),
          ),
          api_version: t.Optional(
            t.String({ example: 'v1', description: 'The API version used for this request' }),
          ),
          created_at: t.Optional(t.Date({ description: 'When the job was created' })),
          target: t.Optional(
            t.Union([t.String({ description: 'The URL or query that was submitted' }), t.Null()]),
          ),
        }),
      ),
    ),
    cursor: t.Optional(
      t.Union([
        t.String({
          description: 'Cursor to use for the next page. Null if there are no more results.',
        }),
        t.Null(),
      ]),
    ),
    has_more: t.Optional(t.Boolean({ description: 'Whether there are more results available' })),
  }),
  getThreatProtectionResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    data: t.Optional(
      t.Object({
        mode: t.Optional(
          t.UnionEnum(['off', 'normal'], {
            example: 'normal',
            description:
              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
            default: undefined,
          }),
        ),
        riskScoreThreshold: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 100,
            example: 75,
            description:
              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
          }),
        ),
        blacklist: t.Optional(
          t.Array(t.String(), {
            example: ['*.risky.example'],
            description:
              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
          }),
        ),
        whitelist: t.Optional(
          t.Array(t.String(), {
            example: ['*.trusted.example'],
            description: 'Exact domains or globs always allowed. Wins over every other rule.',
          }),
        ),
        blockedTlds: t.Optional(
          t.Array(t.String(), {
            example: ['zip'],
            description: 'Top-level domains to block outright, lowercase without a leading dot.',
          }),
        ),
        failurePolicy: t.Optional(
          t.UnionEnum(['open', 'closed'], {
            example: 'closed',
            description:
              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
            default: undefined,
          }),
        ),
        allowRequestOverrides: t.Optional(
          t.Boolean({
            example: true,
            description:
              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
          }),
        ),
        configured: t.Optional(
          t.Boolean({
            example: true,
            description: 'Whether the organization has saved a policy (vs. serving defaults).',
          }),
        ),
        updatedAt: t.Optional(t.Union([t.Date(), t.Null()])),
      }),
    ),
  }),
  updateThreatProtectionBody: t.Object({
    mode: t.UnionEnum(['off', 'normal'], {
      example: 'normal',
      description:
        'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
      default: undefined,
    }),
    riskScoreThreshold: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        example: 75,
        description:
          'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
      }),
    ),
    blacklist: t.Optional(
      t.Array(t.String(), {
        example: ['*.risky.example'],
        description:
          'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
      }),
    ),
    whitelist: t.Optional(
      t.Array(t.String(), {
        example: ['*.trusted.example'],
        description: 'Exact domains or globs always allowed. Wins over every other rule.',
      }),
    ),
    blockedTlds: t.Optional(
      t.Array(t.String(), {
        example: ['zip'],
        description: 'Top-level domains to block outright, lowercase without a leading dot.',
      }),
    ),
    failurePolicy: t.Optional(
      t.UnionEnum(['open', 'closed'], {
        example: 'closed',
        description:
          'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
        default: undefined,
      }),
    ),
    allowRequestOverrides: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
      }),
    ),
  }),
  updateThreatProtectionResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
    data: t.Optional(
      t.Object({
        mode: t.Optional(
          t.UnionEnum(['off', 'normal'], {
            example: 'normal',
            description:
              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
            default: undefined,
          }),
        ),
        riskScoreThreshold: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 100,
            example: 75,
            description:
              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
          }),
        ),
        blacklist: t.Optional(
          t.Array(t.String(), {
            example: ['*.risky.example'],
            description:
              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
          }),
        ),
        whitelist: t.Optional(
          t.Array(t.String(), {
            example: ['*.trusted.example'],
            description: 'Exact domains or globs always allowed. Wins over every other rule.',
          }),
        ),
        blockedTlds: t.Optional(
          t.Array(t.String(), {
            example: ['zip'],
            description: 'Top-level domains to block outright, lowercase without a leading dot.',
          }),
        ),
        failurePolicy: t.Optional(
          t.UnionEnum(['open', 'closed'], {
            example: 'closed',
            description:
              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
            default: undefined,
          }),
        ),
        allowRequestOverrides: t.Optional(
          t.Boolean({
            example: true,
            description:
              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
          }),
        ),
        configured: t.Optional(
          t.Boolean({
            example: true,
            description: 'Whether the organization has saved a policy (vs. serving defaults).',
          }),
        ),
        updatedAt: t.Optional(t.Union([t.Date(), t.Null()])),
      }),
    ),
  }),
} as const

export type TeamModel = { [k in keyof typeof TeamModel]: UnwrapSchema<(typeof TeamModel)[k]> }
