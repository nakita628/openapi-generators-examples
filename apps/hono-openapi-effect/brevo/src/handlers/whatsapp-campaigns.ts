import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    campaigns: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          campaignName: Schema.String.annotate({
                            description: 'Name of the WhatsApp Campaign',
                            jsonSchemaExamples: ['Test Campaign'],
                          }),
                          campaignStatus: Schema.Literals([
                            'draft',
                            'scheduled',
                            'pending',
                            'approved',
                            'running',
                            'suspended',
                            'rejected',
                            'sent',
                          ]).annotate({
                            description: 'Status of the Whatsapp Campaign',
                            jsonSchemaExamples: ['draft'],
                          }),
                          createdAt: Schema.String.annotate({
                            description:
                              'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                            jsonSchemaExamples: ['2017-06-01T12:30:00Z'],
                          }),
                          errorReason: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Error Reason associated with the WhatsApp campaign sending',
                            }),
                          ),
                          id: Schema.Union([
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
                              description: 'ID of the WhatsApp Campaign',
                              jsonSchemaExamples: [1672035851100690],
                            }),
                          invalidatedContacts: Schema.optionalKey(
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
                                description: 'Count of invalidated contacts',
                                jsonSchemaExamples: [0],
                              }),
                          ),
                          modifiedAt: Schema.String.annotate({
                            description:
                              'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                            jsonSchemaExamples: ['2017-05-01T12:30:00Z'],
                          }),
                          readPercentage: Schema.optionalKey(
                            Schema.Number.check(
                              Schema.isBetween({
                                minimum: -3.4028234663852886e38,
                                maximum: 3.4028234663852886e38,
                              }),
                            ).annotate({
                              description: 'Read percentage of the the whatsapp campaign created',
                              jsonSchemaExamples: [28.57],
                            }),
                          ),
                          scheduledAt: Schema.String.annotate({
                            description:
                              'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
                            jsonSchemaExamples: ['2017-06-01T12:30:00Z'],
                          }),
                          stats: Schema.optionalKey(WhatsappCampStatsSchema),
                          templateId: Schema.String.annotate({
                            description: 'Id of the WhatsApp template',
                            jsonSchemaExamples: [637660278078655],
                          }),
                        }),
                      ),
                    ),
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
                          description: 'Number of WhatsApp campaigns retrieved',
                          jsonSchemaExamples: [40],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of the WhatsApp campaign creation',
            jsonSchemaExamples: ['Test Campaign'],
          }),
          recipients: Schema.Struct({
            excludedListIds: Schema.optionalKey(
              Schema.Array(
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
                  .annotate({ jsonSchemaExamples: [8] }),
              ).annotate({ description: 'List ids to exclude from the campaign' }),
            ),
            listIds: Schema.optionalKey(
              Schema.Array(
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
                  .annotate({ jsonSchemaExamples: [32] }),
              ).annotate({
                description:
                  '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
              }),
            ),
            segments: Schema.optionalKey(
              Schema.Array(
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
                  .annotate({ jsonSchemaExamples: [23] }),
              ).annotate({
                description:
                  '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
              }),
            ),
          }).annotate({ description: 'Segment ids and List ids to include/exclude from campaign' }),
          scheduledAt: Schema.String.annotate({
            description:
              'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00**\n',
            jsonSchemaExamples: ['2017-06-01T12:30:00+02:00'],
          }),
          templateId: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Id of the WhatsApp template in **approved** state',
            jsonSchemaExamples: [19],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    businessStatus: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Verification status information of the Business account',
                        jsonSchemaExamples: ['verified'],
                      }),
                    ),
                    phoneNumberNameStatus: Schema.optionalKey(
                      Schema.Literals(['APPROVED', 'PENDING', 'REJECTED']).annotate({
                        description: 'Status of the name associated with WhatsApp Phone number',
                        jsonSchemaExamples: ['APPROVED'],
                      }),
                    ),
                    phoneNumberQuality: Schema.optionalKey(
                      Schema.Literals(['GREEN', 'YELLOW', 'RED']).annotate({
                        description:
                          'Quality status of phone number associated with WhatsApp account. There are three quality ratings. example - **High (GREEN) , Medium (YELLOW) and Low(RED)**',
                        jsonSchemaExamples: ['GREEN'],
                      }),
                    ),
                    sendingLimit: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Sending limit of the WhatsApp account',
                        jsonSchemaExamples: ['TIER_1K'],
                      }),
                    ),
                    whatsappBusinessAccountId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Id of the WhatsApp business account',
                        jsonSchemaExamples: [105569359072383],
                      }),
                    ),
                    whatsappBusinessAccountStatus: Schema.optionalKey(
                      Schema.Literals(['APPROVED', 'PENDING', 'REJECTED']).annotate({
                        description: 'Status information related to WhatsApp Api account',
                        jsonSchemaExamples: ['APPROVED'],
                      }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bodyText: Schema.String.annotate({
            description: 'Body of the template. **Maximum allowed characters are 1024**',
            jsonSchemaExamples: ['making it look like readable English'],
          }),
          category: Schema.Literals(['MARKETING', 'UTILITY']).annotate({
            description: 'Category of the template',
            jsonSchemaExamples: ['MARKETING'],
          }),
          headerText: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Text content of the header in the template.  **Maximum allowed characters are 45** **Use this field to add text content in template header and if mediaUrl is empty**\n',
              jsonSchemaExamples: ['Test WhatsApp campaign'],
            }),
          ),
          language: Schema.String.annotate({
            description: 'Language of the template. For Example :\n**en** for English\n',
            jsonSchemaExamples: ['en'],
          }),
          mediaUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Absolute url of the media file **(no local file)** for the header. **Use this field in you want to add media in Template header and headerText is empty** Allowed extensions for media files are: #### jpeg | png | mp4 | pdf\n',
              jsonSchemaExamples: ['https://attachment.domain.com'],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Name of the template',
            jsonSchemaExamples: ['Test template'],
          }),
          source: Schema.optionalKey(
            Schema.Literals(['Automation', 'Conversations']).annotate({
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
                          description: 'Number of whatsApp templates retrieved',
                          jsonSchemaExamples: [24],
                        }),
                    ),
                    templates: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          category: Schema.String.annotate({
                            description: 'category of the template',
                            jsonSchemaExamples: ['MARKETING'],
                          }),
                          createdAt: Schema.String.annotate({
                            description:
                              'Creation UTC date-time of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                            jsonSchemaExamples: ['2017-06-01T12:30:00Z'],
                          }),
                          errorReason: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Error reason in the template creation',
                              jsonSchemaExamples: ['NONE'],
                            }),
                          ),
                          id: Schema.Union([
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
                              description: 'ID of the whatsApp template',
                              jsonSchemaExamples: [235],
                            }),
                          language: Schema.String.annotate({
                            description: 'Language in which template exists',
                            jsonSchemaExamples: ['en'],
                          }),
                          modifiedAt: Schema.String.annotate({
                            description:
                              'UTC date-time of last modification of the whatsApp template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                            jsonSchemaExamples: ['2017-05-01T12:30:00Z'],
                          }),
                          name: Schema.String.annotate({
                            description: 'Name of the whatsApp template',
                            jsonSchemaExamples: ['Test template'],
                          }),
                          status: Schema.String.annotate({
                            description: 'Status of the whatsApp template',
                            jsonSchemaExamples: ['approved'],
                          }),
                          type: Schema.String.annotate({
                            description: 'Type of the whatsApp template',
                            jsonSchemaExamples: ['whatsapp'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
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
          source: Schema.optionalKey(Schema.Literals(['Automation', 'Conversations'])),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    campaignName: Schema.String.annotate({
                      description: 'Name of the WhatsApp Campaign',
                      jsonSchemaExamples: ['Test Campaign'],
                    }),
                    campaignStatus: Schema.Literals([
                      'draft',
                      'scheduled',
                      'pending',
                      'approved',
                      'running',
                      'suspended',
                      'rejected',
                      'sent',
                    ]).annotate({
                      description: 'Status of the WhatsApp Campaign',
                      jsonSchemaExamples: ['draft'],
                    }),
                    createdAt: Schema.String.annotate({
                      description:
                        'Creation UTC date-time of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                      jsonSchemaExamples: ['2017-06-01T12:30:00Z'],
                    }),
                    id: Schema.Union([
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
                        description: 'ID of the WhatsApp Campaign',
                        jsonSchemaExamples: [1672035851100690],
                      }),
                    modifiedAt: Schema.String.annotate({
                      description:
                        'UTC date-time of last modification of the WhatsApp campaign (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                      jsonSchemaExamples: ['2017-05-01T12:30:00Z'],
                    }),
                    scheduledAt: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'UTC date-time on which WhatsApp campaign is scheduled. Should be in YYYY-MM-DDTHH:mm:ss.SSSZ format',
                        jsonSchemaExamples: ['2017-06-01T12:30:00Z'],
                      }),
                    ),
                    recipients: Schema.Struct({
                      excludedLists: Schema.optionalKey(
                        Schema.Array(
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
                            .annotate({ jsonSchemaExamples: [45] }),
                        ).annotate({ description: 'List of excluded list IDs' }),
                      ),
                      includedLists: Schema.optionalKey(
                        Schema.Array(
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
                            .annotate({ jsonSchemaExamples: [22] }),
                        ).annotate({ description: 'List of included list IDs' }),
                      ),
                      segments: Schema.optionalKey(
                        Schema.Array(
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
                            .annotate({ jsonSchemaExamples: [23] }),
                        ).annotate({ description: 'List of segment IDs' }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Type of recipients (list or segment)',
                          jsonSchemaExamples: ['list'],
                        }),
                      ),
                    }).annotate({ description: 'Recipients of the WhatsApp Campaign' }),
                    senderNumber: Schema.String.annotate({
                      description: 'Sender of the WhatsApp Campaign',
                      jsonSchemaExamples: [9368207029],
                    }),
                    stats: Schema.optionalKey(WhatsappCampStatsSchema),
                    template: Schema.Struct({
                      body_variables: Schema.optionalKey(
                        Schema.Array(VariablesItemsSchema).annotate({
                          description: 'array of variables item variables',
                        }),
                      ),
                      button_type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['QUICK_REPLIES'] }),
                      ),
                      category: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'description of the template',
                          jsonSchemaExamples: ['Marketing'],
                        }),
                      ),
                      components: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            text: Schema.optionalKey(
                              Schema.String.annotate({
                                jsonSchemaExamples: ['Life is a long lesson in humility'],
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['BODY'] }),
                            ),
                          }),
                        ).annotate({ description: 'array of component item objects' }),
                      ),
                      contains_button: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
                      ),
                      display_header: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      header_type: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'type of header',
                          jsonSchemaExamples: ['text'],
                        }),
                      ),
                      header_variables: Schema.optionalKey(
                        Schema.Array(VariablesItemsSchema).annotate({
                          description: 'array of variables item object',
                        }),
                      ),
                      hide_footer: Schema.optionalKey(
                        Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                      ),
                      language: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'language of the template',
                          jsonSchemaExamples: ['en_GB'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'name of the template',
                          jsonSchemaExamples: ['wta107'],
                        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the campaign',
              jsonSchemaExamples: ['Test WhatsApp'],
            }),
          ),
          campaignStatus: Schema.Literals(['scheduled', 'suspended'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('scheduled')))
            .annotate({ description: 'Status of the campaign', jsonSchemaExamples: ['scheduled'] }),
          recipients: Schema.optionalKey(
            Schema.Struct({
              excludedListIds: Schema.optionalKey(
                Schema.Array(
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
                    .annotate({ jsonSchemaExamples: [8] }),
                ).annotate({ description: 'List ids to exclude from the campaign' }),
              ),
              listIds: Schema.optionalKey(
                Schema.Array(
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
                    .annotate({ jsonSchemaExamples: [32] }),
                ).annotate({
                  description:
                    '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
                }),
              ),
              segments: Schema.optionalKey(
                Schema.Array(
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
                    .annotate({ jsonSchemaExamples: [23] }),
                ).annotate({
                  description:
                    '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
                }),
              ),
            }).annotate({
              description: 'Segment ids and List ids to include/exclude from campaign',
            }),
          ),
          rescheduleFor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Reschedule the sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of campaign. **Prefer to pass your timezone in date-time format for accurate result.For example: **2017-06-01T12:30:00+02:00** Use this field to update the scheduledAt of any existing draft or scheduled WhatsApp campaign.\n',
              jsonSchemaExamples: ['2017-06-01T12:30:00+02:00'],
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
