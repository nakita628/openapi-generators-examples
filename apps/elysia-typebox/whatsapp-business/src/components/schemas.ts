import { t } from 'elysia'

export const BusinessVerificationStatusSchema = t.UnionEnum(
  ['VERIFIED', 'UNVERIFIED', 'PENDING', 'REJECTED'],
  {
    example: 'VERIFIED',
    description: 'Verification status of the connected client business',
    default: undefined,
  },
)

export const BusinessStatusSchema = t.UnionEnum(
  ['ACTIVE', 'INACTIVE', 'SUSPENDED', 'PENDING_APPROVAL'],
  {
    example: 'ACTIVE',
    description: 'Current status of the connected client business',
    default: undefined,
  },
)

export const ConnectedClientBusinessSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the connected client business',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 255,
      example: 'Example Client Business',
      description: 'Name of the connected client business',
    }),
    verification_status: t.Optional(BusinessVerificationStatusSchema),
    business_status: t.Optional(BusinessStatusSchema),
    created_time: t.Optional(
      t.Date({
        example: '2023-01-15T10:30:00Z',
        description: 'Timestamp when the business connection was created',
      }),
    ),
    updated_time: t.Optional(
      t.Date({
        example: '2023-06-20T14:45:00Z',
        description: 'Timestamp when the business connection was last updated',
      }),
    ),
  },
  { description: 'Connected client business information and configuration' },
)

export const CursorPagingSchema = t.Object(
  {
    cursors: t.Optional(
      t.Object({
        before: t.Optional(
          t.String({
            example: 'QVFIUjNpUWpVWmRBd0dn',
            description: 'Cursor pointing to the start of the page of data',
          }),
        ),
        after: t.Optional(
          t.String({
            example: 'QVFIUjNpUWpVWmRBd0Rn',
            description: 'Cursor pointing to the end of the page of data',
          }),
        ),
      }),
    ),
    previous: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890/connected_client_businesses?before=QVFIUjNpUWpVWmRBd0Dn',
        description: 'URL for the previous page of results',
      }),
    ),
    next: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890/connected_client_businesses?after=QVFIUjNpUWpVWmRBd0Rn',
        description: 'URL for the next page of results',
      }),
    ),
  },
  { description: 'Cursor-based pagination information' },
)

export const ConnectedClientBusinessesResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(ConnectedClientBusinessSchema, {
        description: 'Array of connected client businesses',
      }),
    ),
    paging: t.Optional(CursorPagingSchema),
  },
  { description: 'Response containing list of connected client businesses' },
)

export const GraphAPIErrorSchema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'Invalid parameter',
        description: 'Human-readable error message',
      }),
      type: t.String({ example: 'OAuthException', description: 'Error category type' }),
      code: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Numeric error code',
      }),
      error_subcode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 33,
          description: 'More specific error subcode when available',
        }),
      ),
      fbtrace_id: t.Optional(
        t.String({
          example: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
          description: 'Unique identifier for debugging and support requests with Meta',
        }),
      ),
      is_transient: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Indicates whether this error is temporary and the request should be retried',
        }),
      ),
      error_user_title: t.Optional(
        t.String({
          example: 'Permission Denied',
          description: 'User-friendly error title for display purposes',
        }),
      ),
      error_user_msg: t.Optional(
        t.String({
          example: "Your app doesn't have permission to access this resource",
          description: 'User-friendly error message for display purposes',
        }),
      ),
    }),
  },
  { description: 'Standard Graph API error response' },
)

export const WhatsAppBusinessAccountConfigurablePermissionTaskSchema = t.Literal('MESSAGING', {
  example: 'MESSAGING',
  description:
    'Configurable permission tasks for WhatsApp Business Account access in Multi-Partner Solutions.\nCurrently only MESSAGING permission is configurable through this API.\n',
})

export const WhatsAppBusinessSolutionCreateRequestSchema = t.Object(
  {
    owner_permissions: t.Array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema, {
      maxItems: 1,
      example: ['MESSAGING'],
      description:
        'Configurable permissions granted to the solution owner app. Currently supports\nonly MESSAGING permission. Use empty array if owner should not have configurable permissions.\n',
    }),
    partner_app_id: t.String({
      pattern: '^[0-9]+$',
      example: '9876543210987654',
      description:
        'Facebook Application ID of the partner app that will participate in this solution.\nMust be a valid application ID accessible to the requesting entity.\n',
    }),
    partner_permissions: t.Array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema, {
      maxItems: 1,
      example: [],
      description:
        'Configurable permissions granted to the partner app. Currently supports\nonly MESSAGING permission. Use empty array if partner should not have configurable permissions.\n',
    }),
    solution_name: t.String({
      minLength: 2,
      maxLength: 75,
      example: 'E-commerce Integration Solution',
      description:
        'Human-readable name for the Multi-Partner Solution. Used for identification\nand management purposes in partner dashboards and solution management interfaces.\n',
    }),
  },
  { description: 'Request payload for creating a Multi-Partner Solution' },
)

export const WhatsAppBusinessSolutionCreateResponseSchema = t.Object(
  {
    solution_id: t.String({
      pattern: '^[0-9]+$',
      example: '1234567890123456',
      description:
        'Unique identifier for the newly created Multi-Partner Solution.\nUse this ID for subsequent solution management operations.\n',
    }),
  },
  { description: 'Successful response containing the created solution identifier' },
)

export const GraphAPIError1Schema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'Invalid parameter value for owner_permissions',
        description: 'Human-readable error message describing the issue',
      }),
      type: t.String({
        example: 'OAuthException',
        description: 'Error type classification for programmatic handling',
      }),
      code: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Numeric error code for specific error identification',
      }),
      error_subcode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 33,
          description: 'More specific error subcode when applicable',
        }),
      ),
      fbtrace_id: t.Optional(
        t.String({
          example: 'A1B2C3D4E5F6G7H8',
          description: 'Facebook trace ID for debugging and support purposes',
        }),
      ),
      is_transient: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Indicates whether this error is temporary and the request should be retried',
        }),
      ),
      error_user_title: t.Optional(
        t.String({
          example: 'Permission Denied',
          description: 'User-friendly error title for display purposes',
        }),
      ),
      error_user_msg: t.Optional(
        t.String({
          example: "Your app doesn't have permission to access this resource",
          description: 'User-friendly error message for display purposes',
        }),
      ),
    }),
  },
  { description: 'Standard Graph API error response structure' },
)

export const WhatsAppBusinessSolutionStatusSchema = t.UnionEnum(
  ['DRAFT', 'INITIATED', 'ACTIVE', 'REJECTED', 'DEACTIVATED'],
  {
    example: 'ACTIVE',
    description: 'Current effective status of the Multi-Partner Solution',
    default: undefined,
  },
)

export const WhatsAppBusinessSolutionPendingStatusSchema = t.UnionEnum(
  ['PENDING_ACTIVATION', 'PENDING_DEACTIVATION', 'NONE'],
  {
    example: 'NONE',
    description: 'Status of any pending solution status transition requests',
    default: undefined,
  },
)

export const ApplicationNodeSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '9876543210987654',
        description: 'Unique identifier for the Meta application',
      }),
    ),
    name: t.Optional(
      t.String({ example: 'Solution Partner App', description: 'Name of the Meta application' }),
    ),
  },
  { description: 'Meta application that owns the Multi-Partner Solution' },
)

export const WhatsAppBusinessAccountPermissionTaskSchema = t.UnionEnum(
  [
    'MANAGE',
    'DEVELOP',
    'MANAGE_TEMPLATES',
    'MANAGE_PHONE',
    'VIEW_COST',
    'MANAGE_EXTENSIONS',
    'VIEW_PHONE_ASSETS',
    'MANAGE_PHONE_ASSETS',
    'VIEW_TEMPLATES',
    'VIEW_INSIGHTS',
    'RECEIVE_INCOMING_MESSAGES',
    'MANAGE_BILLING',
    'MANAGE_USERS',
    'MESSAGING',
    'FULL_CONTROL',
  ],
  {
    example: 'MANAGE',
    description: 'Granular permission tasks for WhatsApp Business Account access',
    default: undefined,
  },
)

export const WhatsAppBusinessSolutionSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the Multi-Partner Solution',
    }),
    name: t.String({
      minLength: 2,
      maxLength: 75,
      example: 'E-commerce Integration Solution',
      description: 'Human-readable name of the Multi-Partner Solution',
    }),
    status: WhatsAppBusinessSolutionStatusSchema,
    status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
    owner_app: t.Optional(ApplicationNodeSchema),
    owner_permissions: t.Optional(
      t.Array(WhatsAppBusinessAccountPermissionTaskSchema, {
        example: ['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES'],
        description: 'List of WhatsApp Business Account permissions granted to the solution owner',
      }),
    ),
  },
  { description: 'Multi-Partner Solution details and configuration' },
)

export const WhatsAppBusinessSolutionApplicationRoleSchema = t.UnionEnum(['OWNER', 'PARTNER'], {
  example: 'OWNER',
  description: 'Role of the application in relation to the Multi-Partner Solution',
  default: undefined,
})

export const WhatsAppBusinessSolutionsResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(WhatsAppBusinessSolutionSchema, { description: 'Array of Multi-Partner Solutions' }),
    ),
    paging: t.Optional(CursorPagingSchema),
  },
  { description: 'Response containing list of Multi-Partner Solutions with pagination' },
)

export const CursorPaging1Schema = t.Object(
  {
    cursors: t.Optional(
      t.Object({
        before: t.Optional(
          t.String({
            example: 'MAZDZD',
            description: 'Cursor pointing to the start of the page of data that has been returned',
          }),
        ),
        after: t.Optional(
          t.String({
            example: 'MTAxNTExOTQ1MjAwNzI5NDE',
            description: 'Cursor pointing to the end of the page of data that has been returned',
          }),
        ),
      }),
    ),
    previous: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890/whatsapp_business_solutions?before=MAZDZD',
        description: 'Graph API endpoint URL for the previous page of data',
      }),
    ),
    next: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890/whatsapp_business_solutions?after=MTAxNTExOTQ1MjAwNzI5NDE',
        description: 'Graph API endpoint URL for the next page of data',
      }),
    ),
  },
  { description: 'Cursor-based pagination information' },
)

export const AddPhoneNumbersRequestSchema = t.Object(
  {
    phone_number: t.String({
      example: '+1234567890',
      description:
        'Phone number to add to the business account. Accepts E.164 format or formatted numbers\nwith spaces, hyphens, and parentheses (e.g., +1234567890, +1 (631) 555-1000, +1-631-555-1000).\nThe phone number will be normalized and validated by the endpoint.\n',
    }),
  },
  { description: 'Request payload for adding a phone number to a business account' },
)

export const AddPhoneNumbersResponseSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the preverified phone number entity that was created',
    }),
  },
  { description: 'Response containing the ID of the successfully added phone number' },
)

export const PhoneNumberVerificationStatusSchema = t.UnionEnum(
  ['VERIFIED', 'PENDING', 'FAILED', 'EXPIRED'],
  {
    example: 'VERIFIED',
    description: 'Current verification status of the pre-verified phone number',
    default: undefined,
  },
)

export const PhoneNumberAvailabilityStatusSchema = t.UnionEnum(
  ['AVAILABLE', 'IN_USE', 'RESERVED', 'UNAVAILABLE'],
  {
    example: 'AVAILABLE',
    description: 'Current availability status of the pre-verified phone number',
    default: undefined,
  },
)

export const WhatsAppBusinessFeatureSchema = t.UnionEnum(
  ['MESSAGING', 'BUSINESS_PROFILE', 'WEBHOOKS', 'TEMPLATES', 'ANALYTICS', 'COMMERCE', 'FLOWS'],
  {
    example: 'MESSAGING',
    description: 'WhatsApp Business features supported by the phone number',
    default: undefined,
  },
)

export const PreVerifiedPhoneNumberSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the pre-verified phone number',
    }),
    display_phone_number: t.String({
      example: '+1 (555) 123-4567',
      description: 'Formatted display version of the phone number',
    }),
    country_prefix: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 999,
        example: 1,
        description: 'Country code prefix for the phone number',
      }),
    ),
    verification_status: PhoneNumberVerificationStatusSchema,
    availability_status: t.Optional(PhoneNumberAvailabilityStatusSchema),
    created_time: t.Optional(
      t.Date({
        example: '2024-01-15T10:30:00Z',
        description: 'Timestamp when the phone number was pre-verified',
      }),
    ),
    last_updated: t.Optional(
      t.Date({
        example: '2024-01-20T14:45:00Z',
        description: 'Timestamp when the phone number information was last updated',
      }),
    ),
    supported_features: t.Optional(
      t.Array(WhatsAppBusinessFeatureSchema, {
        example: ['MESSAGING', 'BUSINESS_PROFILE', 'WEBHOOKS'],
        description: 'List of WhatsApp Business features supported by this phone number',
      }),
    ),
    country_code: t.Optional(
      t.String({
        pattern: '^[A-Z]{2}$',
        example: 'US',
        description: 'ISO 3166-1 alpha-2 country code for the phone number',
      }),
    ),
    region: t.Optional(
      t.String({
        example: 'North America',
        description: 'Geographic region or area for the phone number',
      }),
    ),
  },
  { description: 'Pre-verified phone number details and status information' },
)

export const PreVerifiedPhoneNumbersResponseSchema = t.Object(
  {
    data: t.Array(PreVerifiedPhoneNumberSchema, {
      description: 'List of pre-verified phone numbers',
    }),
    paging: t.Optional(CursorPagingSchema),
  },
  { description: 'Response containing list of pre-verified phone numbers' },
)

export const CursorPaging2Schema = t.Object(
  {
    cursors: t.Optional(
      t.Object({
        before: t.Optional(
          t.String({
            example: 'QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVks4ZD0',
            description: 'Cursor pointing to the start of the page of data that has been returned',
          }),
        ),
        after: t.Optional(
          t.String({
            example: 'QVFIUjJ5WjBpMGpJWXprYzVYaVhabW9PVks4ZD0',
            description: 'Cursor pointing to the end of the page of data that has been returned',
          }),
        ),
      }),
    ),
    next: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890123456/preverified_numbers?after=QVFIUjJ5WjBpMGpJWXprYzVYaVhabW9PVks4ZD0',
        description: 'Graph API endpoint URL for the next page of results',
      }),
    ),
    previous: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890123456/preverified_numbers?before=QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVks4ZD0',
        description: 'Graph API endpoint URL for the previous page of results',
      }),
    ),
  },
  { description: 'Cursor-based pagination information' },
)

export const AccountReviewStatusSchema = t.UnionEnum(
  ['APPROVED', 'PENDING', 'REJECTED', 'RESTRICTED'],
  {
    example: 'APPROVED',
    description: 'Review status of the WhatsApp Business Account',
    default: undefined,
  },
)

export const OwnershipTypeSchema = t.UnionEnum(['SELF_OWNED', 'CLIENT_OWNED', 'AGENCY_OWNED'], {
  example: 'CLIENT_OWNED',
  description: 'Type of ownership for the WhatsApp Business Account',
  default: undefined,
})

export const SubscribedAppSchema = t.Object(
  {
    id: t.Optional(t.String({ example: '9876543210987654', description: 'Application ID' })),
    name: t.Optional(
      t.String({ example: 'WhatsApp Integration App', description: 'Application name' }),
    ),
  },
  { description: 'Application subscribed to the WABA' },
)

export const OnBehalfOfBusinessInfoSchema = t.Object(
  {
    id: t.Optional(t.String({ example: '5678901234567890', description: 'Business ID' })),
    name: t.Optional(t.String({ example: 'Partner Business Inc', description: 'Business name' })),
  },
  { description: 'Information about the business on whose behalf the WABA operates' },
)

export const BusinessScheduleSchema = t.Object(
  {
    day_of_week: t.Optional(
      t.UnionEnum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'], {
        example: 'MONDAY',
        default: undefined,
      }),
    ),
    open_time: t.Optional(
      t.String({
        pattern: '^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$',
        example: '09:00',
        description: 'Opening time in HH:MM format',
      }),
    ),
    close_time: t.Optional(
      t.String({
        pattern: '^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$',
        example: '17:00',
        description: 'Closing time in HH:MM format',
      }),
    ),
  },
  { description: 'Business hours schedule information' },
)

export const DCCConfigSchema = t.Object(
  {
    enabled: t.Optional(t.Boolean({ example: true, description: 'Whether DCC is enabled' })),
    policy_url: t.Optional(
      t.String({ example: 'https://example.com/dcc-policy', description: 'URL to the DCC policy' }),
    ),
  },
  { description: 'Data and Content Control configuration' },
)

export const MessageTemplateSchema = t.Object(
  {
    id: t.Optional(t.String({ example: 'template_123456', description: 'Template ID' })),
    name: t.Optional(t.String({ example: 'welcome_message', description: 'Template name' })),
    status: t.Optional(
      t.UnionEnum(['APPROVED', 'PENDING', 'REJECTED', 'DISABLED'], {
        example: 'APPROVED',
        default: undefined,
      }),
    ),
  },
  { description: 'Message template information' },
)

export const PhoneNumberSchema = t.Object(
  {
    id: t.Optional(t.String({ example: '1234567890123456', description: 'Phone number ID' })),
    display_phone_number: t.Optional(
      t.String({ example: '+1 (555) 123-4567', description: 'Formatted phone number for display' }),
    ),
    verified_name: t.Optional(
      t.String({
        example: 'Example Business',
        description: 'Verified business name for the phone number',
      }),
    ),
  },
  { description: 'Phone number associated with the WABA' },
)

export const WhatsAppBusinessAccountSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the WhatsApp Business Account',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 255,
      example: 'My WhatsApp Business Account',
      description: 'Human-readable name of the WhatsApp Business Account',
    }),
    account_review_status: t.Optional(AccountReviewStatusSchema),
    purchase_order_number: t.Optional(
      t.String({
        example: 'PO-2023-001234',
        description: 'Purchase order number associated with the account',
      }),
    ),
    audiences: t.Optional(
      t.Array(t.String(), {
        example: ['customers', 'prospects'],
        description: 'List of audience segments associated with the account',
      }),
    ),
    ownership_type: t.Optional(OwnershipTypeSchema),
    subscribed_apps: t.Optional(
      t.Array(SubscribedAppSchema, { description: 'List of applications subscribed to this WABA' }),
    ),
    business_verification_status: t.Optional(BusinessVerificationStatusSchema),
    country: t.Optional(
      t.String({
        pattern: '^[A-Z]{2}$',
        example: 'US',
        description: 'Country code where the WABA is registered',
      }),
    ),
    currency: t.Optional(
      t.String({
        pattern: '^[A-Z]{3}$',
        example: 'USD',
        description: 'Currency code for the WABA',
      }),
    ),
    timezone_id: t.Optional(
      t.String({ example: '1', description: 'Timezone identifier for the WABA' }),
    ),
    on_behalf_of_business_info: t.Optional(OnBehalfOfBusinessInfoSchema),
    schedules: t.Optional(
      t.Array(BusinessScheduleSchema, { description: 'Business hours and scheduling information' }),
    ),
    is_enabled_for_insights: t.Optional(
      t.Boolean({ example: true, description: 'Whether insights are enabled for this WABA' }),
    ),
    dcc_config: t.Optional(DCCConfigSchema),
    message_templates: t.Optional(
      t.Array(MessageTemplateSchema, { description: 'Message templates associated with the WABA' }),
    ),
    phone_numbers: t.Optional(
      t.Array(PhoneNumberSchema, { description: 'Phone numbers associated with the WABA' }),
    ),
  },
  { description: 'WhatsApp Business Account details and configuration' },
)

export const BusinessVerificationStatus1Schema = t.UnionEnum(
  ['VERIFIED', 'UNVERIFIED', 'PENDING', 'REJECTED'],
  {
    example: 'VERIFIED',
    description: 'Verification status of the business associated with the WABA',
    default: undefined,
  },
)

export const ClientWhatsAppBusinessAccountsResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(WhatsAppBusinessAccountSchema, {
        description: 'Array of client WhatsApp Business Accounts',
      }),
    ),
    paging: t.Optional(CursorPagingSchema),
  },
  { description: 'Response containing list of client WhatsApp Business Accounts' },
)

export const CursorPaging3Schema = t.Object(
  {
    cursors: t.Optional(
      t.Object({
        before: t.Optional(
          t.String({
            example: 'QVFIUjNpUWpVWmRBd0Dn',
            description: 'Cursor pointing to the start of the page of data',
          }),
        ),
        after: t.Optional(
          t.String({
            example: 'QVFIUjNpUWpVWmRBd0Rn',
            description: 'Cursor pointing to the end of the page of data',
          }),
        ),
      }),
    ),
    previous: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890/client_whatsapp_business_accounts?before=QVFIUjNpUWpVWmRBd0Dn',
        description: 'URL for the previous page of results',
      }),
    ),
    next: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890/client_whatsapp_business_accounts?after=QVFIUjNpUWpVWmRBd0Rn',
        description: 'URL for the next page of results',
      }),
    ),
  },
  { description: 'Cursor-based pagination information' },
)

export const MMLiteOnboardingRequestSchema = t.Object(
  {
    request_id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the MM Lite onboarding request',
    }),
  },
  { description: 'MM Lite onboarding request details' },
)

export const WhatsAppBusinessAccount1Schema = t.Object(
  {
    id: t.String({
      example: '104996122399160',
      description: 'Unique identifier for the WhatsApp Business Account',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'Lucky Shrub',
      description: 'Human-readable name of the WhatsApp Business Account',
    }),
    message_template_namespace: t.String({
      example: '58e6d318_b627_4112_b9c7_2961197553ea',
      description: 'Namespace identifier for message templates associated with this account',
    }),
    timezone_id: t.String({
      example: '1',
      description: 'Timezone identifier for the WhatsApp Business Account',
    }),
  },
  { description: 'WhatsApp Business Account owned by the business' },
)

export const WhatsAppBusinessTypeSchema = t.UnionEnum(['ENTERPRISE', 'SMB'], {
  example: 'ENTERPRISE',
  description: 'Type of WhatsApp Business Account',
  default: undefined,
})

export const WhatsAppBusinessAccountOnboardingFilterSchema = t.UnionEnum(
  ['ONBOARDED', 'NOT_ONBOARDED', 'ALL'],
  {
    example: 'ONBOARDED',
    description: 'Filter for accounts based on onboarding status',
    default: undefined,
  },
)

export const WhatsAppBusinessAccountsConnectionSchema = t.Object(
  {
    data: t.Array(WhatsAppBusinessAccountSchema, {
      description: 'Array of owned WhatsApp Business Account records',
    }),
    paging: t.Optional(CursorPagingSchema),
  },
  { description: 'Paginated collection of owned WhatsApp Business Accounts' },
)

export const CursorPaging4Schema = t.Object(
  {
    cursors: t.Optional(
      t.Object({
        before: t.Optional(
          t.String({
            example:
              'QVFIUnpPVXRnY3BPN19rTVItOG51T291YURjV3BaeXRXU29adDVreS04ekhSNl9YWTlfdmN3SHlyTEk1a2FRdnlWanBqM1FuQm1uZAHhfYl9UMTNCYjM3MWV3',
            description: 'Cursor pointing to the start of the page of data that has been returned',
          }),
        ),
        after: t.Optional(
          t.String({
            example:
              'QVFIUjBrRUs5QVJuUDhDSmZARMlc2dXRYNXBmMjMtRUt3SmFlbk9PRk43azdiN1VQaW1HcnRkejFzZATNoNDdTdGVWMDhjamVvY25HWnI4WjIzX0hYSk40NHhB',
            description: 'Cursor pointing to the end of the page of data that has been returned',
          }),
        ),
      }),
    ),
    next: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890/owned_whatsapp_business_accounts?after=QVFIUjBrRUs5QVJuUDhDSmZARMlc2dXRYNXBmMjMtRUt3SmFlbk9PRk43azdiN1VQaW1HcnRkejFzZATNoNDdTdGVWMDhjamVvY25HWnI4WjIzX0hYSk40NHhB',
        description: 'URL for the next page of results',
      }),
    ),
    previous: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890/owned_whatsapp_business_accounts?before=QVFIUnpPVXRnY3BPN19rTVItOG51T291YURjV3BaeXRXU29adDVreS04ekhSNl9YWTlfdmN3SHlyTEk1a2FRdnlWanBqM1FuQm1uZAHhfYl9UMTNCYjM3MWV3',
        description: 'URL for the previous page of results',
      }),
    ),
  },
  { description: 'Cursor-based pagination information' },
)

