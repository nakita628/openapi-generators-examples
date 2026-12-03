import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BusinessVerificationStatusSchema = v.pipe(
  v.picklist(['VERIFIED', 'UNVERIFIED', 'PENDING', 'REJECTED']),
  v.description('Verification status of the connected client business'),
  v.metadata({ examples: ['VERIFIED'] }),
)

export type BusinessVerificationStatus = v.InferOutput<typeof BusinessVerificationStatusSchema>

export const BusinessStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'INACTIVE', 'SUSPENDED', 'PENDING_APPROVAL']),
  v.description('Current status of the connected client business'),
  v.metadata({ examples: ['ACTIVE'] }),
)

export type BusinessStatus = v.InferOutput<typeof BusinessStatusSchema>

export const ConnectedClientBusinessSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the connected client business'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Name of the connected client business'),
      v.metadata({ examples: ['Example Client Business'] }),
    ),
    verification_status: v.optional(BusinessVerificationStatusSchema),
    business_status: v.optional(BusinessStatusSchema),
    created_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the business connection was created'),
        v.metadata({ examples: ['2023-01-15T10:30:00Z'] }),
      ),
    ),
    updated_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the business connection was last updated'),
        v.metadata({ examples: ['2023-06-20T14:45:00Z'] }),
      ),
    ),
  }),
  v.description('Connected client business information and configuration'),
)

export type ConnectedClientBusiness = v.InferOutput<typeof ConnectedClientBusinessSchema>

export const CursorPagingSchema = v.pipe(
  v.partial(
    v.object({
      cursors: v.partial(
        v.object({
          before: v.pipe(
            v.string(),
            v.description('Cursor pointing to the start of the page of data'),
            v.metadata({ examples: ['QVFIUjNpUWpVWmRBd0dn'] }),
          ),
          after: v.pipe(
            v.string(),
            v.description('Cursor pointing to the end of the page of data'),
            v.metadata({ examples: ['QVFIUjNpUWpVWmRBd0Rn'] }),
          ),
        }),
      ),
      previous: v.pipe(
        v.string(),
        v.description('URL for the previous page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890/connected_client_businesses?before=QVFIUjNpUWpVWmRBd0Dn',
          ],
        }),
      ),
      next: v.pipe(
        v.string(),
        v.description('URL for the next page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890/connected_client_businesses?after=QVFIUjNpUWpVWmRBd0Rn',
          ],
        }),
      ),
    }),
  ),
  v.description('Cursor-based pagination information'),
)

export type CursorPaging = v.InferOutput<typeof CursorPagingSchema>

export const ConnectedClientBusinessesResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(ConnectedClientBusinessSchema),
        v.description('Array of connected client businesses'),
      ),
      paging: CursorPagingSchema,
    }),
  ),
  v.description('Response containing list of connected client businesses'),
)

export type ConnectedClientBusinessesResponse = v.InferOutput<
  typeof ConnectedClientBusinessesResponseSchema
>

export const GraphAPIErrorSchema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable error message'),
        v.metadata({ examples: ['Invalid parameter'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Error category type'),
        v.metadata({ examples: ['OAuthException'] }),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric error code'),
        v.metadata({ examples: [100] }),
      ),
      error_subcode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('More specific error subcode when available'),
          v.metadata({ examples: [33] }),
        ),
      ),
      fbtrace_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique identifier for debugging and support requests with Meta'),
          v.metadata({ examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'] }),
        ),
      ),
      is_transient: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this error is temporary and the request should be retried',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      error_user_title: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error title for display purposes'),
          v.metadata({ examples: ['Permission Denied'] }),
        ),
      ),
      error_user_msg: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error message for display purposes'),
          v.metadata({ examples: ["Your app doesn't have permission to access this resource"] }),
        ),
      ),
    }),
  }),
  v.description('Standard Graph API error response'),
)

export type GraphAPIError = v.InferOutput<typeof GraphAPIErrorSchema>

export const WhatsAppBusinessAccountConfigurablePermissionTaskSchema = v.pipe(
  v.literal('MESSAGING'),
  v.description(
    'Configurable permission tasks for WhatsApp Business Account access in Multi-Partner Solutions.\nCurrently only MESSAGING permission is configurable through this API.\n',
  ),
  v.metadata({ examples: ['MESSAGING'] }),
)

export type WhatsAppBusinessAccountConfigurablePermissionTask = v.InferOutput<
  typeof WhatsAppBusinessAccountConfigurablePermissionTaskSchema
>

export const WhatsAppBusinessSolutionCreateRequestSchema = v.pipe(
  v.object({
    owner_permissions: v.pipe(
      v.pipe(v.array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema), v.maxLength(1)),
      v.description(
        'Configurable permissions granted to the solution owner app. Currently supports\nonly MESSAGING permission. Use empty array if owner should not have configurable permissions.\n',
      ),
      v.metadata({ examples: [['MESSAGING']] }),
    ),
    partner_app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description(
        'Facebook Application ID of the partner app that will participate in this solution.\nMust be a valid application ID accessible to the requesting entity.\n',
      ),
      v.metadata({ examples: ['9876543210987654'] }),
    ),
    partner_permissions: v.pipe(
      v.pipe(v.array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema), v.maxLength(1)),
      v.description(
        'Configurable permissions granted to the partner app. Currently supports\nonly MESSAGING permission. Use empty array if partner should not have configurable permissions.\n',
      ),
      v.metadata({ examples: [[]] }),
    ),
    solution_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(75)),
      v.description(
        'Human-readable name for the Multi-Partner Solution. Used for identification\nand management purposes in partner dashboards and solution management interfaces.\n',
      ),
      v.metadata({ examples: ['E-commerce Integration Solution'] }),
    ),
  }),
  v.description('Request payload for creating a Multi-Partner Solution'),
)

export type WhatsAppBusinessSolutionCreateRequest = v.InferOutput<
  typeof WhatsAppBusinessSolutionCreateRequestSchema
>

export const WhatsAppBusinessSolutionCreateResponseSchema = v.pipe(
  v.object({
    solution_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description(
        'Unique identifier for the newly created Multi-Partner Solution.\nUse this ID for subsequent solution management operations.\n',
      ),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
  }),
  v.description('Successful response containing the created solution identifier'),
)

export type WhatsAppBusinessSolutionCreateResponse = v.InferOutput<
  typeof WhatsAppBusinessSolutionCreateResponseSchema
>

export const GraphAPIError1Schema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable error message describing the issue'),
        v.metadata({ examples: ['Invalid parameter value for owner_permissions'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Error type classification for programmatic handling'),
        v.metadata({ examples: ['OAuthException'] }),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric error code for specific error identification'),
        v.metadata({ examples: [100] }),
      ),
      error_subcode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('More specific error subcode when applicable'),
          v.metadata({ examples: [33] }),
        ),
      ),
      fbtrace_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Facebook trace ID for debugging and support purposes'),
          v.metadata({ examples: ['A1B2C3D4E5F6G7H8'] }),
        ),
      ),
      is_transient: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this error is temporary and the request should be retried',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      error_user_title: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error title for display purposes'),
          v.metadata({ examples: ['Permission Denied'] }),
        ),
      ),
      error_user_msg: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error message for display purposes'),
          v.metadata({ examples: ["Your app doesn't have permission to access this resource"] }),
        ),
      ),
    }),
  }),
  v.description('Standard Graph API error response structure'),
)

export type GraphAPIError1 = v.InferOutput<typeof GraphAPIError1Schema>

export const WhatsAppBusinessSolutionStatusSchema = v.pipe(
  v.picklist(['DRAFT', 'INITIATED', 'ACTIVE', 'REJECTED', 'DEACTIVATED']),
  v.description('Current effective status of the Multi-Partner Solution'),
  v.metadata({ examples: ['ACTIVE'] }),
)

export type WhatsAppBusinessSolutionStatus = v.InferOutput<
  typeof WhatsAppBusinessSolutionStatusSchema
>

export const WhatsAppBusinessSolutionPendingStatusSchema = v.pipe(
  v.picklist(['PENDING_ACTIVATION', 'PENDING_DEACTIVATION', 'NONE']),
  v.description('Status of any pending solution status transition requests'),
  v.metadata({ examples: ['NONE'] }),
)

export type WhatsAppBusinessSolutionPendingStatus = v.InferOutput<
  typeof WhatsAppBusinessSolutionPendingStatusSchema
>

export const ApplicationNodeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the Meta application'),
        v.metadata({ examples: ['9876543210987654'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the Meta application'),
        v.metadata({ examples: ['Solution Partner App'] }),
      ),
    }),
  ),
  v.description('Meta application that owns the Multi-Partner Solution'),
)

export type ApplicationNode = v.InferOutput<typeof ApplicationNodeSchema>

export const WhatsAppBusinessAccountPermissionTaskSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Granular permission tasks for WhatsApp Business Account access'),
  v.metadata({ examples: ['MANAGE'] }),
)

export type WhatsAppBusinessAccountPermissionTask = v.InferOutput<
  typeof WhatsAppBusinessAccountPermissionTaskSchema
>

export const WhatsAppBusinessSolutionSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the Multi-Partner Solution'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(75)),
      v.description('Human-readable name of the Multi-Partner Solution'),
      v.metadata({ examples: ['E-commerce Integration Solution'] }),
    ),
    status: WhatsAppBusinessSolutionStatusSchema,
    status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
    owner_app: v.optional(ApplicationNodeSchema),
    owner_permissions: v.optional(
      v.pipe(
        v.array(WhatsAppBusinessAccountPermissionTaskSchema),
        v.description(
          'List of WhatsApp Business Account permissions granted to the solution owner',
        ),
        v.metadata({ examples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']] }),
      ),
    ),
  }),
  v.description('Multi-Partner Solution details and configuration'),
)

export type WhatsAppBusinessSolution = v.InferOutput<typeof WhatsAppBusinessSolutionSchema>

export const WhatsAppBusinessSolutionApplicationRoleSchema = v.pipe(
  v.picklist(['OWNER', 'PARTNER']),
  v.description('Role of the application in relation to the Multi-Partner Solution'),
  v.metadata({ examples: ['OWNER'] }),
)

export type WhatsAppBusinessSolutionApplicationRole = v.InferOutput<
  typeof WhatsAppBusinessSolutionApplicationRoleSchema
>

export const WhatsAppBusinessSolutionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(WhatsAppBusinessSolutionSchema),
        v.description('Array of Multi-Partner Solutions'),
      ),
      paging: CursorPagingSchema,
    }),
  ),
  v.description('Response containing list of Multi-Partner Solutions with pagination'),
)

export type WhatsAppBusinessSolutionsResponse = v.InferOutput<
  typeof WhatsAppBusinessSolutionsResponseSchema
>

export const CursorPaging1Schema = v.pipe(
  v.partial(
    v.object({
      cursors: v.partial(
        v.object({
          before: v.pipe(
            v.string(),
            v.description(
              'Cursor pointing to the start of the page of data that has been returned',
            ),
            v.metadata({ examples: ['MAZDZD'] }),
          ),
          after: v.pipe(
            v.string(),
            v.description('Cursor pointing to the end of the page of data that has been returned'),
            v.metadata({ examples: ['MTAxNTExOTQ1MjAwNzI5NDE'] }),
          ),
        }),
      ),
      previous: v.pipe(
        v.string(),
        v.description('Graph API endpoint URL for the previous page of data'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890/whatsapp_business_solutions?before=MAZDZD',
          ],
        }),
      ),
      next: v.pipe(
        v.string(),
        v.description('Graph API endpoint URL for the next page of data'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890/whatsapp_business_solutions?after=MTAxNTExOTQ1MjAwNzI5NDE',
          ],
        }),
      ),
    }),
  ),
  v.description('Cursor-based pagination information'),
)

export type CursorPaging1 = v.InferOutput<typeof CursorPaging1Schema>

export const AddPhoneNumbersRequestSchema = v.pipe(
  v.object({
    phone_number: v.pipe(
      v.string(),
      v.description(
        'Phone number to add to the business account. Accepts E.164 format or formatted numbers\nwith spaces, hyphens, and parentheses (e.g., +1234567890, +1 (631) 555-1000, +1-631-555-1000).\nThe phone number will be normalized and validated by the endpoint.\n',
      ),
      v.metadata({ examples: ['+1234567890'] }),
    ),
  }),
  v.description('Request payload for adding a phone number to a business account'),
)

export type AddPhoneNumbersRequest = v.InferOutput<typeof AddPhoneNumbersRequestSchema>

export const AddPhoneNumbersResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the preverified phone number entity that was created'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
  }),
  v.description('Response containing the ID of the successfully added phone number'),
)

export type AddPhoneNumbersResponse = v.InferOutput<typeof AddPhoneNumbersResponseSchema>

export const PhoneNumberVerificationStatusSchema = v.pipe(
  v.picklist(['VERIFIED', 'PENDING', 'FAILED', 'EXPIRED']),
  v.description('Current verification status of the pre-verified phone number'),
  v.metadata({ examples: ['VERIFIED'] }),
)

export type PhoneNumberVerificationStatus = v.InferOutput<
  typeof PhoneNumberVerificationStatusSchema
>

export const PhoneNumberAvailabilityStatusSchema = v.pipe(
  v.picklist(['AVAILABLE', 'IN_USE', 'RESERVED', 'UNAVAILABLE']),
  v.description('Current availability status of the pre-verified phone number'),
  v.metadata({ examples: ['AVAILABLE'] }),
)

export type PhoneNumberAvailabilityStatus = v.InferOutput<
  typeof PhoneNumberAvailabilityStatusSchema
>

export const WhatsAppBusinessFeatureSchema = v.pipe(
  v.picklist([
    'MESSAGING',
    'BUSINESS_PROFILE',
    'WEBHOOKS',
    'TEMPLATES',
    'ANALYTICS',
    'COMMERCE',
    'FLOWS',
  ]),
  v.description('WhatsApp Business features supported by the phone number'),
  v.metadata({ examples: ['MESSAGING'] }),
)

export type WhatsAppBusinessFeature = v.InferOutput<typeof WhatsAppBusinessFeatureSchema>

export const PreVerifiedPhoneNumberSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the pre-verified phone number'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    display_phone_number: v.pipe(
      v.string(),
      v.description('Formatted display version of the phone number'),
      v.metadata({ examples: ['+1 (555) 123-4567'] }),
    ),
    country_prefix: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999)),
        v.description('Country code prefix for the phone number'),
        v.metadata({ examples: [1] }),
      ),
    ),
    verification_status: PhoneNumberVerificationStatusSchema,
    availability_status: v.optional(PhoneNumberAvailabilityStatusSchema),
    created_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the phone number was pre-verified'),
        v.metadata({ examples: ['2024-01-15T10:30:00Z'] }),
      ),
    ),
    last_updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the phone number information was last updated'),
        v.metadata({ examples: ['2024-01-20T14:45:00Z'] }),
      ),
    ),
    supported_features: v.optional(
      v.pipe(
        v.array(WhatsAppBusinessFeatureSchema),
        v.description('List of WhatsApp Business features supported by this phone number'),
        v.metadata({ examples: [['MESSAGING', 'BUSINESS_PROFILE', 'WEBHOOKS']] }),
      ),
    ),
    country_code: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
        v.description('ISO 3166-1 alpha-2 country code for the phone number'),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    region: v.optional(
      v.pipe(
        v.string(),
        v.description('Geographic region or area for the phone number'),
        v.metadata({ examples: ['North America'] }),
      ),
    ),
  }),
  v.description('Pre-verified phone number details and status information'),
)

export type PreVerifiedPhoneNumber = v.InferOutput<typeof PreVerifiedPhoneNumberSchema>

export const PreVerifiedPhoneNumbersResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(PreVerifiedPhoneNumberSchema),
      v.description('List of pre-verified phone numbers'),
    ),
    paging: v.optional(CursorPagingSchema),
  }),
  v.description('Response containing list of pre-verified phone numbers'),
)

export type PreVerifiedPhoneNumbersResponse = v.InferOutput<
  typeof PreVerifiedPhoneNumbersResponseSchema
>

export const CursorPaging2Schema = v.pipe(
  v.partial(
    v.object({
      cursors: v.partial(
        v.object({
          before: v.pipe(
            v.string(),
            v.description(
              'Cursor pointing to the start of the page of data that has been returned',
            ),
            v.metadata({ examples: ['QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVks4ZD0'] }),
          ),
          after: v.pipe(
            v.string(),
            v.description('Cursor pointing to the end of the page of data that has been returned'),
            v.metadata({ examples: ['QVFIUjJ5WjBpMGpJWXprYzVYaVhabW9PVks4ZD0'] }),
          ),
        }),
      ),
      next: v.pipe(
        v.string(),
        v.description('Graph API endpoint URL for the next page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890123456/preverified_numbers?after=QVFIUjJ5WjBpMGpJWXprYzVYaVhabW9PVks4ZD0',
          ],
        }),
      ),
      previous: v.pipe(
        v.string(),
        v.description('Graph API endpoint URL for the previous page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890123456/preverified_numbers?before=QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVks4ZD0',
          ],
        }),
      ),
    }),
  ),
  v.description('Cursor-based pagination information'),
)

export type CursorPaging2 = v.InferOutput<typeof CursorPaging2Schema>

export const AccountReviewStatusSchema = v.pipe(
  v.picklist(['APPROVED', 'PENDING', 'REJECTED', 'RESTRICTED']),
  v.description('Review status of the WhatsApp Business Account'),
  v.metadata({ examples: ['APPROVED'] }),
)

export type AccountReviewStatus = v.InferOutput<typeof AccountReviewStatusSchema>

export const OwnershipTypeSchema = v.pipe(
  v.picklist(['SELF_OWNED', 'CLIENT_OWNED', 'AGENCY_OWNED']),
  v.description('Type of ownership for the WhatsApp Business Account'),
  v.metadata({ examples: ['CLIENT_OWNED'] }),
)

export type OwnershipType = v.InferOutput<typeof OwnershipTypeSchema>

export const SubscribedAppSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Application ID'),
        v.metadata({ examples: ['9876543210987654'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Application name'),
        v.metadata({ examples: ['WhatsApp Integration App'] }),
      ),
    }),
  ),
  v.description('Application subscribed to the WABA'),
)

export type SubscribedApp = v.InferOutput<typeof SubscribedAppSchema>

export const OnBehalfOfBusinessInfoSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Business ID'),
        v.metadata({ examples: ['5678901234567890'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Business name'),
        v.metadata({ examples: ['Partner Business Inc'] }),
      ),
    }),
  ),
  v.description('Information about the business on whose behalf the WABA operates'),
)

export type OnBehalfOfBusinessInfo = v.InferOutput<typeof OnBehalfOfBusinessInfoSchema>

export const BusinessScheduleSchema = v.pipe(
  v.partial(
    v.object({
      day_of_week: v.pipe(
        v.picklist(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']),
        v.metadata({ examples: ['MONDAY'] }),
      ),
      open_time: v.pipe(
        v.pipe(v.string(), v.regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)),
        v.description('Opening time in HH:MM format'),
        v.metadata({ examples: ['09:00'] }),
      ),
      close_time: v.pipe(
        v.pipe(v.string(), v.regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)),
        v.description('Closing time in HH:MM format'),
        v.metadata({ examples: ['17:00'] }),
      ),
    }),
  ),
  v.description('Business hours schedule information'),
)

export type BusinessSchedule = v.InferOutput<typeof BusinessScheduleSchema>

export const DCCConfigSchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.pipe(
        v.boolean(),
        v.description('Whether DCC is enabled'),
        v.metadata({ examples: [true] }),
      ),
      policy_url: v.pipe(
        v.string(),
        v.description('URL to the DCC policy'),
        v.metadata({ examples: ['https://example.com/dcc-policy'] }),
      ),
    }),
  ),
  v.description('Data and Content Control configuration'),
)

export type DCCConfig = v.InferOutput<typeof DCCConfigSchema>

export const MessageTemplateSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Template ID'),
        v.metadata({ examples: ['template_123456'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Template name'),
        v.metadata({ examples: ['welcome_message'] }),
      ),
      status: v.pipe(
        v.picklist(['APPROVED', 'PENDING', 'REJECTED', 'DISABLED']),
        v.metadata({ examples: ['APPROVED'] }),
      ),
    }),
  ),
  v.description('Message template information'),
)

export type MessageTemplate = v.InferOutput<typeof MessageTemplateSchema>

export const PhoneNumberSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Phone number ID'),
        v.metadata({ examples: ['1234567890123456'] }),
      ),
      display_phone_number: v.pipe(
        v.string(),
        v.description('Formatted phone number for display'),
        v.metadata({ examples: ['+1 (555) 123-4567'] }),
      ),
      verified_name: v.pipe(
        v.string(),
        v.description('Verified business name for the phone number'),
        v.metadata({ examples: ['Example Business'] }),
      ),
    }),
  ),
  v.description('Phone number associated with the WABA'),
)

export type PhoneNumber = v.InferOutput<typeof PhoneNumberSchema>

export const WhatsAppBusinessAccountSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the WhatsApp Business Account'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Human-readable name of the WhatsApp Business Account'),
      v.metadata({ examples: ['My WhatsApp Business Account'] }),
    ),
    account_review_status: v.optional(AccountReviewStatusSchema),
    purchase_order_number: v.optional(
      v.pipe(
        v.string(),
        v.description('Purchase order number associated with the account'),
        v.metadata({ examples: ['PO-2023-001234'] }),
      ),
    ),
    audiences: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('List of audience segments associated with the account'),
        v.metadata({ examples: [['customers', 'prospects']] }),
      ),
    ),
    ownership_type: v.optional(OwnershipTypeSchema),
    subscribed_apps: v.optional(
      v.pipe(
        v.array(SubscribedAppSchema),
        v.description('List of applications subscribed to this WABA'),
      ),
    ),
    business_verification_status: v.optional(BusinessVerificationStatusSchema),
    country: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
        v.description('Country code where the WABA is registered'),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    currency: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{3}$/)),
        v.description('Currency code for the WABA'),
        v.metadata({ examples: ['USD'] }),
      ),
    ),
    timezone_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Timezone identifier for the WABA'),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    on_behalf_of_business_info: v.optional(OnBehalfOfBusinessInfoSchema),
    schedules: v.optional(
      v.pipe(
        v.array(BusinessScheduleSchema),
        v.description('Business hours and scheduling information'),
      ),
    ),
    is_enabled_for_insights: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether insights are enabled for this WABA'),
        v.metadata({ examples: [true] }),
      ),
    ),
    dcc_config: v.optional(DCCConfigSchema),
    message_templates: v.optional(
      v.pipe(
        v.array(MessageTemplateSchema),
        v.description('Message templates associated with the WABA'),
      ),
    ),
    phone_numbers: v.optional(
      v.pipe(v.array(PhoneNumberSchema), v.description('Phone numbers associated with the WABA')),
    ),
  }),
  v.description('WhatsApp Business Account details and configuration'),
)

export type WhatsAppBusinessAccount = v.InferOutput<typeof WhatsAppBusinessAccountSchema>

export const BusinessVerificationStatus1Schema = v.pipe(
  v.picklist(['VERIFIED', 'UNVERIFIED', 'PENDING', 'REJECTED']),
  v.description('Verification status of the business associated with the WABA'),
  v.metadata({ examples: ['VERIFIED'] }),
)

export type BusinessVerificationStatus1 = v.InferOutput<typeof BusinessVerificationStatus1Schema>

export const ClientWhatsAppBusinessAccountsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(WhatsAppBusinessAccountSchema),
        v.description('Array of client WhatsApp Business Accounts'),
      ),
      paging: CursorPagingSchema,
    }),
  ),
  v.description('Response containing list of client WhatsApp Business Accounts'),
)

export type ClientWhatsAppBusinessAccountsResponse = v.InferOutput<
  typeof ClientWhatsAppBusinessAccountsResponseSchema
>

export const CursorPaging3Schema = v.pipe(
  v.partial(
    v.object({
      cursors: v.partial(
        v.object({
          before: v.pipe(
            v.string(),
            v.description('Cursor pointing to the start of the page of data'),
            v.metadata({ examples: ['QVFIUjNpUWpVWmRBd0Dn'] }),
          ),
          after: v.pipe(
            v.string(),
            v.description('Cursor pointing to the end of the page of data'),
            v.metadata({ examples: ['QVFIUjNpUWpVWmRBd0Rn'] }),
          ),
        }),
      ),
      previous: v.pipe(
        v.string(),
        v.description('URL for the previous page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890/client_whatsapp_business_accounts?before=QVFIUjNpUWpVWmRBd0Dn',
          ],
        }),
      ),
      next: v.pipe(
        v.string(),
        v.description('URL for the next page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890/client_whatsapp_business_accounts?after=QVFIUjNpUWpVWmRBd0Rn',
          ],
        }),
      ),
    }),
  ),
  v.description('Cursor-based pagination information'),
)

export type CursorPaging3 = v.InferOutput<typeof CursorPaging3Schema>

export const MMLiteOnboardingRequestSchema = v.pipe(
  v.object({
    request_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the MM Lite onboarding request'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
  }),
  v.description('MM Lite onboarding request details'),
)

export type MMLiteOnboardingRequest = v.InferOutput<typeof MMLiteOnboardingRequestSchema>

export const WhatsAppBusinessAccount1Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the WhatsApp Business Account'),
      v.metadata({ examples: ['104996122399160'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('Human-readable name of the WhatsApp Business Account'),
      v.metadata({ examples: ['Lucky Shrub'] }),
    ),
    message_template_namespace: v.pipe(
      v.string(),
      v.description('Namespace identifier for message templates associated with this account'),
      v.metadata({ examples: ['58e6d318_b627_4112_b9c7_2961197553ea'] }),
    ),
    timezone_id: v.pipe(
      v.string(),
      v.description('Timezone identifier for the WhatsApp Business Account'),
      v.metadata({ examples: ['1'] }),
    ),
  }),
  v.description('WhatsApp Business Account owned by the business'),
)

export type WhatsAppBusinessAccount1 = v.InferOutput<typeof WhatsAppBusinessAccount1Schema>

export const WhatsAppBusinessTypeSchema = v.pipe(
  v.picklist(['ENTERPRISE', 'SMB']),
  v.description('Type of WhatsApp Business Account'),
  v.metadata({ examples: ['ENTERPRISE'] }),
)

export type WhatsAppBusinessType = v.InferOutput<typeof WhatsAppBusinessTypeSchema>

export const WhatsAppBusinessAccountOnboardingFilterSchema = v.pipe(
  v.picklist(['ONBOARDED', 'NOT_ONBOARDED', 'ALL']),
  v.description('Filter for accounts based on onboarding status'),
  v.metadata({ examples: ['ONBOARDED'] }),
)

export type WhatsAppBusinessAccountOnboardingFilter = v.InferOutput<
  typeof WhatsAppBusinessAccountOnboardingFilterSchema
>

export const WhatsAppBusinessAccountsConnectionSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(WhatsAppBusinessAccountSchema),
      v.description('Array of owned WhatsApp Business Account records'),
    ),
    paging: v.optional(CursorPagingSchema),
  }),
  v.description('Paginated collection of owned WhatsApp Business Accounts'),
)

export type WhatsAppBusinessAccountsConnection = v.InferOutput<
  typeof WhatsAppBusinessAccountsConnectionSchema
>

export const CursorPaging4Schema = v.pipe(
  v.partial(
    v.object({
      cursors: v.partial(
        v.object({
          before: v.pipe(
            v.string(),
            v.description(
              'Cursor pointing to the start of the page of data that has been returned',
            ),
            v.metadata({
              examples: [
                'QVFIUnpPVXRnY3BPN19rTVItOG51T291YURjV3BaeXRXU29adDVreS04ekhSNl9YWTlfdmN3SHlyTEk1a2FRdnlWanBqM1FuQm1uZAHhfYl9UMTNCYjM3MWV3',
              ],
            }),
          ),
          after: v.pipe(
            v.string(),
            v.description('Cursor pointing to the end of the page of data that has been returned'),
            v.metadata({
              examples: [
                'QVFIUjBrRUs5QVJuUDhDSmZARMlc2dXRYNXBmMjMtRUt3SmFlbk9PRk43azdiN1VQaW1HcnRkejFzZATNoNDdTdGVWMDhjamVvY25HWnI4WjIzX0hYSk40NHhB',
              ],
            }),
          ),
        }),
      ),
      next: v.pipe(
        v.string(),
        v.description('URL for the next page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890/owned_whatsapp_business_accounts?after=QVFIUjBrRUs5QVJuUDhDSmZARMlc2dXRYNXBmMjMtRUt3SmFlbk9PRk43azdiN1VQaW1HcnRkejFzZATNoNDdTdGVWMDhjamVvY25HWnI4WjIzX0hYSk40NHhB',
          ],
        }),
      ),
      previous: v.pipe(
        v.string(),
        v.description('URL for the previous page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890/owned_whatsapp_business_accounts?before=QVFIUnpPVXRnY3BPN19rTVItOG51T291YURjV3BaeXRXU29adDVreS04ekhSNl9YWTlfdmN3SHlyTEk1a2FRdnlWanBqM1FuQm1uZAHhfYl9UMTNCYjM3MWV3',
          ],
        }),
      ),
    }),
  ),
  v.description('Cursor-based pagination information'),
)

export type CursorPaging4 = v.InferOutput<typeof CursorPaging4Schema>

export const PreVerifiedPhoneNumberShareRequestSchema = v.pipe(
  v.object({
    preverified_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description(
        'Unique identifier of the pre-verified phone number to be shared.\nMust be a valid phone number ID that the requesting business owns or has sharing rights to.\n',
      ),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    partner_business_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description(
        'Business ID of the partner business that will receive access to the pre-verified phone number.\nMust be a valid business entity accessible to the requesting app.\n',
      ),
      v.metadata({ examples: ['9876543210987654'] }),
    ),
  }),
  v.description('Request payload for sharing a pre-verified phone number with another business'),
)

export type PreVerifiedPhoneNumberShareRequest = v.InferOutput<
  typeof PreVerifiedPhoneNumberShareRequestSchema
>

export const PreVerifiedPhoneNumberPermissionSchema = v.pipe(
  v.picklist(['MESSAGING', 'VIEW_DETAILS', 'MANAGE_SETTINGS', 'VIEW_ANALYTICS', 'MANAGE_WEBHOOKS']),
  v.description('Specific permissions that can be granted for shared pre-verified phone numbers'),
  v.metadata({ examples: ['MESSAGING'] }),
)

export type PreVerifiedPhoneNumberPermission = v.InferOutput<
  typeof PreVerifiedPhoneNumberPermissionSchema
>

export const PreVerifiedPhoneNumberShareResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the sharing operation was successful'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('Response containing details of the successful phone number sharing operation'),
)

export type PreVerifiedPhoneNumberShareResponse = v.InferOutput<
  typeof PreVerifiedPhoneNumberShareResponseSchema
>

export const SharingStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'PENDING', 'EXPIRED', 'REVOKED']),
  v.description('Current status of the phone number sharing relationship'),
  v.metadata({ examples: ['ACTIVE'] }),
)

export type SharingStatus = v.InferOutput<typeof SharingStatusSchema>

export const SharedPreVerifiedPhoneNumberSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the pre-verified phone number'),
        v.metadata({ examples: ['1234567890123456'] }),
      ),
      display_phone_number: v.pipe(
        v.string(),
        v.description('Formatted display version of the phone number'),
        v.metadata({ examples: ['+1 (555) 123-4567'] }),
      ),
      country_prefix: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999)),
        v.description('Country code prefix for the phone number'),
        v.metadata({ examples: [1] }),
      ),
      verification_status: v.pipe(
        v.picklist(['VERIFIED', 'PENDING', 'FAILED']),
        v.description('Current verification status of the phone number'),
        v.metadata({ examples: ['VERIFIED'] }),
      ),
    }),
  ),
  v.description('Details of the shared pre-verified phone number'),
)

export type SharedPreVerifiedPhoneNumber = v.InferOutput<typeof SharedPreVerifiedPhoneNumberSchema>

export const BusinessSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the business'),
        v.metadata({ examples: ['9876543210987654'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the business'),
        v.metadata({ examples: ['Partner Business Corp'] }),
      ),
      verification_status: v.pipe(
        v.picklist(['VERIFIED', 'UNVERIFIED', 'PENDING']),
        v.description('Business verification status'),
        v.metadata({ examples: ['VERIFIED'] }),
      ),
    }),
  ),
  v.description('Summary information about a business entity'),
)

export type BusinessSummary = v.InferOutput<typeof BusinessSummarySchema>

export const BlockedUserSchema = v.partial(
  v.object({
    messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
    wa_id: v.pipe(v.string(), v.metadata({ examples: ['16505551234'] })),
  }),
)

export type BlockedUser = v.InferOutput<typeof BlockedUserSchema>

export const PaginationCursorsSchema = v.partial(
  v.object({
    after: v.pipe(
      v.string(),
      v.metadata({
        examples: ['eyJvZAmZAzZAXQiOjAsInZAlcnNpb25JZACI6IjE3Mzc2Nzk2ODgzODM1ODQifQZDZD'],
      }),
    ),
    before: v.pipe(
      v.string(),
      v.metadata({
        examples: ['eyJvZAmZAzZAXQiOjAsInZAlcnNpb25JZACI6IjE3Mzc2Nzk2ODgzODM1ODQifQZDZD'],
      }),
    ),
  }),
)

export type PaginationCursors = v.InferOutput<typeof PaginationCursorsSchema>

export const PagingSchema = v.partial(v.object({ cursors: PaginationCursorsSchema }))

export type Paging = v.InferOutput<typeof PagingSchema>

export const GetBlockedUsersDataSchema = v.partial(
  v.object({
    data: v.pipe(
      v.array(BlockedUserSchema),
      v.metadata({ examples: [[{ messaging_product: 'whatsapp', wa_id: '16505551234' }]] }),
    ),
    paging: PagingSchema,
  }),
)

export type GetBlockedUsersData = v.InferOutput<typeof GetBlockedUsersDataSchema>

export const BlockedUserOperationSchema = v.partial(
  v.object({
    input: v.pipe(v.string(), v.metadata({ examples: ['+16505551234'] })),
    wa_id: v.pipe(v.string(), v.metadata({ examples: ['16505551234'] })),
  }),
)

export type BlockedUserOperation = v.InferOutput<typeof BlockedUserOperationSchema>

export const BlockUsersResultSchema = v.partial(
  v.object({
    added_users: v.pipe(
      v.array(BlockedUserOperationSchema),
      v.metadata({ examples: [[{ input: '+16505551234', wa_id: '16505551234' }]] }),
    ),
  }),
)

export type BlockUsersResult = v.InferOutput<typeof BlockUsersResultSchema>

export const UnblockUsersResultSchema = v.partial(
  v.object({
    removed_users: v.pipe(
      v.array(BlockedUserOperationSchema),
      v.metadata({ examples: [[{ input: '+16505551234', wa_id: '16505551234' }]] }),
    ),
  }),
)

export type UnblockUsersResult = v.InferOutput<typeof UnblockUsersResultSchema>

