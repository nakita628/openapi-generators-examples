import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BusinessVerificationStatusSchema = type(
  "'VERIFIED' | 'UNVERIFIED' | 'PENDING' | 'REJECTED'",
).describe('Verification status of the connected client business')

export type BusinessVerificationStatus = typeof BusinessVerificationStatusSchema.infer

export const BusinessStatusSchema = type(
  "'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'PENDING_APPROVAL'",
).describe('Current status of the connected client business')

export type BusinessStatus = typeof BusinessStatusSchema.infer

export const ConnectedClientBusinessSchema = type({
  id: type('string').describe('Unique identifier for the connected client business'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Name of the connected client business'),
  'verification_status?': BusinessVerificationStatusSchema,
  'business_status?': BusinessStatusSchema,
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the business connection was created'),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the business connection was last updated'),
}).describe('Connected client business information and configuration')

export type ConnectedClientBusiness = typeof ConnectedClientBusinessSchema.infer

export const CursorPagingSchema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor pointing to the start of the page of data'),
    'after?': type('string').describe('Cursor pointing to the end of the page of data'),
  }),
  'previous?': type('string').describe('URL for the previous page of results'),
  'next?': type('string').describe('URL for the next page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging = typeof CursorPagingSchema.infer

export const ConnectedClientBusinessesResponseSchema = type({
  'data?': type(ConnectedClientBusinessSchema)
    .array()
    .describe('Array of connected client businesses'),
  'paging?': CursorPagingSchema,
}).describe('Response containing list of connected client businesses')

export type ConnectedClientBusinessesResponse = typeof ConnectedClientBusinessesResponseSchema.infer

export const GraphAPIErrorSchema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError = typeof GraphAPIErrorSchema.infer

export const WhatsAppBusinessAccountConfigurablePermissionTaskSchema = type("'MESSAGING'").describe(
  'Configurable permission tasks for WhatsApp Business Account access in Multi-Partner Solutions.\nCurrently only MESSAGING permission is configurable through this API.\n',
)

export type WhatsAppBusinessAccountConfigurablePermissionTask =
  typeof WhatsAppBusinessAccountConfigurablePermissionTaskSchema.infer

export const WhatsAppBusinessSolutionCreateRequestSchema = type({
  owner_permissions: type(type(WhatsAppBusinessAccountConfigurablePermissionTaskSchema).array())
    .and(type('unknown[] <= 1'))
    .describe(
      'Configurable permissions granted to the solution owner app. Currently supports\nonly MESSAGING permission. Use empty array if owner should not have configurable permissions.\n',
    ),
  partner_app_id: type('string')
    .and(/^[0-9]+$/)
    .describe(
      'Facebook Application ID of the partner app that will participate in this solution.\nMust be a valid application ID accessible to the requesting entity.\n',
    ),
  partner_permissions: type(type(WhatsAppBusinessAccountConfigurablePermissionTaskSchema).array())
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
}).describe('Request payload for creating a Multi-Partner Solution')

export type WhatsAppBusinessSolutionCreateRequest =
  typeof WhatsAppBusinessSolutionCreateRequestSchema.infer

export const WhatsAppBusinessSolutionCreateResponseSchema = type({
  solution_id: type('string')
    .and(/^[0-9]+$/)
    .describe(
      'Unique identifier for the newly created Multi-Partner Solution.\nUse this ID for subsequent solution management operations.\n',
    ),
}).describe('Successful response containing the created solution identifier')

export type WhatsAppBusinessSolutionCreateResponse =
  typeof WhatsAppBusinessSolutionCreateResponseSchema.infer

export const GraphAPIError1Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message describing the issue'),
    type: type('string').describe('Error type classification for programmatic handling'),
    code: type('number.integer').describe('Numeric error code for specific error identification'),
    'error_subcode?': type('number.integer').describe(
      'More specific error subcode when applicable',
    ),
    'fbtrace_id?': type('string').describe('Facebook trace ID for debugging and support purposes'),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response structure')

export type GraphAPIError1 = typeof GraphAPIError1Schema.infer

export const WhatsAppBusinessSolutionStatusSchema = type(
  "'DRAFT' | 'INITIATED' | 'ACTIVE' | 'REJECTED' | 'DEACTIVATED'",
).describe('Current effective status of the Multi-Partner Solution')

export type WhatsAppBusinessSolutionStatus = typeof WhatsAppBusinessSolutionStatusSchema.infer

export const WhatsAppBusinessSolutionPendingStatusSchema = type(
  "'PENDING_ACTIVATION' | 'PENDING_DEACTIVATION' | 'NONE'",
).describe('Status of any pending solution status transition requests')

export type WhatsAppBusinessSolutionPendingStatus =
  typeof WhatsAppBusinessSolutionPendingStatusSchema.infer

export const ApplicationNodeSchema = type({
  'id?': type('string').describe('Unique identifier for the Meta application'),
  'name?': type('string').describe('Name of the Meta application'),
}).describe('Meta application that owns the Multi-Partner Solution')

export type ApplicationNode = typeof ApplicationNodeSchema.infer

export const WhatsAppBusinessAccountPermissionTaskSchema = type(
  "'MANAGE' | 'DEVELOP' | 'MANAGE_TEMPLATES' | 'MANAGE_PHONE' | 'VIEW_COST' | 'MANAGE_EXTENSIONS' | 'VIEW_PHONE_ASSETS' | 'MANAGE_PHONE_ASSETS' | 'VIEW_TEMPLATES' | 'VIEW_INSIGHTS' | 'RECEIVE_INCOMING_MESSAGES' | 'MANAGE_BILLING' | 'MANAGE_USERS' | 'MESSAGING' | 'FULL_CONTROL'",
).describe('Granular permission tasks for WhatsApp Business Account access')

export type WhatsAppBusinessAccountPermissionTask =
  typeof WhatsAppBusinessAccountPermissionTaskSchema.infer

export const WhatsAppBusinessSolutionSchema = type({
  id: type('string').describe('Unique identifier for the Multi-Partner Solution'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
    .describe('Human-readable name of the Multi-Partner Solution'),
  status: WhatsAppBusinessSolutionStatusSchema,
  status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
  'owner_app?': ApplicationNodeSchema,
  'owner_permissions?': type(WhatsAppBusinessAccountPermissionTaskSchema)
    .array()
    .describe('List of WhatsApp Business Account permissions granted to the solution owner'),
}).describe('Multi-Partner Solution details and configuration')

export type WhatsAppBusinessSolution = typeof WhatsAppBusinessSolutionSchema.infer

export const WhatsAppBusinessSolutionApplicationRoleSchema = type("'OWNER' | 'PARTNER'").describe(
  'Role of the application in relation to the Multi-Partner Solution',
)

export type WhatsAppBusinessSolutionApplicationRole =
  typeof WhatsAppBusinessSolutionApplicationRoleSchema.infer

export const WhatsAppBusinessSolutionsResponseSchema = type({
  'data?': type(WhatsAppBusinessSolutionSchema)
    .array()
    .describe('Array of Multi-Partner Solutions'),
  'paging?': CursorPagingSchema,
}).describe('Response containing list of Multi-Partner Solutions with pagination')

export type WhatsAppBusinessSolutionsResponse = typeof WhatsAppBusinessSolutionsResponseSchema.infer

export const CursorPaging1Schema = type({
  'cursors?': type({
    'before?': type('string').describe(
      'Cursor pointing to the start of the page of data that has been returned',
    ),
    'after?': type('string').describe(
      'Cursor pointing to the end of the page of data that has been returned',
    ),
  }),
  'previous?': type('string').describe('Graph API endpoint URL for the previous page of data'),
  'next?': type('string').describe('Graph API endpoint URL for the next page of data'),
}).describe('Cursor-based pagination information')

export type CursorPaging1 = typeof CursorPaging1Schema.infer

export const AddPhoneNumbersRequestSchema = type({
  phone_number: type('string').describe(
    'Phone number to add to the business account. Accepts E.164 format or formatted numbers\nwith spaces, hyphens, and parentheses (e.g., +1234567890, +1 (631) 555-1000, +1-631-555-1000).\nThe phone number will be normalized and validated by the endpoint.\n',
  ),
}).describe('Request payload for adding a phone number to a business account')

export type AddPhoneNumbersRequest = typeof AddPhoneNumbersRequestSchema.infer

export const AddPhoneNumbersResponseSchema = type({
  id: type('string').describe(
    'Unique identifier for the preverified phone number entity that was created',
  ),
}).describe('Response containing the ID of the successfully added phone number')

export type AddPhoneNumbersResponse = typeof AddPhoneNumbersResponseSchema.infer

export const PhoneNumberVerificationStatusSchema = type(
  "'VERIFIED' | 'PENDING' | 'FAILED' | 'EXPIRED'",
).describe('Current verification status of the pre-verified phone number')

export type PhoneNumberVerificationStatus = typeof PhoneNumberVerificationStatusSchema.infer

export const PhoneNumberAvailabilityStatusSchema = type(
  "'AVAILABLE' | 'IN_USE' | 'RESERVED' | 'UNAVAILABLE'",
).describe('Current availability status of the pre-verified phone number')

export type PhoneNumberAvailabilityStatus = typeof PhoneNumberAvailabilityStatusSchema.infer

export const WhatsAppBusinessFeatureSchema = type(
  "'MESSAGING' | 'BUSINESS_PROFILE' | 'WEBHOOKS' | 'TEMPLATES' | 'ANALYTICS' | 'COMMERCE' | 'FLOWS'",
).describe('WhatsApp Business features supported by the phone number')

export type WhatsAppBusinessFeature = typeof WhatsAppBusinessFeatureSchema.infer

export const PreVerifiedPhoneNumberSchema = type({
  id: type('string').describe('Unique identifier for the pre-verified phone number'),
  display_phone_number: type('string').describe('Formatted display version of the phone number'),
  'country_prefix?': type('number.integer >= 1 & number.integer <= 999').describe(
    'Country code prefix for the phone number',
  ),
  verification_status: PhoneNumberVerificationStatusSchema,
  'availability_status?': PhoneNumberAvailabilityStatusSchema,
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the phone number was pre-verified'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the phone number information was last updated'),
  'supported_features?': type(WhatsAppBusinessFeatureSchema)
    .array()
    .describe('List of WhatsApp Business features supported by this phone number'),
  'country_code?': type('string')
    .and(/^[A-Z]{2}$/)
    .describe('ISO 3166-1 alpha-2 country code for the phone number'),
  'region?': type('string').describe('Geographic region or area for the phone number'),
}).describe('Pre-verified phone number details and status information')

export type PreVerifiedPhoneNumber = typeof PreVerifiedPhoneNumberSchema.infer

export const PreVerifiedPhoneNumbersResponseSchema = type({
  data: type(PreVerifiedPhoneNumberSchema).array().describe('List of pre-verified phone numbers'),
  'paging?': CursorPagingSchema,
}).describe('Response containing list of pre-verified phone numbers')

export type PreVerifiedPhoneNumbersResponse = typeof PreVerifiedPhoneNumbersResponseSchema.infer

export const CursorPaging2Schema = type({
  'cursors?': type({
    'before?': type('string').describe(
      'Cursor pointing to the start of the page of data that has been returned',
    ),
    'after?': type('string').describe(
      'Cursor pointing to the end of the page of data that has been returned',
    ),
  }),
  'next?': type('string').describe('Graph API endpoint URL for the next page of results'),
  'previous?': type('string').describe('Graph API endpoint URL for the previous page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging2 = typeof CursorPaging2Schema.infer

export const AccountReviewStatusSchema = type(
  "'APPROVED' | 'PENDING' | 'REJECTED' | 'RESTRICTED'",
).describe('Review status of the WhatsApp Business Account')

export type AccountReviewStatus = typeof AccountReviewStatusSchema.infer

export const OwnershipTypeSchema = type("'SELF_OWNED' | 'CLIENT_OWNED' | 'AGENCY_OWNED'").describe(
  'Type of ownership for the WhatsApp Business Account',
)

export type OwnershipType = typeof OwnershipTypeSchema.infer

export const SubscribedAppSchema = type({
  'id?': type('string').describe('Application ID'),
  'name?': type('string').describe('Application name'),
}).describe('Application subscribed to the WABA')

export type SubscribedApp = typeof SubscribedAppSchema.infer

export const OnBehalfOfBusinessInfoSchema = type({
  'id?': type('string').describe('Business ID'),
  'name?': type('string').describe('Business name'),
}).describe('Information about the business on whose behalf the WABA operates')

export type OnBehalfOfBusinessInfo = typeof OnBehalfOfBusinessInfoSchema.infer

export const BusinessScheduleSchema = type({
  'day_of_week?':
    "'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  'open_time?': type('string')
    .and(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .describe('Opening time in HH:MM format'),
  'close_time?': type('string')
    .and(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .describe('Closing time in HH:MM format'),
}).describe('Business hours schedule information')

export type BusinessSchedule = typeof BusinessScheduleSchema.infer

export const DCCConfigSchema = type({
  'enabled?': type('boolean').describe('Whether DCC is enabled'),
  'policy_url?': type('string').describe('URL to the DCC policy'),
}).describe('Data and Content Control configuration')

export type DCCConfig = typeof DCCConfigSchema.infer

export const MessageTemplateSchema = type({
  'id?': type('string').describe('Template ID'),
  'name?': type('string').describe('Template name'),
  'status?': "'APPROVED' | 'PENDING' | 'REJECTED' | 'DISABLED'",
}).describe('Message template information')

export type MessageTemplate = typeof MessageTemplateSchema.infer

export const PhoneNumberSchema = type({
  'id?': type('string').describe('Phone number ID'),
  'display_phone_number?': type('string').describe('Formatted phone number for display'),
  'verified_name?': type('string').describe('Verified business name for the phone number'),
}).describe('Phone number associated with the WABA')

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const WhatsAppBusinessAccountSchema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Account'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Human-readable name of the WhatsApp Business Account'),
  'account_review_status?': AccountReviewStatusSchema,
  'purchase_order_number?': type('string').describe(
    'Purchase order number associated with the account',
  ),
  'audiences?': type('string[]').describe('List of audience segments associated with the account'),
  'ownership_type?': OwnershipTypeSchema,
  'subscribed_apps?': type(SubscribedAppSchema)
    .array()
    .describe('List of applications subscribed to this WABA'),
  'business_verification_status?': BusinessVerificationStatusSchema,
  'country?': type('string')
    .and(/^[A-Z]{2}$/)
    .describe('Country code where the WABA is registered'),
  'currency?': type('string')
    .and(/^[A-Z]{3}$/)
    .describe('Currency code for the WABA'),
  'timezone_id?': type('string').describe('Timezone identifier for the WABA'),
  'on_behalf_of_business_info?': OnBehalfOfBusinessInfoSchema,
  'schedules?': type(BusinessScheduleSchema)
    .array()
    .describe('Business hours and scheduling information'),
  'is_enabled_for_insights?': type('boolean').describe(
    'Whether insights are enabled for this WABA',
  ),
  'dcc_config?': DCCConfigSchema,
  'message_templates?': type(MessageTemplateSchema)
    .array()
    .describe('Message templates associated with the WABA'),
  'phone_numbers?': type(PhoneNumberSchema)
    .array()
    .describe('Phone numbers associated with the WABA'),
}).describe('WhatsApp Business Account details and configuration')

export type WhatsAppBusinessAccount = typeof WhatsAppBusinessAccountSchema.infer

export const BusinessVerificationStatus1Schema = type(
  "'VERIFIED' | 'UNVERIFIED' | 'PENDING' | 'REJECTED'",
).describe('Verification status of the business associated with the WABA')

export type BusinessVerificationStatus1 = typeof BusinessVerificationStatus1Schema.infer

export const ClientWhatsAppBusinessAccountsResponseSchema = type({
  'data?': type(WhatsAppBusinessAccountSchema)
    .array()
    .describe('Array of client WhatsApp Business Accounts'),
  'paging?': CursorPagingSchema,
}).describe('Response containing list of client WhatsApp Business Accounts')

export type ClientWhatsAppBusinessAccountsResponse =
  typeof ClientWhatsAppBusinessAccountsResponseSchema.infer

export const CursorPaging3Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor pointing to the start of the page of data'),
    'after?': type('string').describe('Cursor pointing to the end of the page of data'),
  }),
  'previous?': type('string').describe('URL for the previous page of results'),
  'next?': type('string').describe('URL for the next page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging3 = typeof CursorPaging3Schema.infer

export const MMLiteOnboardingRequestSchema = type({
  request_id: type('string').describe('Unique identifier for the MM Lite onboarding request'),
}).describe('MM Lite onboarding request details')

export type MMLiteOnboardingRequest = typeof MMLiteOnboardingRequestSchema.infer

export const WhatsAppBusinessAccount1Schema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Account'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Human-readable name of the WhatsApp Business Account'),
  message_template_namespace: type('string').describe(
    'Namespace identifier for message templates associated with this account',
  ),
  timezone_id: type('string').describe('Timezone identifier for the WhatsApp Business Account'),
}).describe('WhatsApp Business Account owned by the business')

export type WhatsAppBusinessAccount1 = typeof WhatsAppBusinessAccount1Schema.infer

export const WhatsAppBusinessTypeSchema = type("'ENTERPRISE' | 'SMB'").describe(
  'Type of WhatsApp Business Account',
)

export type WhatsAppBusinessType = typeof WhatsAppBusinessTypeSchema.infer

export const WhatsAppBusinessAccountOnboardingFilterSchema = type(
  "'ONBOARDED' | 'NOT_ONBOARDED' | 'ALL'",
).describe('Filter for accounts based on onboarding status')

export type WhatsAppBusinessAccountOnboardingFilter =
  typeof WhatsAppBusinessAccountOnboardingFilterSchema.infer

export const WhatsAppBusinessAccountsConnectionSchema = type({
  data: type(WhatsAppBusinessAccountSchema)
    .array()
    .describe('Array of owned WhatsApp Business Account records'),
  'paging?': CursorPagingSchema,
}).describe('Paginated collection of owned WhatsApp Business Accounts')

export type WhatsAppBusinessAccountsConnection =
  typeof WhatsAppBusinessAccountsConnectionSchema.infer