export const PreVerifiedPhoneNumberShareRequestSchema = t.Object(
  {
    preverified_id: t.String({
      pattern: '^[0-9]+$',
      example: '1234567890123456',
      description:
        'Unique identifier of the pre-verified phone number to be shared.\nMust be a valid phone number ID that the requesting business owns or has sharing rights to.\n',
    }),
    partner_business_id: t.String({
      pattern: '^[0-9]+$',
      example: '9876543210987654',
      description:
        'Business ID of the partner business that will receive access to the pre-verified phone number.\nMust be a valid business entity accessible to the requesting app.\n',
    }),
  },
  { description: 'Request payload for sharing a pre-verified phone number with another business' },
)

export const PreVerifiedPhoneNumberPermissionSchema = t.UnionEnum(
  ['MESSAGING', 'VIEW_DETAILS', 'MANAGE_SETTINGS', 'VIEW_ANALYTICS', 'MANAGE_WEBHOOKS'],
  {
    example: 'MESSAGING',
    description: 'Specific permissions that can be granted for shared pre-verified phone numbers',
    default: undefined,
  },
)

export const PreVerifiedPhoneNumberShareResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the sharing operation was successful',
    }),
  },
  { description: 'Response containing details of the successful phone number sharing operation' },
)

export const SharingStatusSchema = t.UnionEnum(['ACTIVE', 'PENDING', 'EXPIRED', 'REVOKED'], {
  example: 'ACTIVE',
  description: 'Current status of the phone number sharing relationship',
  default: undefined,
})

export const SharedPreVerifiedPhoneNumberSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '1234567890123456',
        description: 'Unique identifier for the pre-verified phone number',
      }),
    ),
    display_phone_number: t.Optional(
      t.String({
        example: '+1 (555) 123-4567',
        description: 'Formatted display version of the phone number',
      }),
    ),
    country_prefix: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 999,
        example: 1,
        description: 'Country code prefix for the phone number',
      }),
    ),
    verification_status: t.Optional(
      t.UnionEnum(['VERIFIED', 'PENDING', 'FAILED'], {
        example: 'VERIFIED',
        description: 'Current verification status of the phone number',
        default: undefined,
      }),
    ),
  },
  { description: 'Details of the shared pre-verified phone number' },
)

export const BusinessSummarySchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '9876543210987654', description: 'Unique identifier for the business' }),
    ),
    name: t.Optional(
      t.String({ example: 'Partner Business Corp', description: 'Name of the business' }),
    ),
    verification_status: t.Optional(
      t.UnionEnum(['VERIFIED', 'UNVERIFIED', 'PENDING'], {
        example: 'VERIFIED',
        description: 'Business verification status',
        default: undefined,
      }),
    ),
  },
  { description: 'Summary information about a business entity' },
)

export const BlockedUserSchema = t.Object({
  messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
  wa_id: t.Optional(t.String({ example: '16505551234' })),
})

export const PaginationCursorsSchema = t.Object({
  after: t.Optional(
    t.String({ example: 'eyJvZAmZAzZAXQiOjAsInZAlcnNpb25JZACI6IjE3Mzc2Nzk2ODgzODM1ODQifQZDZD' }),
  ),
  before: t.Optional(
    t.String({ example: 'eyJvZAmZAzZAXQiOjAsInZAlcnNpb25JZACI6IjE3Mzc2Nzk2ODgzODM1ODQifQZDZD' }),
  ),
})

export const PagingSchema = t.Object({ cursors: t.Optional(PaginationCursorsSchema) })

export const GetBlockedUsersDataSchema = t.Object({
  data: t.Optional(
    t.Array(BlockedUserSchema, {
      example: [{ messaging_product: 'whatsapp', wa_id: '16505551234' }],
    }),
  ),
  paging: t.Optional(PagingSchema),
})

export const BlockedUserOperationSchema = t.Object({
  input: t.Optional(t.String({ example: '+16505551234' })),
  wa_id: t.Optional(t.String({ example: '16505551234' })),
})

export const BlockUsersResultSchema = t.Object({
  added_users: t.Optional(
    t.Array(BlockedUserOperationSchema, {
      example: [{ input: '+16505551234', wa_id: '16505551234' }],
    }),
  ),
})

export const UnblockUsersResultSchema = t.Object({
  removed_users: t.Optional(
    t.Array(BlockedUserOperationSchema, {
      example: [{ input: '+16505551234', wa_id: '16505551234' }],
    }),
  ),
})

export const BlockUsersDataSchema = t.Object({
  block_users: t.Optional(BlockUsersResultSchema),
  messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
})

export const UnblockUsersDataSchema = t.Object({
  block_users: t.Optional(UnblockUsersResultSchema),
  messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
})

export const CallPermissionCheckResponsePayloadSchema = t.Object({
  messaging_product: t.String({ example: 'whatsapp', description: 'Messaging product' }),
  permission: t.Object(
    {
      status: t.UnionEnum(['granted', 'pending', 'denied', 'expired'], {
        example: 'granted',
        description: 'Current permission status for calling this user',
        default: undefined,
      }),
      expiration_time: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1735689600,
          description: 'Unix timestamp when the permission expires (if applicable)',
        }),
      ),
    },
    { description: 'Call permission details' },
  ),
  actions: t.Optional(
    t.Array(
      t.Object({
        action_name: t.UnionEnum(['start_call', 'send_call_permission_request'], {
          example: 'start_call',
          description: 'Name of the action',
          default: undefined,
        }),
        can_perform_action: t.Boolean({
          example: true,
          description: 'Whether the business can perform this action',
        }),
        limits: t.Optional(
          t.Array(
            t.Object({
              time_period: t.String({ example: '24h', description: 'Time period for the limit' }),
              current_usage: t.Integer({
                maximum: 9007199254740991,
                example: 5,
                description: 'Current usage count',
              }),
              max_allowed: t.Integer({
                maximum: 9007199254740991,
                example: 100,
                description: 'Maximum allowed usage',
              }),
              limit_expiration_time: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 1735689600,
                  description: 'Unix timestamp when the limit resets',
                }),
              ),
            }),
            { description: 'Rate limits for this action' },
          ),
        ),
      }),
      { description: 'Available actions and their restrictions' },
    ),
  ),
})

export const CallRequestPayloadSchema = t.Object({
  messaging_product: t.String({ example: 'whatsapp', description: 'Messaging product' }),
  to: t.String({ example: '14085551234', description: 'The number being called (callee)' }),
  action: t.UnionEnum(['connect', 'pre_accept', 'accept', 'reject', 'terminate'], {
    example: 'connect',
    description: 'The action being taken on the given call ID',
    default: undefined,
  }),
  session: t.Optional(
    t.Object(
      {
        sdp_type: t.UnionEnum(['offer', 'answer'], {
          example: 'offer',
          description: 'SDP type - "offer" for connect action, "answer" for accept action',
          default: undefined,
        }),
        sdp: t.String({
          example:
            'v=0\no=- 3626166318745852955 2 IN IP4 127.0.0.1\ns=-\nt=0 0\na=group:BUNDLE 0\na=extmap-allow-mixed\na=msid-semantic: WMS d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e\nm=audio 9 UDP/TLS/RTP/SAVPF 111 63 9 0 8 110 126\nc=IN IP4 0.0.0.0\na=rtcp:9 IN IP4 0.0.0.0\na=ice-ufrag:4g1c\na=ice-pwd:qY/Bb+jQzg5ICn6X4fhJQetk\na=ice-options:trickle\na=fingerprint:sha-256 35:47:24:24:9F:93:C4:3E:DB:37:7F:BB:ED:F8:20:B5:AD:AC:DC:35:C2:7D:67:EE:6C:35:54:DF:A6:00:5C:4A\na=setup:actpass\na=mid:0\na=extmap:1 urn:ietf:params:rtp-hdrext:ssrc-audio-level\na=extmap:2 http://www.webrtc.org/experiments/rtp-hdrext/abs-send-time\na=extmap:3 http://www.ietf.org/id/draft-holmer-rmcat-transport-wide-cc-extensions-01\na=extmap:4 urn:ietf:params:rtp-hdrext:sdes:mid\na=sendrecv\na=msid:d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e 5b4d3d96-ea9b-44a8-87e6-11a1ad21a3bc\na=rtcp-mux\na=rtpmap:111 opus/48000/2\na=rtcp-fb:111 transport-cc\na=fmtp:111 minptime=10;useinbandfec=1\na=rtpmap:63 red/48000/2\na=fmtp:63 111/111\na=rtpmap:9 G722/8000\na=rtpmap:0 PCMU/8000\na=rtpmap:8 PCMA/8000\na=rtpmap:110 telephone-event/48000\na=rtpmap:126 telephone-event/8000\na=ssrc:2220762577 cname:w/zwpg3jXNiTFTdZ\na=ssrc:2220762577 msid:d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e 5b4d3d96-ea9b-44a8-87e6-11a1ad21a3bc\n',
          description:
            'The SDP info of the device on the other end of the call. The SDP must be compliant with RFC 8866',
        }),
      },
      {
        description:
          'Contains the session description protocol (SDP) type and description language',
      },
    ),
  ),
  biz_opaque_callback_data: t.Optional(
    t.String({
      maxLength: 512,
      example: '0fS5cePMok',
      description:
        'An arbitrary string you can pass in that is useful for tracking and logging purposes. Any app subscribed to the "calls" webhook field on your WhatsApp Business Account can receive this string, as it is included in the calls object within the subsequent Call Terminate Webhook payload. Cloud API does not process this field. Maximum 512 characters\n',
    }),
  ),
})

export const CallTerminateRequestPayloadSchema = t.Object({
  messaging_product: t.String({ example: 'whatsapp', description: 'Messaging product' }),
  call_id: t.String({
    example: 'wacid.HBgLMTIxODU1NTI4MjgVAgARGCAyODRQIAFRoA',
    description: 'The WhatsApp call ID',
  }),
  action: t.Literal('terminate', {
    example: 'terminate',
    description: 'Action to terminate the call',
  }),
})

export const CallResponsePayloadSchema = t.Object({
  messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
  calls: t.Optional(
    t.Array(t.Object({ id: t.Optional(t.String({ example: 'wacid.ABGGFjFVU2AfAgo6V' })) }), {
      example: [{ id: 'wacid.ABGGFjFVU2AfAgo6V' }],
    }),
  ),
})

export const CallTerminateResponsePayloadSchema = t.Object({
  success: t.Optional(t.Boolean({ example: true })),
})

export const ErrorObjectSchema = t.Object({
  message: t.String({ description: 'Human-readable description of the error' }),
  type: t.String({ description: 'Error type classification' }),
  code: t.Integer({ maximum: 9007199254740991, description: 'Numeric error code' }),
})

export const ErrorResponseSchema = t.Object({ error: ErrorObjectSchema })

export const ErrorObject1Schema = ErrorObjectSchema

export const ErrorResponse1Schema = ErrorResponseSchema

export const PagingInfoSchema = t.Object({
  cursors: t.Optional(
    t.Object({
      before: t.Optional(t.String({ description: 'Before cursor' })),
      after: t.Optional(t.String({ description: 'After cursor' })),
    }),
  ),
  previous: t.Optional(t.String({ description: 'Previous page URL' })),
  next: t.Optional(t.String({ description: 'Next page URL' })),
})

export const LanguageObjectSchema = t.Object({
  policy: t.Literal('deterministic', {
    example: 'deterministic',
    description: 'The language policy the message should follow.',
  }),
  code: t.String({
    example: 'en_US',
    description: 'The code of the language or locale to use (e.g., `"en"`, `"en_US"`).',
  }),
})

export const TemplateComponentSchema = t.Object({
  type: t.UnionEnum(['header', 'body', 'button'], {
    description: 'Describes the component type.',
    default: undefined,
  }),
  sub_type: t.Optional(
    t.UnionEnum(['quick_reply', 'url', 'catalog'], {
      description:
        'Required when `type=button`. Not used for other types. Type of button to create.',
      default: undefined,
    }),
  ),
  parameters: t.Optional(
    t.Array(t.Unknown(), {
      description: 'Array of parameter objects with the content of the message.',
    }),
  ),
  index: t.Optional(
    t.String({
      pattern: '^[2-6, 11-14]$',
      example: '0',
      description:
        'Required when `type=button`. Not used for other types. Position index of the button (0-9).',
    }),
  ),
})

export const TemplateObjectSchema = t.Object({
  name: t.String({ example: 'TEMPLATE_NAME', description: 'Name of the template.' }),
  language: LanguageObjectSchema,
  components: t.Optional(
    t.Array(TemplateComponentSchema, {
      example: [
        {
          type: 'header',
          parameters: [{ type: 'image', image: { link: 'http(s)://example.com/image.jpg' } }],
        },
        {
          type: 'body',
          parameters: [
            { type: 'text', text: 'Hello {{1}}! Your order of {{2}} is confirmed for {{3}}.' },
          ],
        },
        {
          type: 'button',
          sub_type: 'quick_reply',
          index: '0',
          parameters: [{ type: 'payload', payload: 'ORDER_DETAILS_CLICKED' }],
        },
      ],
      description: 'Array of `components` objects containing the parameters of the message.',
    }),
  ),
})

export const ParameterObjectSchema = t.Object({
  type: t.UnionEnum(['currency', 'date_time', 'document', 'image', 'text', 'video'], {
    description:
      'Describes the parameter type. For text-based templates, only `"currency"`, `"date_time"`, and `"text"` are supported.',
    default: undefined,
  }),
})

export const HeaderComponentSchema = t.Intersect([
  TemplateComponentSchema,
  t.Object({
    type: t.Optional(t.Literal('header')),
    parameters: t.Optional(
      t.Array(ParameterObjectSchema, {
        minItems: 1,
        example: [{ type: 'image', image: { link: 'http(s)://example.com/header_image.jpg' } }],
        description:
          'Parameters for the header component, which can be `image`, `video`, `document`, or `text`. [15, 16]',
      }),
    ),
  }),
])

export const BodyComponentSchema = t.Intersect([
  TemplateComponentSchema,
  t.Object({
    type: t.Optional(t.Literal('body')),
    parameters: t.Optional(
      t.Array(ParameterObjectSchema, {
        example: [
          { type: 'text', text: 'Hi John, your total is' },
          {
            type: 'currency',
            currency: { fallback_value: '$100.00 USD', code: 'USD', amount_1000: 100000 },
          },
        ],
        description:
          'Parameters for the body component, which can be `text`, `currency`, or `date_time`. [17]',
      }),
    ),
  }),
])

export const ButtonParameterObjectSchema = t.Object({
  type: t.UnionEnum(['payload', 'text'], {
    description: 'Indicates the type of parameter for the button.',
    default: undefined,
  }),
})

export const ButtonComponentSchema = t.Intersect([
  TemplateComponentSchema,
  t.Object({
    type: t.Optional(t.Literal('button')),
    sub_type: t.UnionEnum(['quick_reply', 'url', 'catalog'], { default: undefined }),
    index: t.String({ pattern: '^[2-6, 11-14]$' }),
    parameters: t.Array(ButtonParameterObjectSchema, {
      minItems: 1,
      example: [{ type: 'payload', payload: 'VIEW_DETAILS_BUTTON_CLICK' }],
      description:
        'Parameters for the button component, which are `payload` for quick reply or `text` for URL buttons.',
    }),
  }),
])

export const TextParameterSchema = t.Intersect([
  ParameterObjectSchema,
  t.Object({
    type: t.Optional(t.Literal('text')),
    text: t.String({ maxLength: 32768, description: "The message's text." }),
  }),
])

export const CurrencyObjectSchema = t.Object({
  fallback_value: t.String({
    example: 'USD $100.00',
    description: 'Default text if localization fails.',
  }),
  code: t.String({ example: 'USD', description: 'Currency code as defined in ISO 4217.' }),
  amount_1000: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    example: 100000,
    description: 'Amount multiplied by 1000 (e.g., 100000 for $100.00).',
  }),
})

export const CurrencyParameterSchema = t.Intersect([
  ParameterObjectSchema,
  t.Object({ type: t.Optional(t.Literal('currency')), currency: CurrencyObjectSchema }),
])

export const DateTimeObjectSchema = t.Object({
  fallback_value: t.String({
    example: 'December 25, 2024',
    description: 'Default text. For Cloud API, this fallback value is always used.',
  }),
})

export const DateTimeParameterSchema = t.Intersect([
  ParameterObjectSchema,
  t.Object({ type: t.Optional(t.Literal('date_time')), date_time: DateTimeObjectSchema }),
])

export const MediaObjectSchema = t.Union(
  [
    t.Object({
      id: t.String({
        example: 'MEDIA_OBJECT_ID',
        description: 'The media object ID. **Required when `link` is not used.**',
      }),
    }),
    t.Object({
      link: t.String({
        format: 'url',
        example: 'http(s)://example.com/media.mp4',
        description: 'The protocol and URL of the media to be sent (HTTP/HTTPS only).',
      }),
    }),
  ],
  { description: 'A media object. Either `id` or `link` is required.' },
)

export const DocumentParameterSchema = t.Intersect([
  ParameterObjectSchema,
  t.Object({ type: t.Optional(t.Literal('document')), document: MediaObjectSchema }),
])

export const ImageParameterSchema = t.Intersect([
  ParameterObjectSchema,
  t.Object({ type: t.Optional(t.Literal('image')), image: MediaObjectSchema }),
])

export const VideoParameterSchema = t.Intersect([
  ParameterObjectSchema,
  t.Object({ type: t.Optional(t.Literal('video')), video: MediaObjectSchema }),
])

export const ButtonPayloadParameterSchema = t.Intersect([
  ButtonParameterObjectSchema,
  t.Object({
    type: t.Optional(t.Literal('payload')),
    payload: t.String({
      example: 'USER_CLICKED_OPTION_A',
      description:
        'Developer-defined payload that is returned when the quick reply button is clicked.',
    }),
  }),
])

export const ButtonTextParameterSchema = t.Intersect([
  ButtonParameterObjectSchema,
  t.Object({
    type: t.Optional(t.Literal('text')),
    text: t.String({
      example: 'product-details-123',
      description:
        'Developer-provided suffix that is appended to the predefined prefix URL in the template.',
    }),
  }),
])

export const MarketingMessageRequestPayloadSchema = t.Object(
  {
    messaging_product: t.Literal('whatsapp', {
      example: 'whatsapp',
      description: 'Messaging service used. Must be "whatsapp"',
    }),
    recipient_type: t.Literal('individual', {
      example: 'individual',
      description: 'Type of recipient. Must be "individual"',
    }),
    to: t.String({
      example: '16315552222',
      description: 'WhatsApp ID or phone number of the message recipient',
    }),
    type: t.Literal('template', {
      description: 'Type of message. Must be "template" for marketing messages',
    }),
    template: TemplateObjectSchema,
    product_policy: t.Optional(
      t.UnionEnum(['CLOUD_API_FALLBACK', 'STRICT'], {
        example: 'CLOUD_API_FALLBACK',
        description: 'Optional product policy setting',
        default: undefined,
      }),
    ),
    message_activity_sharing: t.Optional(
      t.Boolean({
        example: true,
        description: 'Optional flag to control message activity sharing',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MessageStatusSchema = t.UnionEnum(
  ['accepted', 'held_for_quality_assessment', 'paused'],
  {
    description:
      'The status of a WhatsApp message:\n- `accepted`: The message has been accepted by WhatsApp and is being processed\n- `held_for_quality_assessment`: The message is being held for quality assessment before delivery\n- `paused`: The message delivery has been paused\n',
    default: undefined,
  },
)

export const MarketingMessageResponsePayloadSchema = t.Object({
  contacts: t.Optional(
    t.Array(
      t.Object({
        input: t.Optional(t.String({ example: '16315552222' })),
        wa_id: t.Optional(t.String({ example: '16315552222' })),
      }),
      { example: [{ input: '16315552222', wa_id: '16315552222' }] },
    ),
  ),
  messages: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String({ example: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' })),
        message_status: t.Optional(MessageStatusSchema),
      }),
      { example: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww', message_status: 'accepted' }] },
    ),
  ),
  messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
})

export const MessageContextSchema = t.Object(
  {
    message_id: t.Optional(
      t.String({
        example: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww',
        description: 'The ID of the message to which this message is a reply.',
      }),
    ),
  },
  { description: 'Context information for replying to a message' },
)

export const BaseMessagePropertiesSchema = t.Object(
  {
    messaging_product: t.String({ example: 'whatsapp' }),
    recipient_type: t.UnionEnum(['individual', 'group'], {
      example: 'individual',
      description: 'The type of recipient.',
      default: undefined,
    }),
    to: t.String({
      example: '19505550005',
      description:
        "The recipient's phone number for individual messages, and group-id for group message.",
    }),
    type: t.String({ description: 'The type of message' }),
    context: t.Optional(MessageContextSchema),
  },
  { description: 'Common properties shared by all message types' },
)

export const MediaObject1Schema = t.Union(
  [
    t.Object(
      {
        id: t.String({
          example: 'MEDIA_OBJECT_ID',
          description: 'The media object ID. **Required when `link` is not used.**',
        }),
        caption: t.Optional(
          t.String({ maxLength: 1024, description: 'Optional caption for the media' }),
        ),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        link: t.String({
          format: 'url',
          example: 'http(s)://example.com/media.mp4',
          description: 'The protocol and URL of the media to be sent (HTTP/HTTPS only).',
        }),
        caption: t.Optional(
          t.String({ maxLength: 1024, description: 'Optional caption for the media' }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { description: 'A media object. Either `id` or `link` is required.' },
)

export const TextMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.Optional(t.Literal('text')),
      text: t.Object(
        {
          body: t.Optional(
            t.String({ example: 'Hello World!', description: 'The text of the message.' }),
          ),
          preview_url: t.Optional(t.Boolean()),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
])

export const AudioMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    { type: t.Optional(t.Literal('audio')), audio: MediaObjectSchema },
    { additionalProperties: false },
  ),
])

export const DocumentMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    { type: t.Optional(t.Literal('document')), document: MediaObjectSchema },
    { additionalProperties: false },
  ),
])

export const ImageMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    { type: t.Optional(t.Literal('image')), image: MediaObjectSchema },
    { additionalProperties: false },
  ),
])

export const LocationMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.Optional(t.Literal('location')),
      location: t.Object(
        {
          address: t.Optional(
            t.String({
              example: '1 Hacker Way, Menlo Park, CA 94025',
              description: 'The address of the location.',
            }),
          ),
          latitude: t.Optional(
            t.String({ example: 37.4847, description: 'The latitude of the location.' }),
          ),
          longitude: t.Optional(
            t.String({ example: -122.1486, description: 'The longitude of the location.' }),
          ),
          name: t.Optional(
            t.String({ example: 'Meta HQ', description: 'The name of the location.' }),
          ),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
])

export const VideoMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    { type: t.Optional(t.Literal('video')), video: MediaObjectSchema },
    { additionalProperties: false },
  ),
])

export const StickerMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.Optional(t.Literal('sticker')),
      sticker: t.Union([
        t.Object(
          { id: t.String({ description: 'The ID of the sticker.' }) },
          { additionalProperties: false },
        ),
        t.Object(
          { link: t.String({ description: 'The URL of the sticker.' }) },
          { additionalProperties: false },
        ),
      ]),
    },
    { additionalProperties: false },
  ),
])

export const ReactionMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.Optional(t.Literal('reaction')),
      reaction: t.Object(
        {
          emoji: t.Optional(t.String({ description: 'emoji' })),
          message_id: t.Optional(t.String({ description: 'reacted message-id' })),
        },
        { additionalProperties: false },
      ),
    },
    { additionalProperties: false },
  ),
])

export const HeaderObjectSchema = t.Object(
  {
    type: t.UnionEnum(['text', 'video', 'image', 'document'], {
      description: 'The header type.',
      default: undefined,
    }),
    text: t.Optional(
      t.String({
        maxLength: 60,
        description:
          "Text for the header. Required if 'type' is 'text'. Emojis supported, no markdown.",
      }),
    ),
    sub_text: t.Optional(
      t.String({
        maxLength: 60,
        description: 'Optional sub-text for the header. Emojis supported, no markdown.',
      }),
    ),
    document: t.Optional(MediaObjectSchema),
    image: t.Optional(MediaObjectSchema),
    video: t.Optional(MediaObjectSchema),
  },
  {
    description:
      "Header content displayed on top of a message. Required for 'product_list' type. Cannot be set for 'product' type.",
  },
)

export const BodyObjectSchema = t.Object(
  {
    text: t.String({
      maxLength: 1024,
      description: 'The content of the message body. Emojis and markdown are supported.',
    }),
  },
  {
    description:
      "An object with the body of the message. Optional for 'product' type, required for other interactive message types.",
  },
)

export const FooterObjectSchema = t.Object(
  {
    text: t.String({
      maxLength: 60,
      description: 'The footer content. Emojis, markdown, and links are supported.',
    }),
  },
  { description: 'An object with the footer of the message. Optional.' },
)

