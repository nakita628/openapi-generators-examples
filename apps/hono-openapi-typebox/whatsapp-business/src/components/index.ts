import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const BusinessVerificationStatusSchema = Type.Union(
  [
    Type.Literal('VERIFIED'),
    Type.Literal('UNVERIFIED'),
    Type.Literal('PENDING'),
    Type.Literal('REJECTED'),
  ],
  {
    ref: 'BusinessVerificationStatus',
    description: 'Verification status of the connected client business',
    examples: ['VERIFIED'],
  },
)

export type BusinessVerificationStatus = Static<typeof BusinessVerificationStatusSchema>

export const BusinessStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('INACTIVE'),
    Type.Literal('SUSPENDED'),
    Type.Literal('PENDING_APPROVAL'),
  ],
  {
    ref: 'BusinessStatus',
    description: 'Current status of the connected client business',
    examples: ['ACTIVE'],
  },
)

export type BusinessStatus = Static<typeof BusinessStatusSchema>

export const ConnectedClientBusinessSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the connected client business',
      examples: ['1234567890123456'],
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'Name of the connected client business',
      examples: ['Example Client Business'],
    }),
    verification_status: Type.Optional(BusinessVerificationStatusSchema),
    business_status: Type.Optional(BusinessStatusSchema),
    created_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the business connection was created',
        examples: ['2023-01-15T10:30:00Z'],
      }),
    ),
    updated_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the business connection was last updated',
        examples: ['2023-06-20T14:45:00Z'],
      }),
    ),
  },
  {
    ref: 'ConnectedClientBusiness',
    description: 'Connected client business information and configuration',
  },
)

export type ConnectedClientBusiness = Static<typeof ConnectedClientBusinessSchema>

export const CursorPagingSchema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object({
        before: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the start of the page of data',
            examples: ['QVFIUjNpUWpVWmRBd0dn'],
          }),
        ),
        after: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the end of the page of data',
            examples: ['QVFIUjNpUWpVWmRBd0Rn'],
          }),
        ),
      }),
    ),
    previous: Type.Optional(
      Type.String({
        description: 'URL for the previous page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/connected_client_businesses?before=QVFIUjNpUWpVWmRBd0Dn',
        ],
      }),
    ),
    next: Type.Optional(
      Type.String({
        description: 'URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/connected_client_businesses?after=QVFIUjNpUWpVWmRBd0Rn',
        ],
      }),
    ),
  },
  { ref: 'CursorPaging', description: 'Cursor-based pagination information' },
)

export type CursorPaging = Static<typeof CursorPagingSchema>

export const ConnectedClientBusinessesResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(ConnectedClientBusinessSchema, {
        description: 'Array of connected client businesses',
      }),
    ),
    paging: Type.Optional(CursorPagingSchema),
  },
  {
    ref: 'ConnectedClientBusinessesResponse',
    description: 'Response containing list of connected client businesses',
  },
)

export type ConnectedClientBusinessesResponse = Static<
  typeof ConnectedClientBusinessesResponseSchema
>

export const GraphAPIErrorSchema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'Human-readable error message',
        examples: ['Invalid parameter'],
      }),
      type: Type.String({ description: 'Error category type', examples: ['OAuthException'] }),
      code: Type.Integer({ description: 'Numeric error code', examples: [100] }),
      error_subcode: Type.Optional(
        Type.Integer({ description: 'More specific error subcode when available', examples: [33] }),
      ),
      fbtrace_id: Type.Optional(
        Type.String({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        }),
      ),
      is_transient: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        }),
      ),
      error_user_title: Type.Optional(
        Type.String({
          description: 'User-friendly error title for display purposes',
          examples: ['Permission Denied'],
        }),
      ),
      error_user_msg: Type.Optional(
        Type.String({
          description: 'User-friendly error message for display purposes',
          examples: ["Your app doesn't have permission to access this resource"],
        }),
      ),
    }),
  },
  { ref: 'GraphAPIError', description: 'Standard Graph API error response' },
)

export type GraphAPIError = Static<typeof GraphAPIErrorSchema>

export const WhatsAppBusinessAccountConfigurablePermissionTaskSchema = Type.Literal('MESSAGING', {
  ref: 'WhatsAppBusinessAccountConfigurablePermissionTask',
  description:
    'Configurable permission tasks for WhatsApp Business Account access in Multi-Partner Solutions.\nCurrently only MESSAGING permission is configurable through this API.\n',
  examples: ['MESSAGING'],
})

export type WhatsAppBusinessAccountConfigurablePermissionTask = Static<
  typeof WhatsAppBusinessAccountConfigurablePermissionTaskSchema
>

export const WhatsAppBusinessSolutionCreateRequestSchema = Type.Object(
  {
    owner_permissions: Type.Array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema, {
      maxItems: 1,
      description:
        'Configurable permissions granted to the solution owner app. Currently supports\nonly MESSAGING permission. Use empty array if owner should not have configurable permissions.\n',
      examples: [['MESSAGING']],
    }),
    partner_app_id: Type.String({
      pattern: '^[0-9]+$',
      description:
        'Facebook Application ID of the partner app that will participate in this solution.\nMust be a valid application ID accessible to the requesting entity.\n',
      examples: ['9876543210987654'],
    }),
    partner_permissions: Type.Array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema, {
      maxItems: 1,
      description:
        'Configurable permissions granted to the partner app. Currently supports\nonly MESSAGING permission. Use empty array if partner should not have configurable permissions.\n',
      examples: [[]],
    }),
    solution_name: Type.String({
      minLength: 2,
      maxLength: 75,
      description:
        'Human-readable name for the Multi-Partner Solution. Used for identification\nand management purposes in partner dashboards and solution management interfaces.\n',
      examples: ['E-commerce Integration Solution'],
    }),
  },
  {
    ref: 'WhatsAppBusinessSolutionCreateRequest',
    description: 'Request payload for creating a Multi-Partner Solution',
  },
)

export type WhatsAppBusinessSolutionCreateRequest = Static<
  typeof WhatsAppBusinessSolutionCreateRequestSchema
>

export const WhatsAppBusinessSolutionCreateResponseSchema = Type.Object(
  {
    solution_id: Type.String({
      pattern: '^[0-9]+$',
      description:
        'Unique identifier for the newly created Multi-Partner Solution.\nUse this ID for subsequent solution management operations.\n',
      examples: ['1234567890123456'],
    }),
  },
  {
    ref: 'WhatsAppBusinessSolutionCreateResponse',
    description: 'Successful response containing the created solution identifier',
  },
)

export type WhatsAppBusinessSolutionCreateResponse = Static<
  typeof WhatsAppBusinessSolutionCreateResponseSchema
>

export const GraphAPIError1Schema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'Human-readable error message describing the issue',
        examples: ['Invalid parameter value for owner_permissions'],
      }),
      type: Type.String({
        description: 'Error type classification for programmatic handling',
        examples: ['OAuthException'],
      }),
      code: Type.Integer({
        description: 'Numeric error code for specific error identification',
        examples: [100],
      }),
      error_subcode: Type.Optional(
        Type.Integer({
          description: 'More specific error subcode when applicable',
          examples: [33],
        }),
      ),
      fbtrace_id: Type.Optional(
        Type.String({
          description: 'Facebook trace ID for debugging and support purposes',
          examples: ['A1B2C3D4E5F6G7H8'],
        }),
      ),
      is_transient: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        }),
      ),
      error_user_title: Type.Optional(
        Type.String({
          description: 'User-friendly error title for display purposes',
          examples: ['Permission Denied'],
        }),
      ),
      error_user_msg: Type.Optional(
        Type.String({
          description: 'User-friendly error message for display purposes',
          examples: ["Your app doesn't have permission to access this resource"],
        }),
      ),
    }),
  },
  { ref: 'GraphAPIError_1', description: 'Standard Graph API error response structure' },
)

export type GraphAPIError1 = Static<typeof GraphAPIError1Schema>

export const WhatsAppBusinessSolutionStatusSchema = Type.Union(
  [
    Type.Literal('DRAFT'),
    Type.Literal('INITIATED'),
    Type.Literal('ACTIVE'),
    Type.Literal('REJECTED'),
    Type.Literal('DEACTIVATED'),
  ],
  {
    ref: 'WhatsAppBusinessSolutionStatus',
    description: 'Current effective status of the Multi-Partner Solution',
    examples: ['ACTIVE'],
  },
)

export type WhatsAppBusinessSolutionStatus = Static<typeof WhatsAppBusinessSolutionStatusSchema>

export const WhatsAppBusinessSolutionPendingStatusSchema = Type.Union(
  [Type.Literal('PENDING_ACTIVATION'), Type.Literal('PENDING_DEACTIVATION'), Type.Literal('NONE')],
  {
    ref: 'WhatsAppBusinessSolutionPendingStatus',
    description: 'Status of any pending solution status transition requests',
    examples: ['NONE'],
  },
)

export type WhatsAppBusinessSolutionPendingStatus = Static<
  typeof WhatsAppBusinessSolutionPendingStatusSchema
>

export const ApplicationNodeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the Meta application',
        examples: ['9876543210987654'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the Meta application',
        examples: ['Solution Partner App'],
      }),
    ),
  },
  { ref: 'ApplicationNode', description: 'Meta application that owns the Multi-Partner Solution' },
)

export type ApplicationNode = Static<typeof ApplicationNodeSchema>

export const WhatsAppBusinessAccountPermissionTaskSchema = Type.Union(
  [
    Type.Literal('MANAGE'),
    Type.Literal('DEVELOP'),
    Type.Literal('MANAGE_TEMPLATES'),
    Type.Literal('MANAGE_PHONE'),
    Type.Literal('VIEW_COST'),
    Type.Literal('MANAGE_EXTENSIONS'),
    Type.Literal('VIEW_PHONE_ASSETS'),
    Type.Literal('MANAGE_PHONE_ASSETS'),
    Type.Literal('VIEW_TEMPLATES'),
    Type.Literal('VIEW_INSIGHTS'),
    Type.Literal('RECEIVE_INCOMING_MESSAGES'),
    Type.Literal('MANAGE_BILLING'),
    Type.Literal('MANAGE_USERS'),
    Type.Literal('MESSAGING'),
    Type.Literal('FULL_CONTROL'),
  ],
  {
    ref: 'WhatsAppBusinessAccountPermissionTask',
    description: 'Granular permission tasks for WhatsApp Business Account access',
    examples: ['MANAGE'],
  },
)

export type WhatsAppBusinessAccountPermissionTask = Static<
  typeof WhatsAppBusinessAccountPermissionTaskSchema
>

export const WhatsAppBusinessSolutionSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the Multi-Partner Solution',
      examples: ['1234567890123456'],
    }),
    name: Type.String({
      minLength: 2,
      maxLength: 75,
      description: 'Human-readable name of the Multi-Partner Solution',
      examples: ['E-commerce Integration Solution'],
    }),
    status: WhatsAppBusinessSolutionStatusSchema,
    status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
    owner_app: Type.Optional(ApplicationNodeSchema),
    owner_permissions: Type.Optional(
      Type.Array(WhatsAppBusinessAccountPermissionTaskSchema, {
        description: 'List of WhatsApp Business Account permissions granted to the solution owner',
        examples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessSolution',
    description: 'Multi-Partner Solution details and configuration',
  },
)

export type WhatsAppBusinessSolution = Static<typeof WhatsAppBusinessSolutionSchema>

export const WhatsAppBusinessSolutionApplicationRoleSchema = Type.Union(
  [Type.Literal('OWNER'), Type.Literal('PARTNER')],
  {
    ref: 'WhatsAppBusinessSolutionApplicationRole',
    description: 'Role of the application in relation to the Multi-Partner Solution',
    examples: ['OWNER'],
  },
)

export type WhatsAppBusinessSolutionApplicationRole = Static<
  typeof WhatsAppBusinessSolutionApplicationRoleSchema
>

export const WhatsAppBusinessSolutionsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(WhatsAppBusinessSolutionSchema, {
        description: 'Array of Multi-Partner Solutions',
      }),
    ),
    paging: Type.Optional(CursorPagingSchema),
  },
  {
    ref: 'WhatsAppBusinessSolutionsResponse',
    description: 'Response containing list of Multi-Partner Solutions with pagination',
  },
)

export type WhatsAppBusinessSolutionsResponse = Static<
  typeof WhatsAppBusinessSolutionsResponseSchema
>

export const CursorPaging1Schema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object({
        before: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the start of the page of data that has been returned',
            examples: ['MAZDZD'],
          }),
        ),
        after: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the end of the page of data that has been returned',
            examples: ['MTAxNTExOTQ1MjAwNzI5NDE'],
          }),
        ),
      }),
    ),
    previous: Type.Optional(
      Type.String({
        description: 'Graph API endpoint URL for the previous page of data',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/whatsapp_business_solutions?before=MAZDZD',
        ],
      }),
    ),
    next: Type.Optional(
      Type.String({
        description: 'Graph API endpoint URL for the next page of data',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/whatsapp_business_solutions?after=MTAxNTExOTQ1MjAwNzI5NDE',
        ],
      }),
    ),
  },
  { ref: 'CursorPaging_1', description: 'Cursor-based pagination information' },
)

export type CursorPaging1 = Static<typeof CursorPaging1Schema>

export const AddPhoneNumbersRequestSchema = Type.Object(
  {
    phone_number: Type.String({
      description:
        'Phone number to add to the business account. Accepts E.164 format or formatted numbers\nwith spaces, hyphens, and parentheses (e.g., +1234567890, +1 (631) 555-1000, +1-631-555-1000).\nThe phone number will be normalized and validated by the endpoint.\n',
      examples: ['+1234567890'],
    }),
  },
  {
    ref: 'AddPhoneNumbersRequest',
    description: 'Request payload for adding a phone number to a business account',
  },
)

export type AddPhoneNumbersRequest = Static<typeof AddPhoneNumbersRequestSchema>

export const AddPhoneNumbersResponseSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the preverified phone number entity that was created',
      examples: ['1234567890123456'],
    }),
  },
  {
    ref: 'AddPhoneNumbersResponse',
    description: 'Response containing the ID of the successfully added phone number',
  },
)

export type AddPhoneNumbersResponse = Static<typeof AddPhoneNumbersResponseSchema>

export const PhoneNumberVerificationStatusSchema = Type.Union(
  [
    Type.Literal('VERIFIED'),
    Type.Literal('PENDING'),
    Type.Literal('FAILED'),
    Type.Literal('EXPIRED'),
  ],
  {
    ref: 'PhoneNumberVerificationStatus',
    description: 'Current verification status of the pre-verified phone number',
    examples: ['VERIFIED'],
  },
)

export type PhoneNumberVerificationStatus = Static<typeof PhoneNumberVerificationStatusSchema>

export const PhoneNumberAvailabilityStatusSchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('IN_USE'),
    Type.Literal('RESERVED'),
    Type.Literal('UNAVAILABLE'),
  ],
  {
    ref: 'PhoneNumberAvailabilityStatus',
    description: 'Current availability status of the pre-verified phone number',
    examples: ['AVAILABLE'],
  },
)

export type PhoneNumberAvailabilityStatus = Static<typeof PhoneNumberAvailabilityStatusSchema>

export const WhatsAppBusinessFeatureSchema = Type.Union(
  [
    Type.Literal('MESSAGING'),
    Type.Literal('BUSINESS_PROFILE'),
    Type.Literal('WEBHOOKS'),
    Type.Literal('TEMPLATES'),
    Type.Literal('ANALYTICS'),
    Type.Literal('COMMERCE'),
    Type.Literal('FLOWS'),
  ],
  {
    ref: 'WhatsAppBusinessFeature',
    description: 'WhatsApp Business features supported by the phone number',
    examples: ['MESSAGING'],
  },
)

export type WhatsAppBusinessFeature = Static<typeof WhatsAppBusinessFeatureSchema>

export const PreVerifiedPhoneNumberSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the pre-verified phone number',
      examples: ['1234567890123456'],
    }),
    display_phone_number: Type.String({
      description: 'Formatted display version of the phone number',
      examples: ['+1 (555) 123-4567'],
    }),
    country_prefix: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 999,
        description: 'Country code prefix for the phone number',
        examples: [1],
      }),
    ),
    verification_status: PhoneNumberVerificationStatusSchema,
    availability_status: Type.Optional(PhoneNumberAvailabilityStatusSchema),
    created_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the phone number was pre-verified',
        examples: ['2024-01-15T10:30:00Z'],
      }),
    ),
    last_updated: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the phone number information was last updated',
        examples: ['2024-01-20T14:45:00Z'],
      }),
    ),
    supported_features: Type.Optional(
      Type.Array(WhatsAppBusinessFeatureSchema, {
        description: 'List of WhatsApp Business features supported by this phone number',
        examples: [['MESSAGING', 'BUSINESS_PROFILE', 'WEBHOOKS']],
      }),
    ),
    country_code: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}$',
        description: 'ISO 3166-1 alpha-2 country code for the phone number',
        examples: ['US'],
      }),
    ),
    region: Type.Optional(
      Type.String({
        description: 'Geographic region or area for the phone number',
        examples: ['North America'],
      }),
    ),
  },
  {
    ref: 'PreVerifiedPhoneNumber',
    description: 'Pre-verified phone number details and status information',
  },
)

export type PreVerifiedPhoneNumber = Static<typeof PreVerifiedPhoneNumberSchema>

export const PreVerifiedPhoneNumbersResponseSchema = Type.Object(
  {
    data: Type.Array(PreVerifiedPhoneNumberSchema, {
      description: 'List of pre-verified phone numbers',
    }),
    paging: Type.Optional(CursorPagingSchema),
  },
  {
    ref: 'PreVerifiedPhoneNumbersResponse',
    description: 'Response containing list of pre-verified phone numbers',
  },
)

export type PreVerifiedPhoneNumbersResponse = Static<typeof PreVerifiedPhoneNumbersResponseSchema>

export const CursorPaging2Schema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object({
        before: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the start of the page of data that has been returned',
            examples: ['QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVks4ZD0'],
          }),
        ),
        after: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the end of the page of data that has been returned',
            examples: ['QVFIUjJ5WjBpMGpJWXprYzVYaVhabW9PVks4ZD0'],
          }),
        ),
      }),
    ),
    next: Type.Optional(
      Type.String({
        description: 'Graph API endpoint URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/preverified_numbers?after=QVFIUjJ5WjBpMGpJWXprYzVYaVhabW9PVks4ZD0',
        ],
      }),
    ),
    previous: Type.Optional(
      Type.String({
        description: 'Graph API endpoint URL for the previous page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/preverified_numbers?before=QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVks4ZD0',
        ],
      }),
    ),
  },
  { ref: 'CursorPaging_2', description: 'Cursor-based pagination information' },
)

export type CursorPaging2 = Static<typeof CursorPaging2Schema>

export const AccountReviewStatusSchema = Type.Union(
  [
    Type.Literal('APPROVED'),
    Type.Literal('PENDING'),
    Type.Literal('REJECTED'),
    Type.Literal('RESTRICTED'),
  ],
  {
    ref: 'AccountReviewStatus',
    description: 'Review status of the WhatsApp Business Account',
    examples: ['APPROVED'],
  },
)

export type AccountReviewStatus = Static<typeof AccountReviewStatusSchema>

export const OwnershipTypeSchema = Type.Union(
  [Type.Literal('SELF_OWNED'), Type.Literal('CLIENT_OWNED'), Type.Literal('AGENCY_OWNED')],
  {
    ref: 'OwnershipType',
    description: 'Type of ownership for the WhatsApp Business Account',
    examples: ['CLIENT_OWNED'],
  },
)

export type OwnershipType = Static<typeof OwnershipTypeSchema>

export const SubscribedAppSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Application ID', examples: ['9876543210987654'] }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Application name', examples: ['WhatsApp Integration App'] }),
    ),
  },
  { ref: 'SubscribedApp', description: 'Application subscribed to the WABA' },
)

export type SubscribedApp = Static<typeof SubscribedAppSchema>

export const OnBehalfOfBusinessInfoSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Business ID', examples: ['5678901234567890'] })),
    name: Type.Optional(
      Type.String({ description: 'Business name', examples: ['Partner Business Inc'] }),
    ),
  },
  {
    ref: 'OnBehalfOfBusinessInfo',
    description: 'Information about the business on whose behalf the WABA operates',
  },
)

export type OnBehalfOfBusinessInfo = Static<typeof OnBehalfOfBusinessInfoSchema>

export const BusinessScheduleSchema = Type.Object(
  {
    day_of_week: Type.Optional(
      Type.Union(
        [
          Type.Literal('MONDAY'),
          Type.Literal('TUESDAY'),
          Type.Literal('WEDNESDAY'),
          Type.Literal('THURSDAY'),
          Type.Literal('FRIDAY'),
          Type.Literal('SATURDAY'),
          Type.Literal('SUNDAY'),
        ],
        { examples: ['MONDAY'] },
      ),
    ),
    open_time: Type.Optional(
      Type.String({
        pattern: '^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$',
        description: 'Opening time in HH:MM format',
        examples: ['09:00'],
      }),
    ),
    close_time: Type.Optional(
      Type.String({
        pattern: '^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$',
        description: 'Closing time in HH:MM format',
        examples: ['17:00'],
      }),
    ),
  },
  { ref: 'BusinessSchedule', description: 'Business hours schedule information' },
)

export type BusinessSchedule = Static<typeof BusinessScheduleSchema>

export const DCCConfigSchema = Type.Object(
  {
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether DCC is enabled', examples: [true] }),
    ),
    policy_url: Type.Optional(
      Type.String({
        description: 'URL to the DCC policy',
        examples: ['https://example.com/dcc-policy'],
      }),
    ),
  },
  { ref: 'DCCConfig', description: 'Data and Content Control configuration' },
)

export type DCCConfig = Static<typeof DCCConfigSchema>

export const MessageTemplateSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Template ID', examples: ['template_123456'] })),
    name: Type.Optional(
      Type.String({ description: 'Template name', examples: ['welcome_message'] }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('APPROVED'),
          Type.Literal('PENDING'),
          Type.Literal('REJECTED'),
          Type.Literal('DISABLED'),
        ],
        { examples: ['APPROVED'] },
      ),
    ),
  },
  { ref: 'MessageTemplate', description: 'Message template information' },
)

export type MessageTemplate = Static<typeof MessageTemplateSchema>

export const PhoneNumberSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Phone number ID', examples: ['1234567890123456'] }),
    ),
    display_phone_number: Type.Optional(
      Type.String({
        description: 'Formatted phone number for display',
        examples: ['+1 (555) 123-4567'],
      }),
    ),
    verified_name: Type.Optional(
      Type.String({
        description: 'Verified business name for the phone number',
        examples: ['Example Business'],
      }),
    ),
  },
  { ref: 'PhoneNumber', description: 'Phone number associated with the WABA' },
)

export type PhoneNumber = Static<typeof PhoneNumberSchema>

export const WhatsAppBusinessAccountSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the WhatsApp Business Account',
      examples: ['1234567890123456'],
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 255,
      description: 'Human-readable name of the WhatsApp Business Account',
      examples: ['My WhatsApp Business Account'],
    }),
    account_review_status: Type.Optional(AccountReviewStatusSchema),
    purchase_order_number: Type.Optional(
      Type.String({
        description: 'Purchase order number associated with the account',
        examples: ['PO-2023-001234'],
      }),
    ),
    audiences: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of audience segments associated with the account',
        examples: [['customers', 'prospects']],
      }),
    ),
    ownership_type: Type.Optional(OwnershipTypeSchema),
    subscribed_apps: Type.Optional(
      Type.Array(SubscribedAppSchema, {
        description: 'List of applications subscribed to this WABA',
      }),
    ),
    business_verification_status: Type.Optional(BusinessVerificationStatusSchema),
    country: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{2}$',
        description: 'Country code where the WABA is registered',
        examples: ['US'],
      }),
    ),
    currency: Type.Optional(
      Type.String({
        pattern: '^[A-Z]{3}$',
        description: 'Currency code for the WABA',
        examples: ['USD'],
      }),
    ),
    timezone_id: Type.Optional(
      Type.String({ description: 'Timezone identifier for the WABA', examples: ['1'] }),
    ),
    on_behalf_of_business_info: Type.Optional(OnBehalfOfBusinessInfoSchema),
    schedules: Type.Optional(
      Type.Array(BusinessScheduleSchema, {
        description: 'Business hours and scheduling information',
      }),
    ),
    is_enabled_for_insights: Type.Optional(
      Type.Boolean({ description: 'Whether insights are enabled for this WABA', examples: [true] }),
    ),
    dcc_config: Type.Optional(DCCConfigSchema),
    message_templates: Type.Optional(
      Type.Array(MessageTemplateSchema, {
        description: 'Message templates associated with the WABA',
      }),
    ),
    phone_numbers: Type.Optional(
      Type.Array(PhoneNumberSchema, { description: 'Phone numbers associated with the WABA' }),
    ),
  },
  {
    ref: 'WhatsAppBusinessAccount',
    description: 'WhatsApp Business Account details and configuration',
  },
)

export type WhatsAppBusinessAccount = Static<typeof WhatsAppBusinessAccountSchema>

export const BusinessVerificationStatus1Schema = Type.Union(
  [
    Type.Literal('VERIFIED'),
    Type.Literal('UNVERIFIED'),
    Type.Literal('PENDING'),
    Type.Literal('REJECTED'),
  ],
  {
    ref: 'BusinessVerificationStatus_1',
    description: 'Verification status of the business associated with the WABA',
    examples: ['VERIFIED'],
  },
)

export type BusinessVerificationStatus1 = Static<typeof BusinessVerificationStatus1Schema>

export const ClientWhatsAppBusinessAccountsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(WhatsAppBusinessAccountSchema, {
        description: 'Array of client WhatsApp Business Accounts',
      }),
    ),
    paging: Type.Optional(CursorPagingSchema),
  },
  {
    ref: 'ClientWhatsAppBusinessAccountsResponse',
    description: 'Response containing list of client WhatsApp Business Accounts',
  },
)

export type ClientWhatsAppBusinessAccountsResponse = Static<
  typeof ClientWhatsAppBusinessAccountsResponseSchema
>

export const CursorPaging3Schema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object({
        before: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the start of the page of data',
            examples: ['QVFIUjNpUWpVWmRBd0Dn'],
          }),
        ),
        after: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the end of the page of data',
            examples: ['QVFIUjNpUWpVWmRBd0Rn'],
          }),
        ),
      }),
    ),
    previous: Type.Optional(
      Type.String({
        description: 'URL for the previous page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/client_whatsapp_business_accounts?before=QVFIUjNpUWpVWmRBd0Dn',
        ],
      }),
    ),
    next: Type.Optional(
      Type.String({
        description: 'URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/client_whatsapp_business_accounts?after=QVFIUjNpUWpVWmRBd0Rn',
        ],
      }),
    ),
  },
  { ref: 'CursorPaging_3', description: 'Cursor-based pagination information' },
)

export type CursorPaging3 = Static<typeof CursorPaging3Schema>

export const MMLiteOnboardingRequestSchema = Type.Object(
  {
    request_id: Type.String({
      description: 'Unique identifier for the MM Lite onboarding request',
      examples: ['1234567890123456'],
    }),
  },
  { ref: 'MMLiteOnboardingRequest', description: 'MM Lite onboarding request details' },
)

export type MMLiteOnboardingRequest = Static<typeof MMLiteOnboardingRequestSchema>

export const WhatsAppBusinessAccount1Schema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the WhatsApp Business Account',
      examples: ['104996122399160'],
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'Human-readable name of the WhatsApp Business Account',
      examples: ['Lucky Shrub'],
    }),
    message_template_namespace: Type.String({
      description: 'Namespace identifier for message templates associated with this account',
      examples: ['58e6d318_b627_4112_b9c7_2961197553ea'],
    }),
    timezone_id: Type.String({
      description: 'Timezone identifier for the WhatsApp Business Account',
      examples: ['1'],
    }),
  },
  {
    ref: 'WhatsAppBusinessAccount_1',
    description: 'WhatsApp Business Account owned by the business',
  },
)

export type WhatsAppBusinessAccount1 = Static<typeof WhatsAppBusinessAccount1Schema>

export const WhatsAppBusinessTypeSchema = Type.Union(
  [Type.Literal('ENTERPRISE'), Type.Literal('SMB')],
  {
    ref: 'WhatsAppBusinessType',
    description: 'Type of WhatsApp Business Account',
    examples: ['ENTERPRISE'],
  },
)

export type WhatsAppBusinessType = Static<typeof WhatsAppBusinessTypeSchema>

export const WhatsAppBusinessAccountOnboardingFilterSchema = Type.Union(
  [Type.Literal('ONBOARDED'), Type.Literal('NOT_ONBOARDED'), Type.Literal('ALL')],
  {
    ref: 'WhatsAppBusinessAccountOnboardingFilter',
    description: 'Filter for accounts based on onboarding status',
    examples: ['ONBOARDED'],
  },
)

export type WhatsAppBusinessAccountOnboardingFilter = Static<
  typeof WhatsAppBusinessAccountOnboardingFilterSchema
>

export const WhatsAppBusinessAccountsConnectionSchema = Type.Object(
  {
    data: Type.Array(WhatsAppBusinessAccountSchema, {
      description: 'Array of owned WhatsApp Business Account records',
    }),
    paging: Type.Optional(CursorPagingSchema),
  },
  {
    ref: 'WhatsAppBusinessAccountsConnection',
    description: 'Paginated collection of owned WhatsApp Business Accounts',
  },
)

export type WhatsAppBusinessAccountsConnection = Static<
  typeof WhatsAppBusinessAccountsConnectionSchema
>

export const CursorPaging4Schema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object({
        before: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the start of the page of data that has been returned',
            examples: [
              'QVFIUnpPVXRnY3BPN19rTVItOG51T291YURjV3BaeXRXU29adDVreS04ekhSNl9YWTlfdmN3SHlyTEk1a2FRdnlWanBqM1FuQm1uZAHhfYl9UMTNCYjM3MWV3',
            ],
          }),
        ),
        after: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the end of the page of data that has been returned',
            examples: [
              'QVFIUjBrRUs5QVJuUDhDSmZARMlc2dXRYNXBmMjMtRUt3SmFlbk9PRk43azdiN1VQaW1HcnRkejFzZATNoNDdTdGVWMDhjamVvY25HWnI4WjIzX0hYSk40NHhB',
            ],
          }),
        ),
      }),
    ),
    next: Type.Optional(
      Type.String({
        description: 'URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/owned_whatsapp_business_accounts?after=QVFIUjBrRUs5QVJuUDhDSmZARMlc2dXRYNXBmMjMtRUt3SmFlbk9PRk43azdiN1VQaW1HcnRkejFzZATNoNDdTdGVWMDhjamVvY25HWnI4WjIzX0hYSk40NHhB',
        ],
      }),
    ),
    previous: Type.Optional(
      Type.String({
        description: 'URL for the previous page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/owned_whatsapp_business_accounts?before=QVFIUnpPVXRnY3BPN19rTVItOG51T291YURjV3BaeXRXU29adDVreS04ekhSNl9YWTlfdmN3SHlyTEk1a2FRdnlWanBqM1FuQm1uZAHhfYl9UMTNCYjM3MWV3',
        ],
      }),
    ),
  },
  { ref: 'CursorPaging_4', description: 'Cursor-based pagination information' },
)

export type CursorPaging4 = Static<typeof CursorPaging4Schema>

export const PreVerifiedPhoneNumberShareRequestSchema = Type.Object(
  {
    preverified_id: Type.String({
      pattern: '^[0-9]+$',
      description:
        'Unique identifier of the pre-verified phone number to be shared.\nMust be a valid phone number ID that the requesting business owns or has sharing rights to.\n',
      examples: ['1234567890123456'],
    }),
    partner_business_id: Type.String({
      pattern: '^[0-9]+$',
      description:
        'Business ID of the partner business that will receive access to the pre-verified phone number.\nMust be a valid business entity accessible to the requesting app.\n',
      examples: ['9876543210987654'],
    }),
  },
  {
    ref: 'PreVerifiedPhoneNumberShareRequest',
    description: 'Request payload for sharing a pre-verified phone number with another business',
  },
)

export type PreVerifiedPhoneNumberShareRequest = Static<
  typeof PreVerifiedPhoneNumberShareRequestSchema
