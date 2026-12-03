import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActivityListSchema,
  AddPhoneNumbersResponseSchema,
  AssignedAccountsResponseSchema,
  AssignedUsersResponseSchema,
  BlockUsersDataSchema,
  BotCommandSchema,
  BusinessComplianceInfoSchema,
  BusinessEntityTypeSchema,
  CallPermissionCheckResponsePayloadSchema,
  CallRequestPayloadSchema,
  CallResponsePayloadSchema,
  CallTerminateRequestPayloadSchema,
  CallTerminateResponsePayloadSchema,
  CallingSettingsRequestSchema,
  ClientWhatsAppBusinessAccountsResponseSchema,
  ConnectedClientBusinessesResponseSchema,
  ConversationalAutomationResponseSchema,
  CreateQrCodeRequestSchema,
  CustomerCareUpdateDetailsSchema,
  DayOfWeekSchema,
  DeleteQrCodeResponseSchema,
  DeregisterResponseSchema,
  EncryptedMessageResponseSchema,
  ErrorSchema,
  GetBlockedUsersDataSchema,
  GrievanceOfficerUpdateDetailsSchema,
  GroupInfoSchema,
  InProgressOnBehalfRequestResponseSchema,
  MMLiteOnboardingRequestSchema,
  MarketingMessageResponsePayloadSchema,
  MessageHistoryEventsResponseSchema,
  MessageHistoryResponseSchema,
  MessageResponsePayloadSchema,
  MessageResponseSchema,
  MessageSchema,
  MobilityIntentTypeSchema,
  OBOMobilityIntentNodeSchema,
  OBOMobilityIntentResponseSchema,
  OfficialBusinessAccountStatusSchema,
  OfficialBusinessAccountUpdateResponseSchema,
  PagingInfoSchema,
  PayloadEncryptionSettingsRequestSchema,
  PhoneNumberAvailabilityStatusSchema,
  PhoneNumberCreateResponseSchema,
  PhoneNumberInfoSchema,
  PhoneNumberSettingsResponseSchema,
  PhoneNumberVerificationStatusSchema,
  PreVerifiedPhoneNumberShareResponseSchema,
  PreVerifiedPhoneNumberValidationSchema,
  PreVerifiedPhoneNumbersResponseSchema,
  QrCodeListSchema,
  QrCodeResponseSchema,
  RecurrencePatternSchema,
  RequestCodeResponseSchema,
  ScheduleCreateResponseSchema,
  SetOBOMobilityIntentResponseSchema,
  SetSolutionMigrationIntentResponseSchema,
  SolutionMigrationIntentSchema,
  SolutionRejectResponseSchema,
  SolutionsListSchema,
  StorageConfigurationSettingsRequestSchema,
  SubscribedAppsResponseSchema,
  SubscriptionResponseSchema,
  SuccessResponseSchema,
  TemplateObjectSchema,
  UnblockUsersDataSchema,
  UpdateQrCodeRequestSchema,
  UserIdentityChangeSettingsRequestSchema,
  VerifyCodeResponseSchema,
  WAAPIBusinessGlobalSearchStateStatusSchema,
  WebhookConfigurationSchema,
  WhatsAppAccountNumberSchema,
  WhatsAppBusinessAccountBackupSchema,
  WhatsAppBusinessAccountConfigurablePermissionTaskSchema,
  WhatsAppBusinessAccountMigrationIntentSchema,
  WhatsAppBusinessAccountPhoneNumbersConnectionSchema,
  WhatsAppBusinessAccountSchedulesConnectionSchema,
  WhatsAppBusinessAccountSchema,
  WhatsAppBusinessAccountToNumberStatusSchema,
  WhatsAppBusinessAccountsConnectionSchema,
  WhatsAppBusinessApiDataSchema,
  WhatsAppBusinessBotSchema,
  WhatsAppBusinessEncryptionInfoSchema,
  WhatsAppBusinessEncryptionUploadResponseSchema,
  WhatsAppBusinessPhoneNumberRegistrationResponseSchema,
  WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema,
  WhatsAppBusinessProfileNodeSchema,
  WhatsAppBusinessProfileResponseSchema,
  WhatsAppBusinessProfileUpdateResponseSchema,
  WhatsAppBusinessSolutionAcceptResponseSchema,
  WhatsAppBusinessSolutionAccessTokenSchema,
  WhatsAppBusinessSolutionApplicationRoleSchema,
  WhatsAppBusinessSolutionCreateResponseSchema,
  WhatsAppBusinessSolutionDeactivationResponseSchema,
  WhatsAppBusinessSolutionSchema,
  WhatsAppBusinessSolutionsResponseSchema,
  WhatsAppBusinessTypeSchema,
  WhatsAppBusinessVerticalSchema,
  WhatsAppDataLocalizationRegionSchema,
  WhatsAppMessageDeliveryStatusSchema,
  WhatsAppScheduleTypeSchema,
} from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getVersionApplicationIDConnectedClientBusinesses: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Application-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(ConnectedClientBusinessesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionApplicationIDWhatsappBusinessSolution: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Application-ID': type('string').and(/^[0-9]+$/),
        owner_permissions: type(
          type(WhatsAppBusinessAccountConfigurablePermissionTaskSchema).array(),
        )
          .and(type('unknown[] <= 1'))
          .describe(
            'Configurable permissions granted to the solution owner app. Currently supports\nonly MESSAGING permission. Use empty array if owner should not have configurable permissions.\n',
          ),
        partner_app_id: type('string')
          .and(/^[0-9]+$/)
          .describe(
            'Facebook Application ID of the partner app that will participate in this solution.\nMust be a valid application ID accessible to the requesting entity.\n',
          ),
        partner_permissions: type(
          type(WhatsAppBusinessAccountConfigurablePermissionTaskSchema).array(),
        )
          .and(type('unknown[] <= 1'))
          .describe(
            'Configurable permissions granted to the partner app. Currently supports\nonly MESSAGING permission. Use empty array if partner should not have configurable permissions.\n',
          ),
        solution_name: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
          .describe(
            'Human-readable name for the Multi-Partner Solution. Used for identification\nand management purposes in partner dashboards and solution management interfaces.\n',
          ),
      }),
    )
    .output(WhatsAppBusinessSolutionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionApplicationIDWhatsappBusinessSolutions: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Application-ID': type('string').and(/^[0-9]+$/),
        'role?': WhatsAppBusinessSolutionApplicationRoleSchema,
        'fields?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(WhatsAppBusinessSolutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionBusinessIDAddPhoneNumbers: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': type('string').and(/^[0-9]+$/),
        phone_number: type('string').describe(
          'Phone number to add to the business account. Accepts E.164 format or formatted numbers\nwith spaces, hyphens, and parentheses (e.g., +1234567890, +1 (631) 555-1000, +1-631-555-1000).\nThe phone number will be normalized and validated by the endpoint.\n',
        ),
      }),
    )
    .output(AddPhoneNumbersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessID: t.procedure
    .input(type({ Version: 'string', 'Business-ID': 'string', 'fields?': 'string' }))
    .output(type({ 'id?': 'string', 'name?': 'string', 'timezone_id?': 'number' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDPreverifiedNumbers: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
        'verification_status?': PhoneNumberVerificationStatusSchema,
        'availability_status?': PhoneNumberAvailabilityStatusSchema,
        'country_code?': type('string').and(/^[A-Z]{2}$/),
      }),
    )
    .output(PreVerifiedPhoneNumbersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDClientWhatsappBusinessAccounts: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
        'business_type?': type("'STANDARD' | 'PREMIUM' | 'ENTERPRISE'").array(),
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
        'find?': 'string',
      }),
    )
    .output(ClientWhatsAppBusinessAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionBusinessIDOnboardPartnersToMmLite: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': type('string').and(/^[0-9]+$/),
        'solution_id?': type('string').and(/^[0-9]+$/),
      }),
    )
    .output(MMLiteOnboardingRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDOwnedWhatsappBusinessAccounts: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': type('string').and(/^[0-9]+$/),
        'business_type?': type(WhatsAppBusinessTypeSchema).array(),
        'after?': 'string',
        'first?': 'number.integer >= 1 & number.integer <= 100',
        'before?': 'string',
        'last?': 'number.integer >= 1 & number.integer <= 100',
        'find?': type('string').and(/^[0-9]+$/),
      }),
    )
    .output(WhatsAppBusinessAccountsConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionBusinessIDSharePreverifiedNumbers: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': type('string').and(/^[0-9]+$/),
        preverified_id: type('string')
          .and(/^[0-9]+$/)
          .describe(
            'Unique identifier of the pre-verified phone number to be shared.\nMust be a valid phone number ID that the requesting business owns or has sharing rights to.\n',
          ),
        partner_business_id: type('string')
          .and(/^[0-9]+$/)
          .describe(
            'Business ID of the partner business that will receive access to the pre-verified phone number.\nMust be a valid business entity accessible to the requesting app.\n',
          ),
      }),
    )
    .output(PreVerifiedPhoneNumberShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDBlockUsers: t.procedure
    .input(type({ Version: 'string', 'Phone-Number-ID': 'string' }))
    .output(GetBlockedUsersDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDBlockUsers: t.procedure
    .input(
      type({
        Version: 'string',
        'Phone-Number-ID': 'string',
        'block_users?': type(type({ 'user?': 'string' })).array(),
        'messaging_product?': 'string',
      }),
    )
    .output(BlockUsersDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionPhoneNumberIDBlockUsers: t.procedure
    .input(
      type({
        Version: 'string',
        'Phone-Number-ID': 'string',
        'block_users?': type(type({ 'user?': 'string' })).array(),
        'messaging_product?': 'string',
      }),
    )
    .output(UnblockUsersDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDCallPermissions: t.procedure
    .input(type({ Version: 'string', 'Phone-Number-ID': 'string', user_wa_id: 'string' }))
    .output(CallPermissionCheckResponsePayloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDCalls: t.procedure
    .input(
      type({
        Version: 'string',
        'Phone-Number-ID': 'string',
        body: type(CallRequestPayloadSchema).or(CallTerminateRequestPayloadSchema),
      }),
    )
    .output(type(CallResponsePayloadSchema).or(CallTerminateResponsePayloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDGroups: t.procedure
    .input(
      type({
        Version: 'string',
        'Phone-Number-ID': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 1024',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(
      type({
        'data?': type({
          'groups?': type(
            type({
              'id?': type('string').describe('Group ID'),
              'subject?': type('string').describe('Group subject'),
              'created_at?': type('string').describe('Group creation timestamp'),
            }),
          ).array(),
        }),
        'paging?': PagingInfoSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDGroups: t.procedure
    .input(
      type({
        Version: 'string',
        'Phone-Number-ID': 'string',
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
    )
    .output(
      type({
        'messaging_product?': 'string',
        'request_id?': type('string').describe('Group creation request ID'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMarketingMessages: t.procedure
    .input(
      type({
        Version: 'string',
        'Phone-Number-ID': 'string',
        messaging_product: type("'whatsapp'").describe(
          'Messaging service used. Must be "whatsapp"',
        ),
        recipient_type: type("'individual'").describe('Type of recipient. Must be "individual"'),
        to: type('string').describe('WhatsApp ID or phone number of the message recipient'),
        type: type("'template'").describe(
          'Type of message. Must be "template" for marketing messages',
        ),
        template: TemplateObjectSchema,
        'product_policy?': type("'CLOUD_API_FALLBACK' | 'STRICT'").describe(
          'Optional product policy setting',
        ),
        'message_activity_sharing?': type('boolean').describe(
          'Optional flag to control message activity sharing',
        ),
      }),
    )
    .output(MarketingMessageResponsePayloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMedia: t.procedure
    .input(
      type({
        Version: 'string',
        'Phone-Number-ID': 'string',
        'file?': 'string',
        'messaging_product?': 'string',
      }),
    )
    .output(type({ 'id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMessages: t.procedure
    .input(type({ Version: 'string', 'Phone-Number-ID': 'string', body: MessageSchema }))
    .output(MessageResponsePayloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDMessageQrdls: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
        'code?': type('string')
          .and(/^[A-Z2-7]{14}$/)
          .narrow((data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters')),
        'limit?': 'number.integer >= 1 & number.integer <= 25',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(QrCodeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMessageQrdls: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        body: type(CreateQrCodeRequestSchema).or(UpdateQrCodeRequestSchema),
      }),
    )
    .output(QrCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDMessageQrdlsQRCodeID: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'QR-Code-ID': type('string')
          .and(/^[A-Z2-7]{14}$/)
          .narrow((data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters')),
        'fields?': 'string',
      }),
    )
    .output(QrCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionPhoneNumberIDMessageQrdlsQRCodeID: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'QR-Code-ID': type('string')
          .and(/^[A-Z2-7]{14}$/)
          .narrow((data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters')),
      }),
    )
    .output(DeleteQrCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMessagesEncrypted: t.procedure
    .input(
      type({
        Version: 'string',
        'Phone-Number-ID': 'string',
        messaging_product: type("'whatsapp'").describe(
          'Messaging service used for the request. Use whatsapp.',
        ),
        encrypted_contents: type('string').describe(
          'JWE payload with encrypted messages structure. This should be a valid JWE token containing the encrypted message payload.',
        ),
      }),
    )
    .output(EncryptedMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDOfficialBusinessAccount: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
      }),
    )
    .output(OfficialBusinessAccountStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDOfficialBusinessAccount: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        business_website_url: type('string.url').describe('Official business website URL'),
        primary_country_of_operation: type('string').describe(
          'Primary country where the business operates',
        ),
        'primary_language?': type('string').describe('Primary language used by the business'),
        'parent_business_or_brand?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Parent business or brand name'),
        'supporting_links?': type('string.url[]')
          .and(type('5 <= unknown[] <= 10'))
          .describe(
            'Supporting links that demonstrate business notability (minimum 5, maximum 10)',
          ),
        'additional_supporting_information?': type('string')
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Additional information to support the Official Business Account application'),
      }),
    )
    .output(OfficialBusinessAccountUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberID: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
      }),
    )
    .output(PhoneNumberInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberID: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'connection_status?': WhatsAppBusinessAccountToNumberStatusSchema,
        'webhook_url?': type('string.url').describe(
          'Webhook URL for receiving message notifications',
        ),
        'whatsapp_business_api_data?': WhatsAppBusinessApiDataSchema,
        'pin?': type('string').describe('Two-step verification PIN (can be empty string)'),
        'search_visibility?': WAAPIBusinessGlobalSearchStateStatusSchema,
        'webhook_configuration?': WebhookConfigurationSchema,
        'new_display_name?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
          .describe('New display name for name verification request'),
        'username?': type('string').describe('Username for the WhatsApp Business Account'),
      }),
    )
    .output(type(MessageResponseSchema).or(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDDeregister: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    )
    .output(DeregisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDMessageHistory: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'message_id?': 'string',
        'fields?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(MessageHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDRegister: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        messaging_product: type("'whatsapp'").describe(
          "Must be 'whatsapp' to indicate WhatsApp Business messaging product",
        ),
        pin: type('string')
          .and(/^[0-9]{6}$/)
          .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
          .describe('6-digit PIN for two-step verification setup'),
        'backup?': WhatsAppBusinessAccountBackupSchema,
        'data_localization_region?': WhatsAppDataLocalizationRegionSchema,
        'meta_store_retention_minutes?': type(
          'number.integer >= 60 & number.integer <= 60',
        ).describe('Message retention period in minutes (deprecated in v21+)'),
      }),
    )
    .output(WhatsAppBusinessPhoneNumberRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDRequestCode: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        code_method: type("'SMS' | 'VOICE'").describe('Method for receiving the verification code'),
        language: type('string')
          .and(/^[a-z]{2}_[A-Z]{2}$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))
          .describe('Language locale for the verification message'),
      }),
    )
    .output(RequestCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDSettings: t.procedure
    .input(
      type({
        Version: 'string',
        'Phone-Number-ID': 'string',
        'include_sip_credentials?': 'boolean',
      }),
    )
    .output(PhoneNumberSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDSettings: t.procedure
    .input(
      type({
        Version: 'string',
        'Phone-Number-ID': 'string',
        body: type(
          type(type(CallingSettingsRequestSchema).or(UserIdentityChangeSettingsRequestSchema)).or(
            PayloadEncryptionSettingsRequestSchema,
          ),
        ).or(StorageConfigurationSettingsRequestSchema),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDVerifyCode: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        code: type('string')
          .and(/^[0-9]{6}$/)
          .describe('6-digit verification code received via SMS or voice'),
      }),
    )
    .output(VerifyCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDWhatsappBusinessEncryption: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
      }),
    )
    .output(type({ 'data?': type(WhatsAppBusinessEncryptionInfoSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDWhatsappBusinessEncryption: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    )
    .output(WhatsAppBusinessEncryptionUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDWhatsappBusinessProfile: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
      }),
    )
    .output(WhatsAppBusinessProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDWhatsappBusinessProfile: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        messaging_product: type("'whatsapp'").describe(
          'The messaging service used for the request',
        ),
        'about?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 139 || ctx.mustBe('at most 139 characters'))
          .describe("The text to display in business profile's About section"),
        'address?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The address of the business'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Description of the business'),
        'email?': type('string.email')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The contact email address of the business'),
        'profile_picture_handle?': type('string').describe(
          'The handle of the profile picture generated from Resumable Upload API',
        ),
        'websites?': type(
          type(
            type('string.url').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 2'))
          .describe('URLs associated with the business'),
        'vertical?': WhatsAppBusinessVerticalSchema,
      }),
    )
    .output(WhatsAppBusinessProfileUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDWhatsappCommerceSettings: t.procedure
    .input(type({ Version: 'string', 'Phone-Number-ID': 'string' }))
    .output(
      type({
        'data?': type(
          type({
            'id?': 'string',
            'is_cart_enabled?': 'boolean',
            'is_catalog_visible?': 'boolean',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDWhatsappCommerceSettings: t.procedure
    .input(
      type({
        Version: 'string',
        'Phone-Number-ID': 'string',
        'is_cart_enabled?': 'string',
        'is_catalog_visible?': 'string',
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDBusinessComplianceInfo: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
      }),
    )
    .output(type({ 'data?': type(BusinessComplianceInfoSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDBusinessComplianceInfo: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        messaging_product: type("'whatsapp'").describe(
          "Messaging product identifier, must be 'whatsapp'",
        ),
        entity_name: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Legal name of the business entity'),
        entity_type: BusinessEntityTypeSchema,
        'entity_type_custom?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'Custom entity type description when entity_type is "OTHER". Required for OTHER entity type.',
          ),
        'is_registered?': type('boolean').describe(
          'Whether the business entity is officially registered with regulatory authorities. Can only be used with "OTHER" or "PARTNERSHIP" entity types.',
        ),
        grievance_officer_details: GrievanceOfficerUpdateDetailsSchema,
        customer_care_details: CustomerCareUpdateDetailsSchema,
      }),
    )
    .output(
      type({
        success: type('boolean').describe(
          'Indicates whether the compliance information was successfully updated',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupIdInviteLink: t.procedure
    .input(type({ Version: 'string', group_id: 'string', messaging_product: "'whatsapp'" }))
    .output(
      type({
        'messaging_product?': 'string',
        'invite_link?': type('string').describe('Group invite link'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupIdInviteLink: t.procedure
    .input(type({ Version: 'string', group_id: 'string', messaging_product: "'whatsapp'" }))
    .output(type({ 'messaging_product?': 'string', 'success?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionGroupIdJoinRequests: t.procedure
    .input(type({ Version: 'string', group_id: 'string' }))
    .output(
      type({
        'data?': type(
          type({
            'join_request_id?': type('string').describe('Join request ID'),
            'wa_id?': type('string').describe('WhatsApp user ID'),
            'creation_timestamp?': type('number.integer').describe(
              'Unix timestamp indicating when the join request was created',
            ),
          }),
        ).array(),
        'paging?': PagingInfoSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupIdJoinRequests: t.procedure
    .input(
      type({
        Version: 'string',
        group_id: 'string',
        messaging_product: "'whatsapp'",
        join_requests: type(type('string').describe('Join request ID'))
          .array()
          .describe('Array of join request IDs to approve'),
      }),
    )
    .output(
      type({
        'messaging_product?': 'string',
        'approved_join_requests?': type(
          type('string').describe('ID of approved join request'),
        ).array(),
        'failed_join_requests?': type(
          type({ 'join_request_id?': 'string', 'errors?': type(ErrorSchema).array() }),
        ).array(),
        'errors?': type(ErrorSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupIdJoinRequests: t.procedure
    .input(
      type({
        Version: 'string',
        group_id: 'string',
        messaging_product: "'whatsapp'",
        join_requests: type(type('string').describe('Join request ID'))
          .array()
          .describe('Array of join request IDs to reject'),
      }),
    )
    .output(
      type({
        'messaging_product?': 'string',
        'rejected_join_requests?': type(
          type('string').describe('ID of rejected join request'),
        ).array(),
        'failed_join_requests?': type(
          type({ 'join_request_id?': 'string', 'errors?': type(ErrorSchema).array() }),
        ).array(),
        'errors?': type(ErrorSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupIdParticipants: t.procedure
    .input(
      type({
        Version: 'string',
        group_id: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupIdParticipants: t.procedure
    .input(
      type({
        Version: 'string',
        group_id: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionGroupId: t.procedure
    .input(type({ Version: 'string', group_id: 'string', 'fields?': 'string' }))
    .output(GroupInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupId: t.procedure
    .input(
      type({
        Version: 'string',
        group_id: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupId: t.procedure
    .input(type({ Version: 'string', group_id: 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMediaID: t.procedure
    .input(type({ Version: 'string', 'Media-ID': 'string', 'phone_number_id?': 'string' }))
    .output(
      type({
        'file_size?': 'string',
        'id?': 'string',
        'messaging_product?': 'string',
        'mime_type?': 'string',
        'sha256?': 'string',
        'url?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionMediaID: t.procedure
    .input(type({ Version: 'string', 'Media-ID': 'string', 'phone_number_id?': 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMediaURL: t.procedure
    .input(type({ Version: 'string', 'Media-URL': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMessageHistoryIDEvents: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Message-History-ID': type('string').and(/^[0-9]+$/),
        'status_filter?': WhatsAppMessageDeliveryStatusSchema,
        'fields?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(MessageHistoryEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMigrationIntentID: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Migration-Intent-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
      }),
    )
    .output(WhatsAppBusinessAccountMigrationIntentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPreVerifiedPhoneNumberID: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
      }),
    )
    .output(PreVerifiedPhoneNumberValidationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionPreVerifiedPhoneNumberID: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
      }),
    )
    .output(
      type({
        'success?': type('boolean').describe('Indicates whether the deletion was successful'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPreVerifiedPhoneNumberIDPartners: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPreVerifiedPhoneNumberIDRequestCode: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
        code_method: type("'SMS' | 'VOICE'").describe('Method for receiving the verification code'),
        language: type('string')
          .and(/^[a-z]{2}_[A-Z]{2}$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))
          .describe('Language locale for the verification message'),
      }),
    )
    .output(RequestCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPreVerifiedPhoneNumberIDVerifyCode: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
        code: type('string')
          .and(/^[0-9]{6}$/)
          .describe('6-digit verification code received via SMS or voice'),
      }),
    )
    .output(VerifyCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionSolutionIDAccessToken: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': type('string').and(/^[0-9]+$/),
        business_id: type('string').and(/^[0-9]+$/),
      }),
    )
    .output(WhatsAppBusinessSolutionAccessTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDAcceptDeactivationRequest: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': 'string',
        'fields?': 'string',
        body: type({}),
      }),
    )
    .output(WhatsAppBusinessSolutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDAccept: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': type('string').and(/^[0-9]+$/),
        partner_app_id: type('string')
          .and(/^[0-9]+$/)
          .describe(
            'ID of the partner application accepting the solution invitation.\nThis must match the app ID that received the original invitation.\n',
          ),
        'log_session_id?': type('string').describe(
          'Optional session identifier for logging and debugging purposes.\nUsed to track the acceptance flow across multiple API calls.\n',
        ),
      }),
    )
    .output(WhatsAppBusinessSolutionAcceptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionSolutionID: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
      }),
    )
    .output(WhatsAppBusinessSolutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDRejectDeactivationRequest: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
        reject_deactivation_request: type('boolean').describe(
          'Set to true to reject the pending deactivation request',
        ),
      }),
    )
    .output(WhatsAppBusinessSolutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDReject: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': type('string').and(/^[0-9]+$/),
        request_type: type("'PARTNERSHIP_REQUEST' | 'DEACTIVATION_REQUEST'").describe(
          'Type of request being rejected',
        ),
        'rejection_reason?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Optional reason for rejecting the request'),
        'partner_app_id?': type('string')
          .and(/^[0-9]+$/)
          .describe(
            'The app ID of the requesting partner. Required when request_type is PARTNERSHIP_REQUEST, not used for DEACTIVATION_REQUEST',
          ),
      }),
    )
    .output(SolutionRejectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDSendDeactivationRequest: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': type('string').and(/^[0-9]+$/),
        'reason?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Optional reason for the deactivation request'),
      }),
    )
    .output(WhatsAppBusinessSolutionDeactivationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionUserIDAssignedWhatsappBusinessAccounts: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'User-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(AssignedAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWhatsAppAccountNumberID: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Account-Number-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
      }),
    )
    .output(WhatsAppAccountNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWhatsAppBusinessAccountIDAssignedUsers: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Account-ID': type('string').and(/^[0-9]+$/),
        business: type('string').and(/^[0-9]+$/),
        'fields?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(AssignedUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWhatsAppBusinessAccountIDAssignedUsers: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Account-ID': type('string').and(/^[0-9]+$/),
      }),
    )
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionWhatsAppBusinessAccountIDAssignedUsers: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Account-ID': type('string').and(/^[0-9]+$/),
      }),
    )
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDConversationalAutomation: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': type('string').and(/^[0-9]+$/),
        'enable_welcome_message?': type('boolean').describe(
          'Whether to enable welcome messages for new conversations',
        ),
        'prompts?': type(
          type(
            type('string')
              .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
              .describe('Individual conversation prompt text'),
          ).array(),
        )
          .and(type('unknown[] <= 3'))
          .describe(
            'List of conversation prompts (ice breakers) to help guide customer interactions',
          ),
        'commands?': type(type(BotCommandSchema).array())
          .and(type('unknown[] <= 30'))
          .describe('List of bot commands for automated responses'),
      }),
    )
    .output(ConversationalAutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDExtendedcredits: t.procedure
    .input(type({ Version: 'string', 'Business-ID': 'string' }))
    .output(
      type({ 'data?': type(type({ 'id?': 'string', 'legal_entity_name?': 'string' })).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDFlows: t.procedure
    .input(type({ Version: 'string', 'WABA-ID': 'string' }))
    .output(
      type({
        'data?': type(
          type({
            'categories?': 'string[]',
            'id?': 'string',
            'name?': 'string',
            'status?': 'string',
            'validation_errors?': 'unknown[]',
          }),
        ).array(),
        'paging?': type({ 'cursors?': type({ 'after?': 'string', 'before?': 'string' }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDFlows: t.procedure
    .input(type({ Version: 'string', 'WABA-ID': 'string' }))
    .output(type({ 'id?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDMigrateFlows: t.procedure
    .input(type({ Version: 'string', 'WABA-ID': 'string' }))
    .output(
      type({
        'failed_flows?': type(
          type({ 'error_code?': 'string', 'error_message?': 'string', 'source_name?': 'string' }),
        ).array(),
        'migrated_flows?': type(
          type({ 'migrated_id?': 'string', 'source_id?': 'string', 'source_name?': 'string' }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionFlowID: t.procedure
    .input(
      type({
        Version: 'string',
        'Flow-ID': 'string',
        'fields?': 'string',
        'date_format?': 'string',
      }),
    )
    .output(
      type({
        'application?': type({ 'id?': 'string', 'link?': 'string', 'name?': 'string' }),
        'categories?': 'string[]',
        'data_api_version?': 'string',
        'data_channel_uri?': 'string',
        'health_status?': type({
          'can_send_message?': 'string',
          'entities?': type(
            type({
              'can_send_message?': 'string',
              'entity_type?': 'string',
              'errors?': type(
                type({
                  'error_code?': 'number',
                  'error_description?': 'string',
                  'possible_solution?': 'string',
                }),
              ).array(),
              'id?': 'string',
            }),
          ).array(),
        }),
        'id?': 'string',
        'json_version?': 'string',
        'metric?': type({
          'data_points?': type(
            type({
              'data?': type(type({ 'key?': 'string', 'value?': 'number' })).array(),
              'timestamp?': 'string',
            }),
          ).array(),
          'granularity?': 'string',
          'name?': 'string',
        }),
        'name?': 'string',
        'preview?': type({ 'expires_at?': 'string', 'preview_url?': 'string' }),
        'status?': 'string',
        'validation_errors?': 'unknown[]',
        'whatsapp_business_account?': type({
          'business_type?': 'string',
          'id?': 'string',
          'message_template_namespace?': 'string',
          'name?': 'string',
          'timezone_id?': 'string',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionFlowID: t.procedure
    .input(type({ Version: 'string', 'Flow-ID': 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionFlowID: t.procedure
    .input(type({ Version: 'string', 'Flow-ID': 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionFlowIDAssets: t.procedure
    .input(type({ Version: 'string', 'Flow-ID': 'string' }))
    .output(
      type({
        'data?': type(
          type({ 'asset_type?': 'string', 'download_url?': 'string', 'name?': 'string' }),
        ).array(),
        'paging?': type({ 'cursors?': type({ 'after?': 'string', 'before?': 'string' }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionFlowIDAssets: t.procedure
    .input(type({ Version: 'string', 'Flow-ID': 'string' }))
    .output(
      type({
        'success?': 'boolean',
        'validation_errors?': type(
          type({
            'column_end?': 'number',
            'column_start?': 'number',
            'error?': 'string',
            'error_type?': 'string',
            'line_end?': 'number',
            'line_start?': 'number',
            'message?': 'string',
          }),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionFlowIDPublish: t.procedure
    .input(type({ Version: 'string', 'Flow-ID': 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionFlowIDDeprecate: t.procedure
    .input(type({ Version: 'string', 'Flow-ID': 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDInProgressOnbehalfRequest: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(InProgressOnBehalfRequestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionOBOMobilityIntentID: t.procedure
    .input(type({ Version: 'string', 'OBO-Mobility-Intent-ID': 'string', 'fields?': 'string' }))
    .output(OBOMobilityIntentNodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDOboMobilityIntent: t.procedure
    .input(
      type({
        Version: 'string',
        'WABA-ID': 'string',
        solution_id: type('string').describe(
          'Unique identifier for the WhatsApp Business Solution',
        ),
        intent_type: MobilityIntentTypeSchema,
        'target_solution_id?': type('string').describe(
          'Target solution ID for mobility operations (required for transfers)',
        ),
        'mobility_reason?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Reason for the mobility intent'),
        'scheduled_execution_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Scheduled time for mobility execution (ISO 8601 format)'),
        'metadata?': type('unknown').describe('Additional metadata for the mobility operation'),
      }),
    )
    .output(OBOMobilityIntentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDPhoneNumbers: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
        'filtering?': 'string',
        'sort?':
          "'creation_time.asc' | 'creation_time.desc' | 'last_onboarded_time.asc' | 'last_onboarded_time.desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(WhatsAppBusinessAccountPhoneNumbersConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDPhoneNumbers: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
        phone_number: type('string')
          .and(/^[1-9][0-9]{6,14}$/)
          .describe('Phone number in E.164 format without the + prefix'),
        verified_name: type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
          .describe('Business name to be verified for this phone number'),
        'cc?': type('string')
          .and(/^[0-9]{1,3}$/)
          .describe('Country code for the phone number'),
        'migrate_phone_number?': type('boolean').describe(
          'Whether this is a phone number migration from on-premises',
        ),
        'preverified_id?': type('string').describe(
          'Pre-verified phone number ID for BSP scenarios',
        ),
      }),
    )
    .output(PhoneNumberCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDSchedules: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
        'filtering?': 'string',
        'sort?':
          "'created_time.asc' | 'created_time.desc' | 'updated_time.asc' | 'updated_time.desc'",
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(WhatsAppBusinessAccountSchedulesConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSchedules: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Human-readable name for the schedule'),
        schedule_type: WhatsAppScheduleTypeSchema,
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Optional description of the schedule purpose'),
        start_time: type(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ).describe('Schedule start time in HH:MM format'),
        end_time: type(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ).describe('Schedule end time in HH:MM format'),
        'timezone?': type('string').describe('Timezone identifier for the schedule'),
        'days_of_week?': type(DayOfWeekSchema)
          .array()
          .describe('Days of the week when the schedule is active'),
        'is_active?': type('boolean').describe(
          'Whether the schedule should be active upon creation',
        ),
        'recurrence_pattern?': RecurrencePatternSchema,
      }),
    )
    .output(ScheduleCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSetOboMobilityIntent: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
        waba_id: type('string')
          .and(/^[0-9]+$/)
          .describe('WhatsApp Business Account ID for which to set OBO mobility intent'),
        'solution_id?': type('string')
          .and(/^[0-9]+$/)
          .describe('Unique identifier for the Multi-Partner Solution'),
        'app_id?': type('string')
          .and(/^[0-9]+$/)
          .describe('Application ID requesting OBO mobility intent'),
        'actor_id?': type('string')
          .and(/^[0-9]+$/)
          .describe('Actor ID performing the OBO mobility intent operation'),
        'client_mutation_id?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Client-provided mutation identifier for request tracking'),
      }),
    )
    .output(SetOBOMobilityIntentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSetSolutionMigrationIntent: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
        solution_id: type('string')
          .and(/^[0-9]+$/)
          .describe('Unique identifier for the Multi-Partner Solution'),
        migration_intent: SolutionMigrationIntentSchema,
        'target_solution_id?': type('string')
          .and(/^[0-9]+$/)
          .describe('Target solution ID for migration (required for certain migration intents)'),
        'migration_reason?': type('string')
          .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
          .describe('Reason for the migration intent'),
        'scheduled_migration_time?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Scheduled time for migration execution (ISO 8601 format)'),
      }),
    )
    .output(SetSolutionMigrationIntentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDSolutions: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
      }),
    )
    .output(SolutionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDSubscribedApps: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
      }),
    )
    .output(SubscribedAppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSubscribedApps: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
        'override_callback_uri?': type('string').describe(
          'Custom webhook callback URL to override app default',
        ),
        'verify_token?': type('string').describe('Verification token for webhook security'),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionWABAIDSubscribedApps: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionTEMPLATEID: t.procedure
    .input(type({ Version: 'string', TEMPLATE_ID: 'string' }))
    .output(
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
        'id?': 'string',
        'language?': 'string',
        'name?': 'string',
        'status?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionTEMPLATEID: t.procedure
    .input(
      type({
        Version: 'string',
        TEMPLATE_ID: 'string',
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
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDMessageTemplates: t.procedure
    .input(type({ Version: 'string', 'WABA-ID': 'string', 'name?': 'string' }))
    .output(
      type({
        'data?': type(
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
            'id?': 'string',
            'language?': 'string',
            'name?': 'string',
            'status?': 'string',
          }),
        ).array(),
        'paging?': type({ 'cursors?': type({ 'after?': 'string', 'before?': 'string' }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDMessageTemplates: t.procedure
    .input(
      type({
        Version: 'string',
        'WABA-ID': 'string',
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
    )
    .output(type({ 'category?': 'string', 'id?': 'string', 'status?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionWABAIDMessageTemplates: t.procedure
    .input(type({ Version: 'string', 'WABA-ID': 'string', 'name?': 'string', 'hsm_id?': 'string' }))
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDActivities: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'after?': 'string',
        'before?': 'string',
        'since?': 'string',
        'until?': 'string',
        'activity_type?': 'string',
      }),
    )
    .output(ActivityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAID: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
      }),
    )
    .output(WhatsAppBusinessAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAID: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': type('string').and(/^[0-9]+$/),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe('Updated name for the WhatsApp Business Account'),
        'timezone_id?': type('string').describe(
          'Updated timezone identifier for the WhatsApp Business Account',
        ),
      }),
    )
    .output(type({ 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABABotID: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WABA-Bot-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
      }),
    )
    .output(WhatsAppBusinessBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWhatsAppBusinessProfileID: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Profile-ID': type('string').and(/^[0-9]+$/),
        'fields?': 'string',
      }),
    )
    .output(WhatsAppBusinessProfileNodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWhatsAppBusinessProfileID: t.procedure
    .input(
      type({
        Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Profile-ID': type('string').and(/^[0-9]+$/),
        messaging_product: type("'whatsapp'").describe(
          'The messaging service used for the request',
        ),
        'about?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 139 || ctx.mustBe('at most 139 characters'))
          .describe("The text to display in business profile's About section"),
        'address?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The address of the business'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Description of the business'),
        'email?': type('string.email')
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('The contact email address of the business'),
        'profile_picture_handle?': type('string').describe(
          'The handle of the profile picture generated from Resumable Upload API',
        ),
        'websites?': type(
          type(
            type('string.url').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          ).array(),
        )
          .and(type('unknown[] <= 2'))
          .describe('URLs associated with the business'),
        'vertical?': WhatsAppBusinessVerticalSchema,
      }),
    )
    .output(WhatsAppBusinessProfileUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