export const SectionObjectSchema = t.Object(
  {
    title: t.Optional(
      t.String({
        maxLength: 24,
        description:
          'Title of the section. Required if the message has more than one section. Max 24 characters.',
      }),
    ),
    product_items: t.Optional(
      t.Array(
        t.Object({
          product_retailer_id: t.String({
            description: 'Unique identifier of the product in a catalog.',
          }),
        }),
        { minItems: 1, maxItems: 30, description: 'Array of product objects.' },
      ),
    ),
    rows: t.Optional(
      t.Array(
        t.Object({
          id: t.String({ maxLength: 200, description: 'Unique row identifier.' }),
          title: t.String({ maxLength: 24, description: 'Row title.' }),
          description: t.Optional(
            t.String({ maxLength: 72, description: 'Optional row description.' }),
          ),
        }),
        { maxItems: 10, description: 'Contains a list of rows.' },
      ),
    ),
  },
  { description: 'A section object, used in List Messages and Multi-Product Messages.' },
)

export const ActionObjectSchema = t.Union(
  [
    t.Object({
      button: t.String({
        maxLength: 20,
        description:
          'Button content for List Messages. Cannot be empty, must be unique. Emojis supported, no markdown.',
      }),
      sections: t.Array(SectionObjectSchema, {
        minItems: 1,
        maxItems: 10,
        description: 'Array of section objects.',
      }),
    }),
    t.Object({
      buttons: t.Array(
        t.Object({
          type: t.Literal('reply', {
            description: 'Only supported type is "reply" for Reply Button.',
          }),
          reply: t.Object({
            id: t.String({
              maxLength: 256,
              description: 'Unique identifier for your button. No leading/trailing spaces.',
            }),
            title: t.String({
              maxLength: 20,
              description:
                'Button title. Cannot be empty, must be unique. Emojis supported, no markdown.',
            }),
          }),
        }),
        { minItems: 1, maxItems: 3, description: 'Array of button objects.' },
      ),
    }),
    t.Object({
      catalog_id: t.String({
        description:
          'Unique identifier of the Facebook catalog linked to your WhatsApp Business Account.',
      }),
      product_retailer_id: t.Optional(
        t.String({
          description:
            'Unique identifier of the product in a catalog. Required for Single Product Messages.',
        }),
      ),
      sections: t.Optional(
        t.Array(SectionObjectSchema, {
          minItems: 1,
          maxItems: 10,
          description: 'Array of section objects.',
        }),
      ),
    }),
    t.Object({
      name: t.Literal('catalog_message'),
      parameters: t.Object({
        thumbnail_product_retailer_id: t.String({
          description: 'Product retailer ID for the thumbnail.',
        }),
      }),
    }),
    t.Object({ name: t.Literal('flow'), parameters: t.Union([t.Unknown(), t.Unknown()]) }),
    t.Object({ name: t.Literal('call_permission_request') }),
  ],
  {
    description:
      'Action you want the user to perform after reading the message. Its structure varies by interactive message type.',
  },
)

export const InteractiveObjectSchema = t.Object(
  {
    type: t.UnionEnum(
      [
        'button',
        'call_permission_request',
        'catalog_message',
        'list',
        'product',
        'product_list',
        'flow',
      ],
      { description: 'The type of interactive message to send.', default: undefined },
    ),
    header: t.Optional(HeaderObjectSchema),
    body: t.Optional(BodyObjectSchema),
    footer: t.Optional(FooterObjectSchema),
    action: ActionObjectSchema,
  },
  { description: 'An object containing the content for an interactive message.' },
)

export const InteractiveMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    { type: t.Optional(t.Literal('interactive')), interactive: InteractiveObjectSchema },
    { additionalProperties: false },
  ),
])

export const TemplateMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object({ type: t.Optional(t.Literal('template')), template: TemplateObjectSchema }),
])

export const AddressObjectSchema = t.Object(
  {
    city: t.Optional(t.String({ example: 'Menlo Park', description: 'City name' })),
    country: t.Optional(t.String({ example: 'United States', description: 'Full country name' })),
    country_code: t.Optional(
      t.String({ example: 'us', description: 'Two-letter ISO country code' }),
    ),
    state: t.Optional(t.String({ example: 'CA', description: 'State abbreviation' })),
    street: t.Optional(t.String({ example: '1 Hacker Way', description: 'Street address' })),
    type: t.Optional(
      t.UnionEnum(['HOME', 'WORK'], { description: 'Address type', default: undefined }),
    ),
    zip: t.Optional(t.String({ example: '94025', description: 'ZIP code' })),
  },
  { additionalProperties: false },
)

export const EmailObjectSchema = t.Object(
  {
    email: t.String({ format: 'email', example: 'test@fb.com', description: 'Email address' }),
    type: t.Optional(
      t.UnionEnum(['HOME', 'WORK'], { description: 'Email type', default: undefined }),
    ),
  },
  { additionalProperties: false },
)

export const NameObjectSchema = t.Object(
  {
    first_name: t.Optional(t.String({ example: 'John', description: 'First name' })),
    formatted_name: t.Optional(
      t.String({ example: 'John Smith', description: 'Formatted full name' }),
    ),
    last_name: t.Optional(t.String({ example: 'Smith', description: 'Last name' })),
    middle_name: t.Optional(t.String({ example: 'D.', description: 'Middle name' })),
    prefix: t.Optional(t.String({ example: 'Dr', description: 'Name prefix' })),
    suffix: t.Optional(t.String({ example: 'Jr', description: 'Name suffix' })),
  },
  { additionalProperties: false },
)

export const OrganizationObjectSchema = t.Object(
  {
    company: t.Optional(t.String({ example: 'WhatsApp', description: 'Company name' })),
    department: t.Optional(t.String({ example: 'Design', description: 'Department name' })),
    title: t.Optional(t.String({ example: 'Manager', description: 'Job title' })),
  },
  { additionalProperties: false },
)

export const PhoneObjectSchema = t.Object(
  {
    phone: t.String({ example: '+1 (650) 555-1234', description: 'Phone number' }),
    type: t.Optional(
      t.UnionEnum(['HOME', 'WORK'], { description: 'Phone type', default: undefined }),
    ),
    wa_id: t.Optional(t.String({ example: '16505551234', description: 'WhatsApp ID' })),
  },
  { additionalProperties: false },
)

export const UrlObjectSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['HOME', 'WORK'], { description: 'URL type', default: undefined }),
    ),
    url: t.String({ format: 'uri', example: 'https://www.facebook.com', description: 'URL' }),
  },
  { additionalProperties: false },
)

export const ContactObjectSchema = t.Object(
  {
    addresses: t.Optional(
      t.Array(AddressObjectSchema, { description: 'Full contact address(es)' }),
    ),
    birthday: t.Optional(
      t.Date({ example: '2012-08-18', description: 'Date of birth (YYYY-MM-DD format)' }),
    ),
    emails: t.Optional(t.Array(EmailObjectSchema, { description: 'Contact email address(es)' })),
    name: t.Optional(NameObjectSchema),
    org: t.Optional(OrganizationObjectSchema),
    phones: t.Optional(t.Array(PhoneObjectSchema, { description: 'Contact phone number(s)' })),
    urls: t.Optional(t.Array(UrlObjectSchema, { description: 'Contact URL(s)' })),
  },
  { additionalProperties: false },
)

export const ContactsMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.Optional(t.Literal('contacts')),
      contacts: t.Array(ContactObjectSchema, { minItems: 1, maxItems: 5 }),
    },
    { additionalProperties: false },
  ),
])

export const MessageSchema = t.Union([
  TextMessageSchema,
  AudioMessageSchema,
  DocumentMessageSchema,
  ImageMessageSchema,
  LocationMessageSchema,
  VideoMessageSchema,
  StickerMessageSchema,
  ReactionMessageSchema,
  InteractiveMessageSchema,
  TemplateMessageSchema,
  ContactsMessageSchema,
])

export const MessageResponsePayloadSchema = t.Object({
  contacts: t.Optional(
    t.Array(
      t.Object({
        input: t.Optional(t.String({ example: '48XXXXXXXXX' })),
        wa_id: t.Optional(t.String({ example: '48XXXXXXXXX ' })),
      }),
      { example: [{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }] },
    ),
  ),
  messages: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String({ example: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww' })),
        message_status: t.Optional(MessageStatusSchema),
      }),
      { example: [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww', message_status: 'accepted' }] },
    ),
  ),
  messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
})

export const MarkMessageRequestPayloadSchema = t.Object({
  message_id: t.String({ example: 'wamid.234123' }),
  messaging_product: t.String({ example: 'whatsapp' }),
  status: t.String({ example: 'read' }),
})

export const MarkMessageResponsePayloadSchema = t.Object({
  success: t.Optional(t.Boolean({ example: true })),
})

export const QrCodeDetailsSchema = t.Object(
  {
    code: t.String({
      pattern: '^[A-Z2-7]{14}$',
      example: 'ANED2T5QRU7HG1',
      description: 'Unique 14-character QR code identifier',
    }),
    prefilled_message: t.String({
      example: "Hi! I'm interested in your products. Can you help me?",
      description: 'Pre-filled message text that appears in customer chat',
    }),
    deep_link_url: t.String({
      format: 'uri',
      example: 'https://wa.me/message/ANED2T5QRU7HG1',
      description: 'WhatsApp deep link URL for direct conversation initiation',
    }),
    creation_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1672531200,
        description: 'Unix timestamp when QR code was created (first-party apps only)',
      }),
    ),
    qr_image_url: t.Optional(
      t.String({
        format: 'uri',
        example:
          'https://scontent-iad3-1.xx.fbcdn.net/m1/v/t6/An-H7T8OyTqO07lcRGHlKteuPMKDnx07nua3dGb4i560bVxDscweOV4KoKD_4wCDFoHR_C5LyVjxQISKPxwora1bbFhUEo2nA19ZPLBUVoQSmV12l1x-nuu312jKty-5rmojmde_a0g?ccb=10-5&oh=00_AfASq_vjojFza_9A-HDeRgHM3wZ8yjNprpYBjNKOn8RkSg&oe=64550A9E&_nc_sid=f36290',
        description: 'QR code image download URL (when format specified in fields)',
      }),
    ),
  },
  { description: 'Complete details of a message QR code' },
)

export const QrCodeListSchema = t.Object(
  {
    data: t.Array(QrCodeDetailsSchema, { description: 'Array of QR code objects' }),
    paging: t.Optional(
      t.Object(
        {
          cursors: t.Optional(
            t.Object({
              before: t.Optional(
                t.String({
                  example: 'MTYwNDYxNzIwMA==',
                  description: 'Cursor for accessing the previous page of results',
                }),
              ),
              after: t.Optional(
                t.String({
                  example: 'MTYwNDYxNzIwMQ==',
                  description: 'Cursor for accessing the next page of results',
                }),
              ),
            }),
          ),
          previous: t.Optional(
            t.String({
              format: 'uri',
              example:
                'https://graph.facebook.com/v23.0/1234567890123456/message_qrdls?before=MTYwNDYxNzIwMA==',
              description: 'URL for the previous page of results',
            }),
          ),
          next: t.Optional(
            t.String({
              format: 'uri',
              example:
                'https://graph.facebook.com/v23.0/1234567890123456/message_qrdls?after=MTYwNDYxNzIwMQ==',
              description: 'URL for the next page of results',
            }),
          ),
        },
        {
          description:
            'Pagination information for navigating through large result sets.\nContains cursors for accessing previous and next pages of results.\n',
        },
      ),
    ),
  },
  { description: 'List of message QR codes with pagination information' },
)

export const CreateQrCodeRequestSchema = t.Object(
  {
    prefilled_message: t.String({
      maxLength: 140,
      example: "Hi! I'm interested in your products. Can you help me?",
      description: 'Pre-filled message text (max 140 characters) that appears in customer chat',
    }),
    generate_qr_image: t.Optional(
      t.UnionEnum(['PNG', 'SVG'], {
        example: 'SVG',
        description: 'QR image format. When specified, response includes qr_image_url',
        default: undefined,
      }),
    ),
  },
  { description: 'Request payload for creating a new message QR code' },
)

export const UpdateQrCodeRequestSchema = t.Object(
  {
    code: t.String({
      pattern: '^[A-Z2-7]{14}$',
      minLength: 14,
      maxLength: 14,
      example: 'ANED2T5QRU7HG1',
      description: '14-character QR code identifier to update',
    }),
    prefilled_message: t.String({
      maxLength: 140,
      example: "Hello! I'd like to know more about your latest offers.",
      description: 'New pre-filled message text (max 140 characters)',
    }),
  },
  { description: 'Request payload for updating an existing message QR code' },
)

export const QrCodeResponseSchema = t.Object(
  {
    code: t.String({
      pattern: '^[A-Z2-7]{14}$',
      example: 'ANED2T5QRU7HG1',
      description:
        'Unique 14-character identifier for the QR code. This code is used\nfor future updates or deletions.\n',
    }),
    prefilled_message: t.String({
      example: "Hi! I'm interested in your products. Can you help me?",
      description:
        'The pre-filled message text associated with this QR code.\nThis text appears when customers use the QR code.\n',
    }),
    deep_link_url: t.String({
      format: 'uri',
      example: 'https://wa.me/message/ANED2T5QRU7HG1',
      description:
        'WhatsApp deep link URL that can be used directly without QR code scanning.\nCustomers can click this link to start a conversation with the pre-filled message.\n',
    }),
    qr_image_url: t.Optional(
      t.String({
        format: 'uri',
        example:
          'https://scontent-iad3-2.xx.fbcdn.net/m1/v/t6/An-psFmLBls2NFXnhhkSVqwIHEqCTQoNKTLxxlOeci0Wbsukd2RLiwZalHrXwqT5RTFSzOhyw6OLvJJO0itaQtJI1BS2WkNcV67wR3GNx7ZX1tFSNCbpo1e6KPptKF1GbVGzmUfkgSPX?ccb=10-5&oh=00_AfAOAr6oRA2OKV_Ur3GUh4em57sACxUkfhXHsObiFrxOsA&oe=64DCCEF6&_nc_sid=5a413f',
        description:
          'URL to download the QR code image. Only present if generate_qr_image\nparameter was specified in the request. Image format matches the requested format.\n',
      }),
    ),
  },
  { description: 'Response containing QR code details after creation or update' },
)

export const GraphAPIError2Schema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'Invalid prefilled_message length. Maximum 140 characters allowed',
        description: 'Human-readable error message',
      }),
      type: t.String({ example: 'OAuthException', description: 'Error category type' }),
      code: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Numeric error code',
      }),
      error_subcode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 33,
          description: 'More specific error subcode when available',
        }),
      ),
      fbtrace_id: t.Optional(
        t.String({
          example: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
          description: 'Unique identifier for debugging and support requests with Meta',
        }),
      ),
      is_transient: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Indicates whether this error is temporary and the request should be retried',
        }),
      ),
      error_user_title: t.Optional(
        t.String({
          example: 'Invalid Request',
          description: 'User-friendly error title for display purposes',
        }),
      ),
      error_user_msg: t.Optional(
        t.String({
          example:
            'The message text you provided is too long. Please keep it under 140 characters.',
          description: 'User-friendly error message for display purposes',
        }),
      ),
    }),
  },
  { description: 'Standard Graph API error response' },
)

export const QrCodeResponse1Schema = t.Object(
  {
    data: t.Array(QrCodeDetailsSchema, {
      minItems: 1,
      maxItems: 1,
      description:
        'Array containing the single QR code object (maintains consistency with collection endpoint)',
    }),
  },
  { description: 'Individual QR code response containing a single QR code in data array format' },
)

export const DeleteQrCodeResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the QR code was successfully deleted',
    }),
  },
  { description: 'Response confirming successful QR code deletion' },
)

export const GraphAPIError3Schema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'QR code not found',
        description: 'Human-readable error message',
      }),
      type: t.String({ example: 'OAuthException', description: 'Error category type' }),
      code: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Numeric error code',
      }),
      error_subcode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 33,
          description: 'More specific error subcode when available',
        }),
      ),
      fbtrace_id: t.Optional(
        t.String({
          example: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
          description: 'Unique identifier for debugging and support requests with Meta',
        }),
      ),
      is_transient: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Indicates whether this error is temporary and the request should be retried',
        }),
      ),
      error_user_title: t.Optional(
        t.String({
          example: 'QR Code Not Found',
          description: 'User-friendly error title for display purposes',
        }),
      ),
      error_user_msg: t.Optional(
        t.String({
          example: "The QR code you're trying to access doesn't exist or has been deleted",
          description: 'User-friendly error message for display purposes',
        }),
      ),
    }),
  },
  { description: 'Standard Graph API error response' },
)

export const EncryptedMessageRequestSchema = t.Object(
  {
    messaging_product: t.Literal('whatsapp', {
      example: 'whatsapp',
      description: 'Messaging service used for the request. Use whatsapp.',
    }),
    encrypted_contents: t.String({
      example: 'eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ...',
      description:
        'JWE payload with encrypted messages structure. This should be a valid JWE token containing the encrypted message payload.',
    }),
  },
  { additionalProperties: false },
)

export const EncryptedMessageResponseSchema = t.Object({
  encrypted_contents: t.String({
    example: 'eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ...',
    description:
      'JWE payload with encrypted messages response structure. Contains the encrypted response from the WhatsApp Business API.',
  }),
})

export const ErrorResponse2Schema = t.Object({
  error: t.Optional(
    t.Object({
      message: t.Optional(
        t.String({
          example: 'Invalid JWE token format',
          description: 'Error message describing what went wrong',
        }),
      ),
      type: t.Optional(t.String({ example: 'OAuthException', description: 'Error type' })),
      code: t.Optional(
        t.Integer({ maximum: 9007199254740991, example: 400, description: 'Error code' }),
      ),
      error_subcode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1234567,
          description: 'Error subcode for more specific error identification',
        }),
      ),
    }),
  ),
})

export const WhatsAppBusinessAppealStatusSchema = t.UnionEnum(
  ['PENDING', 'APPROVED', 'REJECTED', 'UNDER_REVIEW', 'EXPIRED', 'CANCELLED'],
  {
    example: 'PENDING',
    description: 'Official Business Account appeal and verification status',
    default: undefined,
  },
)

export const OfficialBusinessAccountStatusSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the WhatsApp Business Account phone number',
    }),
    oba_status: WhatsAppBusinessAppealStatusSchema,
    status_message: t.String({
      example: 'Your Official Business Account application is under review',
      description: 'Human-readable message describing the current Official Business Account status',
    }),
  },
  {
    description:
      'Official Business Account status information for a WhatsApp Business Account phone number',
  },
)

export const OfficialBusinessAccountUpdateRequestSchema = t.Object(
  {
    business_website_url: t.String({
      format: 'uri',
      example: 'https://www.meta.com',
      description: 'Official business website URL',
    }),
    primary_country_of_operation: t.String({
      example: 'US',
      description: 'Primary country where the business operates',
    }),
    primary_language: t.Optional(
      t.String({ example: 'en_US', description: 'Primary language used by the business' }),
    ),
    parent_business_or_brand: t.Optional(
      t.String({
        maxLength: 255,
        example: 'Acme Corporation Ltd',
        description: 'Parent business or brand name',
      }),
    ),
    supporting_links: t.Optional(
      t.Array(t.String({ format: 'uri' }), {
        minItems: 5,
        maxItems: 10,
        example: [
          'https://www.example.com/press1',
          'https://www.example.com/press2',
          'https://www.example.com/press3',
          'https://www.example.com/press4',
          'https://www.example.com/press5',
        ],
        description:
          'Supporting links that demonstrate business notability (minimum 5, maximum 10)',
      }),
    ),
    additional_supporting_information: t.Optional(
      t.String({
        maxLength: 1000,
        example: 'Leading provider of innovative business solutions',
        description: 'Additional information to support the Official Business Account application',
      }),
    ),
  },
  { description: 'Request payload for updating Official Business Account status' },
)

export const OfficialBusinessAccountUpdateResponseSchema = t.Object(
  {
    success: t.Boolean({ example: true, description: 'Indicates if the operation was successful' }),
    message: t.String({
      example: 'Official Business Account application submitted successfully',
      description: 'Human-readable message describing the result of the operation',
    }),
    updated_status: t.Optional(OfficialBusinessAccountStatusSchema),
    tracking_id: t.Optional(
      t.String({
        example: 'oba_req_1234567890abcdef',
        description: 'Unique identifier for tracking the application/update request',
      }),
    ),
  },
  { description: 'Response for Official Business Account status update operation' },
)

export const PhoneNumberInfoSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '1906385232743451',
        description: 'The ID associated with the phone number',
      }),
    ),
    display_phone_number: t.Optional(
      t.String({
        example: '+1 631-555-5555',
        description: 'The string representation of the phone number',
      }),
    ),
    verified_name: t.Optional(
      t.String({
        example: "Jasper's Market",
        description: 'The verified name associated with the phone number',
      }),
    ),
    quality_rating: t.Optional(
      t.UnionEnum(['GREEN', 'YELLOW', 'RED', 'NA'], {
        example: 'GREEN',
        description:
          'The quality rating of the phone number based on how messages have been received by recipients in recent days.\n- GREEN: High Quality\n- YELLOW: Medium Quality\n- RED: Low Quality\n- NA: Quality has not been determined\n',
        default: undefined,
      }),
    ),
    code_verification_status: t.Optional(
      t.UnionEnum(['VERIFIED', 'UNVERIFIED'], {
        example: 'VERIFIED',
        description:
          'The two-step verification status for the phone number indicating whether the number has completed two-step verification.\n- VERIFIED: Phone number has completed two-step verification\n- UNVERIFIED: Two-step verification is pending or incomplete\n',
        default: undefined,
      }),
    ),
    name_status: t.Optional(
      t.UnionEnum(
        ['APPROVED', 'AVAILABLE_WITHOUT_REVIEW', 'DECLINED', 'EXPIRED', 'PENDING_REVIEW', 'NONE'],
        {
          example: 'AVAILABLE_WITHOUT_REVIEW',
          description:
            'The status of a display name associated with a specific phone number.\n- APPROVED: The display name has been approved and is ready to use.\n- AVAILABLE_WITHOUT_REVIEW: The display name is ready to use without review.\n- DECLINED: The display name has not been approved.\n- EXPIRED: The display name approval has expired.\n- PENDING_REVIEW: The display name is under review.\n- NONE: No display name verification request exists.\n',
          default: undefined,
        },
      ),
    ),
  },
  { description: 'Phone number information and status' },
)

export const MessageRequestSchema = t.Object(
  {
    messaging_product: t.Literal('whatsapp', {
      example: 'whatsapp',
      description: 'Messaging service used for the request',
    }),
    recipient_type: t.Optional(
      t.UnionEnum(['individual', 'group'], {
        example: 'individual',
        description: 'Type of recipient',
        default: 'individual',
      }),
    ),
    to: t.String({
      example: '+1234567890',
      description: "Recipient's phone number (with country code) or group ID",
    }),
    type: t.UnionEnum(
      [
        'text',
        'image',
        'audio',
        'video',
        'document',
        'location',
        'contacts',
        'template',
        'interactive',
        'reaction',
        'sticker',
      ],
      { example: 'text', description: 'Type of message being sent', default: undefined },
    ),
    text: t.Optional(TextMessageSchema),
    context: t.Optional(MessageContextSchema),
  },
  { description: 'Request to send a message via WhatsApp Business API' },
)

export const TextMessage1Schema = t.Object({
  body: t.String({
    maxLength: 4096,
    example: 'Hello, this is a test message!',
    description: 'Text content of the message',
  }),
  preview_url: t.Optional(
    t.Boolean({ example: false, description: 'Whether to show URL preview', default: false }),
  ),
})

export const MessageContext1Schema = t.Object({
  message_id: t.Optional(
    t.String({
      example: 'wamid.HBgLMTY3NzE4NDM4NjAVAgARGBI5QTRCMEM4RjA2NzY4RTlBNAA=',
      description: 'ID of message being replied to',
    }),
  ),
})

export const CallingSettingsSchema = t.Object({
  status: t.UnionEnum(['enabled', 'disabled'], {
    example: 'enabled',
    description: 'Enable or disable calling feature',
    default: undefined,
  }),
  call_icon_visibility: t.Optional(
    t.UnionEnum(['visible', 'hidden'], {
      example: 'visible',
      description: 'Control visibility of the call icon',
      default: undefined,
    }),
  ),
})

export const SettingsRequestSchema = t.Object(
  { calling: t.Optional(CallingSettingsSchema) },
  { description: 'Request to update phone number settings' },
)