>

export const PreVerifiedPhoneNumberPermissionSchema = Type.Union(
  [
    Type.Literal('MESSAGING'),
    Type.Literal('VIEW_DETAILS'),
    Type.Literal('MANAGE_SETTINGS'),
    Type.Literal('VIEW_ANALYTICS'),
    Type.Literal('MANAGE_WEBHOOKS'),
  ],
  {
    ref: 'PreVerifiedPhoneNumberPermission',
    description: 'Specific permissions that can be granted for shared pre-verified phone numbers',
    examples: ['MESSAGING'],
  },
)

export type PreVerifiedPhoneNumberPermission = Static<typeof PreVerifiedPhoneNumberPermissionSchema>

export const PreVerifiedPhoneNumberShareResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the sharing operation was successful',
      examples: [true],
    }),
  },
  {
    ref: 'PreVerifiedPhoneNumberShareResponse',
    description: 'Response containing details of the successful phone number sharing operation',
  },
)

export type PreVerifiedPhoneNumberShareResponse = Static<
  typeof PreVerifiedPhoneNumberShareResponseSchema
>

export const SharingStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('PENDING'),
    Type.Literal('EXPIRED'),
    Type.Literal('REVOKED'),
  ],
  {
    ref: 'SharingStatus',
    description: 'Current status of the phone number sharing relationship',
    examples: ['ACTIVE'],
  },
)

export type SharingStatus = Static<typeof SharingStatusSchema>

export const SharedPreVerifiedPhoneNumberSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the pre-verified phone number',
        examples: ['1234567890123456'],
      }),
    ),
    display_phone_number: Type.Optional(
      Type.String({
        description: 'Formatted display version of the phone number',
        examples: ['+1 (555) 123-4567'],
      }),
    ),
    country_prefix: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 999,
        description: 'Country code prefix for the phone number',
        examples: [1],
      }),
    ),
    verification_status: Type.Optional(
      Type.Union([Type.Literal('VERIFIED'), Type.Literal('PENDING'), Type.Literal('FAILED')], {
        description: 'Current verification status of the phone number',
        examples: ['VERIFIED'],
      }),
    ),
  },
  {
    ref: 'SharedPreVerifiedPhoneNumber',
    description: 'Details of the shared pre-verified phone number',
  },
)

export type SharedPreVerifiedPhoneNumber = Static<typeof SharedPreVerifiedPhoneNumberSchema>

export const BusinessSummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the business',
        examples: ['9876543210987654'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the business', examples: ['Partner Business Corp'] }),
    ),
    verification_status: Type.Optional(
      Type.Union([Type.Literal('VERIFIED'), Type.Literal('UNVERIFIED'), Type.Literal('PENDING')], {
        description: 'Business verification status',
        examples: ['VERIFIED'],
      }),
    ),
  },
  { ref: 'BusinessSummary', description: 'Summary information about a business entity' },
)

export type BusinessSummary = Static<typeof BusinessSummarySchema>

export const BlockedUserSchema = Type.Object(
  {
    messaging_product: Type.Optional(Type.String({ examples: ['whatsapp'] })),
    wa_id: Type.Optional(Type.String({ examples: ['16505551234'] })),
  },
  { ref: 'BlockedUser' },
)

export type BlockedUser = Static<typeof BlockedUserSchema>

export const PaginationCursorsSchema = Type.Object(
  {
    after: Type.Optional(
      Type.String({
        examples: ['eyJvZAmZAzZAXQiOjAsInZAlcnNpb25JZACI6IjE3Mzc2Nzk2ODgzODM1ODQifQZDZD'],
      }),
    ),
    before: Type.Optional(
      Type.String({
        examples: ['eyJvZAmZAzZAXQiOjAsInZAlcnNpb25JZACI6IjE3Mzc2Nzk2ODgzODM1ODQifQZDZD'],
      }),
    ),
  },
  { ref: 'PaginationCursors' },
)

export type PaginationCursors = Static<typeof PaginationCursorsSchema>

export const PagingSchema = Type.Object(
  { cursors: Type.Optional(PaginationCursorsSchema) },
  { ref: 'Paging' },
)

export type Paging = Static<typeof PagingSchema>

export const GetBlockedUsersDataSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(BlockedUserSchema, {
        examples: [[{ messaging_product: 'whatsapp', wa_id: '16505551234' }]],
      }),
    ),
    paging: Type.Optional(PagingSchema),
  },
  { ref: 'GetBlockedUsersData' },
)

export type GetBlockedUsersData = Static<typeof GetBlockedUsersDataSchema>

export const BlockedUserOperationSchema = Type.Object(
  {
    input: Type.Optional(Type.String({ examples: ['+16505551234'] })),
    wa_id: Type.Optional(Type.String({ examples: ['16505551234'] })),
  },
  { ref: 'BlockedUserOperation' },
)

export type BlockedUserOperation = Static<typeof BlockedUserOperationSchema>

export const BlockUsersResultSchema = Type.Object(
  {
    added_users: Type.Optional(
      Type.Array(BlockedUserOperationSchema, {
        examples: [[{ input: '+16505551234', wa_id: '16505551234' }]],
      }),
    ),
  },
  { ref: 'BlockUsersResult' },
)

export type BlockUsersResult = Static<typeof BlockUsersResultSchema>

export const UnblockUsersResultSchema = Type.Object(
  {
    removed_users: Type.Optional(
      Type.Array(BlockedUserOperationSchema, {
        examples: [[{ input: '+16505551234', wa_id: '16505551234' }]],
      }),
    ),
  },
  { ref: 'UnblockUsersResult' },
)

export type UnblockUsersResult = Static<typeof UnblockUsersResultSchema>

export const BlockUsersDataSchema = Type.Object(
  {
    block_users: Type.Optional(BlockUsersResultSchema),
    messaging_product: Type.Optional(Type.String({ examples: ['whatsapp'] })),
  },
  { ref: 'BlockUsersData' },
)

export type BlockUsersData = Static<typeof BlockUsersDataSchema>

export const UnblockUsersDataSchema = Type.Object(
  {
    block_users: Type.Optional(UnblockUsersResultSchema),
    messaging_product: Type.Optional(Type.String({ examples: ['whatsapp'] })),
  },
  { ref: 'UnblockUsersData' },
)

export type UnblockUsersData = Static<typeof UnblockUsersDataSchema>

export const CallPermissionCheckResponsePayloadSchema = Type.Object(
  {
    messaging_product: Type.String({ description: 'Messaging product', examples: ['whatsapp'] }),
    permission: Type.Object(
      {
        status: Type.Union(
          [
            Type.Literal('granted'),
            Type.Literal('pending'),
            Type.Literal('denied'),
            Type.Literal('expired'),
          ],
          { description: 'Current permission status for calling this user', examples: ['granted'] },
        ),
        expiration_time: Type.Optional(
          Type.Integer({
            description: 'Unix timestamp when the permission expires (if applicable)',
            examples: [1735689600],
          }),
        ),
      },
      { description: 'Call permission details' },
    ),
    actions: Type.Optional(
      Type.Array(
        Type.Object({
          action_name: Type.Union(
            [Type.Literal('start_call'), Type.Literal('send_call_permission_request')],
            { description: 'Name of the action', examples: ['start_call'] },
          ),
          can_perform_action: Type.Boolean({
            description: 'Whether the business can perform this action',
            examples: [true],
          }),
          limits: Type.Optional(
            Type.Array(
              Type.Object({
                time_period: Type.String({
                  description: 'Time period for the limit',
                  examples: ['24h'],
                }),
                current_usage: Type.Integer({ description: 'Current usage count', examples: [5] }),
                max_allowed: Type.Integer({
                  description: 'Maximum allowed usage',
                  examples: [100],
                }),
                limit_expiration_time: Type.Optional(
                  Type.Integer({
                    description: 'Unix timestamp when the limit resets',
                    examples: [1735689600],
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
  },
  { ref: 'CallPermissionCheckResponsePayload' },
)

export type CallPermissionCheckResponsePayload = Static<
  typeof CallPermissionCheckResponsePayloadSchema
>

export const CallRequestPayloadSchema = Type.Object(
  {
    messaging_product: Type.String({ description: 'Messaging product', examples: ['whatsapp'] }),
    to: Type.String({ description: 'The number being called (callee)', examples: ['14085551234'] }),
    action: Type.Union(
      [
        Type.Literal('connect'),
        Type.Literal('pre_accept'),
        Type.Literal('accept'),
        Type.Literal('reject'),
        Type.Literal('terminate'),
      ],
      { description: 'The action being taken on the given call ID', examples: ['connect'] },
    ),
    session: Type.Optional(
      Type.Object(
        {
          sdp_type: Type.Union([Type.Literal('offer'), Type.Literal('answer')], {
            description: 'SDP type - "offer" for connect action, "answer" for accept action',
            examples: ['offer'],
          }),
          sdp: Type.String({
            description:
              'The SDP info of the device on the other end of the call. The SDP must be compliant with RFC 8866',
            examples: [
              'v=0\no=- 3626166318745852955 2 IN IP4 127.0.0.1\ns=-\nt=0 0\na=group:BUNDLE 0\na=extmap-allow-mixed\na=msid-semantic: WMS d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e\nm=audio 9 UDP/TLS/RTP/SAVPF 111 63 9 0 8 110 126\nc=IN IP4 0.0.0.0\na=rtcp:9 IN IP4 0.0.0.0\na=ice-ufrag:4g1c\na=ice-pwd:qY/Bb+jQzg5ICn6X4fhJQetk\na=ice-options:trickle\na=fingerprint:sha-256 35:47:24:24:9F:93:C4:3E:DB:37:7F:BB:ED:F8:20:B5:AD:AC:DC:35:C2:7D:67:EE:6C:35:54:DF:A6:00:5C:4A\na=setup:actpass\na=mid:0\na=extmap:1 urn:ietf:params:rtp-hdrext:ssrc-audio-level\na=extmap:2 http://www.webrtc.org/experiments/rtp-hdrext/abs-send-time\na=extmap:3 http://www.ietf.org/id/draft-holmer-rmcat-transport-wide-cc-extensions-01\na=extmap:4 urn:ietf:params:rtp-hdrext:sdes:mid\na=sendrecv\na=msid:d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e 5b4d3d96-ea9b-44a8-87e6-11a1ad21a3bc\na=rtcp-mux\na=rtpmap:111 opus/48000/2\na=rtcp-fb:111 transport-cc\na=fmtp:111 minptime=10;useinbandfec=1\na=rtpmap:63 red/48000/2\na=fmtp:63 111/111\na=rtpmap:9 G722/8000\na=rtpmap:0 PCMU/8000\na=rtpmap:8 PCMA/8000\na=rtpmap:110 telephone-event/48000\na=rtpmap:126 telephone-event/8000\na=ssrc:2220762577 cname:w/zwpg3jXNiTFTdZ\na=ssrc:2220762577 msid:d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e 5b4d3d96-ea9b-44a8-87e6-11a1ad21a3bc\n',
            ],
          }),
        },
        {
          description:
            'Contains the session description protocol (SDP) type and description language',
        },
      ),
    ),
    biz_opaque_callback_data: Type.Optional(
      Type.String({
        maxLength: 512,
        description:
          'An arbitrary string you can pass in that is useful for tracking and logging purposes. Any app subscribed to the "calls" webhook field on your WhatsApp Business Account can receive this string, as it is included in the calls object within the subsequent Call Terminate Webhook payload. Cloud API does not process this field. Maximum 512 characters\n',
        examples: ['0fS5cePMok'],
      }),
    ),
  },
  { ref: 'CallRequestPayload' },
)

export type CallRequestPayload = Static<typeof CallRequestPayloadSchema>

export const CallTerminateRequestPayloadSchema = Type.Object(
  {
    messaging_product: Type.String({ description: 'Messaging product', examples: ['whatsapp'] }),
    call_id: Type.String({
      description: 'The WhatsApp call ID',
      examples: ['wacid.HBgLMTIxODU1NTI4MjgVAgARGCAyODRQIAFRoA'],
    }),
    action: Type.Literal('terminate', {
      description: 'Action to terminate the call',
      examples: ['terminate'],
    }),
  },
  { ref: 'CallTerminateRequestPayload' },
)

export type CallTerminateRequestPayload = Static<typeof CallTerminateRequestPayloadSchema>

export const CallResponsePayloadSchema = Type.Object(
  {
    messaging_product: Type.Optional(Type.String({ examples: ['whatsapp'] })),
    calls: Type.Optional(
      Type.Array(
        Type.Object({ id: Type.Optional(Type.String({ examples: ['wacid.ABGGFjFVU2AfAgo6V'] })) }),
        { examples: [[{ id: 'wacid.ABGGFjFVU2AfAgo6V' }]] },
      ),
    ),
  },
  { ref: 'CallResponsePayload' },
)

export type CallResponsePayload = Static<typeof CallResponsePayloadSchema>

export const CallTerminateResponsePayloadSchema = Type.Object(
  { success: Type.Optional(Type.Boolean({ examples: [true] })) },
  { ref: 'CallTerminateResponsePayload' },
)

export type CallTerminateResponsePayload = Static<typeof CallTerminateResponsePayloadSchema>

export const ErrorObjectSchema = Type.Object(
  {
    message: Type.String({ description: 'Human-readable description of the error' }),
    type: Type.String({ description: 'Error type classification' }),
    code: Type.Integer({ description: 'Numeric error code' }),
  },
  { ref: 'ErrorObject' },
)

export type ErrorObject = Static<typeof ErrorObjectSchema>

export const ErrorResponseSchema = Type.Object(
  { error: ErrorObjectSchema },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const ErrorObject1Schema = ErrorObjectSchema

export type ErrorObject1 = Static<typeof ErrorObject1Schema>

export const ErrorResponse1Schema = ErrorResponseSchema

export type ErrorResponse1 = Static<typeof ErrorResponse1Schema>

export const PagingInfoSchema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object({
        before: Type.Optional(Type.String({ description: 'Before cursor' })),
        after: Type.Optional(Type.String({ description: 'After cursor' })),
      }),
    ),
    previous: Type.Optional(Type.String({ description: 'Previous page URL' })),
    next: Type.Optional(Type.String({ description: 'Next page URL' })),
  },
  { ref: 'PagingInfo' },
)

export type PagingInfo = Static<typeof PagingInfoSchema>

export const LanguageObjectSchema = Type.Object(
  {
    policy: Type.Literal('deterministic', {
      description: 'The language policy the message should follow.',
      examples: ['deterministic'],
    }),
    code: Type.String({
      description: 'The code of the language or locale to use (e.g., `"en"`, `"en_US"`).',
      examples: ['en_US'],
    }),
  },
  { ref: 'LanguageObject' },
)

export type LanguageObject = Static<typeof LanguageObjectSchema>

export const TemplateComponentSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('header'), Type.Literal('body'), Type.Literal('button')], {
      description: 'Describes the component type.',
    }),
    sub_type: Type.Optional(
      Type.Union([Type.Literal('quick_reply'), Type.Literal('url'), Type.Literal('catalog')], {
        description:
          'Required when `type=button`. Not used for other types. Type of button to create.',
      }),
    ),
    parameters: Type.Optional(
      Type.Array(Type.Any(), {
        description: 'Array of parameter objects with the content of the message.',
      }),
    ),
    index: Type.Optional(
      Type.String({
        pattern: '^[2-6, 11-14]$',
        description:
          'Required when `type=button`. Not used for other types. Position index of the button (0-9).',
        examples: ['0'],
      }),
    ),
  },
  { ref: 'TemplateComponent' },
)

export type TemplateComponent = Static<typeof TemplateComponentSchema>

export const TemplateObjectSchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the template.', examples: ['TEMPLATE_NAME'] }),
    language: LanguageObjectSchema,
    components: Type.Optional(
      Type.Array(TemplateComponentSchema, {
        description: 'Array of `components` objects containing the parameters of the message.',
        examples: [
          [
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
        ],
      }),
    ),
  },
  { ref: 'TemplateObject' },
)

export type TemplateObject = Static<typeof TemplateObjectSchema>

export const ParameterObjectSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('currency'),
        Type.Literal('date_time'),
        Type.Literal('document'),
        Type.Literal('image'),
        Type.Literal('text'),
        Type.Literal('video'),
      ],
      {
        description:
          'Describes the parameter type. For text-based templates, only `"currency"`, `"date_time"`, and `"text"` are supported.',
      },
    ),
  },
  { ref: 'ParameterObject' },
)

export type ParameterObject = Static<typeof ParameterObjectSchema>

export const HeaderComponentSchema = Type.Intersect(
  [
    TemplateComponentSchema,
    Type.Object({
      type: Type.Optional(Type.Literal('header')),
      parameters: Type.Optional(
        Type.Array(ParameterObjectSchema, {
          minItems: 1,
          description:
            'Parameters for the header component, which can be `image`, `video`, `document`, or `text`. [15, 16]',
          examples: [
            [{ type: 'image', image: { link: 'http(s)://example.com/header_image.jpg' } }],
          ],
        }),
      ),
    }),
  ],
  { ref: 'HeaderComponent' },
)

export type HeaderComponent = Static<typeof HeaderComponentSchema>

export const BodyComponentSchema = Type.Intersect(
  [
    TemplateComponentSchema,
    Type.Object({
      type: Type.Optional(Type.Literal('body')),
      parameters: Type.Optional(
        Type.Array(ParameterObjectSchema, {
          description:
            'Parameters for the body component, which can be `text`, `currency`, or `date_time`. [17]',
          examples: [
            [
              { type: 'text', text: 'Hi John, your total is' },
              {
                type: 'currency',
                currency: { fallback_value: '$100.00 USD', code: 'USD', amount_1000: 100000 },
              },
            ],
          ],
        }),
      ),
    }),
  ],
  { ref: 'BodyComponent' },
)

export type BodyComponent = Static<typeof BodyComponentSchema>

export const ButtonParameterObjectSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('payload'), Type.Literal('text')], {
      description: 'Indicates the type of parameter for the button.',
    }),
  },
  { ref: 'ButtonParameterObject' },
)

export type ButtonParameterObject = Static<typeof ButtonParameterObjectSchema>

export const ButtonComponentSchema = Type.Intersect(
  [
    TemplateComponentSchema,
    Type.Object({
      type: Type.Optional(Type.Literal('button')),
      sub_type: Type.Union([
        Type.Literal('quick_reply'),
        Type.Literal('url'),
        Type.Literal('catalog'),
      ]),
      index: Type.String({ pattern: '^[2-6, 11-14]$' }),
      parameters: Type.Array(ButtonParameterObjectSchema, {
        minItems: 1,
        description:
          'Parameters for the button component, which are `payload` for quick reply or `text` for URL buttons.',
        examples: [[{ type: 'payload', payload: 'VIEW_DETAILS_BUTTON_CLICK' }]],
      }),
    }),
  ],
  { ref: 'ButtonComponent' },
)

export type ButtonComponent = Static<typeof ButtonComponentSchema>

export const TextParameterSchema = Type.Intersect(
  [
    ParameterObjectSchema,
    Type.Object({
      type: Type.Optional(Type.Literal('text')),
      text: Type.String({ maxLength: 32768, description: "The message's text." }),
    }),
  ],
  { ref: 'TextParameter' },
)

export type TextParameter = Static<typeof TextParameterSchema>

export const CurrencyObjectSchema = Type.Object(
  {
    fallback_value: Type.String({
      description: 'Default text if localization fails.',
      examples: ['USD $100.00'],
    }),
    code: Type.String({ description: 'Currency code as defined in ISO 4217.', examples: ['USD'] }),
    amount_1000: Type.Integer({
      description: 'Amount multiplied by 1000 (e.g., 100000 for $100.00).',
      examples: [100000],
    }),
  },
  { ref: 'CurrencyObject' },
)

export type CurrencyObject = Static<typeof CurrencyObjectSchema>

export const CurrencyParameterSchema = Type.Intersect(
  [
    ParameterObjectSchema,
    Type.Object({ type: Type.Optional(Type.Literal('currency')), currency: CurrencyObjectSchema }),
  ],
  { ref: 'CurrencyParameter' },
)

export type CurrencyParameter = Static<typeof CurrencyParameterSchema>

export const DateTimeObjectSchema = Type.Object(
  {
    fallback_value: Type.String({
      description: 'Default text. For Cloud API, this fallback value is always used.',
      examples: ['December 25, 2024'],
    }),
  },
  { ref: 'DateTimeObject' },
)

export type DateTimeObject = Static<typeof DateTimeObjectSchema>

export const DateTimeParameterSchema = Type.Intersect(
  [
    ParameterObjectSchema,
    Type.Object({
      type: Type.Optional(Type.Literal('date_time')),
      date_time: DateTimeObjectSchema,
    }),
  ],
  { ref: 'DateTimeParameter' },
)

export type DateTimeParameter = Static<typeof DateTimeParameterSchema>

export const MediaObjectSchema = Type.Union(
  [
    Type.Object({
      id: Type.String({
        description: 'The media object ID. **Required when `link` is not used.**',
        examples: ['MEDIA_OBJECT_ID'],
      }),
    }),
    Type.Object({
      link: Type.String({
        description: 'The protocol and URL of the media to be sent (HTTP/HTTPS only).',
        examples: ['http(s)://example.com/media.mp4'],
      }),
    }),
  ],
  { ref: 'MediaObject', description: 'A media object. Either `id` or `link` is required.' },
)

export type MediaObject = Static<typeof MediaObjectSchema>

export const DocumentParameterSchema = Type.Intersect(
  [
    ParameterObjectSchema,
    Type.Object({ type: Type.Optional(Type.Literal('document')), document: MediaObjectSchema }),
  ],
  { ref: 'DocumentParameter' },
)

export type DocumentParameter = Static<typeof DocumentParameterSchema>

export const ImageParameterSchema = Type.Intersect(
  [
    ParameterObjectSchema,
    Type.Object({ type: Type.Optional(Type.Literal('image')), image: MediaObjectSchema }),
  ],
  { ref: 'ImageParameter' },
)

export type ImageParameter = Static<typeof ImageParameterSchema>

export const VideoParameterSchema = Type.Intersect(
  [
    ParameterObjectSchema,
    Type.Object({ type: Type.Optional(Type.Literal('video')), video: MediaObjectSchema }),
  ],
  { ref: 'VideoParameter' },
)

export type VideoParameter = Static<typeof VideoParameterSchema>

export const ButtonPayloadParameterSchema = Type.Intersect(
  [
    ButtonParameterObjectSchema,
    Type.Object({
      type: Type.Optional(Type.Literal('payload')),
      payload: Type.String({
        description:
          'Developer-defined payload that is returned when the quick reply button is clicked.',
        examples: ['USER_CLICKED_OPTION_A'],
      }),
    }),
  ],
  { ref: 'ButtonPayloadParameter' },
)

export type ButtonPayloadParameter = Static<typeof ButtonPayloadParameterSchema>

export const ButtonTextParameterSchema = Type.Intersect(
  [
    ButtonParameterObjectSchema,
    Type.Object({
      type: Type.Optional(Type.Literal('text')),
      text: Type.String({
        description:
          'Developer-provided suffix that is appended to the predefined prefix URL in the template.',
        examples: ['product-details-123'],
      }),
    }),
  ],
  { ref: 'ButtonTextParameter' },
)

export type ButtonTextParameter = Static<typeof ButtonTextParameterSchema>

export const MarketingMessageRequestPayloadSchema = Type.Object(
  {
    messaging_product: Type.Literal('whatsapp', {
      description: 'Messaging service used. Must be "whatsapp"',
      examples: ['whatsapp'],
    }),
    recipient_type: Type.Literal('individual', {
      description: 'Type of recipient. Must be "individual"',
      examples: ['individual'],
    }),
    to: Type.String({
      description: 'WhatsApp ID or phone number of the message recipient',
      examples: ['16315552222'],
    }),
    type: Type.Literal('template', {
      description: 'Type of message. Must be "template" for marketing messages',
    }),
    template: TemplateObjectSchema,
    product_policy: Type.Optional(
      Type.Union([Type.Literal('CLOUD_API_FALLBACK'), Type.Literal('STRICT')], {
        description: 'Optional product policy setting',
        examples: ['CLOUD_API_FALLBACK'],
      }),
    ),
    message_activity_sharing: Type.Optional(
      Type.Boolean({
        description: 'Optional flag to control message activity sharing',
        examples: [true],
      }),
    ),
  },
  { ref: 'MarketingMessageRequestPayload', additionalProperties: false },
)

export type MarketingMessageRequestPayload = Static<typeof MarketingMessageRequestPayloadSchema>

export const MessageStatusSchema = Type.Union(
  [Type.Literal('accepted'), Type.Literal('held_for_quality_assessment'), Type.Literal('paused')],
  {
    ref: 'MessageStatus',
    description:
      'The status of a WhatsApp message:\n- `accepted`: The message has been accepted by WhatsApp and is being processed\n- `held_for_quality_assessment`: The message is being held for quality assessment before delivery\n- `paused`: The message delivery has been paused\n',
  },
)

export type MessageStatus = Static<typeof MessageStatusSchema>

export const MarketingMessageResponsePayloadSchema = Type.Object(
  {
    contacts: Type.Optional(
      Type.Array(
        Type.Object({
          input: Type.Optional(Type.String({ examples: ['16315552222'] })),
          wa_id: Type.Optional(Type.String({ examples: ['16315552222'] })),
        }),
        { examples: [[{ input: '16315552222', wa_id: '16315552222' }]] },
      ),
    ),
    messages: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ examples: ['wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww'] })),
          message_status: Type.Optional(MessageStatusSchema),
        }),
        { examples: [[{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww', message_status: 'accepted' }]] },
      ),
    ),
    messaging_product: Type.Optional(Type.String({ examples: ['whatsapp'] })),
  },
  { ref: 'MarketingMessageResponsePayload' },
)

export type MarketingMessageResponsePayload = Static<typeof MarketingMessageResponsePayloadSchema>

export const MessageContextSchema = Type.Object(
  {
    message_id: Type.Optional(
      Type.String({
        description: 'The ID of the message to which this message is a reply.',
        examples: ['wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww'],
      }),
    ),
  },
  { ref: 'MessageContext', description: 'Context information for replying to a message' },
)

export type MessageContext = Static<typeof MessageContextSchema>

export const BaseMessagePropertiesSchema = Type.Object(
  {
    messaging_product: Type.String({ examples: ['whatsapp'] }),
    recipient_type: Type.Union([Type.Literal('individual'), Type.Literal('group')], {
      description: 'The type of recipient.',
      examples: ['individual'],
    }),
    to: Type.String({
      description:
        "The recipient's phone number for individual messages, and group-id for group message.",
      examples: ['19505550005'],
    }),
    type: Type.String({ description: 'The type of message' }),
    context: Type.Optional(MessageContextSchema),
  },
  { ref: 'BaseMessageProperties', description: 'Common properties shared by all message types' },
)

export type BaseMessageProperties = Static<typeof BaseMessagePropertiesSchema>

export const MediaObject1Schema = Type.Union(
  [
    Type.Object(
      {
        id: Type.String({
          description: 'The media object ID. **Required when `link` is not used.**',
          examples: ['MEDIA_OBJECT_ID'],
        }),
        caption: Type.Optional(
          Type.String({ maxLength: 1024, description: 'Optional caption for the media' }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        link: Type.String({
          description: 'The protocol and URL of the media to be sent (HTTP/HTTPS only).',
          examples: ['http(s)://example.com/media.mp4'],
        }),
        caption: Type.Optional(
          Type.String({ maxLength: 1024, description: 'Optional caption for the media' }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'MediaObject_1', description: 'A media object. Either `id` or `link` is required.' },
)

export type MediaObject1 = Static<typeof MediaObject1Schema>

export const TextMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Optional(Type.Literal('text')),
        text: Type.Object(
          {
            body: Type.Optional(
              Type.String({ description: 'The text of the message.', examples: ['Hello World!'] }),
            ),
            preview_url: Type.Optional(Type.Boolean()),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'TextMessage' },
)

export type TextMessage = Static<typeof TextMessageSchema>

export const AudioMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      { type: Type.Optional(Type.Literal('audio')), audio: MediaObjectSchema },
      { additionalProperties: false },
    ),
  ],
  { ref: 'AudioMessage' },
)

export type AudioMessage = Static<typeof AudioMessageSchema>

export const DocumentMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      { type: Type.Optional(Type.Literal('document')), document: MediaObjectSchema },
      { additionalProperties: false },
    ),
  ],
  { ref: 'DocumentMessage' },
)

export type DocumentMessage = Static<typeof DocumentMessageSchema>

export const ImageMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      { type: Type.Optional(Type.Literal('image')), image: MediaObjectSchema },
      { additionalProperties: false },
    ),
  ],
  { ref: 'ImageMessage' },
)

export type ImageMessage = Static<typeof ImageMessageSchema>

export const LocationMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Optional(Type.Literal('location')),
        location: Type.Object(
          {
            address: Type.Optional(
              Type.String({
                description: 'The address of the location.',
                examples: ['1 Hacker Way, Menlo Park, CA 94025'],
              }),
            ),
            latitude: Type.Optional(
              Type.String({ description: 'The latitude of the location.', examples: [37.4847] }),
            ),
            longitude: Type.Optional(
              Type.String({ description: 'The longitude of the location.', examples: [-122.1486] }),
            ),
            name: Type.Optional(
              Type.String({ description: 'The name of the location.', examples: ['Meta HQ'] }),
            ),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'LocationMessage' },
)

export type LocationMessage = Static<typeof LocationMessageSchema>

export const VideoMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      { type: Type.Optional(Type.Literal('video')), video: MediaObjectSchema },
      { additionalProperties: false },
    ),
  ],
  { ref: 'VideoMessage' },
)

export type VideoMessage = Static<typeof VideoMessageSchema>

export const StickerMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Optional(Type.Literal('sticker')),
        sticker: Type.Union([
          Type.Object(
            { id: Type.String({ description: 'The ID of the sticker.' }) },
            { additionalProperties: false },
          ),
          Type.Object(
            { link: Type.String({ description: 'The URL of the sticker.' }) },
            { additionalProperties: false },
          ),
        ]),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'StickerMessage' },
)

export type StickerMessage = Static<typeof StickerMessageSchema>

export const ReactionMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Optional(Type.Literal('reaction')),
        reaction: Type.Object(
          {
            emoji: Type.Optional(Type.String({ description: 'emoji' })),
            message_id: Type.Optional(Type.String({ description: 'reacted message-id' })),
          },
          { additionalProperties: false },
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'ReactionMessage' },
)

export type ReactionMessage = Static<typeof ReactionMessageSchema>

export const HeaderObjectSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('text'),
        Type.Literal('video'),
        Type.Literal('image'),
        Type.Literal('document'),
      ],
      { description: 'The header type.' },
    ),
    text: Type.Optional(
      Type.String({
        maxLength: 60,
        description:
          "Text for the header. Required if 'type' is 'text'. Emojis supported, no markdown.",
      }),
    ),
    sub_text: Type.Optional(
      Type.String({
        maxLength: 60,
        description: 'Optional sub-text for the header. Emojis supported, no markdown.',
      }),
    ),
    document: Type.Optional(MediaObjectSchema),
    image: Type.Optional(MediaObjectSchema),
    video: Type.Optional(MediaObjectSchema),
  },
  {
    ref: 'HeaderObject',
    description:
      "Header content displayed on top of a message. Required for 'product_list' type. Cannot be set for 'product' type.",
  },
)

export type HeaderObject = Static<typeof HeaderObjectSchema>

export const BodyObjectSchema = Type.Object(
  {
    text: Type.String({
      maxLength: 1024,
      description: 'The content of the message body. Emojis and markdown are supported.',
    }),
  },
  {
    ref: 'BodyObject',
    description:
      "An object with the body of the message. Optional for 'product' type, required for other interactive message types.",
  },
)

export type BodyObject = Static<typeof BodyObjectSchema>

export const FooterObjectSchema = Type.Object(
  {
    text: Type.String({
      maxLength: 60,
      description: 'The footer content. Emojis, markdown, and links are supported.',
    }),
  },
  { ref: 'FooterObject', description: 'An object with the footer of the message. Optional.' },
)

export type FooterObject = Static<typeof FooterObjectSchema>