export const BlockUsersDataSchema = v.partial(
  v.object({
    block_users: BlockUsersResultSchema,
    messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
  }),
)

export type BlockUsersData = v.InferOutput<typeof BlockUsersDataSchema>

export const UnblockUsersDataSchema = v.partial(
  v.object({
    block_users: UnblockUsersResultSchema,
    messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
  }),
)

export type UnblockUsersData = v.InferOutput<typeof UnblockUsersDataSchema>

export const CallPermissionCheckResponsePayloadSchema = v.object({
  messaging_product: v.pipe(
    v.string(),
    v.description('Messaging product'),
    v.metadata({ examples: ['whatsapp'] }),
  ),
  permission: v.pipe(
    v.object({
      status: v.pipe(
        v.picklist(['granted', 'pending', 'denied', 'expired']),
        v.description('Current permission status for calling this user'),
        v.metadata({ examples: ['granted'] }),
      ),
      expiration_time: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix timestamp when the permission expires (if applicable)'),
          v.metadata({ examples: [1735689600] }),
        ),
      ),
    }),
    v.description('Call permission details'),
  ),
  actions: v.optional(
    v.pipe(
      v.array(
        v.object({
          action_name: v.pipe(
            v.picklist(['start_call', 'send_call_permission_request']),
            v.description('Name of the action'),
            v.metadata({ examples: ['start_call'] }),
          ),
          can_perform_action: v.pipe(
            v.boolean(),
            v.description('Whether the business can perform this action'),
            v.metadata({ examples: [true] }),
          ),
          limits: v.optional(
            v.pipe(
              v.array(
                v.object({
                  time_period: v.pipe(
                    v.string(),
                    v.description('Time period for the limit'),
                    v.metadata({ examples: ['24h'] }),
                  ),
                  current_usage: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Current usage count'),
                    v.metadata({ examples: [5] }),
                  ),
                  max_allowed: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Maximum allowed usage'),
                    v.metadata({ examples: [100] }),
                  ),
                  limit_expiration_time: v.optional(
                    v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description('Unix timestamp when the limit resets'),
                      v.metadata({ examples: [1735689600] }),
                    ),
                  ),
                }),
              ),
              v.description('Rate limits for this action'),
            ),
          ),
        }),
      ),
      v.description('Available actions and their restrictions'),
    ),
  ),
})

export type CallPermissionCheckResponsePayload = v.InferOutput<
  typeof CallPermissionCheckResponsePayloadSchema
>

export const CallRequestPayloadSchema = v.object({
  messaging_product: v.pipe(
    v.string(),
    v.description('Messaging product'),
    v.metadata({ examples: ['whatsapp'] }),
  ),
  to: v.pipe(
    v.string(),
    v.description('The number being called (callee)'),
    v.metadata({ examples: ['14085551234'] }),
  ),
  action: v.pipe(
    v.picklist(['connect', 'pre_accept', 'accept', 'reject', 'terminate']),
    v.description('The action being taken on the given call ID'),
    v.metadata({ examples: ['connect'] }),
  ),
  session: v.optional(
    v.pipe(
      v.object({
        sdp_type: v.pipe(
          v.picklist(['offer', 'answer']),
          v.description('SDP type - "offer" for connect action, "answer" for accept action'),
          v.metadata({ examples: ['offer'] }),
        ),
        sdp: v.pipe(
          v.string(),
          v.description(
            'The SDP info of the device on the other end of the call. The SDP must be compliant with RFC 8866',
          ),
          v.metadata({
            examples: [
              'v=0\no=- 3626166318745852955 2 IN IP4 127.0.0.1\ns=-\nt=0 0\na=group:BUNDLE 0\na=extmap-allow-mixed\na=msid-semantic: WMS d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e\nm=audio 9 UDP/TLS/RTP/SAVPF 111 63 9 0 8 110 126\nc=IN IP4 0.0.0.0\na=rtcp:9 IN IP4 0.0.0.0\na=ice-ufrag:4g1c\na=ice-pwd:qY/Bb+jQzg5ICn6X4fhJQetk\na=ice-options:trickle\na=fingerprint:sha-256 35:47:24:24:9F:93:C4:3E:DB:37:7F:BB:ED:F8:20:B5:AD:AC:DC:35:C2:7D:67:EE:6C:35:54:DF:A6:00:5C:4A\na=setup:actpass\na=mid:0\na=extmap:1 urn:ietf:params:rtp-hdrext:ssrc-audio-level\na=extmap:2 http://www.webrtc.org/experiments/rtp-hdrext/abs-send-time\na=extmap:3 http://www.ietf.org/id/draft-holmer-rmcat-transport-wide-cc-extensions-01\na=extmap:4 urn:ietf:params:rtp-hdrext:sdes:mid\na=sendrecv\na=msid:d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e 5b4d3d96-ea9b-44a8-87e6-11a1ad21a3bc\na=rtcp-mux\na=rtpmap:111 opus/48000/2\na=rtcp-fb:111 transport-cc\na=fmtp:111 minptime=10;useinbandfec=1\na=rtpmap:63 red/48000/2\na=fmtp:63 111/111\na=rtpmap:9 G722/8000\na=rtpmap:0 PCMU/8000\na=rtpmap:8 PCMA/8000\na=rtpmap:110 telephone-event/48000\na=rtpmap:126 telephone-event/8000\na=ssrc:2220762577 cname:w/zwpg3jXNiTFTdZ\na=ssrc:2220762577 msid:d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e 5b4d3d96-ea9b-44a8-87e6-11a1ad21a3bc\n',
            ],
          }),
        ),
      }),
      v.description(
        'Contains the session description protocol (SDP) type and description language',
      ),
    ),
  ),
  biz_opaque_callback_data: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(512)),
      v.description(
        'An arbitrary string you can pass in that is useful for tracking and logging purposes. Any app subscribed to the "calls" webhook field on your WhatsApp Business Account can receive this string, as it is included in the calls object within the subsequent Call Terminate Webhook payload. Cloud API does not process this field. Maximum 512 characters\n',
      ),
      v.metadata({ examples: ['0fS5cePMok'] }),
    ),
  ),
})

export type CallRequestPayload = v.InferOutput<typeof CallRequestPayloadSchema>

export const CallTerminateRequestPayloadSchema = v.object({
  messaging_product: v.pipe(
    v.string(),
    v.description('Messaging product'),
    v.metadata({ examples: ['whatsapp'] }),
  ),
  call_id: v.pipe(
    v.string(),
    v.description('The WhatsApp call ID'),
    v.metadata({ examples: ['wacid.HBgLMTIxODU1NTI4MjgVAgARGCAyODRQIAFRoA'] }),
  ),
  action: v.pipe(
    v.literal('terminate'),
    v.description('Action to terminate the call'),
    v.metadata({ examples: ['terminate'] }),
  ),
})

export type CallTerminateRequestPayload = v.InferOutput<typeof CallTerminateRequestPayloadSchema>

export const CallResponsePayloadSchema = v.partial(
  v.object({
    messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
    calls: v.pipe(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['wacid.ABGGFjFVU2AfAgo6V'] })),
          }),
        ),
      ),
      v.metadata({ examples: [[{ id: 'wacid.ABGGFjFVU2AfAgo6V' }]] }),
    ),
  }),
)

export type CallResponsePayload = v.InferOutput<typeof CallResponsePayloadSchema>

export const CallTerminateResponsePayloadSchema = v.partial(
  v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
)

export type CallTerminateResponsePayload = v.InferOutput<typeof CallTerminateResponsePayloadSchema>

export const ErrorObjectSchema = v.object({
  message: v.pipe(v.string(), v.description('Human-readable description of the error')),
  type: v.pipe(v.string(), v.description('Error type classification')),
  code: v.pipe(v.pipe(v.number(), v.integer()), v.description('Numeric error code')),
})

export type ErrorObject = v.InferOutput<typeof ErrorObjectSchema>

export const ErrorResponseSchema = v.object({ error: ErrorObjectSchema })

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const ErrorObject1Schema = ErrorObjectSchema

export type ErrorObject1 = v.InferOutput<typeof ErrorObject1Schema>

export const ErrorResponse1Schema = ErrorResponseSchema

export type ErrorResponse1 = v.InferOutput<typeof ErrorResponse1Schema>

export const PagingInfoSchema = v.partial(
  v.object({
    cursors: v.partial(
      v.object({
        before: v.pipe(v.string(), v.description('Before cursor')),
        after: v.pipe(v.string(), v.description('After cursor')),
      }),
    ),
    previous: v.pipe(v.string(), v.description('Previous page URL')),
    next: v.pipe(v.string(), v.description('Next page URL')),
  }),
)

export type PagingInfo = v.InferOutput<typeof PagingInfoSchema>

export const LanguageObjectSchema = v.object({
  policy: v.pipe(
    v.literal('deterministic'),
    v.description('The language policy the message should follow.'),
    v.metadata({ examples: ['deterministic'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('The code of the language or locale to use (e.g., `"en"`, `"en_US"`).'),
    v.metadata({ examples: ['en_US'] }),
  ),
})

export type LanguageObject = v.InferOutput<typeof LanguageObjectSchema>

export const TemplateComponentSchema = v.object({
  type: v.pipe(
    v.picklist(['header', 'body', 'button']),
    v.description('Describes the component type.'),
  ),
  sub_type: v.optional(
    v.pipe(
      v.picklist(['quick_reply', 'url', 'catalog']),
      v.description(
        'Required when `type=button`. Not used for other types. Type of button to create.',
      ),
    ),
  ),
  parameters: v.optional(
    v.pipe(
      v.array(v.any()),
      v.description('Array of parameter objects with the content of the message.'),
    ),
  ),
  index: v.optional(
    v.pipe(
      v.pipe(v.string(), v.regex(/^[2-6, 11-14]$/)),
      v.description(
        'Required when `type=button`. Not used for other types. Position index of the button (0-9).',
      ),
      v.metadata({ examples: ['0'] }),
    ),
  ),
})

export type TemplateComponent = v.InferOutput<typeof TemplateComponentSchema>

export const TemplateObjectSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Name of the template.'),
    v.metadata({ examples: ['TEMPLATE_NAME'] }),
  ),
  language: v.pipe(
    LanguageObjectSchema,
    v.description(
      'Contains a `language` object. Specifies the language the template may be rendered in',
    ),
  ),
  components: v.optional(
    v.pipe(
      v.array(TemplateComponentSchema),
      v.description('Array of `components` objects containing the parameters of the message.'),
      v.metadata({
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
  ),
})

export type TemplateObject = v.InferOutput<typeof TemplateObjectSchema>

export const ParameterObjectSchema = v.object({
  type: v.pipe(
    v.picklist(['currency', 'date_time', 'document', 'image', 'text', 'video']),
    v.description(
      'Describes the parameter type. For text-based templates, only `"currency"`, `"date_time"`, and `"text"` are supported.',
    ),
  ),
})

export type ParameterObject = v.InferOutput<typeof ParameterObjectSchema>

export const HeaderComponentSchema = v.intersect([
  TemplateComponentSchema,
  v.partial(
    v.object({
      type: v.literal('header'),
      parameters: v.pipe(
        v.pipe(v.array(ParameterObjectSchema), v.minLength(1)),
        v.description(
          'Parameters for the header component, which can be `image`, `video`, `document`, or `text`. [15, 16]',
        ),
        v.metadata({
          examples: [
            [{ type: 'image', image: { link: 'http(s)://example.com/header_image.jpg' } }],
          ],
        }),
      ),
    }),
  ),
])

export type HeaderComponent = v.InferOutput<typeof HeaderComponentSchema>

export const BodyComponentSchema = v.intersect([
  TemplateComponentSchema,
  v.partial(
    v.object({
      type: v.literal('body'),
      parameters: v.pipe(
        v.array(ParameterObjectSchema),
        v.description(
          'Parameters for the body component, which can be `text`, `currency`, or `date_time`. [17]',
        ),
        v.metadata({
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
  ),
])

export type BodyComponent = v.InferOutput<typeof BodyComponentSchema>

export const ButtonParameterObjectSchema = v.object({
  type: v.pipe(
    v.picklist(['payload', 'text']),
    v.description('Indicates the type of parameter for the button.'),
  ),
})

export type ButtonParameterObject = v.InferOutput<typeof ButtonParameterObjectSchema>

export const ButtonComponentSchema = v.intersect([
  TemplateComponentSchema,
  v.object({
    type: v.optional(v.literal('button')),
    sub_type: v.picklist(['quick_reply', 'url', 'catalog']),
    index: v.pipe(v.string(), v.regex(/^[2-6, 11-14]$/)),
    parameters: v.pipe(
      v.pipe(v.array(ButtonParameterObjectSchema), v.minLength(1)),
      v.description(
        'Parameters for the button component, which are `payload` for quick reply or `text` for URL buttons.',
      ),
      v.metadata({ examples: [[{ type: 'payload', payload: 'VIEW_DETAILS_BUTTON_CLICK' }]] }),
    ),
  }),
])

export type ButtonComponent = v.InferOutput<typeof ButtonComponentSchema>

export const TextParameterSchema = v.intersect([
  ParameterObjectSchema,
  v.object({
    type: v.optional(v.literal('text')),
    text: v.pipe(v.pipe(v.string(), v.maxCodePoints(32768)), v.description("The message's text.")),
  }),
])

export type TextParameter = v.InferOutput<typeof TextParameterSchema>

export const CurrencyObjectSchema = v.object({
  fallback_value: v.pipe(
    v.string(),
    v.description('Default text if localization fails.'),
    v.metadata({ examples: ['USD $100.00'] }),
  ),
  code: v.pipe(
    v.string(),
    v.description('Currency code as defined in ISO 4217.'),
    v.metadata({ examples: ['USD'] }),
  ),
  amount_1000: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    v.description('Amount multiplied by 1000 (e.g., 100000 for $100.00).'),
    v.metadata({ examples: [100000] }),
  ),
})

export type CurrencyObject = v.InferOutput<typeof CurrencyObjectSchema>

export const CurrencyParameterSchema = v.intersect([
  ParameterObjectSchema,
  v.object({ type: v.optional(v.literal('currency')), currency: CurrencyObjectSchema }),
])

export type CurrencyParameter = v.InferOutput<typeof CurrencyParameterSchema>

export const DateTimeObjectSchema = v.object({
  fallback_value: v.pipe(
    v.string(),
    v.description('Default text. For Cloud API, this fallback value is always used.'),
    v.metadata({ examples: ['December 25, 2024'] }),
  ),
})

export type DateTimeObject = v.InferOutput<typeof DateTimeObjectSchema>

export const DateTimeParameterSchema = v.intersect([
  ParameterObjectSchema,
  v.object({ type: v.optional(v.literal('date_time')), date_time: DateTimeObjectSchema }),
])

export type DateTimeParameter = v.InferOutput<typeof DateTimeParameterSchema>

export const MediaObjectSchema = v.pipe(
  v.union([
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The media object ID. **Required when `link` is not used.**'),
        v.metadata({ examples: ['MEDIA_OBJECT_ID'] }),
      ),
    }),
    v.object({
      link: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The protocol and URL of the media to be sent (HTTP/HTTPS only).'),
        v.metadata({ examples: ['http(s)://example.com/media.mp4'] }),
      ),
    }),
  ]),
  v.description('A media object. Either `id` or `link` is required.'),
)

export type MediaObject = v.InferOutput<typeof MediaObjectSchema>

export const DocumentParameterSchema = v.intersect([
  ParameterObjectSchema,
  v.object({
    type: v.optional(v.literal('document')),
    document: v.pipe(
      MediaObjectSchema,
      v.description(
        'Only PDF documents are supported for media-based message templates. Captions not supported.',
      ),
    ),
  }),
])

export type DocumentParameter = v.InferOutput<typeof DocumentParameterSchema>

export const ImageParameterSchema = v.intersect([
  ParameterObjectSchema,
  v.object({
    type: v.optional(v.literal('image')),
    image: v.pipe(
      MediaObjectSchema,
      v.description('A media object of type image. Captions not supported. [15]'),
    ),
  }),
])

export type ImageParameter = v.InferOutput<typeof ImageParameterSchema>

export const VideoParameterSchema = v.intersect([
  ParameterObjectSchema,
  v.object({
    type: v.optional(v.literal('video')),
    video: v.pipe(
      MediaObjectSchema,
      v.description('A media object of type video. Captions not supported. [16]'),
    ),
  }),
])

export type VideoParameter = v.InferOutput<typeof VideoParameterSchema>

export const ButtonPayloadParameterSchema = v.intersect([
  ButtonParameterObjectSchema,
  v.object({
    type: v.optional(v.literal('payload')),
    payload: v.pipe(
      v.string(),
      v.description(
        'Developer-defined payload that is returned when the quick reply button is clicked.',
      ),
      v.metadata({ examples: ['USER_CLICKED_OPTION_A'] }),
    ),
  }),
])

export type ButtonPayloadParameter = v.InferOutput<typeof ButtonPayloadParameterSchema>

export const ButtonTextParameterSchema = v.intersect([
  ButtonParameterObjectSchema,
  v.object({
    type: v.optional(v.literal('text')),
    text: v.pipe(
      v.string(),
      v.description(
        'Developer-provided suffix that is appended to the predefined prefix URL in the template.',
      ),
      v.metadata({ examples: ['product-details-123'] }),
    ),
  }),
])

export type ButtonTextParameter = v.InferOutput<typeof ButtonTextParameterSchema>

export const MarketingMessageRequestPayloadSchema = v.strictObject({
  messaging_product: v.pipe(
    v.literal('whatsapp'),
    v.description('Messaging service used. Must be "whatsapp"'),
    v.metadata({ examples: ['whatsapp'] }),
  ),
  recipient_type: v.pipe(
    v.literal('individual'),
    v.description('Type of recipient. Must be "individual"'),
    v.metadata({ examples: ['individual'] }),
  ),
  to: v.pipe(
    v.string(),
    v.description('WhatsApp ID or phone number of the message recipient'),
    v.metadata({ examples: ['16315552222'] }),
  ),
  type: v.pipe(
    v.literal('template'),
    v.description('Type of message. Must be "template" for marketing messages'),
  ),
  template: TemplateObjectSchema,
  product_policy: v.optional(
    v.pipe(
      v.picklist(['CLOUD_API_FALLBACK', 'STRICT']),
      v.description('Optional product policy setting'),
      v.metadata({ examples: ['CLOUD_API_FALLBACK'] }),
    ),
  ),
  message_activity_sharing: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Optional flag to control message activity sharing'),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type MarketingMessageRequestPayload = v.InferOutput<
  typeof MarketingMessageRequestPayloadSchema
>

export const MessageStatusSchema = v.pipe(
  v.picklist(['accepted', 'held_for_quality_assessment', 'paused']),
  v.description(
    'The status of a WhatsApp message:\n- `accepted`: The message has been accepted by WhatsApp and is being processed\n- `held_for_quality_assessment`: The message is being held for quality assessment before delivery\n- `paused`: The message delivery has been paused\n',
  ),
)

export type MessageStatus = v.InferOutput<typeof MessageStatusSchema>

export const MarketingMessageResponsePayloadSchema = v.partial(
  v.object({
    contacts: v.pipe(
      v.array(
        v.partial(
          v.object({
            input: v.pipe(v.string(), v.metadata({ examples: ['16315552222'] })),
            wa_id: v.pipe(v.string(), v.metadata({ examples: ['16315552222'] })),
          }),
        ),
      ),
      v.metadata({ examples: [[{ input: '16315552222', wa_id: '16315552222' }]] }),
    ),
    messages: v.pipe(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww'] })),
            message_status: MessageStatusSchema,
          }),
        ),
      ),
      v.metadata({
        examples: [[{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww', message_status: 'accepted' }]],
      }),
    ),
    messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
  }),
)

export type MarketingMessageResponsePayload = v.InferOutput<
  typeof MarketingMessageResponsePayloadSchema
>

export const MessageContextSchema = v.pipe(
  v.partial(
    v.object({
      message_id: v.pipe(
        v.string(),
        v.description('The ID of the message to which this message is a reply.'),
        v.metadata({ examples: ['wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww'] }),
      ),
    }),
  ),
  v.description('Context information for replying to a message'),
)

export type MessageContext = v.InferOutput<typeof MessageContextSchema>

export const BaseMessagePropertiesSchema = v.pipe(
  v.object({
    messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
    recipient_type: v.pipe(
      v.picklist(['individual', 'group']),
      v.description('The type of recipient.'),
      v.metadata({ examples: ['individual'] }),
    ),
    to: v.pipe(
      v.string(),
      v.description(
        "The recipient's phone number for individual messages, and group-id for group message.",
      ),
      v.metadata({ examples: ['19505550005'] }),
    ),
    type: v.pipe(v.string(), v.description('The type of message')),
    context: v.optional(MessageContextSchema),
  }),
  v.description('Common properties shared by all message types'),
)

export type BaseMessageProperties = v.InferOutput<typeof BaseMessagePropertiesSchema>

export const MediaObject1Schema = v.pipe(
  v.union([
    v.strictObject({
      id: v.pipe(
        v.string(),
        v.description('The media object ID. **Required when `link` is not used.**'),
        v.metadata({ examples: ['MEDIA_OBJECT_ID'] }),
      ),
      caption: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('Optional caption for the media'),
        ),
      ),
    }),
    v.strictObject({
      link: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The protocol and URL of the media to be sent (HTTP/HTTPS only).'),
        v.metadata({ examples: ['http(s)://example.com/media.mp4'] }),
      ),
      caption: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description('Optional caption for the media'),
        ),
      ),
    }),
  ]),
  v.description('A media object. Either `id` or `link` is required.'),
)

export type MediaObject1 = v.InferOutput<typeof MediaObject1Schema>

export const TextMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.strictObject({
    type: v.optional(v.literal('text')),
    text: v.partial(
      v.strictObject({
        body: v.pipe(
          v.string(),
          v.description('The text of the message.'),
          v.metadata({ examples: ['Hello World!'] }),
        ),
        preview_url: v.boolean(),
      }),
    ),
  }),
])

export type TextMessage = v.InferOutput<typeof TextMessageSchema>

export const AudioMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.strictObject({ type: v.optional(v.literal('audio')), audio: MediaObjectSchema }),
])

export type AudioMessage = v.InferOutput<typeof AudioMessageSchema>

export const DocumentMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.strictObject({ type: v.optional(v.literal('document')), document: MediaObjectSchema }),
])

export type DocumentMessage = v.InferOutput<typeof DocumentMessageSchema>

export const ImageMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.strictObject({ type: v.optional(v.literal('image')), image: MediaObjectSchema }),
])

export type ImageMessage = v.InferOutput<typeof ImageMessageSchema>

export const LocationMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.strictObject({
    type: v.optional(v.literal('location')),
    location: v.partial(
      v.strictObject({
        address: v.pipe(
          v.string(),
          v.description('The address of the location.'),
          v.metadata({ examples: ['1 Hacker Way, Menlo Park, CA 94025'] }),
        ),
        latitude: v.pipe(
          v.string(),
          v.description('The latitude of the location.'),
          v.metadata({ examples: [37.4847] }),
        ),
        longitude: v.pipe(
          v.string(),
          v.description('The longitude of the location.'),
          v.metadata({ examples: [-122.1486] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the location.'),
          v.metadata({ examples: ['Meta HQ'] }),
        ),
      }),
    ),
  }),
])

export type LocationMessage = v.InferOutput<typeof LocationMessageSchema>

export const VideoMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.strictObject({ type: v.optional(v.literal('video')), video: MediaObjectSchema }),
])

export type VideoMessage = v.InferOutput<typeof VideoMessageSchema>

export const StickerMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.strictObject({
    type: v.optional(v.literal('sticker')),
    sticker: v.union([
      v.strictObject({ id: v.pipe(v.string(), v.description('The ID of the sticker.')) }),
      v.strictObject({ link: v.pipe(v.string(), v.description('The URL of the sticker.')) }),
    ]),
  }),
])

export type StickerMessage = v.InferOutput<typeof StickerMessageSchema>

export const ReactionMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.strictObject({
    type: v.optional(v.literal('reaction')),
    reaction: v.partial(
      v.strictObject({
        emoji: v.pipe(v.string(), v.description('emoji')),
        message_id: v.pipe(v.string(), v.description('reacted message-id')),
      }),
    ),
  }),
])

export type ReactionMessage = v.InferOutput<typeof ReactionMessageSchema>

export const HeaderObjectSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist(['text', 'video', 'image', 'document']),
      v.description('The header type.'),
    ),
    text: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(60)),
        v.description(
          "Text for the header. Required if 'type' is 'text'. Emojis supported, no markdown.",
        ),
      ),
    ),
    sub_text: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(60)),
        v.description('Optional sub-text for the header. Emojis supported, no markdown.'),
      ),
    ),
    document: v.optional(
      v.pipe(
        MediaObjectSchema,
        v.description(
          "Contains the media object for this document. Required if 'type' is 'document'.",
        ),
      ),
    ),
    image: v.optional(
      v.pipe(
        MediaObjectSchema,
        v.description("Contains the media object for this image. Required if 'type' is 'image'."),
      ),
    ),
    video: v.optional(
      v.pipe(
        MediaObjectSchema,
        v.description("Contains the media object for this video. Required if 'type' is 'video'."),
      ),
    ),
  }),
  v.description(
    "Header content displayed on top of a message. Required for 'product_list' type. Cannot be set for 'product' type.",
  ),
)

export type HeaderObject = v.InferOutput<typeof HeaderObjectSchema>

export const BodyObjectSchema = v.pipe(
  v.object({
    text: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description('The content of the message body. Emojis and markdown are supported.'),
    ),
  }),
  v.description(
    "An object with the body of the message. Optional for 'product' type, required for other interactive message types.",
  ),
)

export type BodyObject = v.InferOutput<typeof BodyObjectSchema>

export const FooterObjectSchema = v.pipe(
  v.object({
    text: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(60)),
      v.description('The footer content. Emojis, markdown, and links are supported.'),
    ),
  }),
  v.description('An object with the footer of the message. Optional.'),
)

export type FooterObject = v.InferOutput<typeof FooterObjectSchema>

export const SectionObjectSchema = v.pipe(
  v.partial(
    v.object({
      title: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(24)),
        v.description(
          'Title of the section. Required if the message has more than one section. Max 24 characters.',
        ),
      ),
      product_items: v.pipe(
        v.pipe(
          v.array(
            v.object({
              product_retailer_id: v.pipe(
                v.string(),
                v.description('Unique identifier of the product in a catalog.'),
              ),
            }),
          ),
          v.minLength(1),
          v.maxLength(30),
        ),
        v.description('Array of product objects.'),
      ),
      rows: v.pipe(
        v.pipe(
          v.array(
            v.object({
              id: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(200)),
                v.description('Unique row identifier.'),
              ),
              title: v.pipe(v.pipe(v.string(), v.maxCodePoints(24)), v.description('Row title.')),
              description: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(72)),
                  v.description('Optional row description.'),
                ),
              ),
            }),
          ),
          v.maxLength(10),
        ),
        v.description('Contains a list of rows.'),
      ),
    }),
  ),
  v.description('A section object, used in List Messages and Multi-Product Messages.'),
)

export type SectionObject = v.InferOutput<typeof SectionObjectSchema>

export const ActionObjectSchema = v.pipe(
  v.union([
    v.object({
      button: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(20)),
        v.description(
          'Button content for List Messages. Cannot be empty, must be unique. Emojis supported, no markdown.',
        ),
      ),
      sections: v.pipe(
        v.pipe(v.array(SectionObjectSchema), v.minLength(1), v.maxLength(10)),
        v.description('Array of section objects.'),
      ),
    }),
    v.object({
      buttons: v.pipe(
        v.pipe(
          v.array(
            v.object({
              type: v.pipe(
                v.literal('reply'),
                v.description('Only supported type is "reply" for Reply Button.'),
              ),
              reply: v.object({
                id: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(256)),
                  v.description('Unique identifier for your button. No leading/trailing spaces.'),
                ),
                title: v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(20)),
                  v.description(
                    'Button title. Cannot be empty, must be unique. Emojis supported, no markdown.',
                  ),
                ),
              }),
            }),
          ),
          v.minLength(1),
          v.maxLength(3),
        ),
        v.description('Array of button objects.'),
      ),
    }),
    v.object({
      catalog_id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier of the Facebook catalog linked to your WhatsApp Business Account.',
        ),
      ),
      product_retailer_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of the product in a catalog. Required for Single Product Messages.',
          ),
        ),
      ),
      sections: v.optional(
        v.pipe(
          v.pipe(v.array(SectionObjectSchema), v.minLength(1), v.maxLength(10)),
          v.description('Array of section objects.'),
        ),
      ),
    }),
    v.object({
      name: v.literal('catalog_message'),
      parameters: v.object({
        thumbnail_product_retailer_id: v.pipe(
          v.string(),
          v.description('Product retailer ID for the thumbnail.'),
        ),
      }),
    }),
    v.object({ name: v.literal('flow'), parameters: v.union([v.any(), v.any()]) }),
    v.object({ name: v.literal('call_permission_request') }),
  ]),
  v.description(
    'Action you want the user to perform after reading the message. Its structure varies by interactive message type.',
  ),
)

export type ActionObject = v.InferOutput<typeof ActionObjectSchema>

export const InteractiveObjectSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.picklist([
        'button',
        'call_permission_request',
        'catalog_message',
        'list',
        'product',
        'product_list',
        'flow',
      ]),
      v.description('The type of interactive message to send.'),
    ),
    header: v.optional(HeaderObjectSchema),
    body: v.optional(BodyObjectSchema),
    footer: v.optional(FooterObjectSchema),
    action: ActionObjectSchema,
  }),
  v.description('An object containing the content for an interactive message.'),
)

export type InteractiveObject = v.InferOutput<typeof InteractiveObjectSchema>

export const InteractiveMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.strictObject({
    type: v.optional(v.literal('interactive')),
    interactive: InteractiveObjectSchema,
  }),
])

export type InteractiveMessage = v.InferOutput<typeof InteractiveMessageSchema>

export const TemplateMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.object({ type: v.optional(v.literal('template')), template: TemplateObjectSchema }),
])

export type TemplateMessage = v.InferOutput<typeof TemplateMessageSchema>

export const AddressObjectSchema = v.partial(
  v.strictObject({
    city: v.pipe(v.string(), v.description('City name'), v.metadata({ examples: ['Menlo Park'] })),
    country: v.pipe(
      v.string(),
      v.description('Full country name'),
      v.metadata({ examples: ['United States'] }),
    ),
    country_code: v.pipe(
      v.string(),
      v.description('Two-letter ISO country code'),
      v.metadata({ examples: ['us'] }),
    ),
    state: v.pipe(
      v.string(),
      v.description('State abbreviation'),
      v.metadata({ examples: ['CA'] }),
    ),
    street: v.pipe(
      v.string(),
      v.description('Street address'),
      v.metadata({ examples: ['1 Hacker Way'] }),
    ),
    type: v.pipe(v.picklist(['HOME', 'WORK']), v.description('Address type')),
    zip: v.pipe(v.string(), v.description('ZIP code'), v.metadata({ examples: ['94025'] })),
  }),
)

export type AddressObject = v.InferOutput<typeof AddressObjectSchema>

export const EmailObjectSchema = v.strictObject({
  email: v.pipe(
    v.pipe(v.string(), v.email()),
    v.description('Email address'),
    v.metadata({ examples: ['test@fb.com'] }),
  ),
  type: v.optional(v.pipe(v.picklist(['HOME', 'WORK']), v.description('Email type'))),
})

export type EmailObject = v.InferOutput<typeof EmailObjectSchema>

export const NameObjectSchema = v.partial(
  v.strictObject({
    first_name: v.pipe(v.string(), v.description('First name'), v.metadata({ examples: ['John'] })),
    formatted_name: v.pipe(
      v.string(),
      v.description('Formatted full name'),
      v.metadata({ examples: ['John Smith'] }),
    ),
    last_name: v.pipe(v.string(), v.description('Last name'), v.metadata({ examples: ['Smith'] })),
    middle_name: v.pipe(v.string(), v.description('Middle name'), v.metadata({ examples: ['D.'] })),
    prefix: v.pipe(v.string(), v.description('Name prefix'), v.metadata({ examples: ['Dr'] })),
    suffix: v.pipe(v.string(), v.description('Name suffix'), v.metadata({ examples: ['Jr'] })),
  }),
)

export type NameObject = v.InferOutput<typeof NameObjectSchema>

export const OrganizationObjectSchema = v.partial(
  v.strictObject({
    company: v.pipe(
      v.string(),
      v.description('Company name'),
      v.metadata({ examples: ['WhatsApp'] }),
    ),
    department: v.pipe(
      v.string(),
      v.description('Department name'),
      v.metadata({ examples: ['Design'] }),
    ),
    title: v.pipe(v.string(), v.description('Job title'), v.metadata({ examples: ['Manager'] })),
  }),
)

export type OrganizationObject = v.InferOutput<typeof OrganizationObjectSchema>

export const PhoneObjectSchema = v.strictObject({
  phone: v.pipe(
    v.string(),
    v.description('Phone number'),
    v.metadata({ examples: ['+1 (650) 555-1234'] }),
  ),
  type: v.optional(v.pipe(v.picklist(['HOME', 'WORK']), v.description('Phone type'))),
  wa_id: v.optional(
    v.pipe(v.string(), v.description('WhatsApp ID'), v.metadata({ examples: ['16505551234'] })),
  ),
})

export type PhoneObject = v.InferOutput<typeof PhoneObjectSchema>

export const UrlObjectSchema = v.strictObject({
  type: v.optional(v.pipe(v.picklist(['HOME', 'WORK']), v.description('URL type'))),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('URL'),
    v.metadata({ examples: ['https://www.facebook.com'] }),
  ),
})

export type UrlObject = v.InferOutput<typeof UrlObjectSchema>

export const ContactObjectSchema = v.partial(
  v.strictObject({
    addresses: v.pipe(v.array(AddressObjectSchema), v.description('Full contact address(es)')),
    birthday: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Date of birth (YYYY-MM-DD format)'),
      v.metadata({ examples: ['2012-08-18'] }),
    ),
    emails: v.pipe(v.array(EmailObjectSchema), v.description('Contact email address(es)')),
    name: v.pipe(NameObjectSchema, v.description('Contact name object')),
    org: v.pipe(OrganizationObjectSchema, v.description('Contact organization information')),
    phones: v.pipe(v.array(PhoneObjectSchema), v.description('Contact phone number(s)')),
    urls: v.pipe(v.array(UrlObjectSchema), v.description('Contact URL(s)')),
  }),
)

export type ContactObject = v.InferOutput<typeof ContactObjectSchema>

export const ContactsMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.strictObject({
    type: v.optional(v.literal('contacts')),
    contacts: v.pipe(v.array(ContactObjectSchema), v.minLength(1), v.maxLength(5)),
  }),
])

export type ContactsMessage = v.InferOutput<typeof ContactsMessageSchema>