export const RegisterRequestSchema = t.Object({
  messaging_product: t.Literal('whatsapp', {
    example: 'whatsapp',
    description: 'Messaging service used for the request',
  }),
  pin: t.String({
    pattern: '^[0-9]{6}$',
    example: '123456',
    description: '6-digit PIN for two-step verification',
  }),
})

export const VerifyCodeRequestSchema = t.Object({
  code: t.String({
    pattern: '^[0-9]{6}$',
    example: '123456',
    description: '6-digit verification code received via SMS or voice',
  }),
})

export const TwoStepVerificationRequestSchema = t.Object({
  pin: t.String({
    pattern: '^[0-9]{6}$',
    example: '123456',
    description: '6-digit PIN for two-step verification',
  }),
})

export const WhatsAppBusinessAccountToNumberStatusSchema = t.UnionEnum(
  [
    'CONNECTED',
    'DISCONNECTED',
    'PENDING',
    'FLAGGED',
    'RESTRICTED',
    'RATE_LIMITED',
    'MESSAGING_LIMIT_TIER_0',
    'MESSAGING_LIMIT_TIER_1',
    'MESSAGING_LIMIT_TIER_2',
    'MESSAGING_LIMIT_TIER_3',
    'MESSAGING_LIMIT_TIER_4',
  ],
  {
    example: 'CONNECTED',
    description: 'Connection status between WhatsApp Business Account and phone number',
    default: undefined,
  },
)

export const WhatsAppBusinessApiDataSchema = t.Object(
  {
    pin: t.Optional(
      t.String({
        example: '123456',
        description: 'Two-step verification PIN (can be empty string)',
      }),
    ),
    show_security_notifications: t.Optional(
      t.Boolean({ example: true, description: 'Whether to show security notifications' }),
    ),
    notify_user_change_number: t.Optional(
      t.Boolean({ example: false, description: 'Whether to notify users when changing number' }),
    ),
  },
  { description: 'WhatsApp Business API configuration data' },
)

export const WAAPIBusinessGlobalSearchStateStatusSchema = t.UnionEnum(['VISIBLE', 'HIDDEN'], {
  example: 'VISIBLE',
  description: 'Search visibility status for the WhatsApp Business Account',
  default: undefined,
})

export const WebhookConfigurationSchema = t.Object(
  {
    override_callback_uri: t.String({
      format: 'uri',
      example: 'https://your-domain.com/webhook/override',
      description: 'Override callback URI for webhook notifications (can be empty string)',
    }),
    verify_token: t.Optional(
      t.String({
        example: 'YOUR_VERIFY_TOKEN',
        description: 'Token used to verify webhook requests',
      }),
    ),
  },
  { description: 'Webhook configuration settings' },
)

export const PhoneNumberStatusUpdateRequestSchema = t.Object(
  {
    connection_status: t.Optional(WhatsAppBusinessAccountToNumberStatusSchema),
    webhook_url: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://your-domain.com/webhook',
        description: 'Webhook URL for receiving message notifications',
      }),
    ),
    whatsapp_business_api_data: t.Optional(WhatsAppBusinessApiDataSchema),
    pin: t.Optional(
      t.String({
        example: '123456',
        description: 'Two-step verification PIN (can be empty string)',
      }),
    ),
    search_visibility: t.Optional(WAAPIBusinessGlobalSearchStateStatusSchema),
    webhook_configuration: t.Optional(WebhookConfigurationSchema),
    new_display_name: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 75,
        example: 'My Business Name',
        description: 'New display name for name verification request',
      }),
    ),
    username: t.Optional(
      t.String({
        example: 'mybusiness',
        description: 'Username for the WhatsApp Business Account',
      }),
    ),
  },
  { description: 'Request to update phone number status and configuration' },
)

export const ContactResponseSchema = t.Object({
  input: t.String({ example: '+1234567890', description: 'Input phone number' }),
  wa_id: t.Optional(t.String({ example: '1234567890', description: 'WhatsApp ID' })),
})

export const MessageResponseItemSchema = t.Object({
  id: t.String({
    example: 'wamid.HBgLMTY3NzE4NDM4NjAVAgARGBI5QTRCMEM4RjA2NzY4RTlBNAA=',
    description: 'Message ID',
  }),
})

export const MessageResponseSchema = t.Object(
  {
    messaging_product: t.Literal('whatsapp', {
      example: 'whatsapp',
      description: 'Messaging service',
    }),
    contacts: t.Array(ContactResponseSchema, { description: 'Contact information' }),
    messages: t.Array(MessageResponseItemSchema, { description: 'Message information' }),
  },
  { description: 'Response from sending a message' },
)

export const SuccessResponseSchema = t.Object(
  { success: t.Boolean({ example: true, description: 'Operation success status' }) },
  { description: 'Generic success response' },
)

export const GraphAPIError4Schema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'Invalid parameter',
        description: 'Human-readable error message',
      }),
      type: t.String({ example: 'OAuthException', description: 'Error category type' }),
      code: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Numeric error code',
      }),
      error_subcode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 33,
          description: 'More specific error subcode when available',
        }),
      ),
      fbtrace_id: t.Optional(
        t.String({
          example: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
          description: 'Unique identifier for debugging and support requests with Meta',
        }),
      ),
      is_transient: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Indicates whether this error is temporary and the request should be retried',
        }),
      ),
    }),
  },
  { description: 'Standard Graph API error response' },
)

export const DeregisterResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the deregistration was successful',
    }),
  },
  { description: 'Response indicating successful phone number deregistration' },
)

export const GraphAPIError5Schema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'Phone number is not currently linked in Facebook Hosted System',
        description: 'Human-readable error message',
      }),
      type: t.String({ example: 'OAuthException', description: 'Error category type' }),
      code: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Numeric error code',
      }),
      error_subcode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 33,
          description: 'More specific error subcode when available',
        }),
      ),
      fbtrace_id: t.Optional(
        t.String({
          example: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
          description: 'Unique identifier for debugging and support requests with Meta',
        }),
      ),
      is_transient: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Indicates whether this error is temporary and the request should be retried',
        }),
      ),
      error_user_title: t.Optional(
        t.String({
          example: 'Invalid Request',
          description: 'User-friendly error title for display purposes',
        }),
      ),
      error_user_msg: t.Optional(
        t.String({
          example: 'The phone number cannot be deregistered at this time',
          description: 'User-friendly error message for display purposes',
        }),
      ),
    }),
  },
  { description: 'Standard Graph API error response' },
)

export const WhatsAppMessageDeliveryStatusSchema = t.UnionEnum(
  ['SENT', 'DELIVERED', 'READ', 'FAILED', 'DELETED'],
  { example: 'DELIVERED', description: 'Message delivery status', default: undefined },
)

export const WebhookUpdateStateSchema = t.UnionEnum(
  ['PENDING', 'DELIVERED', 'FAILED', 'RETRYING'],
  { example: 'DELIVERED', description: 'State of webhook update delivery', default: undefined },
)

export const MessageDeliveryStatusEventSchema = t.Object(
  {
    id: t.String({
      example: '2345678901234567',
      description: 'Unique identifier for the delivery status event',
    }),
    delivery_status: WhatsAppMessageDeliveryStatusSchema,
    webhook_update_state: t.Optional(WebhookUpdateStateSchema),
    timestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1640995200,
      description: 'Unix timestamp when the delivery status event occurred',
    }),
    application: t.Optional(
      t.Object(
        {
          id: t.Optional(
            t.String({
              example: '9876543210987654',
              description: 'Application ID that processed the event',
            }),
          ),
        },
        { description: 'Application information for the event' },
      ),
    ),
    webhook_uri: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://example.com/webhook',
        description: 'Webhook URI where the event was delivered',
      }),
    ),
    error_description: t.Optional(
      t.String({
        example: 'Webhook endpoint returned HTTP 500',
        description: 'Error description if the delivery failed',
      }),
    ),
  },
  { description: 'Message delivery status event occurrence' },
)

export const PaginationInfoSchema = t.Object(
  {
    cursors: t.Optional(
      t.Object(
        {
          before: t.Optional(
            t.String({ example: 'MAZDZD', description: 'Cursor for the previous page of results' }),
          ),
          after: t.Optional(
            t.String({
              example: 'MTAxNTExOTQ1MjAwNzI5NDE=',
              description: 'Cursor for the next page of results',
            }),
          ),
        },
        { description: 'Pagination cursors for navigation' },
      ),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://graph.facebook.com/v23.0/1234567890123456/message_history?before=MAZDZD',
        description: 'URL for the previous page of results',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        example:
          'https://graph.facebook.com/v23.0/1234567890123456/message_history?after=MTAxNTExOTQ1MjAwNzI5NDE=',
        description: 'URL for the next page of results',
      }),
    ),
  },
  { description: 'Pagination information for navigating through results' },
)

export const WhatsAppMessageHistorySchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the message history entry',
    }),
    message_id: t.String({
      example: 'wamid.HBgLMTY0NzM3Nzc3NzUVAgARGBI5QTNEQTA2RjdGMEY4RTRGAA==',
      description: 'WhatsApp message ID (WAMID) for the message',
    }),
    events: t.Optional(
      t.Object(
        {
          data: t.Optional(
            t.Array(MessageDeliveryStatusEventSchema, {
              description: 'Array of delivery status events',
            }),
          ),
          paging: t.Optional(PaginationInfoSchema),
        },
        { description: 'Message delivery status events and occurrences' },
      ),
    ),
  },
  { description: 'WhatsApp message history entry with delivery status information' },
)

export const MessageHistoryResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(WhatsAppMessageHistorySchema, { description: 'Array of message history entries' }),
    ),
    paging: t.Optional(PaginationInfoSchema),
  },
  { description: 'Paginated response containing message history entries' },
)

export const WhatsAppBusinessAccountBackupSchema = t.Object(
  {
    password: t.Optional(
      t.String({
        example: 'YOUR_BACKUP_PASSWORD',
        description: 'Backup password for account migration',
      }),
    ),
    data: t.Optional(
      t.String({
        example: 'YOUR_BACKUP_DATA',
        description: 'Encrypted backup data for account migration',
      }),
    ),
  },
  { description: 'Backup data for migrating existing WhatsApp Business accounts' },
)

export const WhatsAppDataLocalizationRegionSchema = t.UnionEnum(
  ['AE', 'AU', 'BH', 'BR', 'CA', 'CH', 'DE', 'GB', 'ID', 'IN', 'JP', 'KR', 'SG', 'ZA'],
  {
    example: 'AE',
    description: 'Data localization region for message storage (deprecated in v21+)',
    default: undefined,
  },
)

export const WhatsAppBusinessPhoneNumberRegistrationRequestSchema = t.Object(
  {
    messaging_product: t.Literal('whatsapp', {
      example: 'whatsapp',
      description: "Must be 'whatsapp' to indicate WhatsApp Business messaging product",
    }),
    pin: t.String({
      pattern: '^[0-9]{6}$',
      minLength: 6,
      maxLength: 6,
      example: '123456',
      description: '6-digit PIN for two-step verification setup',
    }),
    backup: t.Optional(WhatsAppBusinessAccountBackupSchema),
    data_localization_region: t.Optional(WhatsAppDataLocalizationRegionSchema),
    meta_store_retention_minutes: t.Optional(
      t.Integer({
        minimum: 60,
        maximum: 60,
        example: 60,
        description: 'Message retention period in minutes (deprecated in v21+)',
      }),
    ),
  },
  { description: 'Request payload for registering a WhatsApp Business phone number' },
)

export const WhatsAppBusinessPhoneNumberRegistrationResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the registration was successful',
    }),
  },
  { description: 'Response from phone number registration request' },
)

export const GraphAPIError6Schema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'Invalid parameter',
        description: 'Human-readable error message',
      }),
      type: t.String({ example: 'OAuthException', description: 'Error category type' }),
      code: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Numeric error code',
      }),
      error_subcode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 33,
          description: 'More specific error subcode when available',
        }),
      ),
      fbtrace_id: t.Optional(
        t.String({
          example: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
          description: 'Unique identifier for debugging and support requests with Meta',
        }),
      ),
      is_transient: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Indicates whether this error is temporary and the request should be retried',
        }),
      ),
      error_user_title: t.Optional(
        t.String({
          example: 'Registration Failed',
          description: 'User-friendly error title for display purposes',
        }),
      ),
      error_user_msg: t.Optional(
        t.String({
          example: 'Phone number registration could not be completed',
          description: 'User-friendly error message for display purposes',
        }),
      ),
    }),
  },
  { description: 'Standard Graph API error response' },
)

export const RequestCodeRequestSchema = t.Object(
  {
    code_method: t.UnionEnum(['SMS', 'VOICE'], {
      example: 'SMS',
      description: 'Method for receiving the verification code',
      default: undefined,
    }),
    language: t.String({
      pattern: '^[a-z]{2}_[A-Z]{2}$',
      minLength: 5,
      maxLength: 5,
      example: 'en_US',
      description: 'Language locale for the verification message',
    }),
  },
  { description: 'Request body for requesting a verification code' },
)

export const RequestCodeResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the verification code request was successful',
    }),
  },
  { description: 'Response after successfully requesting a verification code' },
)

export const CallingSettingsRequestSchema = t.Object({ calling: CallingSettingsSchema })

export const VideoSettingsSchema = t.Object({
  status: t.UnionEnum(['enabled', 'disabled'], {
    description: 'Enable or disable video calling',
    default: undefined,
  }),
})

export const SipSettingsSchema = t.Object({
  status: t.UnionEnum(['enabled', 'disabled'], {
    description: 'Enable or disable SIP calling',
    default: undefined,
  }),
})

export const CallingSettings1Schema = t.Object({
  status: t.UnionEnum(['enabled', 'disabled'], {
    description: 'Enable or disable calling feature',
    default: undefined,
  }),
  call_icon_visibility: t.Optional(
    t.UnionEnum(['visible', 'hidden'], {
      description: 'Control visibility of the call icon',
      default: undefined,
    }),
  ),
  video: t.Optional(VideoSettingsSchema),
  sip: t.Optional(SipSettingsSchema),
  srtp_key_exchange_protocol: t.Optional(
    t.UnionEnum(['DTLS-SRTP', 'SDES-SRTP'], {
      description: 'SRTP key exchange protocol',
      default: undefined,
    }),
  ),
})

export const UserIdentityChangeSettingsSchema = t.Object({
  enabled: t.Boolean({ description: 'Enable or disable user identity change notifications' }),
})

export const UserIdentityChangeSettingsRequestSchema = t.Object({
  user_identity_change: UserIdentityChangeSettingsSchema,
})

export const PayloadEncryptionSettingsSchema = t.Object({
  status: t.UnionEnum(['enabled', 'disabled'], {
    description: 'Enable or disable payload encryption',
    default: undefined,
  }),
  client_encryption_key: t.Optional(
    t.String({
      description:
        'Base64-encoded public key for payload encryption\n(required when enabling encryption)\n',
    }),
  ),
})

export const PayloadEncryptionSettingsRequestSchema = t.Object({
  payload_encryption: PayloadEncryptionSettingsSchema,
})

export const StorageConfigurationSettingsSchema = t.Object({
  enabled: t.Boolean({ description: 'Enable or disable custom storage configuration' }),
  region: t.Optional(t.String({ description: 'Data storage region' })),
})

export const StorageConfigurationSettingsRequestSchema = t.Object({
  storage_configuration: StorageConfigurationSettingsSchema,
})

export const CallHoursSettingsSchema = t.Object({
  status: t.UnionEnum(['enabled', 'disabled'], {
    description: 'Call hours feature status',
    default: undefined,
  }),
  timezone: t.Optional(t.String({ description: 'Timezone for call hours' })),
  day_of_week_start: t.Optional(t.String({ description: 'Start day of the week' })),
})

export const CallIconsSettingsSchema = t.Object({
  restrict_to_user_countries: t.Optional(
    t.Array(t.String(), { description: 'List of countries where call icons are restricted' }),
  ),
})

export const SipServerInfoSchema = t.Object({
  app_id: t.String({ description: 'Application ID for SIP server' }),
  hostname: t.String({ description: 'SIP server hostname' }),
  port: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'SIP server port (optional)' }),
  ),
  password: t.Optional(
    t.String({ description: 'SIP password (only included when include_sip_credentials=true)' }),
  ),
})

export const SipSettingsResponseSchema = t.Object({
  status: t.UnionEnum(['enabled', 'disabled'], {
    description: 'SIP calling status',
    default: undefined,
  }),
  servers: t.Optional(t.Array(SipServerInfoSchema, { description: 'SIP server configuration' })),
})

export const VideoSettingsResponseSchema = t.Object({
  status: t.UnionEnum(['enabled', 'disabled'], {
    description: 'Video calling status',
    default: undefined,
  }),
})

export const AudioSettingsResponseSchema = t.Object({
  status: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'Audio calling status',
      default: undefined,
    }),
  ),
})

export const CallingRestrictionsResponseSchema = t.Object({
  restrictions: t.Optional(
    t.Array(
      t.Object({
        type: t.Optional(t.String({ description: 'Type of restriction' })),
        expiration: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Expiration timestamp for the restriction',
          }),
        ),
      }),
    ),
  ),
})

export const CallingSettingsResponseSchema = t.Object({
  status: t.UnionEnum(['enabled', 'disabled'], {
    description: 'Current calling feature status',
    default: undefined,
  }),
  call_icon_visibility: t.UnionEnum(['visible', 'hidden'], {
    description: 'Current call icon visibility setting',
    default: undefined,
  }),
  ip_addresses: t.Object({
    default: t.Array(t.String(), { description: 'Default IP addresses for calling' }),
  }),
  callback_permission_status: t.UnionEnum(['enabled', 'disabled'], {
    description: 'Callback permission status',
    default: undefined,
  }),
  srtp_key_exchange_protocol: t.Optional(
    t.UnionEnum(['DTLS-SRTP', 'SDES-SRTP'], {
      description: 'SRTP key exchange protocol (optional)',
      default: undefined,
    }),
  ),
  call_hours: t.Optional(CallHoursSettingsSchema),
  call_icons: t.Optional(CallIconsSettingsSchema),
  sip: t.Optional(SipSettingsResponseSchema),
  video: t.Optional(VideoSettingsResponseSchema),
  audio: t.Optional(AudioSettingsResponseSchema),
  restrictions: t.Optional(CallingRestrictionsResponseSchema),
})

export const PayloadEncryptionSettingsResponseSchema = t.Object({
  status: t.UnionEnum(['enabled', 'disabled'], {
    description: 'Payload encryption status',
    default: undefined,
  }),
  client_encryption_key_fingerprint: t.Optional(
    t.String({ description: 'Client encryption key fingerprint (when encryption is enabled)' }),
  ),
  cloud_encryption_key: t.Optional(
    t.String({ description: 'Cloud encryption key (when encryption is enabled)' }),
  ),
})

export const StorageConfigurationSettingsResponseSchema = t.Object({
  status: t.UnionEnum(['default', 'in_country_storage_enabled'], {
    description: 'Data storage configuration status',
    default: undefined,
  }),
  data_localization_region: t.Optional(
    t.String({ description: 'Data localization region (when in-country storage is enabled)' }),
  ),
})

export const PhoneNumberSettingsResponseSchema = t.Object({
  calling: CallingSettingsResponseSchema,
  payload_encryption: t.Optional(PayloadEncryptionSettingsResponseSchema),
  storage_configuration: StorageConfigurationSettingsResponseSchema,
})

export const VerifyCodeRequest1Schema = t.Object(
  {
    code: t.String({
      pattern: '^[0-9]{6}$',
      example: '123456',
      description: 'The verification code received via SMS or voice call',
    }),
  },
  { description: 'Request payload for phone number verification code verification' },
)

export const VerifyCodeResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the verification code was successfully verified',
    }),
    id: t.Optional(
      t.String({
        example: '1234567890123456',
        description: 'The phone number ID that was verified',
      }),
    ),
  },
  { description: 'Response from phone number verification code verification' },
)

export const GraphAPIError7Schema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'Invalid verification code',
        description: 'Human-readable error message',
      }),
      type: t.String({ example: 'OAuthException', description: 'Error category type' }),
      code: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Numeric error code',
      }),
      error_subcode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 33,
          description: 'More specific error subcode when available',
        }),
      ),
      fbtrace_id: t.Optional(
        t.String({
          example: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
          description: 'Unique identifier for debugging and support requests with Meta',
        }),
      ),
      is_transient: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Indicates whether this error is temporary and the request should be retried',
        }),
      ),
      error_user_title: t.Optional(
        t.String({
          example: 'Verification Failed',
          description: 'User-friendly error title for display purposes',
        }),
      ),
      error_user_msg: t.Optional(
        t.String({
          example: 'The verification code you entered is invalid or has expired',
          description: 'User-friendly error message for display purposes',
        }),
      ),
    }),
  },
  { description: 'Standard Graph API error response' },
)

export const BusinessPublicKeyVerificationStatusSchema = t.UnionEnum(['VALID', 'MISMATCH'], {
  example: 'VALID',
  description: 'Status of business public key signature verification',
  default: undefined,
})

export const WhatsAppBusinessEncryptionInfoSchema = t.Object(
  {
    business_public_key: t.String({
      example:
        '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...\n-----END PUBLIC KEY-----\n',
      description:
        'The business public key used for encrypting message payloads.\nThis key is used to encrypt data channel requests and responses.\n',
    }),
    business_public_key_signature_status: BusinessPublicKeyVerificationStatusSchema,
  },
  { description: 'Business encryption public key information and verification status' },
)

export const WhatsAppBusinessEncryptionUploadRequestSchema = t.Object(
  {
    business_public_key: t.String({
      example:
        '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...\n-----END PUBLIC KEY-----\n',
      description:
        'The business public key in PEM format to be uploaded and signed.\nMust be a valid RSA public key that will be used for payload encryption.\n',
    }),
  },
  { description: 'Request payload for uploading business public key' },
)

export const WhatsAppBusinessEncryptionUploadResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the public key was successfully uploaded and signed',
    }),
  },
  { description: 'Response after successful public key upload' },
)

export const GraphAPIError8Schema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'Business public key is invalid',
        description: 'Human-readable error message',
      }),
      type: t.String({ example: 'OAuthException', description: 'Error category type' }),
      code: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Numeric error code',
      }),
      error_subcode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 33,
          description: 'More specific error subcode when available',
        }),
      ),
      fbtrace_id: t.Optional(
        t.String({
          example: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
          description: 'Unique identifier for debugging and support requests with Meta',
        }),
      ),
      is_transient: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Indicates whether this error is temporary and the request should be retried',
        }),
      ),
      error_user_title: t.Optional(
        t.String({
          example: 'Invalid Public Key',
          description: 'User-friendly error title for display purposes',
        }),
      ),
      error_user_msg: t.Optional(
        t.String({
          example: 'The provided public key format is invalid',
          description: 'User-friendly error message for display purposes',
        }),
      ),
    }),
  },
  { description: 'Standard Graph API error response' },
)

export const WhatsAppBusinessVerticalSchema = t.UnionEnum(
  [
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
  ],
  { example: 'RESTAURANT', description: 'The industry type of the business', default: undefined },
)

export const WhatsAppBusinessProfileSchema = t.Object(
  {
    messaging_product: t.Literal('whatsapp', {
      example: 'whatsapp',
      description: 'The messaging service used for the request',
    }),
    about: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 139,
        example: 'Welcome to our business! We provide excellent service.',
        description: "The text to display in business profile's About section",
      }),
    ),
    address: t.Optional(
      t.String({
        maxLength: 256,
        example: '123 Business Street, City, State 12345',
        description: 'The address of the business',
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 256,
        example: 'We are a leading provider of quality products and services.',
        description: 'Description of the business',
      }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        maxLength: 128,
        example: 'contact@business.com',
        description: 'The contact email address of the business',
      }),
    ),
    profile_picture_url: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://pps.whatsapp.net/v/profile_picture_url',
        description: 'URL of the business profile picture',
      }),
    ),
    websites: t.Optional(
      t.Array(t.String({ format: 'uri', maxLength: 256 }), {
        maxItems: 2,
        example: ['https://www.business.com', 'https://www.facebook.com/business'],
        description: 'URLs associated with the business',
      }),
    ),
    vertical: t.Optional(WhatsAppBusinessVerticalSchema),
  },
  { description: 'WhatsApp Business Profile information and settings' },
)