export const CursorPaging4Schema = type({
  'cursors?': type({
    'before?': type('string').describe(
      'Cursor pointing to the start of the page of data that has been returned',
    ),
    'after?': type('string').describe(
      'Cursor pointing to the end of the page of data that has been returned',
    ),
  }),
  'next?': type('string').describe('URL for the next page of results'),
  'previous?': type('string').describe('URL for the previous page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging4 = typeof CursorPaging4Schema.infer

export const PreVerifiedPhoneNumberShareRequestSchema = type({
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
}).describe('Request payload for sharing a pre-verified phone number with another business')

export type PreVerifiedPhoneNumberShareRequest =
  typeof PreVerifiedPhoneNumberShareRequestSchema.infer

export const PreVerifiedPhoneNumberPermissionSchema = type(
  "'MESSAGING' | 'VIEW_DETAILS' | 'MANAGE_SETTINGS' | 'VIEW_ANALYTICS' | 'MANAGE_WEBHOOKS'",
).describe('Specific permissions that can be granted for shared pre-verified phone numbers')

export type PreVerifiedPhoneNumberPermission = typeof PreVerifiedPhoneNumberPermissionSchema.infer

export const PreVerifiedPhoneNumberShareResponseSchema = type({
  success: type('boolean').describe('Indicates whether the sharing operation was successful'),
}).describe('Response containing details of the successful phone number sharing operation')

export type PreVerifiedPhoneNumberShareResponse =
  typeof PreVerifiedPhoneNumberShareResponseSchema.infer

export const SharingStatusSchema = type("'ACTIVE' | 'PENDING' | 'EXPIRED' | 'REVOKED'").describe(
  'Current status of the phone number sharing relationship',
)

export type SharingStatus = typeof SharingStatusSchema.infer

export const SharedPreVerifiedPhoneNumberSchema = type({
  'id?': type('string').describe('Unique identifier for the pre-verified phone number'),
  'display_phone_number?': type('string').describe('Formatted display version of the phone number'),
  'country_prefix?': type('number.integer >= 1 & number.integer <= 999').describe(
    'Country code prefix for the phone number',
  ),
  'verification_status?': type("'VERIFIED' | 'PENDING' | 'FAILED'").describe(
    'Current verification status of the phone number',
  ),
}).describe('Details of the shared pre-verified phone number')

export type SharedPreVerifiedPhoneNumber = typeof SharedPreVerifiedPhoneNumberSchema.infer

export const BusinessSummarySchema = type({
  'id?': type('string').describe('Unique identifier for the business'),
  'name?': type('string').describe('Name of the business'),
  'verification_status?': type("'VERIFIED' | 'UNVERIFIED' | 'PENDING'").describe(
    'Business verification status',
  ),
}).describe('Summary information about a business entity')

export type BusinessSummary = typeof BusinessSummarySchema.infer

export const BlockedUserSchema = type({ 'messaging_product?': 'string', 'wa_id?': 'string' })

export type BlockedUser = typeof BlockedUserSchema.infer

export const PaginationCursorsSchema = type({ 'after?': 'string', 'before?': 'string' })

export type PaginationCursors = typeof PaginationCursorsSchema.infer

export const PagingSchema = type({ 'cursors?': PaginationCursorsSchema })

export type Paging = typeof PagingSchema.infer

export const GetBlockedUsersDataSchema = type({
  'data?': type(BlockedUserSchema).array(),
  'paging?': PagingSchema,
})

export type GetBlockedUsersData = typeof GetBlockedUsersDataSchema.infer

export const BlockedUserOperationSchema = type({ 'input?': 'string', 'wa_id?': 'string' })

export type BlockedUserOperation = typeof BlockedUserOperationSchema.infer

export const BlockUsersResultSchema = type({
  'added_users?': type(BlockedUserOperationSchema).array(),
})

export type BlockUsersResult = typeof BlockUsersResultSchema.infer

export const UnblockUsersResultSchema = type({
  'removed_users?': type(BlockedUserOperationSchema).array(),
})

export type UnblockUsersResult = typeof UnblockUsersResultSchema.infer

export const BlockUsersDataSchema = type({
  'block_users?': BlockUsersResultSchema,
  'messaging_product?': 'string',
})

export type BlockUsersData = typeof BlockUsersDataSchema.infer

export const UnblockUsersDataSchema = type({
  'block_users?': UnblockUsersResultSchema,
  'messaging_product?': 'string',
})

export type UnblockUsersData = typeof UnblockUsersDataSchema.infer

export const CallPermissionCheckResponsePayloadSchema = type({
  messaging_product: type('string').describe('Messaging product'),
  permission: type({
    status: type("'granted' | 'pending' | 'denied' | 'expired'").describe(
      'Current permission status for calling this user',
    ),
    'expiration_time?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix timestamp when the permission expires (if applicable)'),
  }).describe('Call permission details'),
  'actions?': type(
    type({
      action_name: type("'start_call' | 'send_call_permission_request'").describe(
        'Name of the action',
      ),
      can_perform_action: type('boolean').describe('Whether the business can perform this action'),
      'limits?': type(
        type({
          time_period: type('string').describe('Time period for the limit'),
          current_usage: type('number.integer').describe('Current usage count'),
          max_allowed: type('number.integer').describe('Maximum allowed usage'),
          'limit_expiration_time?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Unix timestamp when the limit resets'),
        }),
      )
        .array()
        .describe('Rate limits for this action'),
    }),
  )
    .array()
    .describe('Available actions and their restrictions'),
})

export type CallPermissionCheckResponsePayload =
  typeof CallPermissionCheckResponsePayloadSchema.infer

export const CallRequestPayloadSchema = type({
  messaging_product: type('string').describe('Messaging product'),
  to: type('string').describe('The number being called (callee)'),
  action: type("'connect' | 'pre_accept' | 'accept' | 'reject' | 'terminate'").describe(
    'The action being taken on the given call ID',
  ),
  'session?': type({
    sdp_type: type("'offer' | 'answer'").describe(
      'SDP type - "offer" for connect action, "answer" for accept action',
    ),
    sdp: type('string').describe(
      'The SDP info of the device on the other end of the call. The SDP must be compliant with RFC 8866',
    ),
  }).describe('Contains the session description protocol (SDP) type and description language'),
  'biz_opaque_callback_data?': type('string')
    .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
    .describe(
      'An arbitrary string you can pass in that is useful for tracking and logging purposes. Any app subscribed to the "calls" webhook field on your WhatsApp Business Account can receive this string, as it is included in the calls object within the subsequent Call Terminate Webhook payload. Cloud API does not process this field. Maximum 512 characters\n',
    ),
})

export type CallRequestPayload = typeof CallRequestPayloadSchema.infer

export const CallTerminateRequestPayloadSchema = type({
  messaging_product: type('string').describe('Messaging product'),
  call_id: type('string').describe('The WhatsApp call ID'),
  action: type("'terminate'").describe('Action to terminate the call'),
})

export type CallTerminateRequestPayload = typeof CallTerminateRequestPayloadSchema.infer

export const CallResponsePayloadSchema = type({
  'messaging_product?': 'string',
  'calls?': type(type({ 'id?': 'string' })).array(),
})

export type CallResponsePayload = typeof CallResponsePayloadSchema.infer

export const CallTerminateResponsePayloadSchema = type({ 'success?': 'boolean' })

export type CallTerminateResponsePayload = typeof CallTerminateResponsePayloadSchema.infer

export const ErrorObjectSchema = type({
  message: type('string').describe('Human-readable description of the error'),
  type: type('string').describe('Error type classification'),
  code: type('number.integer').describe('Numeric error code'),
})

export type ErrorObject = typeof ErrorObjectSchema.infer

export const ErrorResponseSchema = type({ error: ErrorObjectSchema })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const ErrorObject1Schema = ErrorObjectSchema

export type ErrorObject1 = typeof ErrorObject1Schema.infer

export const ErrorResponse1Schema = ErrorResponseSchema

export type ErrorResponse1 = typeof ErrorResponse1Schema.infer

export const PagingInfoSchema = type({
  'cursors?': type({
    'before?': type('string').describe('Before cursor'),
    'after?': type('string').describe('After cursor'),
  }),
  'previous?': type('string').describe('Previous page URL'),
  'next?': type('string').describe('Next page URL'),
})

export type PagingInfo = typeof PagingInfoSchema.infer

export const LanguageObjectSchema = type({
  policy: type("'deterministic'").describe('The language policy the message should follow.'),
  code: type('string').describe(
    'The code of the language or locale to use (e.g., `"en"`, `"en_US"`).',
  ),
})

export type LanguageObject = typeof LanguageObjectSchema.infer

export const TemplateComponentSchema = type({
  type: type("'header' | 'body' | 'button'").describe('Describes the component type.'),
  'sub_type?': type("'quick_reply' | 'url' | 'catalog'").describe(
    'Required when `type=button`. Not used for other types. Type of button to create.',
  ),
  'parameters?': type('unknown[]').describe(
    'Array of parameter objects with the content of the message.',
  ),
  'index?': type('string')
    .and(/^[2-6, 11-14]$/)
    .describe(
      'Required when `type=button`. Not used for other types. Position index of the button (0-9).',
    ),
})

export type TemplateComponent = typeof TemplateComponentSchema.infer

export const TemplateObjectSchema = type({
  name: type('string').describe('Name of the template.'),
  language: LanguageObjectSchema.describe(
    'Contains a `language` object. Specifies the language the template may be rendered in',
  ),
  'components?': type(TemplateComponentSchema)
    .array()
    .describe('Array of `components` objects containing the parameters of the message.'),
})

export type TemplateObject = typeof TemplateObjectSchema.infer

export const ParameterObjectSchema = type({
  type: type("'currency' | 'date_time' | 'document' | 'image' | 'text' | 'video'").describe(
    'Describes the parameter type. For text-based templates, only `"currency"`, `"date_time"`, and `"text"` are supported.',
  ),
})

export type ParameterObject = typeof ParameterObjectSchema.infer

export const HeaderComponentSchema = type(TemplateComponentSchema).and(
  type({
    'type?': "'header'",
    'parameters?': type(type(ParameterObjectSchema).array())
      .and(type('unknown[] >= 1'))
      .describe(
        'Parameters for the header component, which can be `image`, `video`, `document`, or `text`. [15, 16]',
      ),
  }),
)

export type HeaderComponent = typeof HeaderComponentSchema.infer

export const BodyComponentSchema = type(TemplateComponentSchema).and(
  type({
    'type?': "'body'",
    'parameters?': type(ParameterObjectSchema)
      .array()
      .describe(
        'Parameters for the body component, which can be `text`, `currency`, or `date_time`. [17]',
      ),
  }),
)

export type BodyComponent = typeof BodyComponentSchema.infer

export const ButtonParameterObjectSchema = type({
  type: type("'payload' | 'text'").describe('Indicates the type of parameter for the button.'),
})

export type ButtonParameterObject = typeof ButtonParameterObjectSchema.infer

export const ButtonComponentSchema = type(TemplateComponentSchema).and(
  type({
    'type?': "'button'",
    sub_type: "'quick_reply' | 'url' | 'catalog'",
    index: type('string').and(/^[2-6, 11-14]$/),
    parameters: type(type(ButtonParameterObjectSchema).array())
      .and(type('unknown[] >= 1'))
      .describe(
        'Parameters for the button component, which are `payload` for quick reply or `text` for URL buttons.',
      ),
  }),
)

export type ButtonComponent = typeof ButtonComponentSchema.infer

export const TextParameterSchema = type(ParameterObjectSchema).and(
  type({
    'type?': "'text'",
    text: type('string')
      .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
      .describe("The message's text."),
  }),
)

export type TextParameter = typeof TextParameterSchema.infer

export const CurrencyObjectSchema = type({
  fallback_value: type('string').describe('Default text if localization fails.'),
  code: type('string').describe('Currency code as defined in ISO 4217.'),
  amount_1000: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount multiplied by 1000 (e.g., 100000 for $100.00).',
  ),
})

export type CurrencyObject = typeof CurrencyObjectSchema.infer

export const CurrencyParameterSchema = type(ParameterObjectSchema).and(
  type({ 'type?': "'currency'", currency: CurrencyObjectSchema }),
)

export type CurrencyParameter = typeof CurrencyParameterSchema.infer

export const DateTimeObjectSchema = type({
  fallback_value: type('string').describe(
    'Default text. For Cloud API, this fallback value is always used.',
  ),
})

export type DateTimeObject = typeof DateTimeObjectSchema.infer

export const DateTimeParameterSchema = type(ParameterObjectSchema).and(
  type({ 'type?': "'date_time'", date_time: DateTimeObjectSchema }),
)

export type DateTimeParameter = typeof DateTimeParameterSchema.infer

export const MediaObjectSchema = type(
  type({
    id: type('string').describe('The media object ID. **Required when `link` is not used.**'),
  }),
)
  .or(
    type({
      link: type('string.url').describe(
        'The protocol and URL of the media to be sent (HTTP/HTTPS only).',
      ),
    }),
  )
  .describe('A media object. Either `id` or `link` is required.')

export type MediaObject = typeof MediaObjectSchema.infer

export const DocumentParameterSchema = type(ParameterObjectSchema).and(
  type({
    'type?': "'document'",
    document: MediaObjectSchema.describe(
      'Only PDF documents are supported for media-based message templates. Captions not supported.',
    ),
  }),
)

export type DocumentParameter = typeof DocumentParameterSchema.infer

export const ImageParameterSchema = type(ParameterObjectSchema).and(
  type({
    'type?': "'image'",
    image: MediaObjectSchema.describe('A media object of type image. Captions not supported. [15]'),
  }),
)

export type ImageParameter = typeof ImageParameterSchema.infer

export const VideoParameterSchema = type(ParameterObjectSchema).and(
  type({
    'type?': "'video'",
    video: MediaObjectSchema.describe('A media object of type video. Captions not supported. [16]'),
  }),
)

export type VideoParameter = typeof VideoParameterSchema.infer

export const ButtonPayloadParameterSchema = type(ButtonParameterObjectSchema).and(
  type({
    'type?': "'payload'",
    payload: type('string').describe(
      'Developer-defined payload that is returned when the quick reply button is clicked.',
    ),
  }),
)

export type ButtonPayloadParameter = typeof ButtonPayloadParameterSchema.infer

export const ButtonTextParameterSchema = type(ButtonParameterObjectSchema).and(
  type({
    'type?': "'text'",
    text: type('string').describe(
      'Developer-provided suffix that is appended to the predefined prefix URL in the template.',
    ),
  }),
)

export type ButtonTextParameter = typeof ButtonTextParameterSchema.infer

export const MarketingMessageRequestPayloadSchema = type({
  messaging_product: type("'whatsapp'").describe('Messaging service used. Must be "whatsapp"'),
  recipient_type: type("'individual'").describe('Type of recipient. Must be "individual"'),
  to: type('string').describe('WhatsApp ID or phone number of the message recipient'),
  type: type("'template'").describe('Type of message. Must be "template" for marketing messages'),
  template: TemplateObjectSchema,
  'product_policy?': type("'CLOUD_API_FALLBACK' | 'STRICT'").describe(
    'Optional product policy setting',
  ),
  'message_activity_sharing?': type('boolean').describe(
    'Optional flag to control message activity sharing',
  ),
  '+': 'reject',
})

export type MarketingMessageRequestPayload = typeof MarketingMessageRequestPayloadSchema.infer

export const MessageStatusSchema = type(
  "'accepted' | 'held_for_quality_assessment' | 'paused'",
).describe(
  'The status of a WhatsApp message:\n- `accepted`: The message has been accepted by WhatsApp and is being processed\n- `held_for_quality_assessment`: The message is being held for quality assessment before delivery\n- `paused`: The message delivery has been paused\n',
)

export type MessageStatus = typeof MessageStatusSchema.infer

export const MarketingMessageResponsePayloadSchema = type({
  'contacts?': type(type({ 'input?': 'string', 'wa_id?': 'string' })).array(),
  'messages?': type(type({ 'id?': 'string', 'message_status?': MessageStatusSchema })).array(),
  'messaging_product?': 'string',
})

export type MarketingMessageResponsePayload = typeof MarketingMessageResponsePayloadSchema.infer

export const MessageContextSchema = type({
  'message_id?': type('string').describe('The ID of the message to which this message is a reply.'),
}).describe('Context information for replying to a message')

export type MessageContext = typeof MessageContextSchema.infer

export const BaseMessagePropertiesSchema = type({
  messaging_product: 'string',
  recipient_type: type("'individual' | 'group'").describe('The type of recipient.'),
  to: type('string').describe(
    "The recipient's phone number for individual messages, and group-id for group message.",
  ),
  type: type('string').describe('The type of message'),
  'context?': MessageContextSchema,
}).describe('Common properties shared by all message types')

export type BaseMessageProperties = typeof BaseMessagePropertiesSchema.infer

export const MediaObject1Schema = type(
  type({
    id: type('string').describe('The media object ID. **Required when `link` is not used.**'),
    'caption?': type('string')
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
      .describe('Optional caption for the media'),
    '+': 'reject',
  }),
)
  .or(
    type({
      link: type('string.url').describe(
        'The protocol and URL of the media to be sent (HTTP/HTTPS only).',
      ),
      'caption?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Optional caption for the media'),
      '+': 'reject',
    }),
  )
  .describe('A media object. Either `id` or `link` is required.')

export type MediaObject1 = typeof MediaObject1Schema.infer

export const TextMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    'type?': "'text'",
    text: type({
      'body?': type('string').describe('The text of the message.'),
      'preview_url?': 'boolean',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
)

export type TextMessage = typeof TextMessageSchema.infer

export const AudioMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({ 'type?': "'audio'", audio: MediaObjectSchema, '+': 'reject' }),
)

export type AudioMessage = typeof AudioMessageSchema.infer

export const DocumentMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({ 'type?': "'document'", document: MediaObjectSchema, '+': 'reject' }),
)

export type DocumentMessage = typeof DocumentMessageSchema.infer

export const ImageMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({ 'type?': "'image'", image: MediaObjectSchema, '+': 'reject' }),
)

export type ImageMessage = typeof ImageMessageSchema.infer

export const LocationMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    'type?': "'location'",
    location: type({
      'address?': type('string').describe('The address of the location.'),
      'latitude?': type('string').describe('The latitude of the location.'),
      'longitude?': type('string').describe('The longitude of the location.'),
      'name?': type('string').describe('The name of the location.'),
      '+': 'reject',
    }),
    '+': 'reject',
  }),
)

export type LocationMessage = typeof LocationMessageSchema.infer

export const VideoMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({ 'type?': "'video'", video: MediaObjectSchema, '+': 'reject' }),
)

export type VideoMessage = typeof VideoMessageSchema.infer

export const StickerMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    'type?': "'sticker'",
    sticker: type(
      type({ id: type('string').describe('The ID of the sticker.'), '+': 'reject' }),
    ).or(type({ link: type('string').describe('The URL of the sticker.'), '+': 'reject' })),
    '+': 'reject',
  }),
)

export type StickerMessage = typeof StickerMessageSchema.infer

export const ReactionMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    'type?': "'reaction'",
    reaction: type({
      'emoji?': type('string').describe('emoji'),
      'message_id?': type('string').describe('reacted message-id'),
      '+': 'reject',
    }),
    '+': 'reject',
  }),
)

export type ReactionMessage = typeof ReactionMessageSchema.infer

export const HeaderObjectSchema = type({
  type: type("'text' | 'video' | 'image' | 'document'").describe('The header type.'),
  'text?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe("Text for the header. Required if 'type' is 'text'. Emojis supported, no markdown."),
  'sub_text?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('Optional sub-text for the header. Emojis supported, no markdown.'),
  'document?': MediaObjectSchema.describe(
    "Contains the media object for this document. Required if 'type' is 'document'.",
  ),
  'image?': MediaObjectSchema.describe(
    "Contains the media object for this image. Required if 'type' is 'image'.",
  ),
  'video?': MediaObjectSchema.describe(
    "Contains the media object for this video. Required if 'type' is 'video'.",
  ),
}).describe(
  "Header content displayed on top of a message. Required for 'product_list' type. Cannot be set for 'product' type.",
)

export type HeaderObject = typeof HeaderObjectSchema.infer

export const BodyObjectSchema = type({
  text: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('The content of the message body. Emojis and markdown are supported.'),
}).describe(
  "An object with the body of the message. Optional for 'product' type, required for other interactive message types.",
)

export type BodyObject = typeof BodyObjectSchema.infer

export const FooterObjectSchema = type({
  text: type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The footer content. Emojis, markdown, and links are supported.'),
}).describe('An object with the footer of the message. Optional.')

export type FooterObject = typeof FooterObjectSchema.infer

export const SectionObjectSchema = type({
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
    .describe(
      'Title of the section. Required if the message has more than one section. Max 24 characters.',
    ),
  'product_items?': type(
    type(
      type({
        product_retailer_id: type('string').describe(
          'Unique identifier of the product in a catalog.',
        ),
      }),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 30'))
    .describe('Array of product objects.'),
  'rows?': type(
    type(
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('Unique row identifier.'),
        title: type('string')
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
          .describe('Row title.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 72 || ctx.mustBe('at most 72 characters'))
          .describe('Optional row description.'),
      }),
    ).array(),
  )
    .and(type('unknown[] <= 10'))
    .describe('Contains a list of rows.'),
}).describe('A section object, used in List Messages and Multi-Product Messages.')

export type SectionObject = typeof SectionObjectSchema.infer

export const ActionObjectSchema = type(
  type(
    type(
      type(
        type(
          type({
            button: type('string')
              .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
              .describe(
                'Button content for List Messages. Cannot be empty, must be unique. Emojis supported, no markdown.',
              ),
            sections: type(type(SectionObjectSchema).array())
              .and(type('1 <= unknown[] <= 10'))
              .describe('Array of section objects.'),
          }),
        ).or(
          type({
            buttons: type(
              type(
                type({
                  type: type("'reply'").describe(
                    'Only supported type is "reply" for Reply Button.',
                  ),
                  reply: type({
                    id: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe('Unique identifier for your button. No leading/trailing spaces.'),
                    title: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
                      )
                      .describe(
                        'Button title. Cannot be empty, must be unique. Emojis supported, no markdown.',
                      ),
                  }),
                }),
              ).array(),
            )
              .and(type('1 <= unknown[] <= 3'))
              .describe('Array of button objects.'),
          }),
        ),
      ).or(
        type({
          catalog_id: type('string').describe(
            'Unique identifier of the Facebook catalog linked to your WhatsApp Business Account.',
          ),
          'product_retailer_id?': type('string').describe(
            'Unique identifier of the product in a catalog. Required for Single Product Messages.',
          ),
          'sections?': type(type(SectionObjectSchema).array())
            .and(type('1 <= unknown[] <= 10'))
            .describe('Array of section objects.'),
        }),
      ),
    ).or(
      type({
        name: "'catalog_message'",
        parameters: type({
          thumbnail_product_retailer_id: type('string').describe(
            'Product retailer ID for the thumbnail.',
          ),
        }),
      }),
    ),
  ).or(type({ name: "'flow'", parameters: 'unknown | unknown' })),
)
  .or(type({ name: "'call_permission_request'" }))
  .describe(
    'Action you want the user to perform after reading the message. Its structure varies by interactive message type.',
  )

export type ActionObject = typeof ActionObjectSchema.infer

export const InteractiveObjectSchema = type({
  type: type(
    "'button' | 'call_permission_request' | 'catalog_message' | 'list' | 'product' | 'product_list' | 'flow'",
  ).describe('The type of interactive message to send.'),
  'header?': HeaderObjectSchema,
  'body?': BodyObjectSchema,
  'footer?': FooterObjectSchema,
  action: ActionObjectSchema,
}).describe('An object containing the content for an interactive message.')

export type InteractiveObject = typeof InteractiveObjectSchema.infer

export const InteractiveMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({ 'type?': "'interactive'", interactive: InteractiveObjectSchema, '+': 'reject' }),
)

export type InteractiveMessage = typeof InteractiveMessageSchema.infer

export const TemplateMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({ 'type?': "'template'", template: TemplateObjectSchema }),
)

export type TemplateMessage = typeof TemplateMessageSchema.infer

export const AddressObjectSchema = type({
  'city?': type('string').describe('City name'),
  'country?': type('string').describe('Full country name'),
  'country_code?': type('string').describe('Two-letter ISO country code'),
  'state?': type('string').describe('State abbreviation'),
  'street?': type('string').describe('Street address'),
  'type?': type("'HOME' | 'WORK'").describe('Address type'),
  'zip?': type('string').describe('ZIP code'),
  '+': 'reject',
})

export type AddressObject = typeof AddressObjectSchema.infer

export const EmailObjectSchema = type({
  email: type('string.email').describe('Email address'),
  'type?': type("'HOME' | 'WORK'").describe('Email type'),
  '+': 'reject',
})

export type EmailObject = typeof EmailObjectSchema.infer

export const NameObjectSchema = type({
  'first_name?': type('string').describe('First name'),
  'formatted_name?': type('string').describe('Formatted full name'),
  'last_name?': type('string').describe('Last name'),
  'middle_name?': type('string').describe('Middle name'),
  'prefix?': type('string').describe('Name prefix'),
  'suffix?': type('string').describe('Name suffix'),
  '+': 'reject',
})

export type NameObject = typeof NameObjectSchema.infer

export const OrganizationObjectSchema = type({
  'company?': type('string').describe('Company name'),
  'department?': type('string').describe('Department name'),
  'title?': type('string').describe('Job title'),
  '+': 'reject',
})

export type OrganizationObject = typeof OrganizationObjectSchema.infer

export const PhoneObjectSchema = type({
  phone: type('string').describe('Phone number'),
  'type?': type("'HOME' | 'WORK'").describe('Phone type'),
  'wa_id?': type('string').describe('WhatsApp ID'),
  '+': 'reject',
})

export type PhoneObject = typeof PhoneObjectSchema.infer

export const UrlObjectSchema = type({
  'type?': type("'HOME' | 'WORK'").describe('URL type'),
  url: type('string.url').describe('URL'),
  '+': 'reject',
})

export type UrlObject = typeof UrlObjectSchema.infer

export const ContactObjectSchema = type({
  'addresses?': type(AddressObjectSchema).array().describe('Full contact address(es)'),
  'birthday?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date of birth (YYYY-MM-DD format)'),
  'emails?': type(EmailObjectSchema).array().describe('Contact email address(es)'),
  'name?': NameObjectSchema.describe('Contact name object'),
  'org?': OrganizationObjectSchema.describe('Contact organization information'),
  'phones?': type(PhoneObjectSchema).array().describe('Contact phone number(s)'),
  'urls?': type(UrlObjectSchema).array().describe('Contact URL(s)'),
  '+': 'reject',
})

export type ContactObject = typeof ContactObjectSchema.infer

export const ContactsMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    'type?': "'contacts'",
    contacts: type(type(ContactObjectSchema).array()).and(type('1 <= unknown[] <= 5')),
    '+': 'reject',
  }),
)

export type ContactsMessage = typeof ContactsMessageSchema.infer

export const MessageSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(TextMessageSchema).and({ type: "'text'" })).or(
                    type(AudioMessageSchema).and({ type: "'audio'" }),
                  ),
                ).or(type(DocumentMessageSchema).and({ type: "'document'" })),
              ).or(type(ImageMessageSchema).and({ type: "'image'" })),
            ).or(type(LocationMessageSchema).and({ type: "'location'" })),
          ).or(type(VideoMessageSchema).and({ type: "'video'" })),
        ).or(type(StickerMessageSchema).and({ type: "'sticker'" })),
      ).or(type(ReactionMessageSchema).and({ type: "'reaction'" })),
    ).or(type(InteractiveMessageSchema).and({ type: "'interactive'" })),
  ).or(type(TemplateMessageSchema).and({ type: "'template'" })),
).or(type(ContactsMessageSchema).and({ type: "'contacts'" }))