export const MessageSchema = v.union([
  v.intersect([TextMessageSchema, v.object({ type: v.literal('text') })]),
  v.intersect([AudioMessageSchema, v.object({ type: v.literal('audio') })]),
  v.intersect([DocumentMessageSchema, v.object({ type: v.literal('document') })]),
  v.intersect([ImageMessageSchema, v.object({ type: v.literal('image') })]),
  v.intersect([LocationMessageSchema, v.object({ type: v.literal('location') })]),
  v.intersect([VideoMessageSchema, v.object({ type: v.literal('video') })]),
  v.intersect([StickerMessageSchema, v.object({ type: v.literal('sticker') })]),
  v.intersect([ReactionMessageSchema, v.object({ type: v.literal('reaction') })]),
  v.intersect([InteractiveMessageSchema, v.object({ type: v.literal('interactive') })]),
  v.intersect([TemplateMessageSchema, v.object({ type: v.literal('template') })]),
  v.intersect([ContactsMessageSchema, v.object({ type: v.literal('contacts') })]),
])

export type Message = v.InferOutput<typeof MessageSchema>

export const MessageResponsePayloadSchema = v.partial(
  v.object({
    contacts: v.pipe(
      v.array(
        v.partial(
          v.object({
            input: v.pipe(v.string(), v.metadata({ examples: ['48XXXXXXXXX'] })),
            wa_id: v.pipe(v.string(), v.metadata({ examples: ['48XXXXXXXXX '] })),
          }),
        ),
      ),
      v.metadata({ examples: [[{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }]] }),
    ),
    messages: v.pipe(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww'] })),
            message_status: MessageStatusSchema,
          }),
        ),
      ),
      v.metadata({
        examples: [[{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww', message_status: 'accepted' }]],
      }),
    ),
    messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
  }),
)

export type MessageResponsePayload = v.InferOutput<typeof MessageResponsePayloadSchema>

export const MarkMessageRequestPayloadSchema = v.object({
  message_id: v.pipe(v.string(), v.metadata({ examples: ['wamid.234123'] })),
  messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
  status: v.pipe(v.string(), v.metadata({ examples: ['read'] })),
})

export type MarkMessageRequestPayload = v.InferOutput<typeof MarkMessageRequestPayloadSchema>

export const MarkMessageResponsePayloadSchema = v.partial(
  v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
)

export type MarkMessageResponsePayload = v.InferOutput<typeof MarkMessageResponsePayloadSchema>

export const QrCodeDetailsSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z2-7]{14}$/)),
      v.description('Unique 14-character QR code identifier'),
      v.metadata({ examples: ['ANED2T5QRU7HG1'] }),
    ),
    prefilled_message: v.pipe(
      v.string(),
      v.description('Pre-filled message text that appears in customer chat'),
      v.metadata({ examples: ["Hi! I'm interested in your products. Can you help me?"] }),
    ),
    deep_link_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('WhatsApp deep link URL for direct conversation initiation'),
      v.metadata({ examples: ['https://wa.me/message/ANED2T5QRU7HG1'] }),
    ),
    creation_time: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Unix timestamp when QR code was created (first-party apps only)'),
        v.metadata({ examples: [1672531200] }),
      ),
    ),
    qr_image_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('QR code image download URL (when format specified in fields)'),
        v.metadata({
          examples: [
            'https://scontent-iad3-1.xx.fbcdn.net/m1/v/t6/An-H7T8OyTqO07lcRGHlKteuPMKDnx07nua3dGb4i560bVxDscweOV4KoKD_4wCDFoHR_C5LyVjxQISKPxwora1bbFhUEo2nA19ZPLBUVoQSmV12l1x-nuu312jKty-5rmojmde_a0g?ccb=10-5&oh=00_AfASq_vjojFza_9A-HDeRgHM3wZ8yjNprpYBjNKOn8RkSg&oe=64550A9E&_nc_sid=f36290',
          ],
        }),
      ),
    ),
  }),
  v.description('Complete details of a message QR code'),
)

export type QrCodeDetails = v.InferOutput<typeof QrCodeDetailsSchema>

export const QrCodeListSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(QrCodeDetailsSchema), v.description('Array of QR code objects')),
    paging: v.optional(
      v.pipe(
        v.partial(
          v.object({
            cursors: v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description('Cursor for accessing the previous page of results'),
                  v.metadata({ examples: ['MTYwNDYxNzIwMA=='] }),
                ),
                after: v.pipe(
                  v.string(),
                  v.description('Cursor for accessing the next page of results'),
                  v.metadata({ examples: ['MTYwNDYxNzIwMQ=='] }),
                ),
              }),
            ),
            previous: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('URL for the previous page of results'),
              v.metadata({
                examples: [
                  'https://graph.facebook.com/v23.0/1234567890123456/message_qrdls?before=MTYwNDYxNzIwMA==',
                ],
              }),
            ),
            next: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('URL for the next page of results'),
              v.metadata({
                examples: [
                  'https://graph.facebook.com/v23.0/1234567890123456/message_qrdls?after=MTYwNDYxNzIwMQ==',
                ],
              }),
            ),
          }),
        ),
        v.description(
          'Pagination information for navigating through large result sets.\nContains cursors for accessing previous and next pages of results.\n',
        ),
      ),
    ),
  }),
  v.description('List of message QR codes with pagination information'),
)

export type QrCodeList = v.InferOutput<typeof QrCodeListSchema>

export const CreateQrCodeRequestSchema = v.pipe(
  v.object({
    prefilled_message: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(140)),
      v.description('Pre-filled message text (max 140 characters) that appears in customer chat'),
      v.metadata({ examples: ["Hi! I'm interested in your products. Can you help me?"] }),
    ),
    generate_qr_image: v.optional(
      v.pipe(
        v.picklist(['PNG', 'SVG']),
        v.description('QR image format. When specified, response includes qr_image_url'),
        v.metadata({ examples: ['SVG'] }),
      ),
    ),
  }),
  v.description('Request payload for creating a new message QR code'),
)

export type CreateQrCodeRequest = v.InferOutput<typeof CreateQrCodeRequestSchema>

export const UpdateQrCodeRequestSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z2-7]{14}$/), v.codePoints(14)),
      v.description('14-character QR code identifier to update'),
      v.metadata({ examples: ['ANED2T5QRU7HG1'] }),
    ),
    prefilled_message: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(140)),
      v.description('New pre-filled message text (max 140 characters)'),
      v.metadata({ examples: ["Hello! I'd like to know more about your latest offers."] }),
    ),
  }),
  v.description('Request payload for updating an existing message QR code'),
)

export type UpdateQrCodeRequest = v.InferOutput<typeof UpdateQrCodeRequestSchema>

export const QrCodeResponseSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-Z2-7]{14}$/)),
      v.description(
        'Unique 14-character identifier for the QR code. This code is used\nfor future updates or deletions.\n',
      ),
      v.metadata({ examples: ['ANED2T5QRU7HG1'] }),
    ),
    prefilled_message: v.pipe(
      v.string(),
      v.description(
        'The pre-filled message text associated with this QR code.\nThis text appears when customers use the QR code.\n',
      ),
      v.metadata({ examples: ["Hi! I'm interested in your products. Can you help me?"] }),
    ),
    deep_link_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'WhatsApp deep link URL that can be used directly without QR code scanning.\nCustomers can click this link to start a conversation with the pre-filled message.\n',
      ),
      v.metadata({ examples: ['https://wa.me/message/ANED2T5QRU7HG1'] }),
    ),
    qr_image_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'URL to download the QR code image. Only present if generate_qr_image\nparameter was specified in the request. Image format matches the requested format.\n',
        ),
        v.metadata({
          examples: [
            'https://scontent-iad3-2.xx.fbcdn.net/m1/v/t6/An-psFmLBls2NFXnhhkSVqwIHEqCTQoNKTLxxlOeci0Wbsukd2RLiwZalHrXwqT5RTFSzOhyw6OLvJJO0itaQtJI1BS2WkNcV67wR3GNx7ZX1tFSNCbpo1e6KPptKF1GbVGzmUfkgSPX?ccb=10-5&oh=00_AfAOAr6oRA2OKV_Ur3GUh4em57sACxUkfhXHsObiFrxOsA&oe=64DCCEF6&_nc_sid=5a413f',
          ],
        }),
      ),
    ),
  }),
  v.description('Response containing QR code details after creation or update'),
)

export type QrCodeResponse = v.InferOutput<typeof QrCodeResponseSchema>

export const GraphAPIError2Schema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable error message'),
        v.metadata({
          examples: ['Invalid prefilled_message length. Maximum 140 characters allowed'],
        }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Error category type'),
        v.metadata({ examples: ['OAuthException'] }),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric error code'),
        v.metadata({ examples: [100] }),
      ),
      error_subcode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('More specific error subcode when available'),
          v.metadata({ examples: [33] }),
        ),
      ),
      fbtrace_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique identifier for debugging and support requests with Meta'),
          v.metadata({ examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'] }),
        ),
      ),
      is_transient: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this error is temporary and the request should be retried',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      error_user_title: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error title for display purposes'),
          v.metadata({ examples: ['Invalid Request'] }),
        ),
      ),
      error_user_msg: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error message for display purposes'),
          v.metadata({
            examples: [
              'The message text you provided is too long. Please keep it under 140 characters.',
            ],
          }),
        ),
      ),
    }),
  }),
  v.description('Standard Graph API error response'),
)

export type GraphAPIError2 = v.InferOutput<typeof GraphAPIError2Schema>

export const QrCodeResponse1Schema = v.pipe(
  v.object({
    data: v.pipe(
      v.pipe(v.array(QrCodeDetailsSchema), v.length(1)),
      v.description(
        'Array containing the single QR code object (maintains consistency with collection endpoint)',
      ),
    ),
  }),
  v.description('Individual QR code response containing a single QR code in data array format'),
)

export type QrCodeResponse1 = v.InferOutput<typeof QrCodeResponse1Schema>

export const DeleteQrCodeResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the QR code was successfully deleted'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('Response confirming successful QR code deletion'),
)

export type DeleteQrCodeResponse = v.InferOutput<typeof DeleteQrCodeResponseSchema>

export const GraphAPIError3Schema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable error message'),
        v.metadata({ examples: ['QR code not found'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Error category type'),
        v.metadata({ examples: ['OAuthException'] }),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric error code'),
        v.metadata({ examples: [100] }),
      ),
      error_subcode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('More specific error subcode when available'),
          v.metadata({ examples: [33] }),
        ),
      ),
      fbtrace_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique identifier for debugging and support requests with Meta'),
          v.metadata({ examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'] }),
        ),
      ),
      is_transient: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this error is temporary and the request should be retried',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      error_user_title: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error title for display purposes'),
          v.metadata({ examples: ['QR Code Not Found'] }),
        ),
      ),
      error_user_msg: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error message for display purposes'),
          v.metadata({
            examples: ["The QR code you're trying to access doesn't exist or has been deleted"],
          }),
        ),
      ),
    }),
  }),
  v.description('Standard Graph API error response'),
)

export type GraphAPIError3 = v.InferOutput<typeof GraphAPIError3Schema>

export const EncryptedMessageRequestSchema = v.strictObject({
  messaging_product: v.pipe(
    v.literal('whatsapp'),
    v.description('Messaging service used for the request. Use whatsapp.'),
    v.metadata({ examples: ['whatsapp'] }),
  ),
  encrypted_contents: v.pipe(
    v.string(),
    v.description(
      'JWE payload with encrypted messages structure. This should be a valid JWE token containing the encrypted message payload.',
    ),
    v.metadata({ examples: ['eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ...'] }),
  ),
})

export type EncryptedMessageRequest = v.InferOutput<typeof EncryptedMessageRequestSchema>

export const EncryptedMessageResponseSchema = v.object({
  encrypted_contents: v.pipe(
    v.string(),
    v.description(
      'JWE payload with encrypted messages response structure. Contains the encrypted response from the WhatsApp Business API.',
    ),
    v.metadata({ examples: ['eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ...'] }),
  ),
})

export type EncryptedMessageResponse = v.InferOutput<typeof EncryptedMessageResponseSchema>

export const ErrorResponse2Schema = v.partial(
  v.object({
    error: v.partial(
      v.object({
        message: v.pipe(
          v.string(),
          v.description('Error message describing what went wrong'),
          v.metadata({ examples: ['Invalid JWE token format'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('Error type'),
          v.metadata({ examples: ['OAuthException'] }),
        ),
        code: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Error code'),
          v.metadata({ examples: [400] }),
        ),
        error_subcode: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Error subcode for more specific error identification'),
          v.metadata({ examples: [1234567] }),
        ),
      }),
    ),
  }),
)

export type ErrorResponse2 = v.InferOutput<typeof ErrorResponse2Schema>

export const WhatsAppBusinessAppealStatusSchema = v.pipe(
  v.picklist(['PENDING', 'APPROVED', 'REJECTED', 'UNDER_REVIEW', 'EXPIRED', 'CANCELLED']),
  v.description('Official Business Account appeal and verification status'),
  v.metadata({ examples: ['PENDING'] }),
)

export type WhatsAppBusinessAppealStatus = v.InferOutput<typeof WhatsAppBusinessAppealStatusSchema>

export const OfficialBusinessAccountStatusSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the WhatsApp Business Account phone number'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    oba_status: WhatsAppBusinessAppealStatusSchema,
    status_message: v.pipe(
      v.string(),
      v.description(
        'Human-readable message describing the current Official Business Account status',
      ),
      v.metadata({ examples: ['Your Official Business Account application is under review'] }),
    ),
  }),
  v.description(
    'Official Business Account status information for a WhatsApp Business Account phone number',
  ),
)

export type OfficialBusinessAccountStatus = v.InferOutput<
  typeof OfficialBusinessAccountStatusSchema
>

export const OfficialBusinessAccountUpdateRequestSchema = v.pipe(
  v.object({
    business_website_url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Official business website URL'),
      v.metadata({ examples: ['https://www.meta.com'] }),
    ),
    primary_country_of_operation: v.pipe(
      v.string(),
      v.description('Primary country where the business operates'),
      v.metadata({ examples: ['US'] }),
    ),
    primary_language: v.optional(
      v.pipe(
        v.string(),
        v.description('Primary language used by the business'),
        v.metadata({ examples: ['en_US'] }),
      ),
    ),
    parent_business_or_brand: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Parent business or brand name'),
        v.metadata({ examples: ['Acme Corporation Ltd'] }),
      ),
    ),
    supporting_links: v.optional(
      v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.url())), v.minLength(5), v.maxLength(10)),
        v.description(
          'Supporting links that demonstrate business notability (minimum 5, maximum 10)',
        ),
        v.metadata({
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
    ),
    additional_supporting_information: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1000)),
        v.description(
          'Additional information to support the Official Business Account application',
        ),
        v.metadata({ examples: ['Leading provider of innovative business solutions'] }),
      ),
    ),
  }),
  v.description('Request payload for updating Official Business Account status'),
)

export type OfficialBusinessAccountUpdateRequest = v.InferOutput<
  typeof OfficialBusinessAccountUpdateRequestSchema
>

export const OfficialBusinessAccountUpdateResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates if the operation was successful'),
      v.metadata({ examples: [true] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Human-readable message describing the result of the operation'),
      v.metadata({ examples: ['Official Business Account application submitted successfully'] }),
    ),
    updated_status: v.optional(OfficialBusinessAccountStatusSchema),
    tracking_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for tracking the application/update request'),
        v.metadata({ examples: ['oba_req_1234567890abcdef'] }),
      ),
    ),
  }),
  v.description('Response for Official Business Account status update operation'),
)

export type OfficialBusinessAccountUpdateResponse = v.InferOutput<
  typeof OfficialBusinessAccountUpdateResponseSchema
>

export const PhoneNumberInfoSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID associated with the phone number'),
        v.metadata({ examples: ['1906385232743451'] }),
      ),
      display_phone_number: v.pipe(
        v.string(),
        v.description('The string representation of the phone number'),
        v.metadata({ examples: ['+1 631-555-5555'] }),
      ),
      verified_name: v.pipe(
        v.string(),
        v.description('The verified name associated with the phone number'),
        v.metadata({ examples: ["Jasper's Market"] }),
      ),
      quality_rating: v.pipe(
        v.picklist(['GREEN', 'YELLOW', 'RED', 'NA']),
        v.description(
          'The quality rating of the phone number based on how messages have been received by recipients in recent days.\n- GREEN: High Quality\n- YELLOW: Medium Quality\n- RED: Low Quality\n- NA: Quality has not been determined\n',
        ),
        v.metadata({ examples: ['GREEN'] }),
      ),
      code_verification_status: v.pipe(
        v.picklist(['VERIFIED', 'UNVERIFIED']),
        v.description(
          'The two-step verification status for the phone number indicating whether the number has completed two-step verification.\n- VERIFIED: Phone number has completed two-step verification\n- UNVERIFIED: Two-step verification is pending or incomplete\n',
        ),
        v.metadata({ examples: ['VERIFIED'] }),
      ),
      name_status: v.pipe(
        v.picklist([
          'APPROVED',
          'AVAILABLE_WITHOUT_REVIEW',
          'DECLINED',
          'EXPIRED',
          'PENDING_REVIEW',
          'NONE',
        ]),
        v.description(
          'The status of a display name associated with a specific phone number.\n- APPROVED: The display name has been approved and is ready to use.\n- AVAILABLE_WITHOUT_REVIEW: The display name is ready to use without review.\n- DECLINED: The display name has not been approved.\n- EXPIRED: The display name approval has expired.\n- PENDING_REVIEW: The display name is under review.\n- NONE: No display name verification request exists.\n',
        ),
        v.metadata({ examples: ['AVAILABLE_WITHOUT_REVIEW'] }),
      ),
    }),
  ),
  v.description('Phone number information and status'),
)

export type PhoneNumberInfo = v.InferOutput<typeof PhoneNumberInfoSchema>

export const MessageRequestSchema = v.pipe(
  v.object({
    messaging_product: v.pipe(
      v.literal('whatsapp'),
      v.description('Messaging service used for the request'),
      v.metadata({ examples: ['whatsapp'] }),
    ),
    recipient_type: v.pipe(
      v.optional(v.picklist(['individual', 'group']), 'individual'),
      v.description('Type of recipient'),
      v.metadata({ examples: ['individual'] }),
    ),
    to: v.pipe(
      v.string(),
      v.description("Recipient's phone number (with country code) or group ID"),
      v.metadata({ examples: ['+1234567890'] }),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('Type of message being sent'),
      v.metadata({ examples: ['text'] }),
    ),
    text: v.optional(TextMessageSchema),
    context: v.optional(MessageContextSchema),
  }),
  v.description('Request to send a message via WhatsApp Business API'),
)

export type MessageRequest = v.InferOutput<typeof MessageRequestSchema>

export const TextMessage1Schema = v.object({
  body: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(4096)),
    v.description('Text content of the message'),
    v.metadata({ examples: ['Hello, this is a test message!'] }),
  ),
  preview_url: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether to show URL preview'),
    v.metadata({ examples: [false] }),
  ),
})

export type TextMessage1 = v.InferOutput<typeof TextMessage1Schema>

export const MessageContext1Schema = v.partial(
  v.object({
    message_id: v.pipe(
      v.string(),
      v.description('ID of message being replied to'),
      v.metadata({ examples: ['wamid.HBgLMTY3NzE4NDM4NjAVAgARGBI5QTRCMEM4RjA2NzY4RTlBNAA='] }),
    ),
  }),
)

export type MessageContext1 = v.InferOutput<typeof MessageContext1Schema>

export const CallingSettingsSchema = v.object({
  status: v.pipe(
    v.picklist(['enabled', 'disabled']),
    v.description('Enable or disable calling feature'),
    v.metadata({ examples: ['enabled'] }),
  ),
  call_icon_visibility: v.optional(
    v.pipe(
      v.picklist(['visible', 'hidden']),
      v.description('Control visibility of the call icon'),
      v.metadata({ examples: ['visible'] }),
    ),
  ),
})

export type CallingSettings = v.InferOutput<typeof CallingSettingsSchema>

export const SettingsRequestSchema = v.pipe(
  v.partial(v.object({ calling: CallingSettingsSchema })),
  v.description('Request to update phone number settings'),
)

export type SettingsRequest = v.InferOutput<typeof SettingsRequestSchema>

export const RegisterRequestSchema = v.object({
  messaging_product: v.pipe(
    v.literal('whatsapp'),
    v.description('Messaging service used for the request'),
    v.metadata({ examples: ['whatsapp'] }),
  ),
  pin: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{6}$/)),
    v.description('6-digit PIN for two-step verification'),
    v.metadata({ examples: ['123456'] }),
  ),
})

export type RegisterRequest = v.InferOutput<typeof RegisterRequestSchema>

export const VerifyCodeRequestSchema = v.object({
  code: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{6}$/)),
    v.description('6-digit verification code received via SMS or voice'),
    v.metadata({ examples: ['123456'] }),
  ),
})

export type VerifyCodeRequest = v.InferOutput<typeof VerifyCodeRequestSchema>

export const TwoStepVerificationRequestSchema = v.object({
  pin: v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9]{6}$/)),
    v.description('6-digit PIN for two-step verification'),
    v.metadata({ examples: ['123456'] }),
  ),
})

export type TwoStepVerificationRequest = v.InferOutput<typeof TwoStepVerificationRequestSchema>

export const WhatsAppBusinessAccountToNumberStatusSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Connection status between WhatsApp Business Account and phone number'),
  v.metadata({ examples: ['CONNECTED'] }),
)

export type WhatsAppBusinessAccountToNumberStatus = v.InferOutput<
  typeof WhatsAppBusinessAccountToNumberStatusSchema
>

export const WhatsAppBusinessApiDataSchema = v.pipe(
  v.partial(
    v.object({
      pin: v.pipe(
        v.string(),
        v.description('Two-step verification PIN (can be empty string)'),
        v.metadata({ examples: ['123456'] }),
      ),
      show_security_notifications: v.pipe(
        v.boolean(),
        v.description('Whether to show security notifications'),
        v.metadata({ examples: [true] }),
      ),
      notify_user_change_number: v.pipe(
        v.boolean(),
        v.description('Whether to notify users when changing number'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.description('WhatsApp Business API configuration data'),
)

export type WhatsAppBusinessApiData = v.InferOutput<typeof WhatsAppBusinessApiDataSchema>

export const WAAPIBusinessGlobalSearchStateStatusSchema = v.pipe(
  v.picklist(['VISIBLE', 'HIDDEN']),
  v.description('Search visibility status for the WhatsApp Business Account'),
  v.metadata({ examples: ['VISIBLE'] }),
)

export type WAAPIBusinessGlobalSearchStateStatus = v.InferOutput<
  typeof WAAPIBusinessGlobalSearchStateStatusSchema
>

export const WebhookConfigurationSchema = v.pipe(
  v.object({
    override_callback_uri: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Override callback URI for webhook notifications (can be empty string)'),
      v.metadata({ examples: ['https://your-domain.com/webhook/override'] }),
    ),
    verify_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Token used to verify webhook requests'),
        v.metadata({ examples: ['YOUR_VERIFY_TOKEN'] }),
      ),
    ),
  }),
  v.description('Webhook configuration settings'),
)

export type WebhookConfiguration = v.InferOutput<typeof WebhookConfigurationSchema>

export const PhoneNumberStatusUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      connection_status: WhatsAppBusinessAccountToNumberStatusSchema,
      webhook_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Webhook URL for receiving message notifications'),
        v.metadata({ examples: ['https://your-domain.com/webhook'] }),
      ),
      whatsapp_business_api_data: WhatsAppBusinessApiDataSchema,
      pin: v.pipe(
        v.string(),
        v.description('Two-step verification PIN (can be empty string)'),
        v.metadata({ examples: ['123456'] }),
      ),
      search_visibility: WAAPIBusinessGlobalSearchStateStatusSchema,
      webhook_configuration: WebhookConfigurationSchema,
      new_display_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(75)),
        v.description('New display name for name verification request'),
        v.metadata({ examples: ['My Business Name'] }),
      ),
      username: v.pipe(
        v.string(),
        v.description('Username for the WhatsApp Business Account'),
        v.metadata({ examples: ['mybusiness'] }),
      ),
    }),
  ),
  v.description('Request to update phone number status and configuration'),
)

export type PhoneNumberStatusUpdateRequest = v.InferOutput<
  typeof PhoneNumberStatusUpdateRequestSchema
>

export const ContactResponseSchema = v.object({
  input: v.pipe(
    v.string(),
    v.description('Input phone number'),
    v.metadata({ examples: ['+1234567890'] }),
  ),
  wa_id: v.optional(
    v.pipe(v.string(), v.description('WhatsApp ID'), v.metadata({ examples: ['1234567890'] })),
  ),
})

export type ContactResponse = v.InferOutput<typeof ContactResponseSchema>

export const MessageResponseItemSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Message ID'),
    v.metadata({ examples: ['wamid.HBgLMTY3NzE4NDM4NjAVAgARGBI5QTRCMEM4RjA2NzY4RTlBNAA='] }),
  ),
})

export type MessageResponseItem = v.InferOutput<typeof MessageResponseItemSchema>

export const MessageResponseSchema = v.pipe(
  v.object({
    messaging_product: v.pipe(
      v.literal('whatsapp'),
      v.description('Messaging service'),
      v.metadata({ examples: ['whatsapp'] }),
    ),
    contacts: v.pipe(v.array(ContactResponseSchema), v.description('Contact information')),
    messages: v.pipe(v.array(MessageResponseItemSchema), v.description('Message information')),
  }),
  v.description('Response from sending a message'),
)

export type MessageResponse = v.InferOutput<typeof MessageResponseSchema>

export const SuccessResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Operation success status'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('Generic success response'),
)

export type SuccessResponse = v.InferOutput<typeof SuccessResponseSchema>

export const GraphAPIError4Schema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable error message'),
        v.metadata({ examples: ['Invalid parameter'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Error category type'),
        v.metadata({ examples: ['OAuthException'] }),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric error code'),
        v.metadata({ examples: [100] }),
      ),
      error_subcode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('More specific error subcode when available'),
          v.metadata({ examples: [33] }),
        ),
      ),
      fbtrace_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique identifier for debugging and support requests with Meta'),
          v.metadata({ examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'] }),
        ),
      ),
      is_transient: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this error is temporary and the request should be retried',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
  }),
  v.description('Standard Graph API error response'),
)

export type GraphAPIError4 = v.InferOutput<typeof GraphAPIError4Schema>

export const DeregisterResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the deregistration was successful'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('Response indicating successful phone number deregistration'),
)

export type DeregisterResponse = v.InferOutput<typeof DeregisterResponseSchema>

export const GraphAPIError5Schema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable error message'),
        v.metadata({
          examples: ['Phone number is not currently linked in Facebook Hosted System'],
        }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Error category type'),
        v.metadata({ examples: ['OAuthException'] }),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric error code'),
        v.metadata({ examples: [100] }),
      ),
      error_subcode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('More specific error subcode when available'),
          v.metadata({ examples: [33] }),
        ),
      ),
      fbtrace_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique identifier for debugging and support requests with Meta'),
          v.metadata({ examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'] }),
        ),
      ),
      is_transient: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this error is temporary and the request should be retried',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      error_user_title: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error title for display purposes'),
          v.metadata({ examples: ['Invalid Request'] }),
        ),
      ),
      error_user_msg: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error message for display purposes'),
          v.metadata({ examples: ['The phone number cannot be deregistered at this time'] }),
        ),
      ),
    }),
  }),
  v.description('Standard Graph API error response'),
)

export type GraphAPIError5 = v.InferOutput<typeof GraphAPIError5Schema>

export const WhatsAppMessageDeliveryStatusSchema = v.pipe(
  v.picklist(['SENT', 'DELIVERED', 'READ', 'FAILED', 'DELETED']),
  v.description('Message delivery status'),
  v.metadata({ examples: ['DELIVERED'] }),
)

export type WhatsAppMessageDeliveryStatus = v.InferOutput<
  typeof WhatsAppMessageDeliveryStatusSchema
>

export const WebhookUpdateStateSchema = v.pipe(
  v.picklist(['PENDING', 'DELIVERED', 'FAILED', 'RETRYING']),
  v.description('State of webhook update delivery'),
  v.metadata({ examples: ['DELIVERED'] }),
)

export type WebhookUpdateState = v.InferOutput<typeof WebhookUpdateStateSchema>

export const MessageDeliveryStatusEventSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the delivery status event'),
      v.metadata({ examples: ['2345678901234567'] }),
    ),
    delivery_status: WhatsAppMessageDeliveryStatusSchema,
    webhook_update_state: v.optional(WebhookUpdateStateSchema),
    timestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp when the delivery status event occurred'),
      v.metadata({ examples: [1640995200] }),
    ),
    application: v.optional(
      v.pipe(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('Application ID that processed the event'),
              v.metadata({ examples: ['9876543210987654'] }),
            ),
          }),
        ),
        v.description('Application information for the event'),
      ),
    ),
    webhook_uri: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Webhook URI where the event was delivered'),
        v.metadata({ examples: ['https://example.com/webhook'] }),
      ),
    ),
    error_description: v.optional(
      v.pipe(
        v.string(),
        v.description('Error description if the delivery failed'),
        v.metadata({ examples: ['Webhook endpoint returned HTTP 500'] }),
      ),
    ),
  }),
  v.description('Message delivery status event occurrence'),
)

export type MessageDeliveryStatusEvent = v.InferOutput<typeof MessageDeliveryStatusEventSchema>

export const PaginationInfoSchema = v.pipe(
  v.partial(
    v.object({
      cursors: v.pipe(
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description('Cursor for the previous page of results'),
              v.metadata({ examples: ['MAZDZD'] }),
            ),
            after: v.pipe(
              v.string(),
              v.description('Cursor for the next page of results'),
              v.metadata({ examples: ['MTAxNTExOTQ1MjAwNzI5NDE='] }),
            ),
          }),
        ),
        v.description('Pagination cursors for navigation'),
      ),
      previous: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL for the previous page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890123456/message_history?before=MAZDZD',
          ],
        }),
      ),
      next: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL for the next page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890123456/message_history?after=MTAxNTExOTQ1MjAwNzI5NDE=',
          ],
        }),
      ),
    }),
  ),
  v.description('Pagination information for navigating through results'),
)

export type PaginationInfo = v.InferOutput<typeof PaginationInfoSchema>

export const WhatsAppMessageHistorySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the message history entry'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    message_id: v.pipe(
      v.string(),
      v.description('WhatsApp message ID (WAMID) for the message'),
      v.metadata({ examples: ['wamid.HBgLMTY0NzM3Nzc3NzUVAgARGBI5QTNEQTA2RjdGMEY4RTRGAA=='] }),
    ),
    events: v.optional(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(
              v.array(MessageDeliveryStatusEventSchema),
              v.description('Array of delivery status events'),
            ),
            paging: PaginationInfoSchema,
          }),
        ),
        v.description('Message delivery status events and occurrences'),
      ),
    ),
  }),
  v.description('WhatsApp message history entry with delivery status information'),
)

export type WhatsAppMessageHistory = v.InferOutput<typeof WhatsAppMessageHistorySchema>

export const MessageHistoryResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(WhatsAppMessageHistorySchema),
        v.description('Array of message history entries'),
      ),
      paging: PaginationInfoSchema,
    }),
  ),
  v.description('Paginated response containing message history entries'),
)

export type MessageHistoryResponse = v.InferOutput<typeof MessageHistoryResponseSchema>

export const WhatsAppBusinessAccountBackupSchema = v.pipe(
  v.partial(
    v.object({
      password: v.pipe(
        v.string(),
        v.description('Backup password for account migration'),
        v.metadata({ examples: ['YOUR_BACKUP_PASSWORD'] }),
      ),
      data: v.pipe(
        v.string(),
        v.description('Encrypted backup data for account migration'),
        v.metadata({ examples: ['YOUR_BACKUP_DATA'] }),
      ),
    }),
  ),
  v.description('Backup data for migrating existing WhatsApp Business accounts'),
)

export type WhatsAppBusinessAccountBackup = v.InferOutput<
  typeof WhatsAppBusinessAccountBackupSchema
>

export const WhatsAppDataLocalizationRegionSchema = v.pipe(
  v.picklist(['AE', 'AU', 'BH', 'BR', 'CA', 'CH', 'DE', 'GB', 'ID', 'IN', 'JP', 'KR', 'SG', 'ZA']),
  v.description('Data localization region for message storage (deprecated in v21+)'),
  v.metadata({ examples: ['AE'] }),
)

export type WhatsAppDataLocalizationRegion = v.InferOutput<
  typeof WhatsAppDataLocalizationRegionSchema
>

export const WhatsAppBusinessPhoneNumberRegistrationRequestSchema = v.pipe(
  v.object({
    messaging_product: v.pipe(
      v.literal('whatsapp'),
      v.description("Must be 'whatsapp' to indicate WhatsApp Business messaging product"),
      v.metadata({ examples: ['whatsapp'] }),
    ),
    pin: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{6}$/), v.codePoints(6)),
      v.description('6-digit PIN for two-step verification setup'),
      v.metadata({ examples: ['123456'] }),
    ),
    backup: v.optional(WhatsAppBusinessAccountBackupSchema),
    data_localization_region: v.optional(WhatsAppDataLocalizationRegionSchema),
    meta_store_retention_minutes: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(60)),
        v.description('Message retention period in minutes (deprecated in v21+)'),
        v.metadata({ examples: [60] }),
      ),
    ),
  }),
  v.description('Request payload for registering a WhatsApp Business phone number'),
)

export type WhatsAppBusinessPhoneNumberRegistrationRequest = v.InferOutput<
  typeof WhatsAppBusinessPhoneNumberRegistrationRequestSchema
>

export const WhatsAppBusinessPhoneNumberRegistrationResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the registration was successful'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('Response from phone number registration request'),
)

export type WhatsAppBusinessPhoneNumberRegistrationResponse = v.InferOutput<
  typeof WhatsAppBusinessPhoneNumberRegistrationResponseSchema
>

export const GraphAPIError6Schema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable error message'),
        v.metadata({ examples: ['Invalid parameter'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Error category type'),
        v.metadata({ examples: ['OAuthException'] }),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric error code'),
        v.metadata({ examples: [100] }),
      ),
      error_subcode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('More specific error subcode when available'),
          v.metadata({ examples: [33] }),
        ),
      ),
      fbtrace_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique identifier for debugging and support requests with Meta'),
          v.metadata({ examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'] }),
        ),
      ),
      is_transient: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this error is temporary and the request should be retried',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      error_user_title: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error title for display purposes'),
          v.metadata({ examples: ['Registration Failed'] }),
        ),
      ),
      error_user_msg: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error message for display purposes'),
          v.metadata({ examples: ['Phone number registration could not be completed'] }),
        ),
      ),
    }),
  }),
  v.description('Standard Graph API error response'),
)

export type GraphAPIError6 = v.InferOutput<typeof GraphAPIError6Schema>

