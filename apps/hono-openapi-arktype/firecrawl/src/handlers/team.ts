import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const teamHandler = new Hono()
  .get(
    '/team/credit-usage',
    describeRoute({
      summary: 'Get remaining credits for the authenticated team',
      operationId: 'getCreditUsage',
      tags: ['Billing'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'boolean',
                  'data?': type({
                    'remainingCredits?': type('number').describe(
                      'Number of credits remaining for the team',
                    ),
                    'planCredits?': type('number').describe(
                      'Number of credits in the plan. This does not include coupon credits or credits added by pay-as-you-go.',
                    ),
                    'billingPeriodStart?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    )
                      .or('null')
                      .describe('Start date of the current billing period.'),
                    'billingPeriodEnd?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    )
                      .or('null')
                      .describe('End date of the current billing period.'),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Credit usage information not found',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/credit-usage/historical',
    describeRoute({
      summary: 'Get historical credit usage for the authenticated team',
      operationId: 'getHistoricalCreditUsage',
      tags: ['Billing'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'boolean',
                  'periods?': type(
                    type({
                      'startDate?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Start date of the billing period'),
                      'endDate?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('End date of the billing period'),
                      'apiKey?': type('string | null').describe(
                        'Name of the API key used for the billing period. null if byApiKey is false (default)',
                      ),
                      'totalCredits?': type('number.integer').describe(
                        'Total number of credits used in the billing period',
                      ),
                    }),
                  ).array(),
                }),
              ),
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
    validator(
      'query',
      type({
        'byApiKey?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/token-usage',
    describeRoute({
      summary: 'Get remaining tokens for the authenticated team (Extract only)',
      operationId: 'getTokenUsage',
      tags: ['Billing'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'boolean',
                  'data?': type({
                    'remainingTokens?': type('number').describe(
                      'Number of tokens remaining for the team',
                    ),
                    'planTokens?': type('number').describe(
                      'Number of tokens in the plan. This does not include coupon tokens.',
                    ),
                    'billingPeriodStart?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    )
                      .or('null')
                      .describe('Start date of the current billing period.'),
                    'billingPeriodEnd?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    )
                      .or('null')
                      .describe('End date of the current billing period.'),
                  }),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Token usage information not found',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/token-usage/historical',
    describeRoute({
      summary: 'Get historical token usage for the authenticated team (Extract only)',
      operationId: 'getHistoricalTokenUsage',
      tags: ['Billing'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'boolean',
                  'periods?': type(
                    type({
                      'startDate?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Start date of the billing period'),
                      'endDate?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('End date of the billing period'),
                      'apiKey?': type('string | null').describe(
                        'Name of the API key used for the billing period. null if byApiKey is false (default)',
                      ),
                      'totalTokens?': type('number.integer').describe(
                        'Total number of tokens used in the billing period',
                      ),
                    }),
                  ).array(),
                }),
              ),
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
    validator(
      'query',
      type({
        'byApiKey?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/queue-status',
    describeRoute({
      summary: "Metrics about your team's scrape queue",
      operationId: 'getQueueStatus',
      tags: ['Miscellaneous'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'boolean',
                  'jobsInQueue?': type('number').describe('Number of jobs currently in your queue'),
                  'activeJobsInQueue?': type('number').describe('Number of jobs currently active'),
                  'waitingJobsInQueue?': type('number').describe(
                    'Number of jobs currently waiting',
                  ),
                  'maxConcurrency?': type('number').describe(
                    'Maximum number of concurrent active jobs based on your plan',
                  ),
                  'mostRecentSuccess?': type(
                    type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  )
                    .or('null')
                    .describe('Timestamp of the most recent successful job'),
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/activity',
    describeRoute({
      summary: 'List recent API activity',
      operationId: 'getActivity',
      description:
        "Lists your team's recent API activity from the last 24 hours. Returns metadata about each job including the job ID, which can be used with the corresponding GET endpoint (e.g. GET /crawl/{id}) to retrieve full results. Supports cursor-based pagination and filtering by endpoint.",
      tags: ['Account'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'boolean',
                  'data?': type(
                    type({
                      'id?': type('string').describe(
                        'The job ID. Use this with the corresponding GET endpoint to retrieve results.',
                      ),
                      'endpoint?': type(
                        "'scrape' | 'crawl' | 'batch_scrape' | 'search' | 'extract' | 'llmstxt' | 'deep_research' | 'map' | 'agent' | 'browser' | 'interact'",
                      ).describe('The endpoint used for this job'),
                      'api_version?': type('string').describe(
                        'The API version used for this request',
                      ),
                      'created_at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('When the job was created'),
                      'target?': type('string | null').describe(
                        'The URL or query that was submitted',
                      ),
                    }),
                  ).array(),
                  'cursor?': type('string | null').describe(
                    'Cursor to use for the next page. Null if there are no more results.',
                  ),
                  'has_more?': type('boolean').describe('Whether there are more results available'),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'endpoint?':
          "'scrape' | 'crawl' | 'batch_scrape' | 'search' | 'extract' | 'llmstxt' | 'deep_research' | 'map' | 'agent' | 'browser' | 'interact'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'cursor?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team/threat-protection',
    describeRoute({
      summary: "Get the team's threat protection policy",
      operationId: 'getThreatProtection',
      tags: ['Threat Protection'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: "Effective threat protection policy for the team's organization.",
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'boolean',
                  'data?': type({
                    'mode?': type("'off' | 'normal'").describe(
                      'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                    ),
                    'riskScoreThreshold?': type(
                      'number.integer >= 0 & number.integer <= 100',
                    ).describe(
                      'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                    ),
                    'blacklist?': type('string[]').describe(
                      'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                    ),
                    'whitelist?': type('string[]').describe(
                      'Exact domains or globs always allowed. Wins over every other rule.',
                    ),
                    'blockedTlds?': type('string[]').describe(
                      'Top-level domains to block outright, lowercase without a leading dot.',
                    ),
                    'failurePolicy?': type("'open' | 'closed'").describe(
                      'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                    ),
                    'allowRequestOverrides?': type('boolean').describe(
                      'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                    ),
                    'configured?': type('boolean').describe(
                      'Whether the organization has saved a policy (vs. serving defaults).',
                    ),
                    'updatedAt?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
                  }),
                }),
              ),
            },
          },
        },
        '403': {
          description:
            'Threat protection is not enabled for this team, or a request override was sent while overrides are disabled.',
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/team/threat-protection',
    describeRoute({
      summary: "Update the team's threat protection policy",
      description:
        'Full-document update. Unspecified fields reset to defaults. Enterprise feature, team admins only.',
      operationId: 'updateThreatProtection',
      tags: ['Threat Protection'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: "Effective threat protection policy for the team's organization.",
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'success?': 'boolean',
                  'data?': type({
                    'mode?': type("'off' | 'normal'").describe(
                      'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                    ),
                    'riskScoreThreshold?': type(
                      'number.integer >= 0 & number.integer <= 100',
                    ).describe(
                      'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                    ),
                    'blacklist?': type('string[]').describe(
                      'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                    ),
                    'whitelist?': type('string[]').describe(
                      'Exact domains or globs always allowed. Wins over every other rule.',
                    ),
                    'blockedTlds?': type('string[]').describe(
                      'Top-level domains to block outright, lowercase without a leading dot.',
                    ),
                    'failurePolicy?': type("'open' | 'closed'").describe(
                      'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                    ),
                    'allowRequestOverrides?': type('boolean').describe(
                      'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                    ),
                    'configured?': type('boolean').describe(
                      'Whether the organization has saved a policy (vs. serving defaults).',
                    ),
                    'updatedAt?': type(
                      type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).or('null'),
                  }),
                }),
              ),
            },
          },
        },
        '400': { description: 'Invalid policy document.' },
        '403': {
          description:
            'Threat protection is not enabled for this team, or a request override was sent while overrides are disabled.',
        },
      },
    }),
    validator(
      'json',
      type({
        mode: type("'off' | 'normal'").describe(
          'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
        ),
        'riskScoreThreshold?': type('number.integer >= 0 & number.integer <= 100').describe(
          'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
        ),
        'blacklist?': type('string[]').describe(
          'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
        ),
        'whitelist?': type('string[]').describe(
          'Exact domains or globs always allowed. Wins over every other rule.',
        ),
        'blockedTlds?': type('string[]').describe(
          'Top-level domains to block outright, lowercase without a leading dot.',
        ),
        'failurePolicy?': type("'open' | 'closed'").describe(
          'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
        ),
        'allowRequestOverrides?': type('boolean').describe(
          'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