export type Message = typeof MessageSchema.infer

export const MessageResponsePayloadSchema = type({
  'contacts?': type(type({ 'input?': 'string', 'wa_id?': 'string' })).array(),
  'messages?': type(type({ 'id?': 'string', 'message_status?': MessageStatusSchema })).array(),
  'messaging_product?': 'string',
})

export type MessageResponsePayload = typeof MessageResponsePayloadSchema.infer

export const MarkMessageRequestPayloadSchema = type({
  message_id: 'string',
  messaging_product: 'string',
  status: 'string',
})

export type MarkMessageRequestPayload = typeof MarkMessageRequestPayloadSchema.infer

export const MarkMessageResponsePayloadSchema = type({ 'success?': 'boolean' })

export type MarkMessageResponsePayload = typeof MarkMessageResponsePayloadSchema.infer

export const QrCodeDetailsSchema = type({
  code: type('string')
    .and(/^[A-Z2-7]{14}$/)
    .describe('Unique 14-character QR code identifier'),
  prefilled_message: type('string').describe(
    'Pre-filled message text that appears in customer chat',
  ),
  deep_link_url: type('string.url').describe(
    'WhatsApp deep link URL for direct conversation initiation',
  ),
  'creation_time?': type('number.integer').describe(
    'Unix timestamp when QR code was created (first-party apps only)',
  ),
  'qr_image_url?': type('string.url').describe(
    'QR code image download URL (when format specified in fields)',
  ),
}).describe('Complete details of a message QR code')

export type QrCodeDetails = typeof QrCodeDetailsSchema.infer

export const QrCodeListSchema = type({
  data: type(QrCodeDetailsSchema).array().describe('Array of QR code objects'),
  'paging?': type({
    'cursors?': type({
      'before?': type('string').describe('Cursor for accessing the previous page of results'),
      'after?': type('string').describe('Cursor for accessing the next page of results'),
    }),
    'previous?': type('string.url').describe('URL for the previous page of results'),
    'next?': type('string.url').describe('URL for the next page of results'),
  }).describe(
    'Pagination information for navigating through large result sets.\nContains cursors for accessing previous and next pages of results.\n',
  ),
}).describe('List of message QR codes with pagination information')

export type QrCodeList = typeof QrCodeListSchema.infer

export const CreateQrCodeRequestSchema = type({
  prefilled_message: type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Pre-filled message text (max 140 characters) that appears in customer chat'),
  'generate_qr_image?': type("'PNG' | 'SVG'").describe(
    'QR image format. When specified, response includes qr_image_url',
  ),
}).describe('Request payload for creating a new message QR code')

export type CreateQrCodeRequest = typeof CreateQrCodeRequestSchema.infer

export const UpdateQrCodeRequestSchema = type({
  code: type('string')
    .and(/^[A-Z2-7]{14}$/)
    .narrow((data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters'))
    .describe('14-character QR code identifier to update'),
  prefilled_message: type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('New pre-filled message text (max 140 characters)'),
}).describe('Request payload for updating an existing message QR code')

export type UpdateQrCodeRequest = typeof UpdateQrCodeRequestSchema.infer

export const QrCodeResponseSchema = type({
  code: type('string')
    .and(/^[A-Z2-7]{14}$/)
    .describe(
      'Unique 14-character identifier for the QR code. This code is used\nfor future updates or deletions.\n',
    ),
  prefilled_message: type('string').describe(
    'The pre-filled message text associated with this QR code.\nThis text appears when customers use the QR code.\n',
  ),
  deep_link_url: type('string.url').describe(
    'WhatsApp deep link URL that can be used directly without QR code scanning.\nCustomers can click this link to start a conversation with the pre-filled message.\n',
  ),
  'qr_image_url?': type('string.url').describe(
    'URL to download the QR code image. Only present if generate_qr_image\nparameter was specified in the request. Image format matches the requested format.\n',
  ),
}).describe('Response containing QR code details after creation or update')

export type QrCodeResponse = typeof QrCodeResponseSchema.infer

export const GraphAPIError2Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError2 = typeof GraphAPIError2Schema.infer

export const QrCodeResponse1Schema = type({
  data: type(type(QrCodeDetailsSchema).array())
    .and(type('unknown[] == 1'))
    .describe(
      'Array containing the single QR code object (maintains consistency with collection endpoint)',
    ),
}).describe('Individual QR code response containing a single QR code in data array format')

export type QrCodeResponse1 = typeof QrCodeResponse1Schema.infer

export const DeleteQrCodeResponseSchema = type({
  success: type('boolean').describe('Indicates whether the QR code was successfully deleted'),
}).describe('Response confirming successful QR code deletion')

export type DeleteQrCodeResponse = typeof DeleteQrCodeResponseSchema.infer

export const GraphAPIError3Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError3 = typeof GraphAPIError3Schema.infer

export const EncryptedMessageRequestSchema = type({
  messaging_product: type("'whatsapp'").describe(
    'Messaging service used for the request. Use whatsapp.',
  ),
  encrypted_contents: type('string').describe(
    'JWE payload with encrypted messages structure. This should be a valid JWE token containing the encrypted message payload.',
  ),
  '+': 'reject',
})

export type EncryptedMessageRequest = typeof EncryptedMessageRequestSchema.infer

export const EncryptedMessageResponseSchema = type({
  encrypted_contents: type('string').describe(
    'JWE payload with encrypted messages response structure. Contains the encrypted response from the WhatsApp Business API.',
  ),
})

export type EncryptedMessageResponse = typeof EncryptedMessageResponseSchema.infer

export const ErrorResponse2Schema = type({
  'error?': type({
    'message?': type('string').describe('Error message describing what went wrong'),
    'type?': type('string').describe('Error type'),
    'code?': type('number.integer').describe('Error code'),
    'error_subcode?': type('number.integer').describe(
      'Error subcode for more specific error identification',
    ),
  }),
})

export type ErrorResponse2 = typeof ErrorResponse2Schema.infer

export const WhatsAppBusinessAppealStatusSchema = type(
  "'PENDING' | 'APPROVED' | 'REJECTED' | 'UNDER_REVIEW' | 'EXPIRED' | 'CANCELLED'",
).describe('Official Business Account appeal and verification status')

export type WhatsAppBusinessAppealStatus = typeof WhatsAppBusinessAppealStatusSchema.infer

export const OfficialBusinessAccountStatusSchema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Account phone number'),
  oba_status: WhatsAppBusinessAppealStatusSchema,
  status_message: type('string').describe(
    'Human-readable message describing the current Official Business Account status',
  ),
}).describe(
  'Official Business Account status information for a WhatsApp Business Account phone number',
)

export type OfficialBusinessAccountStatus = typeof OfficialBusinessAccountStatusSchema.infer

export const OfficialBusinessAccountUpdateRequestSchema = type({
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
    .describe('Supporting links that demonstrate business notability (minimum 5, maximum 10)'),
  'additional_supporting_information?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Additional information to support the Official Business Account application'),
}).describe('Request payload for updating Official Business Account status')

export type OfficialBusinessAccountUpdateRequest =
  typeof OfficialBusinessAccountUpdateRequestSchema.infer

export const OfficialBusinessAccountUpdateResponseSchema = type({
  success: type('boolean').describe('Indicates if the operation was successful'),
  message: type('string').describe('Human-readable message describing the result of the operation'),
  'updated_status?': OfficialBusinessAccountStatusSchema,
  'tracking_id?': type('string').describe(
    'Unique identifier for tracking the application/update request',
  ),
}).describe('Response for Official Business Account status update operation')

export type OfficialBusinessAccountUpdateResponse =
  typeof OfficialBusinessAccountUpdateResponseSchema.infer

export const PhoneNumberInfoSchema = type({
  'id?': type('string').describe('The ID associated with the phone number'),
  'display_phone_number?': type('string').describe('The string representation of the phone number'),
  'verified_name?': type('string').describe('The verified name associated with the phone number'),
  'quality_rating?': type("'GREEN' | 'YELLOW' | 'RED' | 'NA'").describe(
    'The quality rating of the phone number based on how messages have been received by recipients in recent days.\n- GREEN: High Quality\n- YELLOW: Medium Quality\n- RED: Low Quality\n- NA: Quality has not been determined\n',
  ),
  'code_verification_status?': type("'VERIFIED' | 'UNVERIFIED'").describe(
    'The two-step verification status for the phone number indicating whether the number has completed two-step verification.\n- VERIFIED: Phone number has completed two-step verification\n- UNVERIFIED: Two-step verification is pending or incomplete\n',
  ),
  'name_status?': type(
    "'APPROVED' | 'AVAILABLE_WITHOUT_REVIEW' | 'DECLINED' | 'EXPIRED' | 'PENDING_REVIEW' | 'NONE'",
  ).describe(
    'The status of a display name associated with a specific phone number.\n- APPROVED: The display name has been approved and is ready to use.\n- AVAILABLE_WITHOUT_REVIEW: The display name is ready to use without review.\n- DECLINED: The display name has not been approved.\n- EXPIRED: The display name approval has expired.\n- PENDING_REVIEW: The display name is under review.\n- NONE: No display name verification request exists.\n',
  ),
}).describe('Phone number information and status')

export type PhoneNumberInfo = typeof PhoneNumberInfoSchema.infer

export const MessageRequestSchema = type({
  messaging_product: type("'whatsapp'").describe('Messaging service used for the request'),
  'recipient_type?': type("'individual' | 'group'").describe('Type of recipient'),
  to: type('string').describe("Recipient's phone number (with country code) or group ID"),
  type: type(
    "'text' | 'image' | 'audio' | 'video' | 'document' | 'location' | 'contacts' | 'template' | 'interactive' | 'reaction' | 'sticker'",
  ).describe('Type of message being sent'),
  'text?': TextMessageSchema,
  'context?': MessageContextSchema,
}).describe('Request to send a message via WhatsApp Business API')

export type MessageRequest = typeof MessageRequestSchema.infer

export const TextMessage1Schema = type({
  body: type('string')
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe('Text content of the message'),
  'preview_url?': type('boolean').describe('Whether to show URL preview'),
})

export type TextMessage1 = typeof TextMessage1Schema.infer

export const MessageContext1Schema = type({
  'message_id?': type('string').describe('ID of message being replied to'),
})

export type MessageContext1 = typeof MessageContext1Schema.infer

export const CallingSettingsSchema = type({
  status: type("'enabled' | 'disabled'").describe('Enable or disable calling feature'),
  'call_icon_visibility?': type("'visible' | 'hidden'").describe(
    'Control visibility of the call icon',
  ),
})

export type CallingSettings = typeof CallingSettingsSchema.infer

export const SettingsRequestSchema = type({ 'calling?': CallingSettingsSchema }).describe(
  'Request to update phone number settings',
)

export type SettingsRequest = typeof SettingsRequestSchema.infer

export const RegisterRequestSchema = type({
  messaging_product: type("'whatsapp'").describe('Messaging service used for the request'),
  pin: type('string')
    .and(/^[0-9]{6}$/)
    .describe('6-digit PIN for two-step verification'),
})

export type RegisterRequest = typeof RegisterRequestSchema.infer

export const VerifyCodeRequestSchema = type({
  code: type('string')
    .and(/^[0-9]{6}$/)
    .describe('6-digit verification code received via SMS or voice'),
})

export type VerifyCodeRequest = typeof VerifyCodeRequestSchema.infer

export const TwoStepVerificationRequestSchema = type({
  pin: type('string')
    .and(/^[0-9]{6}$/)
    .describe('6-digit PIN for two-step verification'),
})

export type TwoStepVerificationRequest = typeof TwoStepVerificationRequestSchema.infer

export const WhatsAppBusinessAccountToNumberStatusSchema = type(
  "'CONNECTED' | 'DISCONNECTED' | 'PENDING' | 'FLAGGED' | 'RESTRICTED' | 'RATE_LIMITED' | 'MESSAGING_LIMIT_TIER_0' | 'MESSAGING_LIMIT_TIER_1' | 'MESSAGING_LIMIT_TIER_2' | 'MESSAGING_LIMIT_TIER_3' | 'MESSAGING_LIMIT_TIER_4'",
).describe('Connection status between WhatsApp Business Account and phone number')

export type WhatsAppBusinessAccountToNumberStatus =
  typeof WhatsAppBusinessAccountToNumberStatusSchema.infer

export const WhatsAppBusinessApiDataSchema = type({
  'pin?': type('string').describe('Two-step verification PIN (can be empty string)'),
  'show_security_notifications?': type('boolean').describe(
    'Whether to show security notifications',
  ),
  'notify_user_change_number?': type('boolean').describe(
    'Whether to notify users when changing number',
  ),
}).describe('WhatsApp Business API configuration data')

export type WhatsAppBusinessApiData = typeof WhatsAppBusinessApiDataSchema.infer

export const WAAPIBusinessGlobalSearchStateStatusSchema = type("'VISIBLE' | 'HIDDEN'").describe(
  'Search visibility status for the WhatsApp Business Account',
)

export type WAAPIBusinessGlobalSearchStateStatus =
  typeof WAAPIBusinessGlobalSearchStateStatusSchema.infer

export const WebhookConfigurationSchema = type({
  override_callback_uri: type('string.url').describe(
    'Override callback URI for webhook notifications (can be empty string)',
  ),
  'verify_token?': type('string').describe('Token used to verify webhook requests'),
}).describe('Webhook configuration settings')

export type WebhookConfiguration = typeof WebhookConfigurationSchema.infer

export const PhoneNumberStatusUpdateRequestSchema = type({
  'connection_status?': WhatsAppBusinessAccountToNumberStatusSchema,
  'webhook_url?': type('string.url').describe('Webhook URL for receiving message notifications'),
  'whatsapp_business_api_data?': WhatsAppBusinessApiDataSchema,
  'pin?': type('string').describe('Two-step verification PIN (can be empty string)'),
  'search_visibility?': WAAPIBusinessGlobalSearchStateStatusSchema,
  'webhook_configuration?': WebhookConfigurationSchema,
  'new_display_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
    .describe('New display name for name verification request'),
  'username?': type('string').describe('Username for the WhatsApp Business Account'),
}).describe('Request to update phone number status and configuration')

export type PhoneNumberStatusUpdateRequest = typeof PhoneNumberStatusUpdateRequestSchema.infer

export const ContactResponseSchema = type({
  input: type('string').describe('Input phone number'),
  'wa_id?': type('string').describe('WhatsApp ID'),
})

export type ContactResponse = typeof ContactResponseSchema.infer

export const MessageResponseItemSchema = type({ id: type('string').describe('Message ID') })

export type MessageResponseItem = typeof MessageResponseItemSchema.infer

export const MessageResponseSchema = type({
  messaging_product: type("'whatsapp'").describe('Messaging service'),
  contacts: type(ContactResponseSchema).array().describe('Contact information'),
  messages: type(MessageResponseItemSchema).array().describe('Message information'),
}).describe('Response from sending a message')

export type MessageResponse = typeof MessageResponseSchema.infer

export const SuccessResponseSchema = type({
  success: type('boolean').describe('Operation success status'),
}).describe('Generic success response')

export type SuccessResponse = typeof SuccessResponseSchema.infer

export const GraphAPIError4Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError4 = typeof GraphAPIError4Schema.infer

export const DeregisterResponseSchema = type({
  success: type('boolean').describe('Indicates whether the deregistration was successful'),
}).describe('Response indicating successful phone number deregistration')

export type DeregisterResponse = typeof DeregisterResponseSchema.infer

export const GraphAPIError5Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError5 = typeof GraphAPIError5Schema.infer

export const WhatsAppMessageDeliveryStatusSchema = type(
  "'SENT' | 'DELIVERED' | 'READ' | 'FAILED' | 'DELETED'",
).describe('Message delivery status')

export type WhatsAppMessageDeliveryStatus = typeof WhatsAppMessageDeliveryStatusSchema.infer

export const WebhookUpdateStateSchema = type(
  "'PENDING' | 'DELIVERED' | 'FAILED' | 'RETRYING'",
).describe('State of webhook update delivery')

export type WebhookUpdateState = typeof WebhookUpdateStateSchema.infer

export const MessageDeliveryStatusEventSchema = type({
  id: type('string').describe('Unique identifier for the delivery status event'),
  delivery_status: WhatsAppMessageDeliveryStatusSchema,
  'webhook_update_state?': WebhookUpdateStateSchema,
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp when the delivery status event occurred'),
  'application?': type({
    'id?': type('string').describe('Application ID that processed the event'),
  }).describe('Application information for the event'),
  'webhook_uri?': type('string.url').describe('Webhook URI where the event was delivered'),
  'error_description?': type('string').describe('Error description if the delivery failed'),
}).describe('Message delivery status event occurrence')

export type MessageDeliveryStatusEvent = typeof MessageDeliveryStatusEventSchema.infer

export const PaginationInfoSchema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor for the previous page of results'),
    'after?': type('string').describe('Cursor for the next page of results'),
  }).describe('Pagination cursors for navigation'),
  'previous?': type('string.url').describe('URL for the previous page of results'),
  'next?': type('string.url').describe('URL for the next page of results'),
}).describe('Pagination information for navigating through results')

export type PaginationInfo = typeof PaginationInfoSchema.infer

export const WhatsAppMessageHistorySchema = type({
  id: type('string').describe('Unique identifier for the message history entry'),
  message_id: type('string').describe('WhatsApp message ID (WAMID) for the message'),
  'events?': type({
    'data?': type(MessageDeliveryStatusEventSchema)
      .array()
      .describe('Array of delivery status events'),
    'paging?': PaginationInfoSchema,
  }).describe('Message delivery status events and occurrences'),
}).describe('WhatsApp message history entry with delivery status information')

export type WhatsAppMessageHistory = typeof WhatsAppMessageHistorySchema.infer

export const MessageHistoryResponseSchema = type({
  'data?': type(WhatsAppMessageHistorySchema).array().describe('Array of message history entries'),
  'paging?': PaginationInfoSchema,
}).describe('Paginated response containing message history entries')

export type MessageHistoryResponse = typeof MessageHistoryResponseSchema.infer

export const WhatsAppBusinessAccountBackupSchema = type({
  'password?': type('string').describe('Backup password for account migration'),
  'data?': type('string').describe('Encrypted backup data for account migration'),
}).describe('Backup data for migrating existing WhatsApp Business accounts')

export type WhatsAppBusinessAccountBackup = typeof WhatsAppBusinessAccountBackupSchema.infer

export const WhatsAppDataLocalizationRegionSchema = type(
  "'AE' | 'AU' | 'BH' | 'BR' | 'CA' | 'CH' | 'DE' | 'GB' | 'ID' | 'IN' | 'JP' | 'KR' | 'SG' | 'ZA'",
).describe('Data localization region for message storage (deprecated in v21+)')

export type WhatsAppDataLocalizationRegion = typeof WhatsAppDataLocalizationRegionSchema.infer

export const WhatsAppBusinessPhoneNumberRegistrationRequestSchema = type({
  messaging_product: type("'whatsapp'").describe(
    "Must be 'whatsapp' to indicate WhatsApp Business messaging product",
  ),
  pin: type('string')
    .and(/^[0-9]{6}$/)
    .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
    .describe('6-digit PIN for two-step verification setup'),
  'backup?': WhatsAppBusinessAccountBackupSchema,
  'data_localization_region?': WhatsAppDataLocalizationRegionSchema,
  'meta_store_retention_minutes?': type('number.integer >= 60 & number.integer <= 60').describe(
    'Message retention period in minutes (deprecated in v21+)',
  ),
}).describe('Request payload for registering a WhatsApp Business phone number')

export type WhatsAppBusinessPhoneNumberRegistrationRequest =
  typeof WhatsAppBusinessPhoneNumberRegistrationRequestSchema.infer

export const WhatsAppBusinessPhoneNumberRegistrationResponseSchema = type({
  success: type('boolean').describe('Indicates whether the registration was successful'),
}).describe('Response from phone number registration request')

export type WhatsAppBusinessPhoneNumberRegistrationResponse =
  typeof WhatsAppBusinessPhoneNumberRegistrationResponseSchema.infer

export const GraphAPIError6Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError6 = typeof GraphAPIError6Schema.infer

export const RequestCodeRequestSchema = type({
  code_method: type("'SMS' | 'VOICE'").describe('Method for receiving the verification code'),
  language: type('string')
    .and(/^[a-z]{2}_[A-Z]{2}$/)
    .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))
    .describe('Language locale for the verification message'),
}).describe('Request body for requesting a verification code')

export type RequestCodeRequest = typeof RequestCodeRequestSchema.infer

export const RequestCodeResponseSchema = type({
  success: type('boolean').describe(
    'Indicates whether the verification code request was successful',
  ),
}).describe('Response after successfully requesting a verification code')

export type RequestCodeResponse = typeof RequestCodeResponseSchema.infer

export const CallingSettingsRequestSchema = type({ calling: CallingSettingsSchema })

export type CallingSettingsRequest = typeof CallingSettingsRequestSchema.infer

export const VideoSettingsSchema = type({
  status: type("'enabled' | 'disabled'").describe('Enable or disable video calling'),
})

export type VideoSettings = typeof VideoSettingsSchema.infer

export const SipSettingsSchema = type({
  status: type("'enabled' | 'disabled'").describe('Enable or disable SIP calling'),
})

export type SipSettings = typeof SipSettingsSchema.infer

export const CallingSettings1Schema = type({
  status: type("'enabled' | 'disabled'").describe('Enable or disable calling feature'),
  'call_icon_visibility?': type("'visible' | 'hidden'").describe(
    'Control visibility of the call icon',
  ),
  'video?': VideoSettingsSchema,
  'sip?': SipSettingsSchema,
  'srtp_key_exchange_protocol?': type("'DTLS-SRTP' | 'SDES-SRTP'").describe(
    'SRTP key exchange protocol',
  ),
})

export type CallingSettings1 = typeof CallingSettings1Schema.infer

export const UserIdentityChangeSettingsSchema = type({
  enabled: type('boolean').describe('Enable or disable user identity change notifications'),
})

export type UserIdentityChangeSettings = typeof UserIdentityChangeSettingsSchema.infer

export const UserIdentityChangeSettingsRequestSchema = type({
  user_identity_change: UserIdentityChangeSettingsSchema,
})

export type UserIdentityChangeSettingsRequest = typeof UserIdentityChangeSettingsRequestSchema.infer

export const PayloadEncryptionSettingsSchema = type({
  status: type("'enabled' | 'disabled'").describe('Enable or disable payload encryption'),
  'client_encryption_key?': type('string').describe(
    'Base64-encoded public key for payload encryption\n(required when enabling encryption)\n',
  ),
})

export type PayloadEncryptionSettings = typeof PayloadEncryptionSettingsSchema.infer

export const PayloadEncryptionSettingsRequestSchema = type({
  payload_encryption: PayloadEncryptionSettingsSchema,
})

export type PayloadEncryptionSettingsRequest = typeof PayloadEncryptionSettingsRequestSchema.infer