export const RequestCodeRequestSchema = v.pipe(
  v.object({
    code_method: v.pipe(
      v.picklist(['SMS', 'VOICE']),
      v.description('Method for receiving the verification code'),
      v.metadata({ examples: ['SMS'] }),
    ),
    language: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z]{2}_[A-Z]{2}$/), v.codePoints(5)),
      v.description('Language locale for the verification message'),
      v.metadata({ examples: ['en_US'] }),
    ),
  }),
  v.description('Request body for requesting a verification code'),
)

export type RequestCodeRequest = v.InferOutput<typeof RequestCodeRequestSchema>

export const RequestCodeResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the verification code request was successful'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('Response after successfully requesting a verification code'),
)

export type RequestCodeResponse = v.InferOutput<typeof RequestCodeResponseSchema>

export const CallingSettingsRequestSchema = v.object({ calling: CallingSettingsSchema })

export type CallingSettingsRequest = v.InferOutput<typeof CallingSettingsRequestSchema>

export const VideoSettingsSchema = v.object({
  status: v.pipe(
    v.picklist(['enabled', 'disabled']),
    v.description('Enable or disable video calling'),
  ),
})

export type VideoSettings = v.InferOutput<typeof VideoSettingsSchema>

export const SipSettingsSchema = v.object({
  status: v.pipe(
    v.picklist(['enabled', 'disabled']),
    v.description('Enable or disable SIP calling'),
  ),
})

export type SipSettings = v.InferOutput<typeof SipSettingsSchema>

export const CallingSettings1Schema = v.object({
  status: v.pipe(
    v.picklist(['enabled', 'disabled']),
    v.description('Enable or disable calling feature'),
  ),
  call_icon_visibility: v.optional(
    v.pipe(v.picklist(['visible', 'hidden']), v.description('Control visibility of the call icon')),
  ),
  video: v.optional(VideoSettingsSchema),
  sip: v.optional(SipSettingsSchema),
  srtp_key_exchange_protocol: v.optional(
    v.pipe(v.picklist(['DTLS-SRTP', 'SDES-SRTP']), v.description('SRTP key exchange protocol')),
  ),
})

export type CallingSettings1 = v.InferOutput<typeof CallingSettings1Schema>

export const UserIdentityChangeSettingsSchema = v.object({
  enabled: v.pipe(
    v.boolean(),
    v.description('Enable or disable user identity change notifications'),
  ),
})

export type UserIdentityChangeSettings = v.InferOutput<typeof UserIdentityChangeSettingsSchema>

export const UserIdentityChangeSettingsRequestSchema = v.object({
  user_identity_change: UserIdentityChangeSettingsSchema,
})

export type UserIdentityChangeSettingsRequest = v.InferOutput<
  typeof UserIdentityChangeSettingsRequestSchema
>

export const PayloadEncryptionSettingsSchema = v.object({
  status: v.pipe(
    v.picklist(['enabled', 'disabled']),
    v.description('Enable or disable payload encryption'),
  ),
  client_encryption_key: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Base64-encoded public key for payload encryption\n(required when enabling encryption)\n',
      ),
    ),
  ),
})

export type PayloadEncryptionSettings = v.InferOutput<typeof PayloadEncryptionSettingsSchema>

export const PayloadEncryptionSettingsRequestSchema = v.object({
  payload_encryption: PayloadEncryptionSettingsSchema,
})

export type PayloadEncryptionSettingsRequest = v.InferOutput<
  typeof PayloadEncryptionSettingsRequestSchema
>

export const StorageConfigurationSettingsSchema = v.object({
  enabled: v.pipe(v.boolean(), v.description('Enable or disable custom storage configuration')),
  region: v.optional(v.pipe(v.string(), v.description('Data storage region'))),
})

export type StorageConfigurationSettings = v.InferOutput<typeof StorageConfigurationSettingsSchema>

export const StorageConfigurationSettingsRequestSchema = v.object({
  storage_configuration: StorageConfigurationSettingsSchema,
})

export type StorageConfigurationSettingsRequest = v.InferOutput<
  typeof StorageConfigurationSettingsRequestSchema
>

export const CallHoursSettingsSchema = v.object({
  status: v.pipe(v.picklist(['enabled', 'disabled']), v.description('Call hours feature status')),
  timezone: v.optional(v.pipe(v.string(), v.description('Timezone for call hours'))),
  day_of_week_start: v.optional(v.pipe(v.string(), v.description('Start day of the week'))),
})

export type CallHoursSettings = v.InferOutput<typeof CallHoursSettingsSchema>

export const CallIconsSettingsSchema = v.partial(
  v.object({
    restrict_to_user_countries: v.pipe(
      v.array(v.string()),
      v.description('List of countries where call icons are restricted'),
    ),
  }),
)

export type CallIconsSettings = v.InferOutput<typeof CallIconsSettingsSchema>

export const SipServerInfoSchema = v.object({
  app_id: v.pipe(v.string(), v.description('Application ID for SIP server')),
  hostname: v.pipe(v.string(), v.description('SIP server hostname')),
  port: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('SIP server port (optional)')),
  ),
  password: v.optional(
    v.pipe(
      v.string(),
      v.description('SIP password (only included when include_sip_credentials=true)'),
    ),
  ),
})

export type SipServerInfo = v.InferOutput<typeof SipServerInfoSchema>

export const SipSettingsResponseSchema = v.object({
  status: v.pipe(v.picklist(['enabled', 'disabled']), v.description('SIP calling status')),
  servers: v.optional(
    v.pipe(v.array(SipServerInfoSchema), v.description('SIP server configuration')),
  ),
})

export type SipSettingsResponse = v.InferOutput<typeof SipSettingsResponseSchema>

export const VideoSettingsResponseSchema = v.object({
  status: v.pipe(v.picklist(['enabled', 'disabled']), v.description('Video calling status')),
})

export type VideoSettingsResponse = v.InferOutput<typeof VideoSettingsResponseSchema>

export const AudioSettingsResponseSchema = v.partial(
  v.object({
    status: v.pipe(v.picklist(['enabled', 'disabled']), v.description('Audio calling status')),
  }),
)

export type AudioSettingsResponse = v.InferOutput<typeof AudioSettingsResponseSchema>

export const CallingRestrictionsResponseSchema = v.partial(
  v.object({
    restrictions: v.array(
      v.partial(
        v.object({
          type: v.pipe(v.string(), v.description('Type of restriction')),
          expiration: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('Expiration timestamp for the restriction'),
          ),
        }),
      ),
    ),
  }),
)

export type CallingRestrictionsResponse = v.InferOutput<typeof CallingRestrictionsResponseSchema>

export const CallingSettingsResponseSchema = v.object({
  status: v.pipe(
    v.picklist(['enabled', 'disabled']),
    v.description('Current calling feature status'),
  ),
  call_icon_visibility: v.pipe(
    v.picklist(['visible', 'hidden']),
    v.description('Current call icon visibility setting'),
  ),
  ip_addresses: v.object({
    default: v.pipe(v.array(v.string()), v.description('Default IP addresses for calling')),
  }),
  callback_permission_status: v.pipe(
    v.picklist(['enabled', 'disabled']),
    v.description('Callback permission status'),
  ),
  srtp_key_exchange_protocol: v.optional(
    v.pipe(
      v.picklist(['DTLS-SRTP', 'SDES-SRTP']),
      v.description('SRTP key exchange protocol (optional)'),
    ),
  ),
  call_hours: v.optional(CallHoursSettingsSchema),
  call_icons: v.optional(CallIconsSettingsSchema),
  sip: v.optional(SipSettingsResponseSchema),
  video: v.optional(VideoSettingsResponseSchema),
  audio: v.optional(AudioSettingsResponseSchema),
  restrictions: v.optional(CallingRestrictionsResponseSchema),
})

export type CallingSettingsResponse = v.InferOutput<typeof CallingSettingsResponseSchema>

export const PayloadEncryptionSettingsResponseSchema = v.object({
  status: v.pipe(v.picklist(['enabled', 'disabled']), v.description('Payload encryption status')),
  client_encryption_key_fingerprint: v.optional(
    v.pipe(
      v.string(),
      v.description('Client encryption key fingerprint (when encryption is enabled)'),
    ),
  ),
  cloud_encryption_key: v.optional(
    v.pipe(v.string(), v.description('Cloud encryption key (when encryption is enabled)')),
  ),
})

export type PayloadEncryptionSettingsResponse = v.InferOutput<
  typeof PayloadEncryptionSettingsResponseSchema
>

export const StorageConfigurationSettingsResponseSchema = v.object({
  status: v.pipe(
    v.picklist(['default', 'in_country_storage_enabled']),
    v.description('Data storage configuration status'),
  ),
  data_localization_region: v.optional(
    v.pipe(
      v.string(),
      v.description('Data localization region (when in-country storage is enabled)'),
    ),
  ),
})

export type StorageConfigurationSettingsResponse = v.InferOutput<
  typeof StorageConfigurationSettingsResponseSchema
>

export const PhoneNumberSettingsResponseSchema = v.object({
  calling: CallingSettingsResponseSchema,
  payload_encryption: v.optional(PayloadEncryptionSettingsResponseSchema),
  storage_configuration: StorageConfigurationSettingsResponseSchema,
})

export type PhoneNumberSettingsResponse = v.InferOutput<typeof PhoneNumberSettingsResponseSchema>

export const VerifyCodeRequest1Schema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{6}$/)),
      v.description('The verification code received via SMS or voice call'),
      v.metadata({ examples: ['123456'] }),
    ),
  }),
  v.description('Request payload for phone number verification code verification'),
)

export type VerifyCodeRequest1 = v.InferOutput<typeof VerifyCodeRequest1Schema>

export const VerifyCodeResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the verification code was successfully verified'),
      v.metadata({ examples: [true] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The phone number ID that was verified'),
        v.metadata({ examples: ['1234567890123456'] }),
      ),
    ),
  }),
  v.description('Response from phone number verification code verification'),
)

export type VerifyCodeResponse = v.InferOutput<typeof VerifyCodeResponseSchema>

export const GraphAPIError7Schema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable error message'),
        v.metadata({ examples: ['Invalid verification code'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Error category type'),
        v.metadata({ examples: ['OAuthException'] }),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric error code'),
        v.metadata({ examples: [100] }),
      ),
      error_subcode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('More specific error subcode when available'),
          v.metadata({ examples: [33] }),
        ),
      ),
      fbtrace_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique identifier for debugging and support requests with Meta'),
          v.metadata({ examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'] }),
        ),
      ),
      is_transient: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this error is temporary and the request should be retried',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      error_user_title: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error title for display purposes'),
          v.metadata({ examples: ['Verification Failed'] }),
        ),
      ),
      error_user_msg: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error message for display purposes'),
          v.metadata({ examples: ['The verification code you entered is invalid or has expired'] }),
        ),
      ),
    }),
  }),
  v.description('Standard Graph API error response'),
)

export type GraphAPIError7 = v.InferOutput<typeof GraphAPIError7Schema>

export const BusinessPublicKeyVerificationStatusSchema = v.pipe(
  v.picklist(['VALID', 'MISMATCH']),
  v.description('Status of business public key signature verification'),
  v.metadata({ examples: ['VALID'] }),
)

export type BusinessPublicKeyVerificationStatus = v.InferOutput<
  typeof BusinessPublicKeyVerificationStatusSchema
>

export const WhatsAppBusinessEncryptionInfoSchema = v.pipe(
  v.object({
    business_public_key: v.pipe(
      v.string(),
      v.description(
        'The business public key used for encrypting message payloads.\nThis key is used to encrypt data channel requests and responses.\n',
      ),
      v.metadata({
        examples: [
          '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...\n-----END PUBLIC KEY-----\n',
        ],
      }),
    ),
    business_public_key_signature_status: BusinessPublicKeyVerificationStatusSchema,
  }),
  v.description('Business encryption public key information and verification status'),
)

export type WhatsAppBusinessEncryptionInfo = v.InferOutput<
  typeof WhatsAppBusinessEncryptionInfoSchema
>

export const WhatsAppBusinessEncryptionUploadRequestSchema = v.pipe(
  v.object({
    business_public_key: v.pipe(
      v.string(),
      v.description(
        'The business public key in PEM format to be uploaded and signed.\nMust be a valid RSA public key that will be used for payload encryption.\n',
      ),
      v.metadata({
        examples: [
          '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...\n-----END PUBLIC KEY-----\n',
        ],
      }),
    ),
  }),
  v.description('Request payload for uploading business public key'),
)

export type WhatsAppBusinessEncryptionUploadRequest = v.InferOutput<
  typeof WhatsAppBusinessEncryptionUploadRequestSchema
>

export const WhatsAppBusinessEncryptionUploadResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the public key was successfully uploaded and signed'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('Response after successful public key upload'),
)

export type WhatsAppBusinessEncryptionUploadResponse = v.InferOutput<
  typeof WhatsAppBusinessEncryptionUploadResponseSchema
>

export const GraphAPIError8Schema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable error message'),
        v.metadata({ examples: ['Business public key is invalid'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Error category type'),
        v.metadata({ examples: ['OAuthException'] }),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric error code'),
        v.metadata({ examples: [100] }),
      ),
      error_subcode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('More specific error subcode when available'),
          v.metadata({ examples: [33] }),
        ),
      ),
      fbtrace_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique identifier for debugging and support requests with Meta'),
          v.metadata({ examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'] }),
        ),
      ),
      is_transient: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this error is temporary and the request should be retried',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      error_user_title: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error title for display purposes'),
          v.metadata({ examples: ['Invalid Public Key'] }),
        ),
      ),
      error_user_msg: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error message for display purposes'),
          v.metadata({ examples: ['The provided public key format is invalid'] }),
        ),
      ),
    }),
  }),
  v.description('Standard Graph API error response'),
)

export type GraphAPIError8 = v.InferOutput<typeof GraphAPIError8Schema>

export const WhatsAppBusinessVerticalSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The industry type of the business'),
  v.metadata({ examples: ['RESTAURANT'] }),
)

export type WhatsAppBusinessVertical = v.InferOutput<typeof WhatsAppBusinessVerticalSchema>

export const WhatsAppBusinessProfileSchema = v.pipe(
  v.object({
    messaging_product: v.pipe(
      v.literal('whatsapp'),
      v.description('The messaging service used for the request'),
      v.metadata({ examples: ['whatsapp'] }),
    ),
    about: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(139)),
        v.description("The text to display in business profile's About section"),
        v.metadata({ examples: ['Welcome to our business! We provide excellent service.'] }),
      ),
    ),
    address: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The address of the business'),
        v.metadata({ examples: ['123 Business Street, City, State 12345'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('Description of the business'),
        v.metadata({ examples: ['We are a leading provider of quality products and services.'] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email(), v.maxCodePoints(128)),
        v.description('The contact email address of the business'),
        v.metadata({ examples: ['contact@business.com'] }),
      ),
    ),
    profile_picture_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL of the business profile picture'),
        v.metadata({ examples: ['https://pps.whatsapp.net/v/profile_picture_url'] }),
      ),
    ),
    websites: v.optional(
      v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.url(), v.maxCodePoints(256))), v.maxLength(2)),
        v.description('URLs associated with the business'),
        v.metadata({
          examples: [['https://www.business.com', 'https://www.facebook.com/business']],
        }),
      ),
    ),
    vertical: v.optional(WhatsAppBusinessVerticalSchema),
  }),
  v.description('WhatsApp Business Profile information and settings'),
)

export type WhatsAppBusinessProfile = v.InferOutput<typeof WhatsAppBusinessProfileSchema>

export const WhatsAppBusinessProfileUpdateRequestSchema = v.pipe(
  v.object({
    messaging_product: v.pipe(
      v.literal('whatsapp'),
      v.description('The messaging service used for the request'),
      v.metadata({ examples: ['whatsapp'] }),
    ),
    about: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(139)),
        v.description("The text to display in business profile's About section"),
        v.metadata({ examples: ['Welcome to our business! We provide excellent service.'] }),
      ),
    ),
    address: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The address of the business'),
        v.metadata({ examples: ['123 Business Street, City, State 12345'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('Description of the business'),
        v.metadata({ examples: ['We are a leading provider of quality products and services.'] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email(), v.maxCodePoints(128)),
        v.description('The contact email address of the business'),
        v.metadata({ examples: ['contact@business.com'] }),
      ),
    ),
    profile_picture_handle: v.optional(
      v.pipe(
        v.string(),
        v.description('The handle of the profile picture generated from Resumable Upload API'),
        v.metadata({
          examples: [
            '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
          ],
        }),
      ),
    ),
    websites: v.optional(
      v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.url(), v.maxCodePoints(256))), v.maxLength(2)),
        v.description('URLs associated with the business'),
        v.metadata({
          examples: [['https://www.business.com', 'https://www.facebook.com/business']],
        }),
      ),
    ),
    vertical: v.optional(WhatsAppBusinessVerticalSchema),
  }),
  v.description('Request payload for updating WhatsApp Business Profile'),
)

export type WhatsAppBusinessProfileUpdateRequest = v.InferOutput<
  typeof WhatsAppBusinessProfileUpdateRequestSchema
>

export const WhatsAppBusinessProfileResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(v.partial(v.object({ business_profile: WhatsAppBusinessProfileSchema }))),
        v.metadata({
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
    }),
  ),
  v.description('Response containing business profile information'),
)

export type WhatsAppBusinessProfileResponse = v.InferOutput<
  typeof WhatsAppBusinessProfileResponseSchema
>

export const WhatsAppBusinessProfileUpdateResponseSchema = v.pipe(
  v.partial(
    v.object({
      success: v.pipe(
        v.boolean(),
        v.description('Indicates whether the update was successful'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Response after updating business profile'),
)

export type WhatsAppBusinessProfileUpdateResponse = v.InferOutput<
  typeof WhatsAppBusinessProfileUpdateResponseSchema
>

export const GrievanceOfficerDetailsSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Full name of the grievance officer'),
        v.metadata({ examples: ['Chandravati P.'] }),
      ),
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Email address for grievance officer contact'),
        v.metadata({ examples: ['chandravati@luckyshrub.com'] }),
      ),
      mobile_number: v.pipe(
        v.pipe(v.string(), v.regex(/^\\+[1-9]\\d{1,14}$/)),
        v.description('Mobile phone number for grievance officer (with country code)'),
        v.metadata({ examples: ['+913854559033'] }),
      ),
      landline_number: v.pipe(
        v.pipe(v.string(), v.regex(/^\\+[1-9]\\d{1,14}$/)),
        v.description('Landline phone number for grievance officer (with country code)'),
        v.metadata({ examples: ['+913857614343'] }),
      ),
    }),
  ),
  v.description('Contact information for the designated grievance officer'),
)

export type GrievanceOfficerDetails = v.InferOutput<typeof GrievanceOfficerDetailsSchema>

export const CustomerCareDetailsSchema = v.pipe(
  v.partial(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('Email address for customer care contact'),
        v.metadata({ examples: ['support@luckyshrub.com'] }),
      ),
      mobile_number: v.pipe(
        v.pipe(v.string(), v.regex(/^\\+[1-9]\\d{1,14}$/)),
        v.description('Mobile phone number for customer care (with country code)'),
        v.metadata({ examples: ['+913854559033'] }),
      ),
      landline_number: v.pipe(
        v.pipe(v.string(), v.regex(/^\\+[1-9]\\d{1,14}$/)),
        v.description('Landline phone number for customer care (with country code)'),
        v.metadata({ examples: ['+913857614343'] }),
      ),
    }),
  ),
  v.description('Contact information for customer care and support'),
)

export type CustomerCareDetails = v.InferOutput<typeof CustomerCareDetailsSchema>

export const BusinessComplianceInfoSchema = v.pipe(
  v.object({
    whatsapp_business_account_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the WhatsApp Business Account'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    messaging_product: v.optional(
      v.pipe(
        v.literal('whatsapp'),
        v.description("Messaging product identifier, always 'whatsapp' for WhatsApp Business"),
        v.metadata({ examples: ['whatsapp'] }),
      ),
    ),
    entity_name: v.optional(
      v.pipe(
        v.string(),
        v.description('Legal name of the business entity'),
        v.metadata({ examples: ['Lucky Shrub Private Limited'] }),
      ),
    ),
    entity_type: v.optional(
      v.pipe(
        v.string(),
        v.description('Type of business entity (e.g., Partnership, Private Limited Company, etc.)'),
        v.metadata({ examples: ['Partnership'] }),
      ),
    ),
    entity_type_custom: v.optional(
      v.pipe(
        v.string(),
        v.description("Custom entity type description when standard types don't apply"),
        v.metadata({ examples: ['Limited Liability Partnership'] }),
      ),
    ),
    is_registered: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the business entity is officially registered with regulatory authorities',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    grievance_officer_details: v.optional(GrievanceOfficerDetailsSchema),
    customer_care_details: v.optional(CustomerCareDetailsSchema),
  }),
  v.description('WhatsApp Business Account compliance information and regulatory details'),
)

export type BusinessComplianceInfo = v.InferOutput<typeof BusinessComplianceInfoSchema>

export const BusinessEntityTypeSchema = v.pipe(
  v.picklist([
    'LIMITED_LIABILITY_PARTNERSHIP',
    'SOLE_PROPRIETORSHIP',
    'PARTNERSHIP',
    'PUBLIC_COMPANY',
    'PRIVATE_COMPANY',
    'OTHER',
  ]),
  v.description('Type of business entity for compliance purposes'),
  v.metadata({ examples: ['PARTNERSHIP'] }),
)

export type BusinessEntityType = v.InferOutput<typeof BusinessEntityTypeSchema>

export const GrievanceOfficerUpdateDetailsSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(128)),
      v.description('Full name of the grievance officer'),
      v.metadata({ examples: ['Chandravati P.'] }),
    ),
    email: v.pipe(
      v.pipe(v.string(), v.email(), v.maxCodePoints(128)),
      v.description('Email address for grievance officer contact'),
      v.metadata({ examples: ['chandravati@luckyshrub.com'] }),
    ),
    mobile_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^\\+[1-9]\\d{1,14}$/), v.maxCodePoints(20)),
        v.description('Mobile phone number for grievance officer (with country code)'),
        v.metadata({ examples: ['+913854559033'] }),
      ),
    ),
    landline_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^\\+[1-9]\\d{1,14}$/), v.maxCodePoints(20)),
        v.description('Landline phone number for grievance officer (with country code)'),
        v.metadata({ examples: ['+913857614343'] }),
      ),
    ),
  }),
  v.description('Contact information for the designated grievance officer'),
)

export type GrievanceOfficerUpdateDetails = v.InferOutput<
  typeof GrievanceOfficerUpdateDetailsSchema
>

export const CustomerCareUpdateDetailsSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.pipe(v.string(), v.email(), v.maxCodePoints(128)),
      v.description('Email address for customer care contact'),
      v.metadata({ examples: ['support@luckyshrub.com'] }),
    ),
    mobile_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^\\+[1-9]\\d{1,14}$/), v.maxCodePoints(20)),
        v.description('Mobile phone number for customer care (with country code)'),
        v.metadata({ examples: ['+913854559033'] }),
      ),
    ),
    landline_number: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^\\+[1-9]\\d{1,14}$/), v.maxCodePoints(20)),
        v.description('Landline phone number for customer care (with country code)'),
        v.metadata({ examples: ['+913857614343'] }),
      ),
    ),
  }),
  v.description('Contact information for customer care and support'),
)

export type CustomerCareUpdateDetails = v.InferOutput<typeof CustomerCareUpdateDetailsSchema>

export const BusinessComplianceInfoUpdateRequestSchema = v.pipe(
  v.object({
    messaging_product: v.pipe(
      v.literal('whatsapp'),
      v.description("Messaging product identifier, must be 'whatsapp'"),
      v.metadata({ examples: ['whatsapp'] }),
    ),
    entity_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(128)),
      v.description('Legal name of the business entity'),
      v.metadata({ examples: ['Lucky Shrub Private Limited'] }),
    ),
    entity_type: BusinessEntityTypeSchema,
    entity_type_custom: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description(
          'Custom entity type description when entity_type is "OTHER". Required for OTHER entity type.',
        ),
        v.metadata({ examples: ['Limited Liability Partnership'] }),
      ),
    ),
    is_registered: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether the business entity is officially registered with regulatory authorities. Can only be used with "OTHER" or "PARTNERSHIP" entity types.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    grievance_officer_details: GrievanceOfficerUpdateDetailsSchema,
    customer_care_details: CustomerCareUpdateDetailsSchema,
  }),
  v.description('Request object for updating WhatsApp Business Account compliance information'),
)

export type BusinessComplianceInfoUpdateRequest = v.InferOutput<
  typeof BusinessComplianceInfoUpdateRequestSchema
>

export const ErrorSchema = v.partial(
  v.object({
    code: v.pipe(v.pipe(v.number(), v.integer()), v.description('Error code')),
    message: v.pipe(v.string(), v.description('Error message')),
    title: v.pipe(v.string(), v.description('Error title')),
    error_data: v.partial(
      v.object({ details: v.pipe(v.string(), v.description('Error details')) }),
    ),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const GroupInfoSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('Group ID')),
    messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
    join_approval_mode: v.pipe(
      v.picklist(['approval_required', 'auto_approve']),
      v.description('Join approval mode for the group'),
    ),
    subject: v.pipe(
      v.string(),
      v.description('Group subject'),
      v.metadata({ examples: ['Artificial Intelligence Insights'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Group description'),
      v.metadata({
        examples: [
          'Explore AI developments, share knowledge, and discuss the future of artificial intelligence with fellow enthusiasts and experts.',
        ],
      }),
    ),
    suspended: v.pipe(
      v.boolean(),
      v.description('Returns true if the group has been suspended by WhatsApp'),
    ),
    creation_timestamp: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('UNIX timestamp in seconds at which the group was created'),
      v.metadata({ examples: [683731200] }),
    ),
    participants: v.pipe(
      v.array(
        v.partial(v.object({ wa_id: v.pipe(v.string(), v.description('WhatsApp user ID')) })),
      ),
      v.description('List of participants in the group'),
    ),
    total_participant_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of participants in the group, excluding your business'),
      v.metadata({ examples: [6] }),
    ),
  }),
)

export type GroupInfo = v.InferOutput<typeof GroupInfoSchema>

export const WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the message delivery status occurrence'),
      v.metadata({ examples: ['2345678901234567'] }),
    ),
    delivery_status: WhatsAppMessageDeliveryStatusSchema,
    error_description: v.optional(
      v.pipe(
        v.string(),
        v.description('Error description if the delivery encountered an error'),
        v.metadata({ examples: ['Message delivery failed due to invalid phone number'] }),
      ),
    ),
    occurrence_timestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp when the delivery status occurrence happened'),
      v.metadata({ examples: [1640995200] }),
    ),
    status_timestamp: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Unix timestamp when the status was recorded'),
        v.metadata({ examples: [1640995205] }),
      ),
    ),
    application: v.optional(ApplicationNodeSchema),
  }),
  v.description('Message delivery status occurrence with detailed event information'),
)

export type WhatsAppBusinessMessageDeliveryStatusOccurrence = v.InferOutput<
  typeof WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema
>

export const WhatsAppMessageHistoryEventsEdgeSchema = v.pipe(
  v.object({
    cursor: v.optional(
      v.pipe(
        v.string(),
        v.description('Pagination cursor for this edge'),
        v.metadata({ examples: ['MTAxNTExOTQ1MjAwNzI5NDE='] }),
      ),
    ),
    node: WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema,
  }),
  v.description('Edge containing message delivery status occurrence with pagination cursor'),
)

export type WhatsAppMessageHistoryEventsEdge = v.InferOutput<
  typeof WhatsAppMessageHistoryEventsEdgeSchema
>

export const WhatsAppMessageDeliveryStatus1Schema = v.pipe(
  v.picklist(['ACCEPTED', 'DELIVERED', 'ERROR', 'READ', 'SENT']),
  v.description('Message delivery status'),
  v.metadata({ examples: ['DELIVERED'] }),
)

export type WhatsAppMessageDeliveryStatus1 = v.InferOutput<
  typeof WhatsAppMessageDeliveryStatus1Schema
>

export const ApplicationNode1Schema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the Meta application'),
        v.metadata({ examples: ['9876543210987654'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the Meta application'),
        v.metadata({ examples: ['WhatsApp Business API Client'] }),
      ),
    }),
  ),
  v.description('Meta application that processed the delivery status event'),
)

export type ApplicationNode1 = v.InferOutput<typeof ApplicationNode1Schema>

export const MessageHistoryEventsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(
        v.array(WhatsAppMessageHistoryEventsEdgeSchema),
        v.description('Array of message history event edges'),
      ),
      paging: PaginationInfoSchema,
    }),
  ),
  v.description('Paginated response containing message history events'),
)

export type MessageHistoryEventsResponse = v.InferOutput<typeof MessageHistoryEventsResponseSchema>

export const PaginationInfo1Schema = v.pipe(
  v.partial(
    v.object({
      cursors: v.pipe(
        v.partial(
          v.object({
            before: v.pipe(
              v.string(),
              v.description('Cursor for the previous page of results'),
              v.metadata({ examples: ['MAZDZD'] }),
            ),
            after: v.pipe(
              v.string(),
              v.description('Cursor for the next page of results'),
              v.metadata({ examples: ['MTAxNTExOTQ1MjAwNzI5NDE='] }),
            ),
          }),
        ),
        v.description('Pagination cursors for navigation'),
      ),
      previous: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL for the previous page of results'),
        v.metadata({
          examples: ['https://graph.facebook.com/v23.0/1234567890123456/events?before=MAZDZD'],
        }),
      ),
      next: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL for the next page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890123456/events?after=MTAxNTExOTQ1MjAwNzI5NDE=',
          ],
        }),
      ),
    }),
  ),
  v.description('Pagination information for navigating through results'),
)

export type PaginationInfo1 = v.InferOutput<typeof PaginationInfo1Schema>

export const WhatsAppBusinessAccountMigrationStatusSchema = v.pipe(
  v.picklist(['ACCEPTED', 'COMPLETED', 'INITIATED', 'REJECTED']),
  v.description('Current status of the WhatsApp Business Account migration intent'),
  v.metadata({ examples: ['INITIATED'] }),
)

export type WhatsAppBusinessAccountMigrationStatus = v.InferOutput<
  typeof WhatsAppBusinessAccountMigrationStatusSchema
>

export const WhatsAppBusinessAccountMigrationIntentSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the migration intent'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    status: WhatsAppBusinessAccountMigrationStatusSchema,
  }),
  v.description('WhatsApp Business Account migration intent details and status'),
)

export type WhatsAppBusinessAccountMigrationIntent = v.InferOutput<
  typeof WhatsAppBusinessAccountMigrationIntentSchema
>

export const PreVerifiedPhoneNumberValidationSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for the pre-verified phone number'),
        v.metadata({ examples: ['1234567890123456'] }),
      ),
    ),
    country_prefix: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999)),
        v.description('Country code prefix for the phone number'),
        v.metadata({ examples: [1] }),
      ),
    ),
    display_phone_number: v.optional(
      v.pipe(
        v.string(),
        v.description('Formatted display version of the phone number'),
        v.metadata({ examples: ['+1 (555) 123-4567'] }),
      ),
    ),
    error_msg: v.optional(
      v.pipe(
        v.string(),
        v.description('Error message if validation failed'),
        v.metadata({ examples: ['Phone number format is invalid'] }),
      ),
    ),
    is_input_id_valid: v.pipe(
      v.boolean(),
      v.description('Whether the provided phone number ID is valid'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('Pre-verified phone number validation details and status'),
)

export type PreVerifiedPhoneNumberValidation = v.InferOutput<
  typeof PreVerifiedPhoneNumberValidationSchema
>

export const BusinessPartnerSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the partner business'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the partner business'),
      v.metadata({ examples: ['Partner Business Solutions Inc'] }),
    ),
    created_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 timestamp when the business was created'),
        v.metadata({ examples: ['2023-01-15T10:30:00Z'] }),
      ),
    ),
    updated_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 timestamp when the business was last updated'),
        v.metadata({ examples: ['2023-06-20T14:45:30Z'] }),
      ),
    ),
    verification_status: v.optional(
      v.pipe(
        v.picklist(['not_verified', 'pending', 'verified']),
        v.description('Business verification status'),
        v.metadata({ examples: ['verified'] }),
      ),
    ),
    primary_page: v.optional(
      v.pipe(
        v.string(),
        v.description('Primary Facebook Page ID associated with the business'),
        v.metadata({ examples: ['9876543210987654'] }),
      ),
    ),
    timezone_id: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timezone identifier for the business location'),
        v.metadata({ examples: [1] }),
      ),
    ),
    two_factor_type: v.optional(
      v.pipe(
        v.picklist(['none', 'admin_required']),
        v.description('Two-factor authentication method configured for the business'),
        v.metadata({ examples: ['admin_required'] }),
      ),
    ),
  }),
  v.description('Business entity that has partner access to the pre-verified phone number'),
)

export type BusinessPartner = v.InferOutput<typeof BusinessPartnerSchema>

export const WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(BusinessPartnerSchema),
      v.description('List of partner businesses with access to the pre-verified phone number'),
    ),
    paging: v.optional(CursorPagingSchema),
  }),
  v.description('Response containing partner businesses for a pre-verified phone number'),
)

export type WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponse = v.InferOutput<
  typeof WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema
>

export const CursorPaging5Schema = v.pipe(
  v.partial(
    v.object({
      cursors: v.partial(
        v.object({
          before: v.pipe(
            v.string(),
            v.description(
              'Cursor pointing to the start of the page of data that has been returned',
            ),
            v.metadata({ examples: ['MAZDZD'] }),
          ),
          after: v.pipe(
            v.string(),
            v.description('Cursor pointing to the end of the page of data that has been returned'),
            v.metadata({ examples: ['MTAxNTExOTQ1MjAwNzI5NDE='] }),
          ),
        }),
      ),
      next: v.pipe(
        v.string(),
        v.description('Graph API endpoint URL for the next page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890123456/partners?after=MTAxNTExOTQ1MjAwNzI5NDE%3D',
          ],
        }),
      ),
      previous: v.pipe(
        v.string(),
        v.description('Graph API endpoint URL for the previous page of results'),
        v.metadata({
          examples: ['https://graph.facebook.com/v23.0/1234567890123456/partners?before=MAZDZD'],
        }),
      ),
    }),
  ),
  v.description('Cursor-based pagination information'),
)

export type CursorPaging5 = v.InferOutput<typeof CursorPaging5Schema>

export const PhoneVerificationMethodCodeSchema = v.pipe(
  v.picklist(['SMS', 'VOICE']),
  v.description('Method for receiving the verification code'),
  v.metadata({ examples: ['SMS'] }),
)

export type PhoneVerificationMethodCode = v.InferOutput<typeof PhoneVerificationMethodCodeSchema>

