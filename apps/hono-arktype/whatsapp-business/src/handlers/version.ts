import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Application-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Application-ID/whatsapp_business_solution',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Application-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', WhatsAppBusinessSolutionCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Application-ID/whatsapp_business_solutions',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Application-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'role?': WhatsAppBusinessSolutionApplicationRoleSchema,
        'fields?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/add_phone_numbers',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', AddPhoneNumbersRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID',
    sValidator('param', type({ Version: 'string', 'Business-ID': 'string' })),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/preverified_numbers',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
        'verification_status?': PhoneNumberVerificationStatusSchema,
        'availability_status?': PhoneNumberAvailabilityStatusSchema,
        'country_code?': type('string').and(/^[A-Z]{2}$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/client_whatsapp_business_accounts',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'business_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'STANDARD' | 'PREMIUM' | 'ENTERPRISE'").array(),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
        'find?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/onboard_partners_to_mm_lite',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'solution_id?': type('string').and(/^[0-9]+$/) })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/owned_whatsapp_business_accounts',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'business_type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(WhatsAppBusinessTypeSchema).array(),
        ),
        'after?': 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before?': 'string',
        'last?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'find?': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Business-ID/share_preverified_numbers',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', PreVerifiedPhoneNumberShareRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/block_users',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/block_users',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator(
      'json',
      type({
        'block_users?': type(type({ 'user?': 'string' })).array(),
        'messaging_product?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Phone-Number-ID/block_users',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator(
      'json',
      type({
        'block_users?': type(type({ 'user?': 'string' })).array(),
        'messaging_product?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/call_permissions',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator('query', type({ user_wa_id: 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/calls',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator('json', type(CallRequestPayloadSchema).or(CallTerminateRequestPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/groups',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1024'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/groups',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator(
      'json',
      type({
        messaging_product: type("'whatsapp'").describe('Messaging product'),
        subject: type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Group subject. Maximum 128 characters. Whitespace is trimmed.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('Group description. Maximum 2048 characters.'),
        'join_approval_mode?': type("'approval_required' | 'auto_approve'").describe(
          'Indicates if WhatsApp users who click the invitation link can join the group with or without being approved first.\n- approval_required: WhatsApp users must be approved via join request before they can access the group\n- auto_approve: WhatsApp users can join the group without approval\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/marketing_messages',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator('json', MarketingMessageRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/media',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', type({ 'file?': 'string', 'messaging_product?': 'string' })),
    sValidator('form', type({ 'file?': 'File', 'messaging_product?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/messages',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator('json', MessageSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_qrdls',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'code?': type('string')
          .and(/^[A-Z2-7]{14}$/)
          .narrow((data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters')),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 25'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/message_qrdls',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator('json', type(CreateQrCodeRequestSchema).or(UpdateQrCodeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'QR-Code-ID': type('string')
          .and(/^[A-Z2-7]{14}$/)
          .narrow((data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters')),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'QR-Code-ID': type('string')
          .and(/^[A-Z2-7]{14}$/)
          .narrow((data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/messages_encrypted',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator('json', EncryptedMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/official_business_account',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/official_business_account',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', OfficialBusinessAccountUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', PhoneNumberStatusUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/deregister',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/message_history',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'message_id?': 'string',
        'fields?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/register',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', WhatsAppBusinessPhoneNumberRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/request_code',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator('json', RequestCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/settings',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator(
      'query',
      type({
        'include_sip_credentials?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/settings',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator(
      'json',
      type(
        type(type(CallingSettingsRequestSchema).or(UserIdentityChangeSettingsRequestSchema)).or(
          PayloadEncryptionSettingsRequestSchema,
        ),
      ).or(StorageConfigurationSettingsRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/verify_code',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator('json', VerifyCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('form', WhatsAppBusinessEncryptionUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_profile',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_profile',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator('json', WhatsAppBusinessProfileUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    sValidator('param', type({ Version: 'string', 'Phone-Number-ID': 'string' })),
    sValidator('query', type({ 'is_cart_enabled?': 'string', 'is_catalog_visible?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Phone-Number-ID/business_compliance_info',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/business_compliance_info',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', BusinessComplianceInfoUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/invite_link',
    sValidator('param', type({ Version: 'string', group_id: 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator('json', type({ messaging_product: "'whatsapp'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/invite_link',
    sValidator('param', type({ Version: 'string', group_id: 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator('json', type({ messaging_product: "'whatsapp'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:group_id/join_requests',
    sValidator('param', type({ Version: 'string', group_id: 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/join_requests',
    sValidator('param', type({ Version: 'string', group_id: 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator(
      'json',
      type({
        messaging_product: "'whatsapp'",
        join_requests: type(type('string').describe('Join request ID'))
          .array()
          .describe('Array of join request IDs to approve'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/join_requests',
    sValidator('param', type({ Version: 'string', group_id: 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator(
      'json',
      type({
        messaging_product: "'whatsapp'",
        join_requests: type(type('string').describe('Join request ID'))
          .array()
          .describe('Array of join request IDs to reject'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id/participants',
    sValidator('param', type({ Version: 'string', group_id: 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator(
      'json',
      type({
        messaging_product: "'whatsapp'",
        participants: type(
          type(
            type({
              user: type('string').describe('WhatsApp user phone number or WhatsApp user ID'),
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 8'))
          .describe('Array of phone numbers or WhatsApp IDs to remove (max 8 participants)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id/participants',
    sValidator('param', type({ Version: 'string', group_id: 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator(
      'json',
      type({
        messaging_product: "'whatsapp'",
        participants: type(
          type(
            type({
              user: type('string').describe('WhatsApp user phone number or WhatsApp user ID'),
            }),
          ).array(),
        )
          .and(type('1 <= unknown[] <= 8'))
          .describe('Array of phone numbers or WhatsApp IDs to remove (max 8 participants)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:group_id',
    sValidator('param', type({ Version: 'string', group_id: 'string' })),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:group_id',
    sValidator('param', type({ Version: 'string', group_id: 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    sValidator(
      'json',
      type({
        messaging_product: "'whatsapp'",
        'subject?': type('string')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The new subject for the group'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The new description for the group'),
        'profile_picture_file?': type('string').describe(
          'Path to an image file for group profile picture',
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'messaging_product?': "'whatsapp'",
        'file?': type('File').describe(
          'Image file for group profile picture (JPEG, max 5MB, square format, min 192x192)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:group_id',
    sValidator('param', type({ Version: 'string', group_id: 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Media-ID',
    sValidator('param', type({ Version: 'string', 'Media-ID': 'string' })),
    sValidator('query', type({ 'phone_number_id?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Media-ID',
    sValidator('param', type({ Version: 'string', 'Media-ID': 'string' })),
    sValidator('query', type({ 'phone_number_id?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
        'content-type':
          "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Media-URL',
    sValidator('param', type({ Version: 'string', 'Media-URL': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Message-History-ID/events',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Message-History-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'status_filter?': WhatsAppMessageDeliveryStatusSchema,
        'fields?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Migration-Intent-ID',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Migration-Intent-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Pre-Verified-Phone-Number-ID',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Pre-Verified-Phone-Number-ID',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Pre-Verified-Phone-Number-ID/partners',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Pre-Verified-Phone-Number-ID/request_code',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', RequestCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Pre-Verified-Phone-Number-ID/verify_code',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', VerifyCodeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Solution-ID/access_token',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ business_id: type('string').and(/^[0-9]+$/) })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/accept_deactivation_request',
    sValidator(
      'param',
      type({ Version: type('string').and(/^v[0-9]+\.[0-9]+$/), 'Solution-ID': 'string' }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/accept',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', WhatsAppBusinessSolutionAcceptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Solution-ID',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/reject_deactivation_request',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator(
      'json',
      type({
        reject_deactivation_request: type('boolean').describe(
          'Set to true to reject the pending deactivation request',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/reject',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', SolutionRejectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Solution-ID/send_deactivation_request',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', WhatsAppBusinessSolutionDeactivationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:User-ID/assigned_whatsapp_business_accounts',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'User-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Account-Number-ID',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Account-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Account-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        business: type('string').and(/^[0-9]+$/),
        'fields?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Account-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator(
      'form',
      type({
        user: type('string')
          .and(/^[0-9]+$/)
          .describe(
            'User ID of the person to add to the WhatsApp Business Account.\nThis must be a valid Facebook user ID.\n',
          ),
        tasks: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(type(WhatsAppBusinessAccountPermissionTaskSchema).array()).and(
              type('1 <= unknown[] <= 16'),
            ),
          )
          .describe(
            'Array of permission tasks to grant to the user. These tasks determine\nwhat actions the user can perform on the WhatsApp Business Account.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Account-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator(
      'form',
      type({
        user: type('string')
          .and(/^[0-9]+$/)
          .describe(
            'User ID of the person to remove from the WhatsApp Business Account.\nThis must be a valid Facebook user ID that is currently assigned to the account.\n',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Phone-Number-ID/conversational_automation',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', ConversationalAutomationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Business-ID/extendedcredits',
    sValidator('param', type({ Version: 'string', 'Business-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/flows',
    sValidator('param', type({ Version: 'string', 'WABA-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/flows',
    sValidator('param', type({ Version: 'string', 'WABA-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator(
      'form',
      type({
        'categories?': 'string',
        'clone_flow_id?': 'string',
        'endpoint_uri?': 'string',
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/migrate_flows',
    sValidator('param', type({ Version: 'string', 'WABA-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator(
      'form',
      type({
        'source_flow_names?': type('string').describe(
          '[Optional] The names of the flows that will be copied from the source WABA. If not specified, all flows in the source WABA will be copied',
        ),
        'source_waba_id?': type('string').describe(
          'The ID of the source WABA from which the flows will be copied',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Flow-ID',
    sValidator('param', type({ Version: 'string', 'Flow-ID': 'string' })),
    sValidator('query', type({ 'fields?': 'string', 'date_format?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID',
    sValidator('param', type({ Version: 'string', 'Flow-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator(
      'form',
      type({ 'categories?': 'string', 'endpoint_uri?': 'string', 'name?': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:Flow-ID',
    sValidator('param', type({ Version: 'string', 'Flow-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:Flow-ID/assets',
    sValidator('param', type({ Version: 'string', 'Flow-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('form', type({})),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/assets',
    sValidator('param', type({ Version: 'string', 'Flow-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('form', type({ 'asset_type?': 'string', 'file?': 'File', 'name?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/publish',
    sValidator('param', type({ Version: 'string', 'Flow-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:Flow-ID/deprecate',
    sValidator('param', type({ Version: 'string', 'Flow-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/in_progress_onbehalf_request',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:OBO-Mobility-Intent-ID',
    sValidator('param', type({ Version: 'string', 'OBO-Mobility-Intent-ID': 'string' })),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/obo_mobility_intent',
    sValidator('param', type({ Version: 'string', 'WABA-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', OBOMobilityIntentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/phone_numbers',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'filtering?': 'string',
        'sort?':
          "'creation_time.asc' | 'creation_time.desc' | 'last_onboarded_time.asc' | 'last_onboarded_time.desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/phone_numbers',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', PhoneNumberCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/schedules',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'filtering?': 'string',
        'sort?':
          "'created_time.asc' | 'created_time.desc' | 'updated_time.asc' | 'updated_time.desc'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/schedules',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', ScheduleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/set_obo_mobility_intent',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', SetOBOMobilityIntentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/set_solution_migration_intent',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', SetSolutionMigrationIntentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/solutions',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/subscribed_apps',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/subscribed_apps',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WABA-ID/subscribed_apps',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:TEMPLATE_ID',
    sValidator('param', type({ Version: 'string', TEMPLATE_ID: 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:TEMPLATE_ID',
    sValidator('param', type({ Version: 'string', TEMPLATE_ID: 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator(
      'json',
      type({
        'category?': 'string',
        'components?': type(
          type({
            'buttons?': type(type({ 'text?': 'string', 'type?': 'string' })).array(),
            'example?': type({ 'body_text?': 'string[][]' }),
            'format?': 'string',
            'text?': 'string',
            'type?': 'string',
          }),
        ).array(),
        'language?': 'string',
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/message_templates',
    sValidator('param', type({ Version: 'string', 'WABA-ID': 'string' })),
    sValidator('query', type({ 'name?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID/message_templates',
    sValidator('param', type({ Version: 'string', 'WABA-ID': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator(
      'json',
      type({
        'category?': 'string',
        'components?': type(
          type({
            'buttons?': type(
              type({
                'flow_action?': 'string',
                'flow_id?': 'string',
                'navigate_screen?': 'string',
                'text?': 'string',
                'type?': 'string',
              }),
            ).array(),
            'text?': 'string',
            'type?': 'string',
          }),
        ).array(),
        'language?': 'string',
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Version/:WABA-ID/message_templates',
    sValidator('param', type({ Version: 'string', 'WABA-ID': 'string' })),
    sValidator('query', type({ 'name?': 'string', 'hsm_id?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID/activities',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
        'since?': 'string',
        'until?': 'string',
        'activity_type?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-ID',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WABA-ID',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Updated name for the WhatsApp Business Account'),
        'timezone_id?': type('string').describe(
          'Updated timezone identifier for the WhatsApp Business Account',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WABA-Bot-ID',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-Bot-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:Version/:WhatsApp-Business-Profile-ID',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Profile-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator('query', type({ 'fields?': 'string' })),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:Version/:WhatsApp-Business-Profile-ID',
    sValidator(
      'param',
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Profile-ID': type('string').and(/^[0-9]+$/),
      }),
    ),
    sValidator(
      'header',
      type({
        'user-agent?': type('string').and(
          /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
        ),
        authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      }),
    ),
    sValidator('json', WhatsAppBusinessProfileUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