export const StorageConfigurationSettingsSchema = type({
  enabled: type('boolean').describe('Enable or disable custom storage configuration'),
  'region?': type('string').describe('Data storage region'),
})

export type StorageConfigurationSettings = typeof StorageConfigurationSettingsSchema.infer

export const StorageConfigurationSettingsRequestSchema = type({
  storage_configuration: StorageConfigurationSettingsSchema,
})

export type StorageConfigurationSettingsRequest =
  typeof StorageConfigurationSettingsRequestSchema.infer

export const CallHoursSettingsSchema = type({
  status: type("'enabled' | 'disabled'").describe('Call hours feature status'),
  'timezone?': type('string').describe('Timezone for call hours'),
  'day_of_week_start?': type('string').describe('Start day of the week'),
})

export type CallHoursSettings = typeof CallHoursSettingsSchema.infer

export const CallIconsSettingsSchema = type({
  'restrict_to_user_countries?': type('string[]').describe(
    'List of countries where call icons are restricted',
  ),
})

export type CallIconsSettings = typeof CallIconsSettingsSchema.infer

export const SipServerInfoSchema = type({
  app_id: type('string').describe('Application ID for SIP server'),
  hostname: type('string').describe('SIP server hostname'),
  'port?': type('number.integer').describe('SIP server port (optional)'),
  'password?': type('string').describe(
    'SIP password (only included when include_sip_credentials=true)',
  ),
})

export type SipServerInfo = typeof SipServerInfoSchema.infer

export const SipSettingsResponseSchema = type({
  status: type("'enabled' | 'disabled'").describe('SIP calling status'),
  'servers?': type(SipServerInfoSchema).array().describe('SIP server configuration'),
})

export type SipSettingsResponse = typeof SipSettingsResponseSchema.infer

export const VideoSettingsResponseSchema = type({
  status: type("'enabled' | 'disabled'").describe('Video calling status'),
})

export type VideoSettingsResponse = typeof VideoSettingsResponseSchema.infer

export const AudioSettingsResponseSchema = type({
  'status?': type("'enabled' | 'disabled'").describe('Audio calling status'),
})

export type AudioSettingsResponse = typeof AudioSettingsResponseSchema.infer

export const CallingRestrictionsResponseSchema = type({
  'restrictions?': type(
    type({
      'type?': type('string').describe('Type of restriction'),
      'expiration?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Expiration timestamp for the restriction'),
    }),
  ).array(),
})

export type CallingRestrictionsResponse = typeof CallingRestrictionsResponseSchema.infer

export const CallingSettingsResponseSchema = type({
  status: type("'enabled' | 'disabled'").describe('Current calling feature status'),
  call_icon_visibility: type("'visible' | 'hidden'").describe(
    'Current call icon visibility setting',
  ),
  ip_addresses: type({ default: type('string[]').describe('Default IP addresses for calling') }),
  callback_permission_status: type("'enabled' | 'disabled'").describe('Callback permission status'),
  'srtp_key_exchange_protocol?': type("'DTLS-SRTP' | 'SDES-SRTP'").describe(
    'SRTP key exchange protocol (optional)',
  ),
  'call_hours?': CallHoursSettingsSchema,
  'call_icons?': CallIconsSettingsSchema,
  'sip?': SipSettingsResponseSchema,
  'video?': VideoSettingsResponseSchema,
  'audio?': AudioSettingsResponseSchema,
  'restrictions?': CallingRestrictionsResponseSchema,
})

export type CallingSettingsResponse = typeof CallingSettingsResponseSchema.infer

export const PayloadEncryptionSettingsResponseSchema = type({
  status: type("'enabled' | 'disabled'").describe('Payload encryption status'),
  'client_encryption_key_fingerprint?': type('string').describe(
    'Client encryption key fingerprint (when encryption is enabled)',
  ),
  'cloud_encryption_key?': type('string').describe(
    'Cloud encryption key (when encryption is enabled)',
  ),
})

export type PayloadEncryptionSettingsResponse = typeof PayloadEncryptionSettingsResponseSchema.infer

export const StorageConfigurationSettingsResponseSchema = type({
  status: type("'default' | 'in_country_storage_enabled'").describe(
    'Data storage configuration status',
  ),
  'data_localization_region?': type('string').describe(
    'Data localization region (when in-country storage is enabled)',
  ),
})

export type StorageConfigurationSettingsResponse =
  typeof StorageConfigurationSettingsResponseSchema.infer

export const PhoneNumberSettingsResponseSchema = type({
  calling: CallingSettingsResponseSchema,
  'payload_encryption?': PayloadEncryptionSettingsResponseSchema,
  storage_configuration: StorageConfigurationSettingsResponseSchema,
})

export type PhoneNumberSettingsResponse = typeof PhoneNumberSettingsResponseSchema.infer

export const VerifyCodeRequest1Schema = type({
  code: type('string')
    .and(/^[0-9]{6}$/)
    .describe('The verification code received via SMS or voice call'),
}).describe('Request payload for phone number verification code verification')

export type VerifyCodeRequest1 = typeof VerifyCodeRequest1Schema.infer

export const VerifyCodeResponseSchema = type({
  success: type('boolean').describe(
    'Indicates whether the verification code was successfully verified',
  ),
  'id?': type('string').describe('The phone number ID that was verified'),
}).describe('Response from phone number verification code verification')

export type VerifyCodeResponse = typeof VerifyCodeResponseSchema.infer

export const GraphAPIError7Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError7 = typeof GraphAPIError7Schema.infer

export const BusinessPublicKeyVerificationStatusSchema = type("'VALID' | 'MISMATCH'").describe(
  'Status of business public key signature verification',
)

export type BusinessPublicKeyVerificationStatus =
  typeof BusinessPublicKeyVerificationStatusSchema.infer

export const WhatsAppBusinessEncryptionInfoSchema = type({
  business_public_key: type('string').describe(
    'The business public key used for encrypting message payloads.\nThis key is used to encrypt data channel requests and responses.\n',
  ),
  business_public_key_signature_status: BusinessPublicKeyVerificationStatusSchema,
}).describe('Business encryption public key information and verification status')

export type WhatsAppBusinessEncryptionInfo = typeof WhatsAppBusinessEncryptionInfoSchema.infer

export const WhatsAppBusinessEncryptionUploadRequestSchema = type({
  business_public_key: type('string').describe(
    'The business public key in PEM format to be uploaded and signed.\nMust be a valid RSA public key that will be used for payload encryption.\n',
  ),
}).describe('Request payload for uploading business public key')

export type WhatsAppBusinessEncryptionUploadRequest =
  typeof WhatsAppBusinessEncryptionUploadRequestSchema.infer

export const WhatsAppBusinessEncryptionUploadResponseSchema = type({
  success: type('boolean').describe(
    'Indicates whether the public key was successfully uploaded and signed',
  ),
}).describe('Response after successful public key upload')

export type WhatsAppBusinessEncryptionUploadResponse =
  typeof WhatsAppBusinessEncryptionUploadResponseSchema.infer

export const GraphAPIError8Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError8 = typeof GraphAPIError8Schema.infer

export const WhatsAppBusinessVerticalSchema = type
  .enumerated(
    'OTHER',
    'AUTO',
    'BEAUTY',
    'APPAREL',
    'EDU',
    'ENTERTAIN',
    'EVENT_PLAN',
    'FINANCE',
    'GROCERY',
    'GOVT',
    'HOTEL',
    'HEALTH',
    'NONPROFIT',
    'PROF_SERVICES',
    'RETAIL',
    'TRAVEL',
    'RESTAURANT',
    'ALCOHOL',
    'ONLINE_GAMBLING',
    'PHYSICAL_GAMBLING',
    'OTC_DRUGS',
  )
  .describe('The industry type of the business')

export type WhatsAppBusinessVertical = typeof WhatsAppBusinessVerticalSchema.infer

export const WhatsAppBusinessProfileSchema = type({
  messaging_product: type("'whatsapp'").describe('The messaging service used for the request'),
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
  'profile_picture_url?': type('string.url').describe('URL of the business profile picture'),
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
}).describe('WhatsApp Business Profile information and settings')

export type WhatsAppBusinessProfile = typeof WhatsAppBusinessProfileSchema.infer

export const WhatsAppBusinessProfileUpdateRequestSchema = type({
  messaging_product: type("'whatsapp'").describe('The messaging service used for the request'),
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
}).describe('Request payload for updating WhatsApp Business Profile')

export type WhatsAppBusinessProfileUpdateRequest =
  typeof WhatsAppBusinessProfileUpdateRequestSchema.infer

export const WhatsAppBusinessProfileResponseSchema = type({
  'data?': type(type({ 'business_profile?': WhatsAppBusinessProfileSchema })).array(),
}).describe('Response containing business profile information')

export type WhatsAppBusinessProfileResponse = typeof WhatsAppBusinessProfileResponseSchema.infer

export const WhatsAppBusinessProfileUpdateResponseSchema = type({
  'success?': type('boolean').describe('Indicates whether the update was successful'),
}).describe('Response after updating business profile')

export type WhatsAppBusinessProfileUpdateResponse =
  typeof WhatsAppBusinessProfileUpdateResponseSchema.infer

export const GrievanceOfficerDetailsSchema = type({
  'name?': type('string').describe('Full name of the grievance officer'),
  'email?': type('string.email').describe('Email address for grievance officer contact'),
  'mobile_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .describe('Mobile phone number for grievance officer (with country code)'),
  'landline_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .describe('Landline phone number for grievance officer (with country code)'),
}).describe('Contact information for the designated grievance officer')

export type GrievanceOfficerDetails = typeof GrievanceOfficerDetailsSchema.infer

export const CustomerCareDetailsSchema = type({
  'email?': type('string.email').describe('Email address for customer care contact'),
  'mobile_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .describe('Mobile phone number for customer care (with country code)'),
  'landline_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .describe('Landline phone number for customer care (with country code)'),
}).describe('Contact information for customer care and support')

export type CustomerCareDetails = typeof CustomerCareDetailsSchema.infer

export const BusinessComplianceInfoSchema = type({
  whatsapp_business_account_id: type('string').describe(
    'Unique identifier for the WhatsApp Business Account',
  ),
  'messaging_product?': type("'whatsapp'").describe(
    "Messaging product identifier, always 'whatsapp' for WhatsApp Business",
  ),
  'entity_name?': type('string').describe('Legal name of the business entity'),
  'entity_type?': type('string').describe(
    'Type of business entity (e.g., Partnership, Private Limited Company, etc.)',
  ),
  'entity_type_custom?': type('string').describe(
    "Custom entity type description when standard types don't apply",
  ),
  'is_registered?': type('boolean').describe(
    'Whether the business entity is officially registered with regulatory authorities',
  ),
  'grievance_officer_details?': GrievanceOfficerDetailsSchema,
  'customer_care_details?': CustomerCareDetailsSchema,
}).describe('WhatsApp Business Account compliance information and regulatory details')

export type BusinessComplianceInfo = typeof BusinessComplianceInfoSchema.infer

export const BusinessEntityTypeSchema = type(
  "'LIMITED_LIABILITY_PARTNERSHIP' | 'SOLE_PROPRIETORSHIP' | 'PARTNERSHIP' | 'PUBLIC_COMPANY' | 'PRIVATE_COMPANY' | 'OTHER'",
).describe('Type of business entity for compliance purposes')

export type BusinessEntityType = typeof BusinessEntityTypeSchema.infer

export const GrievanceOfficerUpdateDetailsSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Full name of the grievance officer'),
  email: type('string.email')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Email address for grievance officer contact'),
  'mobile_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Mobile phone number for grievance officer (with country code)'),
  'landline_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Landline phone number for grievance officer (with country code)'),
}).describe('Contact information for the designated grievance officer')

export type GrievanceOfficerUpdateDetails = typeof GrievanceOfficerUpdateDetailsSchema.infer

export const CustomerCareUpdateDetailsSchema = type({
  email: type('string.email')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Email address for customer care contact'),
  'mobile_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Mobile phone number for customer care (with country code)'),
  'landline_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Landline phone number for customer care (with country code)'),
}).describe('Contact information for customer care and support')

export type CustomerCareUpdateDetails = typeof CustomerCareUpdateDetailsSchema.infer

export const BusinessComplianceInfoUpdateRequestSchema = type({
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
}).describe('Request object for updating WhatsApp Business Account compliance information')

export type BusinessComplianceInfoUpdateRequest =
  typeof BusinessComplianceInfoUpdateRequestSchema.infer

export const ErrorSchema = type({
  'code?': type('number.integer').describe('Error code'),
  'message?': type('string').describe('Error message'),
  'title?': type('string').describe('Error title'),
  'error_data?': type({ 'details?': type('string').describe('Error details') }),
})

export type Error = typeof ErrorSchema.infer

export const GroupInfoSchema = type({
  'id?': type('string').describe('Group ID'),
  'messaging_product?': 'string',
  'join_approval_mode?': type("'approval_required' | 'auto_approve'").describe(
    'Join approval mode for the group',
  ),
  'subject?': type('string').describe('Group subject'),
  'description?': type('string').describe('Group description'),
  'suspended?': type('boolean').describe(
    'Returns true if the group has been suspended by WhatsApp',
  ),
  'creation_timestamp?': type('number.integer').describe(
    'UNIX timestamp in seconds at which the group was created',
  ),
  'participants?': type(type({ 'wa_id?': type('string').describe('WhatsApp user ID') }))
    .array()
    .describe('List of participants in the group'),
  'total_participant_count?': type('number.integer').describe(
    'Total number of participants in the group, excluding your business',
  ),
})

export type GroupInfo = typeof GroupInfoSchema.infer

export const WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema = type({
  id: type('string').describe('Unique identifier for the message delivery status occurrence'),
  delivery_status: WhatsAppMessageDeliveryStatusSchema,
  'error_description?': type('string').describe(
    'Error description if the delivery encountered an error',
  ),
  occurrence_timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp when the delivery status occurrence happened'),
  'status_timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp when the status was recorded'),
  'application?': ApplicationNodeSchema,
}).describe('Message delivery status occurrence with detailed event information')

export type WhatsAppBusinessMessageDeliveryStatusOccurrence =
  typeof WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema.infer

export const WhatsAppMessageHistoryEventsEdgeSchema = type({
  'cursor?': type('string').describe('Pagination cursor for this edge'),
  node: WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema,
}).describe('Edge containing message delivery status occurrence with pagination cursor')

export type WhatsAppMessageHistoryEventsEdge = typeof WhatsAppMessageHistoryEventsEdgeSchema.infer

export const WhatsAppMessageDeliveryStatus1Schema = type(
  "'ACCEPTED' | 'DELIVERED' | 'ERROR' | 'READ' | 'SENT'",
).describe('Message delivery status')

export type WhatsAppMessageDeliveryStatus1 = typeof WhatsAppMessageDeliveryStatus1Schema.infer

export const ApplicationNode1Schema = type({
  'id?': type('string').describe('Unique identifier for the Meta application'),
  'name?': type('string').describe('Name of the Meta application'),
}).describe('Meta application that processed the delivery status event')

export type ApplicationNode1 = typeof ApplicationNode1Schema.infer

export const MessageHistoryEventsResponseSchema = type({
  'data?': type(WhatsAppMessageHistoryEventsEdgeSchema)
    .array()
    .describe('Array of message history event edges'),
  'paging?': PaginationInfoSchema,
}).describe('Paginated response containing message history events')

export type MessageHistoryEventsResponse = typeof MessageHistoryEventsResponseSchema.infer

export const PaginationInfo1Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor for the previous page of results'),
    'after?': type('string').describe('Cursor for the next page of results'),
  }).describe('Pagination cursors for navigation'),
  'previous?': type('string.url').describe('URL for the previous page of results'),
  'next?': type('string.url').describe('URL for the next page of results'),
}).describe('Pagination information for navigating through results')

export type PaginationInfo1 = typeof PaginationInfo1Schema.infer

export const WhatsAppBusinessAccountMigrationStatusSchema = type(
  "'ACCEPTED' | 'COMPLETED' | 'INITIATED' | 'REJECTED'",
).describe('Current status of the WhatsApp Business Account migration intent')

export type WhatsAppBusinessAccountMigrationStatus =
  typeof WhatsAppBusinessAccountMigrationStatusSchema.infer

export const WhatsAppBusinessAccountMigrationIntentSchema = type({
  id: type('string').describe('Unique identifier for the migration intent'),
  status: WhatsAppBusinessAccountMigrationStatusSchema,
}).describe('WhatsApp Business Account migration intent details and status')

export type WhatsAppBusinessAccountMigrationIntent =
  typeof WhatsAppBusinessAccountMigrationIntentSchema.infer

export const PreVerifiedPhoneNumberValidationSchema = type({
  'id?': type('string').describe('Unique identifier for the pre-verified phone number'),
  'country_prefix?': type('number.integer >= 1 & number.integer <= 999').describe(
    'Country code prefix for the phone number',
  ),
  'display_phone_number?': type('string').describe('Formatted display version of the phone number'),
  'error_msg?': type('string').describe('Error message if validation failed'),
  is_input_id_valid: type('boolean').describe('Whether the provided phone number ID is valid'),
}).describe('Pre-verified phone number validation details and status')

export type PreVerifiedPhoneNumberValidation = typeof PreVerifiedPhoneNumberValidationSchema.infer

export const BusinessPartnerSchema = type({
  id: type('string').describe('Unique identifier for the partner business'),
  name: type('string').describe('Name of the partner business'),
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp when the business was created'),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp when the business was last updated'),
  'verification_status?': type("'not_verified' | 'pending' | 'verified'").describe(
    'Business verification status',
  ),
  'primary_page?': type('string').describe('Primary Facebook Page ID associated with the business'),
  'timezone_id?': type('number.integer').describe('Timezone identifier for the business location'),
  'two_factor_type?': type("'none' | 'admin_required'").describe(
    'Two-factor authentication method configured for the business',
  ),
}).describe('Business entity that has partner access to the pre-verified phone number')

export type BusinessPartner = typeof BusinessPartnerSchema.infer

export const WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema = type({
  data: type(BusinessPartnerSchema)
    .array()
    .describe('List of partner businesses with access to the pre-verified phone number'),
  'paging?': CursorPagingSchema,
}).describe('Response containing partner businesses for a pre-verified phone number')

export type WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponse =
  typeof WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema.infer

