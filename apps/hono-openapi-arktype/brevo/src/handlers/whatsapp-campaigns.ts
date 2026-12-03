import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  WhatsappCampStatsSchema,
  VariablesItemsSchema,
  ErrorModelResponse,
  CreateModelResponse,
} from '../components'

export const whatsappCampaignsHandler = new Hono()
  .get(
    '/whatsappCampaigns',
    describeRoute({
      operationId: 'getWhatsAppCampaigns',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    campaigns: [
                      {
                        campaignName: 'campaign_22',
                        campaignStatus: 'sent',
                        createdAt: '2017-05-01T12:30:00Z',
                        errorReason: 'NONE',
                        id: 1672035851100690,
                        invalidatedContacts: 0,
                        modifiedAt: '2017-05-01T12:30:00Z',
                        readPercentage: 28.57,
                        scheduledAt: '2022-12-27T09:50:00Z',
                        stats: { delivered: 3, notSent: 4, read: 2, sent: 3, unsubscribe: 0 },
                        templateId: 637660278078655,
                      },
                    ],
                    count: 23,
                  },
                },
              },
              schema: resolver(
                type({
                  'campaigns?': type(
                    type({
                      campaignName: type('string').describe('Name of the WhatsApp Campaign'),
                      campaignStatus: type(
                        "'draft' | 'scheduled' | 'pending' | 'approved' | 'running' | 'suspended' | 'rejected' | 'sent'",
                      ).describe('Status of the Whatsapp Campaign'),
                      createdAt: type('string').describe(
                        'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                      ),
                      'errorReason?': type('string').describe(
                        'Error Reason associated with the WhatsApp campaign sending',
                      ),
                      id: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('ID of the WhatsApp Campaign'),
                      'invalidatedContacts?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Count of invalidated contacts'),
                      modifiedAt: type('string').describe(
                        'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                      ),
                      'readPercentage?': type('number')
                        .atLeast(-3.4028234663852886e38)
                        .atMost(3.4028234663852886e38)
                        .describe('Read percentage of the the whatsapp campaign created'),
                      scheduledAt: type('string').describe(
                        'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
                      ),
                      'stats?': WhatsappCampStatsSchema,
                      templateId: type('string').describe('Id of the WhatsApp template'),
                    }),
                  ).array(),
                  'count?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of WhatsApp campaigns retrieved'),
                }),
              ),
            },
          },
          description: 'WhatsApp campaigns information',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Return all your created WhatsApp campaigns',
      description:
        'Retrieve a paginated list of all your WhatsApp campaigns with their statistics and metadata. Results can be filtered by creation date range using startDate and endDate, with a default limit of 50 and maximum of 100 per page. The sort order defaults to descending by modification date.',
      tags: ['WhatsApp Campaigns'],
    }),
    validator(
      'query',
      type({
        'startDate?': 'string',
        'endDate?': 'string',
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
  .post(
    '/whatsappCampaigns',
    describeRoute({
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\n<Note>This API requires the List and Segment ids as recipients in Body params.You can use the below Contact endpoints to get the required information.\n[Get all the Lists](https://developers.brevo.com/reference/getlists-1)\n[Get all the Segments](https://developers.brevo.com/reference/getsegments)</Note>',
      operationId: 'createWhatsAppCampaign',
      responses: { '201': CreateModelResponse, '400': ErrorModelResponse },
      summary: 'Create and Send a WhatsApp campaign',
      tags: ['WhatsApp Campaigns'],
    }),
    validator(
      'json',
      type({
        name: type('string').describe('Name of the WhatsApp campaign creation'),
        recipients: type({
          'excludedListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe('List ids to exclude from the campaign'),
          'listIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
            ),
          'segments?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
            ),
        }).describe('Segment ids and List ids to include/exclude from campaign'),
        scheduledAt: type('string').describe(
          'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
        ),
        templateId: type('number.integer').describe(
          'Id of the WhatsApp template in **approved** state',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsappCampaigns/config',
    describeRoute({
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating WhatsApp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>',
      operationId: 'getWhatsAppConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    businessStatus: 'verified',
                    phoneNumberNameStatus: 'APPROVED',
                    phoneNumberQuality: 'GREEN',
                    sendingLimit: 'TIER_1K',
                    whatsappBusinessAccountID: 105569359072383,
                    whatsappBusinessAccountStatus: 'APPROVED',
                  },
                },
              },
              schema: resolver(
                type({
                  'businessStatus?': type('string').describe(
                    'Verification status information of the Business account',
                  ),
                  'phoneNumberNameStatus?': type("'APPROVED' | 'PENDING' | 'REJECTED'").describe(
                    'Status of the name associated with WhatsApp Phone number',
                  ),
                  'phoneNumberQuality?': type("'GREEN' | 'YELLOW' | 'RED'").describe(
                    'Quality status of phone number associated with WhatsApp account. There are three quality ratings. example - **High (GREEN) , Medium (YELLOW) and Low(RED)**',
                  ),
                  'sendingLimit?': type('string').describe('Sending limit of the WhatsApp account'),
                  'whatsappBusinessAccountId?': type('string').describe(
                    'Id of the WhatsApp business account',
                  ),
                  'whatsappBusinessAccountStatus?': type(
                    "'APPROVED' | 'PENDING' | 'REJECTED'",
                  ).describe('Status information related to WhatsApp Api account'),
                }),
              ),
            },
          },
          description: 'Get all the information of your WhatsApp API account',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Get your WhatsApp API account information',
      tags: ['WhatsApp Campaigns'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whatsappCampaigns/template',
    describeRoute({
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating WhatsApp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>',
      operationId: 'createWhatsAppTemplate',
      responses: { '201': CreateModelResponse, '400': ErrorModelResponse },
      summary: 'Create a WhatsApp template',
      tags: ['WhatsApp Campaigns'],
    }),
    validator(
      'json',
      type({
        bodyText: type('string').describe(
          'Body of the template. **Maximum allowed characters are 1024**',
        ),
        category: type("'MARKETING' | 'UTILITY'").describe('Category of the template'),
        'headerText?': type('string').describe(
          'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
        ),
        language: type('string').describe(
          'Language of the template. For Example :\n**en** for English\n',
        ),
        'mediaUrl?': type('string').describe(
          'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
        ),
        name: type('string').describe('Name of the template'),
        'source?': type("'Automation' | 'Conversations'").describe('source of the template'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsappCampaigns/template-list',
    describeRoute({
      operationId: 'getWhatsAppTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    count: 2,
                    templates: [
                      {
                        category: 'MARKETING',
                        createdAt: '2017-05-01T12:30:00Z',
                        errorReason: 'NONE',
                        id: 235,
                        language: 'en',
                        modifiedAt: '2017-05-01T12:30:00Z',
                        name: 'campaign_22',
                        status: 'approved',
                        type: 'whatsapp',
                      },
                      {
                        category: 'MARKETING',
                        createdAt: '2017-0',
                        errorReason: 'NONE',
                        id: 124,
                        language: '',
                        modifiedAt: '2017-05-01T12:30:00Z',
                        name: 'test-template',
                        status: 'draft',
                        type: 'whatsapp',
                      },
                    ],
                  },
                },
              },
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
                    .describe('Number of whatsApp templates retrieved'),
                  'templates?': type(
                    type({
                      category: type('string').describe('category of the template'),
                      createdAt: type('string').describe(
                        'Creation UTC date-time of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                      ),
                      'errorReason?': type('string').describe(
                        'Error reason in the template creation',
                      ),
                      id: type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('ID of the whatsApp template'),
                      language: type('string').describe('Language in which template exists'),
                      modifiedAt: type('string').describe(
                        'UTC date-time of last modification of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                      ),
                      name: type('string').describe('Name of the whatsApp template'),
                      status: type('string').describe('Status of the whatsApp template'),
                      type: type('string').describe('Type of the whatsApp template'),
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: 'WhatsApp templates informations',
        },
        '400': ErrorModelResponse,
      },
      summary: 'Return all your created WhatsApp templates',
      description:
        'Retrieve a paginated list of all your WhatsApp templates with their status, category, language, and metadata. Results can be filtered by creation date range and optionally by source (Automation or Conversations), with a default limit of 50 and maximum of 100 per page. The sort order defaults to descending by modification date.',
      tags: ['WhatsApp Campaigns'],
    }),
    validator(
      'query',
      type({
        'startDate?': 'string',
        'endDate?': 'string',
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
        'source?': "'Automation' | 'Conversations'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/whatsappCampaigns/template/approval/:templateId',
    describeRoute({
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating WhatsApp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>',
      operationId: 'sendWhatsAppTemplateApproval',
      responses: {
        '200': { content: {}, description: 'WhatsApp template sent for approval' },
        '400': ErrorModelResponse,
      },
      summary: 'Send your WhatsApp template for approval',
      tags: ['WhatsApp Campaigns'],
    }),
    validator(
      'param',
      type({
        templateId: type('string')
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
  .get(
    '/whatsappCampaigns/:campaignId',
    describeRoute({
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\n<Note>This API requires the List and Segment ids as recipients in Body params.You can use the below Contact endpoints to get the required information.\n[Get all the Lists](https://developers.brevo.com/reference/getlists-1)\n[Get all the Segments](https://developers.brevo.com/reference/getsegments)</Note>',
      operationId: 'getWhatsAppCampaign',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    campaignName: 'Test WhatsApp Campaign',
                    campaignStatus: 'sent',
                    createdAt: '2022-12-26T06:50:00Z',
                    id: 1672035851100690,
                    modifiedAt: '2022-12-26T08:50:00Z',
                    recipients: { excludedLists: [45], includedLists: [22], type: 'list' },
                    scheduledAt: '2022-12-27T09:50:00Z',
                    senderNumber: 9368207029,
                    stats: {
                      delivered: '3,',
                      notSent: 4,
                      read: '2,',
                      sent: '3,',
                      unsubscribe: '0,',
                    },
                    template: {
                      body_variable: [],
                      button_type: 'CALL_TO_ACTION',
                      category: 'MARKETING',
                      components: [
                        { text: 'making it look like readable English.', type: 'BODY' },
                        {
                          buttons: [
                            { text: 'vLorem Ipsum is simply du', type: 'URL', url: 'app.brevo' },
                            {
                              phone_number: '+918800613137',
                              text: 'Lorem Ipsum is simply dum',
                              type: 'PHONE_NUMBER',
                            },
                          ],
                          type: 'BUTTONS',
                        },
                      ],
                      contains_button: true,
                      display_header: false,
                      header_footer: true,
                      header_type: 'text',
                      header_variables: [
                        {
                          datatype: 'text',
                          default: 'INVALID HEADER',
                          index: 1,
                          name: 'FIRSTNAME',
                        },
                      ],
                      language: 'en',
                      name: 'official_campaign8',
                    },
                  },
                },
              },
              schema: resolver(
                type({
                  campaignName: type('string').describe('Name of the WhatsApp Campaign'),
                  campaignStatus: type(
                    "'draft' | 'scheduled' | 'pending' | 'approved' | 'running' | 'suspended' | 'rejected' | 'sent'",
                  ).describe('Status of the WhatsApp Campaign'),
                  createdAt: type('string').describe(
                    'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                  ),
                  id: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('ID of the WhatsApp Campaign'),
                  modifiedAt: type('string').describe(
                    'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                  ),
                  'scheduledAt?': type('string').describe(
                    'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
                  ),
                  recipients: type({
                    'excludedLists?': type(
                      type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    )
                      .array()
                      .describe('List of excluded list IDs'),
                    'includedLists?': type(
                      type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    )
                      .array()
                      .describe('List of included list IDs'),
                    'segments?': type(
                      type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    )
                      .array()
                      .describe('List of segment IDs'),
                    'type?': type('string').describe('Type of recipients (list or segment)'),
                  }).describe('Recipients of the WhatsApp Campaign'),
                  senderNumber: type('string').describe('Sender of the WhatsApp Campaign'),
                  'stats?': WhatsappCampStatsSchema,
                  template: type({
                    'body_variables?': type(VariablesItemsSchema)
                      .array()
                      .describe('array of variables item variables'),
                    'button_type?': 'string',
                    'category?': type('string').describe('description of the template'),
                    'components?': type(type({ 'text?': 'string', 'type?': 'string' }))
                      .array()
                      .describe('array of component item objects'),
                    'contains_button?': 'boolean',
                    'display_header?': 'boolean',
                    'header_type?': type('string').describe('type of header'),
                    'header_variables?': type(VariablesItemsSchema)
                      .array()
                      .describe('array of variables item object'),
                    'hide_footer?': 'boolean',
                    'language?': type('string').describe('language of the template'),
                    'name?': type('string').describe('name of the template'),
                  }),
                }),
              ),
            },
          },
          description: 'Get whatsApp campaign information on the basis of campaignId',
        },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Get a WhatsApp campaign',
      tags: ['WhatsApp Campaigns'],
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
    '/whatsappCampaigns/:campaignId',
    describeRoute({
      description:
        '<Note>You can use this API for WhatsApp only if you have setup your WhatsApp account on Brevo platform. To setup your WhatsApp account, follow the steps in the guide below.\n[Activating Whatsapp](https://developers.brevo.com/docs/whatsapp-campaigns-1) in your account</Note>\n<Note>This API requires the List and Segment ids as recipients in Body params.You can use the below Contact endpoints to get the required information.\n[Get all the Lists](https://developers.brevo.com/reference/getlists-1)\n[Get all the Segments](https://developers.brevo.com/reference/getsegments)</Note>',
      operationId: 'updateWhatsAppCampaign',
      responses: {
        '204': { content: {}, description: 'WhatsApp campaign has been deleted' },
        '400': ErrorModelResponse,
      },
      summary: 'Update a WhatsApp campaign',
      tags: ['WhatsApp Campaigns'],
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
        'campaignName?': type('string').describe('Name of the campaign'),
        'campaignStatus?': type("'scheduled' | 'suspended'").describe('Status of the campaign'),
        'recipients?': type({
          'excludedListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe('List ids to exclude from the campaign'),
          'listIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
            ),
          'segments?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .array()
            .describe(
              '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
            ),
        }).describe('Segment ids and List ids to include/exclude from campaign'),
        'rescheduleFor?': type('string').describe(
          'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whatsappCampaigns/:campaignId',
    describeRoute({
      operationId: 'deleteWhatsAppCampaign',
      responses: {
        '204': { content: {}, description: 'WhatsApp campaign has been deleted' },
        '400': ErrorModelResponse,
        '404': ErrorModelResponse,
      },
      summary: 'Delete a WhatsApp campaign',
      description:
        'Delete a WhatsApp campaign by its campaign ID. The campaign must exist; if the campaign ID is not found, a 404 error is returned. This action is permanent and cannot be undone.',
      tags: ['WhatsApp Campaigns'],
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