export const WhatsAppBusinessProfileUpdateRequestSchema = t.Object(
  {
    messaging_product: t.Literal('whatsapp', {
      example: 'whatsapp',
      description: 'The messaging service used for the request',
    }),
    about: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 139,
        example: 'Welcome to our business! We provide excellent service.',
        description: "The text to display in business profile's About section",
      }),
    ),
    address: t.Optional(
      t.String({
        maxLength: 256,
        example: '123 Business Street, City, State 12345',
        description: 'The address of the business',
      }),
    ),
    description: t.Optional(
      t.String({
        maxLength: 256,
        example: 'We are a leading provider of quality products and services.',
        description: 'Description of the business',
      }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        maxLength: 128,
        example: 'contact@business.com',
        description: 'The contact email address of the business',
      }),
    ),
    profile_picture_handle: t.Optional(
      t.String({
        example:
          '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
        description: 'The handle of the profile picture generated from Resumable Upload API',
      }),
    ),
    websites: t.Optional(
      t.Array(t.String({ format: 'uri', maxLength: 256 }), {
        maxItems: 2,
        example: ['https://www.business.com', 'https://www.facebook.com/business'],
        description: 'URLs associated with the business',
      }),
    ),
    vertical: t.Optional(WhatsAppBusinessVerticalSchema),
  },
  { description: 'Request payload for updating WhatsApp Business Profile' },
)

export const WhatsAppBusinessProfileResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(t.Object({ business_profile: t.Optional(WhatsAppBusinessProfileSchema) }), {
        example: [
          {
            business_profile: {
              messaging_product: 'whatsapp',
              about: 'Welcome to our business! We provide excellent service.',
              address: '123 Business Street, City, State 12345',
              description: 'We are a leading provider of quality products and services.',
              email: 'contact@business.com',
              profile_picture_url: 'https://pps.whatsapp.net/v/profile_picture_url',
              websites: ['https://www.business.com', 'https://www.facebook.com/business'],
              vertical: 'RESTAURANT',
            },
          },
        ],
      }),
    ),
  },
  { description: 'Response containing business profile information' },
)

export const WhatsAppBusinessProfileUpdateResponseSchema = t.Object(
  {
    success: t.Optional(
      t.Boolean({ example: true, description: 'Indicates whether the update was successful' }),
    ),
  },
  { description: 'Response after updating business profile' },
)

export const GrievanceOfficerDetailsSchema = t.Object(
  {
    name: t.Optional(
      t.String({ example: 'Chandravati P.', description: 'Full name of the grievance officer' }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        example: 'chandravati@luckyshrub.com',
        description: 'Email address for grievance officer contact',
      }),
    ),
    mobile_number: t.Optional(
      t.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        example: '+913854559033',
        description: 'Mobile phone number for grievance officer (with country code)',
      }),
    ),
    landline_number: t.Optional(
      t.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        example: '+913857614343',
        description: 'Landline phone number for grievance officer (with country code)',
      }),
    ),
  },
  { description: 'Contact information for the designated grievance officer' },
)

export const CustomerCareDetailsSchema = t.Object(
  {
    email: t.Optional(
      t.String({
        format: 'email',
        example: 'support@luckyshrub.com',
        description: 'Email address for customer care contact',
      }),
    ),
    mobile_number: t.Optional(
      t.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        example: '+913854559033',
        description: 'Mobile phone number for customer care (with country code)',
      }),
    ),
    landline_number: t.Optional(
      t.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        example: '+913857614343',
        description: 'Landline phone number for customer care (with country code)',
      }),
    ),
  },
  { description: 'Contact information for customer care and support' },
)

export const BusinessComplianceInfoSchema = t.Object(
  {
    whatsapp_business_account_id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the WhatsApp Business Account',
    }),
    messaging_product: t.Optional(
      t.Literal('whatsapp', {
        example: 'whatsapp',
        description: "Messaging product identifier, always 'whatsapp' for WhatsApp Business",
      }),
    ),
    entity_name: t.Optional(
      t.String({
        example: 'Lucky Shrub Private Limited',
        description: 'Legal name of the business entity',
      }),
    ),
    entity_type: t.Optional(
      t.String({
        example: 'Partnership',
        description: 'Type of business entity (e.g., Partnership, Private Limited Company, etc.)',
      }),
    ),
    entity_type_custom: t.Optional(
      t.String({
        example: 'Limited Liability Partnership',
        description: "Custom entity type description when standard types don't apply",
      }),
    ),
    is_registered: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the business entity is officially registered with regulatory authorities',
      }),
    ),
    grievance_officer_details: t.Optional(GrievanceOfficerDetailsSchema),
    customer_care_details: t.Optional(CustomerCareDetailsSchema),
  },
  { description: 'WhatsApp Business Account compliance information and regulatory details' },
)

export const BusinessEntityTypeSchema = t.UnionEnum(
  [
    'LIMITED_LIABILITY_PARTNERSHIP',
    'SOLE_PROPRIETORSHIP',
    'PARTNERSHIP',
    'PUBLIC_COMPANY',
    'PRIVATE_COMPANY',
    'OTHER',
  ],
  {
    example: 'PARTNERSHIP',
    description: 'Type of business entity for compliance purposes',
    default: undefined,
  },
)

export const GrievanceOfficerUpdateDetailsSchema = t.Object(
  {
    name: t.String({
      maxLength: 128,
      example: 'Chandravati P.',
      description: 'Full name of the grievance officer',
    }),
    email: t.String({
      format: 'email',
      maxLength: 128,
      example: 'chandravati@luckyshrub.com',
      description: 'Email address for grievance officer contact',
    }),
    mobile_number: t.Optional(
      t.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        maxLength: 20,
        example: '+913854559033',
        description: 'Mobile phone number for grievance officer (with country code)',
      }),
    ),
    landline_number: t.Optional(
      t.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        maxLength: 20,
        example: '+913857614343',
        description: 'Landline phone number for grievance officer (with country code)',
      }),
    ),
  },
  { description: 'Contact information for the designated grievance officer' },
)

export const CustomerCareUpdateDetailsSchema = t.Object(
  {
    email: t.String({
      format: 'email',
      maxLength: 128,
      example: 'support@luckyshrub.com',
      description: 'Email address for customer care contact',
    }),
    mobile_number: t.Optional(
      t.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        maxLength: 20,
        example: '+913854559033',
        description: 'Mobile phone number for customer care (with country code)',
      }),
    ),
    landline_number: t.Optional(
      t.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        maxLength: 20,
        example: '+913857614343',
        description: 'Landline phone number for customer care (with country code)',
      }),
    ),
  },
  { description: 'Contact information for customer care and support' },
)

export const BusinessComplianceInfoUpdateRequestSchema = t.Object(
  {
    messaging_product: t.Literal('whatsapp', {
      example: 'whatsapp',
      description: "Messaging product identifier, must be 'whatsapp'",
    }),
    entity_name: t.String({
      minLength: 2,
      maxLength: 128,
      example: 'Lucky Shrub Private Limited',
      description: 'Legal name of the business entity',
    }),
    entity_type: BusinessEntityTypeSchema,
    entity_type_custom: t.Optional(
      t.String({
        maxLength: 1024,
        example: 'Limited Liability Partnership',
        description:
          'Custom entity type description when entity_type is "OTHER". Required for OTHER entity type.',
      }),
    ),
    is_registered: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the business entity is officially registered with regulatory authorities. Can only be used with "OTHER" or "PARTNERSHIP" entity types.',
      }),
    ),
    grievance_officer_details: GrievanceOfficerUpdateDetailsSchema,
    customer_care_details: CustomerCareUpdateDetailsSchema,
  },
  { description: 'Request object for updating WhatsApp Business Account compliance information' },
)

export const ErrorSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Error code' })),
  message: t.Optional(t.String({ description: 'Error message' })),
  title: t.Optional(t.String({ description: 'Error title' })),
  error_data: t.Optional(
    t.Object({ details: t.Optional(t.String({ description: 'Error details' })) }),
  ),
})

export const GroupInfoSchema = t.Object({
  id: t.Optional(t.String({ description: 'Group ID' })),
  messaging_product: t.Optional(t.String({ example: 'whatsapp' })),
  join_approval_mode: t.Optional(
    t.UnionEnum(['approval_required', 'auto_approve'], {
      description: 'Join approval mode for the group',
      default: undefined,
    }),
  ),
  subject: t.Optional(
    t.String({ example: 'Artificial Intelligence Insights', description: 'Group subject' }),
  ),
  description: t.Optional(
    t.String({
      example:
        'Explore AI developments, share knowledge, and discuss the future of artificial intelligence with fellow enthusiasts and experts.',
      description: 'Group description',
    }),
  ),
  suspended: t.Optional(
    t.Boolean({ description: 'Returns true if the group has been suspended by WhatsApp' }),
  ),
  creation_timestamp: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 683731200,
      description: 'UNIX timestamp in seconds at which the group was created',
    }),
  ),
  participants: t.Optional(
    t.Array(t.Object({ wa_id: t.Optional(t.String({ description: 'WhatsApp user ID' })) }), {
      description: 'List of participants in the group',
    }),
  ),
  total_participant_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 6,
      description: 'Total number of participants in the group, excluding your business',
    }),
  ),
})

export const WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema = t.Object(
  {
    id: t.String({
      example: '2345678901234567',
      description: 'Unique identifier for the message delivery status occurrence',
    }),
    delivery_status: WhatsAppMessageDeliveryStatusSchema,
    error_description: t.Optional(
      t.String({
        example: 'Message delivery failed due to invalid phone number',
        description: 'Error description if the delivery encountered an error',
      }),
    ),
    occurrence_timestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1640995200,
      description: 'Unix timestamp when the delivery status occurrence happened',
    }),
    status_timestamp: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1640995205,
        description: 'Unix timestamp when the status was recorded',
      }),
    ),
    application: t.Optional(ApplicationNodeSchema),
  },
  { description: 'Message delivery status occurrence with detailed event information' },
)

export const WhatsAppMessageHistoryEventsEdgeSchema = t.Object(
  {
    cursor: t.Optional(
      t.String({
        example: 'MTAxNTExOTQ1MjAwNzI5NDE=',
        description: 'Pagination cursor for this edge',
      }),
    ),
    node: WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema,
  },
  { description: 'Edge containing message delivery status occurrence with pagination cursor' },
)

export const WhatsAppMessageDeliveryStatus1Schema = t.UnionEnum(
  ['ACCEPTED', 'DELIVERED', 'ERROR', 'READ', 'SENT'],
  { example: 'DELIVERED', description: 'Message delivery status', default: undefined },
)

export const ApplicationNode1Schema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '9876543210987654',
        description: 'Unique identifier for the Meta application',
      }),
    ),
    name: t.Optional(
      t.String({
        example: 'WhatsApp Business API Client',
        description: 'Name of the Meta application',
      }),
    ),
  },
  { description: 'Meta application that processed the delivery status event' },
)

export const MessageHistoryEventsResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(WhatsAppMessageHistoryEventsEdgeSchema, {
        description: 'Array of message history event edges',
      }),
    ),
    paging: t.Optional(PaginationInfoSchema),
  },
  { description: 'Paginated response containing message history events' },
)

export const PaginationInfo1Schema = t.Object(
  {
    cursors: t.Optional(
      t.Object(
        {
          before: t.Optional(
            t.String({ example: 'MAZDZD', description: 'Cursor for the previous page of results' }),
          ),
          after: t.Optional(
            t.String({
              example: 'MTAxNTExOTQ1MjAwNzI5NDE=',
              description: 'Cursor for the next page of results',
            }),
          ),
        },
        { description: 'Pagination cursors for navigation' },
      ),
    ),
    previous: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://graph.facebook.com/v23.0/1234567890123456/events?before=MAZDZD',
        description: 'URL for the previous page of results',
      }),
    ),
    next: t.Optional(
      t.String({
        format: 'uri',
        example:
          'https://graph.facebook.com/v23.0/1234567890123456/events?after=MTAxNTExOTQ1MjAwNzI5NDE=',
        description: 'URL for the next page of results',
      }),
    ),
  },
  { description: 'Pagination information for navigating through results' },
)

export const WhatsAppBusinessAccountMigrationStatusSchema = t.UnionEnum(
  ['ACCEPTED', 'COMPLETED', 'INITIATED', 'REJECTED'],
  {
    example: 'INITIATED',
    description: 'Current status of the WhatsApp Business Account migration intent',
    default: undefined,
  },
)

export const WhatsAppBusinessAccountMigrationIntentSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the migration intent',
    }),
    status: WhatsAppBusinessAccountMigrationStatusSchema,
  },
  { description: 'WhatsApp Business Account migration intent details and status' },
)

export const PreVerifiedPhoneNumberValidationSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '1234567890123456',
        description: 'Unique identifier for the pre-verified phone number',
      }),
    ),
    country_prefix: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 999,
        example: 1,
        description: 'Country code prefix for the phone number',
      }),
    ),
    display_phone_number: t.Optional(
      t.String({
        example: '+1 (555) 123-4567',
        description: 'Formatted display version of the phone number',
      }),
    ),
    error_msg: t.Optional(
      t.String({
        example: 'Phone number format is invalid',
        description: 'Error message if validation failed',
      }),
    ),
    is_input_id_valid: t.Boolean({
      example: true,
      description: 'Whether the provided phone number ID is valid',
    }),
  },
  { description: 'Pre-verified phone number validation details and status' },
)

export const BusinessPartnerSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the partner business',
    }),
    name: t.String({
      example: 'Partner Business Solutions Inc',
      description: 'Name of the partner business',
    }),
    created_time: t.Optional(
      t.Date({
        example: '2023-01-15T10:30:00Z',
        description: 'ISO 8601 timestamp when the business was created',
      }),
    ),
    updated_time: t.Optional(
      t.Date({
        example: '2023-06-20T14:45:30Z',
        description: 'ISO 8601 timestamp when the business was last updated',
      }),
    ),
    verification_status: t.Optional(
      t.UnionEnum(['not_verified', 'pending', 'verified'], {
        example: 'verified',
        description: 'Business verification status',
        default: undefined,
      }),
    ),
    primary_page: t.Optional(
      t.String({
        example: '9876543210987654',
        description: 'Primary Facebook Page ID associated with the business',
      }),
    ),
    timezone_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Timezone identifier for the business location',
      }),
    ),
    two_factor_type: t.Optional(
      t.UnionEnum(['none', 'admin_required'], {
        example: 'admin_required',
        description: 'Two-factor authentication method configured for the business',
        default: undefined,
      }),
    ),
  },
  { description: 'Business entity that has partner access to the pre-verified phone number' },
)

export const WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema = t.Object(
  {
    data: t.Array(BusinessPartnerSchema, {
      description: 'List of partner businesses with access to the pre-verified phone number',
    }),
    paging: t.Optional(CursorPagingSchema),
  },
  { description: 'Response containing partner businesses for a pre-verified phone number' },
)

export const CursorPaging5Schema = t.Object(
  {
    cursors: t.Optional(
      t.Object({
        before: t.Optional(
          t.String({
            example: 'MAZDZD',
            description: 'Cursor pointing to the start of the page of data that has been returned',
          }),
        ),
        after: t.Optional(
          t.String({
            example: 'MTAxNTExOTQ1MjAwNzI5NDE=',
            description: 'Cursor pointing to the end of the page of data that has been returned',
          }),
        ),
      }),
    ),
    next: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890123456/partners?after=MTAxNTExOTQ1MjAwNzI5NDE%3D',
        description: 'Graph API endpoint URL for the next page of results',
      }),
    ),
    previous: t.Optional(
      t.String({
        example: 'https://graph.facebook.com/v23.0/1234567890123456/partners?before=MAZDZD',
        description: 'Graph API endpoint URL for the previous page of results',
      }),
    ),
  },
  { description: 'Cursor-based pagination information' },
)

export const PhoneVerificationMethodCodeSchema = t.UnionEnum(['SMS', 'VOICE'], {
  example: 'SMS',
  description: 'Method for receiving the verification code',
  default: undefined,
})

export const RequestCodeRequest1Schema = t.Object(
  {
    code_method: PhoneVerificationMethodCodeSchema,
    language: t.String({
      example: 'en_US',
      description:
        'Language/locale code for the verification message. Must be a valid locale identifier.\nThe verification message will be sent in this language if supported.\nSupports various formats including xx_XX, xx-XX, and extended locale codes.\n',
    }),
  },
  { description: 'Request body for requesting verification code' },
)

export const RequestCodeResponse1Schema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the verification code request was successful',
    }),
  },
  { description: 'Response after successfully requesting verification code' },
)

export const VerifyCodeRequest2Schema = t.Object(
  {
    code: t.String({
      pattern: '^[0-9]+$',
      minLength: 4,
      maxLength: 8,
      example: '123456',
      description:
        'The numeric verification code received via SMS or voice call.\nThis code is provided after calling the request_code endpoint.\n',
    }),
  },
  { description: 'Request payload for verifying OTP code' },
)

export const VerifyCodeResponse1Schema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the code verification was successful',
    }),
  },
  { description: 'Response indicating successful code verification' },
)

export const GraphAPIError9Schema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'Invalid verification code',
        description: 'Human-readable error message',
      }),
      type: t.String({ example: 'OAuthException', description: 'Error category type' }),
      code: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Numeric error code',
      }),
      error_subcode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 33,
          description: 'More specific error subcode when available',
        }),
      ),
      fbtrace_id: t.Optional(
        t.String({
          example: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
          description: 'Unique identifier for debugging and support requests with Meta',
        }),
      ),
      is_transient: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Indicates whether this error is temporary and the request should be retried',
        }),
      ),
      error_user_title: t.Optional(
        t.String({
          example: 'Verification Failed',
          description: 'User-friendly error title for display purposes',
        }),
      ),
      error_user_msg: t.Optional(
        t.String({
          example: 'The verification code you entered is invalid or has expired',
          description: 'User-friendly error message for display purposes',
        }),
      ),
    }),
  },
  { description: 'Standard Graph API error response' },
)

export const WhatsAppBusinessSolutionAccessTokenSchema = t.Object(
  {
    access_token: t.String({
      example: 'YOUR_GRANULAR_BISU_ACCESS_TOKEN',
      description: 'Granular BISU access token for accessing customer business resources',
    }),
    expires_at: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1735689600,
      description: 'Unix timestamp indicating when the access token expires',
    }),
  },
  { description: 'Granular BISU access token response for Multi-Partner Solution partners' },
)

export const WhatsAppBusinessSolution1Schema = t.Object(
  {
    id: t.String({
      example: '12345678901234567',
      description: 'Unique identifier for the WhatsApp Business Solution',
    }),
    name: t.String({
      minLength: 2,
      maxLength: 75,
      example: 'Sample Business Solution Partnership',
      description: 'Human-readable name for the solution (UGC text, 2-75 characters)',
    }),
    status: WhatsAppBusinessSolutionStatusSchema,
    status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
    owner_permissions: t.Optional(
      t.Array(WhatsAppBusinessAccountPermissionTaskSchema, {
        example: ['MANAGE', 'DEVELOP'],
        description: 'Array of permissions granted to the solution owner',
      }),
    ),
  },
  { description: 'WhatsApp Business Multi-Partner Solution object with core node fields only' },
)

export const WhatsAppBusinessSolutionStatus1Schema = t.UnionEnum(
  ['DRAFT', 'INITIATED', 'ACTIVE', 'REJECTED', 'DEACTIVATED', 'PENDING_DEACTIVATION'],
  {
    example: 'DEACTIVATED',
    description: 'Current status of the WhatsApp Business Solution',
    default: undefined,
  },
)

export const WhatsAppBusinessSolutionPendingStatus1Schema = t.UnionEnum(
  ['PENDING_ACTIVATION', 'PENDING_DEACTIVATION', 'NONE'],
  {
    example: 'NONE',
    description: 'Status of any pending requests for the solution',
    default: undefined,
  },
)

export const GraphAPIError10Schema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'Invalid solution state for deactivation acceptance',
        description: 'Human-readable error message',
      }),
      type: t.UnionEnum(['OAuthException', 'GraphMethodException', 'GraphAPIException'], {
        example: 'GraphMethodException',
        description: 'Error type classification',
        default: undefined,
      }),
      code: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Numeric error code',
      }),
      error_subcode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 33,
          description: 'More specific error subcode',
        }),
      ),
      fbtrace_id: t.Optional(
        t.String({
          example: 'FAKE_TRACE_ID_12345',
          description: 'Internal trace ID for debugging',
        }),
      ),
      is_transient: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether this error might be resolved by retrying',
        }),
      ),
      error_user_title: t.Optional(
        t.String({
          example: 'Request Cannot Be Processed',
          description: 'User-friendly error title',
        }),
      ),
      error_user_msg: t.Optional(
        t.String({
          example: 'The solution is not in a valid state to accept deactivation requests.',
          description: 'User-friendly error message',
        }),
      ),
    }),
  },
  { description: 'Standard Graph API error response' },
)

export const WhatsAppBusinessSolutionAcceptRequestSchema = t.Object(
  {
    partner_app_id: t.String({
      pattern: '^[0-9]+$',
      example: '9876543210987654',
      description:
        'ID of the partner application accepting the solution invitation.\nThis must match the app ID that received the original invitation.\n',
    }),
    log_session_id: t.Optional(
      t.String({
        example: 'session_12345_accept_solution',
        description:
          'Optional session identifier for logging and debugging purposes.\nUsed to track the acceptance flow across multiple API calls.\n',
      }),
    ),
  },
  { description: 'Request payload for accepting a Multi-Partner Solution invitation' },
)

export const WhatsAppBusinessSolutionPartnerStatusSchema = t.UnionEnum(
  ['DRAFT', 'INITIATED', 'NOTIFICATION_SENT', 'ACCEPTED', 'REJECTED', 'DEACTIVATED'],
  {
    example: 'ACCEPTED',
    description: "Current status of the partner's participation in the Multi-Partner Solution",
    default: undefined,
  },
)

export const WhatsAppBusinessSolutionAcceptResponseSchema = t.Object(
  {
    solution_id: t.String({
      example: '1234567890123456',
      description: 'ID of the Multi-Partner Solution that was accepted',
    }),
    partner_status: WhatsAppBusinessSolutionPartnerStatusSchema,
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the acceptance was successful',
    }),
    message: t.Optional(
      t.String({
        example: 'Solution partnership accepted successfully',
        description: 'Human-readable confirmation message',
      }),
    ),
    update_time: t.Optional(
      t.Date({
        example: '2024-01-15T10:30:00Z',
        description: 'Timestamp when the acceptance was processed',
      }),
    ),
  },
  { description: 'Successful response confirming solution acceptance' },
)

export const WhatsAppBusinessSolution2Schema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the Multi-Partner Solution',
    }),
    name: t.String({
      minLength: 2,
      maxLength: 75,
      example: 'E-commerce Integration Solution',
      description: 'Human-readable name of the Multi-Partner Solution',
    }),
    status: WhatsAppBusinessSolutionStatusSchema,
    status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
    owner_app: t.Optional(ApplicationNodeSchema),
    owner_permissions: t.Optional(
      t.Array(WhatsAppBusinessAccountPermissionTaskSchema, {
        example: ['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES'],
        description: 'List of WhatsApp Business Account permissions granted to the solution owner',
      }),
    ),
  },
  { description: 'Multi-Partner Solution details after rejecting deactivation request' },
)

export const GraphAPIError11Schema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'Invalid parameter',
        description: 'Human-readable error message',
      }),
      type: t.String({ example: 'OAuthException', description: 'Error type classification' }),
      code: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Numeric error code',
      }),
      error_subcode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 33,
          description: 'More specific error subcode when available',
        }),
      ),
      fbtrace_id: t.Optional(
        t.String({
          example: 'AXsgnV2Cm3ZMGF3dF_cfYIn',
          description: 'Unique identifier for debugging and support requests with Meta',
        }),
      ),
      is_transient: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Indicates whether this error is temporary and the request should be retried',
        }),
      ),
      error_user_title: t.Optional(
        t.String({
          example: 'Permission Denied',
          description: 'User-friendly error title for display purposes',
        }),
      ),
      error_user_msg: t.Optional(
        t.String({
          example: "Your app doesn't have permission to access this resource",
          description: 'User-friendly error message for display purposes',
        }),
      ),
    }),
  },
  { description: 'Standard Graph API error response' },
)

export const SolutionRejectRequestSchema = t.Object(
  {
    request_type: t.UnionEnum(['PARTNERSHIP_REQUEST', 'DEACTIVATION_REQUEST'], {
      example: 'PARTNERSHIP_REQUEST',
      description: 'Type of request being rejected',
      default: undefined,
    }),
    rejection_reason: t.Optional(
      t.String({
        maxLength: 500,
        example: 'Partnership terms do not align with our business requirements',
        description: 'Optional reason for rejecting the request',
      }),
    ),
    partner_app_id: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        example: '1234567890123456',
        description:
          'The app ID of the requesting partner. Required when request_type is PARTNERSHIP_REQUEST, not used for DEACTIVATION_REQUEST',
      }),
    ),
  },
  { description: 'Request payload for rejecting a Multi-Partner Solution request' },
)