export const SectionObjectSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        maxLength: 24,
        description:
          'Title of the section. Required if the message has more than one section. Max 24 characters.',
      }),
    ),
    product_items: Type.Optional(
      Type.Array(
        Type.Object({
          product_retailer_id: Type.String({
            description: 'Unique identifier of the product in a catalog.',
          }),
        }),
        { minItems: 1, maxItems: 30, description: 'Array of product objects.' },
      ),
    ),
    rows: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.String({ maxLength: 200, description: 'Unique row identifier.' }),
          title: Type.String({ maxLength: 24, description: 'Row title.' }),
          description: Type.Optional(
            Type.String({ maxLength: 72, description: 'Optional row description.' }),
          ),
        }),
        { maxItems: 10, description: 'Contains a list of rows.' },
      ),
    ),
  },
  {
    ref: 'SectionObject',
    description: 'A section object, used in List Messages and Multi-Product Messages.',
  },
)

export type SectionObject = Static<typeof SectionObjectSchema>

export const ActionObjectSchema = Type.Union(
  [
    Type.Object({
      button: Type.String({
        maxLength: 20,
        description:
          'Button content for List Messages. Cannot be empty, must be unique. Emojis supported, no markdown.',
      }),
      sections: Type.Array(SectionObjectSchema, {
        minItems: 1,
        maxItems: 10,
        description: 'Array of section objects.',
      }),
    }),
    Type.Object({
      buttons: Type.Array(
        Type.Object({
          type: Type.Literal('reply', {
            description: 'Only supported type is "reply" for Reply Button.',
          }),
          reply: Type.Object({
            id: Type.String({
              maxLength: 256,
              description: 'Unique identifier for your button. No leading/trailing spaces.',
            }),
            title: Type.String({
              maxLength: 20,
              description:
                'Button title. Cannot be empty, must be unique. Emojis supported, no markdown.',
            }),
          }),
        }),
        { minItems: 1, maxItems: 3, description: 'Array of button objects.' },
      ),
    }),
    Type.Object({
      catalog_id: Type.String({
        description:
          'Unique identifier of the Facebook catalog linked to your WhatsApp Business Account.',
      }),
      product_retailer_id: Type.Optional(
        Type.String({
          description:
            'Unique identifier of the product in a catalog. Required for Single Product Messages.',
        }),
      ),
      sections: Type.Optional(
        Type.Array(SectionObjectSchema, {
          minItems: 1,
          maxItems: 10,
          description: 'Array of section objects.',
        }),
      ),
    }),
    Type.Object({
      name: Type.Literal('catalog_message'),
      parameters: Type.Object({
        thumbnail_product_retailer_id: Type.String({
          description: 'Product retailer ID for the thumbnail.',
        }),
      }),
    }),
    Type.Object({ name: Type.Literal('flow'), parameters: Type.Union([Type.Any(), Type.Any()]) }),
    Type.Object({ name: Type.Literal('call_permission_request') }),
  ],
  {
    ref: 'ActionObject',
    description:
      'Action you want the user to perform after reading the message. Its structure varies by interactive message type.',
  },
)

export type ActionObject = Static<typeof ActionObjectSchema>

export const InteractiveObjectSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('button'),
        Type.Literal('call_permission_request'),
        Type.Literal('catalog_message'),
        Type.Literal('list'),
        Type.Literal('product'),
        Type.Literal('product_list'),
        Type.Literal('flow'),
      ],
      { description: 'The type of interactive message to send.' },
    ),
    header: Type.Optional(HeaderObjectSchema),
    body: Type.Optional(BodyObjectSchema),
    footer: Type.Optional(FooterObjectSchema),
    action: ActionObjectSchema,
  },
  {
    ref: 'InteractiveObject',
    description: 'An object containing the content for an interactive message.',
  },
)

export type InteractiveObject = Static<typeof InteractiveObjectSchema>

export const InteractiveMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      { type: Type.Optional(Type.Literal('interactive')), interactive: InteractiveObjectSchema },
      { additionalProperties: false },
    ),
  ],
  { ref: 'InteractiveMessage' },
)

export type InteractiveMessage = Static<typeof InteractiveMessageSchema>

export const TemplateMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object({ type: Type.Optional(Type.Literal('template')), template: TemplateObjectSchema }),
  ],
  { ref: 'TemplateMessage' },
)

export type TemplateMessage = Static<typeof TemplateMessageSchema>

export const AddressObjectSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'City name', examples: ['Menlo Park'] })),
    country: Type.Optional(
      Type.String({ description: 'Full country name', examples: ['United States'] }),
    ),
    country_code: Type.Optional(
      Type.String({ description: 'Two-letter ISO country code', examples: ['us'] }),
    ),
    state: Type.Optional(Type.String({ description: 'State abbreviation', examples: ['CA'] })),
    street: Type.Optional(
      Type.String({ description: 'Street address', examples: ['1 Hacker Way'] }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('HOME'), Type.Literal('WORK')], { description: 'Address type' }),
    ),
    zip: Type.Optional(Type.String({ description: 'ZIP code', examples: ['94025'] })),
  },
  { ref: 'AddressObject', additionalProperties: false },
)

export type AddressObject = Static<typeof AddressObjectSchema>

export const EmailObjectSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      description: 'Email address',
      examples: ['test@fb.com'],
    }),
    type: Type.Optional(
      Type.Union([Type.Literal('HOME'), Type.Literal('WORK')], { description: 'Email type' }),
    ),
  },
  { ref: 'EmailObject', additionalProperties: false },
)

export type EmailObject = Static<typeof EmailObjectSchema>

export const NameObjectSchema = Type.Object(
  {
    first_name: Type.Optional(Type.String({ description: 'First name', examples: ['John'] })),
    formatted_name: Type.Optional(
      Type.String({ description: 'Formatted full name', examples: ['John Smith'] }),
    ),
    last_name: Type.Optional(Type.String({ description: 'Last name', examples: ['Smith'] })),
    middle_name: Type.Optional(Type.String({ description: 'Middle name', examples: ['D.'] })),
    prefix: Type.Optional(Type.String({ description: 'Name prefix', examples: ['Dr'] })),
    suffix: Type.Optional(Type.String({ description: 'Name suffix', examples: ['Jr'] })),
  },
  { ref: 'NameObject', additionalProperties: false },
)

export type NameObject = Static<typeof NameObjectSchema>

export const OrganizationObjectSchema = Type.Object(
  {
    company: Type.Optional(Type.String({ description: 'Company name', examples: ['WhatsApp'] })),
    department: Type.Optional(
      Type.String({ description: 'Department name', examples: ['Design'] }),
    ),
    title: Type.Optional(Type.String({ description: 'Job title', examples: ['Manager'] })),
  },
  { ref: 'OrganizationObject', additionalProperties: false },
)

export type OrganizationObject = Static<typeof OrganizationObjectSchema>

export const PhoneObjectSchema = Type.Object(
  {
    phone: Type.String({ description: 'Phone number', examples: ['+1 (650) 555-1234'] }),
    type: Type.Optional(
      Type.Union([Type.Literal('HOME'), Type.Literal('WORK')], { description: 'Phone type' }),
    ),
    wa_id: Type.Optional(Type.String({ description: 'WhatsApp ID', examples: ['16505551234'] })),
  },
  { ref: 'PhoneObject', additionalProperties: false },
)

export type PhoneObject = Static<typeof PhoneObjectSchema>

export const UrlObjectSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('HOME'), Type.Literal('WORK')], { description: 'URL type' }),
    ),
    url: Type.String({ format: 'uri', description: 'URL', examples: ['https://www.facebook.com'] }),
  },
  { ref: 'UrlObject', additionalProperties: false },
)

export type UrlObject = Static<typeof UrlObjectSchema>

export const ContactObjectSchema = Type.Object(
  {
    addresses: Type.Optional(
      Type.Array(AddressObjectSchema, { description: 'Full contact address(es)' }),
    ),
    birthday: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Date of birth (YYYY-MM-DD format)',
        examples: ['2012-08-18'],
      }),
    ),
    emails: Type.Optional(
      Type.Array(EmailObjectSchema, { description: 'Contact email address(es)' }),
    ),
    name: Type.Optional(NameObjectSchema),
    org: Type.Optional(OrganizationObjectSchema),
    phones: Type.Optional(
      Type.Array(PhoneObjectSchema, { description: 'Contact phone number(s)' }),
    ),
    urls: Type.Optional(Type.Array(UrlObjectSchema, { description: 'Contact URL(s)' })),
  },
  { ref: 'ContactObject', additionalProperties: false },
)

export type ContactObject = Static<typeof ContactObjectSchema>

export const ContactsMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Optional(Type.Literal('contacts')),
        contacts: Type.Array(ContactObjectSchema, { minItems: 1, maxItems: 5 }),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'ContactsMessage' },
)

export type ContactsMessage = Static<typeof ContactsMessageSchema>

export const MessageSchema = Type.Union(
  [
    Type.Intersect([TextMessageSchema, Type.Object({ type: Type.Literal('text') })]),
    Type.Intersect([AudioMessageSchema, Type.Object({ type: Type.Literal('audio') })]),
    Type.Intersect([DocumentMessageSchema, Type.Object({ type: Type.Literal('document') })]),
    Type.Intersect([ImageMessageSchema, Type.Object({ type: Type.Literal('image') })]),
    Type.Intersect([LocationMessageSchema, Type.Object({ type: Type.Literal('location') })]),
    Type.Intersect([VideoMessageSchema, Type.Object({ type: Type.Literal('video') })]),
    Type.Intersect([StickerMessageSchema, Type.Object({ type: Type.Literal('sticker') })]),
    Type.Intersect([ReactionMessageSchema, Type.Object({ type: Type.Literal('reaction') })]),
    Type.Intersect([InteractiveMessageSchema, Type.Object({ type: Type.Literal('interactive') })]),
    Type.Intersect([TemplateMessageSchema, Type.Object({ type: Type.Literal('template') })]),
    Type.Intersect([ContactsMessageSchema, Type.Object({ type: Type.Literal('contacts') })]),
  ],
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const MessageResponsePayloadSchema = Type.Object(
  {
    contacts: Type.Optional(
      Type.Array(
        Type.Object({
          input: Type.Optional(Type.String({ examples: ['48XXXXXXXXX'] })),
          wa_id: Type.Optional(Type.String({ examples: ['48XXXXXXXXX '] })),
        }),
        { examples: [[{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }]] },
      ),
    ),
    messages: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String({ examples: ['wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww'] })),
          message_status: Type.Optional(MessageStatusSchema),
        }),
        { examples: [[{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww', message_status: 'accepted' }]] },
      ),
    ),
    messaging_product: Type.Optional(Type.String({ examples: ['whatsapp'] })),
  },
  { ref: 'MessageResponsePayload' },
)

export type MessageResponsePayload = Static<typeof MessageResponsePayloadSchema>

export const MarkMessageRequestPayloadSchema = Type.Object(
  {
    message_id: Type.String({ examples: ['wamid.234123'] }),
    messaging_product: Type.String({ examples: ['whatsapp'] }),
    status: Type.String({ examples: ['read'] }),
  },
  { ref: 'MarkMessageRequestPayload' },
)

export type MarkMessageRequestPayload = Static<typeof MarkMessageRequestPayloadSchema>

export const MarkMessageResponsePayloadSchema = Type.Object(
  { success: Type.Optional(Type.Boolean({ examples: [true] })) },
  { ref: 'MarkMessageResponsePayload' },
)

export type MarkMessageResponsePayload = Static<typeof MarkMessageResponsePayloadSchema>

export const QrCodeDetailsSchema = Type.Object(
  {
    code: Type.String({
      pattern: '^[A-Z2-7]{14}$',
      description: 'Unique 14-character QR code identifier',
      examples: ['ANED2T5QRU7HG1'],
    }),
    prefilled_message: Type.String({
      description: 'Pre-filled message text that appears in customer chat',
      examples: ["Hi! I'm interested in your products. Can you help me?"],
    }),
    deep_link_url: Type.String({
      format: 'uri',
      description: 'WhatsApp deep link URL for direct conversation initiation',
      examples: ['https://wa.me/message/ANED2T5QRU7HG1'],
    }),
    creation_time: Type.Optional(
      Type.Integer({
        description: 'Unix timestamp when QR code was created (first-party apps only)',
        examples: [1672531200],
      }),
    ),
    qr_image_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'QR code image download URL (when format specified in fields)',
        examples: [
          'https://scontent-iad3-1.xx.fbcdn.net/m1/v/t6/An-H7T8OyTqO07lcRGHlKteuPMKDnx07nua3dGb4i560bVxDscweOV4KoKD_4wCDFoHR_C5LyVjxQISKPxwora1bbFhUEo2nA19ZPLBUVoQSmV12l1x-nuu312jKty-5rmojmde_a0g?ccb=10-5&oh=00_AfASq_vjojFza_9A-HDeRgHM3wZ8yjNprpYBjNKOn8RkSg&oe=64550A9E&_nc_sid=f36290',
        ],
      }),
    ),
  },
  { ref: 'QrCodeDetails', description: 'Complete details of a message QR code' },
)

export type QrCodeDetails = Static<typeof QrCodeDetailsSchema>

export const QrCodeListSchema = Type.Object(
  {
    data: Type.Array(QrCodeDetailsSchema, { description: 'Array of QR code objects' }),
    paging: Type.Optional(
      Type.Object(
        {
          cursors: Type.Optional(
            Type.Object({
              before: Type.Optional(
                Type.String({
                  description: 'Cursor for accessing the previous page of results',
                  examples: ['MTYwNDYxNzIwMA=='],
                }),
              ),
              after: Type.Optional(
                Type.String({
                  description: 'Cursor for accessing the next page of results',
                  examples: ['MTYwNDYxNzIwMQ=='],
                }),
              ),
            }),
          ),
          previous: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'URL for the previous page of results',
              examples: [
                'https://graph.facebook.com/v23.0/1234567890123456/message_qrdls?before=MTYwNDYxNzIwMA==',
              ],
            }),
          ),
          next: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'URL for the next page of results',
              examples: [
                'https://graph.facebook.com/v23.0/1234567890123456/message_qrdls?after=MTYwNDYxNzIwMQ==',
              ],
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
  { ref: 'QrCodeList', description: 'List of message QR codes with pagination information' },
)

export type QrCodeList = Static<typeof QrCodeListSchema>

export const CreateQrCodeRequestSchema = Type.Object(
  {
    prefilled_message: Type.String({
      maxLength: 140,
      description: 'Pre-filled message text (max 140 characters) that appears in customer chat',
      examples: ["Hi! I'm interested in your products. Can you help me?"],
    }),
    generate_qr_image: Type.Optional(
      Type.Union([Type.Literal('PNG'), Type.Literal('SVG')], {
        description: 'QR image format. When specified, response includes qr_image_url',
        examples: ['SVG'],
      }),
    ),
  },
  { ref: 'CreateQrCodeRequest', description: 'Request payload for creating a new message QR code' },
)

export type CreateQrCodeRequest = Static<typeof CreateQrCodeRequestSchema>

export const UpdateQrCodeRequestSchema = Type.Object(
  {
    code: Type.String({
      pattern: '^[A-Z2-7]{14}$',
      minLength: 14,
      maxLength: 14,
      description: '14-character QR code identifier to update',
      examples: ['ANED2T5QRU7HG1'],
    }),
    prefilled_message: Type.String({
      maxLength: 140,
      description: 'New pre-filled message text (max 140 characters)',
      examples: ["Hello! I'd like to know more about your latest offers."],
    }),
  },
  {
    ref: 'UpdateQrCodeRequest',
    description: 'Request payload for updating an existing message QR code',
  },
)

export type UpdateQrCodeRequest = Static<typeof UpdateQrCodeRequestSchema>

export const QrCodeResponseSchema = Type.Object(
  {
    code: Type.String({
      pattern: '^[A-Z2-7]{14}$',
      description:
        'Unique 14-character identifier for the QR code. This code is used\nfor future updates or deletions.\n',
      examples: ['ANED2T5QRU7HG1'],
    }),
    prefilled_message: Type.String({
      description:
        'The pre-filled message text associated with this QR code.\nThis text appears when customers use the QR code.\n',
      examples: ["Hi! I'm interested in your products. Can you help me?"],
    }),
    deep_link_url: Type.String({
      format: 'uri',
      description:
        'WhatsApp deep link URL that can be used directly without QR code scanning.\nCustomers can click this link to start a conversation with the pre-filled message.\n',
      examples: ['https://wa.me/message/ANED2T5QRU7HG1'],
    }),
    qr_image_url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'URL to download the QR code image. Only present if generate_qr_image\nparameter was specified in the request. Image format matches the requested format.\n',
        examples: [
          'https://scontent-iad3-2.xx.fbcdn.net/m1/v/t6/An-psFmLBls2NFXnhhkSVqwIHEqCTQoNKTLxxlOeci0Wbsukd2RLiwZalHrXwqT5RTFSzOhyw6OLvJJO0itaQtJI1BS2WkNcV67wR3GNx7ZX1tFSNCbpo1e6KPptKF1GbVGzmUfkgSPX?ccb=10-5&oh=00_AfAOAr6oRA2OKV_Ur3GUh4em57sACxUkfhXHsObiFrxOsA&oe=64DCCEF6&_nc_sid=5a413f',
        ],
      }),
    ),
  },
  {
    ref: 'QrCodeResponse',
    description: 'Response containing QR code details after creation or update',
  },
)

export type QrCodeResponse = Static<typeof QrCodeResponseSchema>

export const GraphAPIError2Schema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'Human-readable error message',
        examples: ['Invalid prefilled_message length. Maximum 140 characters allowed'],
      }),
      type: Type.String({ description: 'Error category type', examples: ['OAuthException'] }),
      code: Type.Integer({ description: 'Numeric error code', examples: [100] }),
      error_subcode: Type.Optional(
        Type.Integer({ description: 'More specific error subcode when available', examples: [33] }),
      ),
      fbtrace_id: Type.Optional(
        Type.String({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        }),
      ),
      is_transient: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        }),
      ),
      error_user_title: Type.Optional(
        Type.String({
          description: 'User-friendly error title for display purposes',
          examples: ['Invalid Request'],
        }),
      ),
      error_user_msg: Type.Optional(
        Type.String({
          description: 'User-friendly error message for display purposes',
          examples: [
            'The message text you provided is too long. Please keep it under 140 characters.',
          ],
        }),
      ),
    }),
  },
  { ref: 'GraphAPIError_2', description: 'Standard Graph API error response' },
)

export type GraphAPIError2 = Static<typeof GraphAPIError2Schema>

export const QrCodeResponse1Schema = Type.Object(
  {
    data: Type.Array(QrCodeDetailsSchema, {
      minItems: 1,
      maxItems: 1,
      description:
        'Array containing the single QR code object (maintains consistency with collection endpoint)',
    }),
  },
  {
    ref: 'QrCodeResponse_1',
    description: 'Individual QR code response containing a single QR code in data array format',
  },
)

export type QrCodeResponse1 = Static<typeof QrCodeResponse1Schema>

export const DeleteQrCodeResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the QR code was successfully deleted',
      examples: [true],
    }),
  },
  { ref: 'DeleteQrCodeResponse', description: 'Response confirming successful QR code deletion' },
)

export type DeleteQrCodeResponse = Static<typeof DeleteQrCodeResponseSchema>

export const GraphAPIError3Schema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'Human-readable error message',
        examples: ['QR code not found'],
      }),
      type: Type.String({ description: 'Error category type', examples: ['OAuthException'] }),
      code: Type.Integer({ description: 'Numeric error code', examples: [100] }),
      error_subcode: Type.Optional(
        Type.Integer({ description: 'More specific error subcode when available', examples: [33] }),
      ),
      fbtrace_id: Type.Optional(
        Type.String({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        }),
      ),
      is_transient: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        }),
      ),
      error_user_title: Type.Optional(
        Type.String({
          description: 'User-friendly error title for display purposes',
          examples: ['QR Code Not Found'],
        }),
      ),
      error_user_msg: Type.Optional(
        Type.String({
          description: 'User-friendly error message for display purposes',
          examples: ["The QR code you're trying to access doesn't exist or has been deleted"],
        }),
      ),
    }),
  },
  { ref: 'GraphAPIError_3', description: 'Standard Graph API error response' },
)

export type GraphAPIError3 = Static<typeof GraphAPIError3Schema>

export const EncryptedMessageRequestSchema = Type.Object(
  {
    messaging_product: Type.Literal('whatsapp', {
      description: 'Messaging service used for the request. Use whatsapp.',
      examples: ['whatsapp'],
    }),
    encrypted_contents: Type.String({
      description:
        'JWE payload with encrypted messages structure. This should be a valid JWE token containing the encrypted message payload.',
      examples: ['eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ...'],
    }),
  },
  { ref: 'EncryptedMessageRequest', additionalProperties: false },
)

export type EncryptedMessageRequest = Static<typeof EncryptedMessageRequestSchema>

export const EncryptedMessageResponseSchema = Type.Object(
  {
    encrypted_contents: Type.String({
      description:
        'JWE payload with encrypted messages response structure. Contains the encrypted response from the WhatsApp Business API.',
      examples: ['eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ...'],
    }),
  },
  { ref: 'EncryptedMessageResponse' },
)

export type EncryptedMessageResponse = Static<typeof EncryptedMessageResponseSchema>

export const ErrorResponse2Schema = Type.Object(
  {
    error: Type.Optional(
      Type.Object({
        message: Type.Optional(
          Type.String({
            description: 'Error message describing what went wrong',
            examples: ['Invalid JWE token format'],
          }),
        ),
        type: Type.Optional(
          Type.String({ description: 'Error type', examples: ['OAuthException'] }),
        ),
        code: Type.Optional(Type.Integer({ description: 'Error code', examples: [400] })),
        error_subcode: Type.Optional(
          Type.Integer({
            description: 'Error subcode for more specific error identification',
            examples: [1234567],
          }),
        ),
      }),
    ),
  },
  { ref: 'ErrorResponse_2' },
)

export type ErrorResponse2 = Static<typeof ErrorResponse2Schema>

export const WhatsAppBusinessAppealStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('APPROVED'),
    Type.Literal('REJECTED'),
    Type.Literal('UNDER_REVIEW'),
    Type.Literal('EXPIRED'),
    Type.Literal('CANCELLED'),
  ],
  {
    ref: 'WhatsAppBusinessAppealStatus',
    description: 'Official Business Account appeal and verification status',
    examples: ['PENDING'],
  },
)

export type WhatsAppBusinessAppealStatus = Static<typeof WhatsAppBusinessAppealStatusSchema>

export const OfficialBusinessAccountStatusSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the WhatsApp Business Account phone number',
      examples: ['1234567890123456'],
    }),
    oba_status: WhatsAppBusinessAppealStatusSchema,
    status_message: Type.String({
      description: 'Human-readable message describing the current Official Business Account status',
      examples: ['Your Official Business Account application is under review'],
    }),
  },
  {
    ref: 'OfficialBusinessAccountStatus',
    description:
      'Official Business Account status information for a WhatsApp Business Account phone number',
  },
)

export type OfficialBusinessAccountStatus = Static<typeof OfficialBusinessAccountStatusSchema>

export const OfficialBusinessAccountUpdateRequestSchema = Type.Object(
  {
    business_website_url: Type.String({
      format: 'uri',
      description: 'Official business website URL',
      examples: ['https://www.meta.com'],
    }),
    primary_country_of_operation: Type.String({
      description: 'Primary country where the business operates',
      examples: ['US'],
    }),
    primary_language: Type.Optional(
      Type.String({ description: 'Primary language used by the business', examples: ['en_US'] }),
    ),
    parent_business_or_brand: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'Parent business or brand name',
        examples: ['Acme Corporation Ltd'],
      }),
    ),
    supporting_links: Type.Optional(
      Type.Array(Type.String({ format: 'uri' }), {
        minItems: 5,
        maxItems: 10,
        description:
          'Supporting links that demonstrate business notability (minimum 5, maximum 10)',
        examples: [
          [
            'https://www.example.com/press1',
            'https://www.example.com/press2',
            'https://www.example.com/press3',
            'https://www.example.com/press4',
            'https://www.example.com/press5',
          ],
        ],
      }),
    ),
    additional_supporting_information: Type.Optional(
      Type.String({
        maxLength: 1000,
        description: 'Additional information to support the Official Business Account application',
        examples: ['Leading provider of innovative business solutions'],
      }),
    ),
  },
  {
    ref: 'OfficialBusinessAccountUpdateRequest',
    description: 'Request payload for updating Official Business Account status',
  },
)

export type OfficialBusinessAccountUpdateRequest = Static<
  typeof OfficialBusinessAccountUpdateRequestSchema
>

export const OfficialBusinessAccountUpdateResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates if the operation was successful',
      examples: [true],
    }),
    message: Type.String({
      description: 'Human-readable message describing the result of the operation',
      examples: ['Official Business Account application submitted successfully'],
    }),
    updated_status: Type.Optional(OfficialBusinessAccountStatusSchema),
    tracking_id: Type.Optional(
      Type.String({
        description: 'Unique identifier for tracking the application/update request',
        examples: ['oba_req_1234567890abcdef'],
      }),
    ),
  },
  {
    ref: 'OfficialBusinessAccountUpdateResponse',
    description: 'Response for Official Business Account status update operation',
  },
)

export type OfficialBusinessAccountUpdateResponse = Static<
  typeof OfficialBusinessAccountUpdateResponseSchema
>

export const PhoneNumberInfoSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'The ID associated with the phone number',
        examples: ['1906385232743451'],
      }),
    ),
    display_phone_number: Type.Optional(
      Type.String({
        description: 'The string representation of the phone number',
        examples: ['+1 631-555-5555'],
      }),
    ),
    verified_name: Type.Optional(
      Type.String({
        description: 'The verified name associated with the phone number',
        examples: ["Jasper's Market"],
      }),
    ),
    quality_rating: Type.Optional(
      Type.Union(
        [Type.Literal('GREEN'), Type.Literal('YELLOW'), Type.Literal('RED'), Type.Literal('NA')],
        {
          description:
            'The quality rating of the phone number based on how messages have been received by recipients in recent days.\n- GREEN: High Quality\n- YELLOW: Medium Quality\n- RED: Low Quality\n- NA: Quality has not been determined\n',
          examples: ['GREEN'],
        },
      ),
    ),
    code_verification_status: Type.Optional(
      Type.Union([Type.Literal('VERIFIED'), Type.Literal('UNVERIFIED')], {
        description:
          'The two-step verification status for the phone number indicating whether the number has completed two-step verification.\n- VERIFIED: Phone number has completed two-step verification\n- UNVERIFIED: Two-step verification is pending or incomplete\n',
        examples: ['VERIFIED'],
      }),
    ),
    name_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('APPROVED'),
          Type.Literal('AVAILABLE_WITHOUT_REVIEW'),
          Type.Literal('DECLINED'),
          Type.Literal('EXPIRED'),
          Type.Literal('PENDING_REVIEW'),
          Type.Literal('NONE'),
        ],
        {
          description:
            'The status of a display name associated with a specific phone number.\n- APPROVED: The display name has been approved and is ready to use.\n- AVAILABLE_WITHOUT_REVIEW: The display name is ready to use without review.\n- DECLINED: The display name has not been approved.\n- EXPIRED: The display name approval has expired.\n- PENDING_REVIEW: The display name is under review.\n- NONE: No display name verification request exists.\n',
          examples: ['AVAILABLE_WITHOUT_REVIEW'],
        },
      ),
    ),
  },
  { ref: 'PhoneNumberInfo', description: 'Phone number information and status' },
)

export type PhoneNumberInfo = Static<typeof PhoneNumberInfoSchema>

export const MessageRequestSchema = Type.Object(
  {
    messaging_product: Type.Literal('whatsapp', {
      description: 'Messaging service used for the request',
      examples: ['whatsapp'],
    }),
    recipient_type: Type.Optional(
      Type.Union([Type.Literal('individual'), Type.Literal('group')], {
        description: 'Type of recipient',
        examples: ['individual'],
        default: 'individual',
      }),
    ),
    to: Type.String({
      description: "Recipient's phone number (with country code) or group ID",
      examples: ['+1234567890'],
    }),
    type: Type.Union(
      [
        Type.Literal('text'),
        Type.Literal('image'),
        Type.Literal('audio'),
        Type.Literal('video'),
        Type.Literal('document'),
        Type.Literal('location'),
        Type.Literal('contacts'),
        Type.Literal('template'),
        Type.Literal('interactive'),
        Type.Literal('reaction'),
        Type.Literal('sticker'),
      ],
      { description: 'Type of message being sent', examples: ['text'] },
    ),
    text: Type.Optional(TextMessageSchema),
    context: Type.Optional(MessageContextSchema),
  },
  { ref: 'MessageRequest', description: 'Request to send a message via WhatsApp Business API' },
)

export type MessageRequest = Static<typeof MessageRequestSchema>

export const TextMessage1Schema = Type.Object(
  {
    body: Type.String({
      maxLength: 4096,
      description: 'Text content of the message',
      examples: ['Hello, this is a test message!'],
    }),
    preview_url: Type.Optional(
      Type.Boolean({
        description: 'Whether to show URL preview',
        examples: [false],
        default: false,
      }),
    ),
  },
  { ref: 'TextMessage_1' },
)

export type TextMessage1 = Static<typeof TextMessage1Schema>

export const MessageContext1Schema = Type.Object(
  {
    message_id: Type.Optional(
      Type.String({
        description: 'ID of message being replied to',
        examples: ['wamid.HBgLMTY3NzE4NDM4NjAVAgARGBI5QTRCMEM4RjA2NzY4RTlBNAA='],
      }),
    ),
  },
  { ref: 'MessageContext_1' },
)

export type MessageContext1 = Static<typeof MessageContext1Schema>

export const CallingSettingsSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'Enable or disable calling feature',
      examples: ['enabled'],
    }),
    call_icon_visibility: Type.Optional(
      Type.Union([Type.Literal('visible'), Type.Literal('hidden')], {
        description: 'Control visibility of the call icon',
        examples: ['visible'],
      }),
    ),
  },
  { ref: 'CallingSettings' },
)

export type CallingSettings = Static<typeof CallingSettingsSchema>

export const SettingsRequestSchema = Type.Object(
  { calling: Type.Optional(CallingSettingsSchema) },
  { ref: 'SettingsRequest', description: 'Request to update phone number settings' },
)

export type SettingsRequest = Static<typeof SettingsRequestSchema>

export const RegisterRequestSchema = Type.Object(
  {
    messaging_product: Type.Literal('whatsapp', {
      description: 'Messaging service used for the request',
      examples: ['whatsapp'],
    }),
    pin: Type.String({
      pattern: '^[0-9]{6}$',
      description: '6-digit PIN for two-step verification',
      examples: ['123456'],
    }),
  },
  { ref: 'RegisterRequest' },
)

export type RegisterRequest = Static<typeof RegisterRequestSchema>

export const VerifyCodeRequestSchema = Type.Object(
  {
    code: Type.String({
      pattern: '^[0-9]{6}$',
      description: '6-digit verification code received via SMS or voice',
      examples: ['123456'],
    }),
  },
  { ref: 'VerifyCodeRequest' },
)

export type VerifyCodeRequest = Static<typeof VerifyCodeRequestSchema>

export const TwoStepVerificationRequestSchema = Type.Object(
  {
    pin: Type.String({
      pattern: '^[0-9]{6}$',
      description: '6-digit PIN for two-step verification',
      examples: ['123456'],
    }),
  },
  { ref: 'TwoStepVerificationRequest' },
)

export type TwoStepVerificationRequest = Static<typeof TwoStepVerificationRequestSchema>

export const WhatsAppBusinessAccountToNumberStatusSchema = Type.Union(
  [
    Type.Literal('CONNECTED'),
    Type.Literal('DISCONNECTED'),
    Type.Literal('PENDING'),
    Type.Literal('FLAGGED'),
    Type.Literal('RESTRICTED'),
    Type.Literal('RATE_LIMITED'),
    Type.Literal('MESSAGING_LIMIT_TIER_0'),
    Type.Literal('MESSAGING_LIMIT_TIER_1'),
    Type.Literal('MESSAGING_LIMIT_TIER_2'),
    Type.Literal('MESSAGING_LIMIT_TIER_3'),
    Type.Literal('MESSAGING_LIMIT_TIER_4'),
  ],
  {
    ref: 'WhatsAppBusinessAccountToNumberStatus',
    description: 'Connection status between WhatsApp Business Account and phone number',
    examples: ['CONNECTED'],
  },
)

