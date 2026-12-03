import { t, type UnwrapSchema } from 'elysia'
import { MessageResponseSchema, SuccessResponseSchema } from '../../components/schemas'

export const RootModel = {
  getBusinessPortfolioSpecificFieldsParams: t.Object({
    Version: t.String(),
    'Business-ID': t.String(),
  }),
  getBusinessPortfolioSpecificFieldsQuery: t.Object({
    fields: t.Optional(t.String({ example: 'id,name,timezone_id' })),
  }),
  getBusinessPortfolioSpecificFieldsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  getBusinessPortfolioSpecificFieldsResponse200: t.Object({
    id: t.Optional(t.String({ example: '506914307656634' })),
    name: t.Optional(t.String({ example: 'Lucky Shrub' })),
    timezone_id: t.Optional(t.Number({ example: 0 })),
  }),
  getPhoneNumberByIdParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Phone-Number-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getPhoneNumberByIdQuery: t.Object({
    fields: t.Optional(t.String({ example: 'name_status,code_verification_status' })),
  }),
  getPhoneNumberByIdHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  updatePhoneNumberStatusParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Phone-Number-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  updatePhoneNumberStatusHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  updatePhoneNumberStatusResponse200: t.Union([MessageResponseSchema, SuccessResponseSchema]),
  getGroupInfoParams: t.Object({ Version: t.String(), group_id: t.String() }),
  getGroupInfoQuery: t.Object({ fields: t.Optional(t.String()) }),
  getGroupInfoHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  updateGroupSettingsParams: t.Object({ Version: t.String(), group_id: t.String() }),
  updateGroupSettingsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
    'content-type': t.UnionEnum(
      ['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'],
      { example: 'application/json', default: 'application/json' },
    ),
  }),
  updateGroupSettingsBody: t.Object({
    messaging_product: t.Literal('whatsapp'),
    subject: t.Optional(
      t.String({
        maxLength: 128,
        example: 'Watch Enthusiasts',
        description: 'The new subject for the group',
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 2048,
        example:
          'Join our community to discuss the latest timepieces, share watch reviews, and connect with fellow horology enthusiasts.',
        description: 'The new description for the group',
      }),
    ),
    profile_picture_file: t.Optional(
      t.String({ description: 'Path to an image file for group profile picture' }),
    ),
  }),
  deleteGroupParams: t.Object({ Version: t.String(), group_id: t.String() }),
  deleteGroupHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
    'content-type': t.UnionEnum(
      ['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'],
      { example: 'application/json', default: 'application/json' },
    ),
  }),
  deleteGroupResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  retrieveMediaUrlParams: t.Object({ Version: t.String(), 'Media-ID': t.String() }),
  retrieveMediaUrlQuery: t.Object({
    phone_number_id: t.Optional(t.String({ example: '<PHONE_NUMBER_ID>' })),
  }),
  retrieveMediaUrlHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  retrieveMediaUrlResponse200: t.Object({
    file_size: t.Optional(t.String({ example: '303833' })),
    id: t.Optional(t.String({ example: '2621233374848975' })),
    messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
    mime_type: t.Optional(t.String({ example: 'image/jpeg' })),
    sha256: t.Optional(t.String({ example: '<HASH>' })),
    url: t.Optional(t.String({ example: '<URL>' })),
  }),
  deleteMediaParams: t.Object({ Version: t.String(), 'Media-ID': t.String() }),
  deleteMediaQuery: t.Object({
    phone_number_id: t.Optional(t.String({ example: '<PHONE_NUMBER_ID>' })),
  }),
  deleteMediaHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
    'content-type': t.UnionEnum(
      ['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'],
      { example: 'application/json', default: 'application/json' },
    ),
  }),
  deleteMediaResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  downloadMediaParams: t.Object({ Version: t.String(), 'Media-URL': t.String() }),
  downloadMediaHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  getMigrationIntentDetailsParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Migration-Intent-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getMigrationIntentDetailsQuery: t.Object({ fields: t.Optional(t.String()) }),
  getMigrationIntentDetailsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  getPreVerifiedPhoneNumberDetailsParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Pre-Verified-Phone-Number-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getPreVerifiedPhoneNumberDetailsQuery: t.Object({ fields: t.Optional(t.String()) }),
  getPreVerifiedPhoneNumberDetailsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  deletePreVerifiedPhoneNumberParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Pre-Verified-Phone-Number-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  deletePreVerifiedPhoneNumberHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  deletePreVerifiedPhoneNumberResponse200: t.Object({
    success: t.Optional(
      t.Boolean({ example: true, description: 'Indicates whether the deletion was successful' }),
    ),
  }),
  getSolutionDetailsParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Solution-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getSolutionDetailsQuery: t.Object({ fields: t.Optional(t.String()) }),
  getSolutionDetailsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  getWhatsAppAccountNumberDetailsParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'WhatsApp-Account-Number-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getWhatsAppAccountNumberDetailsQuery: t.Object({ fields: t.Optional(t.String()) }),
  getWhatsAppAccountNumberDetailsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  getFlowParams: t.Object({ Version: t.String(), 'Flow-ID': t.String() }),
  getFlowQuery: t.Object({
    fields: t.Optional(
      t.String({
        example:
          'id,name,categories,preview,status,validation_errors,json_version,data_api_version,data_channel_uri,health_status,whatsapp_business_account,application',
      }),
    ),
    date_format: t.Optional(t.String({ example: 'U' })),
  }),
  getFlowHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  getFlowResponse200: t.Object({
    application: t.Optional(
      t.Object({
        id: t.Optional(t.String({ example: 'app-1' })),
        link: t.Optional(t.String({ example: 'https://www.facebook.com/games/?app_id=app-1' })),
        name: t.Optional(t.String({ example: 'My Awesome App' })),
      }),
    ),
    categories: t.Optional(t.Array(t.String({ example: 'OTHER' }), { example: ['OTHER'] })),
    data_api_version: t.Optional(t.String({ example: '3.0' })),
    data_channel_uri: t.Optional(t.String({ example: 'https://example.com' })),
    health_status: t.Optional(
      t.Object({
        can_send_message: t.Optional(t.String({ example: 'BLOCKED' })),
        entities: t.Optional(
          t.Array(
            t.Object({
              can_send_message: t.Optional(t.String({ example: 'AVAILABLE' })),
              entity_type: t.Optional(t.String({ example: 'FLOW' })),
              errors: t.Optional(
                t.Array(
                  t.Object({
                    error_code: t.Optional(t.Number({ example: 141006 })),
                    error_description: t.Optional(
                      t.String({
                        example:
                          'There is an error with the payment method. This will block business initiated conversations.',
                      }),
                    ),
                    possible_solution: t.Optional(
                      t.String({
                        example:
                          'There was an error with your payment method. Please add a new payment method to the account.',
                      }),
                    ),
                  }),
                  {
                    example: [
                      {
                        error_code: 141006,
                        error_description:
                          'There is an error with the payment method. This will block business initiated conversations.',
                        possible_solution:
                          'There was an error with your payment method. Please add a new payment method to the account.',
                      },
                      {
                        error_code: 141014,
                        error_description: 'The WABA is banned.',
                        possible_solution:
                          'Please visit Business Support Home for more details (https://business.facebook.com/accountquality) on how to appeal the ban.',
                      },
                    ],
                  },
                ),
              ),
              id: t.Optional(t.String({ example: 'flow-1' })),
            }),
            {
              example: [
                { can_send_message: 'AVAILABLE', entity_type: 'FLOW', id: 'flow-1' },
                {
                  can_send_message: 'BLOCKED',
                  entity_type: 'WABA',
                  errors: [
                    {
                      error_code: 141006,
                      error_description:
                        'There is an error with the payment method. This will block business initiated conversations.',
                      possible_solution:
                        'There was an error with your payment method. Please add a new payment method to the account.',
                    },
                    {
                      error_code: 141014,
                      error_description: 'The WABA is banned.',
                      possible_solution:
                        'Please visit Business Support Home for more details (https://business.facebook.com/accountquality) on how to appeal the ban.',
                    },
                  ],
                  id: 'waba-1',
                },
                {
                  can_send_message: 'LIMITED',
                  entity_type: 'BUSINESS',
                  errors: [
                    {
                      error_code: 141010,
                      error_description: 'The Business has not passed business verification.',
                      possible_solution:
                        'Visit business settings and start or resolve the business verification request.',
                    },
                  ],
                  id: 'business-1',
                },
                { can_send_message: 'AVAILABLE', entity_type: 'APP', id: 'app-1' },
              ],
            },
          ),
        ),
      }),
    ),
    id: t.Optional(t.String({ example: 'flow-1' })),
    json_version: t.Optional(t.String({ example: '2.1' })),
    metric: t.Optional(
      t.Object({
        data_points: t.Optional(
          t.Array(
            t.Object({
              data: t.Optional(
                t.Array(
                  t.Object({
                    key: t.Optional(t.String({ example: 'value' })),
                    value: t.Optional(t.Number({ example: 138 })),
                  }),
                  { example: [{ key: 'value', value: 138 }] },
                ),
              ),
              timestamp: t.Optional(t.String({ example: '2024-01-28T08:00:00+0000' })),
            }),
            {
              example: [
                { data: [{ key: 'value', value: 138 }], timestamp: '2024-01-28T08:00:00+0000' },
                { data: [{ key: 'value', value: 361 }], timestamp: '2024-01-29T08:00:00+0000' },
              ],
            },
          ),
        ),
        granularity: t.Optional(t.String({ example: 'DAY' })),
        name: t.Optional(t.String({ example: 'ENDPOINT_REQUEST_COUNT' })),
      }),
    ),
    name: t.Optional(t.String({ example: 'my first flow' })),
    preview: t.Optional(
      t.Object({
        expires_at: t.Optional(t.String({ example: '2023-05-21T11:18:09+0000' })),
        preview_url: t.Optional(
          t.String({
            example:
              'https://business.facebook.com/wa/manage/flows/55000..../preview/?token=b9d6.....',
          }),
        ),
      }),
    ),
    status: t.Optional(t.String({ example: 'DRAFT' })),
    validation_errors: t.Optional(t.Array(t.Unknown(), { example: [] })),
    whatsapp_business_account: t.Optional(
      t.Object({
        business_type: t.Optional(t.String({ example: 'ent' })),
        id: t.Optional(t.String({ example: 'waba-1' })),
        message_template_namespace: t.Optional(t.String({ example: 'namespace-1' })),
        name: t.Optional(t.String({ example: 'My Awesome WABA' })),
        timezone_id: t.Optional(t.String({ example: '54' })),
      }),
    ),
  }),
  updateFlowMetadataParams: t.Object({ Version: t.String(), 'Flow-ID': t.String() }),
  updateFlowMetadataHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  updateFlowMetadataBody: t.Form({
    categories: t.Optional(t.String({ example: '["OTHER"]' })),
    endpoint_uri: t.Optional(t.String({ example: 'https://example.com' })),
    name: t.Optional(t.String({ example: '<NEW_FLOW_NAME>' })),
  }),
  updateFlowMetadataResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  deleteFlowParams: t.Object({ Version: t.String(), 'Flow-ID': t.String() }),
  deleteFlowHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  deleteFlowResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  getOBOMobilityIntentParams: t.Object({
    Version: t.String(),
    'OBO-Mobility-Intent-ID': t.String(),
  }),
  getOBOMobilityIntentQuery: t.Object({ fields: t.Optional(t.String()) }),
  getOBOMobilityIntentHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  getTemplateByIdDefaultFieldsParams: t.Object({ Version: t.String(), TEMPLATE_ID: t.String() }),
  getTemplateByIdDefaultFieldsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  getTemplateByIdDefaultFieldsResponse200: t.Object({
    category: t.Optional(t.String({ example: 'MARKETING' })),
    components: t.Optional(
      t.Array(
        t.Object({
          buttons: t.Optional(
            t.Array(
              t.Object({
                text: t.Optional(t.String({ example: 'Stop promotions' })),
                type: t.Optional(t.String({ example: 'QUICK_REPLY' })),
              }),
              { example: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }] },
            ),
          ),
          example: t.Optional(
            t.Object({
              body_text: t.Optional(
                t.Array(t.Array(t.String({ example: 'Mark' }), { example: ['Mark', 'FALL25'] }), {
                  example: [['Mark', 'FALL25']],
                }),
              ),
            }),
          ),
          format: t.Optional(t.String({ example: 'TEXT' })),
          text: t.Optional(t.String({ example: 'Fall Sale' })),
          type: t.Optional(t.String({ example: 'HEADER' })),
        }),
        {
          example: [
            { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
            {
              example: { body_text: [['Mark', 'FALL25']] },
              text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
              type: 'BODY',
            },
            { text: 'Not interested in any of our sales? Tap Stop Promotions', type: 'FOOTER' },
            { buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }], type: 'BUTTONS' },
          ],
        },
      ),
    ),
    id: t.Optional(t.String({ example: '920070352646140' })),
    language: t.Optional(t.String({ example: 'en_US' })),
    name: t.Optional(t.String({ example: '2023_april_promo' })),
    status: t.Optional(t.String({ example: 'APPROVED' })),
  }),
  editTemplateParams: t.Object({ Version: t.String(), TEMPLATE_ID: t.String() }),
  editTemplateHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  editTemplateBody: t.Object({
    category: t.Optional(t.String({ example: 'MARKETING' })),
    components: t.Optional(
      t.Array(
        t.Object({
          buttons: t.Optional(
            t.Array(
              t.Object({
                text: t.Optional(t.String({ example: 'Stop promotions' })),
                type: t.Optional(t.String({ example: 'QUICK_REPLY' })),
              }),
              { example: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }] },
            ),
          ),
          example: t.Optional(
            t.Object({
              body_text: t.Optional(
                t.Array(t.Array(t.String({ example: 'Mark' }), { example: ['Mark', 'FALL25'] }), {
                  example: [['Mark', 'FALL25']],
                }),
              ),
            }),
          ),
          format: t.Optional(t.String({ example: 'TEXT' })),
          text: t.Optional(t.String({ example: 'Fall Sale' })),
          type: t.Optional(t.String({ example: 'HEADER' })),
        }),
        {
          example: [
            { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
            {
              example: { body_text: [['Mark', 'FALL25']] },
              text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
              type: 'BODY',
            },
            { text: 'Not interested in any of our sales? Tap Stop Promotions', type: 'FOOTER' },
            { buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }], type: 'BUTTONS' },
          ],
        },
      ),
    ),
    language: t.Optional(t.String({ example: 'en_US' })),
    name: t.Optional(t.String({ example: '2023_april_promo' })),
  }),
  editTemplateResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  getWhatsAppBusinessAccountDetailsParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'WABA-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getWhatsAppBusinessAccountDetailsQuery: t.Object({ fields: t.Optional(t.String()) }),
  getWhatsAppBusinessAccountDetailsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  updateWhatsAppBusinessAccountParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'WABA-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  updateWhatsAppBusinessAccountHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  updateWhatsAppBusinessAccountBody: t.Object({
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 100,
        example: 'Updated Business Name',
        description: 'Updated name for the WhatsApp Business Account',
      }),
    ),
    timezone_id: t.Optional(
      t.String({
        example: '2',
        description: 'Updated timezone identifier for the WhatsApp Business Account',
      }),
    ),
  }),
  updateWhatsAppBusinessAccountResponse200: t.Object({
    success: t.Optional(t.Boolean({ example: true })),
  }),
  getWhatsAppBusinessBotDetailsParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'WABA-Bot-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getWhatsAppBusinessBotDetailsQuery: t.Object({ fields: t.Optional(t.String()) }),
  getWhatsAppBusinessBotDetailsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  getWhatsAppBusinessProfileDetailsParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'WhatsApp-Business-Profile-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  getWhatsAppBusinessProfileDetailsQuery: t.Object({ fields: t.Optional(t.String()) }),
  getWhatsAppBusinessProfileDetailsHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  updateWhatsAppBusinessProfileParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'WhatsApp-Business-Profile-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  updateWhatsAppBusinessProfileHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
} as const

export type RootModel = { [k in keyof typeof RootModel]: UnwrapSchema<(typeof RootModel)[k]> }