export const SolutionRejectResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the rejection was successful',
    }),
    solution_id: t.String({
      example: '1234567890123456',
      description: 'The ID of the Multi-Partner Solution',
    }),
    rejected_request_type: t.UnionEnum(['PARTNERSHIP_REQUEST', 'DEACTIVATION_REQUEST'], {
      example: 'PARTNERSHIP_REQUEST',
      description: 'Type of request that was rejected',
      default: undefined,
    }),
    rejection_timestamp: t.Optional(
      t.Date({
        example: '2024-01-15T10:30:00Z',
        description: 'ISO 8601 timestamp when the rejection was processed',
      }),
    ),
    partner_app_id: t.Optional(
      t.String({
        example: '1234567890123456',
        description:
          'App ID of the partner whose request was rejected (for partnership rejections)',
      }),
    ),
  },
  { description: 'Successful response for solution rejection operation' },
)

export const WhatsAppBusinessSolutionDeactivationRequestSchema = t.Object(
  {
    reason: t.Optional(
      t.String({
        maxLength: 500,
        example: 'Solution no longer needed for current business operations',
        description: 'Optional reason for the deactivation request',
      }),
    ),
  },
  { description: 'Request payload for sending a Multi-Partner Solution deactivation request' },
)

export const WhatsAppBusinessSolutionDeactivationResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the deactivation request was successfully submitted',
    }),
    message: t.String({
      example: 'Deactivation request submitted successfully',
      description: 'Human-readable message describing the result',
    }),
    request_id: t.Optional(
      t.String({
        example: 'deactivation_req_1234567890',
        description: 'Unique identifier for tracking the deactivation request',
      }),
    ),
  },
  { description: 'Successful response for deactivation request submission' },
)

export const WhatsAppBusinessAccountStatusSchema = t.UnionEnum(
  ['ACTIVE', 'PENDING', 'RESTRICTED', 'DISABLED'],
  {
    example: 'ACTIVE',
    description: 'Current status of the WhatsApp Business Account',
    default: undefined,
  },
)

export const WhatsAppBusinessAccountPermissionSchema = t.UnionEnum(
  [
    'MANAGE',
    'DEVELOP',
    'MANAGE_TEMPLATES',
    'MANAGE_PHONE',
    'VIEW_COST',
    'MANAGE_EXTENSIONS',
    'VIEW_PHONE_ASSETS',
    'MANAGE_PHONE_ASSETS',
    'VIEW_TEMPLATES',
    'VIEW_INSIGHTS',
    'RECEIVE_INCOMING_MESSAGES',
    'MANAGE_BILLING',
    'MANAGE_USERS',
    'MESSAGING',
    'FULL_CONTROL',
  ],
  {
    example: 'MANAGE',
    description: 'Permission level for WhatsApp Business Account access',
    default: undefined,
  },
)

export const AssignedWhatsAppBusinessAccountSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the WhatsApp Business Account',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'Business Account Name',
      description: 'Display name of the WhatsApp Business Account',
    }),
    status: WhatsAppBusinessAccountStatusSchema,
    assignment_date: t.Optional(
      t.Date({
        example: '2023-10-15T14:30:00Z',
        description: 'Date and time when the account was assigned to the user',
      }),
    ),
    permissions: t.Optional(
      t.Array(WhatsAppBusinessAccountPermissionSchema, {
        example: ['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES'],
        description: 'List of permissions granted to the user for this account',
      }),
    ),
    business_id: t.Optional(
      t.String({
        example: '9876543210987654',
        description: 'Business ID that owns this WhatsApp Business Account',
      }),
    ),
    phone_numbers: t.Optional(
      t.Array(PhoneNumberInfoSchema, {
        description: 'Phone numbers associated with this WhatsApp Business Account',
      }),
    ),
  },
  { description: 'WhatsApp Business Account assigned to a user' },
)

export const PhoneNumberInfo1Schema = t.Object(
  {
    id: t.Optional(t.String({ example: '1234567890', description: 'Phone number ID' })),
    display_phone_number: t.Optional(
      t.String({ example: '+1 (555) 123-4567', description: 'Formatted phone number for display' }),
    ),
    verified_name: t.Optional(
      t.String({
        example: 'Business Name',
        description: 'Verified business name for this phone number',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['CONNECTED', 'DISCONNECTED', 'MIGRATED', 'PENDING', 'DELETED'], {
        example: 'CONNECTED',
        description: 'Status of the phone number',
        default: undefined,
      }),
    ),
  },
  { description: 'Phone number information for WhatsApp Business Account' },
)

export const AssignedAccountsResponseSchema = t.Object(
  {
    data: t.Array(AssignedWhatsAppBusinessAccountSchema, {
      description: 'List of assigned WhatsApp Business Accounts',
    }),
    paging: t.Optional(PagingInfoSchema),
  },
  { description: 'Response containing assigned WhatsApp Business Accounts' },
)

export const PagingInfo1Schema = t.Object(
  {
    cursors: t.Optional(
      t.Object({
        before: t.Optional(t.String({ description: 'Cursor for the previous page' })),
        after: t.Optional(t.String({ description: 'Cursor for the next page' })),
      }),
    ),
    next: t.Optional(t.String({ description: 'URL for the next page of results' })),
    previous: t.Optional(t.String({ description: 'URL for the previous page of results' })),
  },
  { description: 'Pagination information for the response' },
)

export const WhatsAppAccountNumberStatusSchema = t.UnionEnum(
  ['CONNECTED', 'DISCONNECTED', 'UNVERIFIED', 'PENDING', 'FLAGGED', 'RESTRICTED'],
  {
    example: 'CONNECTED',
    description: 'Current status of the WhatsApp Account Number',
    default: undefined,
  },
)

export const WhatsAppPhoneNumberQualityRatingSchema = t.UnionEnum(
  ['GREEN', 'YELLOW', 'RED', 'NA'],
  {
    example: 'GREEN',
    description: 'Quality rating based on message delivery and user feedback',
    default: undefined,
  },
)

export const WhatsAppCodeVerificationStatusSchema = t.UnionEnum(['VERIFIED', 'UNVERIFIED'], {
  example: 'VERIFIED',
  description: 'Two-step verification status for the phone number',
  default: undefined,
})

export const WhatsAppDisplayNameStatusSchema = t.UnionEnum(
  ['APPROVED', 'AVAILABLE_WITHOUT_REVIEW', 'DECLINED', 'EXPIRED', 'PENDING_REVIEW', 'NONE'],
  {
    example: 'AVAILABLE_WITHOUT_REVIEW',
    description: 'Status of the display name associated with the phone number',
    default: undefined,
  },
)

export const WhatsAppBusinessSandboxEligibilitySchema = t.UnionEnum(['LIVE', 'SANDBOX'], {
  example: 'LIVE',
  description: 'Account mode indicating sandbox or live environment',
  default: undefined,
})

export const WhatsAppAccountNumberSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the WhatsApp Account Number',
    }),
    display_phone_number: t.String({
      example: '+1 631-555-5555',
      description: 'Phone number in international format for display purposes',
    }),
    verified_name: t.Optional(
      t.String({
        example: "Jasper's Market",
        description: 'Business name verified for this phone number',
      }),
    ),
    status: WhatsAppAccountNumberStatusSchema,
    quality_rating: t.Optional(WhatsAppPhoneNumberQualityRatingSchema),
    country_code: t.Optional(
      t.String({ example: 'US', description: 'ISO 3166-1 alpha-2 country code' }),
    ),
    country_dial_code: t.Optional(t.String({ example: '1', description: 'Country dialing code' })),
    code_verification_status: t.Optional(WhatsAppCodeVerificationStatusSchema),
    name_status: t.Optional(WhatsAppDisplayNameStatusSchema),
    messaging_limit_tier: t.Optional(
      t.UnionEnum(['TIER_50', 'TIER_250', 'TIER_1K', 'TIER_10K', 'TIER_100K', 'TIER_UNLIMITED'], {
        example: 'TIER_1K',
        description: 'Current messaging limit tier for the account number',
        default: undefined,
      }),
    ),
    account_mode: t.Optional(WhatsAppBusinessSandboxEligibilitySchema),
    certificate: t.Optional(
      t.String({
        example: 'certificate_data_placeholder',
        description: 'Business certificate information for the account number',
      }),
    ),
    is_official_business_account: t.Optional(
      t.Boolean({ example: false, description: 'Whether this is an official business account' }),
    ),
  },
  { description: 'WhatsApp Account Number details and configuration' },
)

export const BusinessNodeSchema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '9876543210987654', description: 'Unique identifier for the business' }),
    ),
    name: t.Optional(
      t.String({ example: 'Example Business Inc', description: 'Name of the business' }),
    ),
  },
  { description: 'Business entity associated with the user' },
)

export const AssignedUserTypeSchema = t.UnionEnum(
  ['BUSINESS_USER', 'SYSTEM_USER', 'PERSONAL_USER'],
  { example: 'BUSINESS_USER', description: 'Type of user assignment', default: undefined },
)

export const AssignedUserSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the assigned user',
    }),
    name: t.String({ example: 'John Smith', description: 'Display name of the assigned user' }),
    business: t.Optional(BusinessNodeSchema),
    user_type: t.Optional(AssignedUserTypeSchema),
  },
  { description: 'User assigned to WhatsApp Business Account with permissions' },
)

export const AssignedUsersSummarySchema = t.Object(
  {
    total_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 25,
        description: 'Total number of assigned users',
      }),
    ),
  },
  { description: 'Summary information about assigned users' },
)

export const AssignedUsersResponseSchema = t.Object(
  {
    data: t.Array(AssignedUserSchema, { description: 'Array of assigned users' }),
    paging: t.Optional(CursorPagingSchema),
    summary: t.Optional(AssignedUsersSummarySchema),
  },
  { description: 'Response containing list of assigned users with pagination' },
)

export const CursorPaging6Schema = t.Object(
  {
    cursors: t.Optional(
      t.Object({
        before: t.Optional(
          t.String({
            example: 'QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVVhF',
            description: 'Cursor pointing to the start of the page of data',
          }),
        ),
        after: t.Optional(
          t.String({
            example: 'QVFIUjJ5M2wwdmtONVFHbDZAMVQ4OGJBQUFBQQ',
            description: 'Cursor pointing to the end of the page of data',
          }),
        ),
      }),
    ),
    next: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890123456/assigned_users?access_token=YOUR_SYSTEM_USER_ACCESS_TOKEN&limit=25&after=QVFIUjJ5M2wwdmtONVFHbDZAMVQ4OGJBQUFBQQ',
        description: 'Graph API endpoint for the next page of results',
      }),
    ),
    previous: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890123456/assigned_users?access_token=YOUR_SYSTEM_USER_ACCESS_TOKEN&limit=25&before=QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVVhF',
        description: 'Graph API endpoint for the previous page of results',
      }),
    ),
  },
  { description: 'Cursor-based pagination information' },
)

export const SuccessResponse1Schema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the operation was successful',
    }),
  },
  { description: 'Standard success response for write operations' },
)

export const BotCommandSchema = t.Object(
  {
    command_name: t.String({
      pattern: '^[a-zA-Z0-9_]+$',
      maxLength: 30,
      example: 'help',
      description: 'Name of the bot command (without leading slash)',
    }),
    command_description: t.String({
      maxLength: 256,
      example: 'Get help with your order',
      description: 'Description of what the command does',
    }),
  },
  { description: 'Bot command configuration for automated responses' },
)

export const ConversationalAutomationRequestSchema = t.Object(
  {
    enable_welcome_message: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether to enable welcome messages for new conversations',
        default: false,
      }),
    ),
    prompts: t.Optional(
      t.Array(
        t.String({
          maxLength: 80,
          example: 'How can I help you today?',
          description: 'Individual conversation prompt text',
        }),
        {
          maxItems: 3,
          example: [
            'How can I help you today?',
            'What product are you interested in?',
            'Do you need support?',
          ],
          description:
            'List of conversation prompts (ice breakers) to help guide customer interactions',
          default: [],
        },
      ),
    ),
    commands: t.Optional(
      t.Array(BotCommandSchema, {
        maxItems: 30,
        example: [
          { command_name: 'help', command_description: 'Get help with your order' },
          { command_name: 'status', command_description: 'Check your order status' },
        ],
        description: 'List of bot commands for automated responses',
        default: [],
      }),
    ),
  },
  { description: 'Request payload for configuring conversational automation settings' },
)

export const ConversationalAutomationResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the automation configuration was successful',
    }),
  },
  { description: 'Response after successfully configuring conversational automation' },
)

export const BusinessRequestStatusSchema = t.UnionEnum(
  ['APPROVE', 'DECLINE', 'IN_PROGRESS', 'EXPIRED', 'PENDING', 'CANCELED', 'INVALID'],
  {
    example: 'IN_PROGRESS',
    description: 'Current status of the business request',
    default: undefined,
  },
)

export const BusinessOwnedObjectOnBehalfOfRequestSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the on-behalf request',
    }),
    status: BusinessRequestStatusSchema,
    business_owned_object: t.String({
      example: '9876543210987654',
      description: 'ID of the business owned object (WhatsApp Business Account) for this request',
    }),
    receiving_business: t.Optional(BusinessNodeSchema),
    requesting_business: t.Optional(BusinessNodeSchema),
  },
  { description: 'On-behalf request details for business owned objects' },
)

export const BusinessNode1Schema = t.Object(
  {
    id: t.Optional(
      t.String({ example: '5678901234567890', description: 'Unique identifier for the business' }),
    ),
    name: t.Optional(
      t.String({ example: 'Example Business Inc', description: 'Name of the business' }),
    ),
  },
  { description: 'Business entity information' },
)

export const PaginationInfo2Schema = t.Object(
  {
    cursors: t.Optional(
      t.Object({
        before: t.Optional(
          t.String({
            example: 'CURSOR_BEFORE_PLACEHOLDER',
            description: 'Cursor pointing to the start of the page',
          }),
        ),
        after: t.Optional(
          t.String({
            example: 'CURSOR_AFTER_PLACEHOLDER',
            description: 'Cursor pointing to the end of the page',
          }),
        ),
      }),
    ),
    paging: t.Optional(
      t.Object({
        previous: t.Optional(
          t.String({
            example:
              'https://graph.facebook.com/v23.0/1234567890123456/in_progress_onbehalf_request?before=CURSOR_BEFORE_PLACEHOLDER',
            description: 'URL for the previous page of results',
          }),
        ),
        next: t.Optional(
          t.String({
            example:
              'https://graph.facebook.com/v23.0/1234567890123456/in_progress_onbehalf_request?after=CURSOR_AFTER_PLACEHOLDER',
            description: 'URL for the next page of results',
          }),
        ),
      }),
    ),
  },
  { description: 'Pagination information for cursor-based pagination' },
)

export const InProgressOnBehalfRequestResponseSchema = t.Object(
  {
    data: t.Array(BusinessOwnedObjectOnBehalfOfRequestSchema, {
      description: 'Array of in-progress on-behalf requests',
    }),
    paging: t.Optional(PaginationInfoSchema),
  },
  { description: 'Response containing in-progress on-behalf requests with pagination' },
)

export const OBOMobilityIntentNodeSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the OBO Mobility Intent Node',
    }),
    waba: WhatsAppBusinessAccountSchema,
    solution: WhatsAppBusinessSolutionSchema,
    status: t.Optional(
      t.UnionEnum(['PENDING', 'ACTIVE', 'COMPLETED', 'CANCELLED', 'FAILED'], {
        example: 'ACTIVE',
        description: 'Current status of the OBO mobility intent',
        default: undefined,
      }),
    ),
    created_time: t.Optional(
      t.Date({
        example: '2024-01-15T10:30:00Z',
        description: 'Timestamp when the OBO mobility intent was created (ISO 8601 format)',
      }),
    ),
    updated_time: t.Optional(
      t.Date({
        example: '2024-01-15T14:45:00Z',
        description: 'Timestamp when the OBO mobility intent was last updated (ISO 8601 format)',
      }),
    ),
  },
  { description: 'WhatsApp Business Account OBO Mobility Intent Node' },
)

export const WhatsAppBusinessAccount2Schema = t.Object(
  {
    id: t.String({ example: '1234567890123456', description: 'WhatsApp Business Account ID' }),
    name: t.String({ example: 'My Business Account', description: 'Business account name' }),
    status: t.Optional(
      t.UnionEnum(['ACTIVE', 'INACTIVE', 'PENDING'], {
        example: 'ACTIVE',
        description: 'Current status of the business account',
        default: undefined,
      }),
    ),
  },
  { description: 'WhatsApp Business Account information' },
)

export const WhatsAppBusinessSolution3Schema = t.Object(
  {
    id: t.String({ example: '2345678901234567', description: 'Solution ID' }),
    name: t.String({ example: 'My Business Solution', description: 'Solution name' }),
    partner_id: t.Optional(
      t.String({
        example: '3456789012345678',
        description: 'Partner ID associated with the solution',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['ACTIVE', 'INACTIVE', 'PENDING'], {
        example: 'ACTIVE',
        description: 'Current status of the solution',
        default: undefined,
      }),
    ),
  },
  { description: 'WhatsApp Business Solution information' },
)

export const MobilityIntentTypeSchema = t.UnionEnum(
  [
    'INITIATE_TRANSFER',
    'CONFIRM_TRANSFER',
    'CANCEL_TRANSFER',
    'REQUEST_HANDOVER',
    'APPROVE_HANDOVER',
    'REJECT_HANDOVER',
  ],
  {
    example: 'INITIATE_TRANSFER',
    description: 'Type of mobility intent operation',
    default: undefined,
  },
)

export const OBOMobilityIntentRequestSchema = t.Object(
  {
    solution_id: t.String({
      example: '2345678901234567',
      description: 'Unique identifier for the WhatsApp Business Solution',
    }),
    intent_type: MobilityIntentTypeSchema,
    target_solution_id: t.Optional(
      t.String({
        example: '3456789012345678',
        description: 'Target solution ID for mobility operations (required for transfers)',
      }),
    ),
    mobility_reason: t.Optional(
      t.String({
        maxLength: 500,
        example: 'Transferring account management to new solution provider',
        description: 'Reason for the mobility intent',
      }),
    ),
    scheduled_execution_time: t.Optional(
      t.Date({
        example: '2024-12-01T10:00:00Z',
        description: 'Scheduled time for mobility execution (ISO 8601 format)',
      }),
    ),
    metadata: t.Optional(
      t.Object(
        {},
        {
          example: {
            partner_approval_id: 'approval_123456',
            business_justification: 'Business restructuring',
          },
          description: 'Additional metadata for the mobility operation',
        },
      ),
    ),
  },
  { description: 'Request payload for OBO mobility intent operations' },
)

export const OBOMobilityIntentResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates if the mobility intent operation was successful',
    }),
    mobility_intent_id: t.String({
      example: 'obo_mobility_123456789',
      description: 'Unique identifier for the mobility intent request',
    }),
    status: t.Optional(
      t.UnionEnum(
        ['PENDING', 'APPROVED', 'REJECTED', 'SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'FAILED'],
        {
          example: 'PENDING',
          description: 'Current status of the mobility intent',
          default: undefined,
        },
      ),
    ),
    estimated_completion_time: t.Optional(
      t.Date({
        example: '2024-12-01T12:00:00Z',
        description: 'Estimated completion time for the mobility operation (ISO 8601 format)',
      }),
    ),
    approval_required: t.Optional(
      t.Boolean({
        example: true,
        description: 'Indicates if additional approval is required for the operation',
      }),
    ),
    next_steps: t.Optional(
      t.Array(t.String(), {
        example: ['Await partner approval', 'Confirm transfer details'],
        description: 'List of next steps required to complete the mobility operation',
      }),
    ),
  },
  { description: 'Response for OBO mobility intent operations' },
)

export const WhatsAppPhoneNumberStatusSchema = t.UnionEnum(
  ['PENDING', 'LINKED', 'UNLINKED', 'DELETED', 'MIGRATED', 'BANNED', 'RESTRICTED'],
  {
    example: 'PENDING',
    description: 'Current status of the phone number in the WhatsApp Business Account',
    default: undefined,
  },
)

export const WhatsAppBusinessUnifiedCertStatusSchema = t.UnionEnum(
  [
    'APPROVED',
    'NAME_PENDING_REVIEW',
    'NAME_NOT_APPROVED',
    'ACCOUNT_REVIEW_NOT_STARTED',
    'LIMITED_ACCESS',
  ],
  {
    example: 'APPROVED',
    description: 'Unified certification status combining business and name verification',
    default: undefined,
  },
)

export const WhatsAppBusinessAccountHostPlatformSchema = t.UnionEnum(
  ['CLOUD_API', 'ON_PREMISE', 'NOT_APPLICABLE'],
  {
    example: 'CLOUD_API',
    description: 'Platform hosting the WhatsApp Business Account',
    default: undefined,
  },
)

export const WhatsAppBusinessAccountPhoneNumberSchema = t.Object(
  {
    id: t.String({
      example: '1906385232743451',
      description: 'Unique identifier for the phone number status record',
    }),
    display_phone_number: t.String({
      example: '+1 631-555-5555',
      description: 'Phone number in international format for display purposes',
    }),
    verified_name: t.Optional(
      t.String({
        example: "Jasper's Market",
        description: 'Business name verified for this phone number',
      }),
    ),
    status: WhatsAppPhoneNumberStatusSchema,
    quality_rating: t.Optional(WhatsAppPhoneNumberQualityRatingSchema),
    country_code: t.Optional(
      t.String({ example: 'US', description: 'ISO 3166-1 alpha-2 country code' }),
    ),
    country_dial_code: t.Optional(t.String({ example: '1', description: 'Country dialing code' })),
    code_verification_status: t.Optional(WhatsAppCodeVerificationStatusSchema),
    unified_cert_status: t.Optional(WhatsAppBusinessUnifiedCertStatusSchema),
    account_mode: t.Optional(WhatsAppBusinessSandboxEligibilitySchema),
    host_platform: t.Optional(WhatsAppBusinessAccountHostPlatformSchema),
    messaging_limit_tier: t.Optional(
      t.UnionEnum(['TIER_50', 'TIER_250', 'TIER_1K', 'TIER_10K', 'TIER_100K', 'TIER_UNLIMITED'], {
        example: 'TIER_1K',
        description: 'Current messaging limit tier for the phone number',
        default: undefined,
      }),
    ),
    is_official_business_account: t.Optional(
      t.Boolean({ example: true, description: 'Whether this is an official business account' }),
    ),
    username: t.Optional(
      t.Union([
        t.String({
          example: 'business_username',
          description: 'WhatsApp username for the business account (if available)',
        }),
        t.Null(),
      ]),
    ),
  },
  { description: 'WhatsApp Business Account phone number details and status information' },
)

export const WhatsAppPhoneNumberQualityRating1Schema = t.UnionEnum(
  ['GREEN', 'YELLOW', 'RED', 'UNKNOWN'],
  {
    example: 'GREEN',
    description: 'Quality rating for the phone number based on messaging patterns',
    default: undefined,
  },
)

export const WhatsAppCodeVerificationStatus1Schema = t.UnionEnum(['VERIFIED', 'NOT_VERIFIED'], {
  example: 'NOT_VERIFIED',
  description: 'Status of phone number verification code',
  default: undefined,
})

export const WhatsAppBusinessSandboxEligibility1Schema = t.UnionEnum(['LIVE', 'SANDBOX'], {
  example: 'LIVE',
  description: 'Account mode indicating sandbox or live environment eligibility',
  default: undefined,
})

export const WhatsAppBusinessAccountPhoneNumbersConnectionSchema = t.Object(
  {
    data: t.Array(WhatsAppBusinessAccountPhoneNumberSchema, {
      description: 'Array of phone number records',
    }),
    paging: t.Optional(CursorPagingSchema),
  },
  { description: 'Paginated collection of WhatsApp Business Account phone numbers' },
)

export const CursorPaging7Schema = t.Object(
  {
    cursors: t.Optional(
      t.Object({
        before: t.Optional(t.String({ description: 'Cursor pointing to the start of the page' })),
        after: t.Optional(t.String({ description: 'Cursor pointing to the end of the page' })),
      }),
    ),
    previous: t.Optional(t.String({ description: 'URL for the previous page of results' })),
    next: t.Optional(t.String({ description: 'URL for the next page of results' })),
  },
  { description: 'Cursor-based pagination information' },
)

export const PhoneNumberCreateRequestSchema = t.Object(
  {
    phone_number: t.String({
      pattern: '^[1-9][0-9]{6,14}$',
      example: '16315551000',
      description: 'Phone number in E.164 format without the + prefix',
    }),
    verified_name: t.String({
      minLength: 2,
      maxLength: 75,
      example: 'My Business Name',
      description: 'Business name to be verified for this phone number',
    }),
    cc: t.Optional(
      t.String({
        pattern: '^[0-9]{1,3}$',
        example: '1',
        description: 'Country code for the phone number',
      }),
    ),
    migrate_phone_number: t.Optional(
      t.Boolean({
        description: 'Whether this is a phone number migration from on-premises',
        default: false,
      }),
    ),
    preverified_id: t.Optional(
      t.String({
        example: 'preverified_12345',
        description: 'Pre-verified phone number ID for BSP scenarios',
      }),
    ),
  },
  { description: 'Request payload for creating a new phone number registration' },
)