export type WhatsAppBusinessAccountToNumberStatus = Static<
  typeof WhatsAppBusinessAccountToNumberStatusSchema
>

export const WhatsAppBusinessApiDataSchema = Type.Object(
  {
    pin: Type.Optional(
      Type.String({
        description: 'Two-step verification PIN (can be empty string)',
        examples: ['123456'],
      }),
    ),
    show_security_notifications: Type.Optional(
      Type.Boolean({ description: 'Whether to show security notifications', examples: [true] }),
    ),
    notify_user_change_number: Type.Optional(
      Type.Boolean({
        description: 'Whether to notify users when changing number',
        examples: [false],
      }),
    ),
  },
  { ref: 'WhatsAppBusinessApiData', description: 'WhatsApp Business API configuration data' },
)

export type WhatsAppBusinessApiData = Static<typeof WhatsAppBusinessApiDataSchema>

export const WAAPIBusinessGlobalSearchStateStatusSchema = Type.Union(
  [Type.Literal('VISIBLE'), Type.Literal('HIDDEN')],
  {
    ref: 'WAAPIBusinessGlobalSearchStateStatus',
    description: 'Search visibility status for the WhatsApp Business Account',
    examples: ['VISIBLE'],
  },
)

export type WAAPIBusinessGlobalSearchStateStatus = Static<
  typeof WAAPIBusinessGlobalSearchStateStatusSchema
>

export const WebhookConfigurationSchema = Type.Object(
  {
    override_callback_uri: Type.String({
      format: 'uri',
      description: 'Override callback URI for webhook notifications (can be empty string)',
      examples: ['https://your-domain.com/webhook/override'],
    }),
    verify_token: Type.Optional(
      Type.String({
        description: 'Token used to verify webhook requests',
        examples: ['YOUR_VERIFY_TOKEN'],
      }),
    ),
  },
  { ref: 'WebhookConfiguration', description: 'Webhook configuration settings' },
)

export type WebhookConfiguration = Static<typeof WebhookConfigurationSchema>

export const PhoneNumberStatusUpdateRequestSchema = Type.Object(
  {
    connection_status: Type.Optional(WhatsAppBusinessAccountToNumberStatusSchema),
    webhook_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Webhook URL for receiving message notifications',
        examples: ['https://your-domain.com/webhook'],
      }),
    ),
    whatsapp_business_api_data: Type.Optional(WhatsAppBusinessApiDataSchema),
    pin: Type.Optional(
      Type.String({
        description: 'Two-step verification PIN (can be empty string)',
        examples: ['123456'],
      }),
    ),
    search_visibility: Type.Optional(WAAPIBusinessGlobalSearchStateStatusSchema),
    webhook_configuration: Type.Optional(WebhookConfigurationSchema),
    new_display_name: Type.Optional(
      Type.String({
        minLength: 2,
        maxLength: 75,
        description: 'New display name for name verification request',
        examples: ['My Business Name'],
      }),
    ),
    username: Type.Optional(
      Type.String({
        description: 'Username for the WhatsApp Business Account',
        examples: ['mybusiness'],
      }),
    ),
  },
  {
    ref: 'PhoneNumberStatusUpdateRequest',
    description: 'Request to update phone number status and configuration',
  },
)

export type PhoneNumberStatusUpdateRequest = Static<typeof PhoneNumberStatusUpdateRequestSchema>

export const ContactResponseSchema = Type.Object(
  {
    input: Type.String({ description: 'Input phone number', examples: ['+1234567890'] }),
    wa_id: Type.Optional(Type.String({ description: 'WhatsApp ID', examples: ['1234567890'] })),
  },
  { ref: 'ContactResponse' },
)

export type ContactResponse = Static<typeof ContactResponseSchema>

export const MessageResponseItemSchema = Type.Object(
  {
    id: Type.String({
      description: 'Message ID',
      examples: ['wamid.HBgLMTY3NzE4NDM4NjAVAgARGBI5QTRCMEM4RjA2NzY4RTlBNAA='],
    }),
  },
  { ref: 'MessageResponseItem' },
)

export type MessageResponseItem = Static<typeof MessageResponseItemSchema>

export const MessageResponseSchema = Type.Object(
  {
    messaging_product: Type.Literal('whatsapp', {
      description: 'Messaging service',
      examples: ['whatsapp'],
    }),
    contacts: Type.Array(ContactResponseSchema, { description: 'Contact information' }),
    messages: Type.Array(MessageResponseItemSchema, { description: 'Message information' }),
  },
  { ref: 'MessageResponse', description: 'Response from sending a message' },
)

export type MessageResponse = Static<typeof MessageResponseSchema>

export const SuccessResponseSchema = Type.Object(
  { success: Type.Boolean({ description: 'Operation success status', examples: [true] }) },
  { ref: 'SuccessResponse', description: 'Generic success response' },
)

export type SuccessResponse = Static<typeof SuccessResponseSchema>

export const GraphAPIError4Schema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'Human-readable error message',
        examples: ['Invalid parameter'],
      }),
      type: Type.String({ description: 'Error category type', examples: ['OAuthException'] }),
      code: Type.Integer({ description: 'Numeric error code', examples: [100] }),
      error_subcode: Type.Optional(
        Type.Integer({ description: 'More specific error subcode when available', examples: [33] }),
      ),
      fbtrace_id: Type.Optional(
        Type.String({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        }),
      ),
      is_transient: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        }),
      ),
    }),
  },
  { ref: 'GraphAPIError_4', description: 'Standard Graph API error response' },
)

export type GraphAPIError4 = Static<typeof GraphAPIError4Schema>

export const DeregisterResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the deregistration was successful',
      examples: [true],
    }),
  },
  {
    ref: 'DeregisterResponse',
    description: 'Response indicating successful phone number deregistration',
  },
)

export type DeregisterResponse = Static<typeof DeregisterResponseSchema>

export const GraphAPIError5Schema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'Human-readable error message',
        examples: ['Phone number is not currently linked in Facebook Hosted System'],
      }),
      type: Type.String({ description: 'Error category type', examples: ['OAuthException'] }),
      code: Type.Integer({ description: 'Numeric error code', examples: [100] }),
      error_subcode: Type.Optional(
        Type.Integer({ description: 'More specific error subcode when available', examples: [33] }),
      ),
      fbtrace_id: Type.Optional(
        Type.String({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        }),
      ),
      is_transient: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        }),
      ),
      error_user_title: Type.Optional(
        Type.String({
          description: 'User-friendly error title for display purposes',
          examples: ['Invalid Request'],
        }),
      ),
      error_user_msg: Type.Optional(
        Type.String({
          description: 'User-friendly error message for display purposes',
          examples: ['The phone number cannot be deregistered at this time'],
        }),
      ),
    }),
  },
  { ref: 'GraphAPIError_5', description: 'Standard Graph API error response' },
)

export type GraphAPIError5 = Static<typeof GraphAPIError5Schema>

export const WhatsAppMessageDeliveryStatusSchema = Type.Union(
  [
    Type.Literal('SENT'),
    Type.Literal('DELIVERED'),
    Type.Literal('READ'),
    Type.Literal('FAILED'),
    Type.Literal('DELETED'),
  ],
  {
    ref: 'WhatsAppMessageDeliveryStatus',
    description: 'Message delivery status',
    examples: ['DELIVERED'],
  },
)

export type WhatsAppMessageDeliveryStatus = Static<typeof WhatsAppMessageDeliveryStatusSchema>

export const WebhookUpdateStateSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('DELIVERED'),
    Type.Literal('FAILED'),
    Type.Literal('RETRYING'),
  ],
  {
    ref: 'WebhookUpdateState',
    description: 'State of webhook update delivery',
    examples: ['DELIVERED'],
  },
)

export type WebhookUpdateState = Static<typeof WebhookUpdateStateSchema>

export const MessageDeliveryStatusEventSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the delivery status event',
      examples: ['2345678901234567'],
    }),
    delivery_status: WhatsAppMessageDeliveryStatusSchema,
    webhook_update_state: Type.Optional(WebhookUpdateStateSchema),
    timestamp: Type.Integer({
      description: 'Unix timestamp when the delivery status event occurred',
      examples: [1640995200],
    }),
    application: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(
            Type.String({
              description: 'Application ID that processed the event',
              examples: ['9876543210987654'],
            }),
          ),
        },
        { description: 'Application information for the event' },
      ),
    ),
    webhook_uri: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Webhook URI where the event was delivered',
        examples: ['https://example.com/webhook'],
      }),
    ),
    error_description: Type.Optional(
      Type.String({
        description: 'Error description if the delivery failed',
        examples: ['Webhook endpoint returned HTTP 500'],
      }),
    ),
  },
  { ref: 'MessageDeliveryStatusEvent', description: 'Message delivery status event occurrence' },
)

export type MessageDeliveryStatusEvent = Static<typeof MessageDeliveryStatusEventSchema>

export const PaginationInfoSchema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object(
        {
          before: Type.Optional(
            Type.String({
              description: 'Cursor for the previous page of results',
              examples: ['MAZDZD'],
            }),
          ),
          after: Type.Optional(
            Type.String({
              description: 'Cursor for the next page of results',
              examples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
            }),
          ),
        },
        { description: 'Pagination cursors for navigation' },
      ),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'URL for the previous page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/message_history?before=MAZDZD',
        ],
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/message_history?after=MTAxNTExOTQ1MjAwNzI5NDE=',
        ],
      }),
    ),
  },
  { ref: 'PaginationInfo', description: 'Pagination information for navigating through results' },
)

export type PaginationInfo = Static<typeof PaginationInfoSchema>

export const WhatsAppMessageHistorySchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the message history entry',
      examples: ['1234567890123456'],
    }),
    message_id: Type.String({
      description: 'WhatsApp message ID (WAMID) for the message',
      examples: ['wamid.HBgLMTY0NzM3Nzc3NzUVAgARGBI5QTNEQTA2RjdGMEY4RTRGAA=='],
    }),
    events: Type.Optional(
      Type.Object(
        {
          data: Type.Optional(
            Type.Array(MessageDeliveryStatusEventSchema, {
              description: 'Array of delivery status events',
            }),
          ),
          paging: Type.Optional(PaginationInfoSchema),
        },
        { description: 'Message delivery status events and occurrences' },
      ),
    ),
  },
  {
    ref: 'WhatsAppMessageHistory',
    description: 'WhatsApp message history entry with delivery status information',
  },
)

export type WhatsAppMessageHistory = Static<typeof WhatsAppMessageHistorySchema>

export const MessageHistoryResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(WhatsAppMessageHistorySchema, { description: 'Array of message history entries' }),
    ),
    paging: Type.Optional(PaginationInfoSchema),
  },
  {
    ref: 'MessageHistoryResponse',
    description: 'Paginated response containing message history entries',
  },
)

export type MessageHistoryResponse = Static<typeof MessageHistoryResponseSchema>

export const WhatsAppBusinessAccountBackupSchema = Type.Object(
  {
    password: Type.Optional(
      Type.String({
        description: 'Backup password for account migration',
        examples: ['YOUR_BACKUP_PASSWORD'],
      }),
    ),
    data: Type.Optional(
      Type.String({
        description: 'Encrypted backup data for account migration',
        examples: ['YOUR_BACKUP_DATA'],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessAccountBackup',
    description: 'Backup data for migrating existing WhatsApp Business accounts',
  },
)

export type WhatsAppBusinessAccountBackup = Static<typeof WhatsAppBusinessAccountBackupSchema>

export const WhatsAppDataLocalizationRegionSchema = Type.Union(
  [
    Type.Literal('AE'),
    Type.Literal('AU'),
    Type.Literal('BH'),
    Type.Literal('BR'),
    Type.Literal('CA'),
    Type.Literal('CH'),
    Type.Literal('DE'),
    Type.Literal('GB'),
    Type.Literal('ID'),
    Type.Literal('IN'),
    Type.Literal('JP'),
    Type.Literal('KR'),
    Type.Literal('SG'),
    Type.Literal('ZA'),
  ],
  {
    ref: 'WhatsAppDataLocalizationRegion',
    description: 'Data localization region for message storage (deprecated in v21+)',
    examples: ['AE'],
  },
)

export type WhatsAppDataLocalizationRegion = Static<typeof WhatsAppDataLocalizationRegionSchema>

export const WhatsAppBusinessPhoneNumberRegistrationRequestSchema = Type.Object(
  {
    messaging_product: Type.Literal('whatsapp', {
      description: "Must be 'whatsapp' to indicate WhatsApp Business messaging product",
      examples: ['whatsapp'],
    }),
    pin: Type.String({
      pattern: '^[0-9]{6}$',
      minLength: 6,
      maxLength: 6,
      description: '6-digit PIN for two-step verification setup',
      examples: ['123456'],
    }),
    backup: Type.Optional(WhatsAppBusinessAccountBackupSchema),
    data_localization_region: Type.Optional(WhatsAppDataLocalizationRegionSchema),
    meta_store_retention_minutes: Type.Optional(
      Type.Integer({
        minimum: 60,
        maximum: 60,
        description: 'Message retention period in minutes (deprecated in v21+)',
        examples: [60],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessPhoneNumberRegistrationRequest',
    description: 'Request payload for registering a WhatsApp Business phone number',
  },
)

export type WhatsAppBusinessPhoneNumberRegistrationRequest = Static<
  typeof WhatsAppBusinessPhoneNumberRegistrationRequestSchema
>

export const WhatsAppBusinessPhoneNumberRegistrationResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the registration was successful',
      examples: [true],
    }),
  },
  {
    ref: 'WhatsAppBusinessPhoneNumberRegistrationResponse',
    description: 'Response from phone number registration request',
  },
)

export type WhatsAppBusinessPhoneNumberRegistrationResponse = Static<
  typeof WhatsAppBusinessPhoneNumberRegistrationResponseSchema
>

export const GraphAPIError6Schema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'Human-readable error message',
        examples: ['Invalid parameter'],
      }),
      type: Type.String({ description: 'Error category type', examples: ['OAuthException'] }),
      code: Type.Integer({ description: 'Numeric error code', examples: [100] }),
      error_subcode: Type.Optional(
        Type.Integer({ description: 'More specific error subcode when available', examples: [33] }),
      ),
      fbtrace_id: Type.Optional(
        Type.String({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        }),
      ),
      is_transient: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        }),
      ),
      error_user_title: Type.Optional(
        Type.String({
          description: 'User-friendly error title for display purposes',
          examples: ['Registration Failed'],
        }),
      ),
      error_user_msg: Type.Optional(
        Type.String({
          description: 'User-friendly error message for display purposes',
          examples: ['Phone number registration could not be completed'],
        }),
      ),
    }),
  },
  { ref: 'GraphAPIError_6', description: 'Standard Graph API error response' },
)

export type GraphAPIError6 = Static<typeof GraphAPIError6Schema>

export const RequestCodeRequestSchema = Type.Object(
  {
    code_method: Type.Union([Type.Literal('SMS'), Type.Literal('VOICE')], {
      description: 'Method for receiving the verification code',
      examples: ['SMS'],
    }),
    language: Type.String({
      pattern: '^[a-z]{2}_[A-Z]{2}$',
      minLength: 5,
      maxLength: 5,
      description: 'Language locale for the verification message',
      examples: ['en_US'],
    }),
  },
  { ref: 'RequestCodeRequest', description: 'Request body for requesting a verification code' },
)

export type RequestCodeRequest = Static<typeof RequestCodeRequestSchema>

export const RequestCodeResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the verification code request was successful',
      examples: [true],
    }),
  },
  {
    ref: 'RequestCodeResponse',
    description: 'Response after successfully requesting a verification code',
  },
)

export type RequestCodeResponse = Static<typeof RequestCodeResponseSchema>

export const CallingSettingsRequestSchema = Type.Object(
  { calling: CallingSettingsSchema },
  { ref: 'CallingSettingsRequest' },
)

export type CallingSettingsRequest = Static<typeof CallingSettingsRequestSchema>

export const VideoSettingsSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'Enable or disable video calling',
    }),
  },
  { ref: 'VideoSettings' },
)

export type VideoSettings = Static<typeof VideoSettingsSchema>

export const SipSettingsSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'Enable or disable SIP calling',
    }),
  },
  { ref: 'SipSettings' },
)

export type SipSettings = Static<typeof SipSettingsSchema>

export const CallingSettings1Schema = Type.Object(
  {
    status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'Enable or disable calling feature',
    }),
    call_icon_visibility: Type.Optional(
      Type.Union([Type.Literal('visible'), Type.Literal('hidden')], {
        description: 'Control visibility of the call icon',
      }),
    ),
    video: Type.Optional(VideoSettingsSchema),
    sip: Type.Optional(SipSettingsSchema),
    srtp_key_exchange_protocol: Type.Optional(
      Type.Union([Type.Literal('DTLS-SRTP'), Type.Literal('SDES-SRTP')], {
        description: 'SRTP key exchange protocol',
      }),
    ),
  },
  { ref: 'CallingSettings_1' },
)

export type CallingSettings1 = Static<typeof CallingSettings1Schema>

export const UserIdentityChangeSettingsSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Enable or disable user identity change notifications' }),
  },
  { ref: 'UserIdentityChangeSettings' },
)

export type UserIdentityChangeSettings = Static<typeof UserIdentityChangeSettingsSchema>

export const UserIdentityChangeSettingsRequestSchema = Type.Object(
  { user_identity_change: UserIdentityChangeSettingsSchema },
  { ref: 'UserIdentityChangeSettingsRequest' },
)

export type UserIdentityChangeSettingsRequest = Static<
  typeof UserIdentityChangeSettingsRequestSchema
>

export const PayloadEncryptionSettingsSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'Enable or disable payload encryption',
    }),
    client_encryption_key: Type.Optional(
      Type.String({
        description:
          'Base64-encoded public key for payload encryption\n(required when enabling encryption)\n',
      }),
    ),
  },
  { ref: 'PayloadEncryptionSettings' },
)

export type PayloadEncryptionSettings = Static<typeof PayloadEncryptionSettingsSchema>

export const PayloadEncryptionSettingsRequestSchema = Type.Object(
  { payload_encryption: PayloadEncryptionSettingsSchema },
  { ref: 'PayloadEncryptionSettingsRequest' },
)

export type PayloadEncryptionSettingsRequest = Static<typeof PayloadEncryptionSettingsRequestSchema>

export const StorageConfigurationSettingsSchema = Type.Object(
  {
    enabled: Type.Boolean({ description: 'Enable or disable custom storage configuration' }),
    region: Type.Optional(Type.String({ description: 'Data storage region' })),
  },
  { ref: 'StorageConfigurationSettings' },
)

export type StorageConfigurationSettings = Static<typeof StorageConfigurationSettingsSchema>

export const StorageConfigurationSettingsRequestSchema = Type.Object(
  { storage_configuration: StorageConfigurationSettingsSchema },
  { ref: 'StorageConfigurationSettingsRequest' },
)

export type StorageConfigurationSettingsRequest = Static<
  typeof StorageConfigurationSettingsRequestSchema
>

export const CallHoursSettingsSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'Call hours feature status',
    }),
    timezone: Type.Optional(Type.String({ description: 'Timezone for call hours' })),
    day_of_week_start: Type.Optional(Type.String({ description: 'Start day of the week' })),
  },
  { ref: 'CallHoursSettings' },
)

export type CallHoursSettings = Static<typeof CallHoursSettingsSchema>

export const CallIconsSettingsSchema = Type.Object(
  {
    restrict_to_user_countries: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of countries where call icons are restricted',
      }),
    ),
  },
  { ref: 'CallIconsSettings' },
)

export type CallIconsSettings = Static<typeof CallIconsSettingsSchema>

export const SipServerInfoSchema = Type.Object(
  {
    app_id: Type.String({ description: 'Application ID for SIP server' }),
    hostname: Type.String({ description: 'SIP server hostname' }),
    port: Type.Optional(Type.Integer({ description: 'SIP server port (optional)' })),
    password: Type.Optional(
      Type.String({
        description: 'SIP password (only included when include_sip_credentials=true)',
      }),
    ),
  },
  { ref: 'SipServerInfo' },
)

export type SipServerInfo = Static<typeof SipServerInfoSchema>

export const SipSettingsResponseSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'SIP calling status',
    }),
    servers: Type.Optional(
      Type.Array(SipServerInfoSchema, { description: 'SIP server configuration' }),
    ),
  },
  { ref: 'SipSettingsResponse' },
)

export type SipSettingsResponse = Static<typeof SipSettingsResponseSchema>

export const VideoSettingsResponseSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'Video calling status',
    }),
  },
  { ref: 'VideoSettingsResponse' },
)

export type VideoSettingsResponse = Static<typeof VideoSettingsResponseSchema>

export const AudioSettingsResponseSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
        description: 'Audio calling status',
      }),
    ),
  },
  { ref: 'AudioSettingsResponse' },
)

export type AudioSettingsResponse = Static<typeof AudioSettingsResponseSchema>

export const CallingRestrictionsResponseSchema = Type.Object(
  {
    restrictions: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Optional(Type.String({ description: 'Type of restriction' })),
          expiration: Type.Optional(
            Type.Integer({ description: 'Expiration timestamp for the restriction' }),
          ),
        }),
      ),
    ),
  },
  { ref: 'CallingRestrictionsResponse' },
)

export type CallingRestrictionsResponse = Static<typeof CallingRestrictionsResponseSchema>

export const CallingSettingsResponseSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'Current calling feature status',
    }),
    call_icon_visibility: Type.Union([Type.Literal('visible'), Type.Literal('hidden')], {
      description: 'Current call icon visibility setting',
    }),
    ip_addresses: Type.Object({
      default: Type.Array(Type.String(), { description: 'Default IP addresses for calling' }),
    }),
    callback_permission_status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'Callback permission status',
    }),
    srtp_key_exchange_protocol: Type.Optional(
      Type.Union([Type.Literal('DTLS-SRTP'), Type.Literal('SDES-SRTP')], {
        description: 'SRTP key exchange protocol (optional)',
      }),
    ),
    call_hours: Type.Optional(CallHoursSettingsSchema),
    call_icons: Type.Optional(CallIconsSettingsSchema),
    sip: Type.Optional(SipSettingsResponseSchema),
    video: Type.Optional(VideoSettingsResponseSchema),
    audio: Type.Optional(AudioSettingsResponseSchema),
    restrictions: Type.Optional(CallingRestrictionsResponseSchema),
  },
  { ref: 'CallingSettingsResponse' },
)

export type CallingSettingsResponse = Static<typeof CallingSettingsResponseSchema>

export const PayloadEncryptionSettingsResponseSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('enabled'), Type.Literal('disabled')], {
      description: 'Payload encryption status',
    }),
    client_encryption_key_fingerprint: Type.Optional(
      Type.String({
        description: 'Client encryption key fingerprint (when encryption is enabled)',
      }),
    ),
    cloud_encryption_key: Type.Optional(
      Type.String({ description: 'Cloud encryption key (when encryption is enabled)' }),
    ),
  },
  { ref: 'PayloadEncryptionSettingsResponse' },
)

export type PayloadEncryptionSettingsResponse = Static<
  typeof PayloadEncryptionSettingsResponseSchema
>

export const StorageConfigurationSettingsResponseSchema = Type.Object(
  {
    status: Type.Union([Type.Literal('default'), Type.Literal('in_country_storage_enabled')], {
      description: 'Data storage configuration status',
    }),
    data_localization_region: Type.Optional(
      Type.String({ description: 'Data localization region (when in-country storage is enabled)' }),
    ),
  },
  { ref: 'StorageConfigurationSettingsResponse' },
)

export type StorageConfigurationSettingsResponse = Static<
  typeof StorageConfigurationSettingsResponseSchema
>

export const PhoneNumberSettingsResponseSchema = Type.Object(
  {
    calling: CallingSettingsResponseSchema,
    payload_encryption: Type.Optional(PayloadEncryptionSettingsResponseSchema),
    storage_configuration: StorageConfigurationSettingsResponseSchema,
  },
  { ref: 'PhoneNumberSettingsResponse' },
)

export type PhoneNumberSettingsResponse = Static<typeof PhoneNumberSettingsResponseSchema>

export const VerifyCodeRequest1Schema = Type.Object(
  {
    code: Type.String({
      pattern: '^[0-9]{6}$',
      description: 'The verification code received via SMS or voice call',
      examples: ['123456'],
    }),
  },
  {
    ref: 'VerifyCodeRequest_1',
    description: 'Request payload for phone number verification code verification',
  },
)

export type VerifyCodeRequest1 = Static<typeof VerifyCodeRequest1Schema>

export const VerifyCodeResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the verification code was successfully verified',
      examples: [true],
    }),
    id: Type.Optional(
      Type.String({
        description: 'The phone number ID that was verified',
        examples: ['1234567890123456'],
      }),
    ),
  },
  {
    ref: 'VerifyCodeResponse',
    description: 'Response from phone number verification code verification',
  },
)

export type VerifyCodeResponse = Static<typeof VerifyCodeResponseSchema>

export const GraphAPIError7Schema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'Human-readable error message',
        examples: ['Invalid verification code'],
      }),
      type: Type.String({ description: 'Error category type', examples: ['OAuthException'] }),
      code: Type.Integer({ description: 'Numeric error code', examples: [100] }),
      error_subcode: Type.Optional(
        Type.Integer({ description: 'More specific error subcode when available', examples: [33] }),
      ),
      fbtrace_id: Type.Optional(
        Type.String({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        }),
      ),
      is_transient: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        }),
      ),
      error_user_title: Type.Optional(
        Type.String({
          description: 'User-friendly error title for display purposes',
          examples: ['Verification Failed'],
        }),
      ),
      error_user_msg: Type.Optional(
        Type.String({
          description: 'User-friendly error message for display purposes',
          examples: ['The verification code you entered is invalid or has expired'],
        }),
      ),
    }),
  },
  { ref: 'GraphAPIError_7', description: 'Standard Graph API error response' },
)

export type GraphAPIError7 = Static<typeof GraphAPIError7Schema>

export const BusinessPublicKeyVerificationStatusSchema = Type.Union(
  [Type.Literal('VALID'), Type.Literal('MISMATCH')],
  {
    ref: 'BusinessPublicKeyVerificationStatus',
    description: 'Status of business public key signature verification',
    examples: ['VALID'],
  },
)

export type BusinessPublicKeyVerificationStatus = Static<
  typeof BusinessPublicKeyVerificationStatusSchema
>

export const WhatsAppBusinessEncryptionInfoSchema = Type.Object(
  {
    business_public_key: Type.String({
      description:
        'The business public key used for encrypting message payloads.\nThis key is used to encrypt data channel requests and responses.\n',
      examples: [
        '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...\n-----END PUBLIC KEY-----\n',
      ],
    }),
    business_public_key_signature_status: BusinessPublicKeyVerificationStatusSchema,
  },
  {
    ref: 'WhatsAppBusinessEncryptionInfo',
    description: 'Business encryption public key information and verification status',
  },
)

export type WhatsAppBusinessEncryptionInfo = Static<typeof WhatsAppBusinessEncryptionInfoSchema>

export const WhatsAppBusinessEncryptionUploadRequestSchema = Type.Object(
  {
    business_public_key: Type.String({
      description:
        'The business public key in PEM format to be uploaded and signed.\nMust be a valid RSA public key that will be used for payload encryption.\n',
      examples: [
        '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...\n-----END PUBLIC KEY-----\n',
      ],
    }),
  },
  {
    ref: 'WhatsAppBusinessEncryptionUploadRequest',
    description: 'Request payload for uploading business public key',
  },
)

export type WhatsAppBusinessEncryptionUploadRequest = Static<
  typeof WhatsAppBusinessEncryptionUploadRequestSchema
>

export const WhatsAppBusinessEncryptionUploadResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the public key was successfully uploaded and signed',
      examples: [true],
    }),
  },
  {
    ref: 'WhatsAppBusinessEncryptionUploadResponse',
    description: 'Response after successful public key upload',
  },
)

export type WhatsAppBusinessEncryptionUploadResponse = Static<
  typeof WhatsAppBusinessEncryptionUploadResponseSchema
>

export const GraphAPIError8Schema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'Human-readable error message',
        examples: ['Business public key is invalid'],
      }),
      type: Type.String({ description: 'Error category type', examples: ['OAuthException'] }),
      code: Type.Integer({ description: 'Numeric error code', examples: [100] }),
      error_subcode: Type.Optional(
        Type.Integer({ description: 'More specific error subcode when available', examples: [33] }),
      ),
      fbtrace_id: Type.Optional(
        Type.String({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        }),
      ),
      is_transient: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        }),
      ),
      error_user_title: Type.Optional(
        Type.String({
          description: 'User-friendly error title for display purposes',
          examples: ['Invalid Public Key'],
        }),
      ),
      error_user_msg: Type.Optional(
        Type.String({
          description: 'User-friendly error message for display purposes',
          examples: ['The provided public key format is invalid'],
        }),
      ),
    }),
  },
  { ref: 'GraphAPIError_8', description: 'Standard Graph API error response' },
)

export type GraphAPIError8 = Static<typeof GraphAPIError8Schema>

export const WhatsAppBusinessVerticalSchema = Type.Union(
  [
    Type.Literal('OTHER'),
    Type.Literal('AUTO'),
    Type.Literal('BEAUTY'),
    Type.Literal('APPAREL'),
    Type.Literal('EDU'),
    Type.Literal('ENTERTAIN'),
    Type.Literal('EVENT_PLAN'),
    Type.Literal('FINANCE'),
    Type.Literal('GROCERY'),
    Type.Literal('GOVT'),
    Type.Literal('HOTEL'),
    Type.Literal('HEALTH'),
    Type.Literal('NONPROFIT'),
    Type.Literal('PROF_SERVICES'),
    Type.Literal('RETAIL'),
    Type.Literal('TRAVEL'),
    Type.Literal('RESTAURANT'),
    Type.Literal('ALCOHOL'),
    Type.Literal('ONLINE_GAMBLING'),
    Type.Literal('PHYSICAL_GAMBLING'),
    Type.Literal('OTC_DRUGS'),
  ],
  {
    ref: 'WhatsAppBusinessVertical',
    description: 'The industry type of the business',
    examples: ['RESTAURANT'],
  },
)

export type WhatsAppBusinessVertical = Static<typeof WhatsAppBusinessVerticalSchema>

export const WhatsAppBusinessProfileSchema = Type.Object(
  {
    messaging_product: Type.Literal('whatsapp', {
      description: 'The messaging service used for the request',
      examples: ['whatsapp'],
    }),
    about: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 139,
        description: "The text to display in business profile's About section",
        examples: ['Welcome to our business! We provide excellent service.'],
      }),
    ),
    address: Type.Optional(
      Type.String({
        maxLength: 256,
        description: 'The address of the business',
        examples: ['123 Business Street, City, State 12345'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 256,
        description: 'Description of the business',
        examples: ['We are a leading provider of quality products and services.'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        maxLength: 128,
        description: 'The contact email address of the business',
        examples: ['contact@business.com'],
      }),
    ),
    profile_picture_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'URL of the business profile picture',
        examples: ['https://pps.whatsapp.net/v/profile_picture_url'],
      }),
    ),
    websites: Type.Optional(
      Type.Array(Type.String({ format: 'uri', maxLength: 256 }), {
        maxItems: 2,
        description: 'URLs associated with the business',
        examples: [['https://www.business.com', 'https://www.facebook.com/business']],
      }),
    ),
    vertical: Type.Optional(WhatsAppBusinessVerticalSchema),
  },
  {
    ref: 'WhatsAppBusinessProfile',
    description: 'WhatsApp Business Profile information and settings',
  },
)

export type WhatsAppBusinessProfile = Static<typeof WhatsAppBusinessProfileSchema>

