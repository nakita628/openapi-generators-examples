import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  WhatsAppBusinessSolutionCreateRequestSchema,
  WhatsAppBusinessAccountPermissionTaskSchema,
  WhatsAppBusinessSolutionApplicationRoleSchema,
  AddPhoneNumbersRequestSchema,
  PhoneNumberVerificationStatusSchema,
  PhoneNumberAvailabilityStatusSchema,
  WhatsAppBusinessTypeSchema,
  PreVerifiedPhoneNumberShareRequestSchema,
  CallRequestPayloadSchema,
  CallTerminateRequestPayloadSchema,
  MarketingMessageRequestPayloadSchema,
  MessageSchema,
  CreateQrCodeRequestSchema,
  UpdateQrCodeRequestSchema,
  EncryptedMessageRequestSchema,
  OfficialBusinessAccountUpdateRequestSchema,
  VerifyCodeRequestSchema,
  PhoneNumberStatusUpdateRequestSchema,
  WhatsAppMessageDeliveryStatusSchema,
  WhatsAppBusinessPhoneNumberRegistrationRequestSchema,
  RequestCodeRequestSchema,
  CallingSettingsRequestSchema,
  UserIdentityChangeSettingsRequestSchema,
  PayloadEncryptionSettingsRequestSchema,
  StorageConfigurationSettingsRequestSchema,
  WhatsAppBusinessEncryptionUploadRequestSchema,
  WhatsAppBusinessProfileUpdateRequestSchema,
  BusinessComplianceInfoUpdateRequestSchema,
  WhatsAppBusinessSolutionAcceptRequestSchema,
  SolutionRejectRequestSchema,
  WhatsAppBusinessSolutionDeactivationRequestSchema,
  ConversationalAutomationRequestSchema,
  OBOMobilityIntentRequestSchema,
  PhoneNumberCreateRequestSchema,
  ScheduleCreateRequestSchema,
  SetOBOMobilityIntentRequestSchema,
  SetSolutionMigrationIntentRequestSchema,
  SubscriptionRequestSchema,
} from '../components'