export const PhoneNumberCreateResponseSchema = t.Object(
  {
    id: t.String({
      example: '1906385232743451',
      description: 'Unique identifier for the created phone number status record',
    }),
  },
  { description: 'Response after successfully creating a phone number registration' },
)

export const WhatsAppScheduleStatusSchema = t.UnionEnum(
  ['ACTIVE', 'INACTIVE', 'PAUSED', 'EXPIRED', 'DRAFT'],
  { example: 'ACTIVE', description: 'Current status of the schedule', default: undefined },
)

export const WhatsAppScheduleTypeSchema = t.UnionEnum(
  ['BUSINESS_HOURS', 'AUTOMATED_RESPONSE', 'MESSAGE_CAMPAIGN', 'MAINTENANCE_WINDOW', 'CUSTOM'],
  { example: 'BUSINESS_HOURS', description: 'Type of schedule configuration', default: undefined },
)

export const DayOfWeekSchema = t.UnionEnum(
  ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'],
  { example: 'MONDAY', description: 'Day of the week', default: undefined },
)

export const RecurrencePatternSchema = t.Object(
  {
    frequency: t.Optional(
      t.UnionEnum(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'], {
        example: 'WEEKLY',
        default: undefined,
      }),
    ),
    interval: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        example: 1,
        description: 'Interval between recurrences',
      }),
    ),
    end_date: t.Optional(
      t.Date({ example: '2024-12-31', description: 'End date for the recurrence pattern' }),
    ),
  },
  { description: 'Pattern for recurring schedules' },
)

export const WhatsAppBusinessAccountScheduleSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the schedule',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'Daily Business Hours Schedule',
      description: 'Human-readable name for the schedule',
    }),
    status: WhatsAppScheduleStatusSchema,
    schedule_type: WhatsAppScheduleTypeSchema,
    description: t.Optional(
      t.String({
        maxLength: 500,
        example: 'Automated responses during business hours',
        description: 'Optional description of the schedule purpose',
      }),
    ),
    start_time: t.Optional(
      t.String({
        format: 'time',
        example: '09:00',
        description: 'Schedule start time in HH:MM format',
      }),
    ),
    end_time: t.Optional(
      t.String({
        format: 'time',
        example: '17:00',
        description: 'Schedule end time in HH:MM format',
      }),
    ),
    timezone: t.Optional(
      t.String({
        example: 'America/New_York',
        description: 'Timezone identifier for the schedule',
      }),
    ),
    days_of_week: t.Optional(
      t.Array(DayOfWeekSchema, {
        example: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'],
        description: 'Days of the week when the schedule is active',
      }),
    ),
    created_time: t.Optional(
      t.Date({
        example: '2024-01-15T10:30:00Z',
        description: 'ISO 8601 timestamp when the schedule was created',
      }),
    ),
    updated_time: t.Optional(
      t.Date({
        example: '2024-01-20T14:45:00Z',
        description: 'ISO 8601 timestamp when the schedule was last updated',
      }),
    ),
    is_active: t.Optional(
      t.Boolean({ example: true, description: 'Whether the schedule is currently active' }),
    ),
    recurrence_pattern: t.Optional(RecurrencePatternSchema),
  },
  { description: 'WhatsApp Business Account schedule configuration and details' },
)

export const WhatsAppBusinessAccountSchedulesConnectionSchema = t.Object(
  {
    data: t.Array(WhatsAppBusinessAccountScheduleSchema, {
      description: 'Array of schedule records',
    }),
    paging: t.Optional(CursorPagingSchema),
  },
  { description: 'Paginated collection of WhatsApp Business Account schedules' },
)

export const CursorPaging8Schema = t.Object(
  {
    cursors: t.Optional(
      t.Object({
        before: t.Optional(t.String({ description: 'Cursor pointing to the start of the page' })),
        after: t.Optional(t.String({ description: 'Cursor pointing to the end of the page' })),
      }),
    ),
    previous: t.Optional(t.String({ description: 'URL for the previous page of results' })),
    next: t.Optional(t.String({ description: 'URL for the next page of results' })),
  },
  { description: 'Cursor-based pagination information' },
)

export const ScheduleCreateRequestSchema = t.Object(
  {
    name: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'Business Hours Schedule',
      description: 'Human-readable name for the schedule',
    }),
    schedule_type: WhatsAppScheduleTypeSchema,
    description: t.Optional(
      t.String({
        maxLength: 500,
        example: 'Automated responses during business hours',
        description: 'Optional description of the schedule purpose',
      }),
    ),
    start_time: t.String({
      format: 'time',
      example: '09:00',
      description: 'Schedule start time in HH:MM format',
    }),
    end_time: t.String({
      format: 'time',
      example: '17:00',
      description: 'Schedule end time in HH:MM format',
    }),
    timezone: t.Optional(
      t.String({
        example: 'America/New_York',
        description: 'Timezone identifier for the schedule',
        default: 'UTC',
      }),
    ),
    days_of_week: t.Optional(
      t.Array(DayOfWeekSchema, {
        example: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'],
        description: 'Days of the week when the schedule is active',
      }),
    ),
    is_active: t.Optional(
      t.Boolean({
        description: 'Whether the schedule should be active upon creation',
        default: true,
      }),
    ),
    recurrence_pattern: t.Optional(RecurrencePatternSchema),
  },
  { description: 'Request payload for creating a new schedule' },
)

export const ScheduleCreateResponseSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the created schedule',
    }),
  },
  { description: 'Response after successfully creating a schedule' },
)

export const SetOBOMobilityIntentRequestSchema = t.Object(
  {
    waba_id: t.String({
      pattern: '^[0-9]+$',
      example: '1234567890123456',
      description: 'WhatsApp Business Account ID for which to set OBO mobility intent',
    }),
    solution_id: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        example: '2345678901234567',
        description: 'Unique identifier for the Multi-Partner Solution',
      }),
    ),
    app_id: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        example: '3456789012345678',
        description: 'Application ID requesting OBO mobility intent',
      }),
    ),
    actor_id: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        example: '4567890123456789',
        description: 'Actor ID performing the OBO mobility intent operation',
      }),
    ),
    client_mutation_id: t.Optional(
      t.String({
        maxLength: 255,
        example: 'obo_mobility_intent_mutation_123',
        description: 'Client-provided mutation identifier for request tracking',
      }),
    ),
  },
  { description: 'Request payload for setting OBO mobility intent' },
)

export const SetOBOMobilityIntentResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates if the OBO mobility intent was set successfully',
    }),
    intent_id: t.Optional(
      t.String({
        example: 'obo_intent_987654321',
        description: 'Unique identifier for the created OBO mobility intent',
      }),
    ),
    client_mutation_id: t.Optional(
      t.String({
        example: 'obo_mobility_intent_mutation_123',
        description: 'Client-provided mutation identifier echoed back',
      }),
    ),
    error_msg: t.Optional(
      t.String({ example: null, description: 'Error message if the operation failed' }),
    ),
  },
  { description: 'Response for setting OBO mobility intent' },
)

export const SolutionMigrationIntentSchema = t.UnionEnum(
  ['INITIATE_MIGRATION', 'CANCEL_MIGRATION', 'CONFIRM_MIGRATION', 'SCHEDULE_MIGRATION'],
  {
    example: 'INITIATE_MIGRATION',
    description: 'Intent for solution migration',
    default: undefined,
  },
)

export const SetSolutionMigrationIntentRequestSchema = t.Object(
  {
    solution_id: t.String({
      pattern: '^[0-9]+$',
      example: '1234567890123456',
      description: 'Unique identifier for the Multi-Partner Solution',
    }),
    migration_intent: SolutionMigrationIntentSchema,
    target_solution_id: t.Optional(
      t.String({
        pattern: '^[0-9]+$',
        example: '2345678901234567',
        description: 'Target solution ID for migration (required for certain migration intents)',
      }),
    ),
    migration_reason: t.Optional(
      t.String({
        maxLength: 500,
        example: 'Migrating to new solution provider for enhanced features',
        description: 'Reason for the migration intent',
      }),
    ),
    scheduled_migration_time: t.Optional(
      t.Date({
        example: '2024-12-01T10:00:00Z',
        description: 'Scheduled time for migration execution (ISO 8601 format)',
      }),
    ),
  },
  { description: 'Request payload for setting solution migration intent' },
)

export const SetSolutionMigrationIntentResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates if the migration intent was set successfully',
    }),
    migration_intent_id: t.String({
      example: 'migration_intent_123456789',
      description: 'Unique identifier for the migration intent request',
    }),
    status: t.Optional(
      t.UnionEnum(['PENDING', 'APPROVED', 'REJECTED', 'SCHEDULED'], {
        example: 'PENDING',
        description: 'Current status of the migration intent',
        default: undefined,
      }),
    ),
    estimated_completion_time: t.Optional(
      t.Date({
        example: '2024-12-01T12:00:00Z',
        description: 'Estimated completion time for the migration (ISO 8601 format)',
      }),
    ),
  },
  { description: 'Response for setting solution migration intent' },
)

export const SolutionsListSchema = t.Object(
  {
    data: t.Array(WhatsAppBusinessSolutionSchema, {
      description: 'Array of Multi-Partner Solutions associated with the WABA',
    }),
    paging: t.Optional(PagingSchema),
  },
  { description: 'Paginated list of Multi-Partner Solutions' },
)

export const Paging1Schema = t.Object(
  {
    cursors: t.Optional(
      t.Object({
        before: t.Optional(
          t.String({
            example: 'FAKE_CURSOR_BEFORE_123ABC',
            description: 'Cursor pointing to the start of the page of data that has been returned',
          }),
        ),
        after: t.Optional(
          t.String({
            example: 'FAKE_CURSOR_AFTER_456DEF',
            description: 'Cursor pointing to the end of the page of data that has been returned',
          }),
        ),
      }),
    ),
    previous: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890/solutions?limit=25&before=FAKE_CURSOR_BEFORE_123ABC',
        description: 'Graph API endpoint URL for the previous page of data',
      }),
    ),
    next: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890/solutions?limit=25&after=FAKE_CURSOR_AFTER_456DEF',
        description: 'Graph API endpoint URL for the next page of data',
      }),
    ),
  },
  { description: 'Pagination information for cursor-based pagination' },
)

export const GraphAPIError12Schema = t.Object(
  {
    error: t.Object({
      message: t.String({
        example: 'Invalid parameter',
        description: 'Human-readable error message',
      }),
      type: t.String({ example: 'OAuthException', description: 'Error category type' }),
      code: t.Integer({
        maximum: 9007199254740991,
        example: 100,
        description: 'Numeric error code',
      }),
      error_subcode: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 33,
          description: 'More specific error subcode when available',
        }),
      ),
      fbtrace_id: t.Optional(
        t.String({
          example: 'FAKE_TRACE_ID_123ABC456DEF',
          description: 'Unique identifier for debugging and support requests with Meta',
        }),
      ),
      is_transient: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Indicates whether this error is temporary and the request should be retried',
        }),
      ),
      error_user_title: t.Optional(
        t.String({
          example: 'Permission Denied',
          description: 'User-friendly error title for display purposes',
        }),
      ),
      error_user_msg: t.Optional(
        t.String({
          example: "Your app doesn't have permission to access this resource",
          description: 'User-friendly error message for display purposes',
        }),
      ),
    }),
  },
  { description: 'Standard Graph API error response' },
)

export const WhatsAppBusinessApiData1Schema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the subscribed application',
    }),
    name: t.String({
      example: 'Business Messaging App',
      description: 'Name of the subscribed application',
    }),
    link: t.Optional(
      t.String({
        example: 'https://www.facebook.com/games/?app_id=1234567890123456',
        description: 'URL link to the application',
      }),
    ),
  },
  { description: 'Application subscription data for WhatsApp Business Account' },
)

export const SubscribedApp1Schema = t.Object(
  {
    whatsapp_business_api_data: WhatsAppBusinessApiDataSchema,
    override_callback_uri: t.Optional(
      t.String({
        example: 'https://your-webhook-endpoint.com/webhook',
        description: 'Custom webhook callback URL for this subscription',
      }),
    ),
  },
  { description: 'Subscribed application details' },
)

export const SubscribedAppsResponseSchema = t.Object(
  { data: t.Array(SubscribedAppSchema, { description: 'Array of subscribed applications' }) },
  { description: 'Response containing list of subscribed applications' },
)

export const SubscriptionRequestSchema = t.Object(
  {
    override_callback_uri: t.Optional(
      t.String({
        example: 'https://your-webhook-endpoint.com/webhook',
        description: 'Custom webhook callback URL to override app default',
      }),
    ),
    verify_token: t.Optional(
      t.String({
        example: 'YOUR_VERIFY_TOKEN_PLACEHOLDER',
        description: 'Verification token for webhook security',
      }),
    ),
  },
  { description: 'Request body for subscribing to WABA webhooks' },
)

export const SubscriptionResponseSchema = t.Object(
  {
    success: t.Boolean({
      example: true,
      description: 'Indicates whether the subscription operation was successful',
    }),
    data: t.Optional(
      t.Array(SubscribedAppSchema, { description: 'Array containing subscription details' }),
    ),
  },
  { description: 'Response after successful subscription operation' },
)

export const ActivityTypeSchema = t.UnionEnum(
  [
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
  ],
  {
    example: 'PHONE_NUMBER_VERIFIED',
    description: 'Type of activity performed on the WhatsApp Business Account',
    default: undefined,
  },
)

export const ActorTypeSchema = t.UnionEnum(
  ['USER', 'SYSTEM', 'API', 'ADMIN', 'AUTOMATED_PROCESS'],
  {
    example: 'USER',
    description: 'Type of entity that performed the activity',
    default: undefined,
  },
)

export const WhatsAppBusinessAccountActivitySchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the activity record',
    }),
    activity_type: ActivityTypeSchema,
    timestamp: t.Date({
      example: '2023-10-15T14:30:00Z',
      description: 'ISO 8601 timestamp when the activity occurred',
    }),
    actor_type: ActorTypeSchema,
    actor_id: t.Optional(
      t.String({
        example: '9876543210987654',
        description: 'ID of the user or system that performed the activity',
      }),
    ),
    actor_name: t.Optional(
      t.String({
        example: 'John Smith',
        description: 'Name of the user or system that performed the activity',
      }),
    ),
    description: t.Optional(
      t.String({
        example: 'Phone number configuration updated',
        description: 'Human-readable description of the activity',
      }),
    ),
    details: t.Optional(
      t.Object(
        {},
        {
          example: {
            phone_number: '+1234567890',
            previous_status: 'UNVERIFIED',
            new_status: 'VERIFIED',
          },
          description: 'Additional structured details about the activity',
        },
      ),
    ),
    ip_address: t.Optional(
      t.String({
        example: '192.168.1.100',
        description: 'IP address from which the activity was performed (when available)',
      }),
    ),
    user_agent: t.Optional(
      t.String({
        example: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        description: 'User agent string from the client that performed the activity',
      }),
    ),
  },
  { description: 'WhatsApp Business Account activity record' },
)

export const ActivityListSchema = t.Object(
  {
    data: t.Array(WhatsAppBusinessAccountActivitySchema, {
      description: 'Array of activity records',
    }),
    paging: t.Optional(PagingSchema),
  },
  { description: 'Paginated list of WhatsApp Business Account activities' },
)

export const Paging2Schema = t.Object(
  {
    cursors: t.Optional(
      t.Object({
        before: t.Optional(
          t.String({
            example: 'MTAxNTExOTQ1MjAwNzI5NDE=',
            description: 'Cursor pointing to the start of the page of data',
          }),
        ),
        after: t.Optional(
          t.String({
            example: 'NDMyNzQyODI3OTQw',
            description: 'Cursor pointing to the end of the page of data',
          }),
        ),
      }),
    ),
    previous: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890/activities?limit=25&before=MTAxNTExOTQ1MjAwNzI5NDE=',
        description: 'Graph API endpoint URL for the previous page of results',
      }),
    ),
    next: t.Optional(
      t.String({
        example:
          'https://graph.facebook.com/v23.0/1234567890/activities?limit=25&after=NDMyNzQyODI3OTQw',
        description: 'Graph API endpoint URL for the next page of results',
      }),
    ),
  },
  { description: 'Pagination information for activity results' },
)

export const WhatsAppBusinessAccountReviewStatusSchema = t.UnionEnum(
  ['PENDING', 'APPROVED', 'REJECTED', 'LIMIT_REACHED'],
  {
    example: 'APPROVED',
    description: 'Review status of the WhatsApp Business Account',
    default: undefined,
  },
)

export const WhatsAppBusinessAccountVerificationStatusSchema = t.UnionEnum(
  ['VERIFIED', 'UNVERIFIED', 'PENDING'],
  {
    example: 'VERIFIED',
    description: 'Business verification status of the WhatsApp Business Account',
    default: undefined,
  },
)

export const WhatsAppBusinessAccountOwnershipTypeSchema = t.UnionEnum(
  ['SELF_OWNED', 'CLIENT_OWNED', 'AGENCY_OWNED'],
  {
    example: 'SELF_OWNED',
    description: 'Ownership type of the WhatsApp Business Account',
    default: undefined,
  },
)

export const WhatsAppBusinessAccount3Schema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the WhatsApp Business Account',
    }),
    name: t.String({
      minLength: 1,
      maxLength: 100,
      example: 'My Business WhatsApp Account',
      description: 'Human-readable name of the WhatsApp Business Account',
    }),
    timezone_id: t.Optional(
      t.String({
        example: '1',
        description: 'Timezone identifier for the WhatsApp Business Account',
      }),
    ),
    message_template_namespace: t.Optional(
      t.String({
        example: 'ba30dd89_2ebd_41e4_b805_f2c05ae04cc9',
        description: 'Message template namespace for the WhatsApp Business Account',
      }),
    ),
    account_review_status: t.Optional(WhatsAppBusinessAccountReviewStatusSchema),
    business_verification_status: t.Optional(WhatsAppBusinessAccountVerificationStatusSchema),
    country: t.Optional(
      t.String({ example: 'US', description: 'Country code for the WhatsApp Business Account' }),
    ),
    ownership_type: t.Optional(WhatsAppBusinessAccountOwnershipTypeSchema),
    primary_business_location: t.Optional(
      t.String({
        example: 'US',
        description: 'Primary business location for the WhatsApp Business Account',
      }),
    ),
  },
  { description: 'WhatsApp Business Account details and configuration' },
)

export const WhatsAppBusinessBotCommandSchema = t.Object(
  {
    command_name: t.String({ example: 'help', description: 'Name of the bot command' }),
    command_description: t.String({
      example: 'Display available commands and help information',
      description: 'Description of what the command does',
    }),
  },
  { description: 'Bot command configuration with name and description' },
)

export const WhatsAppBusinessBotSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the WhatsApp Business Bot',
    }),
    prompts: t.Optional(
      t.Array(t.String(), {
        example: ['Welcome to our service!', 'How can I help you today?'],
        description: 'List of bot prompts and automated responses',
      }),
    ),
    commands: t.Optional(
      t.Array(WhatsAppBusinessBotCommandSchema, {
        description: 'List of available bot commands and their descriptions',
      }),
    ),
    enable_welcome_message: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the welcome message is enabled for this bot',
      }),
    ),
  },
  { description: 'WhatsApp Business Bot configuration and details' },
)

export const WhatsAppBusinessProfileNodeSchema = t.Object(
  {
    id: t.String({
      example: '1234567890123456',
      description: 'Unique identifier for the WhatsApp Business Profile',
    }),
    account_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 75,
        example: 'E-commerce Business Account',
        description: 'Name of the business account',
      }),
    ),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        example: 'Leading e-commerce platform for quality products',
        description: 'Business description text',
      }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        maxLength: 128,
        example: 'contact@business-example.com',
        description: 'Contact email address of the business',
      }),
    ),
    about: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 139,
        example: 'Quality products delivered worldwide',
        description: 'About section text for the business profile',
      }),
    ),
    address: t.Optional(
      t.String({
        maxLength: 256,
        example: '123 Business Street, Commerce City, CC 12345',
        description: 'Physical address of the business',
      }),
    ),
    vertical: t.Optional(WhatsAppBusinessVerticalSchema),
    websites: t.Optional(
      t.Array(
        t.String({ format: 'uri', maxLength: 256, example: 'https://www.business-example.com' }),
        {
          maxItems: 2,
          example: ['https://www.business-example.com', 'https://shop.business-example.com'],
          description: 'List of website URLs associated with the business',
        },
      ),
    ),
    profile_picture_url: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://pps.whatsapp.net/v/profile-picture-url',
        description: 'URL of the business profile picture',
      }),
    ),
    profile_picture_handle: t.Optional(
      t.String({
        example:
          '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
        description: 'Handle of the profile picture for upload operations',
      }),
    ),
    messaging_product: t.Optional(
      t.Literal('whatsapp', { example: 'whatsapp', description: 'The messaging service used' }),
    ),
  },
  { description: 'WhatsApp Business Profile node details and configuration' },
)

export const WhatsAppBusinessProfileUpdateRequest1Schema = t.Object(
  {
    messaging_product: t.Literal('whatsapp', {
      example: 'whatsapp',
      description: 'The messaging service used for the request',
    }),
    account_name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 75,
        example: 'Updated Business Account',
        description: 'Name of the business account',
      }),
    ),
    description: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 256,
        example: 'Updated business description',
        description: 'Business description text',
      }),
    ),
    email: t.Optional(
      t.String({
        format: 'email',
        maxLength: 128,
        example: 'updated@business-example.com',
        description: 'Contact email address of the business',
      }),
    ),
    about: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 139,
        example: 'Updated about text',
        description: 'About section text for the business profile',
      }),
    ),
    address: t.Optional(
      t.String({
        maxLength: 256,
        example: '456 Updated Street, New City, NC 54321',
        description: 'Physical address of the business',
      }),
    ),
    vertical: t.Optional(WhatsAppBusinessVerticalSchema),
    websites: t.Optional(
      t.Array(
        t.String({ format: 'uri', maxLength: 256, example: 'https://www.updated-business.com' }),
        {
          maxItems: 2,
          example: ['https://www.updated-business.com', 'https://shop.updated-business.com'],
          description: 'List of website URLs associated with the business',
        },
      ),
    ),
    profile_picture_handle: t.Optional(
      t.String({
        example:
          '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
        description: 'Handle of the profile picture generated from Resumable Upload API',
      }),
    ),
  },
  { description: 'Request payload for updating WhatsApp Business Profile information' },
)

export const WhatsAppBusinessProfileUpdateResponse1Schema = t.Object(
  {
    id: t.Optional(
      t.String({
        example: '1234567890123456',
        description: 'WhatsApp Business Profile ID that was updated',
      }),
    ),
    success: t.Optional(
      t.Boolean({ example: true, description: 'Indicates if the update was successful' }),
    ),
  },
  { description: 'Response from updating WhatsApp Business Profile' },
)

export const WhatsAppBusinessVertical1Schema = t.UnionEnum(
  [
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
  ],
  {
    example: 'RETAIL',
    description: 'Industry vertical classification for the business',
    default: undefined,
  },
)

export const MetadataSchema = t.Object({
  display_phone_number: t.String({
    example: '15550783881',
    description: 'Business display phone number.',
  }),
  phone_number_id: t.String({
    example: '106540352242922',
    description: 'Business phone number ID.',
  }),
})

export const ContactProfileSchema = t.Object({
  profile: t.Object({
    name: t.String({
      example: 'Sheena Nelson',
      description: "WhatsApp user's name as it appears in their profile in the WhatsApp client.",
    }),
  }),
  wa_id: t.Optional(
    t.String({
      example: '16505551234',
      description:
        "WhatsApp user ID. Note that a WhatsApp user's ID and phone number may not always match.",
    }),
  ),
})

export const ContactSharingMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.Literal('contacts', { example: 'contacts' }),
      contacts: t.Array(ContactObjectSchema, {
        description:
          'Array of contact objects. Many contact object properties may be omitted if the WhatsApp user chooses not to share them, or their device prevents them from being shared.',
      }),
    },
    {
      example: {
        from: '16505551234',
        id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTRBNjU5OUFFRTAzODEwMTQ0RgA=',
        timestamp: '1744344496',
        type: 'contacts',
        contacts: [
          {
            name: { first_name: 'Lucía', last_name: 'Gómez', formatted_name: 'Lucía Gómez' },
            org: { company: 'Google' },
            phones: [{ phone: '+1 (983) 555-2319', wa_id: '19835552319', type: 'MOBILE' }],
          },
        ],
      },
    },
  ),
])