export const WhatsAppBusinessProfileUpdateRequestSchema = Type.Object(
  {
    messaging_product: Type.Literal('whatsapp', {
      description: 'The messaging service used for the request',
      examples: ['whatsapp'],
    }),
    about: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 139,
        description: "The text to display in business profile's About section",
        examples: ['Welcome to our business! We provide excellent service.'],
      }),
    ),
    address: Type.Optional(
      Type.String({
        maxLength: 256,
        description: 'The address of the business',
        examples: ['123 Business Street, City, State 12345'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        maxLength: 256,
        description: 'Description of the business',
        examples: ['We are a leading provider of quality products and services.'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        maxLength: 128,
        description: 'The contact email address of the business',
        examples: ['contact@business.com'],
      }),
    ),
    profile_picture_handle: Type.Optional(
      Type.String({
        description: 'The handle of the profile picture generated from Resumable Upload API',
        examples: [
          '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
        ],
      }),
    ),
    websites: Type.Optional(
      Type.Array(Type.String({ format: 'uri', maxLength: 256 }), {
        maxItems: 2,
        description: 'URLs associated with the business',
        examples: [['https://www.business.com', 'https://www.facebook.com/business']],
      }),
    ),
    vertical: Type.Optional(WhatsAppBusinessVerticalSchema),
  },
  {
    ref: 'WhatsAppBusinessProfileUpdateRequest',
    description: 'Request payload for updating WhatsApp Business Profile',
  },
)

export type WhatsAppBusinessProfileUpdateRequest = Static<
  typeof WhatsAppBusinessProfileUpdateRequestSchema
>

export const WhatsAppBusinessProfileResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(Type.Object({ business_profile: Type.Optional(WhatsAppBusinessProfileSchema) }), {
        examples: [
          [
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
        ],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessProfileResponse',
    description: 'Response containing business profile information',
  },
)

export type WhatsAppBusinessProfileResponse = Static<typeof WhatsAppBusinessProfileResponseSchema>

export const WhatsAppBusinessProfileUpdateResponseSchema = Type.Object(
  {
    success: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the update was successful',
        examples: [true],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessProfileUpdateResponse',
    description: 'Response after updating business profile',
  },
)

export type WhatsAppBusinessProfileUpdateResponse = Static<
  typeof WhatsAppBusinessProfileUpdateResponseSchema
>

export const GrievanceOfficerDetailsSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'Full name of the grievance officer',
        examples: ['Chandravati P.'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'Email address for grievance officer contact',
        examples: ['chandravati@luckyshrub.com'],
      }),
    ),
    mobile_number: Type.Optional(
      Type.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        description: 'Mobile phone number for grievance officer (with country code)',
        examples: ['+913854559033'],
      }),
    ),
    landline_number: Type.Optional(
      Type.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        description: 'Landline phone number for grievance officer (with country code)',
        examples: ['+913857614343'],
      }),
    ),
  },
  {
    ref: 'GrievanceOfficerDetails',
    description: 'Contact information for the designated grievance officer',
  },
)

export type GrievanceOfficerDetails = Static<typeof GrievanceOfficerDetailsSchema>

export const CustomerCareDetailsSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'Email address for customer care contact',
        examples: ['support@luckyshrub.com'],
      }),
    ),
    mobile_number: Type.Optional(
      Type.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        description: 'Mobile phone number for customer care (with country code)',
        examples: ['+913854559033'],
      }),
    ),
    landline_number: Type.Optional(
      Type.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        description: 'Landline phone number for customer care (with country code)',
        examples: ['+913857614343'],
      }),
    ),
  },
  { ref: 'CustomerCareDetails', description: 'Contact information for customer care and support' },
)

export type CustomerCareDetails = Static<typeof CustomerCareDetailsSchema>

export const BusinessComplianceInfoSchema = Type.Object(
  {
    whatsapp_business_account_id: Type.String({
      description: 'Unique identifier for the WhatsApp Business Account',
      examples: ['1234567890123456'],
    }),
    messaging_product: Type.Optional(
      Type.Literal('whatsapp', {
        description: "Messaging product identifier, always 'whatsapp' for WhatsApp Business",
        examples: ['whatsapp'],
      }),
    ),
    entity_name: Type.Optional(
      Type.String({
        description: 'Legal name of the business entity',
        examples: ['Lucky Shrub Private Limited'],
      }),
    ),
    entity_type: Type.Optional(
      Type.String({
        description: 'Type of business entity (e.g., Partnership, Private Limited Company, etc.)',
        examples: ['Partnership'],
      }),
    ),
    entity_type_custom: Type.Optional(
      Type.String({
        description: "Custom entity type description when standard types don't apply",
        examples: ['Limited Liability Partnership'],
      }),
    ),
    is_registered: Type.Optional(
      Type.Boolean({
        description:
          'Whether the business entity is officially registered with regulatory authorities',
        examples: [true],
      }),
    ),
    grievance_officer_details: Type.Optional(GrievanceOfficerDetailsSchema),
    customer_care_details: Type.Optional(CustomerCareDetailsSchema),
  },
  {
    ref: 'BusinessComplianceInfo',
    description: 'WhatsApp Business Account compliance information and regulatory details',
  },
)

export type BusinessComplianceInfo = Static<typeof BusinessComplianceInfoSchema>

export const BusinessEntityTypeSchema = Type.Union(
  [
    Type.Literal('LIMITED_LIABILITY_PARTNERSHIP'),
    Type.Literal('SOLE_PROPRIETORSHIP'),
    Type.Literal('PARTNERSHIP'),
    Type.Literal('PUBLIC_COMPANY'),
    Type.Literal('PRIVATE_COMPANY'),
    Type.Literal('OTHER'),
  ],
  {
    ref: 'BusinessEntityType',
    description: 'Type of business entity for compliance purposes',
    examples: ['PARTNERSHIP'],
  },
)

export type BusinessEntityType = Static<typeof BusinessEntityTypeSchema>

export const GrievanceOfficerUpdateDetailsSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 128,
      description: 'Full name of the grievance officer',
      examples: ['Chandravati P.'],
    }),
    email: Type.String({
      format: 'email',
      maxLength: 128,
      description: 'Email address for grievance officer contact',
      examples: ['chandravati@luckyshrub.com'],
    }),
    mobile_number: Type.Optional(
      Type.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        maxLength: 20,
        description: 'Mobile phone number for grievance officer (with country code)',
        examples: ['+913854559033'],
      }),
    ),
    landline_number: Type.Optional(
      Type.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        maxLength: 20,
        description: 'Landline phone number for grievance officer (with country code)',
        examples: ['+913857614343'],
      }),
    ),
  },
  {
    ref: 'GrievanceOfficerUpdateDetails',
    description: 'Contact information for the designated grievance officer',
  },
)

export type GrievanceOfficerUpdateDetails = Static<typeof GrievanceOfficerUpdateDetailsSchema>

export const CustomerCareUpdateDetailsSchema = Type.Object(
  {
    email: Type.String({
      format: 'email',
      maxLength: 128,
      description: 'Email address for customer care contact',
      examples: ['support@luckyshrub.com'],
    }),
    mobile_number: Type.Optional(
      Type.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        maxLength: 20,
        description: 'Mobile phone number for customer care (with country code)',
        examples: ['+913854559033'],
      }),
    ),
    landline_number: Type.Optional(
      Type.String({
        pattern: '^\\\\+[1-9]\\\\d{1,14}$',
        maxLength: 20,
        description: 'Landline phone number for customer care (with country code)',
        examples: ['+913857614343'],
      }),
    ),
  },
  {
    ref: 'CustomerCareUpdateDetails',
    description: 'Contact information for customer care and support',
  },
)

export type CustomerCareUpdateDetails = Static<typeof CustomerCareUpdateDetailsSchema>

export const BusinessComplianceInfoUpdateRequestSchema = Type.Object(
  {
    messaging_product: Type.Literal('whatsapp', {
      description: "Messaging product identifier, must be 'whatsapp'",
      examples: ['whatsapp'],
    }),
    entity_name: Type.String({
      minLength: 2,
      maxLength: 128,
      description: 'Legal name of the business entity',
      examples: ['Lucky Shrub Private Limited'],
    }),
    entity_type: BusinessEntityTypeSchema,
    entity_type_custom: Type.Optional(
      Type.String({
        maxLength: 1024,
        description:
          'Custom entity type description when entity_type is "OTHER". Required for OTHER entity type.',
        examples: ['Limited Liability Partnership'],
      }),
    ),
    is_registered: Type.Optional(
      Type.Boolean({
        description:
          'Whether the business entity is officially registered with regulatory authorities. Can only be used with "OTHER" or "PARTNERSHIP" entity types.',
        examples: [true],
      }),
    ),
    grievance_officer_details: GrievanceOfficerUpdateDetailsSchema,
    customer_care_details: CustomerCareUpdateDetailsSchema,
  },
  {
    ref: 'BusinessComplianceInfoUpdateRequest',
    description: 'Request object for updating WhatsApp Business Account compliance information',
  },
)

export type BusinessComplianceInfoUpdateRequest = Static<
  typeof BusinessComplianceInfoUpdateRequestSchema
>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'Error code' })),
    message: Type.Optional(Type.String({ description: 'Error message' })),
    title: Type.Optional(Type.String({ description: 'Error title' })),
    error_data: Type.Optional(
      Type.Object({ details: Type.Optional(Type.String({ description: 'Error details' })) }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const GroupInfoSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Group ID' })),
    messaging_product: Type.Optional(Type.String({ examples: ['whatsapp'] })),
    join_approval_mode: Type.Optional(
      Type.Union([Type.Literal('approval_required'), Type.Literal('auto_approve')], {
        description: 'Join approval mode for the group',
      }),
    ),
    subject: Type.Optional(
      Type.String({ description: 'Group subject', examples: ['Artificial Intelligence Insights'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Group description',
        examples: [
          'Explore AI developments, share knowledge, and discuss the future of artificial intelligence with fellow enthusiasts and experts.',
        ],
      }),
    ),
    suspended: Type.Optional(
      Type.Boolean({ description: 'Returns true if the group has been suspended by WhatsApp' }),
    ),
    creation_timestamp: Type.Optional(
      Type.Integer({
        description: 'UNIX timestamp in seconds at which the group was created',
        examples: [683731200],
      }),
    ),
    participants: Type.Optional(
      Type.Array(
        Type.Object({ wa_id: Type.Optional(Type.String({ description: 'WhatsApp user ID' })) }),
        { description: 'List of participants in the group' },
      ),
    ),
    total_participant_count: Type.Optional(
      Type.Integer({
        description: 'Total number of participants in the group, excluding your business',
        examples: [6],
      }),
    ),
  },
  { ref: 'GroupInfo' },
)

export type GroupInfo = Static<typeof GroupInfoSchema>

export const WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the message delivery status occurrence',
      examples: ['2345678901234567'],
    }),
    delivery_status: WhatsAppMessageDeliveryStatusSchema,
    error_description: Type.Optional(
      Type.String({
        description: 'Error description if the delivery encountered an error',
        examples: ['Message delivery failed due to invalid phone number'],
      }),
    ),
    occurrence_timestamp: Type.Integer({
      description: 'Unix timestamp when the delivery status occurrence happened',
      examples: [1640995200],
    }),
    status_timestamp: Type.Optional(
      Type.Integer({
        description: 'Unix timestamp when the status was recorded',
        examples: [1640995205],
      }),
    ),
    application: Type.Optional(ApplicationNodeSchema),
  },
  {
    ref: 'WhatsAppBusinessMessageDeliveryStatusOccurrence',
    description: 'Message delivery status occurrence with detailed event information',
  },
)

export type WhatsAppBusinessMessageDeliveryStatusOccurrence = Static<
  typeof WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema
>

export const WhatsAppMessageHistoryEventsEdgeSchema = Type.Object(
  {
    cursor: Type.Optional(
      Type.String({
        description: 'Pagination cursor for this edge',
        examples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
      }),
    ),
    node: WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema,
  },
  {
    ref: 'WhatsAppMessageHistoryEventsEdge',
    description: 'Edge containing message delivery status occurrence with pagination cursor',
  },
)

export type WhatsAppMessageHistoryEventsEdge = Static<typeof WhatsAppMessageHistoryEventsEdgeSchema>

export const WhatsAppMessageDeliveryStatus1Schema = Type.Union(
  [
    Type.Literal('ACCEPTED'),
    Type.Literal('DELIVERED'),
    Type.Literal('ERROR'),
    Type.Literal('READ'),
    Type.Literal('SENT'),
  ],
  {
    ref: 'WhatsAppMessageDeliveryStatus_1',
    description: 'Message delivery status',
    examples: ['DELIVERED'],
  },
)

export type WhatsAppMessageDeliveryStatus1 = Static<typeof WhatsAppMessageDeliveryStatus1Schema>

export const ApplicationNode1Schema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the Meta application',
        examples: ['9876543210987654'],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Name of the Meta application',
        examples: ['WhatsApp Business API Client'],
      }),
    ),
  },
  {
    ref: 'ApplicationNode_1',
    description: 'Meta application that processed the delivery status event',
  },
)

export type ApplicationNode1 = Static<typeof ApplicationNode1Schema>

export const MessageHistoryEventsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(WhatsAppMessageHistoryEventsEdgeSchema, {
        description: 'Array of message history event edges',
      }),
    ),
    paging: Type.Optional(PaginationInfoSchema),
  },
  {
    ref: 'MessageHistoryEventsResponse',
    description: 'Paginated response containing message history events',
  },
)

export type MessageHistoryEventsResponse = Static<typeof MessageHistoryEventsResponseSchema>

export const PaginationInfo1Schema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object(
        {
          before: Type.Optional(
            Type.String({
              description: 'Cursor for the previous page of results',
              examples: ['MAZDZD'],
            }),
          ),
          after: Type.Optional(
            Type.String({
              description: 'Cursor for the next page of results',
              examples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
            }),
          ),
        },
        { description: 'Pagination cursors for navigation' },
      ),
    ),
    previous: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'URL for the previous page of results',
        examples: ['https://graph.facebook.com/v23.0/1234567890123456/events?before=MAZDZD'],
      }),
    ),
    next: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/events?after=MTAxNTExOTQ1MjAwNzI5NDE=',
        ],
      }),
    ),
  },
  { ref: 'PaginationInfo_1', description: 'Pagination information for navigating through results' },
)

export type PaginationInfo1 = Static<typeof PaginationInfo1Schema>

export const WhatsAppBusinessAccountMigrationStatusSchema = Type.Union(
  [
    Type.Literal('ACCEPTED'),
    Type.Literal('COMPLETED'),
    Type.Literal('INITIATED'),
    Type.Literal('REJECTED'),
  ],
  {
    ref: 'WhatsAppBusinessAccountMigrationStatus',
    description: 'Current status of the WhatsApp Business Account migration intent',
    examples: ['INITIATED'],
  },
)

export type WhatsAppBusinessAccountMigrationStatus = Static<
  typeof WhatsAppBusinessAccountMigrationStatusSchema
>

export const WhatsAppBusinessAccountMigrationIntentSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the migration intent',
      examples: ['1234567890123456'],
    }),
    status: WhatsAppBusinessAccountMigrationStatusSchema,
  },
  {
    ref: 'WhatsAppBusinessAccountMigrationIntent',
    description: 'WhatsApp Business Account migration intent details and status',
  },
)

export type WhatsAppBusinessAccountMigrationIntent = Static<
  typeof WhatsAppBusinessAccountMigrationIntentSchema
>

export const PreVerifiedPhoneNumberValidationSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the pre-verified phone number',
        examples: ['1234567890123456'],
      }),
    ),
    country_prefix: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 999,
        description: 'Country code prefix for the phone number',
        examples: [1],
      }),
    ),
    display_phone_number: Type.Optional(
      Type.String({
        description: 'Formatted display version of the phone number',
        examples: ['+1 (555) 123-4567'],
      }),
    ),
    error_msg: Type.Optional(
      Type.String({
        description: 'Error message if validation failed',
        examples: ['Phone number format is invalid'],
      }),
    ),
    is_input_id_valid: Type.Boolean({
      description: 'Whether the provided phone number ID is valid',
      examples: [true],
    }),
  },
  {
    ref: 'PreVerifiedPhoneNumberValidation',
    description: 'Pre-verified phone number validation details and status',
  },
)

export type PreVerifiedPhoneNumberValidation = Static<typeof PreVerifiedPhoneNumberValidationSchema>

export const BusinessPartnerSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the partner business',
      examples: ['1234567890123456'],
    }),
    name: Type.String({
      description: 'Name of the partner business',
      examples: ['Partner Business Solutions Inc'],
    }),
    created_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 timestamp when the business was created',
        examples: ['2023-01-15T10:30:00Z'],
      }),
    ),
    updated_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 timestamp when the business was last updated',
        examples: ['2023-06-20T14:45:30Z'],
      }),
    ),
    verification_status: Type.Optional(
      Type.Union(
        [Type.Literal('not_verified'), Type.Literal('pending'), Type.Literal('verified')],
        { description: 'Business verification status', examples: ['verified'] },
      ),
    ),
    primary_page: Type.Optional(
      Type.String({
        description: 'Primary Facebook Page ID associated with the business',
        examples: ['9876543210987654'],
      }),
    ),
    timezone_id: Type.Optional(
      Type.Integer({ description: 'Timezone identifier for the business location', examples: [1] }),
    ),
    two_factor_type: Type.Optional(
      Type.Union([Type.Literal('none'), Type.Literal('admin_required')], {
        description: 'Two-factor authentication method configured for the business',
        examples: ['admin_required'],
      }),
    ),
  },
  {
    ref: 'BusinessPartner',
    description: 'Business entity that has partner access to the pre-verified phone number',
  },
)

export type BusinessPartner = Static<typeof BusinessPartnerSchema>

export const WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema = Type.Object(
  {
    data: Type.Array(BusinessPartnerSchema, {
      description: 'List of partner businesses with access to the pre-verified phone number',
    }),
    paging: Type.Optional(CursorPagingSchema),
  },
  {
    ref: 'WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponse',
    description: 'Response containing partner businesses for a pre-verified phone number',
  },
)

export type WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponse = Static<
  typeof WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema
>

export const CursorPaging5Schema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object({
        before: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the start of the page of data that has been returned',
            examples: ['MAZDZD'],
          }),
        ),
        after: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the end of the page of data that has been returned',
            examples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
          }),
        ),
      }),
    ),
    next: Type.Optional(
      Type.String({
        description: 'Graph API endpoint URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/partners?after=MTAxNTExOTQ1MjAwNzI5NDE%3D',
        ],
      }),
    ),
    previous: Type.Optional(
      Type.String({
        description: 'Graph API endpoint URL for the previous page of results',
        examples: ['https://graph.facebook.com/v23.0/1234567890123456/partners?before=MAZDZD'],
      }),
    ),
  },
  { ref: 'CursorPaging_5', description: 'Cursor-based pagination information' },
)

export type CursorPaging5 = Static<typeof CursorPaging5Schema>

export const PhoneVerificationMethodCodeSchema = Type.Union(
  [Type.Literal('SMS'), Type.Literal('VOICE')],
  {
    ref: 'PhoneVerificationMethodCode',
    description: 'Method for receiving the verification code',
    examples: ['SMS'],
  },
)

export type PhoneVerificationMethodCode = Static<typeof PhoneVerificationMethodCodeSchema>

export const RequestCodeRequest1Schema = Type.Object(
  {
    code_method: PhoneVerificationMethodCodeSchema,
    language: Type.String({
      description:
        'Language/locale code for the verification message. Must be a valid locale identifier.\nThe verification message will be sent in this language if supported.\nSupports various formats including xx_XX, xx-XX, and extended locale codes.\n',
      examples: ['en_US'],
    }),
  },
  { ref: 'RequestCodeRequest_1', description: 'Request body for requesting verification code' },
)

export type RequestCodeRequest1 = Static<typeof RequestCodeRequest1Schema>

export const RequestCodeResponse1Schema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the verification code request was successful',
      examples: [true],
    }),
  },
  {
    ref: 'RequestCodeResponse_1',
    description: 'Response after successfully requesting verification code',
  },
)

export type RequestCodeResponse1 = Static<typeof RequestCodeResponse1Schema>

export const VerifyCodeRequest2Schema = Type.Object(
  {
    code: Type.String({
      pattern: '^[0-9]+$',
      minLength: 4,
      maxLength: 8,
      description:
        'The numeric verification code received via SMS or voice call.\nThis code is provided after calling the request_code endpoint.\n',
      examples: ['123456'],
    }),
  },
  { ref: 'VerifyCodeRequest_2', description: 'Request payload for verifying OTP code' },
)

export type VerifyCodeRequest2 = Static<typeof VerifyCodeRequest2Schema>

export const VerifyCodeResponse1Schema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the code verification was successful',
      examples: [true],
    }),
  },
  { ref: 'VerifyCodeResponse_1', description: 'Response indicating successful code verification' },
)

export type VerifyCodeResponse1 = Static<typeof VerifyCodeResponse1Schema>

export const GraphAPIError9Schema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'Human-readable error message',
        examples: ['Invalid verification code'],
      }),
      type: Type.String({ description: 'Error category type', examples: ['OAuthException'] }),
      code: Type.Integer({ description: 'Numeric error code', examples: [100] }),
      error_subcode: Type.Optional(
        Type.Integer({ description: 'More specific error subcode when available', examples: [33] }),
      ),
      fbtrace_id: Type.Optional(
        Type.String({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        }),
      ),
      is_transient: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        }),
      ),
      error_user_title: Type.Optional(
        Type.String({
          description: 'User-friendly error title for display purposes',
          examples: ['Verification Failed'],
        }),
      ),
      error_user_msg: Type.Optional(
        Type.String({
          description: 'User-friendly error message for display purposes',
          examples: ['The verification code you entered is invalid or has expired'],
        }),
      ),
    }),
  },
  { ref: 'GraphAPIError_9', description: 'Standard Graph API error response' },
)

export type GraphAPIError9 = Static<typeof GraphAPIError9Schema>

export const WhatsAppBusinessSolutionAccessTokenSchema = Type.Object(
  {
    access_token: Type.String({
      description: 'Granular BISU access token for accessing customer business resources',
      examples: ['YOUR_GRANULAR_BISU_ACCESS_TOKEN'],
    }),
    expires_at: Type.Integer({
      description: 'Unix timestamp indicating when the access token expires',
      examples: [1735689600],
    }),
  },
  {
    ref: 'WhatsAppBusinessSolutionAccessToken',
    description: 'Granular BISU access token response for Multi-Partner Solution partners',
  },
)

export type WhatsAppBusinessSolutionAccessToken = Static<
  typeof WhatsAppBusinessSolutionAccessTokenSchema
>

export const WhatsAppBusinessSolution1Schema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the WhatsApp Business Solution',
      examples: ['12345678901234567'],
    }),
    name: Type.String({
      minLength: 2,
      maxLength: 75,
      description: 'Human-readable name for the solution (UGC text, 2-75 characters)',
      examples: ['Sample Business Solution Partnership'],
    }),
    status: WhatsAppBusinessSolutionStatusSchema,
    status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
    owner_permissions: Type.Optional(
      Type.Array(WhatsAppBusinessAccountPermissionTaskSchema, {
        description: 'Array of permissions granted to the solution owner',
        examples: [['MANAGE', 'DEVELOP']],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessSolution_1',
    description: 'WhatsApp Business Multi-Partner Solution object with core node fields only',
  },
)

export type WhatsAppBusinessSolution1 = Static<typeof WhatsAppBusinessSolution1Schema>

export const WhatsAppBusinessSolutionStatus1Schema = Type.Union(
  [
    Type.Literal('DRAFT'),
    Type.Literal('INITIATED'),
    Type.Literal('ACTIVE'),
    Type.Literal('REJECTED'),
    Type.Literal('DEACTIVATED'),
    Type.Literal('PENDING_DEACTIVATION'),
  ],
  {
    ref: 'WhatsAppBusinessSolutionStatus_1',
    description: 'Current status of the WhatsApp Business Solution',
    examples: ['DEACTIVATED'],
  },
)

export type WhatsAppBusinessSolutionStatus1 = Static<typeof WhatsAppBusinessSolutionStatus1Schema>

export const WhatsAppBusinessSolutionPendingStatus1Schema = Type.Union(
  [Type.Literal('PENDING_ACTIVATION'), Type.Literal('PENDING_DEACTIVATION'), Type.Literal('NONE')],
  {
    ref: 'WhatsAppBusinessSolutionPendingStatus_1',
    description: 'Status of any pending requests for the solution',
    examples: ['NONE'],
  },
)

export type WhatsAppBusinessSolutionPendingStatus1 = Static<
  typeof WhatsAppBusinessSolutionPendingStatus1Schema
>

export const GraphAPIError10Schema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'Human-readable error message',
        examples: ['Invalid solution state for deactivation acceptance'],
      }),
      type: Type.Union(
        [
          Type.Literal('OAuthException'),
          Type.Literal('GraphMethodException'),
          Type.Literal('GraphAPIException'),
        ],
        { description: 'Error type classification', examples: ['GraphMethodException'] },
      ),
      code: Type.Integer({ description: 'Numeric error code', examples: [100] }),
      error_subcode: Type.Optional(
        Type.Integer({ description: 'More specific error subcode', examples: [33] }),
      ),
      fbtrace_id: Type.Optional(
        Type.String({
          description: 'Internal trace ID for debugging',
          examples: ['FAKE_TRACE_ID_12345'],
        }),
      ),
      is_transient: Type.Optional(
        Type.Boolean({
          description: 'Whether this error might be resolved by retrying',
          examples: [false],
        }),
      ),
      error_user_title: Type.Optional(
        Type.String({
          description: 'User-friendly error title',
          examples: ['Request Cannot Be Processed'],
        }),
      ),
      error_user_msg: Type.Optional(
        Type.String({
          description: 'User-friendly error message',
          examples: ['The solution is not in a valid state to accept deactivation requests.'],
        }),
      ),
    }),
  },
  { ref: 'GraphAPIError_10', description: 'Standard Graph API error response' },
)

export type GraphAPIError10 = Static<typeof GraphAPIError10Schema>

export const WhatsAppBusinessSolutionAcceptRequestSchema = Type.Object(
  {
    partner_app_id: Type.String({
      pattern: '^[0-9]+$',
      description:
        'ID of the partner application accepting the solution invitation.\nThis must match the app ID that received the original invitation.\n',
      examples: ['9876543210987654'],
    }),
    log_session_id: Type.Optional(
      Type.String({
        description:
          'Optional session identifier for logging and debugging purposes.\nUsed to track the acceptance flow across multiple API calls.\n',
        examples: ['session_12345_accept_solution'],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessSolutionAcceptRequest',
    description: 'Request payload for accepting a Multi-Partner Solution invitation',
  },
)

export type WhatsAppBusinessSolutionAcceptRequest = Static<
  typeof WhatsAppBusinessSolutionAcceptRequestSchema
>

export const WhatsAppBusinessSolutionPartnerStatusSchema = Type.Union(
  [
    Type.Literal('DRAFT'),
    Type.Literal('INITIATED'),
    Type.Literal('NOTIFICATION_SENT'),
    Type.Literal('ACCEPTED'),
    Type.Literal('REJECTED'),
    Type.Literal('DEACTIVATED'),
  ],
  {
    ref: 'WhatsAppBusinessSolutionPartnerStatus',
    description: "Current status of the partner's participation in the Multi-Partner Solution",
    examples: ['ACCEPTED'],
  },
)

export type WhatsAppBusinessSolutionPartnerStatus = Static<
  typeof WhatsAppBusinessSolutionPartnerStatusSchema
>

export const WhatsAppBusinessSolutionAcceptResponseSchema = Type.Object(
  {
    solution_id: Type.String({
      description: 'ID of the Multi-Partner Solution that was accepted',
      examples: ['1234567890123456'],
    }),
    partner_status: WhatsAppBusinessSolutionPartnerStatusSchema,
    success: Type.Boolean({
      description: 'Indicates whether the acceptance was successful',
      examples: [true],
    }),
    message: Type.Optional(
      Type.String({
        description: 'Human-readable confirmation message',
        examples: ['Solution partnership accepted successfully'],
      }),
    ),
    update_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the acceptance was processed',
        examples: ['2024-01-15T10:30:00Z'],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessSolutionAcceptResponse',
    description: 'Successful response confirming solution acceptance',
  },
)

export type WhatsAppBusinessSolutionAcceptResponse = Static<
  typeof WhatsAppBusinessSolutionAcceptResponseSchema
>

export const WhatsAppBusinessSolution2Schema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the Multi-Partner Solution',
      examples: ['1234567890123456'],
    }),
    name: Type.String({
      minLength: 2,
      maxLength: 75,
      description: 'Human-readable name of the Multi-Partner Solution',
      examples: ['E-commerce Integration Solution'],
    }),
    status: WhatsAppBusinessSolutionStatusSchema,
    status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
    owner_app: Type.Optional(ApplicationNodeSchema),
    owner_permissions: Type.Optional(
      Type.Array(WhatsAppBusinessAccountPermissionTaskSchema, {
        description: 'List of WhatsApp Business Account permissions granted to the solution owner',
        examples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessSolution_2',
    description: 'Multi-Partner Solution details after rejecting deactivation request',
  },
)

export type WhatsAppBusinessSolution2 = Static<typeof WhatsAppBusinessSolution2Schema>

export const GraphAPIError11Schema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'Human-readable error message',
        examples: ['Invalid parameter'],
      }),
      type: Type.String({ description: 'Error type classification', examples: ['OAuthException'] }),
      code: Type.Integer({ description: 'Numeric error code', examples: [100] }),
      error_subcode: Type.Optional(
        Type.Integer({ description: 'More specific error subcode when available', examples: [33] }),
      ),
      fbtrace_id: Type.Optional(
        Type.String({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        }),
      ),
      is_transient: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        }),
      ),
      error_user_title: Type.Optional(
        Type.String({
          description: 'User-friendly error title for display purposes',
          examples: ['Permission Denied'],
        }),
      ),
      error_user_msg: Type.Optional(
        Type.String({
          description: 'User-friendly error message for display purposes',
          examples: ["Your app doesn't have permission to access this resource"],
        }),
      ),
    }),
  },
  { ref: 'GraphAPIError_11', description: 'Standard Graph API error response' },
)

export type GraphAPIError11 = Static<typeof GraphAPIError11Schema>

export const SolutionRejectRequestSchema = Type.Object(
  {
    request_type: Type.Union(
      [Type.Literal('PARTNERSHIP_REQUEST'), Type.Literal('DEACTIVATION_REQUEST')],
      { description: 'Type of request being rejected', examples: ['PARTNERSHIP_REQUEST'] },
    ),
    rejection_reason: Type.Optional(
      Type.String({
        maxLength: 500,
        description: 'Optional reason for rejecting the request',
        examples: ['Partnership terms do not align with our business requirements'],
      }),
    ),
    partner_app_id: Type.Optional(
      Type.String({
        pattern: '^[0-9]+$',
        description:
          'The app ID of the requesting partner. Required when request_type is PARTNERSHIP_REQUEST, not used for DEACTIVATION_REQUEST',
        examples: ['1234567890123456'],
      }),
    ),
  },
  {
    ref: 'SolutionRejectRequest',
    description: 'Request payload for rejecting a Multi-Partner Solution request',
  },
)

export type SolutionRejectRequest = Static<typeof SolutionRejectRequestSchema>

export const SolutionRejectResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the rejection was successful',
      examples: [true],
    }),
    solution_id: Type.String({
      description: 'The ID of the Multi-Partner Solution',
      examples: ['1234567890123456'],
    }),
    rejected_request_type: Type.Union(
      [Type.Literal('PARTNERSHIP_REQUEST'), Type.Literal('DEACTIVATION_REQUEST')],
      { description: 'Type of request that was rejected', examples: ['PARTNERSHIP_REQUEST'] },
    ),
    rejection_timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 timestamp when the rejection was processed',
        examples: ['2024-01-15T10:30:00Z'],
      }),
    ),
    partner_app_id: Type.Optional(
      Type.String({
        description:
          'App ID of the partner whose request was rejected (for partnership rejections)',
        examples: ['1234567890123456'],
      }),
    ),
  },
  {
    ref: 'SolutionRejectResponse',
    description: 'Successful response for solution rejection operation',
  },
)

export type SolutionRejectResponse = Static<typeof SolutionRejectResponseSchema>

