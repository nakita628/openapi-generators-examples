import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    data: Type.Optional(
                      Type.Object({
                        remainingCredits: Type.Optional(
                          Type.Number({
                            description: 'Number of credits remaining for the team',
                            examples: [1000],
                          }),
                        ),
                        planCredits: Type.Optional(
                          Type.Number({
                            description:
                              'Number of credits in the plan. This does not include coupon credits or credits added by pay-as-you-go.',
                            examples: [500000],
                          }),
                        ),
                        billingPeriodStart: Type.Optional(
                          Type.Union([
                            Type.String({
                              format: 'date-time',
                              description: 'Start date of the current billing period.',
                              examples: ['2025-01-01T00:00:00Z'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        billingPeriodEnd: Type.Optional(
                          Type.Union([
                            Type.String({
                              format: 'date-time',
                              description: 'End date of the current billing period.',
                              examples: ['2025-01-31T23:59:59Z'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Credit usage information not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(
                      Type.String({ examples: ['Could not find credit usage information'] }),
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
                    error: Type.Optional(
                      Type.String({
                        examples: ['Internal server error while fetching credit usage'],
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    periods: Type.Optional(
                      Type.Array(
                        Type.Object({
                          startDate: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Start date of the billing period',
                              examples: ['2025-01-01T00:00:00Z'],
                            }),
                          ),
                          endDate: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'End date of the billing period',
                              examples: ['2025-01-31T23:59:59Z'],
                            }),
                          ),
                          apiKey: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Name of the API key used for the billing period. null if byApiKey is false (default)',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          totalCredits: Type.Optional(
                            Type.Integer({
                              description: 'Total number of credits used in the billing period',
                              examples: [1000],
                            }),
                          ),
                        }),
                      ),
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
                    error: Type.Optional(
                      Type.String({
                        examples: ['Internal server error while fetching historical credit usage'],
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          byApiKey: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    data: Type.Optional(
                      Type.Object({
                        remainingTokens: Type.Optional(
                          Type.Number({
                            description: 'Number of tokens remaining for the team',
                            examples: [1000],
                          }),
                        ),
                        planTokens: Type.Optional(
                          Type.Number({
                            description:
                              'Number of tokens in the plan. This does not include coupon tokens.',
                            examples: [500000],
                          }),
                        ),
                        billingPeriodStart: Type.Optional(
                          Type.Union([
                            Type.String({
                              format: 'date-time',
                              description: 'Start date of the current billing period.',
                              examples: ['2025-01-01T00:00:00Z'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                        billingPeriodEnd: Type.Optional(
                          Type.Union([
                            Type.String({
                              format: 'date-time',
                              description: 'End date of the current billing period.',
                              examples: ['2025-01-31T23:59:59Z'],
                            }),
                            Type.Null(),
                          ]),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Token usage information not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [false] })),
                    error: Type.Optional(
                      Type.String({ examples: ['Could not find token usage information'] }),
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
                    error: Type.Optional(
                      Type.String({
                        examples: ['Internal server error while fetching token usage'],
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    periods: Type.Optional(
                      Type.Array(
                        Type.Object({
                          startDate: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'Start date of the billing period',
                              examples: ['2025-01-01T00:00:00Z'],
                            }),
                          ),
                          endDate: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'End date of the billing period',
                              examples: ['2025-01-31T23:59:59Z'],
                            }),
                          ),
                          apiKey: Type.Optional(
                            Type.Union([
                              Type.String({
                                description:
                                  'Name of the API key used for the billing period. null if byApiKey is false (default)',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          totalTokens: Type.Optional(
                            Type.Integer({
                              description: 'Total number of tokens used in the billing period',
                              examples: [1000],
                            }),
                          ),
                        }),
                      ),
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
                    error: Type.Optional(
                      Type.String({
                        examples: ['Internal server error while fetching historical token usage'],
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          byApiKey: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    jobsInQueue: Type.Optional(
                      Type.Number({ description: 'Number of jobs currently in your queue' }),
                    ),
                    activeJobsInQueue: Type.Optional(
                      Type.Number({ description: 'Number of jobs currently active' }),
                    ),
                    waitingJobsInQueue: Type.Optional(
                      Type.Number({ description: 'Number of jobs currently waiting' }),
                    ),
                    maxConcurrency: Type.Optional(
                      Type.Number({
                        description: 'Maximum number of concurrent active jobs based on your plan',
                      }),
                    ),
                    mostRecentSuccess: Type.Optional(
                      Type.Union([
                        Type.String({
                          format: 'date-time',
                          description: 'Timestamp of the most recent successful job',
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    data: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.String({
                              description:
                                'The job ID. Use this with the corresponding GET endpoint to retrieve results.',
                            }),
                          ),
                          endpoint: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('scrape'),
                                Type.Literal('crawl'),
                                Type.Literal('batch_scrape'),
                                Type.Literal('search'),
                                Type.Literal('extract'),
                                Type.Literal('llmstxt'),
                                Type.Literal('deep_research'),
                                Type.Literal('map'),
                                Type.Literal('agent'),
                                Type.Literal('browser'),
                                Type.Literal('interact'),
                              ],
                              { description: 'The endpoint used for this job' },
                            ),
                          ),
                          api_version: Type.Optional(
                            Type.String({
                              description: 'The API version used for this request',
                              examples: ['v1'],
                            }),
                          ),
                          created_at: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'When the job was created',
                            }),
                          ),
                          target: Type.Optional(
                            Type.Union([
                              Type.String({ description: 'The URL or query that was submitted' }),
                              Type.Null(),
                            ]),
                          ),
                        }),
                      ),
                    ),
                    cursor: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'Cursor to use for the next page. Null if there are no more results.',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    has_more: Type.Optional(
                      Type.Boolean({ description: 'Whether there are more results available' }),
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
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpoint: Type.Optional(
            Type.Union([
              Type.Literal('scrape'),
              Type.Literal('crawl'),
              Type.Literal('batch_scrape'),
              Type.Literal('search'),
              Type.Literal('extract'),
              Type.Literal('llmstxt'),
              Type.Literal('deep_research'),
              Type.Literal('map'),
              Type.Literal('agent'),
              Type.Literal('browser'),
              Type.Literal('interact'),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    data: Type.Optional(
                      Type.Object({
                        mode: Type.Optional(
                          Type.Union([Type.Literal('off'), Type.Literal('normal')], {
                            description:
                              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                            examples: ['normal'],
                          }),
                        ),
                        riskScoreThreshold: Type.Optional(
                          Type.Integer({
                            minimum: 0,
                            maximum: 100,
                            description:
                              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                            examples: [75],
                          }),
                        ),
                        blacklist: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                            examples: [['*.risky.example']],
                          }),
                        ),
                        whitelist: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Exact domains or globs always allowed. Wins over every other rule.',
                            examples: [['*.trusted.example']],
                          }),
                        ),
                        blockedTlds: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Top-level domains to block outright, lowercase without a leading dot.',
                            examples: [['zip']],
                          }),
                        ),
                        failurePolicy: Type.Optional(
                          Type.Union([Type.Literal('open'), Type.Literal('closed')], {
                            description:
                              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                            examples: ['closed'],
                          }),
                        ),
                        allowRequestOverrides: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                            examples: [true],
                          }),
                        ),
                        configured: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the organization has saved a policy (vs. serving defaults).',
                            examples: [true],
                          }),
                        ),
                        updatedAt: Type.Optional(
                          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                        ),
                      }),
                    ),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    data: Type.Optional(
                      Type.Object({
                        mode: Type.Optional(
                          Type.Union([Type.Literal('off'), Type.Literal('normal')], {
                            description:
                              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                            examples: ['normal'],
                          }),
                        ),
                        riskScoreThreshold: Type.Optional(
                          Type.Integer({
                            minimum: 0,
                            maximum: 100,
                            description:
                              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                            examples: [75],
                          }),
                        ),
                        blacklist: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                            examples: [['*.risky.example']],
                          }),
                        ),
                        whitelist: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Exact domains or globs always allowed. Wins over every other rule.',
                            examples: [['*.trusted.example']],
                          }),
                        ),
                        blockedTlds: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'Top-level domains to block outright, lowercase without a leading dot.',
                            examples: [['zip']],
                          }),
                        ),
                        failurePolicy: Type.Optional(
                          Type.Union([Type.Literal('open'), Type.Literal('closed')], {
                            description:
                              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                            examples: ['closed'],
                          }),
                        ),
                        allowRequestOverrides: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                            examples: [true],
                          }),
                        ),
                        configured: Type.Optional(
                          Type.Boolean({
                            description:
                              'Whether the organization has saved a policy (vs. serving defaults).',
                            examples: [true],
                          }),
                        ),
                        updatedAt: Type.Optional(
                          Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                        ),
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          mode: Type.Union([Type.Literal('off'), Type.Literal('normal')], {
            description:
              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
            examples: ['normal'],
          }),
          riskScoreThreshold: Type.Optional(
            Type.Integer({
              minimum: 0,
              maximum: 100,
              description:
                'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
              examples: [75],
            }),
          ),
          blacklist: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
              examples: [['*.risky.example']],
            }),
          ),
          whitelist: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Exact domains or globs always allowed. Wins over every other rule.',
              examples: [['*.trusted.example']],
            }),
          ),
          blockedTlds: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Top-level domains to block outright, lowercase without a leading dot.',
              examples: [['zip']],
            }),
          ),
          failurePolicy: Type.Optional(
            Type.Union([Type.Literal('open'), Type.Literal('closed')], {
              description:
                'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
              examples: ['closed'],
            }),
          ),
          allowRequestOverrides: Type.Optional(
            Type.Boolean({
              description:
                'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
              examples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