export const CursorPaging5Schema = type({
  'cursors?': type({
    'before?': type('string').describe(
      'Cursor pointing to the start of the page of data that has been returned',
    ),
    'after?': type('string').describe(
      'Cursor pointing to the end of the page of data that has been returned',
    ),
  }),
  'next?': type('string').describe('Graph API endpoint URL for the next page of results'),
  'previous?': type('string').describe('Graph API endpoint URL for the previous page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging5 = typeof CursorPaging5Schema.infer

export const PhoneVerificationMethodCodeSchema = type("'SMS' | 'VOICE'").describe(
  'Method for receiving the verification code',
)

export type PhoneVerificationMethodCode = typeof PhoneVerificationMethodCodeSchema.infer

export const RequestCodeRequest1Schema = type({
  code_method: PhoneVerificationMethodCodeSchema,
  language: type('string').describe(
    'Language/locale code for the verification message. Must be a valid locale identifier.\nThe verification message will be sent in this language if supported.\nSupports various formats including xx_XX, xx-XX, and extended locale codes.\n',
  ),
}).describe('Request body for requesting verification code')

export type RequestCodeRequest1 = typeof RequestCodeRequest1Schema.infer

export const RequestCodeResponse1Schema = type({
  success: type('boolean').describe(
    'Indicates whether the verification code request was successful',
  ),
}).describe('Response after successfully requesting verification code')

export type RequestCodeResponse1 = typeof RequestCodeResponse1Schema.infer

export const VerifyCodeRequest2Schema = type({
  code: type('string')
    .and(/^[0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
    .describe(
      'The numeric verification code received via SMS or voice call.\nThis code is provided after calling the request_code endpoint.\n',
    ),
}).describe('Request payload for verifying OTP code')

export type VerifyCodeRequest2 = typeof VerifyCodeRequest2Schema.infer

export const VerifyCodeResponse1Schema = type({
  success: type('boolean').describe('Indicates whether the code verification was successful'),
}).describe('Response indicating successful code verification')

export type VerifyCodeResponse1 = typeof VerifyCodeResponse1Schema.infer

export const GraphAPIError9Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError9 = typeof GraphAPIError9Schema.infer

export const WhatsAppBusinessSolutionAccessTokenSchema = type({
  access_token: type('string').describe(
    'Granular BISU access token for accessing customer business resources',
  ),
  expires_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp indicating when the access token expires'),
}).describe('Granular BISU access token response for Multi-Partner Solution partners')

export type WhatsAppBusinessSolutionAccessToken =
  typeof WhatsAppBusinessSolutionAccessTokenSchema.infer

export const WhatsAppBusinessSolution1Schema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Solution'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
    .describe('Human-readable name for the solution (UGC text, 2-75 characters)'),
  status: WhatsAppBusinessSolutionStatusSchema,
  status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
  'owner_permissions?': type(WhatsAppBusinessAccountPermissionTaskSchema)
    .array()
    .describe('Array of permissions granted to the solution owner'),
}).describe('WhatsApp Business Multi-Partner Solution object with core node fields only')

export type WhatsAppBusinessSolution1 = typeof WhatsAppBusinessSolution1Schema.infer

export const WhatsAppBusinessSolutionStatus1Schema = type(
  "'DRAFT' | 'INITIATED' | 'ACTIVE' | 'REJECTED' | 'DEACTIVATED' | 'PENDING_DEACTIVATION'",
).describe('Current status of the WhatsApp Business Solution')

export type WhatsAppBusinessSolutionStatus1 = typeof WhatsAppBusinessSolutionStatus1Schema.infer

export const WhatsAppBusinessSolutionPendingStatus1Schema = type(
  "'PENDING_ACTIVATION' | 'PENDING_DEACTIVATION' | 'NONE'",
).describe('Status of any pending requests for the solution')

export type WhatsAppBusinessSolutionPendingStatus1 =
  typeof WhatsAppBusinessSolutionPendingStatus1Schema.infer

export const GraphAPIError10Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type("'OAuthException' | 'GraphMethodException' | 'GraphAPIException'").describe(
      'Error type classification',
    ),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode'),
    'fbtrace_id?': type('string').describe('Internal trace ID for debugging'),
    'is_transient?': type('boolean').describe('Whether this error might be resolved by retrying'),
    'error_user_title?': type('string').describe('User-friendly error title'),
    'error_user_msg?': type('string').describe('User-friendly error message'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError10 = typeof GraphAPIError10Schema.infer

export const WhatsAppBusinessSolutionAcceptRequestSchema = type({
  partner_app_id: type('string')
    .and(/^[0-9]+$/)
    .describe(
      'ID of the partner application accepting the solution invitation.\nThis must match the app ID that received the original invitation.\n',
    ),
  'log_session_id?': type('string').describe(
    'Optional session identifier for logging and debugging purposes.\nUsed to track the acceptance flow across multiple API calls.\n',
  ),
}).describe('Request payload for accepting a Multi-Partner Solution invitation')

export type WhatsAppBusinessSolutionAcceptRequest =
  typeof WhatsAppBusinessSolutionAcceptRequestSchema.infer

export const WhatsAppBusinessSolutionPartnerStatusSchema = type(
  "'DRAFT' | 'INITIATED' | 'NOTIFICATION_SENT' | 'ACCEPTED' | 'REJECTED' | 'DEACTIVATED'",
).describe("Current status of the partner's participation in the Multi-Partner Solution")

export type WhatsAppBusinessSolutionPartnerStatus =
  typeof WhatsAppBusinessSolutionPartnerStatusSchema.infer

export const WhatsAppBusinessSolutionAcceptResponseSchema = type({
  solution_id: type('string').describe('ID of the Multi-Partner Solution that was accepted'),
  partner_status: WhatsAppBusinessSolutionPartnerStatusSchema,
  success: type('boolean').describe('Indicates whether the acceptance was successful'),
  'message?': type('string').describe('Human-readable confirmation message'),
  'update_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the acceptance was processed'),
}).describe('Successful response confirming solution acceptance')

export type WhatsAppBusinessSolutionAcceptResponse =
  typeof WhatsAppBusinessSolutionAcceptResponseSchema.infer

export const WhatsAppBusinessSolution2Schema = type({
  id: type('string').describe('Unique identifier for the Multi-Partner Solution'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
    .describe('Human-readable name of the Multi-Partner Solution'),
  status: WhatsAppBusinessSolutionStatusSchema,
  status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
  'owner_app?': ApplicationNodeSchema,
  'owner_permissions?': type(WhatsAppBusinessAccountPermissionTaskSchema)
    .array()
    .describe('List of WhatsApp Business Account permissions granted to the solution owner'),
}).describe('Multi-Partner Solution details after rejecting deactivation request')

export type WhatsAppBusinessSolution2 = typeof WhatsAppBusinessSolution2Schema.infer

export const GraphAPIError11Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error type classification'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError11 = typeof GraphAPIError11Schema.infer

export const SolutionRejectRequestSchema = type({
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
}).describe('Request payload for rejecting a Multi-Partner Solution request')

export type SolutionRejectRequest = typeof SolutionRejectRequestSchema.infer

export const SolutionRejectResponseSchema = type({
  success: type('boolean').describe('Indicates whether the rejection was successful'),
  solution_id: type('string').describe('The ID of the Multi-Partner Solution'),
  rejected_request_type: type("'PARTNERSHIP_REQUEST' | 'DEACTIVATION_REQUEST'").describe(
    'Type of request that was rejected',
  ),
  'rejection_timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp when the rejection was processed'),
  'partner_app_id?': type('string').describe(
    'App ID of the partner whose request was rejected (for partnership rejections)',
  ),
}).describe('Successful response for solution rejection operation')

export type SolutionRejectResponse = typeof SolutionRejectResponseSchema.infer

export const WhatsAppBusinessSolutionDeactivationRequestSchema = type({
  'reason?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Optional reason for the deactivation request'),
}).describe('Request payload for sending a Multi-Partner Solution deactivation request')

export type WhatsAppBusinessSolutionDeactivationRequest =
  typeof WhatsAppBusinessSolutionDeactivationRequestSchema.infer

export const WhatsAppBusinessSolutionDeactivationResponseSchema = type({
  success: type('boolean').describe(
    'Indicates whether the deactivation request was successfully submitted',
  ),
  message: type('string').describe('Human-readable message describing the result'),
  'request_id?': type('string').describe('Unique identifier for tracking the deactivation request'),
}).describe('Successful response for deactivation request submission')

export type WhatsAppBusinessSolutionDeactivationResponse =
  typeof WhatsAppBusinessSolutionDeactivationResponseSchema.infer

export const WhatsAppBusinessAccountStatusSchema = type(
  "'ACTIVE' | 'PENDING' | 'RESTRICTED' | 'DISABLED'",
).describe('Current status of the WhatsApp Business Account')

export type WhatsAppBusinessAccountStatus = typeof WhatsAppBusinessAccountStatusSchema.infer

export const WhatsAppBusinessAccountPermissionSchema = type(
  "'MANAGE' | 'DEVELOP' | 'MANAGE_TEMPLATES' | 'MANAGE_PHONE' | 'VIEW_COST' | 'MANAGE_EXTENSIONS' | 'VIEW_PHONE_ASSETS' | 'MANAGE_PHONE_ASSETS' | 'VIEW_TEMPLATES' | 'VIEW_INSIGHTS' | 'RECEIVE_INCOMING_MESSAGES' | 'MANAGE_BILLING' | 'MANAGE_USERS' | 'MESSAGING' | 'FULL_CONTROL'",
).describe('Permission level for WhatsApp Business Account access')

export type WhatsAppBusinessAccountPermission = typeof WhatsAppBusinessAccountPermissionSchema.infer

export const AssignedWhatsAppBusinessAccountSchema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Account'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Display name of the WhatsApp Business Account'),
  status: WhatsAppBusinessAccountStatusSchema,
  'assignment_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when the account was assigned to the user'),
  'permissions?': type(WhatsAppBusinessAccountPermissionSchema)
    .array()
    .describe('List of permissions granted to the user for this account'),
  'business_id?': type('string').describe('Business ID that owns this WhatsApp Business Account'),
  'phone_numbers?': type(PhoneNumberInfoSchema)
    .array()
    .describe('Phone numbers associated with this WhatsApp Business Account'),
}).describe('WhatsApp Business Account assigned to a user')

export type AssignedWhatsAppBusinessAccount = typeof AssignedWhatsAppBusinessAccountSchema.infer

export const PhoneNumberInfo1Schema = type({
  'id?': type('string').describe('Phone number ID'),
  'display_phone_number?': type('string').describe('Formatted phone number for display'),
  'verified_name?': type('string').describe('Verified business name for this phone number'),
  'status?': type("'CONNECTED' | 'DISCONNECTED' | 'MIGRATED' | 'PENDING' | 'DELETED'").describe(
    'Status of the phone number',
  ),
}).describe('Phone number information for WhatsApp Business Account')

export type PhoneNumberInfo1 = typeof PhoneNumberInfo1Schema.infer

export const AssignedAccountsResponseSchema = type({
  data: type(AssignedWhatsAppBusinessAccountSchema)
    .array()
    .describe('List of assigned WhatsApp Business Accounts'),
  'paging?': PagingInfoSchema,
}).describe('Response containing assigned WhatsApp Business Accounts')

export type AssignedAccountsResponse = typeof AssignedAccountsResponseSchema.infer

export const PagingInfo1Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor for the previous page'),
    'after?': type('string').describe('Cursor for the next page'),
  }),
  'next?': type('string').describe('URL for the next page of results'),
  'previous?': type('string').describe('URL for the previous page of results'),
}).describe('Pagination information for the response')

export type PagingInfo1 = typeof PagingInfo1Schema.infer

export const WhatsAppAccountNumberStatusSchema = type(
  "'CONNECTED' | 'DISCONNECTED' | 'UNVERIFIED' | 'PENDING' | 'FLAGGED' | 'RESTRICTED'",
).describe('Current status of the WhatsApp Account Number')

export type WhatsAppAccountNumberStatus = typeof WhatsAppAccountNumberStatusSchema.infer

export const WhatsAppPhoneNumberQualityRatingSchema = type(
  "'GREEN' | 'YELLOW' | 'RED' | 'NA'",
).describe('Quality rating based on message delivery and user feedback')

export type WhatsAppPhoneNumberQualityRating = typeof WhatsAppPhoneNumberQualityRatingSchema.infer

export const WhatsAppCodeVerificationStatusSchema = type("'VERIFIED' | 'UNVERIFIED'").describe(
  'Two-step verification status for the phone number',
)

export type WhatsAppCodeVerificationStatus = typeof WhatsAppCodeVerificationStatusSchema.infer

export const WhatsAppDisplayNameStatusSchema = type(
  "'APPROVED' | 'AVAILABLE_WITHOUT_REVIEW' | 'DECLINED' | 'EXPIRED' | 'PENDING_REVIEW' | 'NONE'",
).describe('Status of the display name associated with the phone number')

export type WhatsAppDisplayNameStatus = typeof WhatsAppDisplayNameStatusSchema.infer

export const WhatsAppBusinessSandboxEligibilitySchema = type("'LIVE' | 'SANDBOX'").describe(
  'Account mode indicating sandbox or live environment',
)

export type WhatsAppBusinessSandboxEligibility =
  typeof WhatsAppBusinessSandboxEligibilitySchema.infer

export const WhatsAppAccountNumberSchema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Account Number'),
  display_phone_number: type('string').describe(
    'Phone number in international format for display purposes',
  ),
  'verified_name?': type('string').describe('Business name verified for this phone number'),
  status: WhatsAppAccountNumberStatusSchema,
  'quality_rating?': WhatsAppPhoneNumberQualityRatingSchema,
  'country_code?': type('string').describe('ISO 3166-1 alpha-2 country code'),
  'country_dial_code?': type('string').describe('Country dialing code'),
  'code_verification_status?': WhatsAppCodeVerificationStatusSchema,
  'name_status?': WhatsAppDisplayNameStatusSchema,
  'messaging_limit_tier?': type(
    "'TIER_50' | 'TIER_250' | 'TIER_1K' | 'TIER_10K' | 'TIER_100K' | 'TIER_UNLIMITED'",
  ).describe('Current messaging limit tier for the account number'),
  'account_mode?': WhatsAppBusinessSandboxEligibilitySchema,
  'certificate?': type('string').describe(
    'Business certificate information for the account number',
  ),
  'is_official_business_account?': type('boolean').describe(
    'Whether this is an official business account',
  ),
}).describe('WhatsApp Account Number details and configuration')

export type WhatsAppAccountNumber = typeof WhatsAppAccountNumberSchema.infer

export const BusinessNodeSchema = type({
  'id?': type('string').describe('Unique identifier for the business'),
  'name?': type('string').describe('Name of the business'),
}).describe('Business entity associated with the user')

export type BusinessNode = typeof BusinessNodeSchema.infer

export const AssignedUserTypeSchema = type(
  "'BUSINESS_USER' | 'SYSTEM_USER' | 'PERSONAL_USER'",
).describe('Type of user assignment')

export type AssignedUserType = typeof AssignedUserTypeSchema.infer

export const AssignedUserSchema = type({
  id: type('string').describe('Unique identifier for the assigned user'),
  name: type('string').describe('Display name of the assigned user'),
  'business?': BusinessNodeSchema,
  'user_type?': AssignedUserTypeSchema,
}).describe('User assigned to WhatsApp Business Account with permissions')

export type AssignedUser = typeof AssignedUserSchema.infer

export const AssignedUsersSummarySchema = type({
  'total_count?': type('number.integer').describe('Total number of assigned users'),
}).describe('Summary information about assigned users')

export type AssignedUsersSummary = typeof AssignedUsersSummarySchema.infer

export const AssignedUsersResponseSchema = type({
  data: type(AssignedUserSchema).array().describe('Array of assigned users'),
  'paging?': CursorPagingSchema,
  'summary?': AssignedUsersSummarySchema,
}).describe('Response containing list of assigned users with pagination')

export type AssignedUsersResponse = typeof AssignedUsersResponseSchema.infer

export const CursorPaging6Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor pointing to the start of the page of data'),
    'after?': type('string').describe('Cursor pointing to the end of the page of data'),
  }),
  'next?': type('string').describe('Graph API endpoint for the next page of results'),
  'previous?': type('string').describe('Graph API endpoint for the previous page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging6 = typeof CursorPaging6Schema.infer

export const SuccessResponse1Schema = type({
  success: type('boolean').describe('Indicates whether the operation was successful'),
}).describe('Standard success response for write operations')

export type SuccessResponse1 = typeof SuccessResponse1Schema.infer

export const BotCommandSchema = type({
  command_name: type('string')
    .and(/^[a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('Name of the bot command (without leading slash)'),
  command_description: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Description of what the command does'),
}).describe('Bot command configuration for automated responses')

export type BotCommand = typeof BotCommandSchema.infer

export const ConversationalAutomationRequestSchema = type({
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
    .describe('List of conversation prompts (ice breakers) to help guide customer interactions'),
  'commands?': type(type(BotCommandSchema).array())
    .and(type('unknown[] <= 30'))
    .describe('List of bot commands for automated responses'),
}).describe('Request payload for configuring conversational automation settings')

export type ConversationalAutomationRequest = typeof ConversationalAutomationRequestSchema.infer

export const ConversationalAutomationResponseSchema = type({
  success: type('boolean').describe(
    'Indicates whether the automation configuration was successful',
  ),
}).describe('Response after successfully configuring conversational automation')

export type ConversationalAutomationResponse = typeof ConversationalAutomationResponseSchema.infer

export const BusinessRequestStatusSchema = type(
  "'APPROVE' | 'DECLINE' | 'IN_PROGRESS' | 'EXPIRED' | 'PENDING' | 'CANCELED' | 'INVALID'",
).describe('Current status of the business request')

export type BusinessRequestStatus = typeof BusinessRequestStatusSchema.infer

export const BusinessOwnedObjectOnBehalfOfRequestSchema = type({
  id: type('string').describe('Unique identifier for the on-behalf request'),
  status: BusinessRequestStatusSchema,
  business_owned_object: type('string').describe(
    'ID of the business owned object (WhatsApp Business Account) for this request',
  ),
  'receiving_business?': BusinessNodeSchema,
  'requesting_business?': BusinessNodeSchema,
}).describe('On-behalf request details for business owned objects')

export type BusinessOwnedObjectOnBehalfOfRequest =
  typeof BusinessOwnedObjectOnBehalfOfRequestSchema.infer

export const BusinessNode1Schema = type({
  'id?': type('string').describe('Unique identifier for the business'),
  'name?': type('string').describe('Name of the business'),
}).describe('Business entity information')

export type BusinessNode1 = typeof BusinessNode1Schema.infer

export const PaginationInfo2Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor pointing to the start of the page'),
    'after?': type('string').describe('Cursor pointing to the end of the page'),
  }),
  'paging?': type({
    'previous?': type('string').describe('URL for the previous page of results'),
    'next?': type('string').describe('URL for the next page of results'),
  }),
}).describe('Pagination information for cursor-based pagination')

export type PaginationInfo2 = typeof PaginationInfo2Schema.infer

export const InProgressOnBehalfRequestResponseSchema = type({
  data: type(BusinessOwnedObjectOnBehalfOfRequestSchema)
    .array()
    .describe('Array of in-progress on-behalf requests'),
  'paging?': PaginationInfoSchema,
}).describe('Response containing in-progress on-behalf requests with pagination')

export type InProgressOnBehalfRequestResponse = typeof InProgressOnBehalfRequestResponseSchema.infer

export const OBOMobilityIntentNodeSchema = type({
  id: type('string').describe('Unique identifier for the OBO Mobility Intent Node'),
  waba: WhatsAppBusinessAccountSchema,
  solution: WhatsAppBusinessSolutionSchema,
  'status?': type("'PENDING' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED' | 'FAILED'").describe(
    'Current status of the OBO mobility intent',
  ),
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the OBO mobility intent was created (ISO 8601 format)'),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the OBO mobility intent was last updated (ISO 8601 format)'),
}).describe('WhatsApp Business Account OBO Mobility Intent Node')

export type OBOMobilityIntentNode = typeof OBOMobilityIntentNodeSchema.infer

export const WhatsAppBusinessAccount2Schema = type({
  id: type('string').describe('WhatsApp Business Account ID'),
  name: type('string').describe('Business account name'),
  'status?': type("'ACTIVE' | 'INACTIVE' | 'PENDING'").describe(
    'Current status of the business account',
  ),
}).describe('WhatsApp Business Account information')

export type WhatsAppBusinessAccount2 = typeof WhatsAppBusinessAccount2Schema.infer

export const WhatsAppBusinessSolution3Schema = type({
  id: type('string').describe('Solution ID'),
  name: type('string').describe('Solution name'),
  'partner_id?': type('string').describe('Partner ID associated with the solution'),
  'status?': type("'ACTIVE' | 'INACTIVE' | 'PENDING'").describe('Current status of the solution'),
}).describe('WhatsApp Business Solution information')

export type WhatsAppBusinessSolution3 = typeof WhatsAppBusinessSolution3Schema.infer

export const MobilityIntentTypeSchema = type(
  "'INITIATE_TRANSFER' | 'CONFIRM_TRANSFER' | 'CANCEL_TRANSFER' | 'REQUEST_HANDOVER' | 'APPROVE_HANDOVER' | 'REJECT_HANDOVER'",
).describe('Type of mobility intent operation')

export type MobilityIntentType = typeof MobilityIntentTypeSchema.infer

export const OBOMobilityIntentRequestSchema = type({
  solution_id: type('string').describe('Unique identifier for the WhatsApp Business Solution'),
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
}).describe('Request payload for OBO mobility intent operations')

export type OBOMobilityIntentRequest = typeof OBOMobilityIntentRequestSchema.infer

export const OBOMobilityIntentResponseSchema = type({
  success: type('boolean').describe('Indicates if the mobility intent operation was successful'),
  mobility_intent_id: type('string').describe('Unique identifier for the mobility intent request'),
  'status?': type(
    "'PENDING' | 'APPROVED' | 'REJECTED' | 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED'",
  ).describe('Current status of the mobility intent'),
  'estimated_completion_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Estimated completion time for the mobility operation (ISO 8601 format)'),
  'approval_required?': type('boolean').describe(
    'Indicates if additional approval is required for the operation',
  ),
  'next_steps?': type('string[]').describe(
    'List of next steps required to complete the mobility operation',
  ),
}).describe('Response for OBO mobility intent operations')

export type OBOMobilityIntentResponse = typeof OBOMobilityIntentResponseSchema.infer

export const WhatsAppPhoneNumberStatusSchema = type(
  "'PENDING' | 'LINKED' | 'UNLINKED' | 'DELETED' | 'MIGRATED' | 'BANNED' | 'RESTRICTED'",
).describe('Current status of the phone number in the WhatsApp Business Account')

export type WhatsAppPhoneNumberStatus = typeof WhatsAppPhoneNumberStatusSchema.infer

export const WhatsAppBusinessUnifiedCertStatusSchema = type(
  "'APPROVED' | 'NAME_PENDING_REVIEW' | 'NAME_NOT_APPROVED' | 'ACCOUNT_REVIEW_NOT_STARTED' | 'LIMITED_ACCESS'",
).describe('Unified certification status combining business and name verification')

export type WhatsAppBusinessUnifiedCertStatus = typeof WhatsAppBusinessUnifiedCertStatusSchema.infer

export const WhatsAppBusinessAccountHostPlatformSchema = type(
  "'CLOUD_API' | 'ON_PREMISE' | 'NOT_APPLICABLE'",
).describe('Platform hosting the WhatsApp Business Account')

export type WhatsAppBusinessAccountHostPlatform =
  typeof WhatsAppBusinessAccountHostPlatformSchema.infer

export const WhatsAppBusinessAccountPhoneNumberSchema = type({
  id: type('string').describe('Unique identifier for the phone number status record'),
  display_phone_number: type('string').describe(
    'Phone number in international format for display purposes',
  ),
  'verified_name?': type('string').describe('Business name verified for this phone number'),
  status: WhatsAppPhoneNumberStatusSchema,
  'quality_rating?': WhatsAppPhoneNumberQualityRatingSchema,
  'country_code?': type('string').describe('ISO 3166-1 alpha-2 country code'),
  'country_dial_code?': type('string').describe('Country dialing code'),
  'code_verification_status?': WhatsAppCodeVerificationStatusSchema,
  'unified_cert_status?': WhatsAppBusinessUnifiedCertStatusSchema,
  'account_mode?': WhatsAppBusinessSandboxEligibilitySchema,
  'host_platform?': WhatsAppBusinessAccountHostPlatformSchema,
  'messaging_limit_tier?': type(
    "'TIER_50' | 'TIER_250' | 'TIER_1K' | 'TIER_10K' | 'TIER_100K' | 'TIER_UNLIMITED'",
  ).describe('Current messaging limit tier for the phone number'),
  'is_official_business_account?': type('boolean').describe(
    'Whether this is an official business account',
  ),
  'username?': type('string | null').describe(
    'WhatsApp username for the business account (if available)',
  ),
}).describe('WhatsApp Business Account phone number details and status information')

export type WhatsAppBusinessAccountPhoneNumber =
  typeof WhatsAppBusinessAccountPhoneNumberSchema.infer

export const WhatsAppPhoneNumberQualityRating1Schema = type(
  "'GREEN' | 'YELLOW' | 'RED' | 'UNKNOWN'",
).describe('Quality rating for the phone number based on messaging patterns')

export type WhatsAppPhoneNumberQualityRating1 = typeof WhatsAppPhoneNumberQualityRating1Schema.infer

export const WhatsAppCodeVerificationStatus1Schema = type("'VERIFIED' | 'NOT_VERIFIED'").describe(
  'Status of phone number verification code',
)

export type WhatsAppCodeVerificationStatus1 = typeof WhatsAppCodeVerificationStatus1Schema.infer

export const WhatsAppBusinessSandboxEligibility1Schema = type("'LIVE' | 'SANDBOX'").describe(
  'Account mode indicating sandbox or live environment eligibility',
)

export type WhatsAppBusinessSandboxEligibility1 =
  typeof WhatsAppBusinessSandboxEligibility1Schema.infer

export const WhatsAppBusinessAccountPhoneNumbersConnectionSchema = type({
  data: type(WhatsAppBusinessAccountPhoneNumberSchema)
    .array()
    .describe('Array of phone number records'),
  'paging?': CursorPagingSchema,
}).describe('Paginated collection of WhatsApp Business Account phone numbers')

export type WhatsAppBusinessAccountPhoneNumbersConnection =
  typeof WhatsAppBusinessAccountPhoneNumbersConnectionSchema.infer