export const WhatsAppBusinessSolutionDeactivationRequestSchema = Type.Object(
  {
    reason: Type.Optional(
      Type.String({
        maxLength: 500,
        description: 'Optional reason for the deactivation request',
        examples: ['Solution no longer needed for current business operations'],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessSolutionDeactivationRequest',
    description: 'Request payload for sending a Multi-Partner Solution deactivation request',
  },
)

export type WhatsAppBusinessSolutionDeactivationRequest = Static<
  typeof WhatsAppBusinessSolutionDeactivationRequestSchema
>

export const WhatsAppBusinessSolutionDeactivationResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the deactivation request was successfully submitted',
      examples: [true],
    }),
    message: Type.String({
      description: 'Human-readable message describing the result',
      examples: ['Deactivation request submitted successfully'],
    }),
    request_id: Type.Optional(
      Type.String({
        description: 'Unique identifier for tracking the deactivation request',
        examples: ['deactivation_req_1234567890'],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessSolutionDeactivationResponse',
    description: 'Successful response for deactivation request submission',
  },
)

export type WhatsAppBusinessSolutionDeactivationResponse = Static<
  typeof WhatsAppBusinessSolutionDeactivationResponseSchema
>

export const WhatsAppBusinessAccountStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('PENDING'),
    Type.Literal('RESTRICTED'),
    Type.Literal('DISABLED'),
  ],
  {
    ref: 'WhatsAppBusinessAccountStatus',
    description: 'Current status of the WhatsApp Business Account',
    examples: ['ACTIVE'],
  },
)

export type WhatsAppBusinessAccountStatus = Static<typeof WhatsAppBusinessAccountStatusSchema>

export const WhatsAppBusinessAccountPermissionSchema = Type.Union(
  [
    Type.Literal('MANAGE'),
    Type.Literal('DEVELOP'),
    Type.Literal('MANAGE_TEMPLATES'),
    Type.Literal('MANAGE_PHONE'),
    Type.Literal('VIEW_COST'),
    Type.Literal('MANAGE_EXTENSIONS'),
    Type.Literal('VIEW_PHONE_ASSETS'),
    Type.Literal('MANAGE_PHONE_ASSETS'),
    Type.Literal('VIEW_TEMPLATES'),
    Type.Literal('VIEW_INSIGHTS'),
    Type.Literal('RECEIVE_INCOMING_MESSAGES'),
    Type.Literal('MANAGE_BILLING'),
    Type.Literal('MANAGE_USERS'),
    Type.Literal('MESSAGING'),
    Type.Literal('FULL_CONTROL'),
  ],
  {
    ref: 'WhatsAppBusinessAccountPermission',
    description: 'Permission level for WhatsApp Business Account access',
    examples: ['MANAGE'],
  },
)

export type WhatsAppBusinessAccountPermission = Static<
  typeof WhatsAppBusinessAccountPermissionSchema
>

export const AssignedWhatsAppBusinessAccountSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the WhatsApp Business Account',
      examples: ['1234567890123456'],
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'Display name of the WhatsApp Business Account',
      examples: ['Business Account Name'],
    }),
    status: WhatsAppBusinessAccountStatusSchema,
    assignment_date: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when the account was assigned to the user',
        examples: ['2023-10-15T14:30:00Z'],
      }),
    ),
    permissions: Type.Optional(
      Type.Array(WhatsAppBusinessAccountPermissionSchema, {
        description: 'List of permissions granted to the user for this account',
        examples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']],
      }),
    ),
    business_id: Type.Optional(
      Type.String({
        description: 'Business ID that owns this WhatsApp Business Account',
        examples: ['9876543210987654'],
      }),
    ),
    phone_numbers: Type.Optional(
      Type.Array(PhoneNumberInfoSchema, {
        description: 'Phone numbers associated with this WhatsApp Business Account',
      }),
    ),
  },
  {
    ref: 'AssignedWhatsAppBusinessAccount',
    description: 'WhatsApp Business Account assigned to a user',
  },
)

export type AssignedWhatsAppBusinessAccount = Static<typeof AssignedWhatsAppBusinessAccountSchema>

export const PhoneNumberInfo1Schema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Phone number ID', examples: ['1234567890'] })),
    display_phone_number: Type.Optional(
      Type.String({
        description: 'Formatted phone number for display',
        examples: ['+1 (555) 123-4567'],
      }),
    ),
    verified_name: Type.Optional(
      Type.String({
        description: 'Verified business name for this phone number',
        examples: ['Business Name'],
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONNECTED'),
          Type.Literal('DISCONNECTED'),
          Type.Literal('MIGRATED'),
          Type.Literal('PENDING'),
          Type.Literal('DELETED'),
        ],
        { description: 'Status of the phone number', examples: ['CONNECTED'] },
      ),
    ),
  },
  {
    ref: 'PhoneNumberInfo_1',
    description: 'Phone number information for WhatsApp Business Account',
  },
)

export type PhoneNumberInfo1 = Static<typeof PhoneNumberInfo1Schema>

export const AssignedAccountsResponseSchema = Type.Object(
  {
    data: Type.Array(AssignedWhatsAppBusinessAccountSchema, {
      description: 'List of assigned WhatsApp Business Accounts',
    }),
    paging: Type.Optional(PagingInfoSchema),
  },
  {
    ref: 'AssignedAccountsResponse',
    description: 'Response containing assigned WhatsApp Business Accounts',
  },
)

export type AssignedAccountsResponse = Static<typeof AssignedAccountsResponseSchema>

export const PagingInfo1Schema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object({
        before: Type.Optional(Type.String({ description: 'Cursor for the previous page' })),
        after: Type.Optional(Type.String({ description: 'Cursor for the next page' })),
      }),
    ),
    next: Type.Optional(Type.String({ description: 'URL for the next page of results' })),
    previous: Type.Optional(Type.String({ description: 'URL for the previous page of results' })),
  },
  { ref: 'PagingInfo_1', description: 'Pagination information for the response' },
)

export type PagingInfo1 = Static<typeof PagingInfo1Schema>

export const WhatsAppAccountNumberStatusSchema = Type.Union(
  [
    Type.Literal('CONNECTED'),
    Type.Literal('DISCONNECTED'),
    Type.Literal('UNVERIFIED'),
    Type.Literal('PENDING'),
    Type.Literal('FLAGGED'),
    Type.Literal('RESTRICTED'),
  ],
  {
    ref: 'WhatsAppAccountNumberStatus',
    description: 'Current status of the WhatsApp Account Number',
    examples: ['CONNECTED'],
  },
)

export type WhatsAppAccountNumberStatus = Static<typeof WhatsAppAccountNumberStatusSchema>

export const WhatsAppPhoneNumberQualityRatingSchema = Type.Union(
  [Type.Literal('GREEN'), Type.Literal('YELLOW'), Type.Literal('RED'), Type.Literal('NA')],
  {
    ref: 'WhatsAppPhoneNumberQualityRating',
    description: 'Quality rating based on message delivery and user feedback',
    examples: ['GREEN'],
  },
)

export type WhatsAppPhoneNumberQualityRating = Static<typeof WhatsAppPhoneNumberQualityRatingSchema>

export const WhatsAppCodeVerificationStatusSchema = Type.Union(
  [Type.Literal('VERIFIED'), Type.Literal('UNVERIFIED')],
  {
    ref: 'WhatsAppCodeVerificationStatus',
    description: 'Two-step verification status for the phone number',
    examples: ['VERIFIED'],
  },
)

export type WhatsAppCodeVerificationStatus = Static<typeof WhatsAppCodeVerificationStatusSchema>

export const WhatsAppDisplayNameStatusSchema = Type.Union(
  [
    Type.Literal('APPROVED'),
    Type.Literal('AVAILABLE_WITHOUT_REVIEW'),
    Type.Literal('DECLINED'),
    Type.Literal('EXPIRED'),
    Type.Literal('PENDING_REVIEW'),
    Type.Literal('NONE'),
  ],
  {
    ref: 'WhatsAppDisplayNameStatus',
    description: 'Status of the display name associated with the phone number',
    examples: ['AVAILABLE_WITHOUT_REVIEW'],
  },
)

export type WhatsAppDisplayNameStatus = Static<typeof WhatsAppDisplayNameStatusSchema>

export const WhatsAppBusinessSandboxEligibilitySchema = Type.Union(
  [Type.Literal('LIVE'), Type.Literal('SANDBOX')],
  {
    ref: 'WhatsAppBusinessSandboxEligibility',
    description: 'Account mode indicating sandbox or live environment',
    examples: ['LIVE'],
  },
)

export type WhatsAppBusinessSandboxEligibility = Static<
  typeof WhatsAppBusinessSandboxEligibilitySchema
>

export const WhatsAppAccountNumberSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the WhatsApp Account Number',
      examples: ['1234567890123456'],
    }),
    display_phone_number: Type.String({
      description: 'Phone number in international format for display purposes',
      examples: ['+1 631-555-5555'],
    }),
    verified_name: Type.Optional(
      Type.String({
        description: 'Business name verified for this phone number',
        examples: ["Jasper's Market"],
      }),
    ),
    status: WhatsAppAccountNumberStatusSchema,
    quality_rating: Type.Optional(WhatsAppPhoneNumberQualityRatingSchema),
    country_code: Type.Optional(
      Type.String({ description: 'ISO 3166-1 alpha-2 country code', examples: ['US'] }),
    ),
    country_dial_code: Type.Optional(
      Type.String({ description: 'Country dialing code', examples: ['1'] }),
    ),
    code_verification_status: Type.Optional(WhatsAppCodeVerificationStatusSchema),
    name_status: Type.Optional(WhatsAppDisplayNameStatusSchema),
    messaging_limit_tier: Type.Optional(
      Type.Union(
        [
          Type.Literal('TIER_50'),
          Type.Literal('TIER_250'),
          Type.Literal('TIER_1K'),
          Type.Literal('TIER_10K'),
          Type.Literal('TIER_100K'),
          Type.Literal('TIER_UNLIMITED'),
        ],
        {
          description: 'Current messaging limit tier for the account number',
          examples: ['TIER_1K'],
        },
      ),
    ),
    account_mode: Type.Optional(WhatsAppBusinessSandboxEligibilitySchema),
    certificate: Type.Optional(
      Type.String({
        description: 'Business certificate information for the account number',
        examples: ['certificate_data_placeholder'],
      }),
    ),
    is_official_business_account: Type.Optional(
      Type.Boolean({
        description: 'Whether this is an official business account',
        examples: [false],
      }),
    ),
  },
  {
    ref: 'WhatsAppAccountNumber',
    description: 'WhatsApp Account Number details and configuration',
  },
)

export type WhatsAppAccountNumber = Static<typeof WhatsAppAccountNumberSchema>

export const BusinessNodeSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the business',
        examples: ['9876543210987654'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the business', examples: ['Example Business Inc'] }),
    ),
  },
  { ref: 'BusinessNode', description: 'Business entity associated with the user' },
)

export type BusinessNode = Static<typeof BusinessNodeSchema>

export const AssignedUserTypeSchema = Type.Union(
  [Type.Literal('BUSINESS_USER'), Type.Literal('SYSTEM_USER'), Type.Literal('PERSONAL_USER')],
  { ref: 'AssignedUserType', description: 'Type of user assignment', examples: ['BUSINESS_USER'] },
)

export type AssignedUserType = Static<typeof AssignedUserTypeSchema>

export const AssignedUserSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the assigned user',
      examples: ['1234567890123456'],
    }),
    name: Type.String({
      description: 'Display name of the assigned user',
      examples: ['John Smith'],
    }),
    business: Type.Optional(BusinessNodeSchema),
    user_type: Type.Optional(AssignedUserTypeSchema),
  },
  {
    ref: 'AssignedUser',
    description: 'User assigned to WhatsApp Business Account with permissions',
  },
)

export type AssignedUser = Static<typeof AssignedUserSchema>

export const AssignedUsersSummarySchema = Type.Object(
  {
    total_count: Type.Optional(
      Type.Integer({ description: 'Total number of assigned users', examples: [25] }),
    ),
  },
  { ref: 'AssignedUsersSummary', description: 'Summary information about assigned users' },
)

export type AssignedUsersSummary = Static<typeof AssignedUsersSummarySchema>

export const AssignedUsersResponseSchema = Type.Object(
  {
    data: Type.Array(AssignedUserSchema, { description: 'Array of assigned users' }),
    paging: Type.Optional(CursorPagingSchema),
    summary: Type.Optional(AssignedUsersSummarySchema),
  },
  {
    ref: 'AssignedUsersResponse',
    description: 'Response containing list of assigned users with pagination',
  },
)

export type AssignedUsersResponse = Static<typeof AssignedUsersResponseSchema>

export const CursorPaging6Schema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object({
        before: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the start of the page of data',
            examples: ['QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVVhF'],
          }),
        ),
        after: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the end of the page of data',
            examples: ['QVFIUjJ5M2wwdmtONVFHbDZAMVQ4OGJBQUFBQQ'],
          }),
        ),
      }),
    ),
    next: Type.Optional(
      Type.String({
        description: 'Graph API endpoint for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/assigned_users?access_token=YOUR_SYSTEM_USER_ACCESS_TOKEN&limit=25&after=QVFIUjJ5M2wwdmtONVFHbDZAMVQ4OGJBQUFBQQ',
        ],
      }),
    ),
    previous: Type.Optional(
      Type.String({
        description: 'Graph API endpoint for the previous page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/assigned_users?access_token=YOUR_SYSTEM_USER_ACCESS_TOKEN&limit=25&before=QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVVhF',
        ],
      }),
    ),
  },
  { ref: 'CursorPaging_6', description: 'Cursor-based pagination information' },
)

export type CursorPaging6 = Static<typeof CursorPaging6Schema>

export const SuccessResponse1Schema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the operation was successful',
      examples: [true],
    }),
  },
  { ref: 'SuccessResponse_1', description: 'Standard success response for write operations' },
)

export type SuccessResponse1 = Static<typeof SuccessResponse1Schema>

export const BotCommandSchema = Type.Object(
  {
    command_name: Type.String({
      pattern: '^[a-zA-Z0-9_]+$',
      maxLength: 30,
      description: 'Name of the bot command (without leading slash)',
      examples: ['help'],
    }),
    command_description: Type.String({
      maxLength: 256,
      description: 'Description of what the command does',
      examples: ['Get help with your order'],
    }),
  },
  { ref: 'BotCommand', description: 'Bot command configuration for automated responses' },
)

export type BotCommand = Static<typeof BotCommandSchema>

export const ConversationalAutomationRequestSchema = Type.Object(
  {
    enable_welcome_message: Type.Optional(
      Type.Boolean({
        description: 'Whether to enable welcome messages for new conversations',
        examples: [true],
        default: false,
      }),
    ),
    prompts: Type.Optional(
      Type.Array(
        Type.String({
          maxLength: 80,
          description: 'Individual conversation prompt text',
          examples: ['How can I help you today?'],
        }),
        {
          maxItems: 3,
          description:
            'List of conversation prompts (ice breakers) to help guide customer interactions',
          examples: [
            [
              'How can I help you today?',
              'What product are you interested in?',
              'Do you need support?',
            ],
          ],
          default: [],
        },
      ),
    ),
    commands: Type.Optional(
      Type.Array(BotCommandSchema, {
        maxItems: 30,
        description: 'List of bot commands for automated responses',
        examples: [
          [
            { command_name: 'help', command_description: 'Get help with your order' },
            { command_name: 'status', command_description: 'Check your order status' },
          ],
        ],
        default: [],
      }),
    ),
  },
  {
    ref: 'ConversationalAutomationRequest',
    description: 'Request payload for configuring conversational automation settings',
  },
)

export type ConversationalAutomationRequest = Static<typeof ConversationalAutomationRequestSchema>

export const ConversationalAutomationResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the automation configuration was successful',
      examples: [true],
    }),
  },
  {
    ref: 'ConversationalAutomationResponse',
    description: 'Response after successfully configuring conversational automation',
  },
)

export type ConversationalAutomationResponse = Static<typeof ConversationalAutomationResponseSchema>

export const BusinessRequestStatusSchema = Type.Union(
  [
    Type.Literal('APPROVE'),
    Type.Literal('DECLINE'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('EXPIRED'),
    Type.Literal('PENDING'),
    Type.Literal('CANCELED'),
    Type.Literal('INVALID'),
  ],
  {
    ref: 'BusinessRequestStatus',
    description: 'Current status of the business request',
    examples: ['IN_PROGRESS'],
  },
)

export type BusinessRequestStatus = Static<typeof BusinessRequestStatusSchema>

export const BusinessOwnedObjectOnBehalfOfRequestSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the on-behalf request',
      examples: ['1234567890123456'],
    }),
    status: BusinessRequestStatusSchema,
    business_owned_object: Type.String({
      description: 'ID of the business owned object (WhatsApp Business Account) for this request',
      examples: ['9876543210987654'],
    }),
    receiving_business: Type.Optional(BusinessNodeSchema),
    requesting_business: Type.Optional(BusinessNodeSchema),
  },
  {
    ref: 'BusinessOwnedObjectOnBehalfOfRequest',
    description: 'On-behalf request details for business owned objects',
  },
)

export type BusinessOwnedObjectOnBehalfOfRequest = Static<
  typeof BusinessOwnedObjectOnBehalfOfRequestSchema
>

export const BusinessNode1Schema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the business',
        examples: ['5678901234567890'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name of the business', examples: ['Example Business Inc'] }),
    ),
  },
  { ref: 'BusinessNode_1', description: 'Business entity information' },
)

export type BusinessNode1 = Static<typeof BusinessNode1Schema>

export const PaginationInfo2Schema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object({
        before: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the start of the page',
            examples: ['CURSOR_BEFORE_PLACEHOLDER'],
          }),
        ),
        after: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the end of the page',
            examples: ['CURSOR_AFTER_PLACEHOLDER'],
          }),
        ),
      }),
    ),
    paging: Type.Optional(
      Type.Object({
        previous: Type.Optional(
          Type.String({
            description: 'URL for the previous page of results',
            examples: [
              'https://graph.facebook.com/v23.0/1234567890123456/in_progress_onbehalf_request?before=CURSOR_BEFORE_PLACEHOLDER',
            ],
          }),
        ),
        next: Type.Optional(
          Type.String({
            description: 'URL for the next page of results',
            examples: [
              'https://graph.facebook.com/v23.0/1234567890123456/in_progress_onbehalf_request?after=CURSOR_AFTER_PLACEHOLDER',
            ],
          }),
        ),
      }),
    ),
  },
  { ref: 'PaginationInfo_2', description: 'Pagination information for cursor-based pagination' },
)

export type PaginationInfo2 = Static<typeof PaginationInfo2Schema>

export const InProgressOnBehalfRequestResponseSchema = Type.Object(
  {
    data: Type.Array(BusinessOwnedObjectOnBehalfOfRequestSchema, {
      description: 'Array of in-progress on-behalf requests',
    }),
    paging: Type.Optional(PaginationInfoSchema),
  },
  {
    ref: 'InProgressOnBehalfRequestResponse',
    description: 'Response containing in-progress on-behalf requests with pagination',
  },
)

export type InProgressOnBehalfRequestResponse = Static<
  typeof InProgressOnBehalfRequestResponseSchema
>

export const OBOMobilityIntentNodeSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the OBO Mobility Intent Node',
      examples: ['1234567890123456'],
    }),
    waba: WhatsAppBusinessAccountSchema,
    solution: WhatsAppBusinessSolutionSchema,
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('PENDING'),
          Type.Literal('ACTIVE'),
          Type.Literal('COMPLETED'),
          Type.Literal('CANCELLED'),
          Type.Literal('FAILED'),
        ],
        { description: 'Current status of the OBO mobility intent', examples: ['ACTIVE'] },
      ),
    ),
    created_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the OBO mobility intent was created (ISO 8601 format)',
        examples: ['2024-01-15T10:30:00Z'],
      }),
    ),
    updated_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the OBO mobility intent was last updated (ISO 8601 format)',
        examples: ['2024-01-15T14:45:00Z'],
      }),
    ),
  },
  {
    ref: 'OBOMobilityIntentNode',
    description: 'WhatsApp Business Account OBO Mobility Intent Node',
  },
)

export type OBOMobilityIntentNode = Static<typeof OBOMobilityIntentNodeSchema>

export const WhatsAppBusinessAccount2Schema = Type.Object(
  {
    id: Type.String({
      description: 'WhatsApp Business Account ID',
      examples: ['1234567890123456'],
    }),
    name: Type.String({ description: 'Business account name', examples: ['My Business Account'] }),
    status: Type.Optional(
      Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('PENDING')], {
        description: 'Current status of the business account',
        examples: ['ACTIVE'],
      }),
    ),
  },
  { ref: 'WhatsAppBusinessAccount_2', description: 'WhatsApp Business Account information' },
)

export type WhatsAppBusinessAccount2 = Static<typeof WhatsAppBusinessAccount2Schema>

export const WhatsAppBusinessSolution3Schema = Type.Object(
  {
    id: Type.String({ description: 'Solution ID', examples: ['2345678901234567'] }),
    name: Type.String({ description: 'Solution name', examples: ['My Business Solution'] }),
    partner_id: Type.Optional(
      Type.String({
        description: 'Partner ID associated with the solution',
        examples: ['3456789012345678'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE'), Type.Literal('PENDING')], {
        description: 'Current status of the solution',
        examples: ['ACTIVE'],
      }),
    ),
  },
  { ref: 'WhatsAppBusinessSolution_3', description: 'WhatsApp Business Solution information' },
)

export type WhatsAppBusinessSolution3 = Static<typeof WhatsAppBusinessSolution3Schema>

export const MobilityIntentTypeSchema = Type.Union(
  [
    Type.Literal('INITIATE_TRANSFER'),
    Type.Literal('CONFIRM_TRANSFER'),
    Type.Literal('CANCEL_TRANSFER'),
    Type.Literal('REQUEST_HANDOVER'),
    Type.Literal('APPROVE_HANDOVER'),
    Type.Literal('REJECT_HANDOVER'),
  ],
  {
    ref: 'MobilityIntentType',
    description: 'Type of mobility intent operation',
    examples: ['INITIATE_TRANSFER'],
  },
)

export type MobilityIntentType = Static<typeof MobilityIntentTypeSchema>

export const OBOMobilityIntentRequestSchema = Type.Object(
  {
    solution_id: Type.String({
      description: 'Unique identifier for the WhatsApp Business Solution',
      examples: ['2345678901234567'],
    }),
    intent_type: MobilityIntentTypeSchema,
    target_solution_id: Type.Optional(
      Type.String({
        description: 'Target solution ID for mobility operations (required for transfers)',
        examples: ['3456789012345678'],
      }),
    ),
    mobility_reason: Type.Optional(
      Type.String({
        maxLength: 500,
        description: 'Reason for the mobility intent',
        examples: ['Transferring account management to new solution provider'],
      }),
    ),
    scheduled_execution_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Scheduled time for mobility execution (ISO 8601 format)',
        examples: ['2024-12-01T10:00:00Z'],
      }),
    ),
    metadata: Type.Optional(
      Type.Any({
        description: 'Additional metadata for the mobility operation',
        examples: [
          {
            partner_approval_id: 'approval_123456',
            business_justification: 'Business restructuring',
          },
        ],
      }),
    ),
  },
  {
    ref: 'OBOMobilityIntentRequest',
    description: 'Request payload for OBO mobility intent operations',
  },
)

export type OBOMobilityIntentRequest = Static<typeof OBOMobilityIntentRequestSchema>

export const OBOMobilityIntentResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates if the mobility intent operation was successful',
      examples: [true],
    }),
    mobility_intent_id: Type.String({
      description: 'Unique identifier for the mobility intent request',
      examples: ['obo_mobility_123456789'],
    }),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('PENDING'),
          Type.Literal('APPROVED'),
          Type.Literal('REJECTED'),
          Type.Literal('SCHEDULED'),
          Type.Literal('IN_PROGRESS'),
          Type.Literal('COMPLETED'),
          Type.Literal('FAILED'),
        ],
        { description: 'Current status of the mobility intent', examples: ['PENDING'] },
      ),
    ),
    estimated_completion_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Estimated completion time for the mobility operation (ISO 8601 format)',
        examples: ['2024-12-01T12:00:00Z'],
      }),
    ),
    approval_required: Type.Optional(
      Type.Boolean({
        description: 'Indicates if additional approval is required for the operation',
        examples: [true],
      }),
    ),
    next_steps: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of next steps required to complete the mobility operation',
        examples: [['Await partner approval', 'Confirm transfer details']],
      }),
    ),
  },
  { ref: 'OBOMobilityIntentResponse', description: 'Response for OBO mobility intent operations' },
)

export type OBOMobilityIntentResponse = Static<typeof OBOMobilityIntentResponseSchema>

export const WhatsAppPhoneNumberStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('LINKED'),
    Type.Literal('UNLINKED'),
    Type.Literal('DELETED'),
    Type.Literal('MIGRATED'),
    Type.Literal('BANNED'),
    Type.Literal('RESTRICTED'),
  ],
  {
    ref: 'WhatsAppPhoneNumberStatus',
    description: 'Current status of the phone number in the WhatsApp Business Account',
    examples: ['PENDING'],
  },
)

export type WhatsAppPhoneNumberStatus = Static<typeof WhatsAppPhoneNumberStatusSchema>

export const WhatsAppBusinessUnifiedCertStatusSchema = Type.Union(
  [
    Type.Literal('APPROVED'),
    Type.Literal('NAME_PENDING_REVIEW'),
    Type.Literal('NAME_NOT_APPROVED'),
    Type.Literal('ACCOUNT_REVIEW_NOT_STARTED'),
    Type.Literal('LIMITED_ACCESS'),
  ],
  {
    ref: 'WhatsAppBusinessUnifiedCertStatus',
    description: 'Unified certification status combining business and name verification',
    examples: ['APPROVED'],
  },
)

export type WhatsAppBusinessUnifiedCertStatus = Static<
  typeof WhatsAppBusinessUnifiedCertStatusSchema
>

export const WhatsAppBusinessAccountHostPlatformSchema = Type.Union(
  [Type.Literal('CLOUD_API'), Type.Literal('ON_PREMISE'), Type.Literal('NOT_APPLICABLE')],
  {
    ref: 'WhatsAppBusinessAccountHostPlatform',
    description: 'Platform hosting the WhatsApp Business Account',
    examples: ['CLOUD_API'],
  },
)

export type WhatsAppBusinessAccountHostPlatform = Static<
  typeof WhatsAppBusinessAccountHostPlatformSchema
>

export const WhatsAppBusinessAccountPhoneNumberSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the phone number status record',
      examples: ['1906385232743451'],
    }),
    display_phone_number: Type.String({
      description: 'Phone number in international format for display purposes',
      examples: ['+1 631-555-5555'],
    }),
    verified_name: Type.Optional(
      Type.String({
        description: 'Business name verified for this phone number',
        examples: ["Jasper's Market"],
      }),
    ),
    status: WhatsAppPhoneNumberStatusSchema,
    quality_rating: Type.Optional(WhatsAppPhoneNumberQualityRatingSchema),
    country_code: Type.Optional(
      Type.String({ description: 'ISO 3166-1 alpha-2 country code', examples: ['US'] }),
    ),
    country_dial_code: Type.Optional(
      Type.String({ description: 'Country dialing code', examples: ['1'] }),
    ),
    code_verification_status: Type.Optional(WhatsAppCodeVerificationStatusSchema),
    unified_cert_status: Type.Optional(WhatsAppBusinessUnifiedCertStatusSchema),
    account_mode: Type.Optional(WhatsAppBusinessSandboxEligibilitySchema),
    host_platform: Type.Optional(WhatsAppBusinessAccountHostPlatformSchema),
    messaging_limit_tier: Type.Optional(
      Type.Union(
        [
          Type.Literal('TIER_50'),
          Type.Literal('TIER_250'),
          Type.Literal('TIER_1K'),
          Type.Literal('TIER_10K'),
          Type.Literal('TIER_100K'),
          Type.Literal('TIER_UNLIMITED'),
        ],
        { description: 'Current messaging limit tier for the phone number', examples: ['TIER_1K'] },
      ),
    ),
    is_official_business_account: Type.Optional(
      Type.Boolean({
        description: 'Whether this is an official business account',
        examples: [true],
      }),
    ),
    username: Type.Optional(
      Type.Union([
        Type.String({
          description: 'WhatsApp username for the business account (if available)',
          examples: ['business_username'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'WhatsAppBusinessAccountPhoneNumber',
    description: 'WhatsApp Business Account phone number details and status information',
  },
)

export type WhatsAppBusinessAccountPhoneNumber = Static<
  typeof WhatsAppBusinessAccountPhoneNumberSchema
>

export const WhatsAppPhoneNumberQualityRating1Schema = Type.Union(
  [Type.Literal('GREEN'), Type.Literal('YELLOW'), Type.Literal('RED'), Type.Literal('UNKNOWN')],
  {
    ref: 'WhatsAppPhoneNumberQualityRating_1',
    description: 'Quality rating for the phone number based on messaging patterns',
    examples: ['GREEN'],
  },
)

export type WhatsAppPhoneNumberQualityRating1 = Static<
  typeof WhatsAppPhoneNumberQualityRating1Schema
>

export const WhatsAppCodeVerificationStatus1Schema = Type.Union(
  [Type.Literal('VERIFIED'), Type.Literal('NOT_VERIFIED')],
  {
    ref: 'WhatsAppCodeVerificationStatus_1',
    description: 'Status of phone number verification code',
    examples: ['NOT_VERIFIED'],
  },
)

export type WhatsAppCodeVerificationStatus1 = Static<typeof WhatsAppCodeVerificationStatus1Schema>

export const WhatsAppBusinessSandboxEligibility1Schema = Type.Union(
  [Type.Literal('LIVE'), Type.Literal('SANDBOX')],
  {
    ref: 'WhatsAppBusinessSandboxEligibility_1',
    description: 'Account mode indicating sandbox or live environment eligibility',
    examples: ['LIVE'],
  },
)

export type WhatsAppBusinessSandboxEligibility1 = Static<
  typeof WhatsAppBusinessSandboxEligibility1Schema
>

export const WhatsAppBusinessAccountPhoneNumbersConnectionSchema = Type.Object(
  {
    data: Type.Array(WhatsAppBusinessAccountPhoneNumberSchema, {
      description: 'Array of phone number records',
    }),
    paging: Type.Optional(CursorPagingSchema),
  },
  {
    ref: 'WhatsAppBusinessAccountPhoneNumbersConnection',
    description: 'Paginated collection of WhatsApp Business Account phone numbers',
  },
)

export type WhatsAppBusinessAccountPhoneNumbersConnection = Static<
  typeof WhatsAppBusinessAccountPhoneNumbersConnectionSchema
>

export const CursorPaging7Schema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object({
        before: Type.Optional(
          Type.String({ description: 'Cursor pointing to the start of the page' }),
        ),
        after: Type.Optional(
          Type.String({ description: 'Cursor pointing to the end of the page' }),
        ),
      }),
    ),
    previous: Type.Optional(Type.String({ description: 'URL for the previous page of results' })),
    next: Type.Optional(Type.String({ description: 'URL for the next page of results' })),
  },
  { ref: 'CursorPaging_7', description: 'Cursor-based pagination information' },
)

export type CursorPaging7 = Static<typeof CursorPaging7Schema>

export const PhoneNumberCreateRequestSchema = Type.Object(
  {
    phone_number: Type.String({
      pattern: '^[1-9][0-9]{6,14}$',
      description: 'Phone number in E.164 format without the + prefix',
      examples: ['16315551000'],
    }),
    verified_name: Type.String({
      minLength: 2,
      maxLength: 75,
      description: 'Business name to be verified for this phone number',
      examples: ['My Business Name'],
    }),
    cc: Type.Optional(
      Type.String({
        pattern: '^[0-9]{1,3}$',
        description: 'Country code for the phone number',
        examples: ['1'],
      }),
    ),
    migrate_phone_number: Type.Optional(
      Type.Boolean({
        description: 'Whether this is a phone number migration from on-premises',
        default: false,
      }),
    ),
    preverified_id: Type.Optional(
      Type.String({
        description: 'Pre-verified phone number ID for BSP scenarios',
        examples: ['preverified_12345'],
      }),
    ),
  },
  {
    ref: 'PhoneNumberCreateRequest',
    description: 'Request payload for creating a new phone number registration',
  },
)

export type PhoneNumberCreateRequest = Static<typeof PhoneNumberCreateRequestSchema>

export const PhoneNumberCreateResponseSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the created phone number status record',
      examples: ['1906385232743451'],
    }),
  },
  {
    ref: 'PhoneNumberCreateResponse',
    description: 'Response after successfully creating a phone number registration',
  },
)

