import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorModelSchema, SendTransacSmsSchema, ErrorModelResponse } from '../components'

export const transactionalSmsHandler = new Hono()
  .post(
    '/transactionalSMS/send',
    describeRoute({
      description:
        '<Note>If the user includes stop code in the Transactional SMS, then it will be switched to Marketing SMS automatically and it will be interpreted as a Marketing SMS. To send Transactional SMS as Transactional, it is important not to use stop code.\nNote: For adding a stop code, client has to add reply STOP to [STOP_CODE] and the [STOP_CODE] will be replaced with the number.</Note>\n<Note title="For end users in France">Transactional SMS can be sent at any time without time restrictions. However, if a message is categorized as Marketing, it must adhere to specific time restrictions. Messages sent outside of these restricted hours will experience delays and will be processed during allowable times. Specifically, Marketing SMS cannot be processed between 10pm and 8am, on Sundays, and on French public holidays.</Note>',
      operationId: 'sendAsyncTransactionalSms',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messageId: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({ jsonSchemaExamples: [1511882900176220] }),
                  }),
                ),
              ),
            },
          },
          description: 'SMS has been sent successfully to the recipient',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Send SMS message asynchronously to a mobile number',
      tags: ['Transactional SMS'],
    }),
    validator('json', Schema.toStandardSchemaV1(SendTransacSmsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transactionalSMS/sms',
    describeRoute({
      operationId: 'sendTransacSms',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    messageId: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({ jsonSchemaExamples: [1511882900176220] }),
                    reference: Schema.String.annotate({
                      jsonSchemaExamples: ['ab1cde2fgh3i4jklmno'],
                    }),
                    remainingCredits: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'Remaining SMS credits of the user',
                        jsonSchemaExamples: [82.85],
                      }),
                    ),
                    smsCount: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: "Count of SMS's to send multiple text messages",
                          jsonSchemaExamples: [2],
                        }),
                    ),
                    usedCredits: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isBetween({
                          minimum: -3.4028234663852886e38,
                          maximum: 3.4028234663852886e38,
                        }),
                      ).annotate({
                        description: 'SMS credits used per text message',
                        jsonSchemaExamples: [0.7],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'SMS has been sent successfully to the recipient',
        },
        '400': ErrorModelResponse,
        '402': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: "You don't have enough credit to send your SMS. Please update your plan",
        },
        '429': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Too many requests. Please retry after some time.',
        },
      },
      summary: 'Send SMS message to a mobile number',
      description:
        'Send a transactional SMS message to a single mobile number. The `sender`, `recipient`, and either `content` or `templateId` fields are required. The sender name is limited to 11 alphanumeric characters or 15 numeric characters, and the recipient must be a valid international phone number (6-15 digits, optional leading +). Tags can be a string or an array of up to 10 strings. The SMS type defaults to `transactional` but can be set to `marketing`; if the content includes a stop code, it is automatically treated as marketing. Returns the message ID, SMS count, credits used, and remaining credits.',
      tags: ['Transactional SMS'],
    }),
    validator('json', Schema.toStandardSchemaV1(SendTransacSmsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactionalSMS/statistics/aggregatedReport',
    describeRoute({
      operationId: 'getTransacAggregatedSmsReport',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    accepted: 6,
                    blocked: 4,
                    delivered: 16,
                    hardBounces: 5,
                    range: '2015-05-22|2017-11-29',
                    rejected: 14,
                    replied: 8,
                    requests: 54,
                    skipped: 1,
                    softBounces: 26,
                    unsubscribed: 10,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    accepted: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of accepted SMS for the timeframe',
                          jsonSchemaExamples: [252],
                        }),
                    ),
                    blocked: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of blocked contact for the timeframe',
                          jsonSchemaExamples: [2],
                        }),
                    ),
                    delivered: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of delivered SMS for the timeframe',
                          jsonSchemaExamples: [249],
                        }),
                    ),
                    hardBounces: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of hardbounces for the timeframe',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                    range: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Time frame of the report',
                        jsonSchemaExamples: ['2016-09-08|2017-04-06'],
                      }),
                    ),
                    rejected: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of rejected SMS for the timeframe',
                          jsonSchemaExamples: [8],
                        }),
                    ),
                    replied: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of answered SMS for the timeframe',
                          jsonSchemaExamples: [12],
                        }),
                    ),
                    requests: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of requests for the timeframe',
                          jsonSchemaExamples: [263],
                        }),
                    ),
                    skipped: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of skipped SMS for the timeframe',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                    softBounces: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of softbounces for the timeframe',
                          jsonSchemaExamples: [4],
                        }),
                    ),
                    unsubscribed: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Number of unsubscription for the timeframe',
                          jsonSchemaExamples: [6],
                        }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Aggregated SMS report informations',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get your SMS activity aggregated over a period of time',
      description:
        'Retrieve an aggregated report of your transactional SMS activity over a specified time period, including counts for requests, delivered, hard bounces, soft bounces, blocked, unsubscribed, replied, accepted, rejected, and skipped messages. Filter by date range using `startDate` and `endDate` (both required together, YYYY-MM-DD format) or by a number of past `days` (not compatible with date range). You can further narrow results by `tag`. If no date filter is provided, the report covers all available data and returns the auto-detected date range.',
      tags: ['Transactional SMS'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          days: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactionalSMS/statistics/events',
    describeRoute({
      operationId: 'getSmsEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    events: [
                      {
                        date: '2015-05-20T12:30:00Z',
                        event: 'sent',
                        messageId: '1473139351170140',
                        phoneNumber: 911059469013,
                        reason: 'Recipient is currently unreachable',
                        tag: 'cabWaiting',
                      },
                      {
                        date: '2015-05-20T16:30:00Z',
                        event: 'delivered',
                        messageId: '1473139351170140',
                        phoneNumber: 911059469013,
                        reason: 'Recipient is currently unreachable',
                        tag: 'cabRequest',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    events: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          date: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'UTC date-time on which the event has been generated',
                              jsonSchemaExamples: ['2017-03-12T12:30:00Z'],
                            }),
                          ),
                          event: Schema.optionalKey(
                            Schema.Literals([
                              'bounces',
                              'hardBounces',
                              'softBounces',
                              'delivered',
                              'sent',
                              'accepted',
                              'unsubscription',
                              'replies',
                              'blocked',
                              'rejected',
                              'skipped',
                            ]).annotate({
                              description: 'Event which occurred',
                              jsonSchemaExamples: ['accepted'],
                            }),
                          ),
                          messageId: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Message ID which generated the event',
                              jsonSchemaExamples: ['1472640582425378'],
                            }),
                          ),
                          phoneNumber: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Phone number which has generated the event',
                              jsonSchemaExamples: [189001094],
                            }),
                          ),
                          reason: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Reason of bounce (only available if the event is hardbounce or softbounce)',
                              jsonSchemaExamples: [
                                'Message is undeliverable due to an incorrect / invalid / blacklisted / permanently barred MSISDN for this operator',
                              ],
                            }),
                          ),
                          reply: Schema.optionalKey(Schema.String),
                          tag: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Tag of the SMS which generated the event',
                              jsonSchemaExamples: ['CabWaiting'],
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
          description: 'Sms events report informations',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get all your SMS activity (unaggregated events)',
      description:
        'Retrieve a paginated list of individual SMS event records (unaggregated), including event type, phone number, message ID, timestamp, tag, and reason or reply content where applicable. Results default to 50 per page (max 100) and are sorted in descending order unless overridden. Filter by date range (`startDate`/`endDate`), past `days` (not compatible with date range), specific `event` type (e.g. delivered, bounces, replies), `phoneNumber`, or `tags`. Bounce events include the failure reason, and reply events include the reply content.',
      tags: ['Transactional SMS'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(100n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          days: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          phoneNumber: Schema.optionalKey(Schema.String),
          event: Schema.optionalKey(
            Schema.Literals([
              'bounces',
              'hardBounces',
              'softBounces',
              'delivered',
              'sent',
              'accepted',
              'unsubscription',
              'replies',
              'blocked',
              'rejected',
              'skipped',
            ]),
          ),
          tags: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactionalSMS/statistics/reports',
    describeRoute({
      operationId: 'getTransacSmsReport',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    reports: [
                      {
                        accepted: 2318,
                        blocked: 1026,
                        date: '2017-04-30',
                        delivered: 10103,
                        hardBounces: 21,
                        rejected: 0,
                        replied: 5091,
                        requests: 10756,
                        skipped: 1,
                        softBounces: 137,
                        unsubscribed: 720,
                      },
                      {
                        accepted: 4393,
                        blocked: 1514,
                        date: '2017-05-01',
                        delivered: 17499,
                        hardBounces: 34,
                        rejected: 0,
                        replied: 10089,
                        requests: 18812,
                        skipped: 0,
                        softBounces: 254,
                        unsubscribed: 1090,
                      },
                      {
                        accepted: 4689,
                        blocked: 1646,
                        date: '2017-05-02',
                        delivered: 13427,
                        hardBounces: 16,
                        rejected: 0,
                        replied: 11563,
                        requests: 14321,
                        skipped: 1,
                        softBounces: 176,
                        unsubscribed: 1170,
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    reports: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          accepted: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'Number of accepted SMS for the date',
                                jsonSchemaExamples: [85],
                              }),
                          ),
                          blocked: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'Number of blocked contact for the date',
                                jsonSchemaExamples: [0],
                              }),
                          ),
                          date: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description: 'Date for which statistics are retrieved',
                              jsonSchemaExamples: ['2017-03-17'],
                            }),
                          ),
                          delivered: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'Number of delivered SMS for the date',
                                jsonSchemaExamples: [85],
                              }),
                          ),
                          hardBounces: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'Number of hardbounces for the date',
                                jsonSchemaExamples: [1],
                              }),
                          ),
                          rejected: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'Number of rejected SMS for the date',
                                jsonSchemaExamples: [1],
                              }),
                          ),
                          replied: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'Number of answered SMS for the date',
                                jsonSchemaExamples: [2],
                              }),
                          ),
                          requests: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'Number of requests for the date',
                                jsonSchemaExamples: [87],
                              }),
                          ),
                          skipped: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'Number of skipped SMS for the date',
                                jsonSchemaExamples: [1],
                              }),
                          ),
                          softBounces: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'Number of softbounces for the date',
                                jsonSchemaExamples: [1],
                              }),
                          ),
                          unsubscribed: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'Number of unsubscription for the date',
                                jsonSchemaExamples: [1],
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
          description: 'Aggregated SMS report informations',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get your SMS activity aggregated per day',
      description:
        'Retrieve a day-by-day breakdown of your transactional SMS activity, with each entry containing the date and counts for requests, delivered, hard bounces, soft bounces, blocked, unsubscribed, replied, accepted, rejected, and skipped messages. Filter by date range using `startDate` and `endDate` (both required together, YYYY-MM-DD format), by a number of past `days` (not compatible with date range), or by `tag`. Results are sorted in descending order by default unless overridden with the `sort` parameter.',
      tags: ['Transactional SMS'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          days: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          tag: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactionalSMS/templates',
    describeRoute({
      operationId: 'getSMSTemplates',
      responses: {
        '200': {
          description: 'transactional sms templates informations',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        )
                        .annotate({
                          description: 'Count of transactional sms templates',
                          jsonSchemaExamples: [1],
                        }),
                    ),
                    templates: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(
                            Schema.Union([
                              Schema.BigInt,
                              Schema.Number.check(Schema.isInt()),
                              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                            ])
                              .pipe(
                                Schema.decodeTo(
                                  Schema.BigInt,
                                  SchemaTransformation.transform({
                                    decode: (input) => BigInt(input),
                                    encode: (output) => output,
                                  }),
                                ),
                              )
                              .check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              )
                              .annotate({
                                description: 'ID of the template',
                                jsonSchemaExamples: [4],
                              }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Name of the template',
                              jsonSchemaExamples: ['Order Confirmation - EN'],
                            }),
                          ),
                          short_url_enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'URL shortening is enabled',
                              jsonSchemaExamples: [false],
                            }),
                          ),
                          message: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'message content for the sms',
                              jsonSchemaExamples: ['Thanks for your order !'],
                            }),
                          ),
                          compliance: Schema.optionalKey(
                            Schema.Struct({
                              compliance_toggle: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'US compliance is enabled.',
                                  jsonSchemaExamples: [true],
                                }),
                              ),
                              organisation_prefix: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'A recognizable prefix will ensure your audience knows who you are. Recommended by the U.S. carriers.',
                                  jsonSchemaExamples: ['BREVO'],
                                }),
                              ),
                              stop_keyword: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Instructions to unsubscribe from future communications. Must include STOP keyword.',
                                  jsonSchemaExamples: ['STOP'],
                                }),
                              ),
                            }).annotate({ description: 'Manage US compliance' }),
                          ),
                          encryption: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Enable Unicode encryption.' }),
                          ),
                          unicode_sms: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Support unicode characters in the sms.',
                              jsonSchemaExamples: [true],
                            }),
                          ),
                          media_file: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'file name of the media.',
                              jsonSchemaExamples: ['brv-logo.png'],
                            }),
                          ),
                          media_file_size: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'file size in bytes.',
                              jsonSchemaExamples: [39752],
                            }),
                          ),
                          media_url: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'URL of the image.',
                              jsonSchemaExamples: [
                                'https://img-st2.mailinblue.com/1232/images/content_library/original/69282fe28f55fd22de6e0cf9.png',
                              ],
                            }),
                          ),
                          createdAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                              jsonSchemaExamples: ['2025-05-01T12:30:00Z'],
                            }),
                          ),
                          updatedAt: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                              jsonSchemaExamples: ['2025-05-01T12:30:00Z'],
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
        '400': ErrorModelResponse,
      },
      summary: 'Return all your created SMS templates',
      tags: ['SMS Templates'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(0n),
            Schema.isLessThanOrEqualToBigInt(100n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(50n))),
          offset: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