export const UnsupportedMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.UnionEnum(['unsupported', 'unknown'], { example: 'unsupported', default: undefined }),
      errors: t.Array(ErrorObjectSchema),
    },
    {
      example: {
        from: '16505551234',
        id: 'wamid.HBgLMTQyMDU1NTA3NDkVAgASGBI5N0MwRjg0RTVBNUI1RDA2OTkA',
        timestamp: '1750090702',
        errors: [
          {
            code: 131051,
            title: 'Message type unknown',
            message: 'Message type unknown',
            error_data: { details: 'Message type is currently not supported.' },
          },
        ],
        type: 'unsupported',
      },
    },
  ),
])

export const ButtonMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.Literal('button', { example: 'button' }),
      context: t.Object({
        from: t.String({ example: '15550783881', description: 'Business display phone number.' }),
        id: t.String({
          example: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBJFNjk2OTMwNEZCQjhGMzUyQUYA',
          description:
            'WhatsApp message ID of the message containing the button the WhatsApp user tapped.',
        }),
      }),
      button: t.Object({
        payload: t.String({ example: 'Unsubscribe', description: 'Quick-reply button payload.' }),
        text: t.String({ example: 'Unsubscribe', description: 'Quick-reply button label text.' }),
      }),
    },
    {
      example: {
        from: '16505551234',
        id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQUU0M0MxQzQzMUJCMTMwNUZFOQA=',
        timestamp: '1750091045',
        type: 'button',
        context: {
          from: '15550783881',
          id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBJFNjk2OTMwNEZCQjhGMzUyQUYA',
        },
        button: { payload: 'Unsubscribe', text: 'Unsubscribe' },
      },
    },
  ),
])

export const InteractiveMessageReplySchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.Literal('interactive', { example: 'interactive' }),
      context: t.Object({
        from: t.String({ example: '15550783881', description: 'Business display phone number.' }),
        id: t.String({
          example: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBJGMzEyNzhENTZDMzNGODlDRDgA',
          description:
            'WhatsApp message ID of the message containing the interactive component the user tapped.',
        }),
      }),
      interactive: t.Object({
        type: t.UnionEnum(['list_reply', 'button_reply'], {
          example: 'list_reply',
          description: 'Type of interactive reply (list_reply or button_reply).',
          default: undefined,
        }),
      }),
    },
    {
      example: {
        from: '16505551234',
        id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQUJDQ0NDM0FEODY4ODkzOTc5RgA=',
        timestamp: '1749854575',
        type: 'interactive',
        context: {
          from: '15550783881',
          id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBJGMzEyNzhENTZDMzNGODlDRDgA',
        },
        interactive: {
          type: 'list_reply',
          list_reply: {
            id: 'priority_express',
            title: 'Priority Mail Express',
            description: 'Next Day to 2 Days',
          },
        },
      },
    },
  ),
])

export const OrderMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.Literal('order', { example: 'order' }),
      order: t.Object({
        catalog_id: t.String({ example: '194836987003835', description: 'Product catalog ID.' }),
        text: t.String({ example: '', description: 'Empty string.' }),
        product_items: t.Array(
          t.Object({
            product_retailer_id: t.String({ example: 'di9ozbzfi4', description: 'Product ID.' }),
            quantity: t.Integer({
              maximum: 9007199254740991,
              example: 2,
              description: 'Product quantity.',
            }),
            item_price: t.Number({
              format: 'float',
              example: 30,
              description: 'Individual product price.',
            }),
            currency: t.String({ example: 'USD', description: 'Catalog currency code.' }),
          }),
        ),
      }),
    },
    {
      example: {
        from: '16505551234',
        id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTEyQjFGNzI1QTQxMjI5QTMyOQA=',
        timestamp: '1750096325',
        type: 'order',
        order: {
          catalog_id: '194836987003835',
          text: '',
          product_items: [
            { product_retailer_id: 'di9ozbzfi4', quantity: 2, item_price: 30, currency: 'USD' },
            { product_retailer_id: 'nqryix03ez', quantity: 1, item_price: 25, currency: 'USD' },
          ],
        },
      },
    },
  ),
])

export const IncomingMessageSchema = t.Union([
  TextMessageSchema,
  ReactionMessageSchema,
  AudioMessageSchema,
  DocumentMessageSchema,
  ImageMessageSchema,
  StickerMessageSchema,
  VideoMessageSchema,
  LocationMessageSchema,
  ContactSharingMessageSchema,
  UnsupportedMessageSchema,
  ButtonMessageSchema,
  InteractiveMessageReplySchema,
  OrderMessageSchema,
])

export const IncomingMessageValueGeneralSchema = t.Object({
  messaging_product: t.String({ example: 'whatsapp', description: "Always 'whatsapp'." }),
  metadata: MetadataSchema,
  contacts: t.Array(ContactProfileSchema, {
    description:
      'Array of contact profiles for the sender. Included for all non-system incoming messages.',
  }),
  messages: t.Array(IncomingMessageSchema, {
    description: "Array of message objects. The structure varies based on the 'type' property.",
  }),
})

export const SystemMessageSchema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.Literal('system', { example: 'system' }),
      system: t.Object({
        body: t.String({
          example: 'User Sheena Nelson changed from 16505551234 to 12195555358',
          description: 'Description of the system change (e.g., user changed number).',
        }),
        wa_id: t.Optional(
          t.String({
            example: '12195555358',
            description:
              "The user's WhatsApp ID. On user_changed_number messages this is the new phone number. Omitted when the user has no phone number visible to the business.",
          }),
        ),
        type: t.UnionEnum(['user_changed_number', 'user_changed_user_id'], {
          example: 'user_changed_number',
          description:
            "Type of system message. user_changed_number reports a change to the user's phone number and carries the new number. user_changed_user_id reports a change to the user's business-scoped user ID, with no phone number included.",
          default: undefined,
        }),
        user_id: t.Optional(
          t.String({
            example: 'US.13491208655302741918',
            description:
              "The user's current business-scoped user ID (BSUID). Omitted when business-scoped user IDs are not enabled for the business.",
          }),
        ),
        parent_user_id: t.Optional(
          t.String({
            example: 'US.ENT.506847293015824',
            description:
              "The user's current business-scoped user ID (BSUID) scoped to the parent business portfolio. Omitted when the business is not onboarded to parent-scoped IDs.",
          }),
        ),
        previous_user_id: t.Optional(
          t.String({
            example: 'US.10230984751029384756',
            description:
              'The business-scoped user ID (BSUID) the user had before the change. Omitted when the previous BSUID is unavailable.',
          }),
        ),
        previous_parent_user_id: t.Optional(
          t.String({
            example: 'US.ENT.918273645500112',
            description:
              'The parent-scoped business-scoped user ID (BSUID) the user had before the change. Omitted when the previous parent BSUID is unavailable.',
          }),
        ),
      }),
    },
    {
      example: {
        from: '16505551234',
        id: 'wamid.HBgLMTk4MzU1NTE5NzQVAgASGAoxMTgyMDg2MjY3AA==',
        timestamp: '1750269342',
        type: 'system',
        system: {
          body: 'User Sheena Nelson changed from 16505551234 to 12195555358',
          wa_id: '12195555358',
          type: 'user_changed_number',
        },
      },
    },
  ),
])

export const IncomingMessageValueSystemSchema = t.Not(t.Unknown())

export const ConversationOriginSchema = t.Object({ type: t.Optional(t.String()) })

export const ConversationSchema = t.Object({
  id: t.Optional(t.String()),
  expiration_timestamp: t.Optional(t.String()),
  origin: t.Optional(ConversationOriginSchema),
})

export const PricingSchema = t.Object({
  billable: t.Optional(t.Boolean()),
  pricing_model: t.Optional(t.UnionEnum(['CBP', 'PMP'], { default: undefined })),
  category: t.Optional(t.String()),
})

export const ErrorDataSchema = t.Object({ details: t.Optional(t.String()) })

export const StatusErrorSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  title: t.Optional(t.String()),
  message: t.Optional(t.String()),
  error_data: t.Optional(ErrorDataSchema),
  href: t.Optional(t.String()),
})

export const StatusesSchema = t.Object({
  id: t.String({ description: 'Unique WhatsApp message ID the status is associated with.' }),
  status: t.UnionEnum(['sent', 'delivered', 'read', 'failed'], { default: undefined }),
  timestamp: t.String(),
  recipient_id: t.String({ description: 'Recipeint phone number.' }),
  group_id: t.Optional(t.String({ description: 'Group ID if the message was sent to a group.' })),
  conversation: t.Optional(ConversationSchema),
  pricing: t.Optional(PricingSchema),
  errors: t.Optional(t.Array(StatusErrorSchema)),
})

export const StatusMessageValueSchema = t.Object({
  messaging_product: t.String({ example: 'whatsapp', description: "Always 'whatsapp'." }),
  metadata: MetadataSchema,
  statuses: t.Array(StatusesSchema, { description: 'Array of status objects.' }),
})

export const GroupParticipantSchema = t.Object({
  input: t.Optional(t.String({ description: 'Input phone number or WhatsApp ID' })),
  wa_id: t.Optional(t.String({ description: 'WhatsApp ID of the participant' })),
})

export const GroupProfilePictureSchema = t.Object({
  mime_type: t.Optional(t.String({ description: 'MIME type of the profile picture' })),
  sha256: t.Optional(t.String({ description: 'SHA256 hash of the profile picture' })),
})

export const GroupsSchema = t.Object({
  timestamp: t.Integer({
    maximum: 9007199254740991,
    description: 'Unix timestamp of the group event',
  }),
  group_id: t.String({ description: 'Unique identifier for the group' }),
  type: t.UnionEnum(
    [
      'group_create',
      'group_delete',
      'group_settings_update',
      'group_add_participants',
      'group_remove_participants',
    ],
    { description: 'Type of group event', default: undefined },
  ),
  request_id: t.String({ description: 'Unique identifier for the request' }),
  subject: t.Optional(t.String({ description: 'Group subject/name' })),
  description: t.Optional(t.String({ description: 'Group description' })),
  added_participants: t.Optional(
    t.Array(GroupParticipantSchema, { description: 'List of participants added to the group' }),
  ),
  removed_participants: t.Optional(
    t.Array(GroupParticipantSchema, { description: 'List of participants removed from the group' }),
  ),
  profile_picture: t.Optional(GroupProfilePictureSchema),
})

export const GroupValueSchema = t.Object({
  messaging_product: t.String({ example: 'whatsapp', description: "Always 'whatsapp'." }),
  metadata: MetadataSchema,
  groups: t.Array(GroupsSchema, { description: 'Array of group objects.' }),
})

export const ChangeSchema = t.Object({
  value: t.Union([
    IncomingMessageValueGeneralSchema,
    IncomingMessageValueSystemSchema,
    StatusMessageValueSchema,
    GroupValueSchema,
  ]),
  field: t.UnionEnum(
    ['messages', 'group_lifecycle_update', 'group_settings_update', 'group_participant_update'],
    {
      example: 'messages',
      description:
        'The field indicate to what object is the webhook related:\n- messages: the webhook is related to messages from consumer or status of message sent by business to consumer.\n- group_lifecycle_update: the webhook is related to group creation and deletion.\n- group_settings_update: the webhook is related to group settings update.\n- group_participant_update: the webhook is related to participants joining and leaving the groups.\n',
      default: undefined,
    },
  ),
})

export const EntrySchema = t.Object({
  id: t.String({ example: '419561257915477', description: 'WhatsApp Business Account ID.' }),
  changes: t.Array(ChangeSchema),
})

export const WebhookPayloadSchema = t.Object({
  object: t.String({
    example: 'whatsapp_business_account',
    description: "Always 'whatsapp_business_account' for these webhooks.",
  }),
  entry: t.Array(EntrySchema),
})

export const BaseMessageProperties1Schema = t.Object({
  from: t.String({
    example: '16505551234',
    description:
      "WhatsApp user phone number. Note that a WhatsApp user's phone number and ID may not always match.",
  }),
  id: t.String({
    example: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTRBNjU5OUFFRTAzODEwMTQ0RgA=',
    description: 'Unique WhatsApp message ID.',
  }),
  timestamp: t.String({
    example: '1749416383',
    description: 'Unix timestamp indicating when the webhook was triggered.',
  }),
})

export const ContextObjectSchema = t.Object(
  {
    from: t.String({ example: '15550783881', description: 'Business display phone number.' }),
    id: t.String({
      example: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgARGA9wcm9kdWN0X2lucXVpcnkA',
      description:
        'WhatsApp message ID of the message the user used to access the "Message business" button.',
    }),
    referred_product: t.Object({
      catalog_id: t.String({ example: '194836987003835', description: 'Product catalog ID.' }),
      product_retailer_id: t.String({ example: 'di9ozbzfi4', description: 'Product ID.' }),
    }),
  },
  { description: 'Only included if message via a "Message business" button.' },
)

export const ReferralObjectSchema = t.Object(
  {
    source_url: t.String({ example: 'https://fb.me/3cr4Wqqkv', description: 'Ad URL.' }),
    source_id: t.String({ example: '120226305854810726', description: 'Ad ID.' }),
    source_type: t.UnionEnum(['ad', 'post'], { example: 'ad', default: undefined }),
    body: t.String({ example: 'Summer Succulents are here!', description: 'Ad primary text.' }),
    headline: t.String({ example: 'Chat with us', description: 'Ad headline.' }),
    media_type: t.UnionEnum(['image', 'video'], { example: 'image', default: undefined }),
    image_url: t.Optional(
      t.String({
        example: 'https://scontent.xx.fbcdn.net/v/t45.1...',
        description: 'Only included for image media_type.',
      }),
    ),
    video_url: t.Optional(
      t.String({
        example: 'https://example.com/video.mp4',
        description: 'Only included for video media_type.',
      }),
    ),
    thumbnail_url: t.Optional(
      t.String({
        example: 'https://example.com/thumbnail.jpg',
        description: 'Only included for video media_type.',
      }),
    ),
    ctwa_clid: t.String({
      example:
        'Aff-n8ZTODiE79d22KtAwQKj9e_mIEOOj27vDVwFjN80dp4_0NiNhEgpGo0AHemvuSoifXaytfTzcchptiErTKCqTrJ5nW1h7IHYeYymGb5K5J5iTROpBhWAGaIAeUzHL50',
      description: 'Ad click ID.',
    }),
    welcome_message: t.Optional(
      t.Object({
        text: t.String({
          example: 'Hi there! Let us know how we can help!',
          description: 'Ad greeting text.',
        }),
      }),
    ),
  },
  { description: 'Only included if message via a Click to WhatsApp ad.' },
)

export const TextMessage2Schema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.Literal('text', { example: 'text' }),
      text: t.Object({
        body: t.String({
          example: 'Does it come in another color?',
          description: 'Text body of the message.',
        }),
      }),
      context: t.Optional(ContextObjectSchema),
      referral: t.Optional(ReferralObjectSchema),
    },
    {
      example: {
        from: '16505551234',
        id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTRBNjU5OUFFRTAzODEwMTQ0RgA=',
        timestamp: '1749416383',
        type: 'text',
        text: { body: 'Does it come in another color?' },
      },
    },
  ),
])

export const ReactionMessage1Schema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.Literal('reaction', { example: 'reaction' }),
      reaction: t.Object({
        message_id: t.String({
          example: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBI0RTJEOTc2ODVERUY5RDlGNkYA',
          description: 'WhatsApp message ID of the message the WhatsApp user reacted to.',
        }),
        emoji: t.String({
          example: '👍',
          description: 'Emoji sent by the WhatsApp user as a reaction.',
        }),
      }),
    },
    {
      example: {
        from: '16505551234',
        id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTRBNjU5OUFFRTAzODEwMTQ0RgA=',
        timestamp: '1749419544',
        type: 'reaction',
        reaction: {
          message_id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBI0RTJEOTc2ODVERUY5RDlGNkYA',
          emoji: '👍',
        },
      },
    },
  ),
])

export const MediaMessagePropertiesSchema = t.Object({
  mime_type: t.String({ example: 'image/jpeg', description: 'Media asset MIME type.' }),
  sha256: t.String({
    example: 'SfInY0gGKTsJlUWbwxC1k+FAD0FZHvzwfpvO0zX0GUI=',
    description: 'Media asset SHA-256 hash.',
  }),
  id: t.String({
    example: '1003383421387256',
    description: 'Media asset ID. A GET request on this ID can provide the asset URL.',
  }),
})

export const AudioMessage1Schema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object({
    type: t.Literal('audio', { example: 'audio' }),
    audio: t.Intersect([
      MediaMessagePropertiesSchema,
      t.Object({
        voice: t.Boolean({
          example: true,
          description:
            'Boolean indicating if audio is a recording made with the WhatsApp client voice recording feature (true) or not (false).',
        }),
      }),
    ]),
  }),
])

export const DocumentMessage1Schema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object({
    type: t.Literal('document', { example: 'document' }),
    document: t.Intersect([
      MediaMessagePropertiesSchema,
      t.Object({
        filename: t.String({ example: 'receipt.pdf', description: 'Media asset filename.' }),
      }),
    ]),
  }),
])

export const ImageMessage1Schema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.Literal('image', { example: 'image' }),
      image: t.Intersect([
        MediaMessagePropertiesSchema,
        t.Object({
          caption: t.Optional(
            t.String({ example: 'Taj Mahal', description: 'Media asset caption text.' }),
          ),
        }),
      ]),
    },
    {
      example: {
        from: '16505551234',
        id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTRBNjU5OUFFRTAzODEwMTQ0RgA=',
        timestamp: '1744344496',
        type: 'image',
        image: {
          caption: 'Taj Mahal',
          mime_type: 'image/jpeg',
          sha256: 'SfInY0gGKTsJlUWbwxC1k+FAD0FZHvzwfpvO0zX0GUI=',
          id: '1003383421387256',
        },
      },
    },
  ),
])

export const StickerMessage1Schema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object({
    type: t.Literal('sticker', { example: 'sticker' }),
    sticker: t.Intersect([
      MediaMessagePropertiesSchema,
      t.Object({
        animated: t.Boolean({
          example: true,
          description: 'Boolean indicating if the sticker is animated (true) or not (false).',
        }),
      }),
    ]),
  }),
])

export const VideoMessage1Schema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object({
    type: t.Literal('video', { example: 'video' }),
    video: t.Intersect([
      MediaMessagePropertiesSchema,
      t.Object({
        caption: t.Optional(
          t.String({ example: 'My vacation video', description: 'Media asset caption text.' }),
        ),
      }),
    ]),
  }),
])

export const LocationMessage1Schema = t.Intersect([
  BaseMessagePropertiesSchema,
  t.Object(
    {
      type: t.Literal('location', { example: 'location' }),
      location: t.Object({
        address: t.String({
          example: '101 Forest Ave, Palo Alto, CA 94301',
          description: 'Location address.',
        }),
        latitude: t.Number({
          format: 'float',
          example: 37.44221496582,
          description: 'Location latitude.',
        }),
        longitude: t.Number({
          format: 'float',
          example: -122.16165924072,
          description: 'Location longitude.',
        }),
        name: t.String({ example: 'Philz Coffee', description: 'Location name.' }),
        url: t.Optional(
          t.String({
            example: 'https://philzcoffee.com/',
            description: 'Location URL. Usually only included for business locations.',
          }),
        ),
      }),
    },
    {
      example: {
        from: '16505551234',
        id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTU2MjZEMDBGRkE3MENEMDE0RQA=',
        timestamp: '1744344496',
        type: 'location',
        location: {
          address: '101 Forest Ave, Palo Alto, CA 94301',
          latitude: 37.44221496582,
          longitude: -122.16165924072,
          name: 'Philz Coffee',
          url: 'https://philzcoffee.com/',
        },
      },
    },
  ),
])

export const ContactObject1Schema = t.Object({
  addresses: t.Optional(
    t.Array(
      t.Object({
        city: t.Optional(
          t.String({ example: 'Menlo Park', description: 'City mentioned in the contact address' }),
        ),
        country: t.Optional(
          t.String({
            example: 'United States',
            description: 'Country mentioned in the contact address',
          }),
        ),
        country_code: t.Optional(
          t.String({ example: 'US', description: 'ISO country code for the contact address' }),
        ),
        state: t.Optional(
          t.String({ example: 'CA', description: 'State mentioned in the contact address' }),
        ),
        street: t.Optional(
          t.String({
            example: '1 Hacker Way',
            description: 'Street mentioned in the contact address',
          }),
        ),
        type: t.Optional(
          t.String({ example: 'Home', description: 'Type of address, such as home or work' }),
        ),
        zip: t.Optional(
          t.String({ example: '94025', description: 'Zip code in the contact address' }),
        ),
      }),
    ),
  ),
  birthday: t.Optional(
    t.Date({ example: '1999-01-23', description: 'Contact birthday (YYYY-MM-DD).' }),
  ),
  emails: t.Optional(
    t.Array(
      t.Object({
        email: t.Optional(
          t.String({
            format: 'email',
            example: 'foo@gmail.com',
            description: 'Email address of the contact',
          }),
        ),
        type: t.Optional(
          t.String({ example: 'Personal', description: 'Type of email, such as personal or work' }),
        ),
      }),
    ),
  ),
  name: t.Optional(
    t.Object({
      formatted_name: t.String({
        example: 'Barbara J. Johnson',
        description: "Contact's formatted name",
      }),
      first_name: t.Optional(t.String({ example: 'Barbara', description: 'Contact’s first name' })),
      last_name: t.Optional(t.String({ example: 'Johnson', description: 'Contact’s last name' })),
      middle_name: t.Optional(t.String({ example: 'Joana', description: 'Contact’s middle name' })),
      suffix: t.Optional(t.String({ example: 'Esq.', description: 'Contact’s name suffix' })),
      prefix: t.Optional(t.String({ example: 'Dr.', description: 'Contact’s name prefix' })),
    }),
  ),
  org: t.Optional(
    t.Object({
      company: t.Optional(
        t.String({
          example: 'Meta Inc',
          description: 'Name of the company where the contact works',
        }),
      ),
      department: t.Optional(
        t.String({
          example: 'Engineering',
          description: 'Name of the department where the contact works',
        }),
      ),
      title: t.Optional(
        t.String({ example: 'Software Engineer', description: "Contact's job title" }),
      ),
    }),
  ),
  phones: t.Optional(
    t.Array(
      t.Object({
        phone: t.Optional(
          t.String({ example: '+14125550829', description: 'Contact’s Phone number' }),
        ),
        wa_id: t.Optional(
          t.String({
            example: '14125550829',
            description:
              "Contact's WhatsApp Number. Note that a WhatsApp user's ID and phone number may not always match.",
          }),
        ),
        type: t.Optional(
          t.String({
            example: 'CELL',
            description:
              'Type of phone number. For example, cell, mobile, main, iPhone, home, work, etc.',
          }),
        ),
      }),
    ),
  ),
  urls: t.Optional(
    t.Array(
      t.Object({
        url: t.Optional(
          t.String({
            format: 'uri',
            example: 'meta.com',
            description: 'Website URL associated with the contact or their company',
          }),
        ),
        type: t.Optional(
          t.String({
            example: 'Company',
            description:
              'Type of website. For example, company, work, personal, Facebook Page, Instagram, etc.',
          }),
        ),
      }),
    ),
  ),
})

export const ErrorObject2Schema = t.Object({
  code: t.Integer({ maximum: 9007199254740991, example: 131051, description: 'Error code.' }),
  title: t.String({ example: 'Message type unknown', description: 'Error code title.' }),
  message: t.String({ example: 'Message type unknown', description: 'Error code message.' }),
  error_data: t.Object({
    details: t.String({
      example: 'Message type is currently not supported.',
      description: 'Error code details.',
    }),
  }),
  href: t.Optional(
    t.String({
      format: 'uri',
      example:
        'https://developers.facebook.com/docs/business-messaging/whatsapp/support/error-codes/',
      description: 'Link to error code documentation.',
    }),
  ),
})

export const InteractiveListReplyContentSchema = t.Object({
  list_reply: t.Object({
    id: t.String({ example: 'priority_express', description: 'Row ID.' }),
    title: t.String({ example: 'Priority Mail Express', description: 'Row title.' }),
    description: t.String({ example: 'Next Day to 2 Days', description: 'Row description.' }),
  }),
})

export const InteractiveButtonReplyContentSchema = t.Object({
  button_reply: t.Object({
    id: t.String({ example: 'cancel-button', description: 'Button ID.' }),
    title: t.String({ example: 'Cancel', description: 'Button label text.' }),
  }),
})