export const CursorPaging7Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor pointing to the start of the page'),
    'after?': type('string').describe('Cursor pointing to the end of the page'),
  }),
  'previous?': type('string').describe('URL for the previous page of results'),
  'next?': type('string').describe('URL for the next page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging7 = typeof CursorPaging7Schema.infer

export const PhoneNumberCreateRequestSchema = type({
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
  'preverified_id?': type('string').describe('Pre-verified phone number ID for BSP scenarios'),
}).describe('Request payload for creating a new phone number registration')

export type PhoneNumberCreateRequest = typeof PhoneNumberCreateRequestSchema.infer

export const PhoneNumberCreateResponseSchema = type({
  id: type('string').describe('Unique identifier for the created phone number status record'),
}).describe('Response after successfully creating a phone number registration')

export type PhoneNumberCreateResponse = typeof PhoneNumberCreateResponseSchema.infer

export const WhatsAppScheduleStatusSchema = type(
  "'ACTIVE' | 'INACTIVE' | 'PAUSED' | 'EXPIRED' | 'DRAFT'",
).describe('Current status of the schedule')

export type WhatsAppScheduleStatus = typeof WhatsAppScheduleStatusSchema.infer

export const WhatsAppScheduleTypeSchema = type(
  "'BUSINESS_HOURS' | 'AUTOMATED_RESPONSE' | 'MESSAGE_CAMPAIGN' | 'MAINTENANCE_WINDOW' | 'CUSTOM'",
).describe('Type of schedule configuration')

export type WhatsAppScheduleType = typeof WhatsAppScheduleTypeSchema.infer

export const DayOfWeekSchema = type(
  "'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
).describe('Day of the week')

export type DayOfWeek = typeof DayOfWeekSchema.infer

export const RecurrencePatternSchema = type({
  'frequency?': "'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY'",
  'interval?': type('number.integer >= 1').describe('Interval between recurrences'),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End date for the recurrence pattern'),
}).describe('Pattern for recurring schedules')

export type RecurrencePattern = typeof RecurrencePatternSchema.infer

export const WhatsAppBusinessAccountScheduleSchema = type({
  id: type('string').describe('Unique identifier for the schedule'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Human-readable name for the schedule'),
  status: WhatsAppScheduleStatusSchema,
  schedule_type: WhatsAppScheduleTypeSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Optional description of the schedule purpose'),
  'start_time?': type(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ).describe('Schedule start time in HH:MM format'),
  'end_time?': type(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ).describe('Schedule end time in HH:MM format'),
  'timezone?': type('string').describe('Timezone identifier for the schedule'),
  'days_of_week?': type(DayOfWeekSchema)
    .array()
    .describe('Days of the week when the schedule is active'),
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp when the schedule was created'),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp when the schedule was last updated'),
  'is_active?': type('boolean').describe('Whether the schedule is currently active'),
  'recurrence_pattern?': RecurrencePatternSchema,
}).describe('WhatsApp Business Account schedule configuration and details')

export type WhatsAppBusinessAccountSchedule = typeof WhatsAppBusinessAccountScheduleSchema.infer

export const WhatsAppBusinessAccountSchedulesConnectionSchema = type({
  data: type(WhatsAppBusinessAccountScheduleSchema).array().describe('Array of schedule records'),
  'paging?': CursorPagingSchema,
}).describe('Paginated collection of WhatsApp Business Account schedules')

export type WhatsAppBusinessAccountSchedulesConnection =
  typeof WhatsAppBusinessAccountSchedulesConnectionSchema.infer

export const CursorPaging8Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor pointing to the start of the page'),
    'after?': type('string').describe('Cursor pointing to the end of the page'),
  }),
  'previous?': type('string').describe('URL for the previous page of results'),
  'next?': type('string').describe('URL for the next page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging8 = typeof CursorPaging8Schema.infer

export const ScheduleCreateRequestSchema = type({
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
  'is_active?': type('boolean').describe('Whether the schedule should be active upon creation'),
  'recurrence_pattern?': RecurrencePatternSchema,
}).describe('Request payload for creating a new schedule')

export type ScheduleCreateRequest = typeof ScheduleCreateRequestSchema.infer

export const ScheduleCreateResponseSchema = type({
  id: type('string').describe('Unique identifier for the created schedule'),
}).describe('Response after successfully creating a schedule')

export type ScheduleCreateResponse = typeof ScheduleCreateResponseSchema.infer

export const SetOBOMobilityIntentRequestSchema = type({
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
}).describe('Request payload for setting OBO mobility intent')

export type SetOBOMobilityIntentRequest = typeof SetOBOMobilityIntentRequestSchema.infer

export const SetOBOMobilityIntentResponseSchema = type({
  success: type('boolean').describe('Indicates if the OBO mobility intent was set successfully'),
  'intent_id?': type('string').describe('Unique identifier for the created OBO mobility intent'),
  'client_mutation_id?': type('string').describe('Client-provided mutation identifier echoed back'),
  'error_msg?': type('string').describe('Error message if the operation failed'),
}).describe('Response for setting OBO mobility intent')

export type SetOBOMobilityIntentResponse = typeof SetOBOMobilityIntentResponseSchema.infer

export const SolutionMigrationIntentSchema = type(
  "'INITIATE_MIGRATION' | 'CANCEL_MIGRATION' | 'CONFIRM_MIGRATION' | 'SCHEDULE_MIGRATION'",
).describe('Intent for solution migration')

export type SolutionMigrationIntent = typeof SolutionMigrationIntentSchema.infer

export const SetSolutionMigrationIntentRequestSchema = type({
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
}).describe('Request payload for setting solution migration intent')

export type SetSolutionMigrationIntentRequest = typeof SetSolutionMigrationIntentRequestSchema.infer

export const SetSolutionMigrationIntentResponseSchema = type({
  success: type('boolean').describe('Indicates if the migration intent was set successfully'),
  migration_intent_id: type('string').describe(
    'Unique identifier for the migration intent request',
  ),
  'status?': type("'PENDING' | 'APPROVED' | 'REJECTED' | 'SCHEDULED'").describe(
    'Current status of the migration intent',
  ),
  'estimated_completion_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Estimated completion time for the migration (ISO 8601 format)'),
}).describe('Response for setting solution migration intent')

export type SetSolutionMigrationIntentResponse =
  typeof SetSolutionMigrationIntentResponseSchema.infer

export const SolutionsListSchema = type({
  data: type(WhatsAppBusinessSolutionSchema)
    .array()
    .describe('Array of Multi-Partner Solutions associated with the WABA'),
  'paging?': PagingSchema,
}).describe('Paginated list of Multi-Partner Solutions')

export type SolutionsList = typeof SolutionsListSchema.infer

export const Paging1Schema = type({
  'cursors?': type({
    'before?': type('string').describe(
      'Cursor pointing to the start of the page of data that has been returned',
    ),
    'after?': type('string').describe(
      'Cursor pointing to the end of the page of data that has been returned',
    ),
  }),
  'previous?': type('string').describe('Graph API endpoint URL for the previous page of data'),
  'next?': type('string').describe('Graph API endpoint URL for the next page of data'),
}).describe('Pagination information for cursor-based pagination')

export type Paging1 = typeof Paging1Schema.infer

export const GraphAPIError12Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError12 = typeof GraphAPIError12Schema.infer

export const WhatsAppBusinessApiData1Schema = type({
  id: type('string').describe('Unique identifier for the subscribed application'),
  name: type('string').describe('Name of the subscribed application'),
  'link?': type('string').describe('URL link to the application'),
}).describe('Application subscription data for WhatsApp Business Account')

export type WhatsAppBusinessApiData1 = typeof WhatsAppBusinessApiData1Schema.infer

export const SubscribedApp1Schema = type({
  whatsapp_business_api_data: WhatsAppBusinessApiDataSchema,
  'override_callback_uri?': type('string').describe(
    'Custom webhook callback URL for this subscription',
  ),
}).describe('Subscribed application details')

export type SubscribedApp1 = typeof SubscribedApp1Schema.infer

export const SubscribedAppsResponseSchema = type({
  data: type(SubscribedAppSchema).array().describe('Array of subscribed applications'),
}).describe('Response containing list of subscribed applications')

export type SubscribedAppsResponse = typeof SubscribedAppsResponseSchema.infer

export const SubscriptionRequestSchema = type({
  'override_callback_uri?': type('string').describe(
    'Custom webhook callback URL to override app default',
  ),
  'verify_token?': type('string').describe('Verification token for webhook security'),
}).describe('Request body for subscribing to WABA webhooks')

export type SubscriptionRequest = typeof SubscriptionRequestSchema.infer

export const SubscriptionResponseSchema = type({
  success: type('boolean').describe('Indicates whether the subscription operation was successful'),
  'data?': type(SubscribedAppSchema).array().describe('Array containing subscription details'),
}).describe('Response after successful subscription operation')

export type SubscriptionResponse = typeof SubscriptionResponseSchema.infer

export const ActivityTypeSchema = type
  .enumerated(
    'ACCOUNT_CREATED',
    'ACCOUNT_UPDATED',
    'ACCOUNT_DELETED',
    'PHONE_NUMBER_ADDED',
    'PHONE_NUMBER_REMOVED',
    'PHONE_NUMBER_VERIFIED',
    'USER_ADDED',
    'USER_REMOVED',
    'USER_ROLE_CHANGED',
    'PERMISSION_GRANTED',
    'PERMISSION_REVOKED',
    'TEMPLATE_CREATED',
    'TEMPLATE_UPDATED',
    'TEMPLATE_DELETED',
    'WEBHOOK_CONFIGURED',
    'API_ACCESS_GRANTED',
    'API_ACCESS_REVOKED',
    'BILLING_UPDATED',
    'COMPLIANCE_ACTION',
    'SECURITY_EVENT',
  )
  .describe('Type of activity performed on the WhatsApp Business Account')

export type ActivityType = typeof ActivityTypeSchema.infer

export const ActorTypeSchema = type(
  "'USER' | 'SYSTEM' | 'API' | 'ADMIN' | 'AUTOMATED_PROCESS'",
).describe('Type of entity that performed the activity')

export type ActorType = typeof ActorTypeSchema.infer

export const WhatsAppBusinessAccountActivitySchema = type({
  id: type('string').describe('Unique identifier for the activity record'),
  activity_type: ActivityTypeSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp when the activity occurred'),
  actor_type: ActorTypeSchema,
  'actor_id?': type('string').describe('ID of the user or system that performed the activity'),
  'actor_name?': type('string').describe('Name of the user or system that performed the activity'),
  'description?': type('string').describe('Human-readable description of the activity'),
  'details?': type('unknown').describe('Additional structured details about the activity'),
  'ip_address?': type('string').describe(
    'IP address from which the activity was performed (when available)',
  ),
  'user_agent?': type('string').describe(
    'User agent string from the client that performed the activity',
  ),
}).describe('WhatsApp Business Account activity record')

export type WhatsAppBusinessAccountActivity = typeof WhatsAppBusinessAccountActivitySchema.infer

export const ActivityListSchema = type({
  data: type(WhatsAppBusinessAccountActivitySchema).array().describe('Array of activity records'),
  'paging?': PagingSchema,
}).describe('Paginated list of WhatsApp Business Account activities')

export type ActivityList = typeof ActivityListSchema.infer

export const Paging2Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor pointing to the start of the page of data'),
    'after?': type('string').describe('Cursor pointing to the end of the page of data'),
  }),
  'previous?': type('string').describe('Graph API endpoint URL for the previous page of results'),
  'next?': type('string').describe('Graph API endpoint URL for the next page of results'),
}).describe('Pagination information for activity results')

export type Paging2 = typeof Paging2Schema.infer

export const WhatsAppBusinessAccountReviewStatusSchema = type(
  "'PENDING' | 'APPROVED' | 'REJECTED' | 'LIMIT_REACHED'",
).describe('Review status of the WhatsApp Business Account')

export type WhatsAppBusinessAccountReviewStatus =
  typeof WhatsAppBusinessAccountReviewStatusSchema.infer

export const WhatsAppBusinessAccountVerificationStatusSchema = type(
  "'VERIFIED' | 'UNVERIFIED' | 'PENDING'",
).describe('Business verification status of the WhatsApp Business Account')

export type WhatsAppBusinessAccountVerificationStatus =
  typeof WhatsAppBusinessAccountVerificationStatusSchema.infer

export const WhatsAppBusinessAccountOwnershipTypeSchema = type(
  "'SELF_OWNED' | 'CLIENT_OWNED' | 'AGENCY_OWNED'",
).describe('Ownership type of the WhatsApp Business Account')

export type WhatsAppBusinessAccountOwnershipType =
  typeof WhatsAppBusinessAccountOwnershipTypeSchema.infer

export const WhatsAppBusinessAccount3Schema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Account'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Human-readable name of the WhatsApp Business Account'),
  'timezone_id?': type('string').describe('Timezone identifier for the WhatsApp Business Account'),
  'message_template_namespace?': type('string').describe(
    'Message template namespace for the WhatsApp Business Account',
  ),
  'account_review_status?': WhatsAppBusinessAccountReviewStatusSchema,
  'business_verification_status?': WhatsAppBusinessAccountVerificationStatusSchema,
  'country?': type('string').describe('Country code for the WhatsApp Business Account'),
  'ownership_type?': WhatsAppBusinessAccountOwnershipTypeSchema,
  'primary_business_location?': type('string').describe(
    'Primary business location for the WhatsApp Business Account',
  ),
}).describe('WhatsApp Business Account details and configuration')

export type WhatsAppBusinessAccount3 = typeof WhatsAppBusinessAccount3Schema.infer

export const WhatsAppBusinessBotCommandSchema = type({
  command_name: type('string').describe('Name of the bot command'),
  command_description: type('string').describe('Description of what the command does'),
}).describe('Bot command configuration with name and description')

export type WhatsAppBusinessBotCommand = typeof WhatsAppBusinessBotCommandSchema.infer

export const WhatsAppBusinessBotSchema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Bot'),
  'prompts?': type('string[]').describe('List of bot prompts and automated responses'),
  'commands?': type(WhatsAppBusinessBotCommandSchema)
    .array()
    .describe('List of available bot commands and their descriptions'),
  'enable_welcome_message?': type('boolean').describe(
    'Whether the welcome message is enabled for this bot',
  ),
}).describe('WhatsApp Business Bot configuration and details')

export type WhatsAppBusinessBot = typeof WhatsAppBusinessBotSchema.infer

export const WhatsAppBusinessProfileNodeSchema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Profile'),
  'account_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
    .describe('Name of the business account'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Business description text'),
  'email?': type('string.email')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Contact email address of the business'),
  'about?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 139 || ctx.mustBe('at most 139 characters'))
    .describe('About section text for the business profile'),
  'address?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Physical address of the business'),
  'vertical?': WhatsAppBusinessVerticalSchema,
  'websites?': type(
    type(
      type('string.url').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    ).array(),
  )
    .and(type('unknown[] <= 2'))
    .describe('List of website URLs associated with the business'),
  'profile_picture_url?': type('string.url').describe('URL of the business profile picture'),
  'profile_picture_handle?': type('string').describe(
    'Handle of the profile picture for upload operations',
  ),
  'messaging_product?': type("'whatsapp'").describe('The messaging service used'),
}).describe('WhatsApp Business Profile node details and configuration')

export type WhatsAppBusinessProfileNode = typeof WhatsAppBusinessProfileNodeSchema.infer

export const WhatsAppBusinessProfileUpdateRequest1Schema = type({
  messaging_product: type("'whatsapp'").describe('The messaging service used for the request'),
  'account_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
    .describe('Name of the business account'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Business description text'),
  'email?': type('string.email')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Contact email address of the business'),
  'about?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 139 || ctx.mustBe('at most 139 characters'))
    .describe('About section text for the business profile'),
  'address?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Physical address of the business'),
  'vertical?': WhatsAppBusinessVerticalSchema,
  'websites?': type(
    type(
      type('string.url').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    ).array(),
  )
    .and(type('unknown[] <= 2'))
    .describe('List of website URLs associated with the business'),
  'profile_picture_handle?': type('string').describe(
    'Handle of the profile picture generated from Resumable Upload API',
  ),
}).describe('Request payload for updating WhatsApp Business Profile information')

export type WhatsAppBusinessProfileUpdateRequest1 =
  typeof WhatsAppBusinessProfileUpdateRequest1Schema.infer

export const WhatsAppBusinessProfileUpdateResponse1Schema = type({
  'id?': type('string').describe('WhatsApp Business Profile ID that was updated'),
  'success?': type('boolean').describe('Indicates if the update was successful'),
}).describe('Response from updating WhatsApp Business Profile')

export type WhatsAppBusinessProfileUpdateResponse1 =
  typeof WhatsAppBusinessProfileUpdateResponse1Schema.infer

export const WhatsAppBusinessVertical1Schema = type
  .enumerated(
    'UNDEFINED',
    'OTHER',
    'AUTO',
    'BEAUTY',
    'APPAREL',
    'EDU',
    'ENTERTAIN',
    'EVENT_PLAN',
    'FINANCE',
    'GROCERY',
    'GOVT',
    'HOTEL',
    'HEALTH',
    'NONPROFIT',
    'PROF_SERVICES',
    'RETAIL',
    'TRAVEL',
    'RESTAURANT',
    'NOT_A_BIZ',
  )
  .describe('Industry vertical classification for the business')

export type WhatsAppBusinessVertical1 = typeof WhatsAppBusinessVertical1Schema.infer

export const MetadataSchema = type({
  display_phone_number: type('string').describe('Business display phone number.'),
  phone_number_id: type('string').describe('Business phone number ID.'),
})

export type Metadata = typeof MetadataSchema.infer

export const ContactProfileSchema = type({
  profile: type({
    name: type('string').describe(
      "WhatsApp user's name as it appears in their profile in the WhatsApp client.",
    ),
  }),
  'wa_id?': type('string').describe(
    "WhatsApp user ID. Note that a WhatsApp user's ID and phone number may not always match.",
  ),
})

export type ContactProfile = typeof ContactProfileSchema.infer

export const ContactSharingMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'contacts'",
    contacts: type(ContactObjectSchema)
      .array()
      .describe(
        'Array of contact objects. Many contact object properties may be omitted if the WhatsApp user chooses not to share them, or their device prevents them from being shared.',
      ),
  }),
)

export type ContactSharingMessage = typeof ContactSharingMessageSchema.infer

export const UnsupportedMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({ type: "'unsupported' | 'unknown'", errors: type(ErrorObjectSchema).array() }),
)

export type UnsupportedMessage = typeof UnsupportedMessageSchema.infer

export const ButtonMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'button'",
    context: type({
      from: type('string').describe('Business display phone number.'),
      id: type('string').describe(
        'WhatsApp message ID of the message containing the button the WhatsApp user tapped.',
      ),
    }),
    button: type({
      payload: type('string').describe('Quick-reply button payload.'),
      text: type('string').describe('Quick-reply button label text.'),
    }),
  }),
)

export type ButtonMessage = typeof ButtonMessageSchema.infer

export const InteractiveMessageReplySchema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'interactive'",
    context: type({
      from: type('string').describe('Business display phone number.'),
      id: type('string').describe(
        'WhatsApp message ID of the message containing the interactive component the user tapped.',
      ),
    }),
    interactive: type({
      type: type("'list_reply' | 'button_reply'").describe(
        'Type of interactive reply (list_reply or button_reply).',
      ),
    }),
  }),
)

export type InteractiveMessageReply = typeof InteractiveMessageReplySchema.infer

export const OrderMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'order'",
    order: type({
      catalog_id: type('string').describe('Product catalog ID.'),
      text: type('string').describe('Empty string.'),
      product_items: type(
        type({
          product_retailer_id: type('string').describe('Product ID.'),
          quantity: type('number.integer').describe('Product quantity.'),
          item_price: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Individual product price.'),
          currency: type('string').describe('Catalog currency code.'),
        }),
      ).array(),
    }),
  }),
)

export type OrderMessage = typeof OrderMessageSchema.infer

export const IncomingMessageSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(type(TextMessageSchema).and({ type: "'text'" })).or(
                        type(ReactionMessageSchema).and({ type: "'reaction'" }),
                      ),
                    ).or(type(AudioMessageSchema).and({ type: "'audio'" })),
                  ).or(type(DocumentMessageSchema).and({ type: "'document'" })),
                ).or(type(ImageMessageSchema).and({ type: "'image'" })),
              ).or(type(StickerMessageSchema).and({ type: "'sticker'" })),
            ).or(type(VideoMessageSchema).and({ type: "'video'" })),
          ).or(type(LocationMessageSchema).and({ type: "'location'" })),
        ).or(type(ContactSharingMessageSchema).and({ type: "'contacts'" })),
      ).or(type(UnsupportedMessageSchema).and({ type: "'unsupported' | 'unknown'" })),
    ).or(type(ButtonMessageSchema).and({ type: "'button'" })),
  ).or(type(InteractiveMessageReplySchema).and({ type: "'interactive'" })),
).or(type(OrderMessageSchema).and({ type: "'order'" }))

export type IncomingMessage = typeof IncomingMessageSchema.infer

export const IncomingMessageValueGeneralSchema = type({
  messaging_product: type('string').describe("Always 'whatsapp'."),
  metadata: MetadataSchema,
  contacts: type(ContactProfileSchema)
    .array()
    .describe(
      'Array of contact profiles for the sender. Included for all non-system incoming messages.',
    ),
  messages: type(IncomingMessageSchema)
    .array()
    .describe("Array of message objects. The structure varies based on the 'type' property."),
})

export type IncomingMessageValueGeneral = typeof IncomingMessageValueGeneralSchema.infer

export const SystemMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'system'",
    system: type({
      body: type('string').describe(
        'Description of the system change (e.g., user changed number).',
      ),
      'wa_id?': type('string').describe(
        "The user's WhatsApp ID. On user_changed_number messages this is the new phone number. Omitted when the user has no phone number visible to the business.",
      ),
      type: type("'user_changed_number' | 'user_changed_user_id'").describe(
        "Type of system message. user_changed_number reports a change to the user's phone number and carries the new number. user_changed_user_id reports a change to the user's business-scoped user ID, with no phone number included.",
      ),
      'user_id?': type('string').describe(
        "The user's current business-scoped user ID (BSUID). Omitted when business-scoped user IDs are not enabled for the business.",
      ),
      'parent_user_id?': type('string').describe(
        "The user's current business-scoped user ID (BSUID) scoped to the parent business portfolio. Omitted when the business is not onboarded to parent-scoped IDs.",
      ),
      'previous_user_id?': type('string').describe(
        'The business-scoped user ID (BSUID) the user had before the change. Omitted when the previous BSUID is unavailable.',
      ),
      'previous_parent_user_id?': type('string').describe(
        'The parent-scoped business-scoped user ID (BSUID) the user had before the change. Omitted when the previous parent BSUID is unavailable.',
      ),
    }),
  }),
)

export type SystemMessage = typeof SystemMessageSchema.infer

export const IncomingMessageValueSystemSchema = type({
  messaging_product: type('string').describe("Always 'whatsapp'."),
  metadata: MetadataSchema,
  messages: type(SystemMessageSchema)
    .array()
    .describe("Array containing only 'system' message objects."),
})

export type IncomingMessageValueSystem = typeof IncomingMessageValueSystemSchema.infer

export const ConversationOriginSchema = type({ 'type?': 'string' })

export type ConversationOrigin = typeof ConversationOriginSchema.infer

export const ConversationSchema = type({
  'id?': 'string',
  'expiration_timestamp?': 'string',
  'origin?': ConversationOriginSchema,
})

export type Conversation = typeof ConversationSchema.infer

export const PricingSchema = type({
  'billable?': 'boolean',
  'pricing_model?': "'CBP' | 'PMP'",
  'category?': 'string',
})

export type Pricing = typeof PricingSchema.infer

export const ErrorDataSchema = type({ 'details?': 'string' })

export type ErrorData = typeof ErrorDataSchema.infer

export const StatusErrorSchema = type({
  'code?': 'number.integer',
  'title?': 'string',
  'message?': 'string',
  'error_data?': ErrorDataSchema,
  'href?': 'string',
})

export type StatusError = typeof StatusErrorSchema.infer