export const RequestCodeRequest1Schema = v.pipe(
  v.object({
    code_method: PhoneVerificationMethodCodeSchema,
    language: v.pipe(
      v.string(),
      v.description(
        'Language/locale code for the verification message. Must be a valid locale identifier.\nThe verification message will be sent in this language if supported.\nSupports various formats including xx_XX, xx-XX, and extended locale codes.\n',
      ),
      v.metadata({ examples: ['en_US'] }),
    ),
  }),
  v.description('Request body for requesting verification code'),
)

export type RequestCodeRequest1 = v.InferOutput<typeof RequestCodeRequest1Schema>

export const RequestCodeResponse1Schema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the verification code request was successful'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('Response after successfully requesting verification code'),
)

export type RequestCodeResponse1 = v.InferOutput<typeof RequestCodeResponse1Schema>

export const VerifyCodeRequest2Schema = v.pipe(
  v.object({
    code: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(4), v.maxCodePoints(8)),
      v.description(
        'The numeric verification code received via SMS or voice call.\nThis code is provided after calling the request_code endpoint.\n',
      ),
      v.metadata({ examples: ['123456'] }),
    ),
  }),
  v.description('Request payload for verifying OTP code'),
)

export type VerifyCodeRequest2 = v.InferOutput<typeof VerifyCodeRequest2Schema>

export const VerifyCodeResponse1Schema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the code verification was successful'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('Response indicating successful code verification'),
)

export type VerifyCodeResponse1 = v.InferOutput<typeof VerifyCodeResponse1Schema>

export const GraphAPIError9Schema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable error message'),
        v.metadata({ examples: ['Invalid verification code'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Error category type'),
        v.metadata({ examples: ['OAuthException'] }),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric error code'),
        v.metadata({ examples: [100] }),
      ),
      error_subcode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('More specific error subcode when available'),
          v.metadata({ examples: [33] }),
        ),
      ),
      fbtrace_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique identifier for debugging and support requests with Meta'),
          v.metadata({ examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'] }),
        ),
      ),
      is_transient: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this error is temporary and the request should be retried',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      error_user_title: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error title for display purposes'),
          v.metadata({ examples: ['Verification Failed'] }),
        ),
      ),
      error_user_msg: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error message for display purposes'),
          v.metadata({ examples: ['The verification code you entered is invalid or has expired'] }),
        ),
      ),
    }),
  }),
  v.description('Standard Graph API error response'),
)

export type GraphAPIError9 = v.InferOutput<typeof GraphAPIError9Schema>

export const WhatsAppBusinessSolutionAccessTokenSchema = v.pipe(
  v.object({
    access_token: v.pipe(
      v.string(),
      v.description('Granular BISU access token for accessing customer business resources'),
      v.metadata({ examples: ['YOUR_GRANULAR_BISU_ACCESS_TOKEN'] }),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Unix timestamp indicating when the access token expires'),
      v.metadata({ examples: [1735689600] }),
    ),
  }),
  v.description('Granular BISU access token response for Multi-Partner Solution partners'),
)

export type WhatsAppBusinessSolutionAccessToken = v.InferOutput<
  typeof WhatsAppBusinessSolutionAccessTokenSchema
>

export const WhatsAppBusinessSolution1Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the WhatsApp Business Solution'),
      v.metadata({ examples: ['12345678901234567'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(75)),
      v.description('Human-readable name for the solution (UGC text, 2-75 characters)'),
      v.metadata({ examples: ['Sample Business Solution Partnership'] }),
    ),
    status: WhatsAppBusinessSolutionStatusSchema,
    status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
    owner_permissions: v.optional(
      v.pipe(
        v.array(WhatsAppBusinessAccountPermissionTaskSchema),
        v.description('Array of permissions granted to the solution owner'),
        v.metadata({ examples: [['MANAGE', 'DEVELOP']] }),
      ),
    ),
  }),
  v.description('WhatsApp Business Multi-Partner Solution object with core node fields only'),
)

export type WhatsAppBusinessSolution1 = v.InferOutput<typeof WhatsAppBusinessSolution1Schema>

export const WhatsAppBusinessSolutionStatus1Schema = v.pipe(
  v.picklist(['DRAFT', 'INITIATED', 'ACTIVE', 'REJECTED', 'DEACTIVATED', 'PENDING_DEACTIVATION']),
  v.description('Current status of the WhatsApp Business Solution'),
  v.metadata({ examples: ['DEACTIVATED'] }),
)

export type WhatsAppBusinessSolutionStatus1 = v.InferOutput<
  typeof WhatsAppBusinessSolutionStatus1Schema
>

export const WhatsAppBusinessSolutionPendingStatus1Schema = v.pipe(
  v.picklist(['PENDING_ACTIVATION', 'PENDING_DEACTIVATION', 'NONE']),
  v.description('Status of any pending requests for the solution'),
  v.metadata({ examples: ['NONE'] }),
)

export type WhatsAppBusinessSolutionPendingStatus1 = v.InferOutput<
  typeof WhatsAppBusinessSolutionPendingStatus1Schema
>

export const GraphAPIError10Schema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable error message'),
        v.metadata({ examples: ['Invalid solution state for deactivation acceptance'] }),
      ),
      type: v.pipe(
        v.picklist(['OAuthException', 'GraphMethodException', 'GraphAPIException']),
        v.description('Error type classification'),
        v.metadata({ examples: ['GraphMethodException'] }),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric error code'),
        v.metadata({ examples: [100] }),
      ),
      error_subcode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('More specific error subcode'),
          v.metadata({ examples: [33] }),
        ),
      ),
      fbtrace_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Internal trace ID for debugging'),
          v.metadata({ examples: ['FAKE_TRACE_ID_12345'] }),
        ),
      ),
      is_transient: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether this error might be resolved by retrying'),
          v.metadata({ examples: [false] }),
        ),
      ),
      error_user_title: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error title'),
          v.metadata({ examples: ['Request Cannot Be Processed'] }),
        ),
      ),
      error_user_msg: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error message'),
          v.metadata({
            examples: ['The solution is not in a valid state to accept deactivation requests.'],
          }),
        ),
      ),
    }),
  }),
  v.description('Standard Graph API error response'),
)

export type GraphAPIError10 = v.InferOutput<typeof GraphAPIError10Schema>

export const WhatsAppBusinessSolutionAcceptRequestSchema = v.pipe(
  v.object({
    partner_app_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description(
        'ID of the partner application accepting the solution invitation.\nThis must match the app ID that received the original invitation.\n',
      ),
      v.metadata({ examples: ['9876543210987654'] }),
    ),
    log_session_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional session identifier for logging and debugging purposes.\nUsed to track the acceptance flow across multiple API calls.\n',
        ),
        v.metadata({ examples: ['session_12345_accept_solution'] }),
      ),
    ),
  }),
  v.description('Request payload for accepting a Multi-Partner Solution invitation'),
)

export type WhatsAppBusinessSolutionAcceptRequest = v.InferOutput<
  typeof WhatsAppBusinessSolutionAcceptRequestSchema
>

export const WhatsAppBusinessSolutionPartnerStatusSchema = v.pipe(
  v.picklist(['DRAFT', 'INITIATED', 'NOTIFICATION_SENT', 'ACCEPTED', 'REJECTED', 'DEACTIVATED']),
  v.description("Current status of the partner's participation in the Multi-Partner Solution"),
  v.metadata({ examples: ['ACCEPTED'] }),
)

export type WhatsAppBusinessSolutionPartnerStatus = v.InferOutput<
  typeof WhatsAppBusinessSolutionPartnerStatusSchema
>

export const WhatsAppBusinessSolutionAcceptResponseSchema = v.pipe(
  v.object({
    solution_id: v.pipe(
      v.string(),
      v.description('ID of the Multi-Partner Solution that was accepted'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    partner_status: WhatsAppBusinessSolutionPartnerStatusSchema,
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the acceptance was successful'),
      v.metadata({ examples: [true] }),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description('Human-readable confirmation message'),
        v.metadata({ examples: ['Solution partnership accepted successfully'] }),
      ),
    ),
    update_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the acceptance was processed'),
        v.metadata({ examples: ['2024-01-15T10:30:00Z'] }),
      ),
    ),
  }),
  v.description('Successful response confirming solution acceptance'),
)

export type WhatsAppBusinessSolutionAcceptResponse = v.InferOutput<
  typeof WhatsAppBusinessSolutionAcceptResponseSchema
>

export const WhatsAppBusinessSolution2Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the Multi-Partner Solution'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(75)),
      v.description('Human-readable name of the Multi-Partner Solution'),
      v.metadata({ examples: ['E-commerce Integration Solution'] }),
    ),
    status: WhatsAppBusinessSolutionStatusSchema,
    status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
    owner_app: v.optional(ApplicationNodeSchema),
    owner_permissions: v.optional(
      v.pipe(
        v.array(WhatsAppBusinessAccountPermissionTaskSchema),
        v.description(
          'List of WhatsApp Business Account permissions granted to the solution owner',
        ),
        v.metadata({ examples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']] }),
      ),
    ),
  }),
  v.description('Multi-Partner Solution details after rejecting deactivation request'),
)

export type WhatsAppBusinessSolution2 = v.InferOutput<typeof WhatsAppBusinessSolution2Schema>

export const GraphAPIError11Schema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable error message'),
        v.metadata({ examples: ['Invalid parameter'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Error type classification'),
        v.metadata({ examples: ['OAuthException'] }),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric error code'),
        v.metadata({ examples: [100] }),
      ),
      error_subcode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('More specific error subcode when available'),
          v.metadata({ examples: [33] }),
        ),
      ),
      fbtrace_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique identifier for debugging and support requests with Meta'),
          v.metadata({ examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'] }),
        ),
      ),
      is_transient: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this error is temporary and the request should be retried',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      error_user_title: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error title for display purposes'),
          v.metadata({ examples: ['Permission Denied'] }),
        ),
      ),
      error_user_msg: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error message for display purposes'),
          v.metadata({ examples: ["Your app doesn't have permission to access this resource"] }),
        ),
      ),
    }),
  }),
  v.description('Standard Graph API error response'),
)

export type GraphAPIError11 = v.InferOutput<typeof GraphAPIError11Schema>

export const SolutionRejectRequestSchema = v.pipe(
  v.object({
    request_type: v.pipe(
      v.picklist(['PARTNERSHIP_REQUEST', 'DEACTIVATION_REQUEST']),
      v.description('Type of request being rejected'),
      v.metadata({ examples: ['PARTNERSHIP_REQUEST'] }),
    ),
    rejection_reason: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('Optional reason for rejecting the request'),
        v.metadata({ examples: ['Partnership terms do not align with our business requirements'] }),
      ),
    ),
    partner_app_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description(
          'The app ID of the requesting partner. Required when request_type is PARTNERSHIP_REQUEST, not used for DEACTIVATION_REQUEST',
        ),
        v.metadata({ examples: ['1234567890123456'] }),
      ),
    ),
  }),
  v.description('Request payload for rejecting a Multi-Partner Solution request'),
)

export type SolutionRejectRequest = v.InferOutput<typeof SolutionRejectRequestSchema>

export const SolutionRejectResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the rejection was successful'),
      v.metadata({ examples: [true] }),
    ),
    solution_id: v.pipe(
      v.string(),
      v.description('The ID of the Multi-Partner Solution'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    rejected_request_type: v.pipe(
      v.picklist(['PARTNERSHIP_REQUEST', 'DEACTIVATION_REQUEST']),
      v.description('Type of request that was rejected'),
      v.metadata({ examples: ['PARTNERSHIP_REQUEST'] }),
    ),
    rejection_timestamp: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 timestamp when the rejection was processed'),
        v.metadata({ examples: ['2024-01-15T10:30:00Z'] }),
      ),
    ),
    partner_app_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'App ID of the partner whose request was rejected (for partnership rejections)',
        ),
        v.metadata({ examples: ['1234567890123456'] }),
      ),
    ),
  }),
  v.description('Successful response for solution rejection operation'),
)

export type SolutionRejectResponse = v.InferOutput<typeof SolutionRejectResponseSchema>

export const WhatsAppBusinessSolutionDeactivationRequestSchema = v.pipe(
  v.partial(
    v.object({
      reason: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('Optional reason for the deactivation request'),
        v.metadata({ examples: ['Solution no longer needed for current business operations'] }),
      ),
    }),
  ),
  v.description('Request payload for sending a Multi-Partner Solution deactivation request'),
)

export type WhatsAppBusinessSolutionDeactivationRequest = v.InferOutput<
  typeof WhatsAppBusinessSolutionDeactivationRequestSchema
>

export const WhatsAppBusinessSolutionDeactivationResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the deactivation request was successfully submitted'),
      v.metadata({ examples: [true] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('Human-readable message describing the result'),
      v.metadata({ examples: ['Deactivation request submitted successfully'] }),
    ),
    request_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for tracking the deactivation request'),
        v.metadata({ examples: ['deactivation_req_1234567890'] }),
      ),
    ),
  }),
  v.description('Successful response for deactivation request submission'),
)

export type WhatsAppBusinessSolutionDeactivationResponse = v.InferOutput<
  typeof WhatsAppBusinessSolutionDeactivationResponseSchema
>

export const WhatsAppBusinessAccountStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'PENDING', 'RESTRICTED', 'DISABLED']),
  v.description('Current status of the WhatsApp Business Account'),
  v.metadata({ examples: ['ACTIVE'] }),
)

export type WhatsAppBusinessAccountStatus = v.InferOutput<
  typeof WhatsAppBusinessAccountStatusSchema
>

export const WhatsAppBusinessAccountPermissionSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Permission level for WhatsApp Business Account access'),
  v.metadata({ examples: ['MANAGE'] }),
)

export type WhatsAppBusinessAccountPermission = v.InferOutput<
  typeof WhatsAppBusinessAccountPermissionSchema
>

export const AssignedWhatsAppBusinessAccountSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the WhatsApp Business Account'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('Display name of the WhatsApp Business Account'),
      v.metadata({ examples: ['Business Account Name'] }),
    ),
    status: WhatsAppBusinessAccountStatusSchema,
    assignment_date: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date and time when the account was assigned to the user'),
        v.metadata({ examples: ['2023-10-15T14:30:00Z'] }),
      ),
    ),
    permissions: v.optional(
      v.pipe(
        v.array(WhatsAppBusinessAccountPermissionSchema),
        v.description('List of permissions granted to the user for this account'),
        v.metadata({ examples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']] }),
      ),
    ),
    business_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Business ID that owns this WhatsApp Business Account'),
        v.metadata({ examples: ['9876543210987654'] }),
      ),
    ),
    phone_numbers: v.optional(
      v.pipe(
        v.array(PhoneNumberInfoSchema),
        v.description('Phone numbers associated with this WhatsApp Business Account'),
      ),
    ),
  }),
  v.description('WhatsApp Business Account assigned to a user'),
)

export type AssignedWhatsAppBusinessAccount = v.InferOutput<
  typeof AssignedWhatsAppBusinessAccountSchema
>

export const PhoneNumberInfo1Schema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Phone number ID'),
        v.metadata({ examples: ['1234567890'] }),
      ),
      display_phone_number: v.pipe(
        v.string(),
        v.description('Formatted phone number for display'),
        v.metadata({ examples: ['+1 (555) 123-4567'] }),
      ),
      verified_name: v.pipe(
        v.string(),
        v.description('Verified business name for this phone number'),
        v.metadata({ examples: ['Business Name'] }),
      ),
      status: v.pipe(
        v.picklist(['CONNECTED', 'DISCONNECTED', 'MIGRATED', 'PENDING', 'DELETED']),
        v.description('Status of the phone number'),
        v.metadata({ examples: ['CONNECTED'] }),
      ),
    }),
  ),
  v.description('Phone number information for WhatsApp Business Account'),
)

export type PhoneNumberInfo1 = v.InferOutput<typeof PhoneNumberInfo1Schema>

export const AssignedAccountsResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(AssignedWhatsAppBusinessAccountSchema),
      v.description('List of assigned WhatsApp Business Accounts'),
    ),
    paging: v.optional(PagingInfoSchema),
  }),
  v.description('Response containing assigned WhatsApp Business Accounts'),
)

export type AssignedAccountsResponse = v.InferOutput<typeof AssignedAccountsResponseSchema>

export const PagingInfo1Schema = v.pipe(
  v.partial(
    v.object({
      cursors: v.partial(
        v.object({
          before: v.pipe(v.string(), v.description('Cursor for the previous page')),
          after: v.pipe(v.string(), v.description('Cursor for the next page')),
        }),
      ),
      next: v.pipe(v.string(), v.description('URL for the next page of results')),
      previous: v.pipe(v.string(), v.description('URL for the previous page of results')),
    }),
  ),
  v.description('Pagination information for the response'),
)

export type PagingInfo1 = v.InferOutput<typeof PagingInfo1Schema>

export const WhatsAppAccountNumberStatusSchema = v.pipe(
  v.picklist(['CONNECTED', 'DISCONNECTED', 'UNVERIFIED', 'PENDING', 'FLAGGED', 'RESTRICTED']),
  v.description('Current status of the WhatsApp Account Number'),
  v.metadata({ examples: ['CONNECTED'] }),
)

export type WhatsAppAccountNumberStatus = v.InferOutput<typeof WhatsAppAccountNumberStatusSchema>

export const WhatsAppPhoneNumberQualityRatingSchema = v.pipe(
  v.picklist(['GREEN', 'YELLOW', 'RED', 'NA']),
  v.description('Quality rating based on message delivery and user feedback'),
  v.metadata({ examples: ['GREEN'] }),
)

export type WhatsAppPhoneNumberQualityRating = v.InferOutput<
  typeof WhatsAppPhoneNumberQualityRatingSchema
>

export const WhatsAppCodeVerificationStatusSchema = v.pipe(
  v.picklist(['VERIFIED', 'UNVERIFIED']),
  v.description('Two-step verification status for the phone number'),
  v.metadata({ examples: ['VERIFIED'] }),
)

export type WhatsAppCodeVerificationStatus = v.InferOutput<
  typeof WhatsAppCodeVerificationStatusSchema
>

export const WhatsAppDisplayNameStatusSchema = v.pipe(
  v.picklist([
    'APPROVED',
    'AVAILABLE_WITHOUT_REVIEW',
    'DECLINED',
    'EXPIRED',
    'PENDING_REVIEW',
    'NONE',
  ]),
  v.description('Status of the display name associated with the phone number'),
  v.metadata({ examples: ['AVAILABLE_WITHOUT_REVIEW'] }),
)

export type WhatsAppDisplayNameStatus = v.InferOutput<typeof WhatsAppDisplayNameStatusSchema>

export const WhatsAppBusinessSandboxEligibilitySchema = v.pipe(
  v.picklist(['LIVE', 'SANDBOX']),
  v.description('Account mode indicating sandbox or live environment'),
  v.metadata({ examples: ['LIVE'] }),
)

export type WhatsAppBusinessSandboxEligibility = v.InferOutput<
  typeof WhatsAppBusinessSandboxEligibilitySchema
>

export const WhatsAppAccountNumberSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the WhatsApp Account Number'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    display_phone_number: v.pipe(
      v.string(),
      v.description('Phone number in international format for display purposes'),
      v.metadata({ examples: ['+1 631-555-5555'] }),
    ),
    verified_name: v.optional(
      v.pipe(
        v.string(),
        v.description('Business name verified for this phone number'),
        v.metadata({ examples: ["Jasper's Market"] }),
      ),
    ),
    status: WhatsAppAccountNumberStatusSchema,
    quality_rating: v.optional(WhatsAppPhoneNumberQualityRatingSchema),
    country_code: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 3166-1 alpha-2 country code'),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    country_dial_code: v.optional(
      v.pipe(v.string(), v.description('Country dialing code'), v.metadata({ examples: ['1'] })),
    ),
    code_verification_status: v.optional(WhatsAppCodeVerificationStatusSchema),
    name_status: v.optional(WhatsAppDisplayNameStatusSchema),
    messaging_limit_tier: v.optional(
      v.pipe(
        v.picklist(['TIER_50', 'TIER_250', 'TIER_1K', 'TIER_10K', 'TIER_100K', 'TIER_UNLIMITED']),
        v.description('Current messaging limit tier for the account number'),
        v.metadata({ examples: ['TIER_1K'] }),
      ),
    ),
    account_mode: v.optional(WhatsAppBusinessSandboxEligibilitySchema),
    certificate: v.optional(
      v.pipe(
        v.string(),
        v.description('Business certificate information for the account number'),
        v.metadata({ examples: ['certificate_data_placeholder'] }),
      ),
    ),
    is_official_business_account: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether this is an official business account'),
        v.metadata({ examples: [false] }),
      ),
    ),
  }),
  v.description('WhatsApp Account Number details and configuration'),
)

export type WhatsAppAccountNumber = v.InferOutput<typeof WhatsAppAccountNumberSchema>

export const BusinessNodeSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the business'),
        v.metadata({ examples: ['9876543210987654'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the business'),
        v.metadata({ examples: ['Example Business Inc'] }),
      ),
    }),
  ),
  v.description('Business entity associated with the user'),
)

export type BusinessNode = v.InferOutput<typeof BusinessNodeSchema>

export const AssignedUserTypeSchema = v.pipe(
  v.picklist(['BUSINESS_USER', 'SYSTEM_USER', 'PERSONAL_USER']),
  v.description('Type of user assignment'),
  v.metadata({ examples: ['BUSINESS_USER'] }),
)

export type AssignedUserType = v.InferOutput<typeof AssignedUserTypeSchema>

export const AssignedUserSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the assigned user'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Display name of the assigned user'),
      v.metadata({ examples: ['John Smith'] }),
    ),
    business: v.optional(BusinessNodeSchema),
    user_type: v.optional(AssignedUserTypeSchema),
  }),
  v.description('User assigned to WhatsApp Business Account with permissions'),
)

export type AssignedUser = v.InferOutput<typeof AssignedUserSchema>

export const AssignedUsersSummarySchema = v.pipe(
  v.partial(
    v.object({
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of assigned users'),
        v.metadata({ examples: [25] }),
      ),
    }),
  ),
  v.description('Summary information about assigned users'),
)

export type AssignedUsersSummary = v.InferOutput<typeof AssignedUsersSummarySchema>

export const AssignedUsersResponseSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(AssignedUserSchema), v.description('Array of assigned users')),
    paging: v.optional(CursorPagingSchema),
    summary: v.optional(AssignedUsersSummarySchema),
  }),
  v.description('Response containing list of assigned users with pagination'),
)

export type AssignedUsersResponse = v.InferOutput<typeof AssignedUsersResponseSchema>

export const CursorPaging6Schema = v.pipe(
  v.partial(
    v.object({
      cursors: v.partial(
        v.object({
          before: v.pipe(
            v.string(),
            v.description('Cursor pointing to the start of the page of data'),
            v.metadata({ examples: ['QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVVhF'] }),
          ),
          after: v.pipe(
            v.string(),
            v.description('Cursor pointing to the end of the page of data'),
            v.metadata({ examples: ['QVFIUjJ5M2wwdmtONVFHbDZAMVQ4OGJBQUFBQQ'] }),
          ),
        }),
      ),
      next: v.pipe(
        v.string(),
        v.description('Graph API endpoint for the next page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890123456/assigned_users?access_token=YOUR_SYSTEM_USER_ACCESS_TOKEN&limit=25&after=QVFIUjJ5M2wwdmtONVFHbDZAMVQ4OGJBQUFBQQ',
          ],
        }),
      ),
      previous: v.pipe(
        v.string(),
        v.description('Graph API endpoint for the previous page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890123456/assigned_users?access_token=YOUR_SYSTEM_USER_ACCESS_TOKEN&limit=25&before=QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVVhF',
          ],
        }),
      ),
    }),
  ),
  v.description('Cursor-based pagination information'),
)

export type CursorPaging6 = v.InferOutput<typeof CursorPaging6Schema>

export const SuccessResponse1Schema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the operation was successful'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('Standard success response for write operations'),
)

export type SuccessResponse1 = v.InferOutput<typeof SuccessResponse1Schema>

export const BotCommandSchema = v.pipe(
  v.object({
    command_name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]+$/), v.maxCodePoints(30)),
      v.description('Name of the bot command (without leading slash)'),
      v.metadata({ examples: ['help'] }),
    ),
    command_description: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(256)),
      v.description('Description of what the command does'),
      v.metadata({ examples: ['Get help with your order'] }),
    ),
  }),
  v.description('Bot command configuration for automated responses'),
)

export type BotCommand = v.InferOutput<typeof BotCommandSchema>

export const ConversationalAutomationRequestSchema = v.pipe(
  v.object({
    enable_welcome_message: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to enable welcome messages for new conversations'),
      v.metadata({ examples: [true] }),
    ),
    prompts: v.pipe(
      v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(80)),
              v.description('Individual conversation prompt text'),
              v.metadata({ examples: ['How can I help you today?'] }),
            ),
          ),
          v.maxLength(3),
        ),
        [],
      ),
      v.description(
        'List of conversation prompts (ice breakers) to help guide customer interactions',
      ),
      v.metadata({
        examples: [
          [
            'How can I help you today?',
            'What product are you interested in?',
            'Do you need support?',
          ],
        ],
      }),
    ),
    commands: v.pipe(
      v.optional(v.pipe(v.array(BotCommandSchema), v.maxLength(30)), []),
      v.description('List of bot commands for automated responses'),
      v.metadata({
        examples: [
          [
            { command_name: 'help', command_description: 'Get help with your order' },
            { command_name: 'status', command_description: 'Check your order status' },
          ],
        ],
      }),
    ),
  }),
  v.description('Request payload for configuring conversational automation settings'),
)

export type ConversationalAutomationRequest = v.InferOutput<
  typeof ConversationalAutomationRequestSchema
>

export const ConversationalAutomationResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the automation configuration was successful'),
      v.metadata({ examples: [true] }),
    ),
  }),
  v.description('Response after successfully configuring conversational automation'),
)

export type ConversationalAutomationResponse = v.InferOutput<
  typeof ConversationalAutomationResponseSchema
>

export const BusinessRequestStatusSchema = v.pipe(
  v.picklist(['APPROVE', 'DECLINE', 'IN_PROGRESS', 'EXPIRED', 'PENDING', 'CANCELED', 'INVALID']),
  v.description('Current status of the business request'),
  v.metadata({ examples: ['IN_PROGRESS'] }),
)

export type BusinessRequestStatus = v.InferOutput<typeof BusinessRequestStatusSchema>

export const BusinessOwnedObjectOnBehalfOfRequestSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the on-behalf request'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    status: BusinessRequestStatusSchema,
    business_owned_object: v.pipe(
      v.string(),
      v.description('ID of the business owned object (WhatsApp Business Account) for this request'),
      v.metadata({ examples: ['9876543210987654'] }),
    ),
    receiving_business: v.optional(BusinessNodeSchema),
    requesting_business: v.optional(BusinessNodeSchema),
  }),
  v.description('On-behalf request details for business owned objects'),
)

export type BusinessOwnedObjectOnBehalfOfRequest = v.InferOutput<
  typeof BusinessOwnedObjectOnBehalfOfRequestSchema
>

export const BusinessNode1Schema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the business'),
        v.metadata({ examples: ['5678901234567890'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the business'),
        v.metadata({ examples: ['Example Business Inc'] }),
      ),
    }),
  ),
  v.description('Business entity information'),
)

export type BusinessNode1 = v.InferOutput<typeof BusinessNode1Schema>

export const PaginationInfo2Schema = v.pipe(
  v.partial(
    v.object({
      cursors: v.partial(
        v.object({
          before: v.pipe(
            v.string(),
            v.description('Cursor pointing to the start of the page'),
            v.metadata({ examples: ['CURSOR_BEFORE_PLACEHOLDER'] }),
          ),
          after: v.pipe(
            v.string(),
            v.description('Cursor pointing to the end of the page'),
            v.metadata({ examples: ['CURSOR_AFTER_PLACEHOLDER'] }),
          ),
        }),
      ),
      paging: v.partial(
        v.object({
          previous: v.pipe(
            v.string(),
            v.description('URL for the previous page of results'),
            v.metadata({
              examples: [
                'https://graph.facebook.com/v23.0/1234567890123456/in_progress_onbehalf_request?before=CURSOR_BEFORE_PLACEHOLDER',
              ],
            }),
          ),
          next: v.pipe(
            v.string(),
            v.description('URL for the next page of results'),
            v.metadata({
              examples: [
                'https://graph.facebook.com/v23.0/1234567890123456/in_progress_onbehalf_request?after=CURSOR_AFTER_PLACEHOLDER',
              ],
            }),
          ),
        }),
      ),
    }),
  ),
  v.description('Pagination information for cursor-based pagination'),
)

export type PaginationInfo2 = v.InferOutput<typeof PaginationInfo2Schema>

export const InProgressOnBehalfRequestResponseSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(BusinessOwnedObjectOnBehalfOfRequestSchema),
      v.description('Array of in-progress on-behalf requests'),
    ),
    paging: v.optional(PaginationInfoSchema),
  }),
  v.description('Response containing in-progress on-behalf requests with pagination'),
)

export type InProgressOnBehalfRequestResponse = v.InferOutput<
  typeof InProgressOnBehalfRequestResponseSchema
>

export const OBOMobilityIntentNodeSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the OBO Mobility Intent Node'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    waba: WhatsAppBusinessAccountSchema,
    solution: WhatsAppBusinessSolutionSchema,
    status: v.optional(
      v.pipe(
        v.picklist(['PENDING', 'ACTIVE', 'COMPLETED', 'CANCELLED', 'FAILED']),
        v.description('Current status of the OBO mobility intent'),
        v.metadata({ examples: ['ACTIVE'] }),
      ),
    ),
    created_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the OBO mobility intent was created (ISO 8601 format)'),
        v.metadata({ examples: ['2024-01-15T10:30:00Z'] }),
      ),
    ),
    updated_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the OBO mobility intent was last updated (ISO 8601 format)'),
        v.metadata({ examples: ['2024-01-15T14:45:00Z'] }),
      ),
    ),
  }),
  v.description('WhatsApp Business Account OBO Mobility Intent Node'),
)

export type OBOMobilityIntentNode = v.InferOutput<typeof OBOMobilityIntentNodeSchema>

export const WhatsAppBusinessAccount2Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('WhatsApp Business Account ID'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Business account name'),
      v.metadata({ examples: ['My Business Account'] }),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['ACTIVE', 'INACTIVE', 'PENDING']),
        v.description('Current status of the business account'),
        v.metadata({ examples: ['ACTIVE'] }),
      ),
    ),
  }),
  v.description('WhatsApp Business Account information'),
)

export type WhatsAppBusinessAccount2 = v.InferOutput<typeof WhatsAppBusinessAccount2Schema>

export const WhatsAppBusinessSolution3Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Solution ID'),
      v.metadata({ examples: ['2345678901234567'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Solution name'),
      v.metadata({ examples: ['My Business Solution'] }),
    ),
    partner_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Partner ID associated with the solution'),
        v.metadata({ examples: ['3456789012345678'] }),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['ACTIVE', 'INACTIVE', 'PENDING']),
        v.description('Current status of the solution'),
        v.metadata({ examples: ['ACTIVE'] }),
      ),
    ),
  }),
  v.description('WhatsApp Business Solution information'),
)

export type WhatsAppBusinessSolution3 = v.InferOutput<typeof WhatsAppBusinessSolution3Schema>

export const MobilityIntentTypeSchema = v.pipe(
  v.picklist([
    'INITIATE_TRANSFER',
    'CONFIRM_TRANSFER',
    'CANCEL_TRANSFER',
    'REQUEST_HANDOVER',
    'APPROVE_HANDOVER',
    'REJECT_HANDOVER',
  ]),
  v.description('Type of mobility intent operation'),
  v.metadata({ examples: ['INITIATE_TRANSFER'] }),
)

export type MobilityIntentType = v.InferOutput<typeof MobilityIntentTypeSchema>

export const OBOMobilityIntentRequestSchema = v.pipe(
  v.object({
    solution_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the WhatsApp Business Solution'),
      v.metadata({ examples: ['2345678901234567'] }),
    ),
    intent_type: MobilityIntentTypeSchema,
    target_solution_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Target solution ID for mobility operations (required for transfers)'),
        v.metadata({ examples: ['3456789012345678'] }),
      ),
    ),
    mobility_reason: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('Reason for the mobility intent'),
        v.metadata({ examples: ['Transferring account management to new solution provider'] }),
      ),
    ),
    scheduled_execution_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Scheduled time for mobility execution (ISO 8601 format)'),
        v.metadata({ examples: ['2024-12-01T10:00:00Z'] }),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.any(),
        v.description('Additional metadata for the mobility operation'),
        v.metadata({
          examples: [
            {
              partner_approval_id: 'approval_123456',
              business_justification: 'Business restructuring',
            },
          ],
        }),
      ),
    ),
  }),
  v.description('Request payload for OBO mobility intent operations'),
)

export type OBOMobilityIntentRequest = v.InferOutput<typeof OBOMobilityIntentRequestSchema>

export const OBOMobilityIntentResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates if the mobility intent operation was successful'),
      v.metadata({ examples: [true] }),
    ),
    mobility_intent_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the mobility intent request'),
      v.metadata({ examples: ['obo_mobility_123456789'] }),
    ),
    status: v.optional(
      v.pipe(
        v.picklist([
          'PENDING',
          'APPROVED',
          'REJECTED',
          'SCHEDULED',
          'IN_PROGRESS',
          'COMPLETED',
          'FAILED',
        ]),
        v.description('Current status of the mobility intent'),
        v.metadata({ examples: ['PENDING'] }),
      ),
    ),
    estimated_completion_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Estimated completion time for the mobility operation (ISO 8601 format)'),
        v.metadata({ examples: ['2024-12-01T12:00:00Z'] }),
      ),
    ),
    approval_required: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates if additional approval is required for the operation'),
        v.metadata({ examples: [true] }),
      ),
    ),
    next_steps: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('List of next steps required to complete the mobility operation'),
        v.metadata({ examples: [['Await partner approval', 'Confirm transfer details']] }),
      ),
    ),
  }),
  v.description('Response for OBO mobility intent operations'),
)

export type OBOMobilityIntentResponse = v.InferOutput<typeof OBOMobilityIntentResponseSchema>

export const WhatsAppPhoneNumberStatusSchema = v.pipe(
  v.picklist(['PENDING', 'LINKED', 'UNLINKED', 'DELETED', 'MIGRATED', 'BANNED', 'RESTRICTED']),
  v.description('Current status of the phone number in the WhatsApp Business Account'),
  v.metadata({ examples: ['PENDING'] }),
)

export type WhatsAppPhoneNumberStatus = v.InferOutput<typeof WhatsAppPhoneNumberStatusSchema>

export const WhatsAppBusinessUnifiedCertStatusSchema = v.pipe(
  v.picklist([
    'APPROVED',
    'NAME_PENDING_REVIEW',
    'NAME_NOT_APPROVED',
    'ACCOUNT_REVIEW_NOT_STARTED',
    'LIMITED_ACCESS',
  ]),
  v.description('Unified certification status combining business and name verification'),
  v.metadata({ examples: ['APPROVED'] }),
)

export type WhatsAppBusinessUnifiedCertStatus = v.InferOutput<
  typeof WhatsAppBusinessUnifiedCertStatusSchema
