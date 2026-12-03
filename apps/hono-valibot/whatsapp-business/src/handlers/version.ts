import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Application-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Application-ID/whatsapp_business_solution',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Application-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', WhatsAppBusinessSolutionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Application-ID/whatsapp_business_solutions',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Application-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        role: v.optional(WhatsAppBusinessSolutionApplicationRoleSchema),
        fields: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/add_phone_numbers',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', AddPhoneNumbersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID',
    sValidator('param', v.object({ Version: v.string(), 'Business-ID': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ fields: v.pipe(v.string(), v.metadata({ examples: ['id,name,timezone_id'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/preverified_numbers',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        verification_status: v.optional(PhoneNumberVerificationStatusSchema),
        availability_status: v.optional(PhoneNumberAvailabilityStatusSchema),
        country_code: v.optional(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/))),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/client_whatsapp_business_accounts',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        business_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['STANDARD', 'PREMIUM', 'ENTERPRISE'])),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        find: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/onboard_partners_to_mm_lite',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(v.object({ solution_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) })),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/owned_whatsapp_business_accounts',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          business_type: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(WhatsAppBusinessTypeSchema),
          ),
          after: v.string(),
          first: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          before: v.string(),
          last: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          find: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/share_preverified_numbers',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', PreVerifiedPhoneNumberShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/block_users',
    sValidator('param', v.object({ Version: v.string(), 'Phone-Number-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/block_users',
    sValidator('param', v.object({ Version: v.string(), 'Phone-Number-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          block_users: v.pipe(
            v.array(
              v.partial(
                v.object({ user: v.pipe(v.string(), v.metadata({ examples: ['+16505551234'] })) }),
              ),
            ),
            v.metadata({ examples: [[{ user: '+16505551234' }]] }),
          ),
          messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Phone-Number-ID/block_users',
    sValidator('param', v.object({ Version: v.string(), 'Phone-Number-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          block_users: v.pipe(
            v.array(
              v.partial(
                v.object({ user: v.pipe(v.string(), v.metadata({ examples: ['+16505551234'] })) }),
              ),
            ),
            v.metadata({ examples: [[{ user: '+16505551234' }]] }),
          ),
          messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/call_permissions',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.metadata({ examples: ['v21.0'] })),
        'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['102290129340398'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({ user_wa_id: v.pipe(v.string(), v.metadata({ examples: ['14085551234'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/calls',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.metadata({ examples: ['v21.0'] })),
        'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['102290129340398'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator('json', v.union([CallRequestPayloadSchema, CallTerminateRequestPayloadSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/groups',
    sValidator('param', v.object({ Version: v.string(), 'Phone-Number-ID': v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1024 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1024),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/groups',
    sValidator('param', v.object({ Version: v.string(), 'Phone-Number-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        messaging_product: v.pipe(v.literal('whatsapp'), v.description('Messaging product')),
        subject: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('Group subject. Maximum 128 characters. Whitespace is trimmed.'),
          v.metadata({ examples: ['New Purchase Inquiry'] }),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('Group description. Maximum 2048 characters.'),
            v.metadata({
              examples: [
                'Jim, an existing client, would like to learn about new car purchase options for current year models.',
              ],
            }),
          ),
        ),
        join_approval_mode: v.pipe(
          v.optional(v.picklist(['approval_required', 'auto_approve']), 'auto_approve'),
          v.description(
            'Indicates if WhatsApp users who click the invitation link can join the group with or without being approved first.\n- approval_required: WhatsApp users must be approved via join request before they can access the group\n- auto_approve: WhatsApp users can join the group without approval\n',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/marketing_messages',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.metadata({ examples: ['v20.0'] })),
        'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['102290129340398'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator('json', MarketingMessageRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/media',
    sValidator('param', v.object({ Version: v.string(), 'Phone-Number-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          file: v.pipe(v.string(), v.metadata({ examples: ['@/local/path/file.ogg;type=ogg'] })),
          messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          file: v.file(),
          messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/messages',
    sValidator('param', v.object({ Version: v.string(), 'Phone-Number-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator('json', MessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_qrdls',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        code: v.optional(v.pipe(v.string(), v.regex(/^[A-Z2-7]{14}$/), v.codePoints(14))),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(25),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/message_qrdls',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator('json', v.union([CreateQrCodeRequestSchema, UpdateQrCodeRequestSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        'QR-Code-ID': v.pipe(v.string(), v.regex(/^[A-Z2-7]{14}$/), v.codePoints(14)),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        'QR-Code-ID': v.pipe(v.string(), v.regex(/^[A-Z2-7]{14}$/), v.codePoints(14)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/messages_encrypted',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.metadata({ examples: ['v22.0'] })),
        'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['1234567890123456'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator('json', EncryptedMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/official_business_account',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/official_business_account',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', OfficialBusinessAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.metadata({ examples: ['name_status,code_verification_status'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', PhoneNumberStatusUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/deregister',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_history',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        message_id: v.optional(v.string()),
        fields: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/register',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', WhatsAppBusinessPhoneNumberRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/request_code',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator('json', RequestCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/settings',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.metadata({ examples: ['v22.0'] })),
        'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['123456789012345'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        include_sip_credentials: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/settings',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.metadata({ examples: ['v22.0'] })),
        'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['123456789012345'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.union([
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
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator('json', VerifyCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('form', WhatsAppBusinessEncryptionUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_profile',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_profile',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator('json', WhatsAppBusinessProfileUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    sValidator('param', v.object({ Version: v.string(), 'Phone-Number-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    sValidator('param', v.object({ Version: v.string(), 'Phone-Number-ID': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          is_cart_enabled: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          is_catalog_visible: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/business_compliance_info',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/business_compliance_info',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', BusinessComplianceInfoUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/invite_link',
    sValidator('param', v.object({ Version: v.string(), group_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator('json', v.object({ messaging_product: v.literal('whatsapp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/invite_link',
    sValidator('param', v.object({ Version: v.string(), group_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator('json', v.object({ messaging_product: v.literal('whatsapp') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:group_id/join_requests',
    sValidator('param', v.object({ Version: v.string(), group_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/join_requests',
    sValidator('param', v.object({ Version: v.string(), group_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        messaging_product: v.literal('whatsapp'),
        join_requests: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('Join request ID'),
              v.metadata({ examples: ['MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw'] }),
            ),
          ),
          v.description('Array of join request IDs to approve'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/join_requests',
    sValidator('param', v.object({ Version: v.string(), group_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        messaging_product: v.literal('whatsapp'),
        join_requests: v.pipe(
          v.array(v.pipe(v.string(), v.description('Join request ID'))),
          v.description('Array of join request IDs to reject'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/participants',
    sValidator('param', v.object({ Version: v.string(), group_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        messaging_product: v.literal('whatsapp'),
        participants: v.pipe(
          v.pipe(
            v.array(
              v.object({
                user: v.pipe(
                  v.string(),
                  v.description('WhatsApp user phone number or WhatsApp user ID'),
                  v.metadata({ examples: ['+17865347866'] }),
                ),
              }),
            ),
            v.minLength(1),
            v.maxLength(8),
          ),
          v.description('Array of phone numbers or WhatsApp IDs to remove (max 8 participants)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/participants',
    sValidator('param', v.object({ Version: v.string(), group_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        messaging_product: v.literal('whatsapp'),
        participants: v.pipe(
          v.pipe(
            v.array(
              v.object({
                user: v.pipe(
                  v.string(),
                  v.description('WhatsApp user phone number or WhatsApp user ID'),
                  v.metadata({ examples: ['+17865347866'] }),
                ),
              }),
            ),
            v.minLength(1),
            v.maxLength(8),
          ),
          v.description('Array of phone numbers or WhatsApp IDs to remove (max 8 participants)'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:group_id',
    sValidator('param', v.object({ Version: v.string(), group_id: v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id',
    sValidator('param', v.object({ Version: v.string(), group_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        messaging_product: v.literal('whatsapp'),
        subject: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('The new subject for the group'),
            v.metadata({ examples: ['Watch Enthusiasts'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The new description for the group'),
            v.metadata({
              examples: [
                'Join our community to discuss the latest timepieces, share watch reviews, and connect with fellow horology enthusiasts.',
              ],
            }),
          ),
        ),
        profile_picture_file: v.optional(
          v.pipe(v.string(), v.description('Path to an image file for group profile picture')),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          messaging_product: v.literal('whatsapp'),
          file: v.pipe(
            v.file(),
            v.description(
              'Image file for group profile picture (JPEG, max 5MB, square format, min 192x192)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id',
    sValidator('param', v.object({ Version: v.string(), group_id: v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Media-ID',
    sValidator('param', v.object({ Version: v.string(), 'Media-ID': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          phone_number_id: v.pipe(v.string(), v.metadata({ examples: ['<PHONE_NUMBER_ID>'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Media-ID',
    sValidator('param', v.object({ Version: v.string(), 'Media-ID': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          phone_number_id: v.pipe(v.string(), v.metadata({ examples: ['<PHONE_NUMBER_ID>'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
        'content-type': v.pipe(
          v.optional(
            v.picklist([
              'application/json',
              'application/x-www-form-urlencoded',
              'multipart/form-data',
            ]),
            'application/json',
          ),
          v.metadata({ examples: ['application/json'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Media-URL',
    sValidator('param', v.object({ Version: v.string(), 'Media-URL': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Message-History-ID/events',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Message-History-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        status_filter: v.optional(WhatsAppMessageDeliveryStatusSchema),
        fields: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Migration-Intent-ID',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Migration-Intent-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Pre-Verified-Phone-Number-ID',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Pre-Verified-Phone-Number-ID',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Pre-Verified-Phone-Number-ID/partners',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Pre-Verified-Phone-Number-ID/request_code',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', RequestCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Pre-Verified-Phone-Number-ID/verify_code',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', VerifyCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Solution-ID/access_token',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator('query', v.object({ business_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/accept_deactivation_request',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(
          v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
          v.metadata({ examples: ['v23.0'] }),
        ),
        'Solution-ID': v.pipe(v.string(), v.metadata({ examples: ['12345678901234567'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.metadata({ examples: ['id,name,status,status_for_pending_request'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', v.pipe(v.object({}), v.metadata({ examples: [{}] }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/accept',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', WhatsAppBusinessSolutionAcceptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Solution-ID',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/reject_deactivation_request',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        reject_deactivation_request: v.pipe(
          v.boolean(),
          v.description('Set to true to reject the pending deactivation request'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/reject',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', SolutionRejectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/send_deactivation_request',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', WhatsAppBusinessSolutionDeactivationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:User-ID/assigned_whatsapp_business_accounts',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'User-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Account-Number-ID',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WhatsApp-Account-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WhatsApp-Business-Account-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        business: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WhatsApp-Business-Account-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        user: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
          v.description(
            'User ID of the person to add to the WhatsApp Business Account.\nThis must be a valid Facebook user ID.\n',
          ),
          v.metadata({ examples: ['2345678901234567'] }),
        ),
        tasks: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(WhatsAppBusinessAccountPermissionTaskSchema),
            v.minLength(1),
            v.maxLength(16),
          ),
          v.description(
            'Array of permission tasks to grant to the user. These tasks determine\nwhat actions the user can perform on the WhatsApp Business Account.\n',
          ),
          v.metadata({ examples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WhatsApp-Business-Account-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        user: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
          v.description(
            'User ID of the person to remove from the WhatsApp Business Account.\nThis must be a valid Facebook user ID that is currently assigned to the account.\n',
          ),
          v.metadata({ examples: ['2345678901234567'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/conversational_automation',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', ConversationalAutomationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/extendedcredits',
    sValidator('param', v.object({ Version: v.string(), 'Business-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/flows',
    sValidator('param', v.object({ Version: v.string(), 'WABA-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/flows',
    sValidator('param', v.object({ Version: v.string(), 'WABA-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          categories: v.pipe(v.string(), v.metadata({ examples: ['["OTHER"]'] })),
          clone_flow_id: v.pipe(v.string(), v.metadata({ examples: ['<EXISTING_FLOW_ID>'] })),
          endpoint_uri: v.pipe(v.string(), v.metadata({ examples: ['https://example.com'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['<FLOW_NAME>'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/migrate_flows',
    sValidator('param', v.object({ Version: v.string(), 'WABA-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          source_flow_names: v.pipe(
            v.string(),
            v.description(
              '[Optional] The names of the flows that will be copied from the source WABA. If not specified, all flows in the source WABA will be copied',
            ),
            v.metadata({ examples: ['["appointment", "leadgen"]'] }),
          ),
          source_waba_id: v.pipe(
            v.string(),
            v.description('The ID of the source WABA from which the flows will be copied'),
            v.metadata({ examples: ['<SOURCE_WABA_ID>'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Flow-ID',
    sValidator('param', v.object({ Version: v.string(), 'Flow-ID': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          fields: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'id,name,categories,preview,status,validation_errors,json_version,data_api_version,data_channel_uri,health_status,whatsapp_business_account,application',
              ],
            }),
          ),
          date_format: v.pipe(v.string(), v.metadata({ examples: ['U'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID',
    sValidator('param', v.object({ Version: v.string(), 'Flow-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          categories: v.pipe(v.string(), v.metadata({ examples: ['["OTHER"]'] })),
          endpoint_uri: v.pipe(v.string(), v.metadata({ examples: ['https://example.com'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['<NEW_FLOW_NAME>'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Flow-ID',
    sValidator('param', v.object({ Version: v.string(), 'Flow-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Flow-ID/assets',
    sValidator('param', v.object({ Version: v.string(), 'Flow-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('form', v.partial(v.object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/assets',
    sValidator('param', v.object({ Version: v.string(), 'Flow-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          asset_type: v.pipe(v.string(), v.metadata({ examples: ['FLOW_JSON'] })),
          file: v.file(),
          name: v.pipe(v.string(), v.metadata({ examples: ['flow.json'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/publish',
    sValidator('param', v.object({ Version: v.string(), 'Flow-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/deprecate',
    sValidator('param', v.object({ Version: v.string(), 'Flow-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/in_progress_onbehalf_request',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:OBO-Mobility-Intent-ID',
    sValidator('param', v.object({ Version: v.string(), 'OBO-Mobility-Intent-ID': v.string() })),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/obo_mobility_intent',
    sValidator('param', v.object({ Version: v.string(), 'WABA-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', OBOMobilityIntentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/phone_numbers',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        filtering: v.optional(v.string()),
        sort: v.optional(
          v.picklist([
            'creation_time.asc',
            'creation_time.desc',
            'last_onboarded_time.asc',
            'last_onboarded_time.desc',
          ]),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/phone_numbers',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', PhoneNumberCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/schedules',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        filtering: v.optional(v.string()),
        sort: v.optional(
          v.picklist([
            'created_time.asc',
            'created_time.desc',
            'updated_time.asc',
            'updated_time.desc',
          ]),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/schedules',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', ScheduleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/set_obo_mobility_intent',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', SetOBOMobilityIntentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/set_solution_migration_intent',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', SetSolutionMigrationIntentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/solutions',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/subscribed_apps',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/subscribed_apps',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WABA-ID/subscribed_apps',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:TEMPLATE_ID',
    sValidator('param', v.object({ Version: v.string(), TEMPLATE_ID: v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:TEMPLATE_ID',
    sValidator('param', v.object({ Version: v.string(), TEMPLATE_ID: v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          category: v.pipe(v.string(), v.metadata({ examples: ['MARKETING'] })),
          components: v.pipe(
            v.array(
              v.partial(
                v.object({
                  buttons: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          text: v.pipe(v.string(), v.metadata({ examples: ['Stop promotions'] })),
                          type: v.pipe(v.string(), v.metadata({ examples: ['QUICK_REPLY'] })),
                        }),
                      ),
                    ),
                    v.metadata({ examples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]] }),
                  ),
                  example: v.partial(
                    v.object({
                      body_text: v.pipe(
                        v.array(
                          v.pipe(
                            v.array(v.pipe(v.string(), v.metadata({ examples: ['Mark'] }))),
                            v.metadata({ examples: [['Mark', 'FALL25']] }),
                          ),
                        ),
                        v.metadata({ examples: [[['Mark', 'FALL25']]] }),
                      ),
                    }),
                  ),
                  format: v.pipe(v.string(), v.metadata({ examples: ['TEXT'] })),
                  text: v.pipe(v.string(), v.metadata({ examples: ['Fall Sale'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['HEADER'] })),
                }),
              ),
            ),
            v.metadata({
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
            }),
          ),
          language: v.pipe(v.string(), v.metadata({ examples: ['en_US'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['2023_april_promo'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/message_templates',
    sValidator('param', v.object({ Version: v.string(), 'WABA-ID': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['<TEMPLATE_NAME>'] })) }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/message_templates',
    sValidator('param', v.object({ Version: v.string(), 'WABA-ID': v.string() })),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          category: v.pipe(v.string(), v.metadata({ examples: ['MARKETING'] })),
          components: v.pipe(
            v.array(
              v.partial(
                v.object({
                  buttons: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          flow_action: v.pipe(v.string(), v.metadata({ examples: ['navigate'] })),
                          flow_id: v.pipe(v.string(), v.metadata({ examples: ['{{Flow-ID}}'] })),
                          navigate_screen: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['<SCREEN_ID>'] }),
                          ),
                          text: v.pipe(
                            v.string(),
                            v.metadata({ examples: ['Check out this offer!'] }),
                          ),
                          type: v.pipe(v.string(), v.metadata({ examples: ['FLOW'] })),
                        }),
                      ),
                    ),
                    v.metadata({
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
                    }),
                  ),
                  text: v.pipe(v.string(), v.metadata({ examples: ['Check out this new offer'] })),
                  type: v.pipe(v.string(), v.metadata({ examples: ['body'] })),
                }),
              ),
            ),
            v.metadata({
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
            }),
          ),
          language: v.pipe(v.string(), v.metadata({ examples: ['en_US'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['<TEMPLATE_NAME>'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WABA-ID/message_templates',
    sValidator('param', v.object({ Version: v.string(), 'WABA-ID': v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['<TEMPLATE_NAME>'] })),
          hsm_id: v.pipe(v.string(), v.metadata({ examples: ['<HSM_ID>'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/activities',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        activity_type: v.optional(v.string()),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('Updated name for the WhatsApp Business Account'),
            v.metadata({ examples: ['Updated Business Name'] }),
          ),
          timezone_id: v.pipe(
            v.string(),
            v.description('Updated timezone identifier for the WhatsApp Business Account'),
            v.metadata({ examples: ['2'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-Bot-ID',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-Bot-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Business-Profile-ID',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WhatsApp-Business-Profile-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator('query', v.partial(v.object({ fields: v.string() }))),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WhatsApp-Business-Profile-ID',
    sValidator(
      'param',
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WhatsApp-Business-Profile-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'user-agent': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
              ),
            ),
            'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
          ),
          v.metadata({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
        ),
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
          v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
        ),
      }),
    ),
    sValidator('json', WhatsAppBusinessProfileUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
