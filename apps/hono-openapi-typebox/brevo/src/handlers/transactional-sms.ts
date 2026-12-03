import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, SendTransacSmsSchema, ErrorModelResponse } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({ messageId: Type.Integer({ examples: [1511882900176220] }) }),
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
    validator('json', toStandardSchemaV1(SendTransacSmsSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    messageId: Type.Integer({ examples: [1511882900176220] }),
                    reference: Type.String({ examples: ['ab1cde2fgh3i4jklmno'] }),
                    remainingCredits: Type.Optional(
                      Type.Number({
                        description: 'Remaining SMS credits of the user',
                        examples: [82.85],
                      }),
                    ),
                    smsCount: Type.Optional(
                      Type.Integer({
                        description: "Count of SMS's to send multiple text messages",
                        examples: [2],
                      }),
                    ),
                    usedCredits: Type.Optional(
                      Type.Number({
                        description: 'SMS credits used per text message',
                        examples: [0.7],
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
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: "You don't have enough credit to send your SMS. Please update your plan",
        },
        '429': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) },
          },
          description: 'Too many requests. Please retry after some time.',
        },
      },
      summary: 'Send SMS message to a mobile number',
      description:
        'Send a transactional SMS message to a single mobile number. The `sender`, `recipient`, and either `content` or `templateId` fields are required. The sender name is limited to 11 alphanumeric characters or 15 numeric characters, and the recipient must be a valid international phone number (6-15 digits, optional leading +). Tags can be a string or an array of up to 10 strings. The SMS type defaults to `transactional` but can be set to `marketing`; if the content includes a stop code, it is automatically treated as marketing. Returns the message ID, SMS count, credits used, and remaining credits.',
      tags: ['Transactional SMS'],
    }),
    validator('json', toStandardSchemaV1(SendTransacSmsSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    accepted: Type.Optional(
                      Type.Integer({
                        description: 'Number of accepted SMS for the timeframe',
                        examples: [252],
                      }),
                    ),
                    blocked: Type.Optional(
                      Type.Integer({
                        description: 'Number of blocked contact for the timeframe',
                        examples: [2],
                      }),
                    ),
                    delivered: Type.Optional(
                      Type.Integer({
                        description: 'Number of delivered SMS for the timeframe',
                        examples: [249],
                      }),
                    ),
                    hardBounces: Type.Optional(
                      Type.Integer({
                        description: 'Number of hardbounces for the timeframe',
                        examples: [1],
                      }),
                    ),
                    range: Type.Optional(
                      Type.String({
                        description: 'Time frame of the report',
                        examples: ['2016-09-08|2017-04-06'],
                      }),
                    ),
                    rejected: Type.Optional(
                      Type.Integer({
                        description: 'Number of rejected SMS for the timeframe',
                        examples: [8],
                      }),
                    ),
                    replied: Type.Optional(
                      Type.Integer({
                        description: 'Number of answered SMS for the timeframe',
                        examples: [12],
                      }),
                    ),
                    requests: Type.Optional(
                      Type.Integer({
                        description: 'Number of requests for the timeframe',
                        examples: [263],
                      }),
                    ),
                    skipped: Type.Optional(
                      Type.Integer({
                        description: 'Number of skipped SMS for the timeframe',
                        examples: [1],
                      }),
                    ),
                    softBounces: Type.Optional(
                      Type.Integer({
                        description: 'Number of softbounces for the timeframe',
                        examples: [4],
                      }),
                    ),
                    unsubscribed: Type.Optional(
                      Type.Integer({
                        description: 'Number of unsubscription for the timeframe',
                        examples: [6],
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
      toStandardSchemaV1(
        Type.Object({
          startDate: Type.Optional(Type.String()),
          endDate: Type.Optional(Type.String()),
          days: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tag: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object({
                    events: Type.Optional(
                      Type.Array(
                        Type.Object({
                          date: Type.Optional(
                            Type.String({
                              description: 'UTC date-time on which the event has been generated',
                              examples: ['2017-03-12T12:30:00Z'],
                            }),
                          ),
                          event: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('bounces'),
                                Type.Literal('hardBounces'),
                                Type.Literal('softBounces'),
                                Type.Literal('delivered'),
                                Type.Literal('sent'),
                                Type.Literal('accepted'),
                                Type.Literal('unsubscription'),
                                Type.Literal('replies'),
                                Type.Literal('blocked'),
                                Type.Literal('rejected'),
                                Type.Literal('skipped'),
                              ],
                              { description: 'Event which occurred', examples: ['accepted'] },
                            ),
                          ),
                          messageId: Type.Optional(
                            Type.String({
                              description: 'Message ID which generated the event',
                              examples: ['1472640582425378'],
                            }),
                          ),
                          phoneNumber: Type.Optional(
                            Type.String({
                              description: 'Phone number which has generated the event',
                              examples: [189001094],
                            }),
                          ),
                          reason: Type.Optional(
                            Type.String({
                              description:
                                'Reason of bounce (only available if the event is hardbounce or softbounce)',
                              examples: [
                                'Message is undeliverable due to an incorrect / invalid / blacklisted / permanently barred MSISDN for this operator',
                              ],
                            }),
                          ),
                          reply: Type.Optional(Type.String()),
                          tag: Type.Optional(
                            Type.String({
                              description: 'Tag of the SMS which generated the event',
                              examples: ['CabWaiting'],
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          startDate: Type.Optional(Type.String()),
          endDate: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          days: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          phoneNumber: Type.Optional(Type.String()),
          event: Type.Optional(
            Type.Union([
              Type.Literal('bounces'),
              Type.Literal('hardBounces'),
              Type.Literal('softBounces'),
              Type.Literal('delivered'),
              Type.Literal('sent'),
              Type.Literal('accepted'),
              Type.Literal('unsubscription'),
              Type.Literal('replies'),
              Type.Literal('blocked'),
              Type.Literal('rejected'),
              Type.Literal('skipped'),
            ]),
          ),
          tags: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    reports: Type.Optional(
                      Type.Array(
                        Type.Object({
                          accepted: Type.Optional(
                            Type.Integer({
                              description: 'Number of accepted SMS for the date',
                              examples: [85],
                            }),
                          ),
                          blocked: Type.Optional(
                            Type.Integer({
                              description: 'Number of blocked contact for the date',
                              examples: [0],
                            }),
                          ),
                          date: Type.Optional(
                            Type.String({
                              format: 'date',
                              description: 'Date for which statistics are retrieved',
                              examples: ['2017-03-17'],
                            }),
                          ),
                          delivered: Type.Optional(
                            Type.Integer({
                              description: 'Number of delivered SMS for the date',
                              examples: [85],
                            }),
                          ),
                          hardBounces: Type.Optional(
                            Type.Integer({
                              description: 'Number of hardbounces for the date',
                              examples: [1],
                            }),
                          ),
                          rejected: Type.Optional(
                            Type.Integer({
                              description: 'Number of rejected SMS for the date',
                              examples: [1],
                            }),
                          ),
                          replied: Type.Optional(
                            Type.Integer({
                              description: 'Number of answered SMS for the date',
                              examples: [2],
                            }),
                          ),
                          requests: Type.Optional(
                            Type.Integer({
                              description: 'Number of requests for the date',
                              examples: [87],
                            }),
                          ),
                          skipped: Type.Optional(
                            Type.Integer({
                              description: 'Number of skipped SMS for the date',
                              examples: [1],
                            }),
                          ),
                          softBounces: Type.Optional(
                            Type.Integer({
                              description: 'Number of softbounces for the date',
                              examples: [1],
                            }),
                          ),
                          unsubscribed: Type.Optional(
                            Type.Integer({
                              description: 'Number of unsubscription for the date',
                              examples: [1],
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
      toStandardSchemaV1(
        Type.Object({
          startDate: Type.Optional(Type.String()),
          endDate: Type.Optional(Type.String()),
          days: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          tag: Type.Optional(Type.String()),
          sort: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Integer({
                        description: 'Count of transactional sms templates',
                        examples: [1],
                      }),
                    ),
                    templates: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(
                            Type.Integer({ description: 'ID of the template', examples: [4] }),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description: 'Name of the template',
                              examples: ['Order Confirmation - EN'],
                            }),
                          ),
                          short_url_enabled: Type.Optional(
                            Type.Boolean({
                              description: 'URL shortening is enabled',
                              examples: [false],
                            }),
                          ),
                          message: Type.Optional(
                            Type.String({
                              description: 'message content for the sms',
                              examples: ['Thanks for your order !'],
                            }),
                          ),
                          compliance: Type.Optional(
                            Type.Object(
                              {
                                compliance_toggle: Type.Optional(
                                  Type.Boolean({
                                    description: 'US compliance is enabled.',
                                    examples: [true],
                                  }),
                                ),
                                organisation_prefix: Type.Optional(
                                  Type.String({
                                    description:
                                      'A recognizable prefix will ensure your audience knows who you are. Recommended by the U.S. carriers.',
                                    examples: ['BREVO'],
                                  }),
                                ),
                                stop_keyword: Type.Optional(
                                  Type.String({
                                    description:
                                      'Instructions to unsubscribe from future communications. Must include STOP keyword.',
                                    examples: ['STOP'],
                                  }),
                                ),
                              },
                              { description: 'Manage US compliance' },
                            ),
                          ),
                          encryption: Type.Optional(
                            Type.Boolean({ description: 'Enable Unicode encryption.' }),
                          ),
                          unicode_sms: Type.Optional(
                            Type.Boolean({
                              description: 'Support unicode characters in the sms.',
                              examples: [true],
                            }),
                          ),
                          media_file: Type.Optional(
                            Type.String({
                              description: 'file name of the media.',
                              examples: ['brv-logo.png'],
                            }),
                          ),
                          media_file_size: Type.Optional(
                            Type.String({ description: 'file size in bytes.', examples: [39752] }),
                          ),
                          media_url: Type.Optional(
                            Type.String({
                              description: 'URL of the image.',
                              examples: [
                                'https://img-st2.mailinblue.com/1232/images/content_library/original/69282fe28f55fd22de6e0cf9.png',
                              ],
                            }),
                          ),
                          createdAt: Type.Optional(
                            Type.String({
                              description:
                                'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                              examples: ['2025-05-01T12:30:00Z'],
                            }),
                          ),
                          updatedAt: Type.Optional(
                            Type.String({
                              description:
                                'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                              examples: ['2025-05-01T12:30:00Z'],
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