export const StatusesSchema = type({
  id: type('string').describe('Unique WhatsApp message ID the status is associated with.'),
  status: "'sent' | 'delivered' | 'read' | 'failed'",
  timestamp: 'string',
  recipient_id: type('string').describe('Recipeint phone number.'),
  'group_id?': type('string').describe('Group ID if the message was sent to a group.'),
  'conversation?': ConversationSchema,
  'pricing?': PricingSchema,
  'errors?': type(StatusErrorSchema).array(),
})

export type Statuses = typeof StatusesSchema.infer

export const StatusMessageValueSchema = type({
  messaging_product: type('string').describe("Always 'whatsapp'."),
  metadata: MetadataSchema,
  statuses: type(StatusesSchema).array().describe('Array of status objects.'),
})

export type StatusMessageValue = typeof StatusMessageValueSchema.infer

export const GroupParticipantSchema = type({
  'input?': type('string').describe('Input phone number or WhatsApp ID'),
  'wa_id?': type('string').describe('WhatsApp ID of the participant'),
})

export type GroupParticipant = typeof GroupParticipantSchema.infer

export const GroupProfilePictureSchema = type({
  'mime_type?': type('string').describe('MIME type of the profile picture'),
  'sha256?': type('string').describe('SHA256 hash of the profile picture'),
})

export type GroupProfilePicture = typeof GroupProfilePictureSchema.infer

export const GroupsSchema = type({
  timestamp: type('number.integer').describe('Unix timestamp of the group event'),
  group_id: type('string').describe('Unique identifier for the group'),
  type: type(
    "'group_create' | 'group_delete' | 'group_settings_update' | 'group_add_participants' | 'group_remove_participants'",
  ).describe('Type of group event'),
  request_id: type('string').describe('Unique identifier for the request'),
  'subject?': type('string').describe('Group subject/name'),
  'description?': type('string').describe('Group description'),
  'added_participants?': type(GroupParticipantSchema)
    .array()
    .describe('List of participants added to the group'),
  'removed_participants?': type(GroupParticipantSchema)
    .array()
    .describe('List of participants removed from the group'),
  'profile_picture?': GroupProfilePictureSchema.describe('Group profile picture information'),
})

export type Groups = typeof GroupsSchema.infer

export const GroupValueSchema = type({
  messaging_product: type('string').describe("Always 'whatsapp'."),
  metadata: MetadataSchema,
  groups: type(GroupsSchema).array().describe('Array of group objects.'),
})

export type GroupValue = typeof GroupValueSchema.infer

export const ChangeSchema = type({
  value: type(
    type(type(IncomingMessageValueGeneralSchema).or(IncomingMessageValueSystemSchema)).or(
      StatusMessageValueSchema,
    ),
  ).or(GroupValueSchema),
  field: type(
    "'messages' | 'group_lifecycle_update' | 'group_settings_update' | 'group_participant_update'",
  ).describe(
    'The field indicate to what object is the webhook related:\n- messages: the webhook is related to messages from consumer or status of message sent by business to consumer.\n- group_lifecycle_update: the webhook is related to group creation and deletion.\n- group_settings_update: the webhook is related to group settings update.\n- group_participant_update: the webhook is related to participants joining and leaving the groups.\n',
  ),
})

export type Change = typeof ChangeSchema.infer

export const EntrySchema = type({
  id: type('string').describe('WhatsApp Business Account ID.'),
  changes: type(ChangeSchema).array(),
})

export type Entry = typeof EntrySchema.infer

export const WebhookPayloadSchema = type({
  object: type('string').describe("Always 'whatsapp_business_account' for these webhooks."),
  entry: type(EntrySchema).array(),
})

export type WebhookPayload = typeof WebhookPayloadSchema.infer

export const BaseMessageProperties1Schema = type({
  from: type('string').describe(
    "WhatsApp user phone number. Note that a WhatsApp user's phone number and ID may not always match.",
  ),
  id: type('string').describe('Unique WhatsApp message ID.'),
  timestamp: type('string').describe('Unix timestamp indicating when the webhook was triggered.'),
})

export type BaseMessageProperties1 = typeof BaseMessageProperties1Schema.infer

export const ContextObjectSchema = type({
  from: type('string').describe('Business display phone number.'),
  id: type('string').describe(
    'WhatsApp message ID of the message the user used to access the "Message business" button.',
  ),
  referred_product: type({
    catalog_id: type('string').describe('Product catalog ID.'),
    product_retailer_id: type('string').describe('Product ID.'),
  }),
}).describe('Only included if message via a "Message business" button.')

export type ContextObject = typeof ContextObjectSchema.infer

export const ReferralObjectSchema = type({
  source_url: type('string').describe('Ad URL.'),
  source_id: type('string').describe('Ad ID.'),
  source_type: "'ad' | 'post'",
  body: type('string').describe('Ad primary text.'),
  headline: type('string').describe('Ad headline.'),
  media_type: "'image' | 'video'",
  'image_url?': type('string').describe('Only included for image media_type.'),
  'video_url?': type('string').describe('Only included for video media_type.'),
  'thumbnail_url?': type('string').describe('Only included for video media_type.'),
  ctwa_clid: type('string').describe('Ad click ID.'),
  'welcome_message?': type({ text: type('string').describe('Ad greeting text.') }),
}).describe('Only included if message via a Click to WhatsApp ad.')

export type ReferralObject = typeof ReferralObjectSchema.infer

export const TextMessage2Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'text'",
    text: type({ body: type('string').describe('Text body of the message.') }),
    'context?': ContextObjectSchema,
    'referral?': ReferralObjectSchema,
  }),
)

export type TextMessage2 = typeof TextMessage2Schema.infer

export const ReactionMessage1Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'reaction'",
    reaction: type({
      message_id: type('string').describe(
        'WhatsApp message ID of the message the WhatsApp user reacted to.',
      ),
      emoji: type('string').describe('Emoji sent by the WhatsApp user as a reaction.'),
    }),
  }),
)

export type ReactionMessage1 = typeof ReactionMessage1Schema.infer

export const MediaMessagePropertiesSchema = type({
  mime_type: type('string').describe('Media asset MIME type.'),
  sha256: type('string').describe('Media asset SHA-256 hash.'),
  id: type('string').describe(
    'Media asset ID. A GET request on this ID can provide the asset URL.',
  ),
})

export type MediaMessageProperties = typeof MediaMessagePropertiesSchema.infer

export const AudioMessage1Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'audio'",
    audio: type(MediaMessagePropertiesSchema).and(
      type({
        voice: type('boolean').describe(
          'Boolean indicating if audio is a recording made with the WhatsApp client voice recording feature (true) or not (false).',
        ),
      }),
    ),
  }),
)

export type AudioMessage1 = typeof AudioMessage1Schema.infer

export const DocumentMessage1Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'document'",
    document: type(MediaMessagePropertiesSchema).and(
      type({ filename: type('string').describe('Media asset filename.') }),
    ),
  }),
)

export type DocumentMessage1 = typeof DocumentMessage1Schema.infer

export const ImageMessage1Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'image'",
    image: type(MediaMessagePropertiesSchema).and(
      type({ 'caption?': type('string').describe('Media asset caption text.') }),
    ),
  }),
)

export type ImageMessage1 = typeof ImageMessage1Schema.infer

export const StickerMessage1Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'sticker'",
    sticker: type(MediaMessagePropertiesSchema).and(
      type({
        animated: type('boolean').describe(
          'Boolean indicating if the sticker is animated (true) or not (false).',
        ),
      }),
    ),
  }),
)

export type StickerMessage1 = typeof StickerMessage1Schema.infer

export const VideoMessage1Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'video'",
    video: type(MediaMessagePropertiesSchema).and(
      type({ 'caption?': type('string').describe('Media asset caption text.') }),
    ),
  }),
)

export type VideoMessage1 = typeof VideoMessage1Schema.infer

export const LocationMessage1Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'location'",
    location: type({
      address: type('string').describe('Location address.'),
      latitude: type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Location latitude.'),
      longitude: type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Location longitude.'),
      name: type('string').describe('Location name.'),
      'url?': type('string').describe(
        'Location URL. Usually only included for business locations.',
      ),
    }),
  }),
)

export type LocationMessage1 = typeof LocationMessage1Schema.infer

export const ContactObject1Schema = type({
  'addresses?': type(
    type({
      'city?': type('string').describe('City mentioned in the contact address'),
      'country?': type('string').describe('Country mentioned in the contact address'),
      'country_code?': type('string').describe('ISO country code for the contact address'),
      'state?': type('string').describe('State mentioned in the contact address'),
      'street?': type('string').describe('Street mentioned in the contact address'),
      'type?': type('string').describe('Type of address, such as home or work'),
      'zip?': type('string').describe('Zip code in the contact address'),
    }),
  ).array(),
  'birthday?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Contact birthday (YYYY-MM-DD).'),
  'emails?': type(
    type({
      'email?': type('string.email').describe('Email address of the contact'),
      'type?': type('string').describe('Type of email, such as personal or work'),
    }),
  ).array(),
  'name?': type({
    formatted_name: type('string').describe("Contact's formatted name"),
    'first_name?': type('string').describe('Contact’s first name'),
    'last_name?': type('string').describe('Contact’s last name'),
    'middle_name?': type('string').describe('Contact’s middle name'),
    'suffix?': type('string').describe('Contact’s name suffix'),
    'prefix?': type('string').describe('Contact’s name prefix'),
  }),
  'org?': type({
    'company?': type('string').describe('Name of the company where the contact works'),
    'department?': type('string').describe('Name of the department where the contact works'),
    'title?': type('string').describe("Contact's job title"),
  }),
  'phones?': type(
    type({
      'phone?': type('string').describe('Contact’s Phone number'),
      'wa_id?': type('string').describe(
        "Contact's WhatsApp Number. Note that a WhatsApp user's ID and phone number may not always match.",
      ),
      'type?': type('string').describe(
        'Type of phone number. For example, cell, mobile, main, iPhone, home, work, etc.',
      ),
    }),
  ).array(),
  'urls?': type(
    type({
      'url?': type('string.url').describe(
        'Website URL associated with the contact or their company',
      ),
      'type?': type('string').describe(
        'Type of website. For example, company, work, personal, Facebook Page, Instagram, etc.',
      ),
    }),
  ).array(),
})

export type ContactObject1 = typeof ContactObject1Schema.infer

export const ErrorObject2Schema = type({
  code: type('number.integer').describe('Error code.'),
  title: type('string').describe('Error code title.'),
  message: type('string').describe('Error code message.'),
  error_data: type({ details: type('string').describe('Error code details.') }),
  'href?': type('string.url').describe('Link to error code documentation.'),
})

export type ErrorObject2 = typeof ErrorObject2Schema.infer

export const InteractiveListReplyContentSchema = type({
  list_reply: type({
    id: type('string').describe('Row ID.'),
    title: type('string').describe('Row title.'),
    description: type('string').describe('Row description.'),
  }),
})

export type InteractiveListReplyContent = typeof InteractiveListReplyContentSchema.infer

export const InteractiveButtonReplyContentSchema = type({
  button_reply: type({
    id: type('string').describe('Button ID.'),
    title: type('string').describe('Button label text.'),
  }),
})

export type InteractiveButtonReplyContent = typeof InteractiveButtonReplyContentSchema.infer

export const UserAgentParamsSchema = type('string').and(
  /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
)
export const ContentTypeParamsSchema = type(
  "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
)
export const AcceptParamsSchema = type('string')
export const AuthorizationParamsSchema = type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)

export const AccessControlAllowOriginHeaderSchema = type('string')
export const AltSvcHeaderSchema = type('string')
export const CacheControlHeaderSchema = type('string')
export const ConnectionHeaderSchema = type('string')
export const ContentLengthHeaderSchema = type('string')
export const ContentEncodingHeaderSchema = type('string')
export const DateHeaderSchema = type('string')
export const ETagHeaderSchema = type('string')
export const ExpiresHeaderSchema = type('string')
export const PragmaHeaderSchema = type('string')
export const StrictTransportSecurityHeaderSchema = type('string')
export const VaryHeaderSchema = type('string')
export const CrossOriginResourcePolicyHeaderSchema = type('string')
export const XFBConnectionQualityHeaderSchema = type('string')
export const XFBDebugHeaderSchema = type('string')
export const FacebookApiVersionHeaderSchema = type('string')
export const XBusinessUseCaseUsageHeaderSchema = type('string')
export const XAppUsageHeaderSchema = type('string')
export const XFbRequestIdHeaderSchema = type('string')
export const XFbRevHeaderSchema = type('string')
export const XFbRlafrHeaderSchema = type('string')
export const XFbTraceIdHeaderSchema = type('string')

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  bearerFormat: 'JWT',
  description:
    'System user access token with whatsapp_business_management permission. Format: Bearer YOUR_SYSTEM_USER_ACCESS_TOKEN\n',
}

export const StandardSuccessHeadersResponse = {
  description: 'Standard response headers for successful API requests',
  headers: {
    'Access-Control-Allow-Origin': { $ref: '#/components/headers/Access-Control-Allow-Origin' },
    'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
    'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
    Connection: { $ref: '#/components/headers/Connection' },
    'Content-Length': { $ref: '#/components/headers/Content-Length' },
    Date: { $ref: '#/components/headers/Date' },
    Expires: { $ref: '#/components/headers/Expires' },
    Pragma: { $ref: '#/components/headers/Pragma' },
    'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
    Vary: { $ref: '#/components/headers/Vary' },
    'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
    'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
    'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
    'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
    'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
    'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
  },
}
export const ExtendedSuccessHeadersResponse = {
  description:
    'Extended response headers for successful API requests with additional Facebook-specific headers',
  headers: {
    'Access-Control-Allow-Origin': { $ref: '#/components/headers/Access-Control-Allow-Origin' },
    'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
    'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
    Connection: { $ref: '#/components/headers/Connection' },
    'Content-Length': { $ref: '#/components/headers/Content-Length' },
    Date: { $ref: '#/components/headers/Date' },
    Expires: { $ref: '#/components/headers/Expires' },
    Pragma: { $ref: '#/components/headers/Pragma' },
    'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
    Vary: { $ref: '#/components/headers/Vary' },
    'X-FB-Connection-Quality': { $ref: '#/components/headers/X-FB-Connection-Quality' },
    'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
    'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
    'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
    'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
    'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
    'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
  },
}
export const CachedResponseHeadersResponse = {
  description: 'Response headers for cached API responses including ETag for conditional requests',
  headers: {
    'Access-Control-Allow-Origin': { $ref: '#/components/headers/Access-Control-Allow-Origin' },
    'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
    'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
    Connection: { $ref: '#/components/headers/Connection' },
    'Content-Length': { $ref: '#/components/headers/Content-Length' },
    Date: { $ref: '#/components/headers/Date' },
    ETag: { $ref: '#/components/headers/ETag' },
    Expires: { $ref: '#/components/headers/Expires' },
    Pragma: { $ref: '#/components/headers/Pragma' },
    'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
    Vary: { $ref: '#/components/headers/Vary' },
    'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
    'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
    'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
    'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
    'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
    'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
  },
}
export const AppUsageResponseHeadersResponse = {
  description: 'Response headers including application usage metrics and rate limiting information',
  headers: {
    'Access-Control-Allow-Origin': { $ref: '#/components/headers/Access-Control-Allow-Origin' },
    'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
    'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
    Connection: { $ref: '#/components/headers/Connection' },
    'Content-Length': { $ref: '#/components/headers/Content-Length' },
    Date: { $ref: '#/components/headers/Date' },
    Expires: { $ref: '#/components/headers/Expires' },
    Pragma: { $ref: '#/components/headers/Pragma' },
    'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
    Vary: { $ref: '#/components/headers/Vary' },
    'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
    'cross-origin-resource-policy': { $ref: '#/components/headers/cross-origin-resource-policy' },
    'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
    'x-app-usage': { $ref: '#/components/headers/x-app-usage' },
    'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
    'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
    'x-fb-rlafr': { $ref: '#/components/headers/x-fb-rlafr' },
    'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
  },
}
export const GetBlockedUsersResponseResponse = {
  description: 'Get blocked users',
  headers: {
    'Access-Control-Allow-Origin': { $ref: '#/components/headers/Access-Control-Allow-Origin' },
    'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
    'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
    Connection: { $ref: '#/components/headers/Connection' },
    'Content-Length': { $ref: '#/components/headers/Content-Length' },
    Date: { $ref: '#/components/headers/Date' },
    ETag: { $ref: '#/components/headers/ETag' },
    Expires: { $ref: '#/components/headers/Expires' },
    Pragma: { $ref: '#/components/headers/Pragma' },
    'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
    Vary: { $ref: '#/components/headers/Vary' },
    'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
    'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
    'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
    'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
    'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
    'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
  },
  content: {
    'application/json': {
      schema: GetBlockedUsersDataSchema,
      examples: {
        'Get blocked users': {
          value: {
            data: [{ messaging_product: 'whatsapp', wa_id: '16505551234' }],
            paging: {
              cursors: {
                after: 'eyJvZAmZAzZAXQiOjAsInZAlcnNpb25JZACI6IjE3Mzc2Nzk2ODgzODM1ODQifQZDZD',
                before: 'eyJvZAmZAzZAXQiOjAsInZAlcnNpb25JZACI6IjE3Mzc2Nzk2ODgzODM1ODQifQZDZD',
              },
            },
          },
        },
      },
    },
  },
}
export const BlockUsersResponseResponse = {
  description: 'Block user(s)',
  headers: {
    'Access-Control-Allow-Origin': { $ref: '#/components/headers/Access-Control-Allow-Origin' },
    'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
    'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
    Connection: { $ref: '#/components/headers/Connection' },
    'Content-Length': { $ref: '#/components/headers/Content-Length' },
    Date: { $ref: '#/components/headers/Date' },
    Expires: { $ref: '#/components/headers/Expires' },
    Pragma: { $ref: '#/components/headers/Pragma' },
    'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
    Vary: { $ref: '#/components/headers/Vary' },
    'X-FB-Connection-Quality': { $ref: '#/components/headers/X-FB-Connection-Quality' },
    'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
    'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
    'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
    'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
    'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
    'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
  },
  content: {
    'application/json': {
      schema: BlockUsersDataSchema,
      examples: {
        'Block user(s)': {
          value: {
            block_users: { added_users: [{ input: '+16505551234', wa_id: '16505551234' }] },
            messaging_product: 'whatsapp',
          },
        },
      },
    },
  },
}
export const UnblockUsersResponseResponse = {
  description: 'Unblock user(s)',
  headers: {
    'Access-Control-Allow-Origin': { $ref: '#/components/headers/Access-Control-Allow-Origin' },
    'Alt-Svc': { $ref: '#/components/headers/Alt-Svc' },
    'Cache-Control': { $ref: '#/components/headers/Cache-Control' },
    Connection: { $ref: '#/components/headers/Connection' },
    'Content-Length': { $ref: '#/components/headers/Content-Length' },
    Date: { $ref: '#/components/headers/Date' },
    Expires: { $ref: '#/components/headers/Expires' },
    Pragma: { $ref: '#/components/headers/Pragma' },
    'Strict-Transport-Security': { $ref: '#/components/headers/Strict-Transport-Security' },
    Vary: { $ref: '#/components/headers/Vary' },
    'X-FB-Connection-Quality': { $ref: '#/components/headers/X-FB-Connection-Quality' },
    'X-FB-Debug': { $ref: '#/components/headers/X-FB-Debug' },
    'facebook-api-version': { $ref: '#/components/headers/facebook-api-version' },
    'x-business-use-case-usage': { $ref: '#/components/headers/x-business-use-case-usage' },
    'x-fb-request-id': { $ref: '#/components/headers/x-fb-request-id' },
    'x-fb-rev': { $ref: '#/components/headers/x-fb-rev' },
    'x-fb-trace-id': { $ref: '#/components/headers/x-fb-trace-id' },
  },
  content: {
    'application/json': {
      schema: UnblockUsersDataSchema,
      examples: {
        'Unblock user(s)': {
          value: {
            block_users: { removed_users: [{ input: '+16505551234', wa_id: '16505551234' }] },
            messaging_product: 'whatsapp',
          },
        },
      },
    },
  },
}
export const BadRequestResponse = {
  description: 'Bad Request - Invalid request parameters',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: {
        InvalidTemplateParameters: {
          summary: 'Invalid template name or parameters',
          value: {
            error: {
              message: 'Invalid template name or parameters',
              type: 'OAuthException',
              code: 100,
            },
          },
        },
        MalformedRequest: {
          summary: 'Malformed request body',
          value: {
            error: { message: 'Invalid JSON in request body', type: 'OAuthException', code: 100 },
          },
        },
        MissingFeatureSetting: {
          summary: 'One feature setting must be specified',
          value: {
            error: {
              message: 'One feature setting must be specified',
              type: 'OAuthException',
              code: 100,
            },
          },
        },
      },
    },
  },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized - Invalid or missing access token',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: {
        InvalidAccessToken: {
          summary: 'Invalid OAuth access token',
          value: {
            error: { message: 'Invalid OAuth access token', type: 'OAuthException', code: 190 },
          },
        },
        MissingAccessToken: {
          summary: 'Missing access token',
          value: {
            error: {
              message: 'An access token is required to request this resource',
              type: 'OAuthException',
              code: 104,
            },
          },
        },
      },
    },
  },
}
export const ForbiddenResponse = {
  description: 'Forbidden - Template not approved or insufficient permissions',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: {
        TemplateNotApproved: {
          summary: 'Template not approved for marketing use',
          value: {
            error: {
              message: 'Template not approved for marketing use',
              type: 'OAuthException',
              code: 200,
            },
          },
        },
        InsufficientPermissions: {
          summary: 'Insufficient permissions for this operation',
          value: {
            error: {
              message: 'This operation requires additional permissions',
              type: 'OAuthException',
              code: 200,
            },
          },
        },
        FeatureNotSupported: {
          summary: 'Feature not supported',
          value: { error: { message: 'Not supported', type: 'OAuthException', code: 10 } },
        },
      },
    },
  },
}
export const NotFoundResponse = {
  description: 'Not Found - The requested resource was not found',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: {
        PhoneNumberNotFound: {
          summary: 'Phone number not found',
          value: {
            error: { message: 'Phone number not found', type: 'OAuthException', code: 100 },
          },
        },
        TemplateNotFound: {
          summary: 'Template not found',
          value: { error: { message: 'Template not found', type: 'OAuthException', code: 132000 } },
        },
      },
    },
  },
}
export const TooManyRequestsResponse = {
  description: 'Too Many Requests - Rate limit exceeded',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: {
        RateLimitExceeded: {
          summary: 'Rate limit exceeded',
          value: { error: { message: 'Rate limit exceeded', type: 'OAuthException', code: 4 } },
        },
      },
    },
  },
}
export const InternalServerErrorResponse = {
  description: 'Internal Server Error - An unexpected error occurred',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: {
        UnexpectedError: {
          summary: 'Unexpected server error',
          value: {
            error: { message: 'An unexpected error occurred', type: 'OAuthException', code: 1 },
          },
        },
      },
    },
  },
}

