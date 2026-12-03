import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  WhatsappCampStatsSchema,
  VariablesItemsSchema,
  ErrorModelResponse,
  CreateModelResponse,
} from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    campaigns: Type.Optional(
                      Type.Array(
                        Type.Object({
                          campaignName: Type.String({
                            description: 'Name of the WhatsApp Campaign',
                            examples: ['Test Campaign'],
                          }),
                          campaignStatus: Type.Union(
                            [
                              Type.Literal('draft'),
                              Type.Literal('scheduled'),
                              Type.Literal('pending'),
                              Type.Literal('approved'),
                              Type.Literal('running'),
                              Type.Literal('suspended'),
                              Type.Literal('rejected'),
                              Type.Literal('sent'),
                            ],
                            { description: 'Status of the Whatsapp Campaign', examples: ['draft'] },
                          ),
                          createdAt: Type.String({
                            description:
                              'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                            examples: ['2017-06-01T12:30:00Z'],
                          }),
                          errorReason: Type.Optional(
                            Type.String({
                              description:
                                'Error Reason associated with the WhatsApp campaign sending',
                            }),
                          ),
                          id: Type.Integer({
                            description: 'ID of the WhatsApp Campaign',
                            examples: [1672035851100690],
                          }),
                          invalidatedContacts: Type.Optional(
                            Type.Integer({
                              description: 'Count of invalidated contacts',
                              examples: [0],
                            }),
                          ),
                          modifiedAt: Type.String({
                            description:
                              'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                            examples: ['2017-05-01T12:30:00Z'],
                          }),
                          readPercentage: Type.Optional(
                            Type.Number({
                              description: 'Read percentage of the the whatsapp campaign created',
                              examples: [28.57],
                            }),
                          ),
                          scheduledAt: Type.String({
                            description:
                              'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
                            examples: ['2017-06-01T12:30:00Z'],
                          }),
                          stats: Type.Optional(WhatsappCampStatsSchema),
                          templateId: Type.String({
                            description: 'Id of the WhatsApp template',
                            examples: [637660278078655],
                          }),
                        }),
                      ),
                    ),
                    count: Type.Optional(
                      Type.Integer({
                        description: 'Number of WhatsApp campaigns retrieved',
                        examples: [40],
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          startDate: Type.Optional(Type.String()),
          endDate: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({
            description: 'Name of the WhatsApp campaign creation',
            examples: ['Test Campaign'],
          }),
          recipients: Type.Object(
            {
              excludedListIds: Type.Optional(
                Type.Array(Type.Integer({ examples: [8] }), {
                  description: 'List ids to exclude from the campaign',
                }),
              ),
              listIds: Type.Optional(
                Type.Array(Type.Integer({ examples: [32] }), {
                  description:
                    '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
                }),
              ),
              segments: Type.Optional(
                Type.Array(Type.Integer({ examples: [23] }), {
                  description:
                    '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
                }),
              ),
            },
            { description: 'Segment ids and List ids to include/exclude from campaign' },
          ),
          scheduledAt: Type.String({
            description:
              'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
            examples: ['2017-06-01T12:30:00+02:00'],
          }),
          templateId: Type.Integer({
            description: 'Id of the WhatsApp template in **approved** state',
            examples: [19],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    businessStatus: Type.Optional(
                      Type.String({
                        description: 'Verification status information of the Business account',
                        examples: ['verified'],
                      }),
                    ),
                    phoneNumberNameStatus: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('APPROVED'),
                          Type.Literal('PENDING'),
                          Type.Literal('REJECTED'),
                        ],
                        {
                          description: 'Status of the name associated with WhatsApp Phone number',
                          examples: ['APPROVED'],
                        },
                      ),
                    ),
                    phoneNumberQuality: Type.Optional(
                      Type.Union(
                        [Type.Literal('GREEN'), Type.Literal('YELLOW'), Type.Literal('RED')],
                        {
                          description:
                            'Quality status of phone number associated with WhatsApp account. There are three quality ratings. example - **High (GREEN) , Medium (YELLOW) and Low(RED)**',
                          examples: ['GREEN'],
                        },
                      ),
                    ),
                    sendingLimit: Type.Optional(
                      Type.String({
                        description: 'Sending limit of the WhatsApp account',
                        examples: ['TIER_1K'],
                      }),
                    ),
                    whatsappBusinessAccountId: Type.Optional(
                      Type.String({
                        description: 'Id of the WhatsApp business account',
                        examples: [105569359072383],
                      }),
                    ),
                    whatsappBusinessAccountStatus: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('APPROVED'),
                          Type.Literal('PENDING'),
                          Type.Literal('REJECTED'),
                        ],
                        {
                          description: 'Status information related to WhatsApp Api account',
                          examples: ['APPROVED'],
                        },
                      ),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          bodyText: Type.String({
            description: 'Body of the template. **Maximum allowed characters are 1024**',
            examples: ['making it look like readable English'],
          }),
          category: Type.Union([Type.Literal('MARKETING'), Type.Literal('UTILITY')], {
            description: 'Category of the template',
            examples: ['MARKETING'],
          }),
          headerText: Type.Optional(
            Type.String({
              description:
                'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
              examples: ['Test WhatsApp campaign'],
            }),
          ),
          language: Type.String({
            description: 'Language of the template. For Example :\n**en** for English\n',
            examples: ['en'],
          }),
          mediaUrl: Type.Optional(
            Type.String({
              description:
                'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
              examples: ['https://attachment.domain.com'],
            }),
          ),
          name: Type.String({ description: 'Name of the template', examples: ['Test template'] }),
          source: Type.Optional(
            Type.Union([Type.Literal('Automation'), Type.Literal('Conversations')], {
              description: 'source of the template',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Optional(
                      Type.Integer({
                        description: 'Number of whatsApp templates retrieved',
                        examples: [24],
                      }),
                    ),
                    templates: Type.Optional(
                      Type.Array(
                        Type.Object({
                          category: Type.String({
                            description: 'category of the template',
                            examples: ['MARKETING'],
                          }),
                          createdAt: Type.String({
                            description:
                              'Creation UTC date-time of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                            examples: ['2017-06-01T12:30:00Z'],
                          }),
                          errorReason: Type.Optional(
                            Type.String({
                              description: 'Error reason in the template creation',
                              examples: ['NONE'],
                            }),
                          ),
                          id: Type.Integer({
                            description: 'ID of the whatsApp template',
                            examples: [235],
                          }),
                          language: Type.String({
                            description: 'Language in which template exists',
                            examples: ['en'],
                          }),
                          modifiedAt: Type.String({
                            description:
                              'UTC date-time of last modification of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                            examples: ['2017-05-01T12:30:00Z'],
                          }),
                          name: Type.String({
                            description: 'Name of the whatsApp template',
                            examples: ['Test template'],
                          }),
                          status: Type.String({
                            description: 'Status of the whatsApp template',
                            examples: ['approved'],
                          }),
                          type: Type.String({
                            description: 'Type of the whatsApp template',
                            examples: ['whatsapp'],
                          }),
                        }),
                      ),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          startDate: Type.Optional(Type.String()),
          endDate: Type.Optional(Type.String()),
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
          source: Type.Optional(
            Type.Union([Type.Literal('Automation'), Type.Literal('Conversations')]),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          templateId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    campaignName: Type.String({
                      description: 'Name of the WhatsApp Campaign',
                      examples: ['Test Campaign'],
                    }),
                    campaignStatus: Type.Union(
                      [
                        Type.Literal('draft'),
                        Type.Literal('scheduled'),
                        Type.Literal('pending'),
                        Type.Literal('approved'),
                        Type.Literal('running'),
                        Type.Literal('suspended'),
                        Type.Literal('rejected'),
                        Type.Literal('sent'),
                      ],
                      { description: 'Status of the WhatsApp Campaign', examples: ['draft'] },
                    ),
                    createdAt: Type.String({
                      description:
                        'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                      examples: ['2017-06-01T12:30:00Z'],
                    }),
                    id: Type.Integer({
                      description: 'ID of the WhatsApp Campaign',
                      examples: [1672035851100690],
                    }),
                    modifiedAt: Type.String({
                      description:
                        'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                      examples: ['2017-05-01T12:30:00Z'],
                    }),
                    scheduledAt: Type.Optional(
                      Type.String({
                        description:
                          'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
                        examples: ['2017-06-01T12:30:00Z'],
                      }),
                    ),
                    recipients: Type.Object(
                      {
                        excludedLists: Type.Optional(
                          Type.Array(Type.Integer({ examples: [45] }), {
                            description: 'List of excluded list IDs',
                          }),
                        ),
                        includedLists: Type.Optional(
                          Type.Array(Type.Integer({ examples: [22] }), {
                            description: 'List of included list IDs',
                          }),
                        ),
                        segments: Type.Optional(
                          Type.Array(Type.Integer({ examples: [23] }), {
                            description: 'List of segment IDs',
                          }),
                        ),
                        type: Type.Optional(
                          Type.String({
                            description: 'Type of recipients (list or segment)',
                            examples: ['list'],
                          }),
                        ),
                      },
                      { description: 'Recipients of the WhatsApp Campaign' },
                    ),
                    senderNumber: Type.String({
                      description: 'Sender of the WhatsApp Campaign',
                      examples: [9368207029],
                    }),
                    stats: Type.Optional(WhatsappCampStatsSchema),
                    template: Type.Object({
                      body_variables: Type.Optional(
                        Type.Array(VariablesItemsSchema, {
                          description: 'array of variables item variables',
                        }),
                      ),
                      button_type: Type.Optional(Type.String({ examples: ['QUICK_REPLIES'] })),
                      category: Type.Optional(
                        Type.String({
                          description: 'description of the template',
                          examples: ['Marketing'],
                        }),
                      ),
                      components: Type.Optional(
                        Type.Array(
                          Type.Object({
                            text: Type.Optional(
                              Type.String({ examples: ['Life is a long lesson in humility'] }),
                            ),
                            type: Type.Optional(Type.String({ examples: ['BODY'] })),
                          }),
                          { description: 'array of component item objects' },
                        ),
                      ),
                      contains_button: Type.Optional(Type.Boolean({ examples: [false] })),
                      display_header: Type.Optional(Type.Boolean({ examples: [true] })),
                      header_type: Type.Optional(
                        Type.String({ description: 'type of header', examples: ['text'] }),
                      ),
                      header_variables: Type.Optional(
                        Type.Array(VariablesItemsSchema, {
                          description: 'array of variables item object',
                        }),
                      ),
                      hide_footer: Type.Optional(Type.Boolean({ examples: [true] })),
                      language: Type.Optional(
                        Type.String({
                          description: 'language of the template',
                          examples: ['en_GB'],
                        }),
                      ),
                      name: Type.Optional(
                        Type.String({ description: 'name of the template', examples: ['wta107'] }),
                      ),
                    }),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          campaignId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          campaignId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          campaignName: Type.Optional(
            Type.String({ description: 'Name of the campaign', examples: ['Test WhatsApp'] }),
          ),
          campaignStatus: Type.Optional(
            Type.Union([Type.Literal('scheduled'), Type.Literal('suspended')], {
              description: 'Status of the campaign',
              examples: ['scheduled'],
              default: 'scheduled',
            }),
          ),
          recipients: Type.Optional(
            Type.Object(
              {
                excludedListIds: Type.Optional(
                  Type.Array(Type.Integer({ examples: [8] }), {
                    description: 'List ids to exclude from the campaign',
                  }),
                ),
                listIds: Type.Optional(
                  Type.Array(Type.Integer({ examples: [32] }), {
                    description:
                      '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
                  }),
                ),
                segments: Type.Optional(
                  Type.Array(Type.Integer({ examples: [23] }), {
                    description:
                      '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
                  }),
                ),
              },
              { description: 'Segment ids and List ids to include/exclude from campaign' },
            ),
          ),
          rescheduleFor: Type.Optional(
            Type.String({
              description:
                'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
              examples: ['2017-06-01T12:30:00+02:00'],
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          campaignId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
