import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  messageId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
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
                type({
                  messageId: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  reference: 'string',
                  'remainingCredits?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38)
                    .describe('Remaining SMS credits of the user'),
                  'smsCount?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe("Count of SMS's to send multiple text messages"),
                  'usedCredits?': type('number')
                    .atLeast(-3.4028234663852886e38)
                    .atMost(3.4028234663852886e38)
                    .describe('SMS credits used per text message'),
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
                type({
                  'accepted?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of accepted SMS for the timeframe'),
                  'blocked?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of blocked contact for the timeframe'),
                  'delivered?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of delivered SMS for the timeframe'),
                  'hardBounces?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of hardbounces for the timeframe'),
                  'range?': type('string').describe('Time frame of the report'),
                  'rejected?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of rejected SMS for the timeframe'),
                  'replied?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of answered SMS for the timeframe'),
                  'requests?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of requests for the timeframe'),
                  'skipped?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of skipped SMS for the timeframe'),
                  'softBounces?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of softbounces for the timeframe'),
                  'unsubscribed?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of unsubscription for the timeframe'),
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
      type({
        'startDate?': 'string',
        'endDate?': 'string',
        'days?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tag?': 'string',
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
                type({
                  'events?': type(
                    type({
                      'date?': type('string').describe(
                        'UTC date-time on which the event has been generated',
                      ),
                      'event?': type(
                        "'bounces' | 'hardBounces' | 'softBounces' | 'delivered' | 'sent' | 'accepted' | 'unsubscription' | 'replies' | 'blocked' | 'rejected' | 'skipped'",
                      ).describe('Event which occurred'),
                      'messageId?': type('string').describe('Message ID which generated the event'),
                      'phoneNumber?': type('string').describe(
                        'Phone number which has generated the event',
                      ),
                      'reason?': type('string').describe(
                        'Reason of bounce (only available if the event is hardbounce or softbounce)',
                      ),
                      'reply?': 'string',
                      'tag?': type('string').describe('Tag of the SMS which generated the event'),
                    }),
                  ).array(),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'startDate?': 'string',
        'endDate?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'days?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'phoneNumber?': 'string',
        'event?':
          "'bounces' | 'hardBounces' | 'softBounces' | 'delivered' | 'sent' | 'accepted' | 'unsubscription' | 'replies' | 'blocked' | 'rejected' | 'skipped'",
        'tags?': 'string',
        'sort?': "'asc' | 'desc'",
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
                type({
                  'reports?': type(
                    type({
                      'accepted?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Number of accepted SMS for the date'),
                      'blocked?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Number of blocked contact for the date'),
                      'date?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('Date for which statistics are retrieved'),
                      'delivered?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Number of delivered SMS for the date'),
                      'hardBounces?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Number of hardbounces for the date'),
                      'rejected?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Number of rejected SMS for the date'),
                      'replied?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Number of answered SMS for the date'),
                      'requests?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Number of requests for the date'),
                      'skipped?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Number of skipped SMS for the date'),
                      'softBounces?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Number of softbounces for the date'),
                      'unsubscribed?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Number of unsubscription for the date'),
                    }),
                  ).array(),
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
      type({
        'startDate?': 'string',
        'endDate?': 'string',
        'days?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'tag?': 'string',
        'sort?': "'asc' | 'desc'",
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
                type({
                  'count?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Count of transactional sms templates'),
                  'templates?': type(
                    type({
                      'id?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('ID of the template'),
                      'name?': type('string').describe('Name of the template'),
                      'short_url_enabled?': type('boolean').describe('URL shortening is enabled'),
                      'message?': type('string').describe('message content for the sms'),
                      'compliance?': type({
                        'compliance_toggle?': type('boolean').describe('US compliance is enabled.'),
                        'organisation_prefix?': type('string').describe(
                          'A recognizable prefix will ensure your audience knows who you are. Recommended by the U.S. carriers.',
                        ),
                        'stop_keyword?': type('string').describe(
                          'Instructions to unsubscribe from future communications. Must include STOP keyword.',
                        ),
                      }).describe('Manage US compliance'),
                      'encryption?': type('boolean').describe('Enable Unicode encryption.'),
                      'unicode_sms?': type('boolean').describe(
                        'Support unicode characters in the sms.',
                      ),
                      'media_file?': type('string').describe('file name of the media.'),
                      'media_file_size?': type('string').describe('file size in bytes.'),
                      'media_url?': type('string').describe('URL of the image.'),
                      'createdAt?': type('string').describe(
                        'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                      ),
                      'updatedAt?': type('string').describe(
                        'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                      ),
                    }),
                  ).array(),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
