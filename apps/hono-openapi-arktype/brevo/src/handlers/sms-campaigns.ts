import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ErrorModelSchema,
  GetCampaignRecipientsSchema,
  SendReportSchema,
  UpdateCampaignStatusSchema,
  GetSmsCampaignOverviewSchema,
  GetSmsCampaignStatsSchema,
  ErrorModelResponse,
  CreateModelResponse,
  CreatedProcessIdResponse,
} from '../components'

export const smsCampaignsHandler = new Hono()
  .get(
    '/smsCampaigns',
    describeRoute({
      operationId: 'getSmsCampaigns',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    campaigns: [
                      {
                        content: 'Visit our Store and get some discount !',
                        createdAt: '2017-06-01T12:30:00Z',
                        id: 2,
                        modifiedAt: '2017-05-01T12:30:00Z',
                        name: 'PROMO CODE',
                        organisationPrefix: 'MyCompany',
                        recipients: { exclusionLists: [13], lists: [21] },
                        scheduledAt: '2017-06-01T12:30:00Z',
                        sender: 'MyCompany',
                        sentDate: '2017-06-01T12:30:00Z',
                        statistics: {
                          answered: 2,
                          delivered: 2987,
                          hardBounces: 1,
                          processing: 0,
                          sent: 3000,
                          softBounces: 3,
                          unsubscriptions: 3,
                        },
                        status: 'sent',
                        unsubscribeInstruction: 'send Stop if you want to unsubscribe.',
                      },
                      {
                        content:
                          'Summer Sale is starting tomorrow. Get extra 10% with this code:SUM17',
                        createdAt: '2017-06-01T12:30:00Z',
                        id: 10,
                        modifiedAt: '2017-05-01T12:30:00Z',
                        name: 'SUMMER SALE',
                        organisationPrefix: '',
                        recipients: { exclusionLists: [13], lists: [21] },
                        scheduledAt: '2017-08-04T12:30:00Z',
                        sender: 'MyCompany',
                        statistics: {
                          answered: 2,
                          delivered: 2987,
                          hardBounces: 1,
                          processing: 0,
                          sent: 3000,
                          softBounces: 3,
                          unsubscriptions: 3,
                        },
                        status: 'draft',
                        unsubscribeInstruction: '',
                      },
                    ],
                    count: 12,
                  },
                },
              },
              schema: resolver(
                type({
                  'campaigns?': type(
                    type(GetSmsCampaignOverviewSchema).and(
                      type({
                        recipients: GetCampaignRecipientsSchema,
                        statistics: GetSmsCampaignStatsSchema,
                      }),
                    ),
                  ).array(),
                  'count?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of SMS campaigns retrieved'),
                }),
              ),
            },
          },
          description: 'SMS campaigns information',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Returns the information for all your created SMS campaigns',
      description:
        'Retrieve a paginated list of all your SMS campaigns with their statistics and recipient information. Results can be filtered by status and date range, with a default limit of 500 and maximum of 1000 per page. The sort order defaults to descending by creation date; date filters are only available when status is not passed or is set to sent.',
      tags: ['SMS Campaigns'],
    }),
    validator(
      'query',
      type({
        'status?': "'suspended' | 'archive' | 'sent' | 'queued' | 'draft' | 'inProcess'",
        'startDate?': 'string',
        'endDate?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
  .post(
    '/smsCampaigns',
    describeRoute({
      operationId: 'createSmsCampaign',
      responses: { '201': CreateModelResponse, '400': ErrorModelResponse },
      summary: 'Creates an SMS campaign',
      description:
        'Create a new SMS campaign with the required name, sender, and content fields. The sender name is limited to 11 alphanumeric characters or 15 numeric characters, and the content should stay within 160 characters per SMS segment. If a scheduledAt date is provided, listIds in recipients become mandatory; accounts under validation are limited to 4 total campaigns and campaigns with more than 10 recipients will be saved as draft.',
      tags: ['SMS Campaigns'],
    }),
    validator(
      'json',
      type({
        content: type('string').describe(
          'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS.\n',
        ),
        name: type('string').describe('Name of the campaign'),
        'organisationPrefix?': type('string').describe(
          'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
        ),
        'recipients?': type({
          'exclusionListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('List Id to exclude from the campaign'),
          )
            .array()
            .describe('List ids which have to be excluded from a campaign'),
          listIds: type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('List Id to send the campaign to'),
          )
            .array()
            .describe(
              'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
            ),
        }),
        'scheduledAt?': type('string').describe(
          'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
        ),
        sender: type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe(
            'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
          ),
        'unicodeEnabled?': type('boolean').describe(
          'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
        ),
        'unsubscribeInstruction?': type('string').describe(
          'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/smsCampaigns/:campaignId',
    describeRoute({
      operationId: 'getSmsCampaign',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    content: 'Visit our Store and get some discount !',
                    createdAt: '2017-06-01T12:30:00Z',
                    id: 2,
                    modifiedAt: '2017-05-01T12:30:00Z',
                    name: 'PROMO CODE',
                    organisationPrefix: 'MyCompany',
                    recipients: {
                      exclusionLists: [{ id: 13, name: 'Exclusion List' }],
                      lists: [{ id: 21, name: 'Main List' }],
                    },
                    scheduledAt: '2017-06-01T12:30:00Z',
                    sender: 'MyCompany',
                    sentDate: '2017-06-01T12:30:00Z',
                    statistics: {
                      answered: 2,
                      delivered: 2987,
                      hardBounces: 1,
                      processing: 0,
                      sent: 3000,
                      softBounces: 3,
                      unsubscriptions: 3,
                    },
                    status: 'sent',
                    tags: [],
                    unsubscribeInstruction: 'send Stop if you want to unsubscribe.',
                  },
                },
              },
              schema: resolver(
                type(GetSmsCampaignOverviewSchema).and(
                  type({
                    recipients: type({
                      'exclusionLists?': type(
                        type({
                          'id?': type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .describe('ID of the exclusion list'),
                          'name?': type('string').describe('Name of the exclusion list'),
                        }),
                      ).array(),
                      'lists?': type(
                        type({
                          'id?': type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .describe('ID of the list'),
                          'name?': type('string').describe('Name of the list'),
                        }),
                      ).array(),
                    }).describe(
                      'Recipients of the SMS campaign. For a single campaign, lists and exclusion lists are returned as objects with id and name.',
                    ),
                    statistics: GetSmsCampaignStatsSchema,
                    'tags?': type(type('string').describe('Tag name'))
                      .array()
                      .describe(
                        'Tags (labels) associated with the SMS campaign. Only available when retrieving a single campaign.',
                      ),
                  }),
                ),
              ),
            },
          },
          description: 'SMS campaign information',
        },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Get an SMS campaign',
      description:
        'Retrieve detailed information about a specific SMS campaign by its ID, including campaign content, sender, recipients with list names, statistics (delivered, sent, bounces, unsubscriptions, answered), and tags. Unlike the list endpoint, recipients are returned as objects with id and name fields rather than plain IDs.',
      tags: ['SMS Campaigns'],
    }),
    validator(
      'param',
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/smsCampaigns/:campaignId',
    describeRoute({
      operationId: 'updateSmsCampaign',
      responses: {
        '204': { content: {}, description: 'SMS campaign updated' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Update an SMS campaign',
      description:
        "Update an existing SMS campaign''s properties such as name, sender, content, recipients, scheduled date, organisation prefix, and unsubscribe instructions. The request body must contain at least one valid field to update. The campaign must exist and must be of type SMS; if a scheduledAt is provided, valid recipients must be present either in the request or already configured on the campaign.",
      tags: ['SMS Campaigns'],
    }),
    validator(
      'param',
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'content?': type('string').describe(
          'Content of the message. The **maximum characters used per SMS is 160**, if used more than that, it will be counted as more than one SMS\n',
        ),
        'name?': type('string').describe('Name of the campaign'),
        'organisationPrefix?': type('string').describe(
          'A recognizable prefix will ensure your audience knows who you are. Recommended by U.S. carriers. This will be added as your Brand Name before the message content. **Prefer verifying maximum length of 160 characters including this prefix in message content to avoid multiple sending of same sms.**',
        ),
        'recipients?': type({
          'exclusionListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('List Id to exclude from the campaign'),
          )
            .array()
            .describe('List ids which have to be excluded from a campaign'),
          listIds: type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('List Id to send the campaign to'),
          )
            .array()
            .describe(
              'Lists Ids to send the campaign to. **REQUIRED if scheduledAt is not empty**\n',
            ),
        }),
        'scheduledAt?': type('string').describe(
          'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.**\n',
        ),
        'sender?': type('string')
          .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
          .describe(
            'Name of the sender. **The number of characters is limited to 11 for alphanumeric characters and 15 for numeric characters**\n',
          ),
        'unicodeEnabled?': type('boolean').describe(
          'Format of the message. It indicates whether the content should be treated as unicode or not.\n',
        ),
        'unsubscribeInstruction?': type('string').describe(
          'Instructions to unsubscribe from future communications. Recommended by U.S. carriers. Must include **STOP** keyword. This will be added as instructions after the end of message content. **Prefer verifying maximum length of 160 characters including this instructions in message content to avoid multiple sending of same sms.**',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/smsCampaigns/:campaignId',
    describeRoute({
      operationId: 'deleteSmsCampaign',
      responses: {
        '204': { content: {}, description: 'SMS campaign has been deleted' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Delete an SMS campaign',
      description:
        'Delete an SMS campaign by its campaign ID. Only campaigns that have not been scheduled or sent can be deleted; attempting to delete a campaign that is queued, in process, or has been sent with recipients will return a 403 permission denied error.',
      tags: ['SMS Campaigns'],
    }),
    validator(
      'param',
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/exportRecipients',
    describeRoute({
      description:
        'It returns the background process ID which on completion calls the notify URL that you have set in the input.',
      operationId: 'requestSmsRecipientExport',
      responses: {
        '202': CreatedProcessIdResponse,
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: "Export an SMS campaign's recipients",
      tags: ['SMS Campaigns'],
    }),
    validator(
      'param',
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'notifyURL?': type('string.url').describe(
          'URL that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
        ),
        recipientsType: type(
          "'all' | 'delivered' | 'answered' | 'softBounces' | 'hardBounces' | 'unsubscribed'",
        ).describe('Filter the recipients based on how they interacted with the campaign'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendNow',
    describeRoute({
      operationId: 'sendSmsCampaignNow',
      responses: {
        '204': { content: {}, description: 'SMS campaign has been scheduled' },
        '400': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description: 'SMS Campaign could not be sent',
        },
        '402': {
          content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
          description:
            "You don't have enough credit to send your campaign. Please update your plan",
        },
        '404': ErrorModelResponse,
      },
      summary: 'Send your SMS campaign immediately',
      description:
        "Send an existing SMS campaign immediately by scheduling it for the current time. The system verifies your account''s SMS credit balance before dispatching; if credits are insufficient or the remaining credit is less than the number of recipients, a 402 error is returned. The campaign must have valid recipients and content already configured.",
      tags: ['SMS Campaigns'],
    }),
    validator(
      'param',
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendReport',
    describeRoute({
      description:
        'Send report of Sent and Archived campaign, to the specified email addresses, with respective data and a pdf attachment in detail.',
      operationId: 'sendSmsReport',
      responses: {
        '204': {
          content: {},
          description: 'Report has been successfully sent to the defined recipients',
        },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: "Send an SMS campaign's report",
      tags: ['SMS Campaigns'],
    }),
    validator(
      'param',
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', SendReportSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/smsCampaigns/:campaignId/sendTest',
    describeRoute({
      operationId: 'sendTestSms',
      responses: {
        '204': { content: {}, description: 'Test SMS has been sent successfully to the recipient' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  code: type('string').describe('Response code'),
                  message: type('string').describe('Response message'),
                  'unexistingSms?': type(
                    type('string.email').describe(
                      'Email addresses you tried to sent a SMS to, but not existing in your contacts',
                    ),
                  ).array(),
                  'withoutListSms?': type(
                    type('string.email').describe(
                      'Email addresses you sent a SMS to, without a contact list',
                    ),
                  ).array(),
                }),
              ),
            },
          },
          description: 'Test SMS could not be sent to the following email addresses',
        },
        '404': ErrorModelResponse,
      },
      summary: 'Send a test SMS campaign',
      description:
        'Send a test SMS to a specified phone number to preview the campaign before sending it to all recipients. The phone number must belong to one of your existing contacts in your Brevo account and must not be blacklisted. The number should include the country code (e.g. 33689965433).',
      tags: ['SMS Campaigns'],
    }),
    validator(
      'param',
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'json',
      type({
        'phoneNumber?': type('string').describe(
          'Mobile number of the recipient with the country code. This number **must belong to one of your contacts in Brevo account and must not be blacklisted**\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/smsCampaigns/:campaignId/status',
    describeRoute({
      operationId: 'updateSmsCampaignStatus',
      responses: {
        '204': { content: {}, description: 'The campaign status has been updated successfully' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: "Update a campaign's status",
      description:
        'Update the status of an SMS campaign, such as suspending, archiving, or replicating it. Available status values include suspended, archive, darchive, sent, queued, replicate, replicateTemplate, cancel, and draft. Note that the replicateTemplate status is only available for template type campaigns.',
      tags: ['SMS Campaigns'],
    }),
    validator(
      'param',
      type({
        campaignId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator('json', UpdateCampaignStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