>

export const WhatsAppBusinessAccountHostPlatformSchema = v.pipe(
  v.picklist(['CLOUD_API', 'ON_PREMISE', 'NOT_APPLICABLE']),
  v.description('Platform hosting the WhatsApp Business Account'),
  v.metadata({ examples: ['CLOUD_API'] }),
)

export type WhatsAppBusinessAccountHostPlatform = v.InferOutput<
  typeof WhatsAppBusinessAccountHostPlatformSchema
>

export const WhatsAppBusinessAccountPhoneNumberSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the phone number status record'),
      v.metadata({ examples: ['1906385232743451'] }),
    ),
    display_phone_number: v.pipe(
      v.string(),
      v.description('Phone number in international format for display purposes'),
      v.metadata({ examples: ['+1 631-555-5555'] }),
    ),
    verified_name: v.optional(
      v.pipe(
        v.string(),
        v.description('Business name verified for this phone number'),
        v.metadata({ examples: ["Jasper's Market"] }),
      ),
    ),
    status: WhatsAppPhoneNumberStatusSchema,
    quality_rating: v.optional(WhatsAppPhoneNumberQualityRatingSchema),
    country_code: v.optional(
      v.pipe(
        v.string(),
        v.description('ISO 3166-1 alpha-2 country code'),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    country_dial_code: v.optional(
      v.pipe(v.string(), v.description('Country dialing code'), v.metadata({ examples: ['1'] })),
    ),
    code_verification_status: v.optional(WhatsAppCodeVerificationStatusSchema),
    unified_cert_status: v.optional(WhatsAppBusinessUnifiedCertStatusSchema),
    account_mode: v.optional(WhatsAppBusinessSandboxEligibilitySchema),
    host_platform: v.optional(WhatsAppBusinessAccountHostPlatformSchema),
    messaging_limit_tier: v.optional(
      v.pipe(
        v.picklist(['TIER_50', 'TIER_250', 'TIER_1K', 'TIER_10K', 'TIER_100K', 'TIER_UNLIMITED']),
        v.description('Current messaging limit tier for the phone number'),
        v.metadata({ examples: ['TIER_1K'] }),
      ),
    ),
    is_official_business_account: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether this is an official business account'),
        v.metadata({ examples: [true] }),
      ),
    ),
    username: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('WhatsApp username for the business account (if available)'),
        v.metadata({ examples: ['business_username'] }),
      ),
    ),
  }),
  v.description('WhatsApp Business Account phone number details and status information'),
)

export type WhatsAppBusinessAccountPhoneNumber = v.InferOutput<
  typeof WhatsAppBusinessAccountPhoneNumberSchema
>

export const WhatsAppPhoneNumberQualityRating1Schema = v.pipe(
  v.picklist(['GREEN', 'YELLOW', 'RED', 'UNKNOWN']),
  v.description('Quality rating for the phone number based on messaging patterns'),
  v.metadata({ examples: ['GREEN'] }),
)

export type WhatsAppPhoneNumberQualityRating1 = v.InferOutput<
  typeof WhatsAppPhoneNumberQualityRating1Schema
>

export const WhatsAppCodeVerificationStatus1Schema = v.pipe(
  v.picklist(['VERIFIED', 'NOT_VERIFIED']),
  v.description('Status of phone number verification code'),
  v.metadata({ examples: ['NOT_VERIFIED'] }),
)

export type WhatsAppCodeVerificationStatus1 = v.InferOutput<
  typeof WhatsAppCodeVerificationStatus1Schema
>

export const WhatsAppBusinessSandboxEligibility1Schema = v.pipe(
  v.picklist(['LIVE', 'SANDBOX']),
  v.description('Account mode indicating sandbox or live environment eligibility'),
  v.metadata({ examples: ['LIVE'] }),
)

export type WhatsAppBusinessSandboxEligibility1 = v.InferOutput<
  typeof WhatsAppBusinessSandboxEligibility1Schema
>

export const WhatsAppBusinessAccountPhoneNumbersConnectionSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(WhatsAppBusinessAccountPhoneNumberSchema),
      v.description('Array of phone number records'),
    ),
    paging: v.optional(CursorPagingSchema),
  }),
  v.description('Paginated collection of WhatsApp Business Account phone numbers'),
)

export type WhatsAppBusinessAccountPhoneNumbersConnection = v.InferOutput<
  typeof WhatsAppBusinessAccountPhoneNumbersConnectionSchema
>

export const CursorPaging7Schema = v.pipe(
  v.partial(
    v.object({
      cursors: v.partial(
        v.object({
          before: v.pipe(v.string(), v.description('Cursor pointing to the start of the page')),
          after: v.pipe(v.string(), v.description('Cursor pointing to the end of the page')),
        }),
      ),
      previous: v.pipe(v.string(), v.description('URL for the previous page of results')),
      next: v.pipe(v.string(), v.description('URL for the next page of results')),
    }),
  ),
  v.description('Cursor-based pagination information'),
)

export type CursorPaging7 = v.InferOutput<typeof CursorPaging7Schema>

export const PhoneNumberCreateRequestSchema = v.pipe(
  v.object({
    phone_number: v.pipe(
      v.pipe(v.string(), v.regex(/^[1-9][0-9]{6,14}$/)),
      v.description('Phone number in E.164 format without the + prefix'),
      v.metadata({ examples: ['16315551000'] }),
    ),
    verified_name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(75)),
      v.description('Business name to be verified for this phone number'),
      v.metadata({ examples: ['My Business Name'] }),
    ),
    cc: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{1,3}$/)),
        v.description('Country code for the phone number'),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    migrate_phone_number: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether this is a phone number migration from on-premises'),
    ),
    preverified_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Pre-verified phone number ID for BSP scenarios'),
        v.metadata({ examples: ['preverified_12345'] }),
      ),
    ),
  }),
  v.description('Request payload for creating a new phone number registration'),
)

export type PhoneNumberCreateRequest = v.InferOutput<typeof PhoneNumberCreateRequestSchema>

export const PhoneNumberCreateResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the created phone number status record'),
      v.metadata({ examples: ['1906385232743451'] }),
    ),
  }),
  v.description('Response after successfully creating a phone number registration'),
)

export type PhoneNumberCreateResponse = v.InferOutput<typeof PhoneNumberCreateResponseSchema>

export const WhatsAppScheduleStatusSchema = v.pipe(
  v.picklist(['ACTIVE', 'INACTIVE', 'PAUSED', 'EXPIRED', 'DRAFT']),
  v.description('Current status of the schedule'),
  v.metadata({ examples: ['ACTIVE'] }),
)

export type WhatsAppScheduleStatus = v.InferOutput<typeof WhatsAppScheduleStatusSchema>

export const WhatsAppScheduleTypeSchema = v.pipe(
  v.picklist([
    'BUSINESS_HOURS',
    'AUTOMATED_RESPONSE',
    'MESSAGE_CAMPAIGN',
    'MAINTENANCE_WINDOW',
    'CUSTOM',
  ]),
  v.description('Type of schedule configuration'),
  v.metadata({ examples: ['BUSINESS_HOURS'] }),
)

export type WhatsAppScheduleType = v.InferOutput<typeof WhatsAppScheduleTypeSchema>

export const DayOfWeekSchema = v.pipe(
  v.picklist(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']),
  v.description('Day of the week'),
  v.metadata({ examples: ['MONDAY'] }),
)

export type DayOfWeek = v.InferOutput<typeof DayOfWeekSchema>

export const RecurrencePatternSchema = v.pipe(
  v.partial(
    v.object({
      frequency: v.pipe(
        v.picklist(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY']),
        v.metadata({ examples: ['WEEKLY'] }),
      ),
      interval: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Interval between recurrences'),
        v.metadata({ examples: [1] }),
      ),
      end_date: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.description('End date for the recurrence pattern'),
        v.metadata({ examples: ['2024-12-31'] }),
      ),
    }),
  ),
  v.description('Pattern for recurring schedules'),
)

export type RecurrencePattern = v.InferOutput<typeof RecurrencePatternSchema>

export const WhatsAppBusinessAccountScheduleSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the schedule'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('Human-readable name for the schedule'),
      v.metadata({ examples: ['Daily Business Hours Schedule'] }),
    ),
    status: WhatsAppScheduleStatusSchema,
    schedule_type: WhatsAppScheduleTypeSchema,
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('Optional description of the schedule purpose'),
        v.metadata({ examples: ['Automated responses during business hours'] }),
      ),
    ),
    start_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
          ),
        ),
        v.description('Schedule start time in HH:MM format'),
        v.metadata({ examples: ['09:00'] }),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
          ),
        ),
        v.description('Schedule end time in HH:MM format'),
        v.metadata({ examples: ['17:00'] }),
      ),
    ),
    timezone: v.optional(
      v.pipe(
        v.string(),
        v.description('Timezone identifier for the schedule'),
        v.metadata({ examples: ['America/New_York'] }),
      ),
    ),
    days_of_week: v.optional(
      v.pipe(
        v.array(DayOfWeekSchema),
        v.description('Days of the week when the schedule is active'),
        v.metadata({ examples: [['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']] }),
      ),
    ),
    created_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 timestamp when the schedule was created'),
        v.metadata({ examples: ['2024-01-15T10:30:00Z'] }),
      ),
    ),
    updated_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('ISO 8601 timestamp when the schedule was last updated'),
        v.metadata({ examples: ['2024-01-20T14:45:00Z'] }),
      ),
    ),
    is_active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the schedule is currently active'),
        v.metadata({ examples: [true] }),
      ),
    ),
    recurrence_pattern: v.optional(RecurrencePatternSchema),
  }),
  v.description('WhatsApp Business Account schedule configuration and details'),
)

export type WhatsAppBusinessAccountSchedule = v.InferOutput<
  typeof WhatsAppBusinessAccountScheduleSchema
>

export const WhatsAppBusinessAccountSchedulesConnectionSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(WhatsAppBusinessAccountScheduleSchema),
      v.description('Array of schedule records'),
    ),
    paging: v.optional(CursorPagingSchema),
  }),
  v.description('Paginated collection of WhatsApp Business Account schedules'),
)

export type WhatsAppBusinessAccountSchedulesConnection = v.InferOutput<
  typeof WhatsAppBusinessAccountSchedulesConnectionSchema
>

export const CursorPaging8Schema = v.pipe(
  v.partial(
    v.object({
      cursors: v.partial(
        v.object({
          before: v.pipe(v.string(), v.description('Cursor pointing to the start of the page')),
          after: v.pipe(v.string(), v.description('Cursor pointing to the end of the page')),
        }),
      ),
      previous: v.pipe(v.string(), v.description('URL for the previous page of results')),
      next: v.pipe(v.string(), v.description('URL for the next page of results')),
    }),
  ),
  v.description('Cursor-based pagination information'),
)

export type CursorPaging8 = v.InferOutput<typeof CursorPaging8Schema>

export const ScheduleCreateRequestSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('Human-readable name for the schedule'),
      v.metadata({ examples: ['Business Hours Schedule'] }),
    ),
    schedule_type: WhatsAppScheduleTypeSchema,
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('Optional description of the schedule purpose'),
        v.metadata({ examples: ['Automated responses during business hours'] }),
      ),
    ),
    start_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ),
      v.description('Schedule start time in HH:MM format'),
      v.metadata({ examples: ['09:00'] }),
    ),
    end_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
        ),
      ),
      v.description('Schedule end time in HH:MM format'),
      v.metadata({ examples: ['17:00'] }),
    ),
    timezone: v.pipe(
      v.optional(v.string(), 'UTC'),
      v.description('Timezone identifier for the schedule'),
      v.metadata({ examples: ['America/New_York'] }),
    ),
    days_of_week: v.optional(
      v.pipe(
        v.array(DayOfWeekSchema),
        v.description('Days of the week when the schedule is active'),
        v.metadata({ examples: [['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']] }),
      ),
    ),
    is_active: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether the schedule should be active upon creation'),
    ),
    recurrence_pattern: v.optional(RecurrencePatternSchema),
  }),
  v.description('Request payload for creating a new schedule'),
)

export type ScheduleCreateRequest = v.InferOutput<typeof ScheduleCreateRequestSchema>

export const ScheduleCreateResponseSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the created schedule'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
  }),
  v.description('Response after successfully creating a schedule'),
)

export type ScheduleCreateResponse = v.InferOutput<typeof ScheduleCreateResponseSchema>

export const SetOBOMobilityIntentRequestSchema = v.pipe(
  v.object({
    waba_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('WhatsApp Business Account ID for which to set OBO mobility intent'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    solution_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description('Unique identifier for the Multi-Partner Solution'),
        v.metadata({ examples: ['2345678901234567'] }),
      ),
    ),
    app_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description('Application ID requesting OBO mobility intent'),
        v.metadata({ examples: ['3456789012345678'] }),
      ),
    ),
    actor_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description('Actor ID performing the OBO mobility intent operation'),
        v.metadata({ examples: ['4567890123456789'] }),
      ),
    ),
    client_mutation_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Client-provided mutation identifier for request tracking'),
        v.metadata({ examples: ['obo_mobility_intent_mutation_123'] }),
      ),
    ),
  }),
  v.description('Request payload for setting OBO mobility intent'),
)

export type SetOBOMobilityIntentRequest = v.InferOutput<typeof SetOBOMobilityIntentRequestSchema>

export const SetOBOMobilityIntentResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates if the OBO mobility intent was set successfully'),
      v.metadata({ examples: [true] }),
    ),
    intent_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Unique identifier for the created OBO mobility intent'),
        v.metadata({ examples: ['obo_intent_987654321'] }),
      ),
    ),
    client_mutation_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Client-provided mutation identifier echoed back'),
        v.metadata({ examples: ['obo_mobility_intent_mutation_123'] }),
      ),
    ),
    error_msg: v.optional(
      v.pipe(
        v.string(),
        v.description('Error message if the operation failed'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('Response for setting OBO mobility intent'),
)

export type SetOBOMobilityIntentResponse = v.InferOutput<typeof SetOBOMobilityIntentResponseSchema>

export const SolutionMigrationIntentSchema = v.pipe(
  v.picklist(['INITIATE_MIGRATION', 'CANCEL_MIGRATION', 'CONFIRM_MIGRATION', 'SCHEDULE_MIGRATION']),
  v.description('Intent for solution migration'),
  v.metadata({ examples: ['INITIATE_MIGRATION'] }),
)

export type SolutionMigrationIntent = v.InferOutput<typeof SolutionMigrationIntentSchema>

export const SetSolutionMigrationIntentRequestSchema = v.pipe(
  v.object({
    solution_id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description('Unique identifier for the Multi-Partner Solution'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    migration_intent: SolutionMigrationIntentSchema,
    target_solution_id: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description('Target solution ID for migration (required for certain migration intents)'),
        v.metadata({ examples: ['2345678901234567'] }),
      ),
    ),
    migration_reason: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(500)),
        v.description('Reason for the migration intent'),
        v.metadata({ examples: ['Migrating to new solution provider for enhanced features'] }),
      ),
    ),
    scheduled_migration_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Scheduled time for migration execution (ISO 8601 format)'),
        v.metadata({ examples: ['2024-12-01T10:00:00Z'] }),
      ),
    ),
  }),
  v.description('Request payload for setting solution migration intent'),
)

export type SetSolutionMigrationIntentRequest = v.InferOutput<
  typeof SetSolutionMigrationIntentRequestSchema
>

export const SetSolutionMigrationIntentResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates if the migration intent was set successfully'),
      v.metadata({ examples: [true] }),
    ),
    migration_intent_id: v.pipe(
      v.string(),
      v.description('Unique identifier for the migration intent request'),
      v.metadata({ examples: ['migration_intent_123456789'] }),
    ),
    status: v.optional(
      v.pipe(
        v.picklist(['PENDING', 'APPROVED', 'REJECTED', 'SCHEDULED']),
        v.description('Current status of the migration intent'),
        v.metadata({ examples: ['PENDING'] }),
      ),
    ),
    estimated_completion_time: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Estimated completion time for the migration (ISO 8601 format)'),
        v.metadata({ examples: ['2024-12-01T12:00:00Z'] }),
      ),
    ),
  }),
  v.description('Response for setting solution migration intent'),
)

export type SetSolutionMigrationIntentResponse = v.InferOutput<
  typeof SetSolutionMigrationIntentResponseSchema
>

export const SolutionsListSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(WhatsAppBusinessSolutionSchema),
      v.description('Array of Multi-Partner Solutions associated with the WABA'),
    ),
    paging: v.optional(PagingSchema),
  }),
  v.description('Paginated list of Multi-Partner Solutions'),
)

export type SolutionsList = v.InferOutput<typeof SolutionsListSchema>

export const Paging1Schema = v.pipe(
  v.partial(
    v.object({
      cursors: v.partial(
        v.object({
          before: v.pipe(
            v.string(),
            v.description(
              'Cursor pointing to the start of the page of data that has been returned',
            ),
            v.metadata({ examples: ['FAKE_CURSOR_BEFORE_123ABC'] }),
          ),
          after: v.pipe(
            v.string(),
            v.description('Cursor pointing to the end of the page of data that has been returned'),
            v.metadata({ examples: ['FAKE_CURSOR_AFTER_456DEF'] }),
          ),
        }),
      ),
      previous: v.pipe(
        v.string(),
        v.description('Graph API endpoint URL for the previous page of data'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890/solutions?limit=25&before=FAKE_CURSOR_BEFORE_123ABC',
          ],
        }),
      ),
      next: v.pipe(
        v.string(),
        v.description('Graph API endpoint URL for the next page of data'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890/solutions?limit=25&after=FAKE_CURSOR_AFTER_456DEF',
          ],
        }),
      ),
    }),
  ),
  v.description('Pagination information for cursor-based pagination'),
)

export type Paging1 = v.InferOutput<typeof Paging1Schema>

export const GraphAPIError12Schema = v.pipe(
  v.object({
    error: v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable error message'),
        v.metadata({ examples: ['Invalid parameter'] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('Error category type'),
        v.metadata({ examples: ['OAuthException'] }),
      ),
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Numeric error code'),
        v.metadata({ examples: [100] }),
      ),
      error_subcode: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('More specific error subcode when available'),
          v.metadata({ examples: [33] }),
        ),
      ),
      fbtrace_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Unique identifier for debugging and support requests with Meta'),
          v.metadata({ examples: ['FAKE_TRACE_ID_123ABC456DEF'] }),
        ),
      ),
      is_transient: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether this error is temporary and the request should be retried',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      error_user_title: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error title for display purposes'),
          v.metadata({ examples: ['Permission Denied'] }),
        ),
      ),
      error_user_msg: v.optional(
        v.pipe(
          v.string(),
          v.description('User-friendly error message for display purposes'),
          v.metadata({ examples: ["Your app doesn't have permission to access this resource"] }),
        ),
      ),
    }),
  }),
  v.description('Standard Graph API error response'),
)

export type GraphAPIError12 = v.InferOutput<typeof GraphAPIError12Schema>

export const WhatsAppBusinessApiData1Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the subscribed application'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the subscribed application'),
      v.metadata({ examples: ['Business Messaging App'] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('URL link to the application'),
        v.metadata({ examples: ['https://www.facebook.com/games/?app_id=1234567890123456'] }),
      ),
    ),
  }),
  v.description('Application subscription data for WhatsApp Business Account'),
)

export type WhatsAppBusinessApiData1 = v.InferOutput<typeof WhatsAppBusinessApiData1Schema>

export const SubscribedApp1Schema = v.pipe(
  v.object({
    whatsapp_business_api_data: WhatsAppBusinessApiDataSchema,
    override_callback_uri: v.optional(
      v.pipe(
        v.string(),
        v.description('Custom webhook callback URL for this subscription'),
        v.metadata({ examples: ['https://your-webhook-endpoint.com/webhook'] }),
      ),
    ),
  }),
  v.description('Subscribed application details'),
)

export type SubscribedApp1 = v.InferOutput<typeof SubscribedApp1Schema>

export const SubscribedAppsResponseSchema = v.pipe(
  v.object({
    data: v.pipe(v.array(SubscribedAppSchema), v.description('Array of subscribed applications')),
  }),
  v.description('Response containing list of subscribed applications'),
)

export type SubscribedAppsResponse = v.InferOutput<typeof SubscribedAppsResponseSchema>

export const SubscriptionRequestSchema = v.pipe(
  v.partial(
    v.object({
      override_callback_uri: v.pipe(
        v.string(),
        v.description('Custom webhook callback URL to override app default'),
        v.metadata({ examples: ['https://your-webhook-endpoint.com/webhook'] }),
      ),
      verify_token: v.pipe(
        v.string(),
        v.description('Verification token for webhook security'),
        v.metadata({ examples: ['YOUR_VERIFY_TOKEN_PLACEHOLDER'] }),
      ),
    }),
  ),
  v.description('Request body for subscribing to WABA webhooks'),
)

export type SubscriptionRequest = v.InferOutput<typeof SubscriptionRequestSchema>

export const SubscriptionResponseSchema = v.pipe(
  v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the subscription operation was successful'),
      v.metadata({ examples: [true] }),
    ),
    data: v.optional(
      v.pipe(v.array(SubscribedAppSchema), v.description('Array containing subscription details')),
    ),
  }),
  v.description('Response after successful subscription operation'),
)

export type SubscriptionResponse = v.InferOutput<typeof SubscriptionResponseSchema>

export const ActivityTypeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Type of activity performed on the WhatsApp Business Account'),
  v.metadata({ examples: ['PHONE_NUMBER_VERIFIED'] }),
)

export type ActivityType = v.InferOutput<typeof ActivityTypeSchema>

export const ActorTypeSchema = v.pipe(
  v.picklist(['USER', 'SYSTEM', 'API', 'ADMIN', 'AUTOMATED_PROCESS']),
  v.description('Type of entity that performed the activity'),
  v.metadata({ examples: ['USER'] }),
)

export type ActorType = v.InferOutput<typeof ActorTypeSchema>

export const WhatsAppBusinessAccountActivitySchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the activity record'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    activity_type: ActivityTypeSchema,
    timestamp: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('ISO 8601 timestamp when the activity occurred'),
      v.metadata({ examples: ['2023-10-15T14:30:00Z'] }),
    ),
    actor_type: ActorTypeSchema,
    actor_id: v.optional(
      v.pipe(
        v.string(),
        v.description('ID of the user or system that performed the activity'),
        v.metadata({ examples: ['9876543210987654'] }),
      ),
    ),
    actor_name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the user or system that performed the activity'),
        v.metadata({ examples: ['John Smith'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Human-readable description of the activity'),
        v.metadata({ examples: ['Phone number configuration updated'] }),
      ),
    ),
    details: v.optional(
      v.pipe(
        v.any(),
        v.description('Additional structured details about the activity'),
        v.metadata({
          examples: [
            { phone_number: '+1234567890', previous_status: 'UNVERIFIED', new_status: 'VERIFIED' },
          ],
        }),
      ),
    ),
    ip_address: v.optional(
      v.pipe(
        v.string(),
        v.description('IP address from which the activity was performed (when available)'),
        v.metadata({ examples: ['192.168.1.100'] }),
      ),
    ),
    user_agent: v.optional(
      v.pipe(
        v.string(),
        v.description('User agent string from the client that performed the activity'),
        v.metadata({ examples: ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'] }),
      ),
    ),
  }),
  v.description('WhatsApp Business Account activity record'),
)

export type WhatsAppBusinessAccountActivity = v.InferOutput<
  typeof WhatsAppBusinessAccountActivitySchema
>

export const ActivityListSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.array(WhatsAppBusinessAccountActivitySchema),
      v.description('Array of activity records'),
    ),
    paging: v.optional(PagingSchema),
  }),
  v.description('Paginated list of WhatsApp Business Account activities'),
)

export type ActivityList = v.InferOutput<typeof ActivityListSchema>

export const Paging2Schema = v.pipe(
  v.partial(
    v.object({
      cursors: v.partial(
        v.object({
          before: v.pipe(
            v.string(),
            v.description('Cursor pointing to the start of the page of data'),
            v.metadata({ examples: ['MTAxNTExOTQ1MjAwNzI5NDE='] }),
          ),
          after: v.pipe(
            v.string(),
            v.description('Cursor pointing to the end of the page of data'),
            v.metadata({ examples: ['NDMyNzQyODI3OTQw'] }),
          ),
        }),
      ),
      previous: v.pipe(
        v.string(),
        v.description('Graph API endpoint URL for the previous page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890/activities?limit=25&before=MTAxNTExOTQ1MjAwNzI5NDE=',
          ],
        }),
      ),
      next: v.pipe(
        v.string(),
        v.description('Graph API endpoint URL for the next page of results'),
        v.metadata({
          examples: [
            'https://graph.facebook.com/v23.0/1234567890/activities?limit=25&after=NDMyNzQyODI3OTQw',
          ],
        }),
      ),
    }),
  ),
  v.description('Pagination information for activity results'),
)

export type Paging2 = v.InferOutput<typeof Paging2Schema>

export const WhatsAppBusinessAccountReviewStatusSchema = v.pipe(
  v.picklist(['PENDING', 'APPROVED', 'REJECTED', 'LIMIT_REACHED']),
  v.description('Review status of the WhatsApp Business Account'),
  v.metadata({ examples: ['APPROVED'] }),
)

export type WhatsAppBusinessAccountReviewStatus = v.InferOutput<
  typeof WhatsAppBusinessAccountReviewStatusSchema
>

export const WhatsAppBusinessAccountVerificationStatusSchema = v.pipe(
  v.picklist(['VERIFIED', 'UNVERIFIED', 'PENDING']),
  v.description('Business verification status of the WhatsApp Business Account'),
  v.metadata({ examples: ['VERIFIED'] }),
)

export type WhatsAppBusinessAccountVerificationStatus = v.InferOutput<
  typeof WhatsAppBusinessAccountVerificationStatusSchema
>

export const WhatsAppBusinessAccountOwnershipTypeSchema = v.pipe(
  v.picklist(['SELF_OWNED', 'CLIENT_OWNED', 'AGENCY_OWNED']),
  v.description('Ownership type of the WhatsApp Business Account'),
  v.metadata({ examples: ['SELF_OWNED'] }),
)

export type WhatsAppBusinessAccountOwnershipType = v.InferOutput<
  typeof WhatsAppBusinessAccountOwnershipTypeSchema
>

export const WhatsAppBusinessAccount3Schema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the WhatsApp Business Account'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('Human-readable name of the WhatsApp Business Account'),
      v.metadata({ examples: ['My Business WhatsApp Account'] }),
    ),
    timezone_id: v.optional(
      v.pipe(
        v.string(),
        v.description('Timezone identifier for the WhatsApp Business Account'),
        v.metadata({ examples: ['1'] }),
      ),
    ),
    message_template_namespace: v.optional(
      v.pipe(
        v.string(),
        v.description('Message template namespace for the WhatsApp Business Account'),
        v.metadata({ examples: ['ba30dd89_2ebd_41e4_b805_f2c05ae04cc9'] }),
      ),
    ),
    account_review_status: v.optional(WhatsAppBusinessAccountReviewStatusSchema),
    business_verification_status: v.optional(WhatsAppBusinessAccountVerificationStatusSchema),
    country: v.optional(
      v.pipe(
        v.string(),
        v.description('Country code for the WhatsApp Business Account'),
        v.metadata({ examples: ['US'] }),
      ),
    ),
    ownership_type: v.optional(WhatsAppBusinessAccountOwnershipTypeSchema),
    primary_business_location: v.optional(
      v.pipe(
        v.string(),
        v.description('Primary business location for the WhatsApp Business Account'),
        v.metadata({ examples: ['US'] }),
      ),
    ),
  }),
  v.description('WhatsApp Business Account details and configuration'),
)

export type WhatsAppBusinessAccount3 = v.InferOutput<typeof WhatsAppBusinessAccount3Schema>

export const WhatsAppBusinessBotCommandSchema = v.pipe(
  v.object({
    command_name: v.pipe(
      v.string(),
      v.description('Name of the bot command'),
      v.metadata({ examples: ['help'] }),
    ),
    command_description: v.pipe(
      v.string(),
      v.description('Description of what the command does'),
      v.metadata({ examples: ['Display available commands and help information'] }),
    ),
  }),
  v.description('Bot command configuration with name and description'),
)

export type WhatsAppBusinessBotCommand = v.InferOutput<typeof WhatsAppBusinessBotCommandSchema>

export const WhatsAppBusinessBotSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the WhatsApp Business Bot'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    prompts: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('List of bot prompts and automated responses'),
        v.metadata({ examples: [['Welcome to our service!', 'How can I help you today?']] }),
      ),
    ),
    commands: v.optional(
      v.pipe(
        v.array(WhatsAppBusinessBotCommandSchema),
        v.description('List of available bot commands and their descriptions'),
      ),
    ),
    enable_welcome_message: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the welcome message is enabled for this bot'),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  v.description('WhatsApp Business Bot configuration and details'),
)

export type WhatsAppBusinessBot = v.InferOutput<typeof WhatsAppBusinessBotSchema>

export const WhatsAppBusinessProfileNodeSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the WhatsApp Business Profile'),
      v.metadata({ examples: ['1234567890123456'] }),
    ),
    account_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(75)),
        v.description('Name of the business account'),
        v.metadata({ examples: ['E-commerce Business Account'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('Business description text'),
        v.metadata({ examples: ['Leading e-commerce platform for quality products'] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email(), v.maxCodePoints(128)),
        v.description('Contact email address of the business'),
        v.metadata({ examples: ['contact@business-example.com'] }),
      ),
    ),
    about: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(139)),
        v.description('About section text for the business profile'),
        v.metadata({ examples: ['Quality products delivered worldwide'] }),
      ),
    ),
    address: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('Physical address of the business'),
        v.metadata({ examples: ['123 Business Street, Commerce City, CC 12345'] }),
      ),
    ),
    vertical: v.optional(WhatsAppBusinessVerticalSchema),
    websites: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.url(), v.maxCodePoints(256)),
              v.metadata({ examples: ['https://www.business-example.com'] }),
            ),
          ),
          v.maxLength(2),
        ),
        v.description('List of website URLs associated with the business'),
        v.metadata({
          examples: [['https://www.business-example.com', 'https://shop.business-example.com']],
        }),
      ),
    ),
    profile_picture_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URL of the business profile picture'),
        v.metadata({ examples: ['https://pps.whatsapp.net/v/profile-picture-url'] }),
      ),
    ),
    profile_picture_handle: v.optional(
      v.pipe(
        v.string(),
        v.description('Handle of the profile picture for upload operations'),
        v.metadata({
          examples: [
            '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
          ],
        }),
      ),
    ),
    messaging_product: v.optional(
      v.pipe(
        v.literal('whatsapp'),
        v.description('The messaging service used'),
        v.metadata({ examples: ['whatsapp'] }),
      ),
    ),
  }),
  v.description('WhatsApp Business Profile node details and configuration'),
)

export type WhatsAppBusinessProfileNode = v.InferOutput<typeof WhatsAppBusinessProfileNodeSchema>

export const WhatsAppBusinessProfileUpdateRequest1Schema = v.pipe(
  v.object({
    messaging_product: v.pipe(
      v.literal('whatsapp'),
      v.description('The messaging service used for the request'),
      v.metadata({ examples: ['whatsapp'] }),
    ),
    account_name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(75)),
        v.description('Name of the business account'),
        v.metadata({ examples: ['Updated Business Account'] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('Business description text'),
        v.metadata({ examples: ['Updated business description'] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.pipe(v.string(), v.email(), v.maxCodePoints(128)),
        v.description('Contact email address of the business'),
        v.metadata({ examples: ['updated@business-example.com'] }),
      ),
    ),
    about: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(139)),
        v.description('About section text for the business profile'),
        v.metadata({ examples: ['Updated about text'] }),
      ),
    ),
    address: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('Physical address of the business'),
        v.metadata({ examples: ['456 Updated Street, New City, NC 54321'] }),
      ),
    ),
    vertical: v.optional(WhatsAppBusinessVerticalSchema),
    websites: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.url(), v.maxCodePoints(256)),
              v.metadata({ examples: ['https://www.updated-business.com'] }),
            ),
          ),
          v.maxLength(2),
        ),
        v.description('List of website URLs associated with the business'),
        v.metadata({
          examples: [['https://www.updated-business.com', 'https://shop.updated-business.com']],
        }),
      ),
    ),
    profile_picture_handle: v.optional(
      v.pipe(
        v.string(),
        v.description('Handle of the profile picture generated from Resumable Upload API'),
        v.metadata({
          examples: [
            '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
          ],
        }),
      ),
    ),
  }),
  v.description('Request payload for updating WhatsApp Business Profile information'),
)

export type WhatsAppBusinessProfileUpdateRequest1 = v.InferOutput<
  typeof WhatsAppBusinessProfileUpdateRequest1Schema
>

export const WhatsAppBusinessProfileUpdateResponse1Schema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('WhatsApp Business Profile ID that was updated'),
        v.metadata({ examples: ['1234567890123456'] }),
      ),
      success: v.pipe(
        v.boolean(),
        v.description('Indicates if the update was successful'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.description('Response from updating WhatsApp Business Profile'),
)

export type WhatsAppBusinessProfileUpdateResponse1 = v.InferOutput<
  typeof WhatsAppBusinessProfileUpdateResponse1Schema
>

export const WhatsAppBusinessVertical1Schema = v.pipe(
  v.picklist([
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
  ]),
  v.description('Industry vertical classification for the business'),
  v.metadata({ examples: ['RETAIL'] }),
)

export type WhatsAppBusinessVertical1 = v.InferOutput<typeof WhatsAppBusinessVertical1Schema>

export const MetadataSchema = v.object({
  display_phone_number: v.pipe(
    v.string(),
    v.description('Business display phone number.'),
    v.metadata({ examples: ['15550783881'] }),
  ),
  phone_number_id: v.pipe(
    v.string(),
    v.description('Business phone number ID.'),
    v.metadata({ examples: ['106540352242922'] }),
  ),
})

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const ContactProfileSchema = v.object({
  profile: v.object({
    name: v.pipe(
      v.string(),
      v.description("WhatsApp user's name as it appears in their profile in the WhatsApp client."),
      v.metadata({ examples: ['Sheena Nelson'] }),
    ),
  }),
  wa_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "WhatsApp user ID. Note that a WhatsApp user's ID and phone number may not always match.",
      ),
      v.metadata({ examples: ['16505551234'] }),
    ),
  ),
})

export type ContactProfile = v.InferOutput<typeof ContactProfileSchema>

export const ContactSharingMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.pipe(
    v.object({
      type: v.pipe(v.literal('contacts'), v.metadata({ examples: ['contacts'] })),
      contacts: v.pipe(
        v.array(ContactObjectSchema),
        v.description(
          'Array of contact objects. Many contact object properties may be omitted if the WhatsApp user chooses not to share them, or their device prevents them from being shared.',
        ),
      ),
    }),
    v.metadata({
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
    }),
  ),
])

export type ContactSharingMessage = v.InferOutput<typeof ContactSharingMessageSchema>

