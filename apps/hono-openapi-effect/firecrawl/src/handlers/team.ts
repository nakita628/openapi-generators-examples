import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Struct({
                        remainingCredits: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Number of credits remaining for the team',
                            jsonSchemaExamples: [1000],
                          }),
                        ),
                        planCredits: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Number of credits in the plan. This does not include coupon credits or credits added by pay-as-you-go.',
                            jsonSchemaExamples: [500000],
                          }),
                        ),
                        billingPeriodStart: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ).annotate({
                            description: 'Start date of the current billing period.',
                            jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
                          }),
                        ),
                        billingPeriodEnd: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ).annotate({
                            description: 'End date of the current billing period.',
                            jsonSchemaExamples: ['2025-01-31T23:59:59Z'],
                          }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Could not find credit usage information'],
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
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Internal server error while fetching credit usage'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    periods: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          startDate: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Start date of the billing period',
                              jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
                            }),
                          ),
                          endDate: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'End date of the billing period',
                              jsonSchemaExamples: ['2025-01-31T23:59:59Z'],
                            }),
                          ),
                          apiKey: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description:
                                'Name of the API key used for the billing period. null if byApiKey is false (default)',
                            }),
                          ),
                          totalCredits: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Total number of credits used in the billing period',
                              jsonSchemaExamples: [1000],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'Internal server error while fetching historical credit usage',
                        ],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          byApiKey: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Struct({
                        remainingTokens: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Number of tokens remaining for the team',
                            jsonSchemaExamples: [1000],
                          }),
                        ),
                        planTokens: Schema.optionalKey(
                          Schema.Number.annotate({
                            description:
                              'Number of tokens in the plan. This does not include coupon tokens.',
                            jsonSchemaExamples: [500000],
                          }),
                        ),
                        billingPeriodStart: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ).annotate({
                            description: 'Start date of the current billing period.',
                            jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
                          }),
                        ),
                        billingPeriodEnd: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ).annotate({
                            description: 'End date of the current billing period.',
                            jsonSchemaExamples: ['2025-01-31T23:59:59Z'],
                          }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Could not find token usage information'],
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
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Internal server error while fetching token usage'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    periods: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          startDate: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'Start date of the billing period',
                              jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
                            }),
                          ),
                          endDate: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'End date of the billing period',
                              jsonSchemaExamples: ['2025-01-31T23:59:59Z'],
                            }),
                          ),
                          apiKey: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description:
                                'Name of the API key used for the billing period. null if byApiKey is false (default)',
                            }),
                          ),
                          totalTokens: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Total number of tokens used in the billing period',
                              jsonSchemaExamples: [1000],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                    ),
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          'Internal server error while fetching historical token usage',
                        ],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          byApiKey: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    jobsInQueue: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Number of jobs currently in your queue',
                      }),
                    ),
                    activeJobsInQueue: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Number of jobs currently active' }),
                    ),
                    waitingJobsInQueue: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Number of jobs currently waiting' }),
                    ),
                    maxConcurrency: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Maximum number of concurrent active jobs based on your plan',
                      }),
                    ),
                    mostRecentSuccess: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ).annotate({ description: 'Timestamp of the most recent successful job' }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The job ID. Use this with the corresponding GET endpoint to retrieve results.',
                            }),
                          ),
                          endpoint: Schema.optionalKey(
                            Schema.Literals([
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
                            ]).annotate({ description: 'The endpoint used for this job' }),
                          ),
                          api_version: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The API version used for this request',
                              jsonSchemaExamples: ['v1'],
                            }),
                          ),
                          created_at: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({ description: 'When the job was created' }),
                          ),
                          target: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'The URL or query that was submitted',
                            }),
                          ),
                        }),
                      ),
                    ),
                    cursor: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Cursor to use for the next page. Null if there are no more results.',
                      }),
                    ),
                    has_more: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether there are more results available',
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: Schema.optionalKey(
            Schema.Literals([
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
            ]),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          cursor: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Struct({
                        mode: Schema.optionalKey(
                          Schema.Literals(['off', 'normal']).annotate({
                            description:
                              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                            jsonSchemaExamples: ['normal'],
                          }),
                        ),
                        riskScoreThreshold: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(100),
                          ).annotate({
                            description:
                              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                            jsonSchemaExamples: [75],
                          }),
                        ),
                        blacklist: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                            jsonSchemaExamples: [['*.risky.example']],
                          }),
                        ),
                        whitelist: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'Exact domains or globs always allowed. Wins over every other rule.',
                            jsonSchemaExamples: [['*.trusted.example']],
                          }),
                        ),
                        blockedTlds: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'Top-level domains to block outright, lowercase without a leading dot.',
                            jsonSchemaExamples: [['zip']],
                          }),
                        ),
                        failurePolicy: Schema.optionalKey(
                          Schema.Literals(['open', 'closed']).annotate({
                            description:
                              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                            jsonSchemaExamples: ['closed'],
                          }),
                        ),
                        allowRequestOverrides: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                            jsonSchemaExamples: [true],
                          }),
                        ),
                        configured: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the organization has saved a policy (vs. serving defaults).',
                            jsonSchemaExamples: [true],
                          }),
                        ),
                        updatedAt: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(
                      Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                    ),
                    data: Schema.optionalKey(
                      Schema.Struct({
                        mode: Schema.optionalKey(
                          Schema.Literals(['off', 'normal']).annotate({
                            description:
                              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
                            jsonSchemaExamples: ['normal'],
                          }),
                        ),
                        riskScoreThreshold: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                            Schema.isLessThanOrEqualTo(100),
                          ).annotate({
                            description:
                              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
                            jsonSchemaExamples: [75],
                          }),
                        ),
                        blacklist: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
                            jsonSchemaExamples: [['*.risky.example']],
                          }),
                        ),
                        whitelist: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'Exact domains or globs always allowed. Wins over every other rule.',
                            jsonSchemaExamples: [['*.trusted.example']],
                          }),
                        ),
                        blockedTlds: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'Top-level domains to block outright, lowercase without a leading dot.',
                            jsonSchemaExamples: [['zip']],
                          }),
                        ),
                        failurePolicy: Schema.optionalKey(
                          Schema.Literals(['open', 'closed']).annotate({
                            description:
                              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
                            jsonSchemaExamples: ['closed'],
                          }),
                        ),
                        allowRequestOverrides: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
                            jsonSchemaExamples: [true],
                          }),
                        ),
                        configured: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether the organization has saved a policy (vs. serving defaults).',
                            jsonSchemaExamples: [true],
                          }),
                        ),
                        updatedAt: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.Literals(['off', 'normal']).annotate({
            description:
              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
            jsonSchemaExamples: ['normal'],
          }),
          riskScoreThreshold: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
              jsonSchemaExamples: [75],
            }),
          ),
          blacklist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
              jsonSchemaExamples: [['*.risky.example']],
            }),
          ),
          whitelist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Exact domains or globs always allowed. Wins over every other rule.',
              jsonSchemaExamples: [['*.trusted.example']],
            }),
          ),
          blockedTlds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Top-level domains to block outright, lowercase without a leading dot.',
              jsonSchemaExamples: [['zip']],
            }),
          ),
          failurePolicy: Schema.optionalKey(
            Schema.Literals(['open', 'closed']).annotate({
              description:
                'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
              jsonSchemaExamples: ['closed'],
            }),
          ),
          allowRequestOverrides: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