export type PhoneNumberCreateResponse = Static<typeof PhoneNumberCreateResponseSchema>

export const WhatsAppScheduleStatusSchema = Type.Union(
  [
    Type.Literal('ACTIVE'),
    Type.Literal('INACTIVE'),
    Type.Literal('PAUSED'),
    Type.Literal('EXPIRED'),
    Type.Literal('DRAFT'),
  ],
  {
    ref: 'WhatsAppScheduleStatus',
    description: 'Current status of the schedule',
    examples: ['ACTIVE'],
  },
)

export type WhatsAppScheduleStatus = Static<typeof WhatsAppScheduleStatusSchema>

export const WhatsAppScheduleTypeSchema = Type.Union(
  [
    Type.Literal('BUSINESS_HOURS'),
    Type.Literal('AUTOMATED_RESPONSE'),
    Type.Literal('MESSAGE_CAMPAIGN'),
    Type.Literal('MAINTENANCE_WINDOW'),
    Type.Literal('CUSTOM'),
  ],
  {
    ref: 'WhatsAppScheduleType',
    description: 'Type of schedule configuration',
    examples: ['BUSINESS_HOURS'],
  },
)

export type WhatsAppScheduleType = Static<typeof WhatsAppScheduleTypeSchema>

export const DayOfWeekSchema = Type.Union(
  [
    Type.Literal('MONDAY'),
    Type.Literal('TUESDAY'),
    Type.Literal('WEDNESDAY'),
    Type.Literal('THURSDAY'),
    Type.Literal('FRIDAY'),
    Type.Literal('SATURDAY'),
    Type.Literal('SUNDAY'),
  ],
  { ref: 'DayOfWeek', description: 'Day of the week', examples: ['MONDAY'] },
)

export type DayOfWeek = Static<typeof DayOfWeekSchema>

export const RecurrencePatternSchema = Type.Object(
  {
    frequency: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAILY'),
          Type.Literal('WEEKLY'),
          Type.Literal('MONTHLY'),
          Type.Literal('YEARLY'),
        ],
        { examples: ['WEEKLY'] },
      ),
    ),
    interval: Type.Optional(
      Type.Integer({ minimum: 1, description: 'Interval between recurrences', examples: [1] }),
    ),
    end_date: Type.Optional(
      Type.String({
        format: 'date',
        description: 'End date for the recurrence pattern',
        examples: ['2024-12-31'],
      }),
    ),
  },
  { ref: 'RecurrencePattern', description: 'Pattern for recurring schedules' },
)

export type RecurrencePattern = Static<typeof RecurrencePatternSchema>

export const WhatsAppBusinessAccountScheduleSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the schedule',
      examples: ['1234567890123456'],
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'Human-readable name for the schedule',
      examples: ['Daily Business Hours Schedule'],
    }),
    status: WhatsAppScheduleStatusSchema,
    schedule_type: WhatsAppScheduleTypeSchema,
    description: Type.Optional(
      Type.String({
        maxLength: 500,
        description: 'Optional description of the schedule purpose',
        examples: ['Automated responses during business hours'],
      }),
    ),
    start_time: Type.Optional(
      Type.String({
        format: 'time',
        description: 'Schedule start time in HH:MM format',
        examples: ['09:00'],
      }),
    ),
    end_time: Type.Optional(
      Type.String({
        format: 'time',
        description: 'Schedule end time in HH:MM format',
        examples: ['17:00'],
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description: 'Timezone identifier for the schedule',
        examples: ['America/New_York'],
      }),
    ),
    days_of_week: Type.Optional(
      Type.Array(DayOfWeekSchema, {
        description: 'Days of the week when the schedule is active',
        examples: [['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']],
      }),
    ),
    created_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 timestamp when the schedule was created',
        examples: ['2024-01-15T10:30:00Z'],
      }),
    ),
    updated_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'ISO 8601 timestamp when the schedule was last updated',
        examples: ['2024-01-20T14:45:00Z'],
      }),
    ),
    is_active: Type.Optional(
      Type.Boolean({ description: 'Whether the schedule is currently active', examples: [true] }),
    ),
    recurrence_pattern: Type.Optional(RecurrencePatternSchema),
  },
  {
    ref: 'WhatsAppBusinessAccountSchedule',
    description: 'WhatsApp Business Account schedule configuration and details',
  },
)

export type WhatsAppBusinessAccountSchedule = Static<typeof WhatsAppBusinessAccountScheduleSchema>

export const WhatsAppBusinessAccountSchedulesConnectionSchema = Type.Object(
  {
    data: Type.Array(WhatsAppBusinessAccountScheduleSchema, {
      description: 'Array of schedule records',
    }),
    paging: Type.Optional(CursorPagingSchema),
  },
  {
    ref: 'WhatsAppBusinessAccountSchedulesConnection',
    description: 'Paginated collection of WhatsApp Business Account schedules',
  },
)

export type WhatsAppBusinessAccountSchedulesConnection = Static<
  typeof WhatsAppBusinessAccountSchedulesConnectionSchema
>

export const CursorPaging8Schema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object({
        before: Type.Optional(
          Type.String({ description: 'Cursor pointing to the start of the page' }),
        ),
        after: Type.Optional(
          Type.String({ description: 'Cursor pointing to the end of the page' }),
        ),
      }),
    ),
    previous: Type.Optional(Type.String({ description: 'URL for the previous page of results' })),
    next: Type.Optional(Type.String({ description: 'URL for the next page of results' })),
  },
  { ref: 'CursorPaging_8', description: 'Cursor-based pagination information' },
)

export type CursorPaging8 = Static<typeof CursorPaging8Schema>

export const ScheduleCreateRequestSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'Human-readable name for the schedule',
      examples: ['Business Hours Schedule'],
    }),
    schedule_type: WhatsAppScheduleTypeSchema,
    description: Type.Optional(
      Type.String({
        maxLength: 500,
        description: 'Optional description of the schedule purpose',
        examples: ['Automated responses during business hours'],
      }),
    ),
    start_time: Type.String({
      format: 'time',
      description: 'Schedule start time in HH:MM format',
      examples: ['09:00'],
    }),
    end_time: Type.String({
      format: 'time',
      description: 'Schedule end time in HH:MM format',
      examples: ['17:00'],
    }),
    timezone: Type.Optional(
      Type.String({
        description: 'Timezone identifier for the schedule',
        examples: ['America/New_York'],
        default: 'UTC',
      }),
    ),
    days_of_week: Type.Optional(
      Type.Array(DayOfWeekSchema, {
        description: 'Days of the week when the schedule is active',
        examples: [['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']],
      }),
    ),
    is_active: Type.Optional(
      Type.Boolean({
        description: 'Whether the schedule should be active upon creation',
        default: true,
      }),
    ),
    recurrence_pattern: Type.Optional(RecurrencePatternSchema),
  },
  { ref: 'ScheduleCreateRequest', description: 'Request payload for creating a new schedule' },
)

export type ScheduleCreateRequest = Static<typeof ScheduleCreateRequestSchema>

export const ScheduleCreateResponseSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the created schedule',
      examples: ['1234567890123456'],
    }),
  },
  { ref: 'ScheduleCreateResponse', description: 'Response after successfully creating a schedule' },
)

export type ScheduleCreateResponse = Static<typeof ScheduleCreateResponseSchema>

export const SetOBOMobilityIntentRequestSchema = Type.Object(
  {
    waba_id: Type.String({
      pattern: '^[0-9]+$',
      description: 'WhatsApp Business Account ID for which to set OBO mobility intent',
      examples: ['1234567890123456'],
    }),
    solution_id: Type.Optional(
      Type.String({
        pattern: '^[0-9]+$',
        description: 'Unique identifier for the Multi-Partner Solution',
        examples: ['2345678901234567'],
      }),
    ),
    app_id: Type.Optional(
      Type.String({
        pattern: '^[0-9]+$',
        description: 'Application ID requesting OBO mobility intent',
        examples: ['3456789012345678'],
      }),
    ),
    actor_id: Type.Optional(
      Type.String({
        pattern: '^[0-9]+$',
        description: 'Actor ID performing the OBO mobility intent operation',
        examples: ['4567890123456789'],
      }),
    ),
    client_mutation_id: Type.Optional(
      Type.String({
        maxLength: 255,
        description: 'Client-provided mutation identifier for request tracking',
        examples: ['obo_mobility_intent_mutation_123'],
      }),
    ),
  },
  {
    ref: 'SetOBOMobilityIntentRequest',
    description: 'Request payload for setting OBO mobility intent',
  },
)

export type SetOBOMobilityIntentRequest = Static<typeof SetOBOMobilityIntentRequestSchema>

export const SetOBOMobilityIntentResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates if the OBO mobility intent was set successfully',
      examples: [true],
    }),
    intent_id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the created OBO mobility intent',
        examples: ['obo_intent_987654321'],
      }),
    ),
    client_mutation_id: Type.Optional(
      Type.String({
        description: 'Client-provided mutation identifier echoed back',
        examples: ['obo_mobility_intent_mutation_123'],
      }),
    ),
    error_msg: Type.Optional(
      Type.String({ description: 'Error message if the operation failed', examples: [null] }),
    ),
  },
  { ref: 'SetOBOMobilityIntentResponse', description: 'Response for setting OBO mobility intent' },
)

export type SetOBOMobilityIntentResponse = Static<typeof SetOBOMobilityIntentResponseSchema>

export const SolutionMigrationIntentSchema = Type.Union(
  [
    Type.Literal('INITIATE_MIGRATION'),
    Type.Literal('CANCEL_MIGRATION'),
    Type.Literal('CONFIRM_MIGRATION'),
    Type.Literal('SCHEDULE_MIGRATION'),
  ],
  {
    ref: 'SolutionMigrationIntent',
    description: 'Intent for solution migration',
    examples: ['INITIATE_MIGRATION'],
  },
)

export type SolutionMigrationIntent = Static<typeof SolutionMigrationIntentSchema>

export const SetSolutionMigrationIntentRequestSchema = Type.Object(
  {
    solution_id: Type.String({
      pattern: '^[0-9]+$',
      description: 'Unique identifier for the Multi-Partner Solution',
      examples: ['1234567890123456'],
    }),
    migration_intent: SolutionMigrationIntentSchema,
    target_solution_id: Type.Optional(
      Type.String({
        pattern: '^[0-9]+$',
        description: 'Target solution ID for migration (required for certain migration intents)',
        examples: ['2345678901234567'],
      }),
    ),
    migration_reason: Type.Optional(
      Type.String({
        maxLength: 500,
        description: 'Reason for the migration intent',
        examples: ['Migrating to new solution provider for enhanced features'],
      }),
    ),
    scheduled_migration_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Scheduled time for migration execution (ISO 8601 format)',
        examples: ['2024-12-01T10:00:00Z'],
      }),
    ),
  },
  {
    ref: 'SetSolutionMigrationIntentRequest',
    description: 'Request payload for setting solution migration intent',
  },
)

export type SetSolutionMigrationIntentRequest = Static<
  typeof SetSolutionMigrationIntentRequestSchema
>

export const SetSolutionMigrationIntentResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates if the migration intent was set successfully',
      examples: [true],
    }),
    migration_intent_id: Type.String({
      description: 'Unique identifier for the migration intent request',
      examples: ['migration_intent_123456789'],
    }),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('PENDING'),
          Type.Literal('APPROVED'),
          Type.Literal('REJECTED'),
          Type.Literal('SCHEDULED'),
        ],
        { description: 'Current status of the migration intent', examples: ['PENDING'] },
      ),
    ),
    estimated_completion_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Estimated completion time for the migration (ISO 8601 format)',
        examples: ['2024-12-01T12:00:00Z'],
      }),
    ),
  },
  {
    ref: 'SetSolutionMigrationIntentResponse',
    description: 'Response for setting solution migration intent',
  },
)

export type SetSolutionMigrationIntentResponse = Static<
  typeof SetSolutionMigrationIntentResponseSchema
>

export const SolutionsListSchema = Type.Object(
  {
    data: Type.Array(WhatsAppBusinessSolutionSchema, {
      description: 'Array of Multi-Partner Solutions associated with the WABA',
    }),
    paging: Type.Optional(PagingSchema),
  },
  { ref: 'SolutionsList', description: 'Paginated list of Multi-Partner Solutions' },
)

export type SolutionsList = Static<typeof SolutionsListSchema>

export const Paging1Schema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object({
        before: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the start of the page of data that has been returned',
            examples: ['FAKE_CURSOR_BEFORE_123ABC'],
          }),
        ),
        after: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the end of the page of data that has been returned',
            examples: ['FAKE_CURSOR_AFTER_456DEF'],
          }),
        ),
      }),
    ),
    previous: Type.Optional(
      Type.String({
        description: 'Graph API endpoint URL for the previous page of data',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/solutions?limit=25&before=FAKE_CURSOR_BEFORE_123ABC',
        ],
      }),
    ),
    next: Type.Optional(
      Type.String({
        description: 'Graph API endpoint URL for the next page of data',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/solutions?limit=25&after=FAKE_CURSOR_AFTER_456DEF',
        ],
      }),
    ),
  },
  { ref: 'Paging_1', description: 'Pagination information for cursor-based pagination' },
)

export type Paging1 = Static<typeof Paging1Schema>

export const GraphAPIError12Schema = Type.Object(
  {
    error: Type.Object({
      message: Type.String({
        description: 'Human-readable error message',
        examples: ['Invalid parameter'],
      }),
      type: Type.String({ description: 'Error category type', examples: ['OAuthException'] }),
      code: Type.Integer({ description: 'Numeric error code', examples: [100] }),
      error_subcode: Type.Optional(
        Type.Integer({ description: 'More specific error subcode when available', examples: [33] }),
      ),
      fbtrace_id: Type.Optional(
        Type.String({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['FAKE_TRACE_ID_123ABC456DEF'],
        }),
      ),
      is_transient: Type.Optional(
        Type.Boolean({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        }),
      ),
      error_user_title: Type.Optional(
        Type.String({
          description: 'User-friendly error title for display purposes',
          examples: ['Permission Denied'],
        }),
      ),
      error_user_msg: Type.Optional(
        Type.String({
          description: 'User-friendly error message for display purposes',
          examples: ["Your app doesn't have permission to access this resource"],
        }),
      ),
    }),
  },
  { ref: 'GraphAPIError_12', description: 'Standard Graph API error response' },
)

export type GraphAPIError12 = Static<typeof GraphAPIError12Schema>

export const WhatsAppBusinessApiData1Schema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the subscribed application',
      examples: ['1234567890123456'],
    }),
    name: Type.String({
      description: 'Name of the subscribed application',
      examples: ['Business Messaging App'],
    }),
    link: Type.Optional(
      Type.String({
        description: 'URL link to the application',
        examples: ['https://www.facebook.com/games/?app_id=1234567890123456'],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessApiData_1',
    description: 'Application subscription data for WhatsApp Business Account',
  },
)

export type WhatsAppBusinessApiData1 = Static<typeof WhatsAppBusinessApiData1Schema>

export const SubscribedApp1Schema = Type.Object(
  {
    whatsapp_business_api_data: WhatsAppBusinessApiDataSchema,
    override_callback_uri: Type.Optional(
      Type.String({
        description: 'Custom webhook callback URL for this subscription',
        examples: ['https://your-webhook-endpoint.com/webhook'],
      }),
    ),
  },
  { ref: 'SubscribedApp_1', description: 'Subscribed application details' },
)

export type SubscribedApp1 = Static<typeof SubscribedApp1Schema>

export const SubscribedAppsResponseSchema = Type.Object(
  { data: Type.Array(SubscribedAppSchema, { description: 'Array of subscribed applications' }) },
  {
    ref: 'SubscribedAppsResponse',
    description: 'Response containing list of subscribed applications',
  },
)

export type SubscribedAppsResponse = Static<typeof SubscribedAppsResponseSchema>

export const SubscriptionRequestSchema = Type.Object(
  {
    override_callback_uri: Type.Optional(
      Type.String({
        description: 'Custom webhook callback URL to override app default',
        examples: ['https://your-webhook-endpoint.com/webhook'],
      }),
    ),
    verify_token: Type.Optional(
      Type.String({
        description: 'Verification token for webhook security',
        examples: ['YOUR_VERIFY_TOKEN_PLACEHOLDER'],
      }),
    ),
  },
  { ref: 'SubscriptionRequest', description: 'Request body for subscribing to WABA webhooks' },
)

export type SubscriptionRequest = Static<typeof SubscriptionRequestSchema>

export const SubscriptionResponseSchema = Type.Object(
  {
    success: Type.Boolean({
      description: 'Indicates whether the subscription operation was successful',
      examples: [true],
    }),
    data: Type.Optional(
      Type.Array(SubscribedAppSchema, { description: 'Array containing subscription details' }),
    ),
  },
  { ref: 'SubscriptionResponse', description: 'Response after successful subscription operation' },
)

export type SubscriptionResponse = Static<typeof SubscriptionResponseSchema>

export const ActivityTypeSchema = Type.Union(
  [
    Type.Literal('ACCOUNT_CREATED'),
    Type.Literal('ACCOUNT_UPDATED'),
    Type.Literal('ACCOUNT_DELETED'),
    Type.Literal('PHONE_NUMBER_ADDED'),
    Type.Literal('PHONE_NUMBER_REMOVED'),
    Type.Literal('PHONE_NUMBER_VERIFIED'),
    Type.Literal('USER_ADDED'),
    Type.Literal('USER_REMOVED'),
    Type.Literal('USER_ROLE_CHANGED'),
    Type.Literal('PERMISSION_GRANTED'),
    Type.Literal('PERMISSION_REVOKED'),
    Type.Literal('TEMPLATE_CREATED'),
    Type.Literal('TEMPLATE_UPDATED'),
    Type.Literal('TEMPLATE_DELETED'),
    Type.Literal('WEBHOOK_CONFIGURED'),
    Type.Literal('API_ACCESS_GRANTED'),
    Type.Literal('API_ACCESS_REVOKED'),
    Type.Literal('BILLING_UPDATED'),
    Type.Literal('COMPLIANCE_ACTION'),
    Type.Literal('SECURITY_EVENT'),
  ],
  {
    ref: 'ActivityType',
    description: 'Type of activity performed on the WhatsApp Business Account',
    examples: ['PHONE_NUMBER_VERIFIED'],
  },
)

export type ActivityType = Static<typeof ActivityTypeSchema>

export const ActorTypeSchema = Type.Union(
  [
    Type.Literal('USER'),
    Type.Literal('SYSTEM'),
    Type.Literal('API'),
    Type.Literal('ADMIN'),
    Type.Literal('AUTOMATED_PROCESS'),
  ],
  {
    ref: 'ActorType',
    description: 'Type of entity that performed the activity',
    examples: ['USER'],
  },
)

export type ActorType = Static<typeof ActorTypeSchema>

export const WhatsAppBusinessAccountActivitySchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the activity record',
      examples: ['1234567890123456'],
    }),
    activity_type: ActivityTypeSchema,
    timestamp: Type.String({
      format: 'date-time',
      description: 'ISO 8601 timestamp when the activity occurred',
      examples: ['2023-10-15T14:30:00Z'],
    }),
    actor_type: ActorTypeSchema,
    actor_id: Type.Optional(
      Type.String({
        description: 'ID of the user or system that performed the activity',
        examples: ['9876543210987654'],
      }),
    ),
    actor_name: Type.Optional(
      Type.String({
        description: 'Name of the user or system that performed the activity',
        examples: ['John Smith'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Human-readable description of the activity',
        examples: ['Phone number configuration updated'],
      }),
    ),
    details: Type.Optional(
      Type.Any({
        description: 'Additional structured details about the activity',
        examples: [
          { phone_number: '+1234567890', previous_status: 'UNVERIFIED', new_status: 'VERIFIED' },
        ],
      }),
    ),
    ip_address: Type.Optional(
      Type.String({
        description: 'IP address from which the activity was performed (when available)',
        examples: ['192.168.1.100'],
      }),
    ),
    user_agent: Type.Optional(
      Type.String({
        description: 'User agent string from the client that performed the activity',
        examples: ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessAccountActivity',
    description: 'WhatsApp Business Account activity record',
  },
)

export type WhatsAppBusinessAccountActivity = Static<typeof WhatsAppBusinessAccountActivitySchema>

export const ActivityListSchema = Type.Object(
  {
    data: Type.Array(WhatsAppBusinessAccountActivitySchema, {
      description: 'Array of activity records',
    }),
    paging: Type.Optional(PagingSchema),
  },
  { ref: 'ActivityList', description: 'Paginated list of WhatsApp Business Account activities' },
)

export type ActivityList = Static<typeof ActivityListSchema>

export const Paging2Schema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object({
        before: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the start of the page of data',
            examples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
          }),
        ),
        after: Type.Optional(
          Type.String({
            description: 'Cursor pointing to the end of the page of data',
            examples: ['NDMyNzQyODI3OTQw'],
          }),
        ),
      }),
    ),
    previous: Type.Optional(
      Type.String({
        description: 'Graph API endpoint URL for the previous page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/activities?limit=25&before=MTAxNTExOTQ1MjAwNzI5NDE=',
        ],
      }),
    ),
    next: Type.Optional(
      Type.String({
        description: 'Graph API endpoint URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/activities?limit=25&after=NDMyNzQyODI3OTQw',
        ],
      }),
    ),
  },
  { ref: 'Paging_2', description: 'Pagination information for activity results' },
)

export type Paging2 = Static<typeof Paging2Schema>

export const WhatsAppBusinessAccountReviewStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('APPROVED'),
    Type.Literal('REJECTED'),
    Type.Literal('LIMIT_REACHED'),
  ],
  {
    ref: 'WhatsAppBusinessAccountReviewStatus',
    description: 'Review status of the WhatsApp Business Account',
    examples: ['APPROVED'],
  },
)

export type WhatsAppBusinessAccountReviewStatus = Static<
  typeof WhatsAppBusinessAccountReviewStatusSchema
>

export const WhatsAppBusinessAccountVerificationStatusSchema = Type.Union(
  [Type.Literal('VERIFIED'), Type.Literal('UNVERIFIED'), Type.Literal('PENDING')],
  {
    ref: 'WhatsAppBusinessAccountVerificationStatus',
    description: 'Business verification status of the WhatsApp Business Account',
    examples: ['VERIFIED'],
  },
)

export type WhatsAppBusinessAccountVerificationStatus = Static<
  typeof WhatsAppBusinessAccountVerificationStatusSchema
>

export const WhatsAppBusinessAccountOwnershipTypeSchema = Type.Union(
  [Type.Literal('SELF_OWNED'), Type.Literal('CLIENT_OWNED'), Type.Literal('AGENCY_OWNED')],
  {
    ref: 'WhatsAppBusinessAccountOwnershipType',
    description: 'Ownership type of the WhatsApp Business Account',
    examples: ['SELF_OWNED'],
  },
)

export type WhatsAppBusinessAccountOwnershipType = Static<
  typeof WhatsAppBusinessAccountOwnershipTypeSchema
>

export const WhatsAppBusinessAccount3Schema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the WhatsApp Business Account',
      examples: ['1234567890123456'],
    }),
    name: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'Human-readable name of the WhatsApp Business Account',
      examples: ['My Business WhatsApp Account'],
    }),
    timezone_id: Type.Optional(
      Type.String({
        description: 'Timezone identifier for the WhatsApp Business Account',
        examples: ['1'],
      }),
    ),
    message_template_namespace: Type.Optional(
      Type.String({
        description: 'Message template namespace for the WhatsApp Business Account',
        examples: ['ba30dd89_2ebd_41e4_b805_f2c05ae04cc9'],
      }),
    ),
    account_review_status: Type.Optional(WhatsAppBusinessAccountReviewStatusSchema),
    business_verification_status: Type.Optional(WhatsAppBusinessAccountVerificationStatusSchema),
    country: Type.Optional(
      Type.String({
        description: 'Country code for the WhatsApp Business Account',
        examples: ['US'],
      }),
    ),
    ownership_type: Type.Optional(WhatsAppBusinessAccountOwnershipTypeSchema),
    primary_business_location: Type.Optional(
      Type.String({
        description: 'Primary business location for the WhatsApp Business Account',
        examples: ['US'],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessAccount_3',
    description: 'WhatsApp Business Account details and configuration',
  },
)

export type WhatsAppBusinessAccount3 = Static<typeof WhatsAppBusinessAccount3Schema>

export const WhatsAppBusinessBotCommandSchema = Type.Object(
  {
    command_name: Type.String({ description: 'Name of the bot command', examples: ['help'] }),
    command_description: Type.String({
      description: 'Description of what the command does',
      examples: ['Display available commands and help information'],
    }),
  },
  {
    ref: 'WhatsAppBusinessBotCommand',
    description: 'Bot command configuration with name and description',
  },
)

export type WhatsAppBusinessBotCommand = Static<typeof WhatsAppBusinessBotCommandSchema>

export const WhatsAppBusinessBotSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the WhatsApp Business Bot',
      examples: ['1234567890123456'],
    }),
    prompts: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of bot prompts and automated responses',
        examples: [['Welcome to our service!', 'How can I help you today?']],
      }),
    ),
    commands: Type.Optional(
      Type.Array(WhatsAppBusinessBotCommandSchema, {
        description: 'List of available bot commands and their descriptions',
      }),
    ),
    enable_welcome_message: Type.Optional(
      Type.Boolean({
        description: 'Whether the welcome message is enabled for this bot',
        examples: [true],
      }),
    ),
  },
  { ref: 'WhatsAppBusinessBot', description: 'WhatsApp Business Bot configuration and details' },
)

export type WhatsAppBusinessBot = Static<typeof WhatsAppBusinessBotSchema>

export const WhatsAppBusinessProfileNodeSchema = Type.Object(
  {
    id: Type.String({
      description: 'Unique identifier for the WhatsApp Business Profile',
      examples: ['1234567890123456'],
    }),
    account_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 75,
        description: 'Name of the business account',
        examples: ['E-commerce Business Account'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description: 'Business description text',
        examples: ['Leading e-commerce platform for quality products'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        maxLength: 128,
        description: 'Contact email address of the business',
        examples: ['contact@business-example.com'],
      }),
    ),
    about: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 139,
        description: 'About section text for the business profile',
        examples: ['Quality products delivered worldwide'],
      }),
    ),
    address: Type.Optional(
      Type.String({
        maxLength: 256,
        description: 'Physical address of the business',
        examples: ['123 Business Street, Commerce City, CC 12345'],
      }),
    ),
    vertical: Type.Optional(WhatsAppBusinessVerticalSchema),
    websites: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uri',
          maxLength: 256,
          examples: ['https://www.business-example.com'],
        }),
        {
          maxItems: 2,
          description: 'List of website URLs associated with the business',
          examples: [['https://www.business-example.com', 'https://shop.business-example.com']],
        },
      ),
    ),
    profile_picture_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'URL of the business profile picture',
        examples: ['https://pps.whatsapp.net/v/profile-picture-url'],
      }),
    ),
    profile_picture_handle: Type.Optional(
      Type.String({
        description: 'Handle of the profile picture for upload operations',
        examples: [
          '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
        ],
      }),
    ),
    messaging_product: Type.Optional(
      Type.Literal('whatsapp', {
        description: 'The messaging service used',
        examples: ['whatsapp'],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessProfileNode',
    description: 'WhatsApp Business Profile node details and configuration',
  },
)

export type WhatsAppBusinessProfileNode = Static<typeof WhatsAppBusinessProfileNodeSchema>

export const WhatsAppBusinessProfileUpdateRequest1Schema = Type.Object(
  {
    messaging_product: Type.Literal('whatsapp', {
      description: 'The messaging service used for the request',
      examples: ['whatsapp'],
    }),
    account_name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 75,
        description: 'Name of the business account',
        examples: ['Updated Business Account'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 256,
        description: 'Business description text',
        examples: ['Updated business description'],
      }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        maxLength: 128,
        description: 'Contact email address of the business',
        examples: ['updated@business-example.com'],
      }),
    ),
    about: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 139,
        description: 'About section text for the business profile',
        examples: ['Updated about text'],
      }),
    ),
    address: Type.Optional(
      Type.String({
        maxLength: 256,
        description: 'Physical address of the business',
        examples: ['456 Updated Street, New City, NC 54321'],
      }),
    ),
    vertical: Type.Optional(WhatsAppBusinessVerticalSchema),
    websites: Type.Optional(
      Type.Array(
        Type.String({
          format: 'uri',
          maxLength: 256,
          examples: ['https://www.updated-business.com'],
        }),
        {
          maxItems: 2,
          description: 'List of website URLs associated with the business',
          examples: [['https://www.updated-business.com', 'https://shop.updated-business.com']],
        },
      ),
    ),
    profile_picture_handle: Type.Optional(
      Type.String({
        description: 'Handle of the profile picture generated from Resumable Upload API',
        examples: [
          '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
        ],
      }),
    ),
  },
  {
    ref: 'WhatsAppBusinessProfileUpdateRequest_1',
    description: 'Request payload for updating WhatsApp Business Profile information',
  },
)

export type WhatsAppBusinessProfileUpdateRequest1 = Static<
  typeof WhatsAppBusinessProfileUpdateRequest1Schema
>

export const WhatsAppBusinessProfileUpdateResponse1Schema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description: 'WhatsApp Business Profile ID that was updated',
        examples: ['1234567890123456'],
      }),
    ),
    success: Type.Optional(
      Type.Boolean({ description: 'Indicates if the update was successful', examples: [true] }),
    ),
  },
  {
    ref: 'WhatsAppBusinessProfileUpdateResponse_1',
    description: 'Response from updating WhatsApp Business Profile',
  },
)

export type WhatsAppBusinessProfileUpdateResponse1 = Static<
  typeof WhatsAppBusinessProfileUpdateResponse1Schema
>

export const WhatsAppBusinessVertical1Schema = Type.Union(
  [
    Type.Literal('UNDEFINED'),
    Type.Literal('OTHER'),
    Type.Literal('AUTO'),
    Type.Literal('BEAUTY'),
    Type.Literal('APPAREL'),
    Type.Literal('EDU'),
    Type.Literal('ENTERTAIN'),
    Type.Literal('EVENT_PLAN'),
    Type.Literal('FINANCE'),
    Type.Literal('GROCERY'),
    Type.Literal('GOVT'),
    Type.Literal('HOTEL'),
    Type.Literal('HEALTH'),
    Type.Literal('NONPROFIT'),
    Type.Literal('PROF_SERVICES'),
    Type.Literal('RETAIL'),
    Type.Literal('TRAVEL'),
    Type.Literal('RESTAURANT'),
    Type.Literal('NOT_A_BIZ'),
  ],
  {
    ref: 'WhatsAppBusinessVertical_1',
    description: 'Industry vertical classification for the business',
    examples: ['RETAIL'],
  },
)

export type WhatsAppBusinessVertical1 = Static<typeof WhatsAppBusinessVertical1Schema>

export const MetadataSchema = Type.Object(
  {
    display_phone_number: Type.String({
      description: 'Business display phone number.',
      examples: ['15550783881'],
    }),
    phone_number_id: Type.String({
      description: 'Business phone number ID.',
      examples: ['106540352242922'],
    }),
  },
  { ref: 'Metadata' },
)

export type Metadata = Static<typeof MetadataSchema>

export const ContactProfileSchema = Type.Object(
  {
    profile: Type.Object({
      name: Type.String({
        description: "WhatsApp user's name as it appears in their profile in the WhatsApp client.",
        examples: ['Sheena Nelson'],
      }),
    }),
    wa_id: Type.Optional(
      Type.String({
        description:
          "WhatsApp user ID. Note that a WhatsApp user's ID and phone number may not always match.",
        examples: ['16505551234'],
      }),
    ),
  },
  { ref: 'ContactProfile' },
)

export type ContactProfile = Static<typeof ContactProfileSchema>

