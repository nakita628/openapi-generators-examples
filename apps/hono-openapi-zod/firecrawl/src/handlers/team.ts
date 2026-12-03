import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  data: z
                    .object({
                      remainingCredits: z
                        .number()
                        .meta({
                          description: 'Number of credits remaining for the team',
                          examples: [1000],
                        })
                        .exactOptional(),
                      planCredits: z
                        .number()
                        .meta({
                          description:
                            'Number of credits in the plan. This does not include coupon credits or credits added by pay-as-you-go.',
                          examples: [500000],
                        })
                        .exactOptional(),
                      billingPeriodStart: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({
                          description: 'Start date of the current billing period.',
                          examples: ['2025-01-01T00:00:00Z'],
                        })
                        .exactOptional(),
                      billingPeriodEnd: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({
                          description: 'End date of the current billing period.',
                          examples: ['2025-01-31T23:59:59Z'],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Credit usage information not found',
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
                    .meta({ examples: ['Could not find credit usage information'] })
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
                  error: z
                    .string()
                    .meta({ examples: ['Internal server error while fetching credit usage'] })
                    .exactOptional(),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  periods: z
                    .array(
                      z.object({
                        startDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description: 'Start date of the billing period',
                            examples: ['2025-01-01T00:00:00Z'],
                          })
                          .exactOptional(),
                        endDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description: 'End date of the billing period',
                            examples: ['2025-01-31T23:59:59Z'],
                          })
                          .exactOptional(),
                        apiKey: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Name of the API key used for the billing period. null if byApiKey is false (default)',
                          })
                          .exactOptional(),
                        totalCredits: z
                          .int()
                          .meta({
                            description: 'Total number of credits used in the billing period',
                            examples: [1000],
                          })
                          .exactOptional(),
                      }),
                    )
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
                  error: z
                    .string()
                    .meta({
                      examples: ['Internal server error while fetching historical credit usage'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('query', z.object({ byApiKey: z.stringbool().default(false).exactOptional() })),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  data: z
                    .object({
                      remainingTokens: z
                        .number()
                        .meta({
                          description: 'Number of tokens remaining for the team',
                          examples: [1000],
                        })
                        .exactOptional(),
                      planTokens: z
                        .number()
                        .meta({
                          description:
                            'Number of tokens in the plan. This does not include coupon tokens.',
                          examples: [500000],
                        })
                        .exactOptional(),
                      billingPeriodStart: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({
                          description: 'Start date of the current billing period.',
                          examples: ['2025-01-01T00:00:00Z'],
                        })
                        .exactOptional(),
                      billingPeriodEnd: z.iso
                        .datetime({ offset: true })
                        .nullable()
                        .meta({
                          description: 'End date of the current billing period.',
                          examples: ['2025-01-31T23:59:59Z'],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Token usage information not found',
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
                    .meta({ examples: ['Could not find token usage information'] })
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
                  error: z
                    .string()
                    .meta({ examples: ['Internal server error while fetching token usage'] })
                    .exactOptional(),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  periods: z
                    .array(
                      z.object({
                        startDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description: 'Start date of the billing period',
                            examples: ['2025-01-01T00:00:00Z'],
                          })
                          .exactOptional(),
                        endDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description: 'End date of the billing period',
                            examples: ['2025-01-31T23:59:59Z'],
                          })
                          .exactOptional(),
                        apiKey: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'Name of the API key used for the billing period. null if byApiKey is false (default)',
                          })
                          .exactOptional(),
                        totalTokens: z
                          .int()
                          .meta({
                            description: 'Total number of tokens used in the billing period',
                            examples: [1000],
                          })
                          .exactOptional(),
                      }),
                    )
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
                  error: z
                    .string()
                    .meta({
                      examples: ['Internal server error while fetching historical token usage'],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('query', z.object({ byApiKey: z.stringbool().default(false).exactOptional() })),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  jobsInQueue: z
                    .number()
                    .meta({ description: 'Number of jobs currently in your queue' })
                    .exactOptional(),
                  activeJobsInQueue: z
                    .number()
                    .meta({ description: 'Number of jobs currently active' })
                    .exactOptional(),
                  waitingJobsInQueue: z
                    .number()
                    .meta({ description: 'Number of jobs currently waiting' })
                    .exactOptional(),
                  maxConcurrency: z
                    .number()
                    .meta({
                      description: 'Maximum number of concurrent active jobs based on your plan',
                    })
                    .exactOptional(),
                  mostRecentSuccess: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ description: 'Timestamp of the most recent successful job' })
                    .exactOptional(),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  data: z
                    .array(
                      z.object({
                        id: z
                          .string()
                          .meta({
                            description:
                              'The job ID. Use this with the corresponding GET endpoint to retrieve results.',
                          })
                          .exactOptional(),
                        endpoint: z
                          .enum([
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
                          ])
                          .meta({ description: 'The endpoint used for this job' })
                          .exactOptional(),
                        api_version: z
                          .string()
                          .meta({
                            description: 'The API version used for this request',
                            examples: ['v1'],
                          })
                          .exactOptional(),
                        created_at: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'When the job was created' })
                          .exactOptional(),
                        target: z
                          .string()
                          .nullable()
                          .meta({ description: 'The URL or query that was submitted' })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  cursor: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Cursor to use for the next page. Null if there are no more results.',
                    })
                    .exactOptional(),
                  has_more: z
                    .boolean()
                    .meta({ description: 'Whether there are more results available' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        endpoint: z
          .enum([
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
          ])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
        cursor: z.string().exactOptional(),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  data: z
                    .object({
                      mode: z
                        .enum(['off', 'normal'])
                        .meta({
                          description:
                            'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                          examples: ['normal'],
                        })
                        .exactOptional(),
                      riskScoreThreshold: z
                        .int()
                        .min(0)
                        .max(100)
                        .meta({
                          description:
                            'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                          examples: [75],
                        })
                        .exactOptional(),
                      blacklist: z
                        .array(z.string())
                        .meta({
                          description:
                            'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                          examples: [['*.risky.example']],
                        })
                        .exactOptional(),
                      whitelist: z
                        .array(z.string())
                        .meta({
                          description:
                            'Exact domains or globs always allowed. Wins over every other rule.',
                          examples: [['*.trusted.example']],
                        })
                        .exactOptional(),
                      blockedTlds: z
                        .array(z.string())
                        .meta({
                          description:
                            'Top-level domains to block outright, lowercase without a leading dot.',
                          examples: [['zip']],
                        })
                        .exactOptional(),
                      failurePolicy: z
                        .enum(['open', 'closed'])
                        .meta({
                          description:
                            'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                          examples: ['closed'],
                        })
                        .exactOptional(),
                      allowRequestOverrides: z
                        .boolean()
                        .meta({
                          description:
                            'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                          examples: [true],
                        })
                        .exactOptional(),
                      configured: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the organization has saved a policy (vs. serving defaults).',
                          examples: [true],
                        })
                        .exactOptional(),
                      updatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                    })
                    .exactOptional(),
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ examples: [true] })
                    .exactOptional(),
                  data: z
                    .object({
                      mode: z
                        .enum(['off', 'normal'])
                        .meta({
                          description:
                            'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                          examples: ['normal'],
                        })
                        .exactOptional(),
                      riskScoreThreshold: z
                        .int()
                        .min(0)
                        .max(100)
                        .meta({
                          description:
                            'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                          examples: [75],
                        })
                        .exactOptional(),
                      blacklist: z
                        .array(z.string())
                        .meta({
                          description:
                            'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                          examples: [['*.risky.example']],
                        })
                        .exactOptional(),
                      whitelist: z
                        .array(z.string())
                        .meta({
                          description:
                            'Exact domains or globs always allowed. Wins over every other rule.',
                          examples: [['*.trusted.example']],
                        })
                        .exactOptional(),
                      blockedTlds: z
                        .array(z.string())
                        .meta({
                          description:
                            'Top-level domains to block outright, lowercase without a leading dot.',
                          examples: [['zip']],
                        })
                        .exactOptional(),
                      failurePolicy: z
                        .enum(['open', 'closed'])
                        .meta({
                          description:
                            'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                          examples: ['closed'],
                        })
                        .exactOptional(),
                      allowRequestOverrides: z
                        .boolean()
                        .meta({
                          description:
                            'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                          examples: [true],
                        })
                        .exactOptional(),
                      configured: z
                        .boolean()
                        .meta({
                          description:
                            'Whether the organization has saved a policy (vs. serving defaults).',
                          examples: [true],
                        })
                        .exactOptional(),
                      updatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                    })
                    .exactOptional(),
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
      z.object({
        mode: z
          .enum(['off', 'normal'])
          .meta({
            description:
              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
            examples: ['normal'],
          }),
        riskScoreThreshold: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
            examples: [75],
          })
          .exactOptional(),
        blacklist: z
          .array(z.string())
          .meta({
            description:
              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
            examples: [['*.risky.example']],
          })
          .exactOptional(),
        whitelist: z
          .array(z.string())
          .meta({
            description: 'Exact domains or globs always allowed. Wins over every other rule.',
            examples: [['*.trusted.example']],
          })
          .exactOptional(),
        blockedTlds: z
          .array(z.string())
          .meta({
            description: 'Top-level domains to block outright, lowercase without a leading dot.',
            examples: [['zip']],
          })
          .exactOptional(),
        failurePolicy: z
          .enum(['open', 'closed'])
          .meta({
            description:
              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
            examples: ['closed'],
          })
          .exactOptional(),
        allowRequestOverrides: z
          .boolean()
          .meta({
            description:
              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