export const getVersionApplicationIDConnectedClientBusinessesHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Application-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': 'string',
      'before?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': ConnectedClientBusinessesResponseSchema['~standard'] },
})

export const postVersionApplicationIDWhatsappBusinessSolutionHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Application-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': WhatsAppBusinessSolutionCreateRequestSchema['~standard'] },
  response: { '~standard': WhatsAppBusinessSolutionCreateResponseSchema['~standard'] },
})

export const getVersionApplicationIDWhatsappBusinessSolutionsHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Application-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': WhatsAppBusinessSolutionsResponseSchema['~standard'] },
})

export const postVersionBusinessIDAddPhoneNumbersHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Business-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': AddPhoneNumbersRequestSchema['~standard'] },
  response: { '~standard': AddPhoneNumbersResponseSchema['~standard'] },
})

export const getVersionBusinessIDHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Business-ID': 'string' })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'id?': 'string', 'name?': 'string', 'timezone_id?': 'number' })[
      '~standard'
    ],
  },
})

export const getVersionBusinessIDPreverifiedNumbersHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Business-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': PreVerifiedPhoneNumbersResponseSchema['~standard'] },
})

export const getVersionBusinessIDClientWhatsappBusinessAccountsHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Business-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': ClientWhatsAppBusinessAccountsResponseSchema['~standard'] },
})

export const postVersionBusinessIDOnboardPartnersToMmLiteHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Business-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'solution_id?': type('string').and(/^[0-9]+$/) })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': MMLiteOnboardingRequestSchema['~standard'] },
})

export const getVersionBusinessIDOwnedWhatsappBusinessAccountsHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Business-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': WhatsAppBusinessAccountsConnectionSchema['~standard'] },
})

export const postVersionBusinessIDSharePreverifiedNumbersHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Business-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': PreVerifiedPhoneNumberShareRequestSchema['~standard'] },
  response: { '~standard': PreVerifiedPhoneNumberShareResponseSchema['~standard'] },
})

export const getVersionPhoneNumberIDBlockUsersHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  response: { '~standard': GetBlockedUsersDataSchema['~standard'] },
})

export const postVersionPhoneNumberIDBlockUsersHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: {
    '~standard': type({
      'block_users?': type(type({ 'user?': 'string' })).array(),
      'messaging_product?': 'string',
    })['~standard'],
  },
  response: { '~standard': BlockUsersDataSchema['~standard'] },
})

export const deleteVersionPhoneNumberIDBlockUsersHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: {
    '~standard': type({
      'block_users?': type(type({ 'user?': 'string' })).array(),
      'messaging_product?': 'string',
    })['~standard'],
  },
  response: { '~standard': UnblockUsersDataSchema['~standard'] },
})

export const getVersionPhoneNumberIDCallPermissionsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  query: { '~standard': type({ user_wa_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  response: { '~standard': CallPermissionCheckResponsePayloadSchema['~standard'] },
})

export const postVersionPhoneNumberIDCallsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: {
    '~standard': type(CallRequestPayloadSchema).or(CallTerminateRequestPayloadSchema)['~standard'],
  },
  response: {
    '~standard': type(CallResponsePayloadSchema).or(CallTerminateResponsePayloadSchema)[
      '~standard'
    ],
  },
})

export const getVersionPhoneNumberIDGroupsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1024'),
      'after?': 'string',
      'before?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postVersionPhoneNumberIDGroupsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({
      'messaging_product?': 'string',
      'request_id?': type('string').describe('Group creation request ID'),
    })['~standard'],
  },
})

export const postVersionPhoneNumberIDMarketingMessagesHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: { '~standard': MarketingMessageRequestPayloadSchema['~standard'] },
  response: { '~standard': MarketingMessageResponsePayloadSchema['~standard'] },
})

export const postVersionPhoneNumberIDMediaHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  form: { '~standard': type({ 'file?': 'File', 'messaging_product?': 'string' })['~standard'] },
  json: { '~standard': type({ 'file?': 'string', 'messaging_product?': 'string' })['~standard'] },
  response: { '~standard': type({ 'id?': 'string' })['~standard'] },
})

export const postVersionPhoneNumberIDMessagesHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: { '~standard': MessageSchema['~standard'] },
  response: { '~standard': MessageResponsePayloadSchema['~standard'] },
})

export const getVersionPhoneNumberIDMessageQrdlsHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': QrCodeListSchema['~standard'] },
})

export const postVersionPhoneNumberIDMessageQrdlsHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: { '~standard': type(CreateQrCodeRequestSchema).or(UpdateQrCodeRequestSchema)['~standard'] },
  response: { '~standard': QrCodeResponseSchema['~standard'] },
})

export const getVersionPhoneNumberIDMessageQrdlsQRCodeIDHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      'QR-Code-ID': type('string')
        .and(/^[A-Z2-7]{14}$/)
        .narrow((data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': QrCodeResponseSchema['~standard'] },
})

export const deleteVersionPhoneNumberIDMessageQrdlsQRCodeIDHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
      'QR-Code-ID': type('string')
        .and(/^[A-Z2-7]{14}$/)
        .narrow((data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': DeleteQrCodeResponseSchema['~standard'] },
})

export const postVersionPhoneNumberIDMessagesEncryptedHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: { '~standard': EncryptedMessageRequestSchema['~standard'] },
  response: { '~standard': EncryptedMessageResponseSchema['~standard'] },
})

export const getVersionPhoneNumberIDOfficialBusinessAccountHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': OfficialBusinessAccountStatusSchema['~standard'] },
})

export const postVersionPhoneNumberIDOfficialBusinessAccountHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': OfficialBusinessAccountUpdateRequestSchema['~standard'] },
  response: { '~standard': OfficialBusinessAccountUpdateResponseSchema['~standard'] },
})

export const getVersionPhoneNumberIDHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': PhoneNumberInfoSchema['~standard'] },
})

export const postVersionPhoneNumberIDHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': PhoneNumberStatusUpdateRequestSchema['~standard'] },
  response: { '~standard': type(MessageResponseSchema).or(SuccessResponseSchema)['~standard'] },
})

export const postVersionPhoneNumberIDDeregisterHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': DeregisterResponseSchema['~standard'] },
})

export const getVersionPhoneNumberIDMessageHistoryHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': MessageHistoryResponseSchema['~standard'] },
})

export const postVersionPhoneNumberIDRegisterHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': WhatsAppBusinessPhoneNumberRegistrationRequestSchema['~standard'] },
  response: { '~standard': WhatsAppBusinessPhoneNumberRegistrationResponseSchema['~standard'] },
})

export const postVersionPhoneNumberIDRequestCodeHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: { '~standard': RequestCodeRequestSchema['~standard'] },
  response: { '~standard': RequestCodeResponseSchema['~standard'] },
})

export const getVersionPhoneNumberIDSettingsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_sip_credentials?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  response: { '~standard': PhoneNumberSettingsResponseSchema['~standard'] },
})

export const postVersionPhoneNumberIDSettingsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: {
    '~standard': type(
      type(type(CallingSettingsRequestSchema).or(UserIdentityChangeSettingsRequestSchema)).or(
        PayloadEncryptionSettingsRequestSchema,
      ),
    ).or(StorageConfigurationSettingsRequestSchema)['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postVersionPhoneNumberIDVerifyCodeHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: { '~standard': VerifyCodeRequestSchema['~standard'] },
  response: { '~standard': VerifyCodeResponseSchema['~standard'] },
})

export const getVersionPhoneNumberIDWhatsappBusinessEncryptionHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(WhatsAppBusinessEncryptionInfoSchema).array() })['~standard'],
  },
})

export const postVersionPhoneNumberIDWhatsappBusinessEncryptionHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  form: { '~standard': WhatsAppBusinessEncryptionUploadRequestSchema['~standard'] },
  response: { '~standard': WhatsAppBusinessEncryptionUploadResponseSchema['~standard'] },
})

export const getVersionPhoneNumberIDWhatsappBusinessProfileHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  response: { '~standard': WhatsAppBusinessProfileResponseSchema['~standard'] },
})

export const postVersionPhoneNumberIDWhatsappBusinessProfileHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: { '~standard': WhatsAppBusinessProfileUpdateRequestSchema['~standard'] },
  response: { '~standard': WhatsAppBusinessProfileUpdateResponseSchema['~standard'] },
})

export const getVersionPhoneNumberIDWhatsappCommerceSettingsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(
        type({ 'id?': 'string', 'is_cart_enabled?': 'boolean', 'is_catalog_visible?': 'boolean' }),
      ).array(),
    })['~standard'],
  },
})

export const postVersionPhoneNumberIDWhatsappCommerceSettingsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Phone-Number-ID': 'string' })['~standard'] },
  query: {
    '~standard': type({ 'is_cart_enabled?': 'string', 'is_catalog_visible?': 'string' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getVersionPhoneNumberIDBusinessComplianceInfoHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'data?': type(BusinessComplianceInfoSchema).array() })['~standard'],
  },
})

export const postVersionPhoneNumberIDBusinessComplianceInfoHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': BusinessComplianceInfoUpdateRequestSchema['~standard'] },
  response: {
    '~standard': type({
      success: type('boolean').describe(
        'Indicates whether the compliance information was successfully updated',
      ),
    })['~standard'],
  },
})

export const postVersionGroupIdInviteLinkHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', group_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: { '~standard': type({ messaging_product: "'whatsapp'" })['~standard'] },
  response: {
    '~standard': type({
      'messaging_product?': 'string',
      'invite_link?': type('string').describe('Group invite link'),
    })['~standard'],
  },
})

export const deleteVersionGroupIdInviteLinkHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', group_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: { '~standard': type({ messaging_product: "'whatsapp'" })['~standard'] },
  response: {
    '~standard': type({ 'messaging_product?': 'string', 'success?': 'string' })['~standard'],
  },
})

export const getVersionGroupIdJoinRequestsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', group_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postVersionGroupIdJoinRequestsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', group_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: {
    '~standard': type({
      messaging_product: "'whatsapp'",
      join_requests: type(type('string').describe('Join request ID'))
        .array()
        .describe('Array of join request IDs to approve'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'messaging_product?': 'string',
      'approved_join_requests?': type(
        type('string').describe('ID of approved join request'),
      ).array(),
      'failed_join_requests?': type(
        type({ 'join_request_id?': 'string', 'errors?': type(ErrorSchema).array() }),
      ).array(),
      'errors?': type(ErrorSchema).array(),
    })['~standard'],
  },
})

export const deleteVersionGroupIdJoinRequestsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', group_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: {
    '~standard': type({
      messaging_product: "'whatsapp'",
      join_requests: type(type('string').describe('Join request ID'))
        .array()
        .describe('Array of join request IDs to reject'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'messaging_product?': 'string',
      'rejected_join_requests?': type(
        type('string').describe('ID of rejected join request'),
      ).array(),
      'failed_join_requests?': type(
        type({ 'join_request_id?': 'string', 'errors?': type(ErrorSchema).array() }),
      ).array(),
      'errors?': type(ErrorSchema).array(),
    })['~standard'],
  },
})

export const postVersionGroupIdParticipantsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', group_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: {
    '~standard': type({
      messaging_product: "'whatsapp'",
      participants: type(
        type(
          type({ user: type('string').describe('WhatsApp user phone number or WhatsApp user ID') }),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 8'))
        .describe('Array of phone numbers or WhatsApp IDs to remove (max 8 participants)'),
    })['~standard'],
  },
})

export const deleteVersionGroupIdParticipantsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', group_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  json: {
    '~standard': type({
      messaging_product: "'whatsapp'",
      participants: type(
        type(
          type({ user: type('string').describe('WhatsApp user phone number or WhatsApp user ID') }),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 8'))
        .describe('Array of phone numbers or WhatsApp IDs to remove (max 8 participants)'),
    })['~standard'],
  },
})

export const getVersionGroupIdHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', group_id: 'string' })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': GroupInfoSchema['~standard'] },
})

export const postVersionGroupIdHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', group_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  form: {
    '~standard': type({
      'messaging_product?': "'whatsapp'",
      'file?': type('File').describe(
        'Image file for group profile picture (JPEG, max 5MB, square format, min 192x192)',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const deleteVersionGroupIdHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', group_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getVersionMediaIDHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Media-ID': 'string' })['~standard'] },
  query: { '~standard': type({ 'phone_number_id?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'file_size?': 'string',
      'id?': 'string',
      'messaging_product?': 'string',
      'mime_type?': 'string',
      'sha256?': 'string',
      'url?': 'string',
    })['~standard'],
  },
})

export const deleteVersionMediaIDHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Media-ID': 'string' })['~standard'] },
  query: { '~standard': type({ 'phone_number_id?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
      'content-type':
        "'application/json' | 'application/x-www-form-urlencoded' | 'multipart/form-data'",
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getVersionMediaURLHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Media-URL': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
})

export const getVersionMessageHistoryIDEventsHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Message-History-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': MessageHistoryEventsResponseSchema['~standard'] },
})

export const getVersionMigrationIntentIDHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Migration-Intent-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': WhatsAppBusinessAccountMigrationIntentSchema['~standard'] },
})

export const getVersionPreVerifiedPhoneNumberIDHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': PreVerifiedPhoneNumberValidationSchema['~standard'] },
})

export const deleteVersionPreVerifiedPhoneNumberIDHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'success?': type('boolean').describe('Indicates whether the deletion was successful'),
    })['~standard'],
  },
})

export const getVersionPreVerifiedPhoneNumberIDPartnersHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': 'string',
      'before?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: {
    '~standard': WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema['~standard'],
  },
})

export const postVersionPreVerifiedPhoneNumberIDRequestCodeHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': RequestCodeRequestSchema['~standard'] },
  response: { '~standard': RequestCodeResponseSchema['~standard'] },
})

export const postVersionPreVerifiedPhoneNumberIDVerifyCodeHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Pre-Verified-Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': VerifyCodeRequestSchema['~standard'] },
  response: { '~standard': VerifyCodeResponseSchema['~standard'] },
})

export const getVersionSolutionIDAccessTokenHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Solution-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ business_id: type('string').and(/^[0-9]+$/) })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': WhatsAppBusinessSolutionAccessTokenSchema['~standard'] },
})

export const postVersionSolutionIDAcceptDeactivationRequestHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Solution-ID': 'string',
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': WhatsAppBusinessSolutionSchema['~standard'] },
})

export const postVersionSolutionIDAcceptHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Solution-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': WhatsAppBusinessSolutionAcceptRequestSchema['~standard'] },
  response: { '~standard': WhatsAppBusinessSolutionAcceptResponseSchema['~standard'] },
})

export const getVersionSolutionIDHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Solution-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': WhatsAppBusinessSolutionSchema['~standard'] },
})

export const postVersionSolutionIDRejectDeactivationRequestHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Solution-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: {
    '~standard': type({
      reject_deactivation_request: type('boolean').describe(
        'Set to true to reject the pending deactivation request',
      ),
    })['~standard'],
  },
  response: { '~standard': WhatsAppBusinessSolutionSchema['~standard'] },
})

export const postVersionSolutionIDRejectHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Solution-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': SolutionRejectRequestSchema['~standard'] },
  response: { '~standard': SolutionRejectResponseSchema['~standard'] },
})

export const postVersionSolutionIDSendDeactivationRequestHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Solution-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': WhatsAppBusinessSolutionDeactivationRequestSchema['~standard'] },
  response: { '~standard': WhatsAppBusinessSolutionDeactivationResponseSchema['~standard'] },
})

export const getVersionUserIDAssignedWhatsappBusinessAccountsHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'User-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': 'string',
      'before?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': AssignedAccountsResponseSchema['~standard'] },
})

export const getVersionWhatsAppAccountNumberIDHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WhatsApp-Account-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': WhatsAppAccountNumberSchema['~standard'] },
})

export const getVersionWhatsAppBusinessAccountIDAssignedUsersHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WhatsApp-Business-Account-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': AssignedUsersResponseSchema['~standard'] },
})

export const postVersionWhatsAppBusinessAccountIDAssignedUsersHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WhatsApp-Business-Account-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const deleteVersionWhatsAppBusinessAccountIDAssignedUsersHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WhatsApp-Business-Account-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  form: {
    '~standard': type({
      user: type('string')
        .and(/^[0-9]+$/)
        .describe(
          'User ID of the person to remove from the WhatsApp Business Account.\nThis must be a valid Facebook user ID that is currently assigned to the account.\n',
        ),
    })['~standard'],
  },
  response: { '~standard': SuccessResponseSchema['~standard'] },
})

export const postVersionPhoneNumberIDConversationalAutomationHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'Phone-Number-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': ConversationalAutomationRequestSchema['~standard'] },
  response: { '~standard': ConversationalAutomationResponseSchema['~standard'] },
})

export const getVersionBusinessIDExtendedcreditsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Business-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type(type({ 'id?': 'string', 'legal_entity_name?': 'string' })).array(),
    })['~standard'],
  },
})

export const getVersionWABAIDFlowsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'WABA-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postVersionWABAIDFlowsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'WABA-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'categories?': 'string',
      'clone_flow_id?': 'string',
      'endpoint_uri?': 'string',
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'id?': 'string' })['~standard'] },
})

export const postVersionWABAIDMigrateFlowsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'WABA-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'source_flow_names?': type('string').describe(
        '[Optional] The names of the flows that will be copied from the source WABA. If not specified, all flows in the source WABA will be copied',
      ),
      'source_waba_id?': type('string').describe(
        'The ID of the source WABA from which the flows will be copied',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'failed_flows?': type(
        type({ 'error_code?': 'string', 'error_message?': 'string', 'source_name?': 'string' }),
      ).array(),
      'migrated_flows?': type(
        type({ 'migrated_id?': 'string', 'source_id?': 'string', 'source_name?': 'string' }),
      ).array(),
    })['~standard'],
  },
})

export const getVersionFlowIDHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Flow-ID': 'string' })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string', 'date_format?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postVersionFlowIDHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Flow-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  form: {
    '~standard': type({ 'categories?': 'string', 'endpoint_uri?': 'string', 'name?': 'string' })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const deleteVersionFlowIDHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Flow-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getVersionFlowIDAssetsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Flow-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  form: { '~standard': type({})['~standard'] },
  response: {
    '~standard': type({
      'data?': type(
        type({ 'asset_type?': 'string', 'download_url?': 'string', 'name?': 'string' }),
      ).array(),
      'paging?': type({ 'cursors?': type({ 'after?': 'string', 'before?': 'string' }) }),
    })['~standard'],
  },
})

export const postVersionFlowIDAssetsHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Flow-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  form: {
    '~standard': type({ 'asset_type?': 'string', 'file?': 'File', 'name?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postVersionFlowIDPublishHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Flow-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postVersionFlowIDDeprecateHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'Flow-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getVersionWABAIDInProgressOnbehalfRequestHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': 'string',
      'before?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': InProgressOnBehalfRequestResponseSchema['~standard'] },
})

export const getVersionOBOMobilityIntentIDHandler = defineHandler({
  param: {
    '~standard': type({ Version: 'string', 'OBO-Mobility-Intent-ID': 'string' })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': OBOMobilityIntentNodeSchema['~standard'] },
})

export const postVersionWABAIDOboMobilityIntentHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'WABA-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': OBOMobilityIntentRequestSchema['~standard'] },
  response: { '~standard': OBOMobilityIntentResponseSchema['~standard'] },
})

export const getVersionWABAIDPhoneNumbersHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': WhatsAppBusinessAccountPhoneNumbersConnectionSchema['~standard'] },
})

export const postVersionWABAIDPhoneNumbersHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': PhoneNumberCreateRequestSchema['~standard'] },
  response: { '~standard': PhoneNumberCreateResponseSchema['~standard'] },
})

export const getVersionWABAIDSchedulesHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': WhatsAppBusinessAccountSchedulesConnectionSchema['~standard'] },
})

export const postVersionWABAIDSchedulesHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': ScheduleCreateRequestSchema['~standard'] },
  response: { '~standard': ScheduleCreateResponseSchema['~standard'] },
})

export const postVersionWABAIDSetOboMobilityIntentHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': SetOBOMobilityIntentRequestSchema['~standard'] },
  response: { '~standard': SetOBOMobilityIntentResponseSchema['~standard'] },
})

export const postVersionWABAIDSetSolutionMigrationIntentHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': SetSolutionMigrationIntentRequestSchema['~standard'] },
  response: { '~standard': SetSolutionMigrationIntentResponseSchema['~standard'] },
})

export const getVersionWABAIDSolutionsHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'fields?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': 'string',
      'before?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': SolutionsListSchema['~standard'] },
})

export const getVersionWABAIDSubscribedAppsHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': SubscribedAppsResponseSchema['~standard'] },
})

export const postVersionWABAIDSubscribedAppsHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': SubscriptionRequestSchema['~standard'] },
  response: { '~standard': SubscriptionResponseSchema['~standard'] },
})

export const deleteVersionWABAIDSubscribedAppsHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': SubscriptionResponseSchema['~standard'] },
})

export const getVersionTEMPLATEIDHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', TEMPLATE_ID: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postVersionTEMPLATEIDHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', TEMPLATE_ID: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getVersionWABAIDMessageTemplatesHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'WABA-ID': 'string' })['~standard'] },
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const postVersionWABAIDMessageTemplatesHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'WABA-ID': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
  response: {
    '~standard': type({ 'category?': 'string', 'id?': 'string', 'status?': 'string' })['~standard'],
  },
})

export const deleteVersionWABAIDMessageTemplatesHandler = defineHandler({
  param: { '~standard': type({ Version: 'string', 'WABA-ID': 'string' })['~standard'] },
  query: { '~standard': type({ 'name?': 'string', 'hsm_id?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getVersionWABAIDActivitiesHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': ActivityListSchema['~standard'] },
})

export const getVersionWABAIDHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': WhatsAppBusinessAccountSchema['~standard'] },
})

export const postVersionWABAIDHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('Updated name for the WhatsApp Business Account'),
      'timezone_id?': type('string').describe(
        'Updated timezone identifier for the WhatsApp Business Account',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getVersionWABABotIDHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WABA-Bot-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': WhatsAppBusinessBotSchema['~standard'] },
})

export const getVersionWhatsAppBusinessProfileIDHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WhatsApp-Business-Profile-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  response: { '~standard': WhatsAppBusinessProfileNodeSchema['~standard'] },
})

export const postVersionWhatsAppBusinessProfileIDHandler = defineHandler({
  param: {
    '~standard': type({
      Version: type('string').and(/^v[0-9]+\.[0-9]+$/),
      'WhatsApp-Business-Profile-ID': type('string').and(/^[0-9]+$/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'user-agent?': type('string').and(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
      authorization: type('string').and(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/),
    })['~standard'],
  },
  json: { '~standard': WhatsAppBusinessProfileUpdateRequestSchema['~standard'] },
  response: { '~standard': WhatsAppBusinessProfileUpdateResponseSchema['~standard'] },
})

export const postWhatsappWebhooksHandler = defineHandler({
  json: { '~standard': WebhookPayloadSchema['~standard'] },
})