export const ContactSharingMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Literal('contacts', { examples: ['contacts'] }),
        contacts: Type.Array(ContactObjectSchema, {
          description:
            'Array of contact objects. Many contact object properties may be omitted if the WhatsApp user chooses not to share them, or their device prevents them from being shared.',
        }),
      },
      {
        examples: [
          {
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
        ],
      },
    ),
  ],
  { ref: 'ContactSharingMessage' },
)

export type ContactSharingMessage = Static<typeof ContactSharingMessageSchema>

export const UnsupportedMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Union([Type.Literal('unsupported'), Type.Literal('unknown')], {
          examples: ['unsupported'],
        }),
        errors: Type.Array(ErrorObjectSchema),
      },
      {
        examples: [
          {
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
        ],
      },
    ),
  ],
  { ref: 'UnsupportedMessage' },
)

export type UnsupportedMessage = Static<typeof UnsupportedMessageSchema>

export const ButtonMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Literal('button', { examples: ['button'] }),
        context: Type.Object({
          from: Type.String({
            description: 'Business display phone number.',
            examples: ['15550783881'],
          }),
          id: Type.String({
            description:
              'WhatsApp message ID of the message containing the button the WhatsApp user tapped.',
            examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBJFNjk2OTMwNEZCQjhGMzUyQUYA'],
          }),
        }),
        button: Type.Object({
          payload: Type.String({
            description: 'Quick-reply button payload.',
            examples: ['Unsubscribe'],
          }),
          text: Type.String({
            description: 'Quick-reply button label text.',
            examples: ['Unsubscribe'],
          }),
        }),
      },
      {
        examples: [
          {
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
        ],
      },
    ),
  ],
  { ref: 'ButtonMessage' },
)

export type ButtonMessage = Static<typeof ButtonMessageSchema>

export const InteractiveMessageReplySchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Literal('interactive', { examples: ['interactive'] }),
        context: Type.Object({
          from: Type.String({
            description: 'Business display phone number.',
            examples: ['15550783881'],
          }),
          id: Type.String({
            description:
              'WhatsApp message ID of the message containing the interactive component the user tapped.',
            examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBJGMzEyNzhENTZDMzNGODlDRDgA'],
          }),
        }),
        interactive: Type.Object({
          type: Type.Union([Type.Literal('list_reply'), Type.Literal('button_reply')], {
            description: 'Type of interactive reply (list_reply or button_reply).',
            examples: ['list_reply'],
          }),
        }),
      },
      {
        examples: [
          {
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
        ],
      },
    ),
  ],
  { ref: 'InteractiveMessageReply' },
)

export type InteractiveMessageReply = Static<typeof InteractiveMessageReplySchema>

export const OrderMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Literal('order', { examples: ['order'] }),
        order: Type.Object({
          catalog_id: Type.String({
            description: 'Product catalog ID.',
            examples: ['194836987003835'],
          }),
          text: Type.String({ description: 'Empty string.', examples: [''] }),
          product_items: Type.Array(
            Type.Object({
              product_retailer_id: Type.String({
                description: 'Product ID.',
                examples: ['di9ozbzfi4'],
              }),
              quantity: Type.Integer({ description: 'Product quantity.', examples: [2] }),
              item_price: Type.Number({ description: 'Individual product price.', examples: [30] }),
              currency: Type.String({ description: 'Catalog currency code.', examples: ['USD'] }),
            }),
          ),
        }),
      },
      {
        examples: [
          {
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
        ],
      },
    ),
  ],
  { ref: 'OrderMessage' },
)

export type OrderMessage = Static<typeof OrderMessageSchema>

export const IncomingMessageSchema = Type.Union(
  [
    Type.Intersect([TextMessageSchema, Type.Object({ type: Type.Literal('text') })]),
    Type.Intersect([ReactionMessageSchema, Type.Object({ type: Type.Literal('reaction') })]),
    Type.Intersect([AudioMessageSchema, Type.Object({ type: Type.Literal('audio') })]),
    Type.Intersect([DocumentMessageSchema, Type.Object({ type: Type.Literal('document') })]),
    Type.Intersect([ImageMessageSchema, Type.Object({ type: Type.Literal('image') })]),
    Type.Intersect([StickerMessageSchema, Type.Object({ type: Type.Literal('sticker') })]),
    Type.Intersect([VideoMessageSchema, Type.Object({ type: Type.Literal('video') })]),
    Type.Intersect([LocationMessageSchema, Type.Object({ type: Type.Literal('location') })]),
    Type.Intersect([ContactSharingMessageSchema, Type.Object({ type: Type.Literal('contacts') })]),
    Type.Intersect([
      UnsupportedMessageSchema,
      Type.Object({ type: Type.Union([Type.Literal('unsupported'), Type.Literal('unknown')]) }),
    ]),
    Type.Intersect([ButtonMessageSchema, Type.Object({ type: Type.Literal('button') })]),
    Type.Intersect([
      InteractiveMessageReplySchema,
      Type.Object({ type: Type.Literal('interactive') }),
    ]),
    Type.Intersect([OrderMessageSchema, Type.Object({ type: Type.Literal('order') })]),
  ],
  { ref: 'IncomingMessage' },
)

export type IncomingMessage = Static<typeof IncomingMessageSchema>

export const IncomingMessageValueGeneralSchema = Type.Object(
  {
    messaging_product: Type.String({ description: "Always 'whatsapp'.", examples: ['whatsapp'] }),
    metadata: MetadataSchema,
    contacts: Type.Array(ContactProfileSchema, {
      description:
        'Array of contact profiles for the sender. Included for all non-system incoming messages.',
    }),
    messages: Type.Array(IncomingMessageSchema, {
      description: "Array of message objects. The structure varies based on the 'type' property.",
    }),
  },
  { ref: 'IncomingMessageValueGeneral' },
)

export type IncomingMessageValueGeneral = Static<typeof IncomingMessageValueGeneralSchema>

export const SystemMessageSchema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Literal('system', { examples: ['system'] }),
        system: Type.Object({
          body: Type.String({
            description: 'Description of the system change (e.g., user changed number).',
            examples: ['User Sheena Nelson changed from 16505551234 to 12195555358'],
          }),
          wa_id: Type.Optional(
            Type.String({
              description:
                "The user's WhatsApp ID. On user_changed_number messages this is the new phone number. Omitted when the user has no phone number visible to the business.",
              examples: ['12195555358'],
            }),
          ),
          type: Type.Union(
            [Type.Literal('user_changed_number'), Type.Literal('user_changed_user_id')],
            {
              description:
                "Type of system message. user_changed_number reports a change to the user's phone number and carries the new number. user_changed_user_id reports a change to the user's business-scoped user ID, with no phone number included.",
              examples: ['user_changed_number'],
            },
          ),
          user_id: Type.Optional(
            Type.String({
              description:
                "The user's current business-scoped user ID (BSUID). Omitted when business-scoped user IDs are not enabled for the business.",
              examples: ['US.13491208655302741918'],
            }),
          ),
          parent_user_id: Type.Optional(
            Type.String({
              description:
                "The user's current business-scoped user ID (BSUID) scoped to the parent business portfolio. Omitted when the business is not onboarded to parent-scoped IDs.",
              examples: ['US.ENT.506847293015824'],
            }),
          ),
          previous_user_id: Type.Optional(
            Type.String({
              description:
                'The business-scoped user ID (BSUID) the user had before the change. Omitted when the previous BSUID is unavailable.',
              examples: ['US.10230984751029384756'],
            }),
          ),
          previous_parent_user_id: Type.Optional(
            Type.String({
              description:
                'The parent-scoped business-scoped user ID (BSUID) the user had before the change. Omitted when the previous parent BSUID is unavailable.',
              examples: ['US.ENT.918273645500112'],
            }),
          ),
        }),
      },
      {
        examples: [
          {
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
        ],
      },
    ),
  ],
  { ref: 'SystemMessage' },
)

export type SystemMessage = Static<typeof SystemMessageSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const IncomingMessageValueSystemSchema = Type.Object(
  {
    messaging_product: Type.String({ description: "Always 'whatsapp'.", examples: ['whatsapp'] }),
    metadata: MetadataSchema,
    messages: Type.Array(SystemMessageSchema, {
      description: "Array containing only 'system' message objects.",
    }),
  },
  { ref: 'IncomingMessageValueSystem' },
)

export type IncomingMessageValueSystem = Static<typeof IncomingMessageValueSystemSchema>

export const ConversationOriginSchema = Type.Object(
  { type: Type.Optional(Type.String()) },
  { ref: 'ConversationOrigin' },
)

export type ConversationOrigin = Static<typeof ConversationOriginSchema>

export const ConversationSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    expiration_timestamp: Type.Optional(Type.String()),
    origin: Type.Optional(ConversationOriginSchema),
  },
  { ref: 'Conversation' },
)

export type Conversation = Static<typeof ConversationSchema>

export const PricingSchema = Type.Object(
  {
    billable: Type.Optional(Type.Boolean()),
    pricing_model: Type.Optional(Type.Union([Type.Literal('CBP'), Type.Literal('PMP')])),
    category: Type.Optional(Type.String()),
  },
  { ref: 'Pricing' },
)

export type Pricing = Static<typeof PricingSchema>

export const ErrorDataSchema = Type.Object(
  { details: Type.Optional(Type.String()) },
  { ref: 'ErrorData' },
)

export type ErrorData = Static<typeof ErrorDataSchema>

export const StatusErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    error_data: Type.Optional(ErrorDataSchema),
    href: Type.Optional(Type.String()),
  },
  { ref: 'StatusError' },
)

export type StatusError = Static<typeof StatusErrorSchema>

export const StatusesSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique WhatsApp message ID the status is associated with.' }),
    status: Type.Union([
      Type.Literal('sent'),
      Type.Literal('delivered'),
      Type.Literal('read'),
      Type.Literal('failed'),
    ]),
    timestamp: Type.String(),
    recipient_id: Type.String({ description: 'Recipeint phone number.' }),
    group_id: Type.Optional(
      Type.String({ description: 'Group ID if the message was sent to a group.' }),
    ),
    conversation: Type.Optional(ConversationSchema),
    pricing: Type.Optional(PricingSchema),
    errors: Type.Optional(Type.Array(StatusErrorSchema)),
  },
  { ref: 'Statuses' },
)

export type Statuses = Static<typeof StatusesSchema>

export const StatusMessageValueSchema = Type.Object(
  {
    messaging_product: Type.String({ description: "Always 'whatsapp'.", examples: ['whatsapp'] }),
    metadata: MetadataSchema,
    statuses: Type.Array(StatusesSchema, { description: 'Array of status objects.' }),
  },
  { ref: 'StatusMessageValue' },
)

export type StatusMessageValue = Static<typeof StatusMessageValueSchema>

export const GroupParticipantSchema = Type.Object(
  {
    input: Type.Optional(Type.String({ description: 'Input phone number or WhatsApp ID' })),
    wa_id: Type.Optional(Type.String({ description: 'WhatsApp ID of the participant' })),
  },
  { ref: 'GroupParticipant' },
)

export type GroupParticipant = Static<typeof GroupParticipantSchema>

export const GroupProfilePictureSchema = Type.Object(
  {
    mime_type: Type.Optional(Type.String({ description: 'MIME type of the profile picture' })),
    sha256: Type.Optional(Type.String({ description: 'SHA256 hash of the profile picture' })),
  },
  { ref: 'GroupProfilePicture' },
)

export type GroupProfilePicture = Static<typeof GroupProfilePictureSchema>

export const GroupsSchema = Type.Object(
  {
    timestamp: Type.Integer({ description: 'Unix timestamp of the group event' }),
    group_id: Type.String({ description: 'Unique identifier for the group' }),
    type: Type.Union(
      [
        Type.Literal('group_create'),
        Type.Literal('group_delete'),
        Type.Literal('group_settings_update'),
        Type.Literal('group_add_participants'),
        Type.Literal('group_remove_participants'),
      ],
      { description: 'Type of group event' },
    ),
    request_id: Type.String({ description: 'Unique identifier for the request' }),
    subject: Type.Optional(Type.String({ description: 'Group subject/name' })),
    description: Type.Optional(Type.String({ description: 'Group description' })),
    added_participants: Type.Optional(
      Type.Array(GroupParticipantSchema, {
        description: 'List of participants added to the group',
      }),
    ),
    removed_participants: Type.Optional(
      Type.Array(GroupParticipantSchema, {
        description: 'List of participants removed from the group',
      }),
    ),
    profile_picture: Type.Optional(GroupProfilePictureSchema),
  },
  { ref: 'Groups' },
)

export type Groups = Static<typeof GroupsSchema>

export const GroupValueSchema = Type.Object(
  {
    messaging_product: Type.String({ description: "Always 'whatsapp'.", examples: ['whatsapp'] }),
    metadata: MetadataSchema,
    groups: Type.Array(GroupsSchema, { description: 'Array of group objects.' }),
  },
  { ref: 'GroupValue' },
)

export type GroupValue = Static<typeof GroupValueSchema>

export const ChangeSchema = Type.Object(
  {
    value: Type.Union([
      IncomingMessageValueGeneralSchema,
      IncomingMessageValueSystemSchema,
      StatusMessageValueSchema,
      GroupValueSchema,
    ]),
    field: Type.Union(
      [
        Type.Literal('messages'),
        Type.Literal('group_lifecycle_update'),
        Type.Literal('group_settings_update'),
        Type.Literal('group_participant_update'),
      ],
      {
        description:
          'The field indicate to what object is the webhook related:\n- messages: the webhook is related to messages from consumer or status of message sent by business to consumer.\n- group_lifecycle_update: the webhook is related to group creation and deletion.\n- group_settings_update: the webhook is related to group settings update.\n- group_participant_update: the webhook is related to participants joining and leaving the groups.\n',
        examples: ['messages'],
      },
    ),
  },
  { ref: 'Change' },
)

export type Change = Static<typeof ChangeSchema>

export const EntrySchema = Type.Object(
  {
    id: Type.String({
      description: 'WhatsApp Business Account ID.',
      examples: ['419561257915477'],
    }),
    changes: Type.Array(ChangeSchema),
  },
  { ref: 'Entry' },
)

export type Entry = Static<typeof EntrySchema>

export const WebhookPayloadSchema = Type.Object(
  {
    object: Type.String({
      description: "Always 'whatsapp_business_account' for these webhooks.",
      examples: ['whatsapp_business_account'],
    }),
    entry: Type.Array(EntrySchema),
  },
  { ref: 'WebhookPayload' },
)

export type WebhookPayload = Static<typeof WebhookPayloadSchema>

export const BaseMessageProperties1Schema = Type.Object(
  {
    from: Type.String({
      description:
        "WhatsApp user phone number. Note that a WhatsApp user's phone number and ID may not always match.",
      examples: ['16505551234'],
    }),
    id: Type.String({
      description: 'Unique WhatsApp message ID.',
      examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTRBNjU5OUFFRTAzODEwMTQ0RgA='],
    }),
    timestamp: Type.String({
      description: 'Unix timestamp indicating when the webhook was triggered.',
      examples: ['1749416383'],
    }),
  },
  { ref: 'BaseMessageProperties_1' },
)

export type BaseMessageProperties1 = Static<typeof BaseMessageProperties1Schema>

export const ContextObjectSchema = Type.Object(
  {
    from: Type.String({ description: 'Business display phone number.', examples: ['15550783881'] }),
    id: Type.String({
      description:
        'WhatsApp message ID of the message the user used to access the "Message business" button.',
      examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGA9wcm9kdWN0X2lucXVpcnkA'],
    }),
    referred_product: Type.Object({
      catalog_id: Type.String({
        description: 'Product catalog ID.',
        examples: ['194836987003835'],
      }),
      product_retailer_id: Type.String({ description: 'Product ID.', examples: ['di9ozbzfi4'] }),
    }),
  },
  {
    ref: 'ContextObject',
    description: 'Only included if message via a "Message business" button.',
  },
)

export type ContextObject = Static<typeof ContextObjectSchema>

export const ReferralObjectSchema = Type.Object(
  {
    source_url: Type.String({ description: 'Ad URL.', examples: ['https://fb.me/3cr4Wqqkv'] }),
    source_id: Type.String({ description: 'Ad ID.', examples: ['120226305854810726'] }),
    source_type: Type.Union([Type.Literal('ad'), Type.Literal('post')], { examples: ['ad'] }),
    body: Type.String({
      description: 'Ad primary text.',
      examples: ['Summer Succulents are here!'],
    }),
    headline: Type.String({ description: 'Ad headline.', examples: ['Chat with us'] }),
    media_type: Type.Union([Type.Literal('image'), Type.Literal('video')], { examples: ['image'] }),
    image_url: Type.Optional(
      Type.String({
        description: 'Only included for image media_type.',
        examples: ['https://scontent.xx.fbcdn.net/v/t45.1...'],
      }),
    ),
    video_url: Type.Optional(
      Type.String({
        description: 'Only included for video media_type.',
        examples: ['https://example.com/video.mp4'],
      }),
    ),
    thumbnail_url: Type.Optional(
      Type.String({
        description: 'Only included for video media_type.',
        examples: ['https://example.com/thumbnail.jpg'],
      }),
    ),
    ctwa_clid: Type.String({
      description: 'Ad click ID.',
      examples: [
        'Aff-n8ZTODiE79d22KtAwQKj9e_mIEOOj27vDVwFjN80dp4_0NiNhEgpGo0AHemvuSoifXaytfTzcchptiErTKCqTrJ5nW1h7IHYeYymGb5K5J5iTROpBhWAGaIAeUzHL50',
      ],
    }),
    welcome_message: Type.Optional(
      Type.Object({
        text: Type.String({
          description: 'Ad greeting text.',
          examples: ['Hi there! Let us know how we can help!'],
        }),
      }),
    ),
  },
  { ref: 'ReferralObject', description: 'Only included if message via a Click to WhatsApp ad.' },
)

export type ReferralObject = Static<typeof ReferralObjectSchema>

export const TextMessage2Schema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Literal('text', { examples: ['text'] }),
        text: Type.Object({
          body: Type.String({
            description: 'Text body of the message.',
            examples: ['Does it come in another color?'],
          }),
        }),
        context: Type.Optional(ContextObjectSchema),
        referral: Type.Optional(ReferralObjectSchema),
      },
      {
        examples: [
          {
            from: '16505551234',
            id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTRBNjU5OUFFRTAzODEwMTQ0RgA=',
            timestamp: '1749416383',
            type: 'text',
            text: { body: 'Does it come in another color?' },
          },
        ],
      },
    ),
  ],
  { ref: 'TextMessage_2' },
)

export type TextMessage2 = Static<typeof TextMessage2Schema>

export const ReactionMessage1Schema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Literal('reaction', { examples: ['reaction'] }),
        reaction: Type.Object({
          message_id: Type.String({
            description: 'WhatsApp message ID of the message the WhatsApp user reacted to.',
            examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBI0RTJEOTc2ODVERUY5RDlGNkYA'],
          }),
          emoji: Type.String({
            description: 'Emoji sent by the WhatsApp user as a reaction.',
            examples: ['👍'],
          }),
        }),
      },
      {
        examples: [
          {
            from: '16505551234',
            id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTRBNjU5OUFFRTAzODEwMTQ0RgA=',
            timestamp: '1749419544',
            type: 'reaction',
            reaction: {
              message_id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBI0RTJEOTc2ODVERUY5RDlGNkYA',
              emoji: '👍',
            },
          },
        ],
      },
    ),
  ],
  { ref: 'ReactionMessage_1' },
)

export type ReactionMessage1 = Static<typeof ReactionMessage1Schema>

export const MediaMessagePropertiesSchema = Type.Object(
  {
    mime_type: Type.String({ description: 'Media asset MIME type.', examples: ['image/jpeg'] }),
    sha256: Type.String({
      description: 'Media asset SHA-256 hash.',
      examples: ['SfInY0gGKTsJlUWbwxC1k+FAD0FZHvzwfpvO0zX0GUI='],
    }),
    id: Type.String({
      description: 'Media asset ID. A GET request on this ID can provide the asset URL.',
      examples: ['1003383421387256'],
    }),
  },
  { ref: 'MediaMessageProperties' },
)

export type MediaMessageProperties = Static<typeof MediaMessagePropertiesSchema>

export const AudioMessage1Schema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object({
      type: Type.Literal('audio', { examples: ['audio'] }),
      audio: Type.Intersect([
        MediaMessagePropertiesSchema,
        Type.Object({
          voice: Type.Boolean({
            description:
              'Boolean indicating if audio is a recording made with the WhatsApp client voice recording feature (true) or not (false).',
            examples: [true],
          }),
        }),
      ]),
    }),
  ],
  { ref: 'AudioMessage_1' },
)

export type AudioMessage1 = Static<typeof AudioMessage1Schema>

export const DocumentMessage1Schema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object({
      type: Type.Literal('document', { examples: ['document'] }),
      document: Type.Intersect([
        MediaMessagePropertiesSchema,
        Type.Object({
          filename: Type.String({
            description: 'Media asset filename.',
            examples: ['receipt.pdf'],
          }),
        }),
      ]),
    }),
  ],
  { ref: 'DocumentMessage_1' },
)

export type DocumentMessage1 = Static<typeof DocumentMessage1Schema>

export const ImageMessage1Schema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Literal('image', { examples: ['image'] }),
        image: Type.Intersect([
          MediaMessagePropertiesSchema,
          Type.Object({
            caption: Type.Optional(
              Type.String({ description: 'Media asset caption text.', examples: ['Taj Mahal'] }),
            ),
          }),
        ]),
      },
      {
        examples: [
          {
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
        ],
      },
    ),
  ],
  { ref: 'ImageMessage_1' },
)

export type ImageMessage1 = Static<typeof ImageMessage1Schema>

export const StickerMessage1Schema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object({
      type: Type.Literal('sticker', { examples: ['sticker'] }),
      sticker: Type.Intersect([
        MediaMessagePropertiesSchema,
        Type.Object({
          animated: Type.Boolean({
            description: 'Boolean indicating if the sticker is animated (true) or not (false).',
            examples: [true],
          }),
        }),
      ]),
    }),
  ],
  { ref: 'StickerMessage_1' },
)

export type StickerMessage1 = Static<typeof StickerMessage1Schema>

export const VideoMessage1Schema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object({
      type: Type.Literal('video', { examples: ['video'] }),
      video: Type.Intersect([
        MediaMessagePropertiesSchema,
        Type.Object({
          caption: Type.Optional(
            Type.String({
              description: 'Media asset caption text.',
              examples: ['My vacation video'],
            }),
          ),
        }),
      ]),
    }),
  ],
  { ref: 'VideoMessage_1' },
)

export type VideoMessage1 = Static<typeof VideoMessage1Schema>

export const LocationMessage1Schema = Type.Intersect(
  [
    BaseMessagePropertiesSchema,
    Type.Object(
      {
        type: Type.Literal('location', { examples: ['location'] }),
        location: Type.Object({
          address: Type.String({
            description: 'Location address.',
            examples: ['101 Forest Ave, Palo Alto, CA 94301'],
          }),
          latitude: Type.Number({ description: 'Location latitude.', examples: [37.44221496582] }),
          longitude: Type.Number({
            description: 'Location longitude.',
            examples: [-122.16165924072],
          }),
          name: Type.String({ description: 'Location name.', examples: ['Philz Coffee'] }),
          url: Type.Optional(
            Type.String({
              description: 'Location URL. Usually only included for business locations.',
              examples: ['https://philzcoffee.com/'],
            }),
          ),
        }),
      },
      {
        examples: [
          {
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
        ],
      },
    ),
  ],
  { ref: 'LocationMessage_1' },
)

export type LocationMessage1 = Static<typeof LocationMessage1Schema>

export const ContactObject1Schema = Type.Object(
  {
    addresses: Type.Optional(
      Type.Array(
        Type.Object({
          city: Type.Optional(
            Type.String({
              description: 'City mentioned in the contact address',
              examples: ['Menlo Park'],
            }),
          ),
          country: Type.Optional(
            Type.String({
              description: 'Country mentioned in the contact address',
              examples: ['United States'],
            }),
          ),
          country_code: Type.Optional(
            Type.String({
              description: 'ISO country code for the contact address',
              examples: ['US'],
            }),
          ),
          state: Type.Optional(
            Type.String({
              description: 'State mentioned in the contact address',
              examples: ['CA'],
            }),
          ),
          street: Type.Optional(
            Type.String({
              description: 'Street mentioned in the contact address',
              examples: ['1 Hacker Way'],
            }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'Type of address, such as home or work',
              examples: ['Home'],
            }),
          ),
          zip: Type.Optional(
            Type.String({ description: 'Zip code in the contact address', examples: ['94025'] }),
          ),
        }),
      ),
    ),
    birthday: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Contact birthday (YYYY-MM-DD).',
        examples: ['1999-01-23'],
      }),
    ),
    emails: Type.Optional(
      Type.Array(
        Type.Object({
          email: Type.Optional(
            Type.String({
              format: 'email',
              description: 'Email address of the contact',
              examples: ['foo@gmail.com'],
            }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'Type of email, such as personal or work',
              examples: ['Personal'],
            }),
          ),
        }),
      ),
    ),
    name: Type.Optional(
      Type.Object({
        formatted_name: Type.String({
          description: "Contact's formatted name",
          examples: ['Barbara J. Johnson'],
        }),
        first_name: Type.Optional(
          Type.String({ description: 'Contact’s first name', examples: ['Barbara'] }),
        ),
        last_name: Type.Optional(
          Type.String({ description: 'Contact’s last name', examples: ['Johnson'] }),
        ),
        middle_name: Type.Optional(
          Type.String({ description: 'Contact’s middle name', examples: ['Joana'] }),
        ),
        suffix: Type.Optional(
          Type.String({ description: 'Contact’s name suffix', examples: ['Esq.'] }),
        ),
        prefix: Type.Optional(
          Type.String({ description: 'Contact’s name prefix', examples: ['Dr.'] }),
        ),
      }),
    ),
    org: Type.Optional(
      Type.Object({
        company: Type.Optional(
          Type.String({
            description: 'Name of the company where the contact works',
            examples: ['Meta Inc'],
          }),
        ),
        department: Type.Optional(
          Type.String({
            description: 'Name of the department where the contact works',
            examples: ['Engineering'],
          }),
        ),
        title: Type.Optional(
          Type.String({ description: "Contact's job title", examples: ['Software Engineer'] }),
        ),
      }),
    ),
    phones: Type.Optional(
      Type.Array(
        Type.Object({
          phone: Type.Optional(
            Type.String({ description: 'Contact’s Phone number', examples: ['+14125550829'] }),
          ),
          wa_id: Type.Optional(
            Type.String({
              description:
                "Contact's WhatsApp Number. Note that a WhatsApp user's ID and phone number may not always match.",
              examples: ['14125550829'],
            }),
          ),
          type: Type.Optional(
            Type.String({
              description:
                'Type of phone number. For example, cell, mobile, main, iPhone, home, work, etc.',
              examples: ['CELL'],
            }),
          ),
        }),
      ),
    ),
    urls: Type.Optional(
      Type.Array(
        Type.Object({
          url: Type.Optional(
            Type.String({
              format: 'uri',
              description: 'Website URL associated with the contact or their company',
              examples: ['meta.com'],
            }),
          ),
          type: Type.Optional(
            Type.String({
              description:
                'Type of website. For example, company, work, personal, Facebook Page, Instagram, etc.',
              examples: ['Company'],
            }),
          ),
        }),
      ),
    ),
  },
  { ref: 'ContactObject_1' },
)

export type ContactObject1 = Static<typeof ContactObject1Schema>

export const ErrorObject2Schema = Type.Object(
  {
    code: Type.Integer({ description: 'Error code.', examples: [131051] }),
    title: Type.String({ description: 'Error code title.', examples: ['Message type unknown'] }),
    message: Type.String({
      description: 'Error code message.',
      examples: ['Message type unknown'],
    }),
    error_data: Type.Object({
      details: Type.String({
        description: 'Error code details.',
        examples: ['Message type is currently not supported.'],
      }),
    }),
    href: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Link to error code documentation.',
        examples: [
          'https://developers.facebook.com/docs/business-messaging/whatsapp/support/error-codes/',
        ],
      }),
    ),
  },
  { ref: 'ErrorObject_2' },
)

export type ErrorObject2 = Static<typeof ErrorObject2Schema>

export const InteractiveListReplyContentSchema = Type.Object(
  {
    list_reply: Type.Object({
      id: Type.String({ description: 'Row ID.', examples: ['priority_express'] }),
      title: Type.String({ description: 'Row title.', examples: ['Priority Mail Express'] }),
      description: Type.String({
        description: 'Row description.',
        examples: ['Next Day to 2 Days'],
      }),
    }),
  },
  { ref: 'InteractiveListReplyContent' },
)

export type InteractiveListReplyContent = Static<typeof InteractiveListReplyContentSchema>

export const InteractiveButtonReplyContentSchema = Type.Object(
  {
    button_reply: Type.Object({
      id: Type.String({ description: 'Button ID.', examples: ['cancel-button'] }),
      title: Type.String({ description: 'Button label text.', examples: ['Cancel'] }),
    }),
  },
  { ref: 'InteractiveButtonReplyContent' },
)

export type InteractiveButtonReplyContent = Static<typeof InteractiveButtonReplyContentSchema>

export const UserAgentParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'],
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
  ),
)
export const ContentTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('application/json'),
          Type.Literal('application/x-www-form-urlencoded'),
          Type.Literal('multipart/form-data'),
        ],
        { examples: ['application/json'], default: 'application/json' },
      ),
    ),
  ),
)
export const AcceptParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(Type.String({ examples: ['application/json'], default: 'application/json' })),
  ),
)
export const AuthorizationParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
    }),
  ),
)

export const AccessControlAllowOriginHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['*'] })),
)
export const AltSvcHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['h3=":443"; ma=86400'] })),
)
export const CacheControlHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['private, no-cache, no-store, must-revalidate'] })),
)
export const ConnectionHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['keep-alive'] })),
)
export const ContentLengthHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['25'] })),
)
export const ContentEncodingHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['br'] })),
)
export const DateHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['Fri, 24 Jan 2025 00:48:41 GMT'] })),
)
export const ETagHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['"eb11a43a8f1e633acc57540de90158ed9ede1eb6"'] })),
)
export const ExpiresHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['Sat, 01 Jan 2000 00:00:00 GMT'] })),
)
export const PragmaHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['no-cache'] })),
)
export const StrictTransportSecurityHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['max-age=15552000; preload'] })),
)
export const VaryHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['Accept-Encoding'] })),
)
export const CrossOriginResourcePolicyHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['cross-origin'] })),
)
export const XFBConnectionQualityHeaderSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      examples: [
        'EXCELLENT; q=0.9, rtt=7, rtx=0, c=10, mss=1380, tbw=372, tp=-1, tpl=-1, uplat=527, ullat=0',
      ],
    }),
  ),
)
export const XFBDebugHeaderSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      examples: [
        '52zkUgodnaVRhbBE+3RiGz6TnmjmDEGunwYd+vKSc4synE+Xii//dy6twB/7yKgOJiMUuV0OF248UAZ1qL3v0A==',
      ],
    }),
  ),
)
export const FacebookApiVersionHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['v22.0'] })),
)
export const XBusinessUseCaseUsageHeaderSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      examples: [
        '{"102290129340398":[{"type":"whatsapp_business_management","call_count":1,"total_cputime":1,"total_time":1,"estimated_time_to_regain_access":0},{"type":"whatsapp","call_count":1,"total_cputime":1,"total_time":1,"estimated_time_to_regain_access":0}]}',
      ],
    }),
  ),
)
export const XAppUsageHeaderSchema = resolver(
  toStandardSchemaV1(
    Type.String({ examples: ['{"call_count":0,"total_cputime":0,"total_time":0}'] }),
  ),
)
export const XFbRequestIdHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['AGaOBl2yM-g8gdON-dhzl5y'] })),
)
export const XFbRevHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['1019544279'] })),
)
export const XFbRlafrHeaderSchema = resolver(toStandardSchemaV1(Type.String({ examples: ['0'] })))
export const XFbTraceIdHeaderSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['E7riEe9OW2e'] })),
)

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
      schema: resolver(toStandardSchemaV1(GetBlockedUsersDataSchema)),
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
      schema: resolver(toStandardSchemaV1(BlockUsersDataSchema)),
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
      schema: resolver(toStandardSchemaV1(UnblockUsersDataSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
