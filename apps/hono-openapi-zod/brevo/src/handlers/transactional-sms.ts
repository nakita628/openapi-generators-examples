import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  messageId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1511882900176220] }),
                }),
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
    validator('json', SendTransacSmsSchema),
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
                z.object({
                  messageId: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ examples: [1511882900176220] }),
                  reference: z.string().meta({ examples: ['ab1cde2fgh3i4jklmno'] }),
                  remainingCredits: z
                    .float32()
                    .meta({ description: 'Remaining SMS credits of the user', examples: [82.85] })
                    .exactOptional(),
                  smsCount: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: "Count of SMS's to send multiple text messages",
                      examples: [2],
                    })
                    .exactOptional(),
                  usedCredits: z
                    .float32()
                    .meta({ description: 'SMS credits used per text message', examples: [0.7] })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'SMS has been sent successfully to the recipient',
        },
        '400': ErrorModelResponse,
        '402': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: "You don't have enough credit to send your SMS. Please update your plan",
        },
        '429': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'Too many requests. Please retry after some time.',
        },
      },
      summary: 'Send SMS message to a mobile number',
      description:
        'Send a transactional SMS message to a single mobile number. The `sender`, `recipient`, and either `content` or `templateId` fields are required. The sender name is limited to 11 alphanumeric characters or 15 numeric characters, and the recipient must be a valid international phone number (6-15 digits, optional leading +). Tags can be a string or an array of up to 10 strings. The SMS type defaults to `transactional` but can be set to `marketing`; if the content includes a stop code, it is automatically treated as marketing. Returns the message ID, SMS count, credits used, and remaining credits.',
      tags: ['Transactional SMS'],
    }),
    validator('json', SendTransacSmsSchema),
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
                z.object({
                  accepted: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Number of accepted SMS for the timeframe',
                      examples: [252],
                    })
                    .exactOptional(),
                  blocked: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Number of blocked contact for the timeframe',
                      examples: [2],
                    })
                    .exactOptional(),
                  delivered: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Number of delivered SMS for the timeframe',
                      examples: [249],
                    })
                    .exactOptional(),
                  hardBounces: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of hardbounces for the timeframe', examples: [1] })
                    .exactOptional(),
                  range: z
                    .string()
                    .meta({
                      description: 'Time frame of the report',
                      examples: ['2016-09-08|2017-04-06'],
                    })
                    .exactOptional(),
                  rejected: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Number of rejected SMS for the timeframe',
                      examples: [8],
                    })
                    .exactOptional(),
                  replied: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Number of answered SMS for the timeframe',
                      examples: [12],
                    })
                    .exactOptional(),
                  requests: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of requests for the timeframe', examples: [263] })
                    .exactOptional(),
                  skipped: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of skipped SMS for the timeframe', examples: [1] })
                    .exactOptional(),
                  softBounces: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of softbounces for the timeframe', examples: [4] })
                    .exactOptional(),
                  unsubscribed: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Number of unsubscription for the timeframe',
                      examples: [6],
                    })
                    .exactOptional(),
                }),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        tag: z.string().exactOptional(),
      }),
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
                z.object({
                  events: z
                    .array(
                      z.object({
                        date: z
                          .string()
                          .meta({
                            description: 'UTC date-time on which the event has been generated',
                            examples: ['2017-03-12T12:30:00Z'],
                          })
                          .exactOptional(),
                        event: z
                          .enum([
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
                          ])
                          .meta({ description: 'Event which occurred', examples: ['accepted'] })
                          .exactOptional(),
                        messageId: z
                          .string()
                          .meta({
                            description: 'Message ID which generated the event',
                            examples: ['1472640582425378'],
                          })
                          .exactOptional(),
                        phoneNumber: z
                          .string()
                          .meta({
                            description: 'Phone number which has generated the event',
                            examples: [189001094],
                          })
                          .exactOptional(),
                        reason: z
                          .string()
                          .meta({
                            description:
                              'Reason of bounce (only available if the event is hardbounce or softbounce)',
                            examples: [
                              'Message is undeliverable due to an incorrect / invalid / blacklisted / permanently barred MSISDN for this operator',
                            ],
                          })
                          .exactOptional(),
                        reply: z.string().exactOptional(),
                        tag: z
                          .string()
                          .meta({
                            description: 'Tag of the SMS which generated the event',
                            examples: ['CabWaiting'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        phoneNumber: z.string().exactOptional(),
        event: z
          .enum([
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
          ])
          .exactOptional(),
        tags: z.string().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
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
                z.object({
                  reports: z
                    .array(
                      z.object({
                        accepted: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of accepted SMS for the date',
                            examples: [85],
                          })
                          .exactOptional(),
                        blocked: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of blocked contact for the date',
                            examples: [0],
                          })
                          .exactOptional(),
                        date: z.iso
                          .date()
                          .meta({
                            description: 'Date for which statistics are retrieved',
                            examples: ['2017-03-17'],
                          })
                          .exactOptional(),
                        delivered: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of delivered SMS for the date',
                            examples: [85],
                          })
                          .exactOptional(),
                        hardBounces: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of hardbounces for the date',
                            examples: [1],
                          })
                          .exactOptional(),
                        rejected: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of rejected SMS for the date',
                            examples: [1],
                          })
                          .exactOptional(),
                        replied: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of answered SMS for the date',
                            examples: [2],
                          })
                          .exactOptional(),
                        requests: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Number of requests for the date', examples: [87] })
                          .exactOptional(),
                        skipped: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of skipped SMS for the date',
                            examples: [1],
                          })
                          .exactOptional(),
                        softBounces: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of softbounces for the date',
                            examples: [1],
                          })
                          .exactOptional(),
                        unsubscribed: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'Number of unsubscription for the date',
                            examples: [1],
                          })
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        tag: z.string().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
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
                z.object({
                  count: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Count of transactional sms templates', examples: [1] })
                    .exactOptional(),
                  templates: z
                    .array(
                      z.object({
                        id: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'ID of the template', examples: [4] })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({
                            description: 'Name of the template',
                            examples: ['Order Confirmation - EN'],
                          })
                          .exactOptional(),
                        short_url_enabled: z
                          .boolean()
                          .meta({ description: 'URL shortening is enabled', examples: [false] })
                          .exactOptional(),
                        message: z
                          .string()
                          .meta({
                            description: 'message content for the sms',
                            examples: ['Thanks for your order !'],
                          })
                          .exactOptional(),
                        compliance: z
                          .object({
                            compliance_toggle: z
                              .boolean()
                              .meta({ description: 'US compliance is enabled.', examples: [true] })
                              .exactOptional(),
                            organisation_prefix: z
                              .string()
                              .meta({
                                description:
                                  'A recognizable prefix will ensure your audience knows who you are. Recommended by the U.S. carriers.',
                                examples: ['BREVO'],
                              })
                              .exactOptional(),
                            stop_keyword: z
                              .string()
                              .meta({
                                description:
                                  'Instructions to unsubscribe from future communications. Must include STOP keyword.',
                                examples: ['STOP'],
                              })
                              .exactOptional(),
                          })
                          .meta({ description: 'Manage US compliance' })
                          .exactOptional(),
                        encryption: z
                          .boolean()
                          .meta({ description: 'Enable Unicode encryption.' })
                          .exactOptional(),
                        unicode_sms: z
                          .boolean()
                          .meta({
                            description: 'Support unicode characters in the sms.',
                            examples: [true],
                          })
                          .exactOptional(),
                        media_file: z
                          .string()
                          .meta({
                            description: 'file name of the media.',
                            examples: ['brv-logo.png'],
                          })
                          .exactOptional(),
                        media_file_size: z
                          .string()
                          .meta({ description: 'file size in bytes.', examples: [39752] })
                          .exactOptional(),
                        media_url: z
                          .string()
                          .meta({
                            description: 'URL of the image.',
                            examples: [
                              'https://img-st2.mailinblue.com/1232/images/content_library/original/69282fe28f55fd22de6e0cf9.png',
                            ],
                          })
                          .exactOptional(),
                        createdAt: z
                          .string()
                          .meta({
                            description:
                              'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                            examples: ['2025-05-01T12:30:00Z'],
                          })
                          .exactOptional(),
                        updatedAt: z
                          .string()
                          .meta({
                            description:
                              'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                            examples: ['2025-05-01T12:30:00Z'],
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
        '400': ErrorModelResponse,
      },
      summary: 'Return all your created SMS templates',
      tags: ['SMS Templates'],
    }),
    validator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
