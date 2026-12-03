import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  campaigns: z
                    .array(
                      z.object({
                        campaignName: z
                          .string()
                          .meta({
                            description: 'Name of the WhatsApp Campaign',
                            examples: ['Test Campaign'],
                          }),
                        campaignStatus: z
                          .enum([
                            'draft',
                            'scheduled',
                            'pending',
                            'approved',
                            'running',
                            'suspended',
                            'rejected',
                            'sent',
                          ])
                          .meta({
                            description: 'Status of the Whatsapp Campaign',
                            examples: ['draft'],
                          }),
                        createdAt: z
                          .string()
                          .meta({
                            description:
                              'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                            examples: ['2017-06-01T12:30:00Z'],
                          }),
                        errorReason: z
                          .string()
                          .meta({
                            description:
                              'Error Reason associated with the WhatsApp campaign sending',
                          })
                          .exactOptional(),
                        id: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'ID of the WhatsApp Campaign',
                            examples: [1672035851100690],
                          }),
                        invalidatedContacts: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'Count of invalidated contacts', examples: [0] })
                          .exactOptional(),
                        modifiedAt: z
                          .string()
                          .meta({
                            description:
                              'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                            examples: ['2017-05-01T12:30:00Z'],
                          }),
                        readPercentage: z
                          .float32()
                          .meta({
                            description: 'Read percentage of the the whatsapp campaign created',
                            examples: [28.57],
                          })
                          .exactOptional(),
                        scheduledAt: z
                          .string()
                          .meta({
                            description:
                              'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
                            examples: ['2017-06-01T12:30:00Z'],
                          }),
                        stats: WhatsappCampStatsSchema.exactOptional(),
                        templateId: z
                          .string()
                          .meta({
                            description: 'Id of the WhatsApp template',
                            examples: [637660278078655],
                          }),
                      }),
                    )
                    .exactOptional(),
                  count: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of WhatsApp campaigns retrieved', examples: [40] })
                    .exactOptional(),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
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
      z.object({
        name: z
          .string()
          .meta({
            description: 'Name of the WhatsApp campaign creation',
            examples: ['Test Campaign'],
          }),
        recipients: z
          .object({
            excludedListIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [8] }),
              )
              .meta({ description: 'List ids to exclude from the campaign' })
              .exactOptional(),
            listIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [32] }),
              )
              .meta({
                description:
                  '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
              })
              .exactOptional(),
            segments: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [23] }),
              )
              .meta({
                description:
                  '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
              })
              .exactOptional(),
          })
          .meta({ description: 'Segment ids and List ids to include/exclude from campaign' }),
        scheduledAt: z
          .string()
          .meta({
            description:
              'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
            examples: ['2017-06-01T12:30:00+02:00'],
          }),
        templateId: z
          .int()
          .meta({
            description: 'Id of the WhatsApp template in **approved** state',
            examples: [19],
          }),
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
                z.object({
                  businessStatus: z
                    .string()
                    .meta({
                      description: 'Verification status information of the Business account',
                      examples: ['verified'],
                    })
                    .exactOptional(),
                  phoneNumberNameStatus: z
                    .enum(['APPROVED', 'PENDING', 'REJECTED'])
                    .meta({
                      description: 'Status of the name associated with WhatsApp Phone number',
                      examples: ['APPROVED'],
                    })
                    .exactOptional(),
                  phoneNumberQuality: z
                    .enum(['GREEN', 'YELLOW', 'RED'])
                    .meta({
                      description:
                        'Quality status of phone number associated with WhatsApp account. There are three quality ratings. example - **High (GREEN) , Medium (YELLOW) and Low(RED)**',
                      examples: ['GREEN'],
                    })
                    .exactOptional(),
                  sendingLimit: z
                    .string()
                    .meta({
                      description: 'Sending limit of the WhatsApp account',
                      examples: ['TIER_1K'],
                    })
                    .exactOptional(),
                  whatsappBusinessAccountId: z
                    .string()
                    .meta({
                      description: 'Id of the WhatsApp business account',
                      examples: [105569359072383],
                    })
                    .exactOptional(),
                  whatsappBusinessAccountStatus: z
                    .enum(['APPROVED', 'PENDING', 'REJECTED'])
                    .meta({
                      description: 'Status information related to WhatsApp Api account',
                      examples: ['APPROVED'],
                    })
                    .exactOptional(),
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
      z.object({
        bodyText: z
          .string()
          .meta({
            description: 'Body of the template. **Maximum allowed characters are 1024**',
            examples: ['making it look like readable English'],
          }),
        category: z
          .enum(['MARKETING', 'UTILITY'])
          .meta({ description: 'Category of the template', examples: ['MARKETING'] }),
        headerText: z
          .string()
          .meta({
            description:
              'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
            examples: ['Test WhatsApp campaign'],
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description: 'Language of the template. For Example :\n**en** for English\n',
            examples: ['en'],
          }),
        mediaUrl: z
          .string()
          .meta({
            description:
              'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
            examples: ['https://attachment.domain.com'],
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the template', examples: ['Test template'] }),
        source: z
          .enum(['Automation', 'Conversations'])
          .meta({ description: 'source of the template' })
          .exactOptional(),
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
                z.object({
                  count: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Number of whatsApp templates retrieved', examples: [24] })
                    .exactOptional(),
                  templates: z
                    .array(
                      z.object({
                        category: z
                          .string()
                          .meta({
                            description: 'category of the template',
                            examples: ['MARKETING'],
                          }),
                        createdAt: z
                          .string()
                          .meta({
                            description:
                              'Creation UTC date-time of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                            examples: ['2017-06-01T12:30:00Z'],
                          }),
                        errorReason: z
                          .string()
                          .meta({
                            description: 'Error reason in the template creation',
                            examples: ['NONE'],
                          })
                          .exactOptional(),
                        id: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({ description: 'ID of the whatsApp template', examples: [235] }),
                        language: z
                          .string()
                          .meta({
                            description: 'Language in which template exists',
                            examples: ['en'],
                          }),
                        modifiedAt: z
                          .string()
                          .meta({
                            description:
                              'UTC date-time of last modification of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                            examples: ['2017-05-01T12:30:00Z'],
                          }),
                        name: z
                          .string()
                          .meta({
                            description: 'Name of the whatsApp template',
                            examples: ['Test template'],
                          }),
                        status: z
                          .string()
                          .meta({
                            description: 'Status of the whatsApp template',
                            examples: ['approved'],
                          }),
                        type: z
                          .string()
                          .meta({
                            description: 'Type of the whatsApp template',
                            examples: ['whatsapp'],
                          }),
                      }),
                    )
                    .exactOptional(),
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
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        source: z.enum(['Automation', 'Conversations']).exactOptional(),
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
    validator('param', z.object({ templateId: z.coerce.bigint().pipe(z.int64()) })),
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
                z.object({
                  campaignName: z
                    .string()
                    .meta({
                      description: 'Name of the WhatsApp Campaign',
                      examples: ['Test Campaign'],
                    }),
                  campaignStatus: z
                    .enum([
                      'draft',
                      'scheduled',
                      'pending',
                      'approved',
                      'running',
                      'suspended',
                      'rejected',
                      'sent',
                    ])
                    .meta({ description: 'Status of the WhatsApp Campaign', examples: ['draft'] }),
                  createdAt: z
                    .string()
                    .meta({
                      description:
                        'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                      examples: ['2017-06-01T12:30:00Z'],
                    }),
                  id: z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'ID of the WhatsApp Campaign',
                      examples: [1672035851100690],
                    }),
                  modifiedAt: z
                    .string()
                    .meta({
                      description:
                        'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                      examples: ['2017-05-01T12:30:00Z'],
                    }),
                  scheduledAt: z
                    .string()
                    .meta({
                      description:
                        'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
                      examples: ['2017-06-01T12:30:00Z'],
                    })
                    .exactOptional(),
                  recipients: z
                    .object({
                      excludedLists: z
                        .array(
                          z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({ examples: [45] }),
                        )
                        .meta({ description: 'List of excluded list IDs' })
                        .exactOptional(),
                      includedLists: z
                        .array(
                          z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({ examples: [22] }),
                        )
                        .meta({ description: 'List of included list IDs' })
                        .exactOptional(),
                      segments: z
                        .array(
                          z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({ examples: [23] }),
                        )
                        .meta({ description: 'List of segment IDs' })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description: 'Type of recipients (list or segment)',
                          examples: ['list'],
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Recipients of the WhatsApp Campaign' }),
                  senderNumber: z
                    .string()
                    .meta({
                      description: 'Sender of the WhatsApp Campaign',
                      examples: [9368207029],
                    }),
                  stats: WhatsappCampStatsSchema.exactOptional(),
                  template: z.object({
                    body_variables: z
                      .array(VariablesItemsSchema)
                      .meta({ description: 'array of variables item variables' })
                      .exactOptional(),
                    button_type: z
                      .string()
                      .meta({ examples: ['QUICK_REPLIES'] })
                      .exactOptional(),
                    category: z
                      .string()
                      .meta({ description: 'description of the template', examples: ['Marketing'] })
                      .exactOptional(),
                    components: z
                      .array(
                        z.object({
                          text: z
                            .string()
                            .meta({ examples: ['Life is a long lesson in humility'] })
                            .exactOptional(),
                          type: z
                            .string()
                            .meta({ examples: ['BODY'] })
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'array of component item objects' })
                      .exactOptional(),
                    contains_button: z
                      .boolean()
                      .meta({ examples: [false] })
                      .exactOptional(),
                    display_header: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                    header_type: z
                      .string()
                      .meta({ description: 'type of header', examples: ['text'] })
                      .exactOptional(),
                    header_variables: z
                      .array(VariablesItemsSchema)
                      .meta({ description: 'array of variables item object' })
                      .exactOptional(),
                    hide_footer: z
                      .boolean()
                      .meta({ examples: [true] })
                      .exactOptional(),
                    language: z
                      .string()
                      .meta({ description: 'language of the template', examples: ['en_GB'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'name of the template', examples: ['wta107'] })
                      .exactOptional(),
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
    validator('param', z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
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
    validator('param', z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'json',
      z.object({
        campaignName: z
          .string()
          .meta({ description: 'Name of the campaign', examples: ['Test WhatsApp'] })
          .exactOptional(),
        campaignStatus: z
          .enum(['scheduled', 'suspended'])
          .default('scheduled')
          .meta({ description: 'Status of the campaign', examples: ['scheduled'] })
          .exactOptional(),
        recipients: z
          .object({
            excludedListIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [8] }),
              )
              .meta({ description: 'List ids to exclude from the campaign' })
              .exactOptional(),
            listIds: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [32] }),
              )
              .meta({
                description:
                  '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
              })
              .exactOptional(),
            segments: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ examples: [23] }),
              )
              .meta({
                description:
                  '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
              })
              .exactOptional(),
          })
          .meta({ description: 'Segment ids and List ids to include/exclude from campaign' })
          .exactOptional(),
        rescheduleFor: z
          .string()
          .meta({
            description:
              'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
            examples: ['2017-06-01T12:30:00+02:00'],
          })
          .exactOptional(),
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
    validator('param', z.object({ campaignId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