export const UnsupportedMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.pipe(
    v.object({
      type: v.pipe(
        v.picklist(['unsupported', 'unknown']),
        v.metadata({ examples: ['unsupported'] }),
      ),
      errors: v.array(ErrorObjectSchema),
    }),
    v.metadata({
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
    }),
  ),
])

export type UnsupportedMessage = v.InferOutput<typeof UnsupportedMessageSchema>

export const ButtonMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.pipe(
    v.object({
      type: v.pipe(v.literal('button'), v.metadata({ examples: ['button'] })),
      context: v.object({
        from: v.pipe(
          v.string(),
          v.description('Business display phone number.'),
          v.metadata({ examples: ['15550783881'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'WhatsApp message ID of the message containing the button the WhatsApp user tapped.',
          ),
          v.metadata({ examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBJFNjk2OTMwNEZCQjhGMzUyQUYA'] }),
        ),
      }),
      button: v.object({
        payload: v.pipe(
          v.string(),
          v.description('Quick-reply button payload.'),
          v.metadata({ examples: ['Unsubscribe'] }),
        ),
        text: v.pipe(
          v.string(),
          v.description('Quick-reply button label text.'),
          v.metadata({ examples: ['Unsubscribe'] }),
        ),
      }),
    }),
    v.metadata({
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
    }),
  ),
])

export type ButtonMessage = v.InferOutput<typeof ButtonMessageSchema>

export const InteractiveMessageReplySchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.pipe(
    v.object({
      type: v.pipe(v.literal('interactive'), v.metadata({ examples: ['interactive'] })),
      context: v.object({
        from: v.pipe(
          v.string(),
          v.description('Business display phone number.'),
          v.metadata({ examples: ['15550783881'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description(
            'WhatsApp message ID of the message containing the interactive component the user tapped.',
          ),
          v.metadata({ examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBJGMzEyNzhENTZDMzNGODlDRDgA'] }),
        ),
      }),
      interactive: v.object({
        type: v.pipe(
          v.picklist(['list_reply', 'button_reply']),
          v.description('Type of interactive reply (list_reply or button_reply).'),
          v.metadata({ examples: ['list_reply'] }),
        ),
      }),
    }),
    v.metadata({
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
    }),
  ),
])

export type InteractiveMessageReply = v.InferOutput<typeof InteractiveMessageReplySchema>

export const OrderMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.pipe(
    v.object({
      type: v.pipe(v.literal('order'), v.metadata({ examples: ['order'] })),
      order: v.object({
        catalog_id: v.pipe(
          v.string(),
          v.description('Product catalog ID.'),
          v.metadata({ examples: ['194836987003835'] }),
        ),
        text: v.pipe(v.string(), v.description('Empty string.'), v.metadata({ examples: [''] })),
        product_items: v.array(
          v.object({
            product_retailer_id: v.pipe(
              v.string(),
              v.description('Product ID.'),
              v.metadata({ examples: ['di9ozbzfi4'] }),
            ),
            quantity: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Product quantity.'),
              v.metadata({ examples: [2] }),
            ),
            item_price: v.pipe(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
              v.description('Individual product price.'),
              v.metadata({ examples: [30] }),
            ),
            currency: v.pipe(
              v.string(),
              v.description('Catalog currency code.'),
              v.metadata({ examples: ['USD'] }),
            ),
          }),
        ),
      }),
    }),
    v.metadata({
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
    }),
  ),
])

export type OrderMessage = v.InferOutput<typeof OrderMessageSchema>

export const IncomingMessageSchema = v.union([
  v.intersect([TextMessageSchema, v.object({ type: v.literal('text') })]),
  v.intersect([ReactionMessageSchema, v.object({ type: v.literal('reaction') })]),
  v.intersect([AudioMessageSchema, v.object({ type: v.literal('audio') })]),
  v.intersect([DocumentMessageSchema, v.object({ type: v.literal('document') })]),
  v.intersect([ImageMessageSchema, v.object({ type: v.literal('image') })]),
  v.intersect([StickerMessageSchema, v.object({ type: v.literal('sticker') })]),
  v.intersect([VideoMessageSchema, v.object({ type: v.literal('video') })]),
  v.intersect([LocationMessageSchema, v.object({ type: v.literal('location') })]),
  v.intersect([ContactSharingMessageSchema, v.object({ type: v.literal('contacts') })]),
  v.intersect([
    UnsupportedMessageSchema,
    v.object({ type: v.picklist(['unsupported', 'unknown']) }),
  ]),
  v.intersect([ButtonMessageSchema, v.object({ type: v.literal('button') })]),
  v.intersect([InteractiveMessageReplySchema, v.object({ type: v.literal('interactive') })]),
  v.intersect([OrderMessageSchema, v.object({ type: v.literal('order') })]),
])

export type IncomingMessage = v.InferOutput<typeof IncomingMessageSchema>

export const IncomingMessageValueGeneralSchema = v.object({
  messaging_product: v.pipe(
    v.string(),
    v.description("Always 'whatsapp'."),
    v.metadata({ examples: ['whatsapp'] }),
  ),
  metadata: MetadataSchema,
  contacts: v.pipe(
    v.array(ContactProfileSchema),
    v.description(
      'Array of contact profiles for the sender. Included for all non-system incoming messages.',
    ),
  ),
  messages: v.pipe(
    v.array(IncomingMessageSchema),
    v.description("Array of message objects. The structure varies based on the 'type' property."),
  ),
})

export type IncomingMessageValueGeneral = v.InferOutput<typeof IncomingMessageValueGeneralSchema>

export const SystemMessageSchema = v.intersect([
  BaseMessagePropertiesSchema,
  v.pipe(
    v.object({
      type: v.pipe(v.literal('system'), v.metadata({ examples: ['system'] })),
      system: v.object({
        body: v.pipe(
          v.string(),
          v.description('Description of the system change (e.g., user changed number).'),
          v.metadata({ examples: ['User Sheena Nelson changed from 16505551234 to 12195555358'] }),
        ),
        wa_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user's WhatsApp ID. On user_changed_number messages this is the new phone number. Omitted when the user has no phone number visible to the business.",
            ),
            v.metadata({ examples: ['12195555358'] }),
          ),
        ),
        type: v.pipe(
          v.picklist(['user_changed_number', 'user_changed_user_id']),
          v.description(
            "Type of system message. user_changed_number reports a change to the user's phone number and carries the new number. user_changed_user_id reports a change to the user's business-scoped user ID, with no phone number included.",
          ),
          v.metadata({ examples: ['user_changed_number'] }),
        ),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user's current business-scoped user ID (BSUID). Omitted when business-scoped user IDs are not enabled for the business.",
            ),
            v.metadata({ examples: ['US.13491208655302741918'] }),
          ),
        ),
        parent_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The user's current business-scoped user ID (BSUID) scoped to the parent business portfolio. Omitted when the business is not onboarded to parent-scoped IDs.",
            ),
            v.metadata({ examples: ['US.ENT.506847293015824'] }),
          ),
        ),
        previous_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The business-scoped user ID (BSUID) the user had before the change. Omitted when the previous BSUID is unavailable.',
            ),
            v.metadata({ examples: ['US.10230984751029384756'] }),
          ),
        ),
        previous_parent_user_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The parent-scoped business-scoped user ID (BSUID) the user had before the change. Omitted when the previous parent BSUID is unavailable.',
            ),
            v.metadata({ examples: ['US.ENT.918273645500112'] }),
          ),
        ),
      }),
    }),
    v.metadata({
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
    }),
  ),
])

export type SystemMessage = v.InferOutput<typeof SystemMessageSchema>

export const IncomingMessageValueSystemSchema = v.pipe(
  v.object({
    messaging_product: v.pipe(
      v.string(),
      v.description("Always 'whatsapp'."),
      v.metadata({ examples: ['whatsapp'] }),
    ),
    metadata: MetadataSchema,
    messages: v.pipe(
      v.array(SystemMessageSchema),
      v.description("Array containing only 'system' message objects."),
    ),
  }),
  v.check((input) => !v.safeParse(v.any(), input).success),
)

export type IncomingMessageValueSystem = v.InferOutput<typeof IncomingMessageValueSystemSchema>

export const ConversationOriginSchema = v.partial(v.object({ type: v.string() }))

export type ConversationOrigin = v.InferOutput<typeof ConversationOriginSchema>

export const ConversationSchema = v.partial(
  v.object({ id: v.string(), expiration_timestamp: v.string(), origin: ConversationOriginSchema }),
)

export type Conversation = v.InferOutput<typeof ConversationSchema>

export const PricingSchema = v.partial(
  v.object({
    billable: v.boolean(),
    pricing_model: v.picklist(['CBP', 'PMP']),
    category: v.string(),
  }),
)

export type Pricing = v.InferOutput<typeof PricingSchema>

export const ErrorDataSchema = v.partial(v.object({ details: v.string() }))

export type ErrorData = v.InferOutput<typeof ErrorDataSchema>

export const StatusErrorSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer()),
    title: v.string(),
    message: v.string(),
    error_data: ErrorDataSchema,
    href: v.string(),
  }),
)

export type StatusError = v.InferOutput<typeof StatusErrorSchema>

export const StatusesSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('Unique WhatsApp message ID the status is associated with.'),
  ),
  status: v.picklist(['sent', 'delivered', 'read', 'failed']),
  timestamp: v.string(),
  recipient_id: v.pipe(v.string(), v.description('Recipeint phone number.')),
  group_id: v.optional(
    v.pipe(v.string(), v.description('Group ID if the message was sent to a group.')),
  ),
  conversation: v.optional(ConversationSchema),
  pricing: v.optional(PricingSchema),
  errors: v.optional(v.array(StatusErrorSchema)),
})

export type Statuses = v.InferOutput<typeof StatusesSchema>

export const StatusMessageValueSchema = v.object({
  messaging_product: v.pipe(
    v.string(),
    v.description("Always 'whatsapp'."),
    v.metadata({ examples: ['whatsapp'] }),
  ),
  metadata: MetadataSchema,
  statuses: v.pipe(v.array(StatusesSchema), v.description('Array of status objects.')),
})

export type StatusMessageValue = v.InferOutput<typeof StatusMessageValueSchema>

export const GroupParticipantSchema = v.partial(
  v.object({
    input: v.pipe(v.string(), v.description('Input phone number or WhatsApp ID')),
    wa_id: v.pipe(v.string(), v.description('WhatsApp ID of the participant')),
  }),
)

export type GroupParticipant = v.InferOutput<typeof GroupParticipantSchema>

export const GroupProfilePictureSchema = v.partial(
  v.object({
    mime_type: v.pipe(v.string(), v.description('MIME type of the profile picture')),
    sha256: v.pipe(v.string(), v.description('SHA256 hash of the profile picture')),
  }),
)

export type GroupProfilePicture = v.InferOutput<typeof GroupProfilePictureSchema>

export const GroupsSchema = v.object({
  timestamp: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Unix timestamp of the group event'),
  ),
  group_id: v.pipe(v.string(), v.description('Unique identifier for the group')),
  type: v.pipe(
    v.picklist([
      'group_create',
      'group_delete',
      'group_settings_update',
      'group_add_participants',
      'group_remove_participants',
    ]),
    v.description('Type of group event'),
  ),
  request_id: v.pipe(v.string(), v.description('Unique identifier for the request')),
  subject: v.optional(v.pipe(v.string(), v.description('Group subject/name'))),
  description: v.optional(v.pipe(v.string(), v.description('Group description'))),
  added_participants: v.optional(
    v.pipe(
      v.array(GroupParticipantSchema),
      v.description('List of participants added to the group'),
    ),
  ),
  removed_participants: v.optional(
    v.pipe(
      v.array(GroupParticipantSchema),
      v.description('List of participants removed from the group'),
    ),
  ),
  profile_picture: v.optional(
    v.pipe(GroupProfilePictureSchema, v.description('Group profile picture information')),
  ),
})

export type Groups = v.InferOutput<typeof GroupsSchema>

export const GroupValueSchema = v.object({
  messaging_product: v.pipe(
    v.string(),
    v.description("Always 'whatsapp'."),
    v.metadata({ examples: ['whatsapp'] }),
  ),
  metadata: MetadataSchema,
  groups: v.pipe(v.array(GroupsSchema), v.description('Array of group objects.')),
})

export type GroupValue = v.InferOutput<typeof GroupValueSchema>

export const ChangeSchema = v.object({
  value: v.union([
    IncomingMessageValueGeneralSchema,
    IncomingMessageValueSystemSchema,
    StatusMessageValueSchema,
    GroupValueSchema,
  ]),
  field: v.pipe(
    v.picklist([
      'messages',
      'group_lifecycle_update',
      'group_settings_update',
      'group_participant_update',
    ]),
    v.description(
      'The field indicate to what object is the webhook related:\n- messages: the webhook is related to messages from consumer or status of message sent by business to consumer.\n- group_lifecycle_update: the webhook is related to group creation and deletion.\n- group_settings_update: the webhook is related to group settings update.\n- group_participant_update: the webhook is related to participants joining and leaving the groups.\n',
    ),
    v.metadata({ examples: ['messages'] }),
  ),
})

export type Change = v.InferOutput<typeof ChangeSchema>

export const EntrySchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('WhatsApp Business Account ID.'),
    v.metadata({ examples: ['419561257915477'] }),
  ),
  changes: v.array(ChangeSchema),
})

export type Entry = v.InferOutput<typeof EntrySchema>

export const WebhookPayloadSchema = v.object({
  object: v.pipe(
    v.string(),
    v.description("Always 'whatsapp_business_account' for these webhooks."),
    v.metadata({ examples: ['whatsapp_business_account'] }),
  ),
  entry: v.array(EntrySchema),
})

export type WebhookPayload = v.InferOutput<typeof WebhookPayloadSchema>

export const BaseMessageProperties1Schema = v.object({
  from: v.pipe(
    v.string(),
    v.description(
      "WhatsApp user phone number. Note that a WhatsApp user's phone number and ID may not always match.",
    ),
    v.metadata({ examples: ['16505551234'] }),
  ),
  id: v.pipe(
    v.string(),
    v.description('Unique WhatsApp message ID.'),
    v.metadata({ examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTRBNjU5OUFFRTAzODEwMTQ0RgA='] }),
  ),
  timestamp: v.pipe(
    v.string(),
    v.description('Unix timestamp indicating when the webhook was triggered.'),
    v.metadata({ examples: ['1749416383'] }),
  ),
})

export type BaseMessageProperties1 = v.InferOutput<typeof BaseMessageProperties1Schema>

export const ContextObjectSchema = v.pipe(
  v.object({
    from: v.pipe(
      v.string(),
      v.description('Business display phone number.'),
      v.metadata({ examples: ['15550783881'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'WhatsApp message ID of the message the user used to access the "Message business" button.',
      ),
      v.metadata({ examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGA9wcm9kdWN0X2lucXVpcnkA'] }),
    ),
    referred_product: v.object({
      catalog_id: v.pipe(
        v.string(),
        v.description('Product catalog ID.'),
        v.metadata({ examples: ['194836987003835'] }),
      ),
      product_retailer_id: v.pipe(
        v.string(),
        v.description('Product ID.'),
        v.metadata({ examples: ['di9ozbzfi4'] }),
      ),
    }),
  }),
  v.description('Only included if message via a "Message business" button.'),
)

export type ContextObject = v.InferOutput<typeof ContextObjectSchema>

export const ReferralObjectSchema = v.pipe(
  v.object({
    source_url: v.pipe(
      v.string(),
      v.description('Ad URL.'),
      v.metadata({ examples: ['https://fb.me/3cr4Wqqkv'] }),
    ),
    source_id: v.pipe(
      v.string(),
      v.description('Ad ID.'),
      v.metadata({ examples: ['120226305854810726'] }),
    ),
    source_type: v.pipe(v.picklist(['ad', 'post']), v.metadata({ examples: ['ad'] })),
    body: v.pipe(
      v.string(),
      v.description('Ad primary text.'),
      v.metadata({ examples: ['Summer Succulents are here!'] }),
    ),
    headline: v.pipe(
      v.string(),
      v.description('Ad headline.'),
      v.metadata({ examples: ['Chat with us'] }),
    ),
    media_type: v.pipe(v.picklist(['image', 'video']), v.metadata({ examples: ['image'] })),
    image_url: v.optional(
      v.pipe(
        v.string(),
        v.description('Only included for image media_type.'),
        v.metadata({ examples: ['https://scontent.xx.fbcdn.net/v/t45.1...'] }),
      ),
    ),
    video_url: v.optional(
      v.pipe(
        v.string(),
        v.description('Only included for video media_type.'),
        v.metadata({ examples: ['https://example.com/video.mp4'] }),
      ),
    ),
    thumbnail_url: v.optional(
      v.pipe(
        v.string(),
        v.description('Only included for video media_type.'),
        v.metadata({ examples: ['https://example.com/thumbnail.jpg'] }),
      ),
    ),
    ctwa_clid: v.pipe(
      v.string(),
      v.description('Ad click ID.'),
      v.metadata({
        examples: [
          'Aff-n8ZTODiE79d22KtAwQKj9e_mIEOOj27vDVwFjN80dp4_0NiNhEgpGo0AHemvuSoifXaytfTzcchptiErTKCqTrJ5nW1h7IHYeYymGb5K5J5iTROpBhWAGaIAeUzHL50',
        ],
      }),
    ),
    welcome_message: v.optional(
      v.object({
        text: v.pipe(
          v.string(),
          v.description('Ad greeting text.'),
          v.metadata({ examples: ['Hi there! Let us know how we can help!'] }),
        ),
      }),
    ),
  }),
  v.description('Only included if message via a Click to WhatsApp ad.'),
)

export type ReferralObject = v.InferOutput<typeof ReferralObjectSchema>

export const TextMessage2Schema = v.intersect([
  BaseMessagePropertiesSchema,
  v.pipe(
    v.object({
      type: v.pipe(v.literal('text'), v.metadata({ examples: ['text'] })),
      text: v.object({
        body: v.pipe(
          v.string(),
          v.description('Text body of the message.'),
          v.metadata({ examples: ['Does it come in another color?'] }),
        ),
      }),
      context: v.optional(ContextObjectSchema),
      referral: v.optional(ReferralObjectSchema),
    }),
    v.metadata({
      examples: [
        {
          from: '16505551234',
          id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTRBNjU5OUFFRTAzODEwMTQ0RgA=',
          timestamp: '1749416383',
          type: 'text',
          text: { body: 'Does it come in another color?' },
        },
      ],
    }),
  ),
])

export type TextMessage2 = v.InferOutput<typeof TextMessage2Schema>

export const ReactionMessage1Schema = v.intersect([
  BaseMessagePropertiesSchema,
  v.pipe(
    v.object({
      type: v.pipe(v.literal('reaction'), v.metadata({ examples: ['reaction'] })),
      reaction: v.object({
        message_id: v.pipe(
          v.string(),
          v.description('WhatsApp message ID of the message the WhatsApp user reacted to.'),
          v.metadata({ examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBI0RTJEOTc2ODVERUY5RDlGNkYA'] }),
        ),
        emoji: v.pipe(
          v.string(),
          v.description('Emoji sent by the WhatsApp user as a reaction.'),
          v.metadata({ examples: ['👍'] }),
        ),
      }),
    }),
    v.metadata({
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
    }),
  ),
])

export type ReactionMessage1 = v.InferOutput<typeof ReactionMessage1Schema>

export const MediaMessagePropertiesSchema = v.object({
  mime_type: v.pipe(
    v.string(),
    v.description('Media asset MIME type.'),
    v.metadata({ examples: ['image/jpeg'] }),
  ),
  sha256: v.pipe(
    v.string(),
    v.description('Media asset SHA-256 hash.'),
    v.metadata({ examples: ['SfInY0gGKTsJlUWbwxC1k+FAD0FZHvzwfpvO0zX0GUI='] }),
  ),
  id: v.pipe(
    v.string(),
    v.description('Media asset ID. A GET request on this ID can provide the asset URL.'),
    v.metadata({ examples: ['1003383421387256'] }),
  ),
})

export type MediaMessageProperties = v.InferOutput<typeof MediaMessagePropertiesSchema>

export const AudioMessage1Schema = v.intersect([
  BaseMessagePropertiesSchema,
  v.object({
    type: v.pipe(v.literal('audio'), v.metadata({ examples: ['audio'] })),
    audio: v.intersect([
      MediaMessagePropertiesSchema,
      v.object({
        voice: v.pipe(
          v.boolean(),
          v.description(
            'Boolean indicating if audio is a recording made with the WhatsApp client voice recording feature (true) or not (false).',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ]),
  }),
])

export type AudioMessage1 = v.InferOutput<typeof AudioMessage1Schema>

export const DocumentMessage1Schema = v.intersect([
  BaseMessagePropertiesSchema,
  v.object({
    type: v.pipe(v.literal('document'), v.metadata({ examples: ['document'] })),
    document: v.intersect([
      MediaMessagePropertiesSchema,
      v.object({
        filename: v.pipe(
          v.string(),
          v.description('Media asset filename.'),
          v.metadata({ examples: ['receipt.pdf'] }),
        ),
      }),
    ]),
  }),
])

export type DocumentMessage1 = v.InferOutput<typeof DocumentMessage1Schema>

export const ImageMessage1Schema = v.intersect([
  BaseMessagePropertiesSchema,
  v.pipe(
    v.object({
      type: v.pipe(v.literal('image'), v.metadata({ examples: ['image'] })),
      image: v.intersect([
        MediaMessagePropertiesSchema,
        v.partial(
          v.object({
            caption: v.pipe(
              v.string(),
              v.description('Media asset caption text.'),
              v.metadata({ examples: ['Taj Mahal'] }),
            ),
          }),
        ),
      ]),
    }),
    v.metadata({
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
    }),
  ),
])

export type ImageMessage1 = v.InferOutput<typeof ImageMessage1Schema>

export const StickerMessage1Schema = v.intersect([
  BaseMessagePropertiesSchema,
  v.object({
    type: v.pipe(v.literal('sticker'), v.metadata({ examples: ['sticker'] })),
    sticker: v.intersect([
      MediaMessagePropertiesSchema,
      v.object({
        animated: v.pipe(
          v.boolean(),
          v.description('Boolean indicating if the sticker is animated (true) or not (false).'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ]),
  }),
])

export type StickerMessage1 = v.InferOutput<typeof StickerMessage1Schema>

export const VideoMessage1Schema = v.intersect([
  BaseMessagePropertiesSchema,
  v.object({
    type: v.pipe(v.literal('video'), v.metadata({ examples: ['video'] })),
    video: v.intersect([
      MediaMessagePropertiesSchema,
      v.partial(
        v.object({
          caption: v.pipe(
            v.string(),
            v.description('Media asset caption text.'),
            v.metadata({ examples: ['My vacation video'] }),
          ),
        }),
      ),
    ]),
  }),
])

export type VideoMessage1 = v.InferOutput<typeof VideoMessage1Schema>

export const LocationMessage1Schema = v.intersect([
  BaseMessagePropertiesSchema,
  v.pipe(
    v.object({
      type: v.pipe(v.literal('location'), v.metadata({ examples: ['location'] })),
      location: v.object({
        address: v.pipe(
          v.string(),
          v.description('Location address.'),
          v.metadata({ examples: ['101 Forest Ave, Palo Alto, CA 94301'] }),
        ),
        latitude: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Location latitude.'),
          v.metadata({ examples: [37.44221496582] }),
        ),
        longitude: v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Location longitude.'),
          v.metadata({ examples: [-122.16165924072] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Location name.'),
          v.metadata({ examples: ['Philz Coffee'] }),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('Location URL. Usually only included for business locations.'),
            v.metadata({ examples: ['https://philzcoffee.com/'] }),
          ),
        ),
      }),
    }),
    v.metadata({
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
    }),
  ),
])

export type LocationMessage1 = v.InferOutput<typeof LocationMessage1Schema>

export const ContactObject1Schema = v.partial(
  v.object({
    addresses: v.array(
      v.partial(
        v.object({
          city: v.pipe(
            v.string(),
            v.description('City mentioned in the contact address'),
            v.metadata({ examples: ['Menlo Park'] }),
          ),
          country: v.pipe(
            v.string(),
            v.description('Country mentioned in the contact address'),
            v.metadata({ examples: ['United States'] }),
          ),
          country_code: v.pipe(
            v.string(),
            v.description('ISO country code for the contact address'),
            v.metadata({ examples: ['US'] }),
          ),
          state: v.pipe(
            v.string(),
            v.description('State mentioned in the contact address'),
            v.metadata({ examples: ['CA'] }),
          ),
          street: v.pipe(
            v.string(),
            v.description('Street mentioned in the contact address'),
            v.metadata({ examples: ['1 Hacker Way'] }),
          ),
          type: v.pipe(
            v.string(),
            v.description('Type of address, such as home or work'),
            v.metadata({ examples: ['Home'] }),
          ),
          zip: v.pipe(
            v.string(),
            v.description('Zip code in the contact address'),
            v.metadata({ examples: ['94025'] }),
          ),
        }),
      ),
    ),
    birthday: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.description('Contact birthday (YYYY-MM-DD).'),
      v.metadata({ examples: ['1999-01-23'] }),
    ),
    emails: v.array(
      v.partial(
        v.object({
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email address of the contact'),
            v.metadata({ examples: ['foo@gmail.com'] }),
          ),
          type: v.pipe(
            v.string(),
            v.description('Type of email, such as personal or work'),
            v.metadata({ examples: ['Personal'] }),
          ),
        }),
      ),
    ),
    name: v.object({
      formatted_name: v.pipe(
        v.string(),
        v.description("Contact's formatted name"),
        v.metadata({ examples: ['Barbara J. Johnson'] }),
      ),
      first_name: v.optional(
        v.pipe(
          v.string(),
          v.description('Contact’s first name'),
          v.metadata({ examples: ['Barbara'] }),
        ),
      ),
      last_name: v.optional(
        v.pipe(
          v.string(),
          v.description('Contact’s last name'),
          v.metadata({ examples: ['Johnson'] }),
        ),
      ),
      middle_name: v.optional(
        v.pipe(
          v.string(),
          v.description('Contact’s middle name'),
          v.metadata({ examples: ['Joana'] }),
        ),
      ),
      suffix: v.optional(
        v.pipe(
          v.string(),
          v.description('Contact’s name suffix'),
          v.metadata({ examples: ['Esq.'] }),
        ),
      ),
      prefix: v.optional(
        v.pipe(
          v.string(),
          v.description('Contact’s name prefix'),
          v.metadata({ examples: ['Dr.'] }),
        ),
      ),
    }),
    org: v.partial(
      v.object({
        company: v.pipe(
          v.string(),
          v.description('Name of the company where the contact works'),
          v.metadata({ examples: ['Meta Inc'] }),
        ),
        department: v.pipe(
          v.string(),
          v.description('Name of the department where the contact works'),
          v.metadata({ examples: ['Engineering'] }),
        ),
        title: v.pipe(
          v.string(),
          v.description("Contact's job title"),
          v.metadata({ examples: ['Software Engineer'] }),
        ),
      }),
    ),
    phones: v.array(
      v.partial(
        v.object({
          phone: v.pipe(
            v.string(),
            v.description('Contact’s Phone number'),
            v.metadata({ examples: ['+14125550829'] }),
          ),
          wa_id: v.pipe(
            v.string(),
            v.description(
              "Contact's WhatsApp Number. Note that a WhatsApp user's ID and phone number may not always match.",
            ),
            v.metadata({ examples: ['14125550829'] }),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'Type of phone number. For example, cell, mobile, main, iPhone, home, work, etc.',
            ),
            v.metadata({ examples: ['CELL'] }),
          ),
        }),
      ),
    ),
    urls: v.array(
      v.partial(
        v.object({
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Website URL associated with the contact or their company'),
            v.metadata({ examples: ['meta.com'] }),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'Type of website. For example, company, work, personal, Facebook Page, Instagram, etc.',
            ),
            v.metadata({ examples: ['Company'] }),
          ),
        }),
      ),
    ),
  }),
)

export type ContactObject1 = v.InferOutput<typeof ContactObject1Schema>

export const ErrorObject2Schema = v.object({
  code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Error code.'),
    v.metadata({ examples: [131051] }),
  ),
  title: v.pipe(
    v.string(),
    v.description('Error code title.'),
    v.metadata({ examples: ['Message type unknown'] }),
  ),
  message: v.pipe(
    v.string(),
    v.description('Error code message.'),
    v.metadata({ examples: ['Message type unknown'] }),
  ),
  error_data: v.object({
    details: v.pipe(
      v.string(),
      v.description('Error code details.'),
      v.metadata({ examples: ['Message type is currently not supported.'] }),
    ),
  }),
  href: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Link to error code documentation.'),
      v.metadata({
        examples: [
          'https://developers.facebook.com/docs/business-messaging/whatsapp/support/error-codes/',
        ],
      }),
    ),
  ),
})

export type ErrorObject2 = v.InferOutput<typeof ErrorObject2Schema>

export const InteractiveListReplyContentSchema = v.object({
  list_reply: v.object({
    id: v.pipe(
      v.string(),
      v.description('Row ID.'),
      v.metadata({ examples: ['priority_express'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Row title.'),
      v.metadata({ examples: ['Priority Mail Express'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Row description.'),
      v.metadata({ examples: ['Next Day to 2 Days'] }),
    ),
  }),
})

export type InteractiveListReplyContent = v.InferOutput<typeof InteractiveListReplyContentSchema>

export const InteractiveButtonReplyContentSchema = v.object({
  button_reply: v.object({
    id: v.pipe(
      v.string(),
      v.description('Button ID.'),
      v.metadata({ examples: ['cancel-button'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('Button label text.'),
      v.metadata({ examples: ['Cancel'] }),
    ),
  }),
})

export type InteractiveButtonReplyContent = v.InferOutput<
  typeof InteractiveButtonReplyContentSchema
>

export const UserAgentParamsSchema = v.pipe(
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
)
export const ContentTypeParamsSchema = v.pipe(
  v.optional(
    v.picklist(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data']),
    'application/json',
  ),
  v.metadata({ examples: ['application/json'] }),
)
export const AcceptParamsSchema = v.pipe(
  v.optional(v.string(), 'application/json'),
  v.metadata({ examples: ['application/json'] }),
)
export const AuthorizationParamsSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)),
  v.metadata({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] }),
)

export const AccessControlAllowOriginHeaderSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['*'] }),
)
export const AltSvcHeaderSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['h3=":443"; ma=86400'] }),
)
export const CacheControlHeaderSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['private, no-cache, no-store, must-revalidate'] }),
)
export const ConnectionHeaderSchema = v.pipe(v.string(), v.metadata({ examples: ['keep-alive'] }))
export const ContentLengthHeaderSchema = v.pipe(v.string(), v.metadata({ examples: ['25'] }))
export const ContentEncodingHeaderSchema = v.pipe(v.string(), v.metadata({ examples: ['br'] }))
export const DateHeaderSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['Fri, 24 Jan 2025 00:48:41 GMT'] }),
)
export const ETagHeaderSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['"eb11a43a8f1e633acc57540de90158ed9ede1eb6"'] }),
)
export const ExpiresHeaderSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['Sat, 01 Jan 2000 00:00:00 GMT'] }),
)
export const PragmaHeaderSchema = v.pipe(v.string(), v.metadata({ examples: ['no-cache'] }))
export const StrictTransportSecurityHeaderSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['max-age=15552000; preload'] }),
)
export const VaryHeaderSchema = v.pipe(v.string(), v.metadata({ examples: ['Accept-Encoding'] }))
export const CrossOriginResourcePolicyHeaderSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['cross-origin'] }),
)
export const XFBConnectionQualityHeaderSchema = v.pipe(
  v.string(),
  v.metadata({
    examples: [
      'EXCELLENT; q=0.9, rtt=7, rtx=0, c=10, mss=1380, tbw=372, tp=-1, tpl=-1, uplat=527, ullat=0',
    ],
  }),
)
export const XFBDebugHeaderSchema = v.pipe(
  v.string(),
  v.metadata({
    examples: [
      '52zkUgodnaVRhbBE+3RiGz6TnmjmDEGunwYd+vKSc4synE+Xii//dy6twB/7yKgOJiMUuV0OF248UAZ1qL3v0A==',
    ],
  }),
)
export const FacebookApiVersionHeaderSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['v22.0'] }),
)
export const XBusinessUseCaseUsageHeaderSchema = v.pipe(
  v.string(),
  v.metadata({
    examples: [
      '{"102290129340398":[{"type":"whatsapp_business_management","call_count":1,"total_cputime":1,"total_time":1,"estimated_time_to_regain_access":0},{"type":"whatsapp","call_count":1,"total_cputime":1,"total_time":1,"estimated_time_to_regain_access":0}]}',
    ],
  }),
)
export const XAppUsageHeaderSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['{"call_count":0,"total_cputime":0,"total_time":0}'] }),
)
export const XFbRequestIdHeaderSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['AGaOBl2yM-g8gdON-dhzl5y'] }),
)
export const XFbRevHeaderSchema = v.pipe(v.string(), v.metadata({ examples: ['1019544279'] }))
export const XFbRlafrHeaderSchema = v.pipe(v.string(), v.metadata({ examples: ['0'] }))
export const XFbTraceIdHeaderSchema = v.pipe(v.string(), v.metadata({ examples: ['E7riEe9OW2e'] }))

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
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Application-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: ConnectedClientBusinessesResponseSchema,
})

export const postVersionApplicationIDWhatsappBusinessSolutionHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Application-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: WhatsAppBusinessSolutionCreateRequestSchema,
  response: WhatsAppBusinessSolutionCreateResponseSchema,
})

export const getVersionApplicationIDWhatsappBusinessSolutionsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Application-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: WhatsAppBusinessSolutionsResponseSchema,
})

export const postVersionBusinessIDAddPhoneNumbersHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: AddPhoneNumbersRequestSchema,
  response: AddPhoneNumbersResponseSchema,
})

export const getVersionBusinessIDHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Business-ID': v.string() }),
  query: v.partial(
    v.object({ fields: v.pipe(v.string(), v.metadata({ examples: ['id,name,timezone_id'] })) }),
  ),
  header: v.object({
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
  response: v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['506914307656634'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['Lucky Shrub'] })),
      timezone_id: v.pipe(v.number(), v.metadata({ examples: [0] })),
    }),
  ),
})

export const getVersionBusinessIDPreverifiedNumbersHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: PreVerifiedPhoneNumbersResponseSchema,
})

export const getVersionBusinessIDClientWhatsappBusinessAccountsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: ClientWhatsAppBusinessAccountsResponseSchema,
})

export const postVersionBusinessIDOnboardPartnersToMmLiteHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(v.object({ solution_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) })),
  header: v.object({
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
  response: MMLiteOnboardingRequestSchema,
})

export const getVersionBusinessIDOwnedWhatsappBusinessAccountsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(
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
  header: v.object({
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
  response: WhatsAppBusinessAccountsConnectionSchema,
})

export const postVersionBusinessIDSharePreverifiedNumbersHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: PreVerifiedPhoneNumberShareRequestSchema,
  response: PreVerifiedPhoneNumberShareResponseSchema,
})

export const getVersionPhoneNumberIDBlockUsersHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Phone-Number-ID': v.string() }),
  header: v.object({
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
  response: GetBlockedUsersDataSchema,
})

export const postVersionPhoneNumberIDBlockUsersHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Phone-Number-ID': v.string() }),
  header: v.object({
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
  json: v.partial(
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
  response: BlockUsersDataSchema,
})

export const deleteVersionPhoneNumberIDBlockUsersHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Phone-Number-ID': v.string() }),
  header: v.object({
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
  json: v.partial(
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
  response: UnblockUsersDataSchema,
})

export const getVersionPhoneNumberIDCallPermissionsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.metadata({ examples: ['v21.0'] })),
    'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['102290129340398'] })),
  }),
  query: v.object({ user_wa_id: v.pipe(v.string(), v.metadata({ examples: ['14085551234'] })) }),
  header: v.object({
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
  response: CallPermissionCheckResponsePayloadSchema,
})

export const postVersionPhoneNumberIDCallsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.metadata({ examples: ['v21.0'] })),
    'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['102290129340398'] })),
  }),
  header: v.object({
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
  json: v.union([CallRequestPayloadSchema, CallTerminateRequestPayloadSchema]),
  response: v.union([CallResponsePayloadSchema, CallTerminateResponsePayloadSchema]),
})

export const getVersionPhoneNumberIDGroupsHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Phone-Number-ID': v.string() }),
  query: v.object({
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
  header: v.object({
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
  response: v.partial(
    v.object({
      data: v.partial(
        v.object({
          groups: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('Group ID')),
                subject: v.pipe(v.string(), v.description('Group subject')),
                created_at: v.pipe(v.string(), v.description('Group creation timestamp')),
              }),
            ),
          ),
        }),
      ),
      paging: PagingInfoSchema,
    }),
  ),
})

export const postVersionPhoneNumberIDGroupsHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Phone-Number-ID': v.string() }),
  header: v.object({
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
  json: v.object({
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
  response: v.partial(
    v.object({
      messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
      request_id: v.pipe(
        v.string(),
        v.description('Group creation request ID'),
        v.metadata({ examples: ['106540352242922'] }),
      ),
    }),
  ),
})

export const postVersionPhoneNumberIDMarketingMessagesHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.metadata({ examples: ['v20.0'] })),
    'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['102290129340398'] })),
  }),
  header: v.object({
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
  json: MarketingMessageRequestPayloadSchema,
  response: MarketingMessageResponsePayloadSchema,
})

export const postVersionPhoneNumberIDMediaHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Phone-Number-ID': v.string() }),
  header: v.object({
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
  form: v.partial(
    v.object({
      file: v.file(),
      messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
    }),
  ),
  json: v.partial(
    v.object({
      file: v.pipe(v.string(), v.metadata({ examples: ['@/local/path/file.ogg;type=ogg'] })),
      messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
    }),
  ),
  response: v.partial(
    v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['4490709327384033'] })) }),
  ),
})

export const postVersionPhoneNumberIDMessagesHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Phone-Number-ID': v.string() }),
  header: v.object({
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
  json: MessageSchema,
  response: MessageResponsePayloadSchema,
})

export const getVersionPhoneNumberIDMessageQrdlsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: QrCodeListSchema,
})

export const postVersionPhoneNumberIDMessageQrdlsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: v.union([CreateQrCodeRequestSchema, UpdateQrCodeRequestSchema]),
  response: QrCodeResponseSchema,
})

export const getVersionPhoneNumberIDMessageQrdlsQRCodeIDHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    'QR-Code-ID': v.pipe(v.string(), v.regex(/^[A-Z2-7]{14}$/), v.codePoints(14)),
  }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: QrCodeResponseSchema,
})

export const deleteVersionPhoneNumberIDMessageQrdlsQRCodeIDHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    'QR-Code-ID': v.pipe(v.string(), v.regex(/^[A-Z2-7]{14}$/), v.codePoints(14)),
  }),
  header: v.object({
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
  response: DeleteQrCodeResponseSchema,
})

export const postVersionPhoneNumberIDMessagesEncryptedHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.metadata({ examples: ['v22.0'] })),
    'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['1234567890123456'] })),
  }),
  header: v.object({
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
  json: EncryptedMessageRequestSchema,
  response: EncryptedMessageResponseSchema,
})

export const getVersionPhoneNumberIDOfficialBusinessAccountHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: OfficialBusinessAccountStatusSchema,
})

export const postVersionPhoneNumberIDOfficialBusinessAccountHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: OfficialBusinessAccountUpdateRequestSchema,
  response: OfficialBusinessAccountUpdateResponseSchema,
})

export const getVersionPhoneNumberIDHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.string(),
        v.metadata({ examples: ['name_status,code_verification_status'] }),
      ),
    }),
  ),
  header: v.object({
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
  response: PhoneNumberInfoSchema,
})

export const postVersionPhoneNumberIDHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: PhoneNumberStatusUpdateRequestSchema,
  response: v.union([MessageResponseSchema, SuccessResponseSchema]),
})

export const postVersionPhoneNumberIDDeregisterHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  response: DeregisterResponseSchema,
})

export const getVersionPhoneNumberIDMessageHistoryHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: MessageHistoryResponseSchema,
})

export const postVersionPhoneNumberIDRegisterHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: WhatsAppBusinessPhoneNumberRegistrationRequestSchema,
  response: WhatsAppBusinessPhoneNumberRegistrationResponseSchema,
})

export const postVersionPhoneNumberIDRequestCodeHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: RequestCodeRequestSchema,
  response: RequestCodeResponseSchema,
})

export const getVersionPhoneNumberIDSettingsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.metadata({ examples: ['v22.0'] })),
    'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['123456789012345'] })),
  }),
  query: v.object({
    include_sip_credentials: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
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
  response: PhoneNumberSettingsResponseSchema,
})

export const postVersionPhoneNumberIDSettingsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.metadata({ examples: ['v22.0'] })),
    'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['123456789012345'] })),
  }),
  header: v.object({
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
  json: v.union([
    CallingSettingsRequestSchema,
    UserIdentityChangeSettingsRequestSchema,
    PayloadEncryptionSettingsRequestSchema,
    StorageConfigurationSettingsRequestSchema,
  ]),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postVersionPhoneNumberIDVerifyCodeHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: VerifyCodeRequestSchema,
  response: VerifyCodeResponseSchema,
})

export const getVersionPhoneNumberIDWhatsappBusinessEncryptionHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: v.partial(v.object({ data: v.array(WhatsAppBusinessEncryptionInfoSchema) })),
})

export const postVersionPhoneNumberIDWhatsappBusinessEncryptionHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  form: WhatsAppBusinessEncryptionUploadRequestSchema,
  response: WhatsAppBusinessEncryptionUploadResponseSchema,
})

export const getVersionPhoneNumberIDWhatsappBusinessProfileHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: WhatsAppBusinessProfileResponseSchema,
})

export const postVersionPhoneNumberIDWhatsappBusinessProfileHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: WhatsAppBusinessProfileUpdateRequestSchema,
  response: WhatsAppBusinessProfileUpdateResponseSchema,
})

export const getVersionPhoneNumberIDWhatsappCommerceSettingsHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Phone-Number-ID': v.string() }),
  header: v.object({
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
  response: v.partial(
    v.object({
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.metadata({ examples: ['527759822865714'] })),
              is_cart_enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              is_catalog_visible: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
            }),
          ),
        ),
        v.metadata({
          examples: [[{ id: '527759822865714', is_cart_enabled: true, is_catalog_visible: true }]],
        }),
      ),
    }),
  ),
})

export const postVersionPhoneNumberIDWhatsappCommerceSettingsHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Phone-Number-ID': v.string() }),
  query: v.partial(
    v.object({
      is_cart_enabled: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
      is_catalog_visible: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
    }),
  ),
  header: v.object({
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
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const getVersionPhoneNumberIDBusinessComplianceInfoHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: v.partial(v.object({ data: v.array(BusinessComplianceInfoSchema) })),
})

export const postVersionPhoneNumberIDBusinessComplianceInfoHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: BusinessComplianceInfoUpdateRequestSchema,
  response: v.object({
    success: v.pipe(
      v.boolean(),
      v.description('Indicates whether the compliance information was successfully updated'),
      v.metadata({ examples: [true] }),
    ),
  }),
})

export const postVersionGroupIdInviteLinkHandler = defineHandler({
  param: v.object({ Version: v.string(), group_id: v.string() }),
  header: v.object({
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
  json: v.object({ messaging_product: v.literal('whatsapp') }),
  response: v.partial(
    v.object({
      messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
      invite_link: v.pipe(
        v.string(),
        v.description('Group invite link'),
        v.metadata({ examples: ['https://chat.whatsapp.com/LINK_ID'] }),
      ),
    }),
  ),
})

export const deleteVersionGroupIdInviteLinkHandler = defineHandler({
  param: v.object({ Version: v.string(), group_id: v.string() }),
  header: v.object({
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
  json: v.object({ messaging_product: v.literal('whatsapp') }),
  response: v.partial(
    v.object({
      messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
      success: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
    }),
  ),
})

export const getVersionGroupIdJoinRequestsHandler = defineHandler({
  param: v.object({ Version: v.string(), group_id: v.string() }),
  header: v.object({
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
  response: v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            join_request_id: v.pipe(
              v.string(),
              v.description('Join request ID'),
              v.metadata({ examples: ['MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw'] }),
            ),
            wa_id: v.pipe(
              v.string(),
              v.description('WhatsApp user ID'),
              v.metadata({ examples: ['16505551234'] }),
            ),
            creation_timestamp: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unix timestamp indicating when the join request was created'),
              v.metadata({ examples: [1755548877] }),
            ),
          }),
        ),
      ),
      paging: PagingInfoSchema,
    }),
  ),
})

export const postVersionGroupIdJoinRequestsHandler = defineHandler({
  param: v.object({ Version: v.string(), group_id: v.string() }),
  header: v.object({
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
  json: v.object({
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
  response: v.partial(
    v.object({
      messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
      approved_join_requests: v.array(
        v.pipe(v.string(), v.description('ID of approved join request')),
      ),
      failed_join_requests: v.array(
        v.partial(v.object({ join_request_id: v.string(), errors: v.array(ErrorSchema) })),
      ),
      errors: v.array(ErrorSchema),
    }),
  ),
})

export const deleteVersionGroupIdJoinRequestsHandler = defineHandler({
  param: v.object({ Version: v.string(), group_id: v.string() }),
  header: v.object({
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
  json: v.object({
    messaging_product: v.literal('whatsapp'),
    join_requests: v.pipe(
      v.array(v.pipe(v.string(), v.description('Join request ID'))),
      v.description('Array of join request IDs to reject'),
    ),
  }),
  response: v.partial(
    v.object({
      messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
      rejected_join_requests: v.array(
        v.pipe(v.string(), v.description('ID of rejected join request')),
      ),
      failed_join_requests: v.array(
        v.partial(v.object({ join_request_id: v.string(), errors: v.array(ErrorSchema) })),
      ),
      errors: v.array(ErrorSchema),
    }),
  ),
})

export const postVersionGroupIdParticipantsHandler = defineHandler({
  param: v.object({ Version: v.string(), group_id: v.string() }),
  header: v.object({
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
  json: v.object({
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
})

export const deleteVersionGroupIdParticipantsHandler = defineHandler({
  param: v.object({ Version: v.string(), group_id: v.string() }),
  header: v.object({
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
  json: v.object({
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
})

export const getVersionGroupIdHandler = defineHandler({
  param: v.object({ Version: v.string(), group_id: v.string() }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: GroupInfoSchema,
})

export const postVersionGroupIdHandler = defineHandler({
  param: v.object({ Version: v.string(), group_id: v.string() }),
  header: v.object({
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
  form: v.partial(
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
  json: v.object({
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
})

export const deleteVersionGroupIdHandler = defineHandler({
  param: v.object({ Version: v.string(), group_id: v.string() }),
  header: v.object({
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
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const getVersionMediaIDHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Media-ID': v.string() }),
  query: v.partial(
    v.object({
      phone_number_id: v.pipe(v.string(), v.metadata({ examples: ['<PHONE_NUMBER_ID>'] })),
    }),
  ),
  header: v.object({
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
  response: v.partial(
    v.object({
      file_size: v.pipe(v.string(), v.metadata({ examples: ['303833'] })),
      id: v.pipe(v.string(), v.metadata({ examples: ['2621233374848975'] })),
      messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
      mime_type: v.pipe(v.string(), v.metadata({ examples: ['image/jpeg'] })),
      sha256: v.pipe(v.string(), v.metadata({ examples: ['<HASH>'] })),
      url: v.pipe(v.string(), v.metadata({ examples: ['<URL>'] })),
    }),
  ),
})

export const deleteVersionMediaIDHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Media-ID': v.string() }),
  query: v.partial(
    v.object({
      phone_number_id: v.pipe(v.string(), v.metadata({ examples: ['<PHONE_NUMBER_ID>'] })),
    }),
  ),
  header: v.object({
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
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const getVersionMediaURLHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Media-URL': v.string() }),
  header: v.object({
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
})

export const getVersionMessageHistoryIDEventsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Message-History-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: MessageHistoryEventsResponseSchema,
})

export const getVersionMigrationIntentIDHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Migration-Intent-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: WhatsAppBusinessAccountMigrationIntentSchema,
})

export const getVersionPreVerifiedPhoneNumberIDHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: PreVerifiedPhoneNumberValidationSchema,
})

export const deleteVersionPreVerifiedPhoneNumberIDHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  response: v.partial(
    v.object({
      success: v.pipe(
        v.boolean(),
        v.description('Indicates whether the deletion was successful'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
})

export const getVersionPreVerifiedPhoneNumberIDPartnersHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema,
})

export const postVersionPreVerifiedPhoneNumberIDRequestCodeHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: RequestCodeRequestSchema,
  response: RequestCodeResponseSchema,
})

export const postVersionPreVerifiedPhoneNumberIDVerifyCodeHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: VerifyCodeRequestSchema,
  response: VerifyCodeResponseSchema,
})

export const getVersionSolutionIDAccessTokenHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({ business_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)) }),
  header: v.object({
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
  response: WhatsAppBusinessSolutionAccessTokenSchema,
})

export const postVersionSolutionIDAcceptDeactivationRequestHandler = defineHandler({
  param: v.object({
    Version: v.pipe(
      v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      v.metadata({ examples: ['v23.0'] }),
    ),
    'Solution-ID': v.pipe(v.string(), v.metadata({ examples: ['12345678901234567'] })),
  }),
  query: v.partial(
    v.object({
      fields: v.pipe(
        v.string(),
        v.metadata({ examples: ['id,name,status,status_for_pending_request'] }),
      ),
    }),
  ),
  header: v.object({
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
  json: v.pipe(v.object({}), v.metadata({ examples: [{}] })),
  response: WhatsAppBusinessSolutionSchema,
})

export const postVersionSolutionIDAcceptHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: WhatsAppBusinessSolutionAcceptRequestSchema,
  response: WhatsAppBusinessSolutionAcceptResponseSchema,
})

export const getVersionSolutionIDHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: WhatsAppBusinessSolutionSchema,
})

export const postVersionSolutionIDRejectDeactivationRequestHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  json: v.object({
    reject_deactivation_request: v.pipe(
      v.boolean(),
      v.description('Set to true to reject the pending deactivation request'),
      v.metadata({ examples: [true] }),
    ),
  }),
  response: WhatsAppBusinessSolutionSchema,
})

export const postVersionSolutionIDRejectHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: SolutionRejectRequestSchema,
  response: SolutionRejectResponseSchema,
})

export const postVersionSolutionIDSendDeactivationRequestHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: WhatsAppBusinessSolutionDeactivationRequestSchema,
  response: WhatsAppBusinessSolutionDeactivationResponseSchema,
})

export const getVersionUserIDAssignedWhatsappBusinessAccountsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'User-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: AssignedAccountsResponseSchema,
})

export const getVersionWhatsAppAccountNumberIDHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WhatsApp-Account-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: WhatsAppAccountNumberSchema,
})

export const getVersionWhatsAppBusinessAccountIDAssignedUsersHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WhatsApp-Business-Account-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: AssignedUsersResponseSchema,
})

export const postVersionWhatsAppBusinessAccountIDAssignedUsersHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WhatsApp-Business-Account-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  form: v.object({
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
  response: SuccessResponseSchema,
})

export const deleteVersionWhatsAppBusinessAccountIDAssignedUsersHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WhatsApp-Business-Account-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  form: v.object({
    user: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      v.description(
        'User ID of the person to remove from the WhatsApp Business Account.\nThis must be a valid Facebook user ID that is currently assigned to the account.\n',
      ),
      v.metadata({ examples: ['2345678901234567'] }),
    ),
  }),
  response: SuccessResponseSchema,
})

export const postVersionPhoneNumberIDConversationalAutomationHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: ConversationalAutomationRequestSchema,
  response: ConversationalAutomationResponseSchema,
})

export const getVersionBusinessIDExtendedcreditsHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Business-ID': v.string() }),
  header: v.object({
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
  response: v.partial(
    v.object({
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.metadata({ examples: ['1972385232742146'] })),
              legal_entity_name: v.pipe(v.string(), v.metadata({ examples: ['Lucky Shrub'] })),
            }),
          ),
        ),
        v.metadata({ examples: [[{ id: '1972385232742146', legal_entity_name: 'Lucky Shrub' }]] }),
      ),
    }),
  ),
})

export const getVersionWABAIDFlowsHandler = defineHandler({
  param: v.object({ Version: v.string(), 'WABA-ID': v.string() }),
  header: v.object({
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
  response: v.partial(
    v.object({
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              categories: v.pipe(
                v.array(v.pipe(v.string(), v.metadata({ examples: ['SIGN_UP'] }))),
                v.metadata({ examples: [['SIGN_UP']] }),
              ),
              id: v.pipe(v.string(), v.metadata({ examples: ['flow-1'] })),
              name: v.pipe(v.string(), v.metadata({ examples: ['my first flow'] })),
              status: v.pipe(v.string(), v.metadata({ examples: ['DRAFT'] })),
              validation_errors: v.pipe(v.array(v.any()), v.metadata({ examples: [[]] })),
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              {
                categories: ['SIGN_UP'],
                id: 'flow-1',
                name: 'my first flow',
                status: 'DRAFT',
                validation_errors: [],
              },
              {
                categories: ['SIGN_UP', 'SIGN_IN'],
                id: 'flow-2',
                name: 'my second flow',
                status: 'DRAFT',
                validation_errors: [
                  {
                    column_end: 30,
                    column_start: 17,
                    error: 'INVALID_PROPERTY',
                    error_type: 'JSON_SCHEMA_ERROR',
                    line_end: 46,
                    line_start: 46,
                    message:
                      'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
                  },
                ],
              },
              {
                categories: ['CONTACT_US'],
                id: 'flow-3',
                name: 'another flow',
                status: 'PUBLISHED',
                validation_errors: [],
              },
            ],
          ],
        }),
      ),
      paging: v.partial(
        v.object({
          cursors: v.partial(
            v.object({
              after: v.pipe(v.string(), v.metadata({ examples: ['QVFIUnZAWV...'] })),
              before: v.pipe(v.string(), v.metadata({ examples: ['QVFIUnpKT...'] })),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postVersionWABAIDFlowsHandler = defineHandler({
  param: v.object({ Version: v.string(), 'WABA-ID': v.string() }),
  header: v.object({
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
  form: v.partial(
    v.object({
      categories: v.pipe(v.string(), v.metadata({ examples: ['["OTHER"]'] })),
      clone_flow_id: v.pipe(v.string(), v.metadata({ examples: ['<EXISTING_FLOW_ID>'] })),
      endpoint_uri: v.pipe(v.string(), v.metadata({ examples: ['https://example.com'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['<FLOW_NAME>'] })),
    }),
  ),
  response: v.partial(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['flow-1'] })) })),
})

export const postVersionWABAIDMigrateFlowsHandler = defineHandler({
  param: v.object({ Version: v.string(), 'WABA-ID': v.string() }),
  header: v.object({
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
  form: v.partial(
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
  response: v.partial(
    v.object({
      failed_flows: v.pipe(
        v.array(
          v.partial(
            v.object({
              error_code: v.pipe(v.string(), v.metadata({ examples: ['4233041'] })),
              error_message: v.pipe(
                v.string(),
                v.metadata({
                  examples: ['Flows Migration Error: Flow name not found in source WABA.'],
                }),
              ),
              source_name: v.pipe(v.string(), v.metadata({ examples: ['leadgen'] })),
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              {
                error_code: '4233041',
                error_message: 'Flows Migration Error: Flow name not found in source WABA.',
                source_name: 'leadgen',
              },
            ],
          ],
        }),
      ),
      migrated_flows: v.pipe(
        v.array(
          v.partial(
            v.object({
              migrated_id: v.pipe(v.string(), v.metadata({ examples: ['dest-flow-1'] })),
              source_id: v.pipe(v.string(), v.metadata({ examples: ['source-flow-1'] })),
              source_name: v.pipe(v.string(), v.metadata({ examples: ['appointment'] })),
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              {
                migrated_id: 'dest-flow-1',
                source_id: 'source-flow-1',
                source_name: 'appointment',
              },
            ],
          ],
        }),
      ),
    }),
  ),
})

export const getVersionFlowIDHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Flow-ID': v.string() }),
  query: v.partial(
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
  header: v.object({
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
  response: v.partial(
    v.object({
      application: v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['app-1'] })),
          link: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://www.facebook.com/games/?app_id=app-1'] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['My Awesome App'] })),
        }),
      ),
      categories: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['OTHER'] }))),
        v.metadata({ examples: [['OTHER']] }),
      ),
      data_api_version: v.pipe(v.string(), v.metadata({ examples: ['3.0'] })),
      data_channel_uri: v.pipe(v.string(), v.metadata({ examples: ['https://example.com'] })),
      health_status: v.partial(
        v.object({
          can_send_message: v.pipe(v.string(), v.metadata({ examples: ['BLOCKED'] })),
          entities: v.pipe(
            v.array(
              v.partial(
                v.object({
                  can_send_message: v.pipe(v.string(), v.metadata({ examples: ['AVAILABLE'] })),
                  entity_type: v.pipe(v.string(), v.metadata({ examples: ['FLOW'] })),
                  errors: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          error_code: v.pipe(v.number(), v.metadata({ examples: [141006] })),
                          error_description: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: [
                                'There is an error with the payment method. This will block business initiated conversations.',
                              ],
                            }),
                          ),
                          possible_solution: v.pipe(
                            v.string(),
                            v.metadata({
                              examples: [
                                'There was an error with your payment method. Please add a new payment method to the account.',
                              ],
                            }),
                          ),
                        }),
                      ),
                    ),
                    v.metadata({
                      examples: [
                        [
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
                      ],
                    }),
                  ),
                  id: v.pipe(v.string(), v.metadata({ examples: ['flow-1'] })),
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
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
              ],
            }),
          ),
        }),
      ),
      id: v.pipe(v.string(), v.metadata({ examples: ['flow-1'] })),
      json_version: v.pipe(v.string(), v.metadata({ examples: ['2.1'] })),
      metric: v.partial(
        v.object({
          data_points: v.pipe(
            v.array(
              v.partial(
                v.object({
                  data: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          key: v.pipe(v.string(), v.metadata({ examples: ['value'] })),
                          value: v.pipe(v.number(), v.metadata({ examples: [138] })),
                        }),
                      ),
                    ),
                    v.metadata({ examples: [[{ key: 'value', value: 138 }]] }),
                  ),
                  timestamp: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['2024-01-28T08:00:00+0000'] }),
                  ),
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  { data: [{ key: 'value', value: 138 }], timestamp: '2024-01-28T08:00:00+0000' },
                  { data: [{ key: 'value', value: 361 }], timestamp: '2024-01-29T08:00:00+0000' },
                ],
              ],
            }),
          ),
          granularity: v.pipe(v.string(), v.metadata({ examples: ['DAY'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['ENDPOINT_REQUEST_COUNT'] })),
        }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['my first flow'] })),
      preview: v.partial(
        v.object({
          expires_at: v.pipe(v.string(), v.metadata({ examples: ['2023-05-21T11:18:09+0000'] })),
          preview_url: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'https://business.facebook.com/wa/manage/flows/55000..../preview/?token=b9d6.....',
              ],
            }),
          ),
        }),
      ),
      status: v.pipe(v.string(), v.metadata({ examples: ['DRAFT'] })),
      validation_errors: v.pipe(v.array(v.any()), v.metadata({ examples: [[]] })),
      whatsapp_business_account: v.partial(
        v.object({
          business_type: v.pipe(v.string(), v.metadata({ examples: ['ent'] })),
          id: v.pipe(v.string(), v.metadata({ examples: ['waba-1'] })),
          message_template_namespace: v.pipe(v.string(), v.metadata({ examples: ['namespace-1'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['My Awesome WABA'] })),
          timezone_id: v.pipe(v.string(), v.metadata({ examples: ['54'] })),
        }),
      ),
    }),
  ),
})

export const postVersionFlowIDHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Flow-ID': v.string() }),
  header: v.object({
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
  form: v.partial(
    v.object({
      categories: v.pipe(v.string(), v.metadata({ examples: ['["OTHER"]'] })),
      endpoint_uri: v.pipe(v.string(), v.metadata({ examples: ['https://example.com'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['<NEW_FLOW_NAME>'] })),
    }),
  ),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const deleteVersionFlowIDHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Flow-ID': v.string() }),
  header: v.object({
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
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const getVersionFlowIDAssetsHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Flow-ID': v.string() }),
  header: v.object({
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
  form: v.partial(v.object({})),
  response: v.partial(
    v.object({
      data: v.pipe(
        v.array(
          v.partial(
            v.object({
              asset_type: v.pipe(v.string(), v.metadata({ examples: ['FLOW_JSON'] })),
              download_url: v.pipe(
                v.string(),
                v.metadata({
                  examples: ['https://scontent.xx.fbcdn.net/m1/v/t0.57323-24/An_Hq0jnfJ...'],
                }),
              ),
              name: v.pipe(v.string(), v.metadata({ examples: ['flow.json'] })),
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              {
                asset_type: 'FLOW_JSON',
                download_url: 'https://scontent.xx.fbcdn.net/m1/v/t0.57323-24/An_Hq0jnfJ...',
                name: 'flow.json',
              },
            ],
          ],
        }),
      ),
      paging: v.partial(
        v.object({
          cursors: v.partial(
            v.object({
              after: v.pipe(v.string(), v.metadata({ examples: ['QVFIU...'] })),
              before: v.pipe(v.string(), v.metadata({ examples: ['QVFIU...'] })),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postVersionFlowIDAssetsHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Flow-ID': v.string() }),
  header: v.object({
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
  form: v.partial(
    v.object({
      asset_type: v.pipe(v.string(), v.metadata({ examples: ['FLOW_JSON'] })),
      file: v.file(),
      name: v.pipe(v.string(), v.metadata({ examples: ['flow.json'] })),
    }),
  ),
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      validation_errors: v.pipe(
        v.array(
          v.partial(
            v.object({
              column_end: v.pipe(v.number(), v.metadata({ examples: [30] })),
              column_start: v.pipe(v.number(), v.metadata({ examples: [17] })),
              error: v.pipe(v.string(), v.metadata({ examples: ['INVALID_PROPERTY'] })),
              error_type: v.pipe(v.string(), v.metadata({ examples: ['JSON_SCHEMA_ERROR'] })),
              line_end: v.pipe(v.number(), v.metadata({ examples: [46] })),
              line_start: v.pipe(v.number(), v.metadata({ examples: [46] })),
              message: v.pipe(
                v.string(),
                v.metadata({
                  examples: [
                    'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
                  ],
                }),
              ),
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              {
                column_end: 30,
                column_start: 17,
                error: 'INVALID_PROPERTY',
                error_type: 'JSON_SCHEMA_ERROR',
                line_end: 46,
                line_start: 46,
                message:
                  'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
              },
            ],
          ],
        }),
      ),
    }),
  ),
})

export const postVersionFlowIDPublishHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Flow-ID': v.string() }),
  header: v.object({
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
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const postVersionFlowIDDeprecateHandler = defineHandler({
  param: v.object({ Version: v.string(), 'Flow-ID': v.string() }),
  header: v.object({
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
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const getVersionWABAIDInProgressOnbehalfRequestHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: InProgressOnBehalfRequestResponseSchema,
})

export const getVersionOBOMobilityIntentIDHandler = defineHandler({
  param: v.object({ Version: v.string(), 'OBO-Mobility-Intent-ID': v.string() }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: OBOMobilityIntentNodeSchema,
})

export const postVersionWABAIDOboMobilityIntentHandler = defineHandler({
  param: v.object({ Version: v.string(), 'WABA-ID': v.string() }),
  header: v.object({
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
  json: OBOMobilityIntentRequestSchema,
  response: OBOMobilityIntentResponseSchema,
})

export const getVersionWABAIDPhoneNumbersHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: WhatsAppBusinessAccountPhoneNumbersConnectionSchema,
})

export const postVersionWABAIDPhoneNumbersHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: PhoneNumberCreateRequestSchema,
  response: PhoneNumberCreateResponseSchema,
})

export const getVersionWABAIDSchedulesHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: WhatsAppBusinessAccountSchedulesConnectionSchema,
})

export const postVersionWABAIDSchedulesHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: ScheduleCreateRequestSchema,
  response: ScheduleCreateResponseSchema,
})

export const postVersionWABAIDSetOboMobilityIntentHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: SetOBOMobilityIntentRequestSchema,
  response: SetOBOMobilityIntentResponseSchema,
})

export const postVersionWABAIDSetSolutionMigrationIntentHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: SetSolutionMigrationIntentRequestSchema,
  response: SetSolutionMigrationIntentResponseSchema,
})

export const getVersionWABAIDSolutionsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: SolutionsListSchema,
})

export const getVersionWABAIDSubscribedAppsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: SubscribedAppsResponseSchema,
})

export const postVersionWABAIDSubscribedAppsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: SubscriptionRequestSchema,
  response: SubscriptionResponseSchema,
})

export const deleteVersionWABAIDSubscribedAppsHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  response: SubscriptionResponseSchema,
})

export const getVersionTEMPLATEIDHandler = defineHandler({
  param: v.object({ Version: v.string(), TEMPLATE_ID: v.string() }),
  header: v.object({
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
  response: v.partial(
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
              { text: 'Not interested in any of our sales? Tap Stop Promotions', type: 'FOOTER' },
              { buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }], type: 'BUTTONS' },
            ],
          ],
        }),
      ),
      id: v.pipe(v.string(), v.metadata({ examples: ['920070352646140'] })),
      language: v.pipe(v.string(), v.metadata({ examples: ['en_US'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['2023_april_promo'] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['APPROVED'] })),
    }),
  ),
})

export const postVersionTEMPLATEIDHandler = defineHandler({
  param: v.object({ Version: v.string(), TEMPLATE_ID: v.string() }),
  header: v.object({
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
  json: v.partial(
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
              { text: 'Not interested in any of our sales? Tap Stop Promotions', type: 'FOOTER' },
              { buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }], type: 'BUTTONS' },
            ],
          ],
        }),
      ),
      language: v.pipe(v.string(), v.metadata({ examples: ['en_US'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['2023_april_promo'] })),
    }),
  ),
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const getVersionWABAIDMessageTemplatesHandler = defineHandler({
  param: v.object({ Version: v.string(), 'WABA-ID': v.string() }),
  query: v.partial(
    v.object({ name: v.pipe(v.string(), v.metadata({ examples: ['<TEMPLATE_NAME>'] })) }),
  ),
  header: v.object({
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
  response: v.partial(
    v.object({
      data: v.pipe(
        v.array(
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
                              text: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['Stop promotions'] }),
                              ),
                              type: v.pipe(v.string(), v.metadata({ examples: ['QUICK_REPLY'] })),
                            }),
                          ),
                        ),
                        v.metadata({
                          examples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]],
                        }),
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
                      {
                        buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }],
                        type: 'BUTTONS',
                      },
                    ],
                  ],
                }),
              ),
              id: v.pipe(v.string(), v.metadata({ examples: ['920070352646140'] })),
              language: v.pipe(v.string(), v.metadata({ examples: ['en_US'] })),
              name: v.pipe(v.string(), v.metadata({ examples: ['2023_april_promo'] })),
              status: v.pipe(v.string(), v.metadata({ examples: ['REJECTED'] })),
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              {
                category: 'MARKETING',
                components: [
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
                id: '920070352646140',
                language: 'en_US',
                name: '2023_april_promo',
                status: 'REJECTED',
              },
            ],
          ],
        }),
      ),
      paging: v.partial(
        v.object({
          cursors: v.partial(
            v.object({
              after: v.pipe(v.string(), v.metadata({ examples: ['MjQZD'] })),
              before: v.pipe(v.string(), v.metadata({ examples: ['MAZDZD'] })),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const postVersionWABAIDMessageTemplatesHandler = defineHandler({
  param: v.object({ Version: v.string(), 'WABA-ID': v.string() }),
  header: v.object({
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
  json: v.partial(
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
                      text: v.pipe(v.string(), v.metadata({ examples: ['Check out this offer!'] })),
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
  response: v.partial(
    v.object({
      category: v.pipe(v.string(), v.metadata({ examples: ['AUTHENTICATION'] })),
      id: v.pipe(v.string(), v.metadata({ examples: ['1473688840035974'] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['APPROVED'] })),
    }),
  ),
})

export const deleteVersionWABAIDMessageTemplatesHandler = defineHandler({
  param: v.object({ Version: v.string(), 'WABA-ID': v.string() }),
  query: v.partial(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['<TEMPLATE_NAME>'] })),
      hsm_id: v.pipe(v.string(), v.metadata({ examples: ['<HSM_ID>'] })),
    }),
  ),
  header: v.object({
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
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const getVersionWABAIDActivitiesHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.object({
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
  header: v.object({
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
  response: ActivityListSchema,
})

export const getVersionWABAIDHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: WhatsAppBusinessAccountSchema,
})

export const postVersionWABAIDHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: v.partial(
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
  response: v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
})

export const getVersionWABABotIDHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WABA-Bot-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: WhatsAppBusinessBotSchema,
})

export const getVersionWhatsAppBusinessProfileIDHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WhatsApp-Business-Profile-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  query: v.partial(v.object({ fields: v.string() })),
  header: v.object({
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
  response: WhatsAppBusinessProfileNodeSchema,
})

export const postVersionWhatsAppBusinessProfileIDHandler = defineHandler({
  param: v.object({
    Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
    'WhatsApp-Business-Profile-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
  }),
  header: v.object({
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
  json: WhatsAppBusinessProfileUpdateRequestSchema,
  response: WhatsAppBusinessProfileUpdateResponseSchema,
})

export const postWhatsappWebhooksHandler = defineHandler({ json: WebhookPayloadSchema })