export const versionHandler = new Hono()
  .get(
    '/:Version/:Application-ID/connected_client_businesses',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Application-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Application-ID/whatsapp_business_solution',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Application-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', WhatsAppBusinessSolutionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Application-ID/whatsapp_business_solutions',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Application-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        role: Type.Optional(WhatsAppBusinessSolutionApplicationRoleSchema),
        fields: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/add_phone_numbers',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Business-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', AddPhoneNumbersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Business-ID': Type.String() })),
    tbValidator(
      'query',
      Type.Object({ fields: Type.Optional(Type.String({ examples: ['id,name,timezone_id'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/preverified_numbers',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Business-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        verification_status: Type.Optional(PhoneNumberVerificationStatusSchema),
        availability_status: Type.Optional(PhoneNumberAvailabilityStatusSchema),
        country_code: Type.Optional(Type.String({ pattern: '^[A-Z]{2}$' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/client_whatsapp_business_accounts',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Business-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        business_type: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('STANDARD'),
              Type.Literal('PREMIUM'),
              Type.Literal('ENTERPRISE'),
            ]),
          ),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        find: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/onboard_partners_to_mm_lite',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Business-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ solution_id: Type.Optional(Type.String({ pattern: '^[0-9]+$' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/owned_whatsapp_business_accounts',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Business-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        business_type: Type.Optional(Type.Array(WhatsAppBusinessTypeSchema)),
        after: Type.Optional(Type.String()),
        first: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        before: Type.Optional(Type.String()),
        last: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        find: Type.Optional(Type.String({ pattern: '^[0-9]+$' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/share_preverified_numbers',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Business-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', PreVerifiedPhoneNumberShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/block_users',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Phone-Number-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/block_users',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Phone-Number-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        block_users: Type.Optional(
          Type.Array(
            Type.Object({ user: Type.Optional(Type.String({ examples: ['+16505551234'] })) }),
            { examples: [[{ user: '+16505551234' }]] },
          ),
        ),
        messaging_product: Type.Optional(Type.String({ examples: ['whatsapp'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Phone-Number-ID/block_users',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Phone-Number-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        block_users: Type.Optional(
          Type.Array(
            Type.Object({ user: Type.Optional(Type.String({ examples: ['+16505551234'] })) }),
            { examples: [[{ user: '+16505551234' }]] },
          ),
        ),
        messaging_product: Type.Optional(Type.String({ examples: ['whatsapp'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/call_permissions',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ examples: ['v21.0'] }),
        'Phone-Number-ID': Type.String({ examples: ['102290129340398'] }),
      }),
    ),
    tbValidator('query', Type.Object({ user_wa_id: Type.String({ examples: ['14085551234'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/calls',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ examples: ['v21.0'] }),
        'Phone-Number-ID': Type.String({ examples: ['102290129340398'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Union([CallRequestPayloadSchema, CallTerminateRequestPayloadSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/groups',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Phone-Number-ID': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1024,
              () => 'must be <= 1024',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/groups',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Phone-Number-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        messaging_product: Type.Literal('whatsapp', { description: 'Messaging product' }),
        subject: Type.String({
          maxLength: 128,
          description: 'Group subject. Maximum 128 characters. Whitespace is trimmed.',
          examples: ['New Purchase Inquiry'],
        }),
        description: Type.Optional(
          Type.String({
            maxLength: 2048,
            description: 'Group description. Maximum 2048 characters.',
            examples: [
              'Jim, an existing client, would like to learn about new car purchase options for current year models.',
            ],
          }),
        ),
        join_approval_mode: Type.Optional(
          Type.Union([Type.Literal('approval_required'), Type.Literal('auto_approve')], {
            description:
              'Indicates if WhatsApp users who click the invitation link can join the group with or without being approved first.\n- approval_required: WhatsApp users must be approved via join request before they can access the group\n- auto_approve: WhatsApp users can join the group without approval\n',
            default: 'auto_approve',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/marketing_messages',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ examples: ['v20.0'] }),
        'Phone-Number-ID': Type.String({ examples: ['102290129340398'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator('json', MarketingMessageRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/media',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Phone-Number-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        file: Type.Optional(Type.String({ examples: ['@/local/path/file.ogg;type=ogg'] })),
        messaging_product: Type.Optional(Type.String({ examples: ['whatsapp'] })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(Type.String()),
        messaging_product: Type.Optional(Type.String({ examples: ['whatsapp'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/messages',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Phone-Number-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator('json', MessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_qrdls',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        code: Type.Optional(
          Type.String({ pattern: '^[A-Z2-7]{14}$', minLength: 14, maxLength: 14 }),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 25,
              () => 'must be <= 25',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/message_qrdls',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Union([CreateQrCodeRequestSchema, UpdateQrCodeRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
        'QR-Code-ID': Type.String({ pattern: '^[A-Z2-7]{14}$', minLength: 14, maxLength: 14 }),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
        'QR-Code-ID': Type.String({ pattern: '^[A-Z2-7]{14}$', minLength: 14, maxLength: 14 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/messages_encrypted',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ examples: ['v22.0'] }),
        'Phone-Number-ID': Type.String({ examples: ['1234567890123456'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator('json', EncryptedMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/official_business_account',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/official_business_account',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', OfficialBusinessAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String({ examples: ['name_status,code_verification_status'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', PhoneNumberStatusUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/deregister',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_history',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        message_id: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/register',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', WhatsAppBusinessPhoneNumberRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/request_code',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator('json', RequestCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/settings',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ examples: ['v22.0'] }),
        'Phone-Number-ID': Type.String({ examples: ['123456789012345'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_sip_credentials: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/settings',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ examples: ['v22.0'] }),
        'Phone-Number-ID': Type.String({ examples: ['123456789012345'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Union([
        CallingSettingsRequestSchema,
        UserIdentityChangeSettingsRequestSchema,
        PayloadEncryptionSettingsRequestSchema,
        StorageConfigurationSettingsRequestSchema,
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/verify_code',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator('json', VerifyCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('form', WhatsAppBusinessEncryptionUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_profile',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_profile',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator('json', WhatsAppBusinessProfileUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Phone-Number-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Phone-Number-ID': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        is_cart_enabled: Type.Optional(Type.String({ examples: ['true'] })),
        is_catalog_visible: Type.Optional(Type.String({ examples: ['true'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/business_compliance_info',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/business_compliance_info',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', BusinessComplianceInfoUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/invite_link',
    tbValidator('param', Type.Object({ Version: Type.String(), group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ messaging_product: Type.Literal('whatsapp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/invite_link',
    tbValidator('param', Type.Object({ Version: Type.String(), group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator('json', Type.Object({ messaging_product: Type.Literal('whatsapp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:group_id/join_requests',
    tbValidator('param', Type.Object({ Version: Type.String(), group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/join_requests',
    tbValidator('param', Type.Object({ Version: Type.String(), group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        messaging_product: Type.Literal('whatsapp'),
        join_requests: Type.Array(
          Type.String({
            description: 'Join request ID',
            examples: ['MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw'],
          }),
          { description: 'Array of join request IDs to approve' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/join_requests',
    tbValidator('param', Type.Object({ Version: Type.String(), group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        messaging_product: Type.Literal('whatsapp'),
        join_requests: Type.Array(Type.String({ description: 'Join request ID' }), {
          description: 'Array of join request IDs to reject',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/participants',
    tbValidator('param', Type.Object({ Version: Type.String(), group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        messaging_product: Type.Literal('whatsapp'),
        participants: Type.Array(
          Type.Object({
            user: Type.String({
              description: 'WhatsApp user phone number or WhatsApp user ID',
              examples: ['+17865347866'],
            }),
          }),
          {
            minItems: 1,
            maxItems: 8,
            description: 'Array of phone numbers or WhatsApp IDs to remove (max 8 participants)',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/participants',
    tbValidator('param', Type.Object({ Version: Type.String(), group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        messaging_product: Type.Literal('whatsapp'),
        participants: Type.Array(
          Type.Object({
            user: Type.String({
              description: 'WhatsApp user phone number or WhatsApp user ID',
              examples: ['+17865347866'],
            }),
          }),
          {
            minItems: 1,
            maxItems: 8,
            description: 'Array of phone numbers or WhatsApp IDs to remove (max 8 participants)',
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:group_id',
    tbValidator('param', Type.Object({ Version: Type.String(), group_id: Type.String() })),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id',
    tbValidator('param', Type.Object({ Version: Type.String(), group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        messaging_product: Type.Literal('whatsapp'),
        subject: Type.Optional(
          Type.String({
            maxLength: 128,
            description: 'The new subject for the group',
            examples: ['Watch Enthusiasts'],
          }),
        ),
        description: Type.Optional(
          Type.String({
            maxLength: 2048,
            description: 'The new description for the group',
            examples: [
              'Join our community to discuss the latest timepieces, share watch reviews, and connect with fellow horology enthusiasts.',
            ],
          }),
        ),
        profile_picture_file: Type.Optional(
          Type.String({ description: 'Path to an image file for group profile picture' }),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        messaging_product: Type.Optional(Type.Literal('whatsapp')),
        file: Type.Optional(
          Type.String({
            description:
              'Image file for group profile picture (JPEG, max 5MB, square format, min 192x192)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id',
    tbValidator('param', Type.Object({ Version: Type.String(), group_id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Media-ID',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Media-ID': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        phone_number_id: Type.Optional(Type.String({ examples: ['<PHONE_NUMBER_ID>'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Media-ID',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Media-ID': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        phone_number_id: Type.Optional(Type.String({ examples: ['<PHONE_NUMBER_ID>'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
        'content-type': Type.Optional(
          Type.Union(
            [
              Type.Literal('application/json'),
              Type.Literal('application/x-www-form-urlencoded'),
              Type.Literal('multipart/form-data'),
            ],
            { examples: ['application/json'], default: 'application/json' },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Media-URL',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Media-URL': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Message-History-ID/events',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Message-History-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        status_filter: Type.Optional(WhatsAppMessageDeliveryStatusSchema),
        fields: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Migration-Intent-ID',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Migration-Intent-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Pre-Verified-Phone-Number-ID',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Pre-Verified-Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Pre-Verified-Phone-Number-ID',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Pre-Verified-Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Pre-Verified-Phone-Number-ID/partners',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Pre-Verified-Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Pre-Verified-Phone-Number-ID/request_code',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Pre-Verified-Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', RequestCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Pre-Verified-Phone-Number-ID/verify_code',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Pre-Verified-Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', VerifyCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Solution-ID/access_token',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Solution-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator('query', Type.Object({ business_id: Type.String({ pattern: '^[0-9]+$' }) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/accept_deactivation_request',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$', examples: ['v23.0'] }),
        'Solution-ID': Type.String({ examples: ['12345678901234567'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.String({ examples: ['id,name,status,status_for_pending_request'] }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', Type.Object({}, { examples: [{}] })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/accept',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Solution-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', WhatsAppBusinessSolutionAcceptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Solution-ID',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Solution-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/reject_deactivation_request',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Solution-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        reject_deactivation_request: Type.Boolean({
          description: 'Set to true to reject the pending deactivation request',
          examples: [true],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/reject',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Solution-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', SolutionRejectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/send_deactivation_request',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Solution-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', WhatsAppBusinessSolutionDeactivationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:User-ID/assigned_whatsapp_business_accounts',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'User-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Account-Number-ID',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WhatsApp-Account-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WhatsApp-Business-Account-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        business: Type.String({ pattern: '^[0-9]+$' }),
        fields: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WhatsApp-Business-Account-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        user: Type.String({
          pattern: '^[0-9]+$',
          description:
            'User ID of the person to add to the WhatsApp Business Account.\nThis must be a valid Facebook user ID.\n',
          examples: ['2345678901234567'],
        }),
        tasks: Type.Array(WhatsAppBusinessAccountPermissionTaskSchema, {
          minItems: 1,
          maxItems: 16,
          description:
            'Array of permission tasks to grant to the user. These tasks determine\nwhat actions the user can perform on the WhatsApp Business Account.\n',
          examples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WhatsApp-Business-Account-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        user: Type.String({
          pattern: '^[0-9]+$',
          description:
            'User ID of the person to remove from the WhatsApp Business Account.\nThis must be a valid Facebook user ID that is currently assigned to the account.\n',
          examples: ['2345678901234567'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/conversational_automation',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'Phone-Number-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', ConversationalAutomationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/extendedcredits',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Business-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/flows',
    tbValidator('param', Type.Object({ Version: Type.String(), 'WABA-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/flows',
    tbValidator('param', Type.Object({ Version: Type.String(), 'WABA-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        categories: Type.Optional(Type.String({ examples: ['["OTHER"]'] })),
        clone_flow_id: Type.Optional(Type.String({ examples: ['<EXISTING_FLOW_ID>'] })),
        endpoint_uri: Type.Optional(Type.String({ examples: ['https://example.com'] })),
        name: Type.Optional(Type.String({ examples: ['<FLOW_NAME>'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/migrate_flows',
    tbValidator('param', Type.Object({ Version: Type.String(), 'WABA-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        source_flow_names: Type.Optional(
          Type.String({
            description:
              '[Optional] The names of the flows that will be copied from the source WABA. If not specified, all flows in the source WABA will be copied',
            examples: ['["appointment", "leadgen"]'],
          }),
        ),
        source_waba_id: Type.Optional(
          Type.String({
            description: 'The ID of the source WABA from which the flows will be copied',
            examples: ['<SOURCE_WABA_ID>'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Flow-ID',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Flow-ID': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(
          Type.String({
            examples: [
              'id,name,categories,preview,status,validation_errors,json_version,data_api_version,data_channel_uri,health_status,whatsapp_business_account,application',
            ],
          }),
        ),
        date_format: Type.Optional(Type.String({ examples: ['U'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Flow-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        categories: Type.Optional(Type.String({ examples: ['["OTHER"]'] })),
        endpoint_uri: Type.Optional(Type.String({ examples: ['https://example.com'] })),
        name: Type.Optional(Type.String({ examples: ['<NEW_FLOW_NAME>'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Flow-ID',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Flow-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Flow-ID/assets',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Flow-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('form', Type.Object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/assets',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Flow-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        asset_type: Type.Optional(Type.String({ examples: ['FLOW_JSON'] })),
        file: Type.Optional(Type.String()),
        name: Type.Optional(Type.String({ examples: ['flow.json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/publish',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Flow-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/deprecate',
    tbValidator('param', Type.Object({ Version: Type.String(), 'Flow-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/in_progress_onbehalf_request',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:OBO-Mobility-Intent-ID',
    tbValidator(
      'param',
      Type.Object({ Version: Type.String(), 'OBO-Mobility-Intent-ID': Type.String() }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/obo_mobility_intent',
    tbValidator('param', Type.Object({ Version: Type.String(), 'WABA-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', OBOMobilityIntentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/phone_numbers',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        filtering: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('creation_time.asc'),
            Type.Literal('creation_time.desc'),
            Type.Literal('last_onboarded_time.asc'),
            Type.Literal('last_onboarded_time.desc'),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/phone_numbers',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', PhoneNumberCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/schedules',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        filtering: Type.Optional(Type.String()),
        sort: Type.Optional(
          Type.Union([
            Type.Literal('created_time.asc'),
            Type.Literal('created_time.desc'),
            Type.Literal('updated_time.asc'),
            Type.Literal('updated_time.desc'),
          ]),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/schedules',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', ScheduleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/set_obo_mobility_intent',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', SetOBOMobilityIntentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/set_solution_migration_intent',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', SetSolutionMigrationIntentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/solutions',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/subscribed_apps',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/subscribed_apps',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WABA-ID/subscribed_apps',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:TEMPLATE_ID',
    tbValidator('param', Type.Object({ Version: Type.String(), TEMPLATE_ID: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:TEMPLATE_ID',
    tbValidator('param', Type.Object({ Version: Type.String(), TEMPLATE_ID: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        category: Type.Optional(Type.String({ examples: ['MARKETING'] })),
        components: Type.Optional(
          Type.Array(
            Type.Object({
              buttons: Type.Optional(
                Type.Array(
                  Type.Object({
                    text: Type.Optional(Type.String({ examples: ['Stop promotions'] })),
                    type: Type.Optional(Type.String({ examples: ['QUICK_REPLY'] })),
                  }),
                  { examples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]] },
                ),
              ),
              example: Type.Optional(
                Type.Object({
                  body_text: Type.Optional(
                    Type.Array(
                      Type.Array(Type.String({ examples: ['Mark'] }), {
                        examples: [['Mark', 'FALL25']],
                      }),
                      { examples: [[['Mark', 'FALL25']]] },
                    ),
                  ),
                }),
              ),
              format: Type.Optional(Type.String({ examples: ['TEXT'] })),
              text: Type.Optional(Type.String({ examples: ['Fall Sale'] })),
              type: Type.Optional(Type.String({ examples: ['HEADER'] })),
            }),
            {
              examples: [
                [
                  { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                  {
                    example: { body_text: [['Mark', 'FALL25']] },
                    text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                    type: 'BODY',
                  },
                  {
                    text: 'Not interested in any of our sales? Tap Stop Promotions',
                    type: 'FOOTER',
                  },
                  { buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }], type: 'BUTTONS' },
                ],
              ],
            },
          ),
        ),
        language: Type.Optional(Type.String({ examples: ['en_US'] })),
        name: Type.Optional(Type.String({ examples: ['2023_april_promo'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/message_templates',
    tbValidator('param', Type.Object({ Version: Type.String(), 'WABA-ID': Type.String() })),
    tbValidator(
      'query',
      Type.Object({ name: Type.Optional(Type.String({ examples: ['<TEMPLATE_NAME>'] })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/message_templates',
    tbValidator('param', Type.Object({ Version: Type.String(), 'WABA-ID': Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        category: Type.Optional(Type.String({ examples: ['MARKETING'] })),
        components: Type.Optional(
          Type.Array(
            Type.Object({
              buttons: Type.Optional(
                Type.Array(
                  Type.Object({
                    flow_action: Type.Optional(Type.String({ examples: ['navigate'] })),
                    flow_id: Type.Optional(Type.String({ examples: ['{{Flow-ID}}'] })),
                    navigate_screen: Type.Optional(Type.String({ examples: ['<SCREEN_ID>'] })),
                    text: Type.Optional(Type.String({ examples: ['Check out this offer!'] })),
                    type: Type.Optional(Type.String({ examples: ['FLOW'] })),
                  }),
                  {
                    examples: [
                      [
                        {
                          flow_action: 'navigate',
                          flow_id: '{{Flow-ID}}',
                          navigate_screen: '<SCREEN_ID>',
                          text: 'Check out this offer!',
                          type: 'FLOW',
                        },
                      ],
                    ],
                  },
                ),
              ),
              text: Type.Optional(Type.String({ examples: ['Check out this new offer'] })),
              type: Type.Optional(Type.String({ examples: ['body'] })),
            }),
            {
              examples: [
                [
                  { text: 'Check out this new offer', type: 'body' },
                  {
                    buttons: [
                      {
                        flow_action: 'navigate',
                        flow_id: '{{Flow-ID}}',
                        navigate_screen: '<SCREEN_ID>',
                        text: 'Check out this offer!',
                        type: 'FLOW',
                      },
                    ],
                    type: 'BUTTONS',
                  },
                ],
              ],
            },
          ),
        ),
        language: Type.Optional(Type.String({ examples: ['en_US'] })),
        name: Type.Optional(Type.String({ examples: ['<TEMPLATE_NAME>'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WABA-ID/message_templates',
    tbValidator('param', Type.Object({ Version: Type.String(), 'WABA-ID': Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String({ examples: ['<TEMPLATE_NAME>'] })),
        hsm_id: Type.Optional(Type.String({ examples: ['<HSM_ID>'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/activities',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
        since: Type.Optional(Type.String()),
        until: Type.Optional(Type.String()),
        activity_type: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 100,
            description: 'Updated name for the WhatsApp Business Account',
            examples: ['Updated Business Name'],
          }),
        ),
        timezone_id: Type.Optional(
          Type.String({
            description: 'Updated timezone identifier for the WhatsApp Business Account',
            examples: ['2'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-Bot-ID',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WABA-Bot-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Business-Profile-ID',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WhatsApp-Business-Profile-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator('query', Type.Object({ fields: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WhatsApp-Business-Profile-ID',
    tbValidator(
      'param',
      Type.Object({
        Version: Type.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
        'WhatsApp-Business-Profile-ID': Type.String({ pattern: '^[0-9]+$' }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'user-agent': Type.Optional(
          Type.String({
            pattern:
              '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
            examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
            default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          }),
        ),
        authorization: Type.String({
          pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
          examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
        }),
      }),
    ),
    tbValidator('json', WhatsAppBusinessProfileUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
