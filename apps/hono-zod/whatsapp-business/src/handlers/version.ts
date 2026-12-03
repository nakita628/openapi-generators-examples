import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Application-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Application-ID/whatsapp_business_solution',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Application-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', WhatsAppBusinessSolutionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Application-ID/whatsapp_business_solutions',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Application-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        role: WhatsAppBusinessSolutionApplicationRoleSchema.exactOptional(),
        fields: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/add_phone_numbers',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', AddPhoneNumbersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID',
    sValidator('param', z.object({ Version: z.string(), 'Business-ID': z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({ examples: ['id,name,timezone_id'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/preverified_numbers',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        verification_status: PhoneNumberVerificationStatusSchema.exactOptional(),
        availability_status: PhoneNumberAvailabilityStatusSchema.exactOptional(),
        country_code: z
          .string()
          .regex(/^[A-Z]{2}$/)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/client_whatsapp_business_accounts',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        business_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['STANDARD', 'PREMIUM', 'ENTERPRISE'])),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        find: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/onboard_partners_to_mm_lite',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        solution_id: z
          .string()
          .regex(/^[0-9]+$/)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/owned_whatsapp_business_accounts',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        business_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(WhatsAppBusinessTypeSchema),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        before: z.string().exactOptional(),
        last: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        find: z
          .string()
          .regex(/^[0-9]+$/)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/share_preverified_numbers',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', PreVerifiedPhoneNumberShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/block_users',
    sValidator('param', z.object({ Version: z.string(), 'Phone-Number-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/block_users',
    sValidator('param', z.object({ Version: z.string(), 'Phone-Number-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        block_users: z
          .array(
            z.object({
              user: z
                .string()
                .meta({ examples: ['+16505551234'] })
                .exactOptional(),
            }),
          )
          .meta({ examples: [[{ user: '+16505551234' }]] })
          .exactOptional(),
        messaging_product: z
          .string()
          .meta({ examples: ['whatsapp'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Phone-Number-ID/block_users',
    sValidator('param', z.object({ Version: z.string(), 'Phone-Number-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        block_users: z
          .array(
            z.object({
              user: z
                .string()
                .meta({ examples: ['+16505551234'] })
                .exactOptional(),
            }),
          )
          .meta({ examples: [[{ user: '+16505551234' }]] })
          .exactOptional(),
        messaging_product: z
          .string()
          .meta({ examples: ['whatsapp'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/call_permissions',
    sValidator(
      'param',
      z.object({
        Version: z.string().meta({ examples: ['v21.0'] }),
        'Phone-Number-ID': z.string().meta({ examples: ['102290129340398'] }),
      }),
    ),
    sValidator('query', z.object({ user_wa_id: z.string().meta({ examples: ['14085551234'] }) })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/calls',
    sValidator(
      'param',
      z.object({
        Version: z.string().meta({ examples: ['v21.0'] }),
        'Phone-Number-ID': z.string().meta({ examples: ['102290129340398'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', z.xor([CallRequestPayloadSchema, CallTerminateRequestPayloadSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/groups',
    sValidator('param', z.object({ Version: z.string(), 'Phone-Number-ID': z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1024),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/groups',
    sValidator('param', z.object({ Version: z.string(), 'Phone-Number-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        messaging_product: z.literal('whatsapp').meta({ description: 'Messaging product' }),
        subject: z
          .string()
          .max(128)
          .meta({
            description: 'Group subject. Maximum 128 characters. Whitespace is trimmed.',
            examples: ['New Purchase Inquiry'],
          }),
        description: z
          .string()
          .max(2048)
          .meta({
            description: 'Group description. Maximum 2048 characters.',
            examples: [
              'Jim, an existing client, would like to learn about new car purchase options for current year models.',
            ],
          })
          .exactOptional(),
        join_approval_mode: z
          .enum(['approval_required', 'auto_approve'])
          .default('auto_approve')
          .meta({
            description:
              'Indicates if WhatsApp users who click the invitation link can join the group with or without being approved first.\n- approval_required: WhatsApp users must be approved via join request before they can access the group\n- auto_approve: WhatsApp users can join the group without approval\n',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/marketing_messages',
    sValidator(
      'param',
      z.object({
        Version: z.string().meta({ examples: ['v20.0'] }),
        'Phone-Number-ID': z.string().meta({ examples: ['102290129340398'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', MarketingMessageRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/media',
    sValidator('param', z.object({ Version: z.string(), 'Phone-Number-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        file: z
          .string()
          .meta({ examples: ['@/local/path/file.ogg;type=ogg'] })
          .exactOptional(),
        messaging_product: z
          .string()
          .meta({ examples: ['whatsapp'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z.file().exactOptional(),
        messaging_product: z
          .string()
          .meta({ examples: ['whatsapp'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/messages',
    sValidator('param', z.object({ Version: z.string(), 'Phone-Number-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', MessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_qrdls',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        code: z
          .string()
          .regex(/^[A-Z2-7]{14}$/)
          .length(14)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/message_qrdls',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', z.xor([CreateQrCodeRequestSchema, UpdateQrCodeRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        'QR-Code-ID': z
          .string()
          .regex(/^[A-Z2-7]{14}$/)
          .length(14),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        'QR-Code-ID': z
          .string()
          .regex(/^[A-Z2-7]{14}$/)
          .length(14),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/messages_encrypted',
    sValidator(
      'param',
      z.object({
        Version: z.string().meta({ examples: ['v22.0'] }),
        'Phone-Number-ID': z.string().meta({ examples: ['1234567890123456'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', EncryptedMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/official_business_account',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/official_business_account',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', OfficialBusinessAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({ examples: ['name_status,code_verification_status'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', PhoneNumberStatusUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/deregister',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_history',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        message_id: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/register',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', WhatsAppBusinessPhoneNumberRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/request_code',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', RequestCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/settings',
    sValidator(
      'param',
      z.object({
        Version: z.string().meta({ examples: ['v22.0'] }),
        'Phone-Number-ID': z.string().meta({ examples: ['123456789012345'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({ include_sip_credentials: z.stringbool().default(false).exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/settings',
    sValidator(
      'param',
      z.object({
        Version: z.string().meta({ examples: ['v22.0'] }),
        'Phone-Number-ID': z.string().meta({ examples: ['123456789012345'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.xor([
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
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', VerifyCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('form', WhatsAppBusinessEncryptionUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_profile',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_profile',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', WhatsAppBusinessProfileUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    sValidator('param', z.object({ Version: z.string(), 'Phone-Number-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    sValidator('param', z.object({ Version: z.string(), 'Phone-Number-ID': z.string() })),
    sValidator(
      'query',
      z.object({
        is_cart_enabled: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        is_catalog_visible: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/business_compliance_info',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/business_compliance_info',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', BusinessComplianceInfoUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/invite_link',
    sValidator('param', z.object({ Version: z.string(), group_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', z.object({ messaging_product: z.literal('whatsapp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/invite_link',
    sValidator('param', z.object({ Version: z.string(), group_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', z.object({ messaging_product: z.literal('whatsapp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:group_id/join_requests',
    sValidator('param', z.object({ Version: z.string(), group_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/join_requests',
    sValidator('param', z.object({ Version: z.string(), group_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        messaging_product: z.literal('whatsapp'),
        join_requests: z
          .array(
            z
              .string()
              .meta({
                description: 'Join request ID',
                examples: ['MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw'],
              }),
          )
          .meta({ description: 'Array of join request IDs to approve' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/join_requests',
    sValidator('param', z.object({ Version: z.string(), group_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        messaging_product: z.literal('whatsapp'),
        join_requests: z
          .array(z.string().meta({ description: 'Join request ID' }))
          .meta({ description: 'Array of join request IDs to reject' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/participants',
    sValidator('param', z.object({ Version: z.string(), group_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        messaging_product: z.literal('whatsapp'),
        participants: z
          .array(
            z.object({
              user: z
                .string()
                .meta({
                  description: 'WhatsApp user phone number or WhatsApp user ID',
                  examples: ['+17865347866'],
                }),
            }),
          )
          .min(1)
          .max(8)
          .meta({
            description: 'Array of phone numbers or WhatsApp IDs to remove (max 8 participants)',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/participants',
    sValidator('param', z.object({ Version: z.string(), group_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        messaging_product: z.literal('whatsapp'),
        participants: z
          .array(
            z.object({
              user: z
                .string()
                .meta({
                  description: 'WhatsApp user phone number or WhatsApp user ID',
                  examples: ['+17865347866'],
                }),
            }),
          )
          .min(1)
          .max(8)
          .meta({
            description: 'Array of phone numbers or WhatsApp IDs to remove (max 8 participants)',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:group_id',
    sValidator('param', z.object({ Version: z.string(), group_id: z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id',
    sValidator('param', z.object({ Version: z.string(), group_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        messaging_product: z.literal('whatsapp'),
        subject: z
          .string()
          .max(128)
          .meta({ description: 'The new subject for the group', examples: ['Watch Enthusiasts'] })
          .exactOptional(),
        description: z
          .string()
          .max(2048)
          .meta({
            description: 'The new description for the group',
            examples: [
              'Join our community to discuss the latest timepieces, share watch reviews, and connect with fellow horology enthusiasts.',
            ],
          })
          .exactOptional(),
        profile_picture_file: z
          .string()
          .meta({ description: 'Path to an image file for group profile picture' })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        messaging_product: z.literal('whatsapp').exactOptional(),
        file: z
          .file()
          .meta({
            description:
              'Image file for group profile picture (JPEG, max 5MB, square format, min 192x192)',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id',
    sValidator('param', z.object({ Version: z.string(), group_id: z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Media-ID',
    sValidator('param', z.object({ Version: z.string(), 'Media-ID': z.string() })),
    sValidator(
      'query',
      z.object({
        phone_number_id: z
          .string()
          .meta({ examples: ['<PHONE_NUMBER_ID>'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Media-ID',
    sValidator('param', z.object({ Version: z.string(), 'Media-ID': z.string() })),
    sValidator(
      'query',
      z.object({
        phone_number_id: z
          .string()
          .meta({ examples: ['<PHONE_NUMBER_ID>'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        'content-type': z
          .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
          .default('application/json')
          .meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Media-URL',
    sValidator('param', z.object({ Version: z.string(), 'Media-URL': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Message-History-ID/events',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Message-History-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        status_filter: WhatsAppMessageDeliveryStatusSchema.exactOptional(),
        fields: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Migration-Intent-ID',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Migration-Intent-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Pre-Verified-Phone-Number-ID',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Pre-Verified-Phone-Number-ID',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Pre-Verified-Phone-Number-ID/partners',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Pre-Verified-Phone-Number-ID/request_code',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', RequestCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Pre-Verified-Phone-Number-ID/verify_code',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', VerifyCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Solution-ID/access_token',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('query', z.object({ business_id: z.string().regex(/^[0-9]+$/) })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/accept_deactivation_request',
    sValidator(
      'param',
      z.object({
        Version: z
          .string()
          .regex(/^v[0-9]+\.[0-9]+$/)
          .meta({ examples: ['v23.0'] }),
        'Solution-ID': z.string().meta({ examples: ['12345678901234567'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({ examples: ['id,name,status,status_for_pending_request'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', z.object({}).meta({ examples: [{}] })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/accept',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', WhatsAppBusinessSolutionAcceptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Solution-ID',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/reject_deactivation_request',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        reject_deactivation_request: z
          .boolean()
          .meta({
            description: 'Set to true to reject the pending deactivation request',
            examples: [true],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/reject',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', SolutionRejectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/send_deactivation_request',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', WhatsAppBusinessSolutionDeactivationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:User-ID/assigned_whatsapp_business_accounts',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'User-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Account-Number-ID',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Account-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Account-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        business: z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Account-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        user: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description:
              'User ID of the person to add to the WhatsApp Business Account.\nThis must be a valid Facebook user ID.\n',
            examples: ['2345678901234567'],
          }),
        tasks: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(WhatsAppBusinessAccountPermissionTaskSchema).min(1).max(16),
          )
          .meta({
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
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Account-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        user: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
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
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', ConversationalAutomationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/extendedcredits',
    sValidator('param', z.object({ Version: z.string(), 'Business-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/flows',
    sValidator('param', z.object({ Version: z.string(), 'WABA-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/flows',
    sValidator('param', z.object({ Version: z.string(), 'WABA-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        categories: z
          .string()
          .meta({ examples: ['["OTHER"]'] })
          .exactOptional(),
        clone_flow_id: z
          .string()
          .meta({ examples: ['<EXISTING_FLOW_ID>'] })
          .exactOptional(),
        endpoint_uri: z
          .string()
          .meta({ examples: ['https://example.com'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['<FLOW_NAME>'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/migrate_flows',
    sValidator('param', z.object({ Version: z.string(), 'WABA-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        source_flow_names: z
          .string()
          .meta({
            description:
              '[Optional] The names of the flows that will be copied from the source WABA. If not specified, all flows in the source WABA will be copied',
            examples: ['["appointment", "leadgen"]'],
          })
          .exactOptional(),
        source_waba_id: z
          .string()
          .meta({
            description: 'The ID of the source WABA from which the flows will be copied',
            examples: ['<SOURCE_WABA_ID>'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Flow-ID',
    sValidator('param', z.object({ Version: z.string(), 'Flow-ID': z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z
          .string()
          .meta({
            examples: [
              'id,name,categories,preview,status,validation_errors,json_version,data_api_version,data_channel_uri,health_status,whatsapp_business_account,application',
            ],
          })
          .exactOptional(),
        date_format: z
          .string()
          .meta({ examples: ['U'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID',
    sValidator('param', z.object({ Version: z.string(), 'Flow-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        categories: z
          .string()
          .meta({ examples: ['["OTHER"]'] })
          .exactOptional(),
        endpoint_uri: z
          .string()
          .meta({ examples: ['https://example.com'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['<NEW_FLOW_NAME>'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Flow-ID',
    sValidator('param', z.object({ Version: z.string(), 'Flow-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Flow-ID/assets',
    sValidator('param', z.object({ Version: z.string(), 'Flow-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('form', z.object({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/assets',
    sValidator('param', z.object({ Version: z.string(), 'Flow-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator(
      'form',
      z.object({
        asset_type: z
          .string()
          .meta({ examples: ['FLOW_JSON'] })
          .exactOptional(),
        file: z.file().exactOptional(),
        name: z
          .string()
          .meta({ examples: ['flow.json'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/publish',
    sValidator('param', z.object({ Version: z.string(), 'Flow-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/deprecate',
    sValidator('param', z.object({ Version: z.string(), 'Flow-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/in_progress_onbehalf_request',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:OBO-Mobility-Intent-ID',
    sValidator('param', z.object({ Version: z.string(), 'OBO-Mobility-Intent-ID': z.string() })),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/obo_mobility_intent',
    sValidator('param', z.object({ Version: z.string(), 'WABA-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', OBOMobilityIntentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/phone_numbers',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        filtering: z.string().exactOptional(),
        sort: z
          .enum([
            'creation_time.asc',
            'creation_time.desc',
            'last_onboarded_time.asc',
            'last_onboarded_time.desc',
          ])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/phone_numbers',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', PhoneNumberCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/schedules',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        filtering: z.string().exactOptional(),
        sort: z
          .enum(['created_time.asc', 'created_time.desc', 'updated_time.asc', 'updated_time.desc'])
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/schedules',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', ScheduleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/set_obo_mobility_intent',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', SetOBOMobilityIntentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/set_solution_migration_intent',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', SetSolutionMigrationIntentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/solutions',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/subscribed_apps',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/subscribed_apps',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WABA-ID/subscribed_apps',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:TEMPLATE_ID',
    sValidator('param', z.object({ Version: z.string(), TEMPLATE_ID: z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:TEMPLATE_ID',
    sValidator('param', z.object({ Version: z.string(), TEMPLATE_ID: z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        category: z
          .string()
          .meta({ examples: ['MARKETING'] })
          .exactOptional(),
        components: z
          .array(
            z.object({
              buttons: z
                .array(
                  z.object({
                    text: z
                      .string()
                      .meta({ examples: ['Stop promotions'] })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({ examples: ['QUICK_REPLY'] })
                      .exactOptional(),
                  }),
                )
                .meta({ examples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]] })
                .exactOptional(),
              example: z
                .object({
                  body_text: z
                    .array(
                      z
                        .array(z.string().meta({ examples: ['Mark'] }))
                        .meta({ examples: [['Mark', 'FALL25']] }),
                    )
                    .meta({ examples: [[['Mark', 'FALL25']]] })
                    .exactOptional(),
                })
                .exactOptional(),
              format: z
                .string()
                .meta({ examples: ['TEXT'] })
                .exactOptional(),
              text: z
                .string()
                .meta({ examples: ['Fall Sale'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['HEADER'] })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
                { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                {
                  example: { body_text: [['Mark', 'FALL25']] },
                  text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                  type: 'BODY',
                },
                { text: 'Not interested in any of our sales? Tap Stop Promotions', type: 'FOOTER' },
                { buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }], type: 'BUTTONS' },
              ],
            ],
          })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en_US'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['2023_april_promo'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/message_templates',
    sValidator('param', z.object({ Version: z.string(), 'WABA-ID': z.string() })),
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .meta({ examples: ['<TEMPLATE_NAME>'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/message_templates',
    sValidator('param', z.object({ Version: z.string(), 'WABA-ID': z.string() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        category: z
          .string()
          .meta({ examples: ['MARKETING'] })
          .exactOptional(),
        components: z
          .array(
            z.object({
              buttons: z
                .array(
                  z.object({
                    flow_action: z
                      .string()
                      .meta({ examples: ['navigate'] })
                      .exactOptional(),
                    flow_id: z
                      .string()
                      .meta({ examples: ['{{Flow-ID}}'] })
                      .exactOptional(),
                    navigate_screen: z
                      .string()
                      .meta({ examples: ['<SCREEN_ID>'] })
                      .exactOptional(),
                    text: z
                      .string()
                      .meta({ examples: ['Check out this offer!'] })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({ examples: ['FLOW'] })
                      .exactOptional(),
                  }),
                )
                .meta({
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
                })
                .exactOptional(),
              text: z
                .string()
                .meta({ examples: ['Check out this new offer'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['body'] })
                .exactOptional(),
            }),
          )
          .meta({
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
          })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en_US'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['<TEMPLATE_NAME>'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WABA-ID/message_templates',
    sValidator('param', z.object({ Version: z.string(), 'WABA-ID': z.string() })),
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .meta({ examples: ['<TEMPLATE_NAME>'] })
          .exactOptional(),
        hsm_id: z
          .string()
          .meta({ examples: ['<HSM_ID>'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/activities',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
        activity_type: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description: 'Updated name for the WhatsApp Business Account',
            examples: ['Updated Business Name'],
          })
          .exactOptional(),
        timezone_id: z
          .string()
          .meta({
            description: 'Updated timezone identifier for the WhatsApp Business Account',
            examples: ['2'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-Bot-ID',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-Bot-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Business-Profile-ID',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Profile-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator('query', z.object({ fields: z.string().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WhatsApp-Business-Profile-ID',
    sValidator(
      'param',
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Profile-ID': z.string().regex(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'user-agent': z
          .string()
          .regex(
            /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
          )
          .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
          .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
          .exactOptional(),
        authorization: z
          .string()
          .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
          .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
      }),
    ),
    sValidator('json', WhatsAppBusinessProfileUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
