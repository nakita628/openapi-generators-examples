import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BusinessVerificationStatusSchema = z
  .enum(['VERIFIED', 'UNVERIFIED', 'PENDING', 'REJECTED'])
  .meta({
    description: 'Verification status of the connected client business',
    examples: ['VERIFIED'],
  })

export type BusinessVerificationStatus = z.infer<typeof BusinessVerificationStatusSchema>

export const BusinessStatusSchema = z
  .enum(['ACTIVE', 'INACTIVE', 'SUSPENDED', 'PENDING_APPROVAL'])
  .meta({ description: 'Current status of the connected client business', examples: ['ACTIVE'] })

export type BusinessStatus = z.infer<typeof BusinessStatusSchema>

export const ConnectedClientBusinessSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the connected client business',
        examples: ['1234567890123456'],
      }),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description: 'Name of the connected client business',
        examples: ['Example Client Business'],
      }),
    verification_status: BusinessVerificationStatusSchema.exactOptional(),
    business_status: BusinessStatusSchema.exactOptional(),
    created_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the business connection was created',
        examples: ['2023-01-15T10:30:00Z'],
      })
      .exactOptional(),
    updated_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the business connection was last updated',
        examples: ['2023-06-20T14:45:00Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Connected client business information and configuration' })

export type ConnectedClientBusiness = z.infer<typeof ConnectedClientBusinessSchema>

export const CursorPagingSchema = z
  .object({
    cursors: z
      .object({
        before: z
          .string()
          .meta({
            description: 'Cursor pointing to the start of the page of data',
            examples: ['QVFIUjNpUWpVWmRBd0dn'],
          })
          .exactOptional(),
        after: z
          .string()
          .meta({
            description: 'Cursor pointing to the end of the page of data',
            examples: ['QVFIUjNpUWpVWmRBd0Rn'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    previous: z
      .string()
      .meta({
        description: 'URL for the previous page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/connected_client_businesses?before=QVFIUjNpUWpVWmRBd0Dn',
        ],
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description: 'URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/connected_client_businesses?after=QVFIUjNpUWpVWmRBd0Rn',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Cursor-based pagination information' })

export type CursorPaging = z.infer<typeof CursorPagingSchema>

export const ConnectedClientBusinessesResponseSchema = z
  .object({
    data: z
      .array(ConnectedClientBusinessSchema)
      .meta({ description: 'Array of connected client businesses' })
      .exactOptional(),
    paging: CursorPagingSchema.exactOptional(),
  })
  .meta({ description: 'Response containing list of connected client businesses' })

export type ConnectedClientBusinessesResponse = z.infer<
  typeof ConnectedClientBusinessesResponseSchema
>

export const GraphAPIErrorSchema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({ description: 'Human-readable error message', examples: ['Invalid parameter'] }),
      type: z.string().meta({ description: 'Error category type', examples: ['OAuthException'] }),
      code: z.int().meta({ description: 'Numeric error code', examples: [100] }),
      error_subcode: z
        .int()
        .meta({ description: 'More specific error subcode when available', examples: [33] })
        .exactOptional(),
      fbtrace_id: z
        .string()
        .meta({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        })
        .exactOptional(),
      is_transient: z
        .boolean()
        .meta({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        })
        .exactOptional(),
      error_user_title: z
        .string()
        .meta({
          description: 'User-friendly error title for display purposes',
          examples: ['Permission Denied'],
        })
        .exactOptional(),
      error_user_msg: z
        .string()
        .meta({
          description: 'User-friendly error message for display purposes',
          examples: ["Your app doesn't have permission to access this resource"],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Standard Graph API error response' })

export type GraphAPIError = z.infer<typeof GraphAPIErrorSchema>

export const WhatsAppBusinessAccountConfigurablePermissionTaskSchema = z
  .literal('MESSAGING')
  .meta({
    description:
      'Configurable permission tasks for WhatsApp Business Account access in Multi-Partner Solutions.\nCurrently only MESSAGING permission is configurable through this API.\n',
    examples: ['MESSAGING'],
  })

export type WhatsAppBusinessAccountConfigurablePermissionTask = z.infer<
  typeof WhatsAppBusinessAccountConfigurablePermissionTaskSchema
>

export const WhatsAppBusinessSolutionCreateRequestSchema = z
  .object({
    owner_permissions: z
      .array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema)
      .max(1)
      .meta({
        description:
          'Configurable permissions granted to the solution owner app. Currently supports\nonly MESSAGING permission. Use empty array if owner should not have configurable permissions.\n',
        examples: [['MESSAGING']],
      }),
    partner_app_id: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description:
          'Facebook Application ID of the partner app that will participate in this solution.\nMust be a valid application ID accessible to the requesting entity.\n',
        examples: ['9876543210987654'],
      }),
    partner_permissions: z
      .array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema)
      .max(1)
      .meta({
        description:
          'Configurable permissions granted to the partner app. Currently supports\nonly MESSAGING permission. Use empty array if partner should not have configurable permissions.\n',
        examples: [[]],
      }),
    solution_name: z
      .string()
      .min(2)
      .max(75)
      .meta({
        description:
          'Human-readable name for the Multi-Partner Solution. Used for identification\nand management purposes in partner dashboards and solution management interfaces.\n',
        examples: ['E-commerce Integration Solution'],
      }),
  })
  .meta({ description: 'Request payload for creating a Multi-Partner Solution' })

export type WhatsAppBusinessSolutionCreateRequest = z.infer<
  typeof WhatsAppBusinessSolutionCreateRequestSchema
>

export const WhatsAppBusinessSolutionCreateResponseSchema = z
  .object({
    solution_id: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description:
          'Unique identifier for the newly created Multi-Partner Solution.\nUse this ID for subsequent solution management operations.\n',
        examples: ['1234567890123456'],
      }),
  })
  .meta({ description: 'Successful response containing the created solution identifier' })

export type WhatsAppBusinessSolutionCreateResponse = z.infer<
  typeof WhatsAppBusinessSolutionCreateResponseSchema
>

export const GraphAPIError1Schema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({
          description: 'Human-readable error message describing the issue',
          examples: ['Invalid parameter value for owner_permissions'],
        }),
      type: z
        .string()
        .meta({
          description: 'Error type classification for programmatic handling',
          examples: ['OAuthException'],
        }),
      code: z
        .int()
        .meta({
          description: 'Numeric error code for specific error identification',
          examples: [100],
        }),
      error_subcode: z
        .int()
        .meta({ description: 'More specific error subcode when applicable', examples: [33] })
        .exactOptional(),
      fbtrace_id: z
        .string()
        .meta({
          description: 'Facebook trace ID for debugging and support purposes',
          examples: ['A1B2C3D4E5F6G7H8'],
        })
        .exactOptional(),
      is_transient: z
        .boolean()
        .meta({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        })
        .exactOptional(),
      error_user_title: z
        .string()
        .meta({
          description: 'User-friendly error title for display purposes',
          examples: ['Permission Denied'],
        })
        .exactOptional(),
      error_user_msg: z
        .string()
        .meta({
          description: 'User-friendly error message for display purposes',
          examples: ["Your app doesn't have permission to access this resource"],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Standard Graph API error response structure' })

export type GraphAPIError1 = z.infer<typeof GraphAPIError1Schema>

export const WhatsAppBusinessSolutionStatusSchema = z
  .enum(['DRAFT', 'INITIATED', 'ACTIVE', 'REJECTED', 'DEACTIVATED'])
  .meta({
    description: 'Current effective status of the Multi-Partner Solution',
    examples: ['ACTIVE'],
  })

export type WhatsAppBusinessSolutionStatus = z.infer<typeof WhatsAppBusinessSolutionStatusSchema>

export const WhatsAppBusinessSolutionPendingStatusSchema = z
  .enum(['PENDING_ACTIVATION', 'PENDING_DEACTIVATION', 'NONE'])
  .meta({
    description: 'Status of any pending solution status transition requests',
    examples: ['NONE'],
  })

export type WhatsAppBusinessSolutionPendingStatus = z.infer<
  typeof WhatsAppBusinessSolutionPendingStatusSchema
>

export const ApplicationNodeSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the Meta application',
        examples: ['9876543210987654'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the Meta application', examples: ['Solution Partner App'] })
      .exactOptional(),
  })
  .meta({ description: 'Meta application that owns the Multi-Partner Solution' })

export type ApplicationNode = z.infer<typeof ApplicationNodeSchema>

export const WhatsAppBusinessAccountPermissionTaskSchema = z
  .enum([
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
  ])
  .meta({
    description: 'Granular permission tasks for WhatsApp Business Account access',
    examples: ['MANAGE'],
  })

export type WhatsAppBusinessAccountPermissionTask = z.infer<
  typeof WhatsAppBusinessAccountPermissionTaskSchema
>

export const WhatsAppBusinessSolutionSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the Multi-Partner Solution',
        examples: ['1234567890123456'],
      }),
    name: z
      .string()
      .min(2)
      .max(75)
      .meta({
        description: 'Human-readable name of the Multi-Partner Solution',
        examples: ['E-commerce Integration Solution'],
      }),
    status: WhatsAppBusinessSolutionStatusSchema,
    status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
    owner_app: ApplicationNodeSchema.exactOptional(),
    owner_permissions: z
      .array(WhatsAppBusinessAccountPermissionTaskSchema)
      .meta({
        description: 'List of WhatsApp Business Account permissions granted to the solution owner',
        examples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Multi-Partner Solution details and configuration' })

export type WhatsAppBusinessSolution = z.infer<typeof WhatsAppBusinessSolutionSchema>

export const WhatsAppBusinessSolutionApplicationRoleSchema = z
  .enum(['OWNER', 'PARTNER'])
  .meta({
    description: 'Role of the application in relation to the Multi-Partner Solution',
    examples: ['OWNER'],
  })

export type WhatsAppBusinessSolutionApplicationRole = z.infer<
  typeof WhatsAppBusinessSolutionApplicationRoleSchema
>

export const WhatsAppBusinessSolutionsResponseSchema = z
  .object({
    data: z
      .array(WhatsAppBusinessSolutionSchema)
      .meta({ description: 'Array of Multi-Partner Solutions' })
      .exactOptional(),
    paging: CursorPagingSchema.exactOptional(),
  })
  .meta({ description: 'Response containing list of Multi-Partner Solutions with pagination' })

export type WhatsAppBusinessSolutionsResponse = z.infer<
  typeof WhatsAppBusinessSolutionsResponseSchema
>

export const CursorPaging1Schema = z
  .object({
    cursors: z
      .object({
        before: z
          .string()
          .meta({
            description: 'Cursor pointing to the start of the page of data that has been returned',
            examples: ['MAZDZD'],
          })
          .exactOptional(),
        after: z
          .string()
          .meta({
            description: 'Cursor pointing to the end of the page of data that has been returned',
            examples: ['MTAxNTExOTQ1MjAwNzI5NDE'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    previous: z
      .string()
      .meta({
        description: 'Graph API endpoint URL for the previous page of data',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/whatsapp_business_solutions?before=MAZDZD',
        ],
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description: 'Graph API endpoint URL for the next page of data',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/whatsapp_business_solutions?after=MTAxNTExOTQ1MjAwNzI5NDE',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Cursor-based pagination information' })

export type CursorPaging1 = z.infer<typeof CursorPaging1Schema>

export const AddPhoneNumbersRequestSchema = z
  .object({
    phone_number: z
      .string()
      .meta({
        description:
          'Phone number to add to the business account. Accepts E.164 format or formatted numbers\nwith spaces, hyphens, and parentheses (e.g., +1234567890, +1 (631) 555-1000, +1-631-555-1000).\nThe phone number will be normalized and validated by the endpoint.\n',
        examples: ['+1234567890'],
      }),
  })
  .meta({ description: 'Request payload for adding a phone number to a business account' })

export type AddPhoneNumbersRequest = z.infer<typeof AddPhoneNumbersRequestSchema>

export const AddPhoneNumbersResponseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the preverified phone number entity that was created',
        examples: ['1234567890123456'],
      }),
  })
  .meta({ description: 'Response containing the ID of the successfully added phone number' })

export type AddPhoneNumbersResponse = z.infer<typeof AddPhoneNumbersResponseSchema>

export const PhoneNumberVerificationStatusSchema = z
  .enum(['VERIFIED', 'PENDING', 'FAILED', 'EXPIRED'])
  .meta({
    description: 'Current verification status of the pre-verified phone number',
    examples: ['VERIFIED'],
  })

export type PhoneNumberVerificationStatus = z.infer<typeof PhoneNumberVerificationStatusSchema>

export const PhoneNumberAvailabilityStatusSchema = z
  .enum(['AVAILABLE', 'IN_USE', 'RESERVED', 'UNAVAILABLE'])
  .meta({
    description: 'Current availability status of the pre-verified phone number',
    examples: ['AVAILABLE'],
  })

export type PhoneNumberAvailabilityStatus = z.infer<typeof PhoneNumberAvailabilityStatusSchema>

export const WhatsAppBusinessFeatureSchema = z
  .enum([
    'MESSAGING',
    'BUSINESS_PROFILE',
    'WEBHOOKS',
    'TEMPLATES',
    'ANALYTICS',
    'COMMERCE',
    'FLOWS',
  ])
  .meta({
    description: 'WhatsApp Business features supported by the phone number',
    examples: ['MESSAGING'],
  })

export type WhatsAppBusinessFeature = z.infer<typeof WhatsAppBusinessFeatureSchema>

export const PreVerifiedPhoneNumberSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the pre-verified phone number',
        examples: ['1234567890123456'],
      }),
    display_phone_number: z
      .string()
      .meta({
        description: 'Formatted display version of the phone number',
        examples: ['+1 (555) 123-4567'],
      }),
    country_prefix: z
      .int()
      .min(1)
      .max(999)
      .meta({ description: 'Country code prefix for the phone number', examples: [1] })
      .exactOptional(),
    verification_status: PhoneNumberVerificationStatusSchema,
    availability_status: PhoneNumberAvailabilityStatusSchema.exactOptional(),
    created_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the phone number was pre-verified',
        examples: ['2024-01-15T10:30:00Z'],
      })
      .exactOptional(),
    last_updated: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the phone number information was last updated',
        examples: ['2024-01-20T14:45:00Z'],
      })
      .exactOptional(),
    supported_features: z
      .array(WhatsAppBusinessFeatureSchema)
      .meta({
        description: 'List of WhatsApp Business features supported by this phone number',
        examples: [['MESSAGING', 'BUSINESS_PROFILE', 'WEBHOOKS']],
      })
      .exactOptional(),
    country_code: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .meta({
        description: 'ISO 3166-1 alpha-2 country code for the phone number',
        examples: ['US'],
      })
      .exactOptional(),
    region: z
      .string()
      .meta({
        description: 'Geographic region or area for the phone number',
        examples: ['North America'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Pre-verified phone number details and status information' })

export type PreVerifiedPhoneNumber = z.infer<typeof PreVerifiedPhoneNumberSchema>

export const PreVerifiedPhoneNumbersResponseSchema = z
  .object({
    data: z
      .array(PreVerifiedPhoneNumberSchema)
      .meta({ description: 'List of pre-verified phone numbers' }),
    paging: CursorPagingSchema.exactOptional(),
  })
  .meta({ description: 'Response containing list of pre-verified phone numbers' })

export type PreVerifiedPhoneNumbersResponse = z.infer<typeof PreVerifiedPhoneNumbersResponseSchema>

export const CursorPaging2Schema = z
  .object({
    cursors: z
      .object({
        before: z
          .string()
          .meta({
            description: 'Cursor pointing to the start of the page of data that has been returned',
            examples: ['QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVks4ZD0'],
          })
          .exactOptional(),
        after: z
          .string()
          .meta({
            description: 'Cursor pointing to the end of the page of data that has been returned',
            examples: ['QVFIUjJ5WjBpMGpJWXprYzVYaVhabW9PVks4ZD0'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description: 'Graph API endpoint URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/preverified_numbers?after=QVFIUjJ5WjBpMGpJWXprYzVYaVhabW9PVks4ZD0',
        ],
      })
      .exactOptional(),
    previous: z
      .string()
      .meta({
        description: 'Graph API endpoint URL for the previous page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/preverified_numbers?before=QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVks4ZD0',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Cursor-based pagination information' })

export type CursorPaging2 = z.infer<typeof CursorPaging2Schema>

export const AccountReviewStatusSchema = z
  .enum(['APPROVED', 'PENDING', 'REJECTED', 'RESTRICTED'])
  .meta({ description: 'Review status of the WhatsApp Business Account', examples: ['APPROVED'] })

export type AccountReviewStatus = z.infer<typeof AccountReviewStatusSchema>

export const OwnershipTypeSchema = z
  .enum(['SELF_OWNED', 'CLIENT_OWNED', 'AGENCY_OWNED'])
  .meta({
    description: 'Type of ownership for the WhatsApp Business Account',
    examples: ['CLIENT_OWNED'],
  })

export type OwnershipType = z.infer<typeof OwnershipTypeSchema>

export const SubscribedAppSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Application ID', examples: ['9876543210987654'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Application name', examples: ['WhatsApp Integration App'] })
      .exactOptional(),
  })
  .meta({ description: 'Application subscribed to the WABA' })

export type SubscribedApp = z.infer<typeof SubscribedAppSchema>

export const OnBehalfOfBusinessInfoSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Business ID', examples: ['5678901234567890'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Business name', examples: ['Partner Business Inc'] })
      .exactOptional(),
  })
  .meta({ description: 'Information about the business on whose behalf the WABA operates' })

export type OnBehalfOfBusinessInfo = z.infer<typeof OnBehalfOfBusinessInfoSchema>

export const BusinessScheduleSchema = z
  .object({
    day_of_week: z
      .enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'])
      .meta({ examples: ['MONDAY'] })
      .exactOptional(),
    open_time: z
      .string()
      .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
      .meta({ description: 'Opening time in HH:MM format', examples: ['09:00'] })
      .exactOptional(),
    close_time: z
      .string()
      .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
      .meta({ description: 'Closing time in HH:MM format', examples: ['17:00'] })
      .exactOptional(),
  })
  .meta({ description: 'Business hours schedule information' })

export type BusinessSchedule = z.infer<typeof BusinessScheduleSchema>

export const DCCConfigSchema = z
  .object({
    enabled: z
      .boolean()
      .meta({ description: 'Whether DCC is enabled', examples: [true] })
      .exactOptional(),
    policy_url: z
      .string()
      .meta({ description: 'URL to the DCC policy', examples: ['https://example.com/dcc-policy'] })
      .exactOptional(),
  })
  .meta({ description: 'Data and Content Control configuration' })

export type DCCConfig = z.infer<typeof DCCConfigSchema>

export const MessageTemplateSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Template ID', examples: ['template_123456'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Template name', examples: ['welcome_message'] })
      .exactOptional(),
    status: z
      .enum(['APPROVED', 'PENDING', 'REJECTED', 'DISABLED'])
      .meta({ examples: ['APPROVED'] })
      .exactOptional(),
  })
  .meta({ description: 'Message template information' })

export type MessageTemplate = z.infer<typeof MessageTemplateSchema>

export const PhoneNumberSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Phone number ID', examples: ['1234567890123456'] })
      .exactOptional(),
    display_phone_number: z
      .string()
      .meta({ description: 'Formatted phone number for display', examples: ['+1 (555) 123-4567'] })
      .exactOptional(),
    verified_name: z
      .string()
      .meta({
        description: 'Verified business name for the phone number',
        examples: ['Example Business'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Phone number associated with the WABA' })

export type PhoneNumber = z.infer<typeof PhoneNumberSchema>

export const WhatsAppBusinessAccountSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the WhatsApp Business Account',
        examples: ['1234567890123456'],
      }),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({
        description: 'Human-readable name of the WhatsApp Business Account',
        examples: ['My WhatsApp Business Account'],
      }),
    account_review_status: AccountReviewStatusSchema.exactOptional(),
    purchase_order_number: z
      .string()
      .meta({
        description: 'Purchase order number associated with the account',
        examples: ['PO-2023-001234'],
      })
      .exactOptional(),
    audiences: z
      .array(z.string())
      .meta({
        description: 'List of audience segments associated with the account',
        examples: [['customers', 'prospects']],
      })
      .exactOptional(),
    ownership_type: OwnershipTypeSchema.exactOptional(),
    subscribed_apps: z
      .array(SubscribedAppSchema)
      .meta({ description: 'List of applications subscribed to this WABA' })
      .exactOptional(),
    business_verification_status: BusinessVerificationStatusSchema.exactOptional(),
    country: z
      .string()
      .regex(/^[A-Z]{2}$/)
      .meta({ description: 'Country code where the WABA is registered', examples: ['US'] })
      .exactOptional(),
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .meta({ description: 'Currency code for the WABA', examples: ['USD'] })
      .exactOptional(),
    timezone_id: z
      .string()
      .meta({ description: 'Timezone identifier for the WABA', examples: ['1'] })
      .exactOptional(),
    on_behalf_of_business_info: OnBehalfOfBusinessInfoSchema.exactOptional(),
    schedules: z
      .array(BusinessScheduleSchema)
      .meta({ description: 'Business hours and scheduling information' })
      .exactOptional(),
    is_enabled_for_insights: z
      .boolean()
      .meta({ description: 'Whether insights are enabled for this WABA', examples: [true] })
      .exactOptional(),
    dcc_config: DCCConfigSchema.exactOptional(),
    message_templates: z
      .array(MessageTemplateSchema)
      .meta({ description: 'Message templates associated with the WABA' })
      .exactOptional(),
    phone_numbers: z
      .array(PhoneNumberSchema)
      .meta({ description: 'Phone numbers associated with the WABA' })
      .exactOptional(),
  })
  .meta({ description: 'WhatsApp Business Account details and configuration' })

export type WhatsAppBusinessAccount = z.infer<typeof WhatsAppBusinessAccountSchema>

export const BusinessVerificationStatus1Schema = z
  .enum(['VERIFIED', 'UNVERIFIED', 'PENDING', 'REJECTED'])
  .meta({
    description: 'Verification status of the business associated with the WABA',
    examples: ['VERIFIED'],
  })

export type BusinessVerificationStatus1 = z.infer<typeof BusinessVerificationStatus1Schema>

export const ClientWhatsAppBusinessAccountsResponseSchema = z
  .object({
    data: z
      .array(WhatsAppBusinessAccountSchema)
      .meta({ description: 'Array of client WhatsApp Business Accounts' })
      .exactOptional(),
    paging: CursorPagingSchema.exactOptional(),
  })
  .meta({ description: 'Response containing list of client WhatsApp Business Accounts' })

export type ClientWhatsAppBusinessAccountsResponse = z.infer<
  typeof ClientWhatsAppBusinessAccountsResponseSchema
>

export const CursorPaging3Schema = z
  .object({
    cursors: z
      .object({
        before: z
          .string()
          .meta({
            description: 'Cursor pointing to the start of the page of data',
            examples: ['QVFIUjNpUWpVWmRBd0Dn'],
          })
          .exactOptional(),
        after: z
          .string()
          .meta({
            description: 'Cursor pointing to the end of the page of data',
            examples: ['QVFIUjNpUWpVWmRBd0Rn'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    previous: z
      .string()
      .meta({
        description: 'URL for the previous page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/client_whatsapp_business_accounts?before=QVFIUjNpUWpVWmRBd0Dn',
        ],
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description: 'URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/client_whatsapp_business_accounts?after=QVFIUjNpUWpVWmRBd0Rn',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Cursor-based pagination information' })

export type CursorPaging3 = z.infer<typeof CursorPaging3Schema>

export const MMLiteOnboardingRequestSchema = z
  .object({
    request_id: z
      .string()
      .meta({
        description: 'Unique identifier for the MM Lite onboarding request',
        examples: ['1234567890123456'],
      }),
  })
  .meta({ description: 'MM Lite onboarding request details' })

export type MMLiteOnboardingRequest = z.infer<typeof MMLiteOnboardingRequestSchema>

export const WhatsAppBusinessAccount1Schema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the WhatsApp Business Account',
        examples: ['104996122399160'],
      }),
    name: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description: 'Human-readable name of the WhatsApp Business Account',
        examples: ['Lucky Shrub'],
      }),
    message_template_namespace: z
      .string()
      .meta({
        description: 'Namespace identifier for message templates associated with this account',
        examples: ['58e6d318_b627_4112_b9c7_2961197553ea'],
      }),
    timezone_id: z
      .string()
      .meta({
        description: 'Timezone identifier for the WhatsApp Business Account',
        examples: ['1'],
      }),
  })
  .meta({ description: 'WhatsApp Business Account owned by the business' })

export type WhatsAppBusinessAccount1 = z.infer<typeof WhatsAppBusinessAccount1Schema>

export const WhatsAppBusinessTypeSchema = z
  .enum(['ENTERPRISE', 'SMB'])
  .meta({ description: 'Type of WhatsApp Business Account', examples: ['ENTERPRISE'] })

export type WhatsAppBusinessType = z.infer<typeof WhatsAppBusinessTypeSchema>

export const WhatsAppBusinessAccountOnboardingFilterSchema = z
  .enum(['ONBOARDED', 'NOT_ONBOARDED', 'ALL'])
  .meta({ description: 'Filter for accounts based on onboarding status', examples: ['ONBOARDED'] })

export type WhatsAppBusinessAccountOnboardingFilter = z.infer<
  typeof WhatsAppBusinessAccountOnboardingFilterSchema
>

export const WhatsAppBusinessAccountsConnectionSchema = z
  .object({
    data: z
      .array(WhatsAppBusinessAccountSchema)
      .meta({ description: 'Array of owned WhatsApp Business Account records' }),
    paging: CursorPagingSchema.exactOptional(),
  })
  .meta({ description: 'Paginated collection of owned WhatsApp Business Accounts' })

export type WhatsAppBusinessAccountsConnection = z.infer<
  typeof WhatsAppBusinessAccountsConnectionSchema
>

export const CursorPaging4Schema = z
  .object({
    cursors: z
      .object({
        before: z
          .string()
          .meta({
            description: 'Cursor pointing to the start of the page of data that has been returned',
            examples: [
              'QVFIUnpPVXRnY3BPN19rTVItOG51T291YURjV3BaeXRXU29adDVreS04ekhSNl9YWTlfdmN3SHlyTEk1a2FRdnlWanBqM1FuQm1uZAHhfYl9UMTNCYjM3MWV3',
            ],
          })
          .exactOptional(),
        after: z
          .string()
          .meta({
            description: 'Cursor pointing to the end of the page of data that has been returned',
            examples: [
              'QVFIUjBrRUs5QVJuUDhDSmZARMlc2dXRYNXBmMjMtRUt3SmFlbk9PRk43azdiN1VQaW1HcnRkejFzZATNoNDdTdGVWMDhjamVvY25HWnI4WjIzX0hYSk40NHhB',
            ],
          })
          .exactOptional(),
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description: 'URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/owned_whatsapp_business_accounts?after=QVFIUjBrRUs5QVJuUDhDSmZARMlc2dXRYNXBmMjMtRUt3SmFlbk9PRk43azdiN1VQaW1HcnRkejFzZATNoNDdTdGVWMDhjamVvY25HWnI4WjIzX0hYSk40NHhB',
        ],
      })
      .exactOptional(),
    previous: z
      .string()
      .meta({
        description: 'URL for the previous page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/owned_whatsapp_business_accounts?before=QVFIUnpPVXRnY3BPN19rTVItOG51T291YURjV3BaeXRXU29adDVreS04ekhSNl9YWTlfdmN3SHlyTEk1a2FRdnlWanBqM1FuQm1uZAHhfYl9UMTNCYjM3MWV3',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Cursor-based pagination information' })

export type CursorPaging4 = z.infer<typeof CursorPaging4Schema>

export const PreVerifiedPhoneNumberShareRequestSchema = z
  .object({
    preverified_id: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description:
          'Unique identifier of the pre-verified phone number to be shared.\nMust be a valid phone number ID that the requesting business owns or has sharing rights to.\n',
        examples: ['1234567890123456'],
      }),
    partner_business_id: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description:
          'Business ID of the partner business that will receive access to the pre-verified phone number.\nMust be a valid business entity accessible to the requesting app.\n',
        examples: ['9876543210987654'],
      }),
  })
  .meta({
    description: 'Request payload for sharing a pre-verified phone number with another business',
  })

export type PreVerifiedPhoneNumberShareRequest = z.infer<
  typeof PreVerifiedPhoneNumberShareRequestSchema
>

export const PreVerifiedPhoneNumberPermissionSchema = z
  .enum(['MESSAGING', 'VIEW_DETAILS', 'MANAGE_SETTINGS', 'VIEW_ANALYTICS', 'MANAGE_WEBHOOKS'])
  .meta({
    description: 'Specific permissions that can be granted for shared pre-verified phone numbers',
    examples: ['MESSAGING'],
  })

export type PreVerifiedPhoneNumberPermission = z.infer<
  typeof PreVerifiedPhoneNumberPermissionSchema
>

export const PreVerifiedPhoneNumberShareResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates whether the sharing operation was successful',
        examples: [true],
      }),
  })
  .meta({
    description: 'Response containing details of the successful phone number sharing operation',
  })

export type PreVerifiedPhoneNumberShareResponse = z.infer<
  typeof PreVerifiedPhoneNumberShareResponseSchema
>

export const SharingStatusSchema = z
  .enum(['ACTIVE', 'PENDING', 'EXPIRED', 'REVOKED'])
  .meta({
    description: 'Current status of the phone number sharing relationship',
    examples: ['ACTIVE'],
  })

export type SharingStatus = z.infer<typeof SharingStatusSchema>

export const SharedPreVerifiedPhoneNumberSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the pre-verified phone number',
        examples: ['1234567890123456'],
      })
      .exactOptional(),
    display_phone_number: z
      .string()
      .meta({
        description: 'Formatted display version of the phone number',
        examples: ['+1 (555) 123-4567'],
      })
      .exactOptional(),
    country_prefix: z
      .int()
      .min(1)
      .max(999)
      .meta({ description: 'Country code prefix for the phone number', examples: [1] })
      .exactOptional(),
    verification_status: z
      .enum(['VERIFIED', 'PENDING', 'FAILED'])
      .meta({
        description: 'Current verification status of the phone number',
        examples: ['VERIFIED'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of the shared pre-verified phone number' })

export type SharedPreVerifiedPhoneNumber = z.infer<typeof SharedPreVerifiedPhoneNumberSchema>

export const BusinessSummarySchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique identifier for the business', examples: ['9876543210987654'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the business', examples: ['Partner Business Corp'] })
      .exactOptional(),
    verification_status: z
      .enum(['VERIFIED', 'UNVERIFIED', 'PENDING'])
      .meta({ description: 'Business verification status', examples: ['VERIFIED'] })
      .exactOptional(),
  })
  .meta({ description: 'Summary information about a business entity' })

export type BusinessSummary = z.infer<typeof BusinessSummarySchema>

export const BlockedUserSchema = z.object({
  messaging_product: z
    .string()
    .meta({ examples: ['whatsapp'] })
    .exactOptional(),
  wa_id: z
    .string()
    .meta({ examples: ['16505551234'] })
    .exactOptional(),
})

export type BlockedUser = z.infer<typeof BlockedUserSchema>

export const PaginationCursorsSchema = z.object({
  after: z
    .string()
    .meta({ examples: ['eyJvZAmZAzZAXQiOjAsInZAlcnNpb25JZACI6IjE3Mzc2Nzk2ODgzODM1ODQifQZDZD'] })
    .exactOptional(),
  before: z
    .string()
    .meta({ examples: ['eyJvZAmZAzZAXQiOjAsInZAlcnNpb25JZACI6IjE3Mzc2Nzk2ODgzODM1ODQifQZDZD'] })
    .exactOptional(),
})

export type PaginationCursors = z.infer<typeof PaginationCursorsSchema>

export const PagingSchema = z.object({ cursors: PaginationCursorsSchema.exactOptional() })

export type Paging = z.infer<typeof PagingSchema>

export const GetBlockedUsersDataSchema = z.object({
  data: z
    .array(BlockedUserSchema)
    .meta({ examples: [[{ messaging_product: 'whatsapp', wa_id: '16505551234' }]] })
    .exactOptional(),
  paging: PagingSchema.exactOptional(),
})

export type GetBlockedUsersData = z.infer<typeof GetBlockedUsersDataSchema>

export const BlockedUserOperationSchema = z.object({
  input: z
    .string()
    .meta({ examples: ['+16505551234'] })
    .exactOptional(),
  wa_id: z
    .string()
    .meta({ examples: ['16505551234'] })
    .exactOptional(),
})

export type BlockedUserOperation = z.infer<typeof BlockedUserOperationSchema>

export const BlockUsersResultSchema = z.object({
  added_users: z
    .array(BlockedUserOperationSchema)
    .meta({ examples: [[{ input: '+16505551234', wa_id: '16505551234' }]] })
    .exactOptional(),
})

export type BlockUsersResult = z.infer<typeof BlockUsersResultSchema>

export const UnblockUsersResultSchema = z.object({
  removed_users: z
    .array(BlockedUserOperationSchema)
    .meta({ examples: [[{ input: '+16505551234', wa_id: '16505551234' }]] })
    .exactOptional(),
})

export type UnblockUsersResult = z.infer<typeof UnblockUsersResultSchema>

export const BlockUsersDataSchema = z.object({
  block_users: BlockUsersResultSchema.exactOptional(),
  messaging_product: z
    .string()
    .meta({ examples: ['whatsapp'] })
    .exactOptional(),
})

export type BlockUsersData = z.infer<typeof BlockUsersDataSchema>

export const UnblockUsersDataSchema = z.object({
  block_users: UnblockUsersResultSchema.exactOptional(),
  messaging_product: z
    .string()
    .meta({ examples: ['whatsapp'] })
    .exactOptional(),
})

export type UnblockUsersData = z.infer<typeof UnblockUsersDataSchema>

export const CallPermissionCheckResponsePayloadSchema = z.object({
  messaging_product: z.string().meta({ description: 'Messaging product', examples: ['whatsapp'] }),
  permission: z
    .object({
      status: z
        .enum(['granted', 'pending', 'denied', 'expired'])
        .meta({
          description: 'Current permission status for calling this user',
          examples: ['granted'],
        }),
      expiration_time: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'Unix timestamp when the permission expires (if applicable)',
          examples: [1735689600],
        })
        .exactOptional(),
    })
    .meta({ description: 'Call permission details' }),
  actions: z
    .array(
      z.object({
        action_name: z
          .enum(['start_call', 'send_call_permission_request'])
          .meta({ description: 'Name of the action', examples: ['start_call'] }),
        can_perform_action: z
          .boolean()
          .meta({ description: 'Whether the business can perform this action', examples: [true] }),
        limits: z
          .array(
            z.object({
              time_period: z
                .string()
                .meta({ description: 'Time period for the limit', examples: ['24h'] }),
              current_usage: z.int().meta({ description: 'Current usage count', examples: [5] }),
              max_allowed: z.int().meta({ description: 'Maximum allowed usage', examples: [100] }),
              limit_expiration_time: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description: 'Unix timestamp when the limit resets',
                  examples: [1735689600],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Rate limits for this action' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Available actions and their restrictions' })
    .exactOptional(),
})

export type CallPermissionCheckResponsePayload = z.infer<
  typeof CallPermissionCheckResponsePayloadSchema
>

export const CallRequestPayloadSchema = z.object({
  messaging_product: z.string().meta({ description: 'Messaging product', examples: ['whatsapp'] }),
  to: z
    .string()
    .meta({ description: 'The number being called (callee)', examples: ['14085551234'] }),
  action: z
    .enum(['connect', 'pre_accept', 'accept', 'reject', 'terminate'])
    .meta({ description: 'The action being taken on the given call ID', examples: ['connect'] }),
  session: z
    .object({
      sdp_type: z
        .enum(['offer', 'answer'])
        .meta({
          description: 'SDP type - "offer" for connect action, "answer" for accept action',
          examples: ['offer'],
        }),
      sdp: z
        .string()
        .meta({
          description:
            'The SDP info of the device on the other end of the call. The SDP must be compliant with RFC 8866',
          examples: [
            'v=0\no=- 3626166318745852955 2 IN IP4 127.0.0.1\ns=-\nt=0 0\na=group:BUNDLE 0\na=extmap-allow-mixed\na=msid-semantic: WMS d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e\nm=audio 9 UDP/TLS/RTP/SAVPF 111 63 9 0 8 110 126\nc=IN IP4 0.0.0.0\na=rtcp:9 IN IP4 0.0.0.0\na=ice-ufrag:4g1c\na=ice-pwd:qY/Bb+jQzg5ICn6X4fhJQetk\na=ice-options:trickle\na=fingerprint:sha-256 35:47:24:24:9F:93:C4:3E:DB:37:7F:BB:ED:F8:20:B5:AD:AC:DC:35:C2:7D:67:EE:6C:35:54:DF:A6:00:5C:4A\na=setup:actpass\na=mid:0\na=extmap:1 urn:ietf:params:rtp-hdrext:ssrc-audio-level\na=extmap:2 http://www.webrtc.org/experiments/rtp-hdrext/abs-send-time\na=extmap:3 http://www.ietf.org/id/draft-holmer-rmcat-transport-wide-cc-extensions-01\na=extmap:4 urn:ietf:params:rtp-hdrext:sdes:mid\na=sendrecv\na=msid:d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e 5b4d3d96-ea9b-44a8-87e6-11a1ad21a3bc\na=rtcp-mux\na=rtpmap:111 opus/48000/2\na=rtcp-fb:111 transport-cc\na=fmtp:111 minptime=10;useinbandfec=1\na=rtpmap:63 red/48000/2\na=fmtp:63 111/111\na=rtpmap:9 G722/8000\na=rtpmap:0 PCMU/8000\na=rtpmap:8 PCMA/8000\na=rtpmap:110 telephone-event/48000\na=rtpmap:126 telephone-event/8000\na=ssrc:2220762577 cname:w/zwpg3jXNiTFTdZ\na=ssrc:2220762577 msid:d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e 5b4d3d96-ea9b-44a8-87e6-11a1ad21a3bc\n',
          ],
        }),
    })
    .meta({
      description: 'Contains the session description protocol (SDP) type and description language',
    })
    .exactOptional(),
  biz_opaque_callback_data: z
    .string()
    .max(512)
    .meta({
      description:
        'An arbitrary string you can pass in that is useful for tracking and logging purposes. Any app subscribed to the "calls" webhook field on your WhatsApp Business Account can receive this string, as it is included in the calls object within the subsequent Call Terminate Webhook payload. Cloud API does not process this field. Maximum 512 characters\n',
      examples: ['0fS5cePMok'],
    })
    .exactOptional(),
})

export type CallRequestPayload = z.infer<typeof CallRequestPayloadSchema>

export const CallTerminateRequestPayloadSchema = z.object({
  messaging_product: z.string().meta({ description: 'Messaging product', examples: ['whatsapp'] }),
  call_id: z
    .string()
    .meta({
      description: 'The WhatsApp call ID',
      examples: ['wacid.HBgLMTIxODU1NTI4MjgVAgARGCAyODRQIAFRoA'],
    }),
  action: z
    .literal('terminate')
    .meta({ description: 'Action to terminate the call', examples: ['terminate'] }),
})

export type CallTerminateRequestPayload = z.infer<typeof CallTerminateRequestPayloadSchema>

export const CallResponsePayloadSchema = z.object({
  messaging_product: z
    .string()
    .meta({ examples: ['whatsapp'] })
    .exactOptional(),
  calls: z
    .array(
      z.object({
        id: z
          .string()
          .meta({ examples: ['wacid.ABGGFjFVU2AfAgo6V'] })
          .exactOptional(),
      }),
    )
    .meta({ examples: [[{ id: 'wacid.ABGGFjFVU2AfAgo6V' }]] })
    .exactOptional(),
})

export type CallResponsePayload = z.infer<typeof CallResponsePayloadSchema>

export const CallTerminateResponsePayloadSchema = z.object({
  success: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
})

export type CallTerminateResponsePayload = z.infer<typeof CallTerminateResponsePayloadSchema>

export const ErrorObjectSchema = z.object({
  message: z.string().meta({ description: 'Human-readable description of the error' }),
  type: z.string().meta({ description: 'Error type classification' }),
  code: z.int().meta({ description: 'Numeric error code' }),
})

export type ErrorObject = z.infer<typeof ErrorObjectSchema>

export const ErrorResponseSchema = z.object({ error: ErrorObjectSchema })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const ErrorObject1Schema = ErrorObjectSchema

export type ErrorObject1 = z.infer<typeof ErrorObject1Schema>

export const ErrorResponse1Schema = ErrorResponseSchema

export type ErrorResponse1 = z.infer<typeof ErrorResponse1Schema>

export const PagingInfoSchema = z.object({
  cursors: z
    .object({
      before: z.string().meta({ description: 'Before cursor' }).exactOptional(),
      after: z.string().meta({ description: 'After cursor' }).exactOptional(),
    })
    .exactOptional(),
  previous: z.string().meta({ description: 'Previous page URL' }).exactOptional(),
  next: z.string().meta({ description: 'Next page URL' }).exactOptional(),
})

export type PagingInfo = z.infer<typeof PagingInfoSchema>

export const LanguageObjectSchema = z.object({
  policy: z
    .literal('deterministic')
    .meta({
      description: 'The language policy the message should follow.',
      examples: ['deterministic'],
    }),
  code: z
    .string()
    .meta({
      description: 'The code of the language or locale to use (e.g., `"en"`, `"en_US"`).',
      examples: ['en_US'],
    }),
})

export type LanguageObject = z.infer<typeof LanguageObjectSchema>

export const TemplateComponentSchema = z.object({
  type: z.enum(['header', 'body', 'button']).meta({ description: 'Describes the component type.' }),
  sub_type: z
    .enum(['quick_reply', 'url', 'catalog'])
    .meta({
      description:
        'Required when `type=button`. Not used for other types. Type of button to create.',
    })
    .exactOptional(),
  parameters: z
    .array(z.any())
    .meta({ description: 'Array of parameter objects with the content of the message.' })
    .exactOptional(),
  index: z
    .string()
    .regex(/^[2-6, 11-14]$/)
    .meta({
      description:
        'Required when `type=button`. Not used for other types. Position index of the button (0-9).',
      examples: ['0'],
    })
    .exactOptional(),
})

export type TemplateComponent = z.infer<typeof TemplateComponentSchema>

export const TemplateObjectSchema = z.object({
  name: z.string().meta({ description: 'Name of the template.', examples: ['TEMPLATE_NAME'] }),
  language: LanguageObjectSchema.meta({
    description:
      'Contains a `language` object. Specifies the language the template may be rendered in',
  }),
  components: z
    .array(TemplateComponentSchema)
    .meta({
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
    })
    .exactOptional(),
})

export type TemplateObject = z.infer<typeof TemplateObjectSchema>

export const ParameterObjectSchema = z.object({
  type: z
    .enum(['currency', 'date_time', 'document', 'image', 'text', 'video'])
    .meta({
      description:
        'Describes the parameter type. For text-based templates, only `"currency"`, `"date_time"`, and `"text"` are supported.',
    }),
})

export type ParameterObject = z.infer<typeof ParameterObjectSchema>

export const HeaderComponentSchema = z.intersection(
  TemplateComponentSchema,
  z.object({
    type: z.literal('header').exactOptional(),
    parameters: z
      .array(ParameterObjectSchema)
      .min(1)
      .meta({
        description:
          'Parameters for the header component, which can be `image`, `video`, `document`, or `text`. [15, 16]',
        examples: [[{ type: 'image', image: { link: 'http(s)://example.com/header_image.jpg' } }]],
      })
      .exactOptional(),
  }),
)

export type HeaderComponent = z.infer<typeof HeaderComponentSchema>

export const BodyComponentSchema = z.intersection(
  TemplateComponentSchema,
  z.object({
    type: z.literal('body').exactOptional(),
    parameters: z
      .array(ParameterObjectSchema)
      .meta({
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
      })
      .exactOptional(),
  }),
)

export type BodyComponent = z.infer<typeof BodyComponentSchema>

export const ButtonParameterObjectSchema = z.object({
  type: z
    .enum(['payload', 'text'])
    .meta({ description: 'Indicates the type of parameter for the button.' }),
})

export type ButtonParameterObject = z.infer<typeof ButtonParameterObjectSchema>

export const ButtonComponentSchema = z.intersection(
  TemplateComponentSchema,
  z.object({
    type: z.literal('button').exactOptional(),
    sub_type: z.enum(['quick_reply', 'url', 'catalog']),
    index: z.string().regex(/^[2-6, 11-14]$/),
    parameters: z
      .array(ButtonParameterObjectSchema)
      .min(1)
      .meta({
        description:
          'Parameters for the button component, which are `payload` for quick reply or `text` for URL buttons.',
        examples: [[{ type: 'payload', payload: 'VIEW_DETAILS_BUTTON_CLICK' }]],
      }),
  }),
)

export type ButtonComponent = z.infer<typeof ButtonComponentSchema>

export const TextParameterSchema = z.intersection(
  ParameterObjectSchema,
  z.object({
    type: z.literal('text').exactOptional(),
    text: z.string().max(32768).meta({ description: "The message's text." }),
  }),
)

export type TextParameter = z.infer<typeof TextParameterSchema>

export const CurrencyObjectSchema = z.object({
  fallback_value: z
    .string()
    .meta({ description: 'Default text if localization fails.', examples: ['USD $100.00'] }),
  code: z
    .string()
    .meta({ description: 'Currency code as defined in ISO 4217.', examples: ['USD'] }),
  amount_1000: z
    .int32()
    .meta({
      description: 'Amount multiplied by 1000 (e.g., 100000 for $100.00).',
      examples: [100000],
    }),
})

export type CurrencyObject = z.infer<typeof CurrencyObjectSchema>

export const CurrencyParameterSchema = z.intersection(
  ParameterObjectSchema,
  z.object({ type: z.literal('currency').exactOptional(), currency: CurrencyObjectSchema }),
)

export type CurrencyParameter = z.infer<typeof CurrencyParameterSchema>

export const DateTimeObjectSchema = z.object({
  fallback_value: z
    .string()
    .meta({
      description: 'Default text. For Cloud API, this fallback value is always used.',
      examples: ['December 25, 2024'],
    }),
})

export type DateTimeObject = z.infer<typeof DateTimeObjectSchema>

export const DateTimeParameterSchema = z.intersection(
  ParameterObjectSchema,
  z.object({ type: z.literal('date_time').exactOptional(), date_time: DateTimeObjectSchema }),
)

export type DateTimeParameter = z.infer<typeof DateTimeParameterSchema>

export const MediaObjectSchema = z
  .xor([
    z.object({
      id: z
        .string()
        .meta({
          description: 'The media object ID. **Required when `link` is not used.**',
          examples: ['MEDIA_OBJECT_ID'],
        }),
    }),
    z.object({
      link: z
        .url()
        .meta({
          description: 'The protocol and URL of the media to be sent (HTTP/HTTPS only).',
          examples: ['http(s)://example.com/media.mp4'],
        }),
    }),
  ])
  .meta({ description: 'A media object. Either `id` or `link` is required.' })

export type MediaObject = z.infer<typeof MediaObjectSchema>

export const DocumentParameterSchema = z.intersection(
  ParameterObjectSchema,
  z.object({
    type: z.literal('document').exactOptional(),
    document: MediaObjectSchema.meta({
      description:
        'Only PDF documents are supported for media-based message templates. Captions not supported.',
    }),
  }),
)

export type DocumentParameter = z.infer<typeof DocumentParameterSchema>

export const ImageParameterSchema = z.intersection(
  ParameterObjectSchema,
  z.object({
    type: z.literal('image').exactOptional(),
    image: MediaObjectSchema.meta({
      description: 'A media object of type image. Captions not supported. [15]',
    }),
  }),
)

export type ImageParameter = z.infer<typeof ImageParameterSchema>

export const VideoParameterSchema = z.intersection(
  ParameterObjectSchema,
  z.object({
    type: z.literal('video').exactOptional(),
    video: MediaObjectSchema.meta({
      description: 'A media object of type video. Captions not supported. [16]',
    }),
  }),
)

export type VideoParameter = z.infer<typeof VideoParameterSchema>

export const ButtonPayloadParameterSchema = z.intersection(
  ButtonParameterObjectSchema,
  z.object({
    type: z.literal('payload').exactOptional(),
    payload: z
      .string()
      .meta({
        description:
          'Developer-defined payload that is returned when the quick reply button is clicked.',
        examples: ['USER_CLICKED_OPTION_A'],
      }),
  }),
)

export type ButtonPayloadParameter = z.infer<typeof ButtonPayloadParameterSchema>

export const ButtonTextParameterSchema = z.intersection(
  ButtonParameterObjectSchema,
  z.object({
    type: z.literal('text').exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Developer-provided suffix that is appended to the predefined prefix URL in the template.',
        examples: ['product-details-123'],
      }),
  }),
)

export type ButtonTextParameter = z.infer<typeof ButtonTextParameterSchema>

export const MarketingMessageRequestPayloadSchema = z.strictObject({
  messaging_product: z
    .literal('whatsapp')
    .meta({ description: 'Messaging service used. Must be "whatsapp"', examples: ['whatsapp'] }),
  recipient_type: z
    .literal('individual')
    .meta({ description: 'Type of recipient. Must be "individual"', examples: ['individual'] }),
  to: z
    .string()
    .meta({
      description: 'WhatsApp ID or phone number of the message recipient',
      examples: ['16315552222'],
    }),
  type: z
    .literal('template')
    .meta({ description: 'Type of message. Must be "template" for marketing messages' }),
  template: TemplateObjectSchema,
  product_policy: z
    .enum(['CLOUD_API_FALLBACK', 'STRICT'])
    .meta({ description: 'Optional product policy setting', examples: ['CLOUD_API_FALLBACK'] })
    .exactOptional(),
  message_activity_sharing: z
    .boolean()
    .meta({ description: 'Optional flag to control message activity sharing', examples: [true] })
    .exactOptional(),
})

export type MarketingMessageRequestPayload = z.infer<typeof MarketingMessageRequestPayloadSchema>

export const MessageStatusSchema = z
  .enum(['accepted', 'held_for_quality_assessment', 'paused'])
  .meta({
    description:
      'The status of a WhatsApp message:\n- `accepted`: The message has been accepted by WhatsApp and is being processed\n- `held_for_quality_assessment`: The message is being held for quality assessment before delivery\n- `paused`: The message delivery has been paused\n',
  })

export type MessageStatus = z.infer<typeof MessageStatusSchema>

export const MarketingMessageResponsePayloadSchema = z.object({
  contacts: z
    .array(
      z.object({
        input: z
          .string()
          .meta({ examples: ['16315552222'] })
          .exactOptional(),
        wa_id: z
          .string()
          .meta({ examples: ['16315552222'] })
          .exactOptional(),
      }),
    )
    .meta({ examples: [[{ input: '16315552222', wa_id: '16315552222' }]] })
    .exactOptional(),
  messages: z
    .array(
      z.object({
        id: z
          .string()
          .meta({ examples: ['wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww'] })
          .exactOptional(),
        message_status: MessageStatusSchema.exactOptional(),
      }),
    )
    .meta({ examples: [[{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww', message_status: 'accepted' }]] })
    .exactOptional(),
  messaging_product: z
    .string()
    .meta({ examples: ['whatsapp'] })
    .exactOptional(),
})

export type MarketingMessageResponsePayload = z.infer<typeof MarketingMessageResponsePayloadSchema>

export const MessageContextSchema = z
  .object({
    message_id: z
      .string()
      .meta({
        description: 'The ID of the message to which this message is a reply.',
        examples: ['wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Context information for replying to a message' })

export type MessageContext = z.infer<typeof MessageContextSchema>

export const BaseMessagePropertiesSchema = z
  .object({
    messaging_product: z.string().meta({ examples: ['whatsapp'] }),
    recipient_type: z
      .enum(['individual', 'group'])
      .meta({ description: 'The type of recipient.', examples: ['individual'] }),
    to: z
      .string()
      .meta({
        description:
          "The recipient's phone number for individual messages, and group-id for group message.",
        examples: ['19505550005'],
      }),
    type: z.string().meta({ description: 'The type of message' }),
    context: MessageContextSchema.exactOptional(),
  })
  .meta({ description: 'Common properties shared by all message types' })

export type BaseMessageProperties = z.infer<typeof BaseMessagePropertiesSchema>

export const MediaObject1Schema = z
  .xor([
    z.strictObject({
      id: z
        .string()
        .meta({
          description: 'The media object ID. **Required when `link` is not used.**',
          examples: ['MEDIA_OBJECT_ID'],
        }),
      caption: z
        .string()
        .max(1024)
        .meta({ description: 'Optional caption for the media' })
        .exactOptional(),
    }),
    z.strictObject({
      link: z
        .url()
        .meta({
          description: 'The protocol and URL of the media to be sent (HTTP/HTTPS only).',
          examples: ['http(s)://example.com/media.mp4'],
        }),
      caption: z
        .string()
        .max(1024)
        .meta({ description: 'Optional caption for the media' })
        .exactOptional(),
    }),
  ])
  .meta({ description: 'A media object. Either `id` or `link` is required.' })

export type MediaObject1 = z.infer<typeof MediaObject1Schema>

export const TextMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z.strictObject({
    type: z.literal('text').exactOptional(),
    text: z.strictObject({
      body: z
        .string()
        .meta({ description: 'The text of the message.', examples: ['Hello World!'] })
        .exactOptional(),
      preview_url: z.boolean().exactOptional(),
    }),
  }),
)

export type TextMessage = z.infer<typeof TextMessageSchema>

export const AudioMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z.strictObject({ type: z.literal('audio').exactOptional(), audio: MediaObjectSchema }),
)

export type AudioMessage = z.infer<typeof AudioMessageSchema>

export const DocumentMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z.strictObject({ type: z.literal('document').exactOptional(), document: MediaObjectSchema }),
)

export type DocumentMessage = z.infer<typeof DocumentMessageSchema>

export const ImageMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z.strictObject({ type: z.literal('image').exactOptional(), image: MediaObjectSchema }),
)

export type ImageMessage = z.infer<typeof ImageMessageSchema>

export const LocationMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z.strictObject({
    type: z.literal('location').exactOptional(),
    location: z.strictObject({
      address: z
        .string()
        .meta({
          description: 'The address of the location.',
          examples: ['1 Hacker Way, Menlo Park, CA 94025'],
        })
        .exactOptional(),
      latitude: z
        .string()
        .meta({ description: 'The latitude of the location.', examples: [37.4847] })
        .exactOptional(),
      longitude: z
        .string()
        .meta({ description: 'The longitude of the location.', examples: [-122.1486] })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'The name of the location.', examples: ['Meta HQ'] })
        .exactOptional(),
    }),
  }),
)

export type LocationMessage = z.infer<typeof LocationMessageSchema>

export const VideoMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z.strictObject({ type: z.literal('video').exactOptional(), video: MediaObjectSchema }),
)

export type VideoMessage = z.infer<typeof VideoMessageSchema>

export const StickerMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z.strictObject({
    type: z.literal('sticker').exactOptional(),
    sticker: z.xor([
      z.strictObject({ id: z.string().meta({ description: 'The ID of the sticker.' }) }),
      z.strictObject({ link: z.string().meta({ description: 'The URL of the sticker.' }) }),
    ]),
  }),
)

export type StickerMessage = z.infer<typeof StickerMessageSchema>

export const ReactionMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z.strictObject({
    type: z.literal('reaction').exactOptional(),
    reaction: z.strictObject({
      emoji: z.string().meta({ description: 'emoji' }).exactOptional(),
      message_id: z.string().meta({ description: 'reacted message-id' }).exactOptional(),
    }),
  }),
)

export type ReactionMessage = z.infer<typeof ReactionMessageSchema>

export const HeaderObjectSchema = z
  .object({
    type: z.enum(['text', 'video', 'image', 'document']).meta({ description: 'The header type.' }),
    text: z
      .string()
      .max(60)
      .meta({
        description:
          "Text for the header. Required if 'type' is 'text'. Emojis supported, no markdown.",
      })
      .exactOptional(),
    sub_text: z
      .string()
      .max(60)
      .meta({ description: 'Optional sub-text for the header. Emojis supported, no markdown.' })
      .exactOptional(),
    document: MediaObjectSchema.meta({
      description: "Contains the media object for this document. Required if 'type' is 'document'.",
    }).exactOptional(),
    image: MediaObjectSchema.meta({
      description: "Contains the media object for this image. Required if 'type' is 'image'.",
    }).exactOptional(),
    video: MediaObjectSchema.meta({
      description: "Contains the media object for this video. Required if 'type' is 'video'.",
    }).exactOptional(),
  })
  .meta({
    description:
      "Header content displayed on top of a message. Required for 'product_list' type. Cannot be set for 'product' type.",
  })

export type HeaderObject = z.infer<typeof HeaderObjectSchema>

export const BodyObjectSchema = z
  .object({
    text: z
      .string()
      .max(1024)
      .meta({ description: 'The content of the message body. Emojis and markdown are supported.' }),
  })
  .meta({
    description:
      "An object with the body of the message. Optional for 'product' type, required for other interactive message types.",
  })

export type BodyObject = z.infer<typeof BodyObjectSchema>

export const FooterObjectSchema = z
  .object({
    text: z
      .string()
      .max(60)
      .meta({ description: 'The footer content. Emojis, markdown, and links are supported.' }),
  })
  .meta({ description: 'An object with the footer of the message. Optional.' })

export type FooterObject = z.infer<typeof FooterObjectSchema>

export const SectionObjectSchema = z
  .object({
    title: z
      .string()
      .max(24)
      .meta({
        description:
          'Title of the section. Required if the message has more than one section. Max 24 characters.',
      })
      .exactOptional(),
    product_items: z
      .array(
        z.object({
          product_retailer_id: z
            .string()
            .meta({ description: 'Unique identifier of the product in a catalog.' }),
        }),
      )
      .min(1)
      .max(30)
      .meta({ description: 'Array of product objects.' })
      .exactOptional(),
    rows: z
      .array(
        z.object({
          id: z.string().max(200).meta({ description: 'Unique row identifier.' }),
          title: z.string().max(24).meta({ description: 'Row title.' }),
          description: z
            .string()
            .max(72)
            .meta({ description: 'Optional row description.' })
            .exactOptional(),
        }),
      )
      .max(10)
      .meta({ description: 'Contains a list of rows.' })
      .exactOptional(),
  })
  .meta({ description: 'A section object, used in List Messages and Multi-Product Messages.' })

export type SectionObject = z.infer<typeof SectionObjectSchema>

export const ActionObjectSchema = z
  .xor([
    z.object({
      button: z
        .string()
        .max(20)
        .meta({
          description:
            'Button content for List Messages. Cannot be empty, must be unique. Emojis supported, no markdown.',
        }),
      sections: z
        .array(SectionObjectSchema)
        .min(1)
        .max(10)
        .meta({ description: 'Array of section objects.' }),
    }),
    z.object({
      buttons: z
        .array(
          z.object({
            type: z
              .literal('reply')
              .meta({ description: 'Only supported type is "reply" for Reply Button.' }),
            reply: z.object({
              id: z
                .string()
                .max(256)
                .meta({
                  description: 'Unique identifier for your button. No leading/trailing spaces.',
                }),
              title: z
                .string()
                .max(20)
                .meta({
                  description:
                    'Button title. Cannot be empty, must be unique. Emojis supported, no markdown.',
                }),
            }),
          }),
        )
        .min(1)
        .max(3)
        .meta({ description: 'Array of button objects.' }),
    }),
    z.object({
      catalog_id: z
        .string()
        .meta({
          description:
            'Unique identifier of the Facebook catalog linked to your WhatsApp Business Account.',
        }),
      product_retailer_id: z
        .string()
        .meta({
          description:
            'Unique identifier of the product in a catalog. Required for Single Product Messages.',
        })
        .exactOptional(),
      sections: z
        .array(SectionObjectSchema)
        .min(1)
        .max(10)
        .meta({ description: 'Array of section objects.' })
        .exactOptional(),
    }),
    z.object({
      name: z.literal('catalog_message'),
      parameters: z.object({
        thumbnail_product_retailer_id: z
          .string()
          .meta({ description: 'Product retailer ID for the thumbnail.' }),
      }),
    }),
    z.object({ name: z.literal('flow'), parameters: z.xor([z.any(), z.any()]) }),
    z.object({ name: z.literal('call_permission_request') }),
  ])
  .meta({
    description:
      'Action you want the user to perform after reading the message. Its structure varies by interactive message type.',
  })

export type ActionObject = z.infer<typeof ActionObjectSchema>

export const InteractiveObjectSchema = z
  .object({
    type: z
      .enum([
        'button',
        'call_permission_request',
        'catalog_message',
        'list',
        'product',
        'product_list',
        'flow',
      ])
      .meta({ description: 'The type of interactive message to send.' }),
    header: HeaderObjectSchema.exactOptional(),
    body: BodyObjectSchema.exactOptional(),
    footer: FooterObjectSchema.exactOptional(),
    action: ActionObjectSchema,
  })
  .meta({ description: 'An object containing the content for an interactive message.' })

export type InteractiveObject = z.infer<typeof InteractiveObjectSchema>

export const InteractiveMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z.strictObject({
    type: z.literal('interactive').exactOptional(),
    interactive: InteractiveObjectSchema,
  }),
)

export type InteractiveMessage = z.infer<typeof InteractiveMessageSchema>

export const TemplateMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z.object({ type: z.literal('template').exactOptional(), template: TemplateObjectSchema }),
)

export type TemplateMessage = z.infer<typeof TemplateMessageSchema>

export const AddressObjectSchema = z.strictObject({
  city: z
    .string()
    .meta({ description: 'City name', examples: ['Menlo Park'] })
    .exactOptional(),
  country: z
    .string()
    .meta({ description: 'Full country name', examples: ['United States'] })
    .exactOptional(),
  country_code: z
    .string()
    .meta({ description: 'Two-letter ISO country code', examples: ['us'] })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'State abbreviation', examples: ['CA'] })
    .exactOptional(),
  street: z
    .string()
    .meta({ description: 'Street address', examples: ['1 Hacker Way'] })
    .exactOptional(),
  type: z.enum(['HOME', 'WORK']).meta({ description: 'Address type' }).exactOptional(),
  zip: z
    .string()
    .meta({ description: 'ZIP code', examples: ['94025'] })
    .exactOptional(),
})

export type AddressObject = z.infer<typeof AddressObjectSchema>

export const EmailObjectSchema = z.strictObject({
  email: z.email().meta({ description: 'Email address', examples: ['test@fb.com'] }),
  type: z.enum(['HOME', 'WORK']).meta({ description: 'Email type' }).exactOptional(),
})

export type EmailObject = z.infer<typeof EmailObjectSchema>

export const NameObjectSchema = z.strictObject({
  first_name: z
    .string()
    .meta({ description: 'First name', examples: ['John'] })
    .exactOptional(),
  formatted_name: z
    .string()
    .meta({ description: 'Formatted full name', examples: ['John Smith'] })
    .exactOptional(),
  last_name: z
    .string()
    .meta({ description: 'Last name', examples: ['Smith'] })
    .exactOptional(),
  middle_name: z
    .string()
    .meta({ description: 'Middle name', examples: ['D.'] })
    .exactOptional(),
  prefix: z
    .string()
    .meta({ description: 'Name prefix', examples: ['Dr'] })
    .exactOptional(),
  suffix: z
    .string()
    .meta({ description: 'Name suffix', examples: ['Jr'] })
    .exactOptional(),
})

export type NameObject = z.infer<typeof NameObjectSchema>

export const OrganizationObjectSchema = z.strictObject({
  company: z
    .string()
    .meta({ description: 'Company name', examples: ['WhatsApp'] })
    .exactOptional(),
  department: z
    .string()
    .meta({ description: 'Department name', examples: ['Design'] })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'Job title', examples: ['Manager'] })
    .exactOptional(),
})

export type OrganizationObject = z.infer<typeof OrganizationObjectSchema>

export const PhoneObjectSchema = z.strictObject({
  phone: z.string().meta({ description: 'Phone number', examples: ['+1 (650) 555-1234'] }),
  type: z.enum(['HOME', 'WORK']).meta({ description: 'Phone type' }).exactOptional(),
  wa_id: z
    .string()
    .meta({ description: 'WhatsApp ID', examples: ['16505551234'] })
    .exactOptional(),
})

export type PhoneObject = z.infer<typeof PhoneObjectSchema>

export const UrlObjectSchema = z.strictObject({
  type: z.enum(['HOME', 'WORK']).meta({ description: 'URL type' }).exactOptional(),
  url: z.url().meta({ description: 'URL', examples: ['https://www.facebook.com'] }),
})

export type UrlObject = z.infer<typeof UrlObjectSchema>

export const ContactObjectSchema = z.strictObject({
  addresses: z
    .array(AddressObjectSchema)
    .meta({ description: 'Full contact address(es)' })
    .exactOptional(),
  birthday: z.iso
    .date()
    .meta({ description: 'Date of birth (YYYY-MM-DD format)', examples: ['2012-08-18'] })
    .exactOptional(),
  emails: z
    .array(EmailObjectSchema)
    .meta({ description: 'Contact email address(es)' })
    .exactOptional(),
  name: NameObjectSchema.meta({ description: 'Contact name object' }).exactOptional(),
  org: OrganizationObjectSchema.meta({
    description: 'Contact organization information',
  }).exactOptional(),
  phones: z
    .array(PhoneObjectSchema)
    .meta({ description: 'Contact phone number(s)' })
    .exactOptional(),
  urls: z.array(UrlObjectSchema).meta({ description: 'Contact URL(s)' }).exactOptional(),
})

export type ContactObject = z.infer<typeof ContactObjectSchema>

export const ContactsMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z.strictObject({
    type: z.literal('contacts').exactOptional(),
    contacts: z.array(ContactObjectSchema).min(1).max(5),
  }),
)

export type ContactsMessage = z.infer<typeof ContactsMessageSchema>

export const MessageSchema = z.xor([
  z.intersection(TextMessageSchema, z.object({ type: z.literal('text') })),
  z.intersection(AudioMessageSchema, z.object({ type: z.literal('audio') })),
  z.intersection(DocumentMessageSchema, z.object({ type: z.literal('document') })),
  z.intersection(ImageMessageSchema, z.object({ type: z.literal('image') })),
  z.intersection(LocationMessageSchema, z.object({ type: z.literal('location') })),
  z.intersection(VideoMessageSchema, z.object({ type: z.literal('video') })),
  z.intersection(StickerMessageSchema, z.object({ type: z.literal('sticker') })),
  z.intersection(ReactionMessageSchema, z.object({ type: z.literal('reaction') })),
  z.intersection(InteractiveMessageSchema, z.object({ type: z.literal('interactive') })),
  z.intersection(TemplateMessageSchema, z.object({ type: z.literal('template') })),
  z.intersection(ContactsMessageSchema, z.object({ type: z.literal('contacts') })),
])

export type Message = z.infer<typeof MessageSchema>

export const MessageResponsePayloadSchema = z.object({
  contacts: z
    .array(
      z.object({
        input: z
          .string()
          .meta({ examples: ['48XXXXXXXXX'] })
          .exactOptional(),
        wa_id: z
          .string()
          .meta({ examples: ['48XXXXXXXXX '] })
          .exactOptional(),
      }),
    )
    .meta({ examples: [[{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }]] })
    .exactOptional(),
  messages: z
    .array(
      z.object({
        id: z
          .string()
          .meta({ examples: ['wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww'] })
          .exactOptional(),
        message_status: MessageStatusSchema.exactOptional(),
      }),
    )
    .meta({ examples: [[{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww', message_status: 'accepted' }]] })
    .exactOptional(),
  messaging_product: z
    .string()
    .meta({ examples: ['whatsapp'] })
    .exactOptional(),
})

export type MessageResponsePayload = z.infer<typeof MessageResponsePayloadSchema>

export const MarkMessageRequestPayloadSchema = z.object({
  message_id: z.string().meta({ examples: ['wamid.234123'] }),
  messaging_product: z.string().meta({ examples: ['whatsapp'] }),
  status: z.string().meta({ examples: ['read'] }),
})

export type MarkMessageRequestPayload = z.infer<typeof MarkMessageRequestPayloadSchema>

export const MarkMessageResponsePayloadSchema = z.object({
  success: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
})

export type MarkMessageResponsePayload = z.infer<typeof MarkMessageResponsePayloadSchema>

export const QrCodeDetailsSchema = z
  .object({
    code: z
      .string()
      .regex(/^[A-Z2-7]{14}$/)
      .meta({
        description: 'Unique 14-character QR code identifier',
        examples: ['ANED2T5QRU7HG1'],
      }),
    prefilled_message: z
      .string()
      .meta({
        description: 'Pre-filled message text that appears in customer chat',
        examples: ["Hi! I'm interested in your products. Can you help me?"],
      }),
    deep_link_url: z
      .url()
      .meta({
        description: 'WhatsApp deep link URL for direct conversation initiation',
        examples: ['https://wa.me/message/ANED2T5QRU7HG1'],
      }),
    creation_time: z
      .int()
      .meta({
        description: 'Unix timestamp when QR code was created (first-party apps only)',
        examples: [1672531200],
      })
      .exactOptional(),
    qr_image_url: z
      .url()
      .meta({
        description: 'QR code image download URL (when format specified in fields)',
        examples: [
          'https://scontent-iad3-1.xx.fbcdn.net/m1/v/t6/An-H7T8OyTqO07lcRGHlKteuPMKDnx07nua3dGb4i560bVxDscweOV4KoKD_4wCDFoHR_C5LyVjxQISKPxwora1bbFhUEo2nA19ZPLBUVoQSmV12l1x-nuu312jKty-5rmojmde_a0g?ccb=10-5&oh=00_AfASq_vjojFza_9A-HDeRgHM3wZ8yjNprpYBjNKOn8RkSg&oe=64550A9E&_nc_sid=f36290',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Complete details of a message QR code' })

export type QrCodeDetails = z.infer<typeof QrCodeDetailsSchema>

export const QrCodeListSchema = z
  .object({
    data: z.array(QrCodeDetailsSchema).meta({ description: 'Array of QR code objects' }),
    paging: z
      .object({
        cursors: z
          .object({
            before: z
              .string()
              .meta({
                description: 'Cursor for accessing the previous page of results',
                examples: ['MTYwNDYxNzIwMA=='],
              })
              .exactOptional(),
            after: z
              .string()
              .meta({
                description: 'Cursor for accessing the next page of results',
                examples: ['MTYwNDYxNzIwMQ=='],
              })
              .exactOptional(),
          })
          .exactOptional(),
        previous: z
          .url()
          .meta({
            description: 'URL for the previous page of results',
            examples: [
              'https://graph.facebook.com/v23.0/1234567890123456/message_qrdls?before=MTYwNDYxNzIwMA==',
            ],
          })
          .exactOptional(),
        next: z
          .url()
          .meta({
            description: 'URL for the next page of results',
            examples: [
              'https://graph.facebook.com/v23.0/1234567890123456/message_qrdls?after=MTYwNDYxNzIwMQ==',
            ],
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Pagination information for navigating through large result sets.\nContains cursors for accessing previous and next pages of results.\n',
      })
      .exactOptional(),
  })
  .meta({ description: 'List of message QR codes with pagination information' })

export type QrCodeList = z.infer<typeof QrCodeListSchema>

export const CreateQrCodeRequestSchema = z
  .object({
    prefilled_message: z
      .string()
      .max(140)
      .meta({
        description: 'Pre-filled message text (max 140 characters) that appears in customer chat',
        examples: ["Hi! I'm interested in your products. Can you help me?"],
      }),
    generate_qr_image: z
      .enum(['PNG', 'SVG'])
      .meta({
        description: 'QR image format. When specified, response includes qr_image_url',
        examples: ['SVG'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request payload for creating a new message QR code' })

export type CreateQrCodeRequest = z.infer<typeof CreateQrCodeRequestSchema>

export const UpdateQrCodeRequestSchema = z
  .object({
    code: z
      .string()
      .regex(/^[A-Z2-7]{14}$/)
      .length(14)
      .meta({
        description: '14-character QR code identifier to update',
        examples: ['ANED2T5QRU7HG1'],
      }),
    prefilled_message: z
      .string()
      .max(140)
      .meta({
        description: 'New pre-filled message text (max 140 characters)',
        examples: ["Hello! I'd like to know more about your latest offers."],
      }),
  })
  .meta({ description: 'Request payload for updating an existing message QR code' })

export type UpdateQrCodeRequest = z.infer<typeof UpdateQrCodeRequestSchema>

export const QrCodeResponseSchema = z
  .object({
    code: z
      .string()
      .regex(/^[A-Z2-7]{14}$/)
      .meta({
        description:
          'Unique 14-character identifier for the QR code. This code is used\nfor future updates or deletions.\n',
        examples: ['ANED2T5QRU7HG1'],
      }),
    prefilled_message: z
      .string()
      .meta({
        description:
          'The pre-filled message text associated with this QR code.\nThis text appears when customers use the QR code.\n',
        examples: ["Hi! I'm interested in your products. Can you help me?"],
      }),
    deep_link_url: z
      .url()
      .meta({
        description:
          'WhatsApp deep link URL that can be used directly without QR code scanning.\nCustomers can click this link to start a conversation with the pre-filled message.\n',
        examples: ['https://wa.me/message/ANED2T5QRU7HG1'],
      }),
    qr_image_url: z
      .url()
      .meta({
        description:
          'URL to download the QR code image. Only present if generate_qr_image\nparameter was specified in the request. Image format matches the requested format.\n',
        examples: [
          'https://scontent-iad3-2.xx.fbcdn.net/m1/v/t6/An-psFmLBls2NFXnhhkSVqwIHEqCTQoNKTLxxlOeci0Wbsukd2RLiwZalHrXwqT5RTFSzOhyw6OLvJJO0itaQtJI1BS2WkNcV67wR3GNx7ZX1tFSNCbpo1e6KPptKF1GbVGzmUfkgSPX?ccb=10-5&oh=00_AfAOAr6oRA2OKV_Ur3GUh4em57sACxUkfhXHsObiFrxOsA&oe=64DCCEF6&_nc_sid=5a413f',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response containing QR code details after creation or update' })

export type QrCodeResponse = z.infer<typeof QrCodeResponseSchema>

export const GraphAPIError2Schema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({
          description: 'Human-readable error message',
          examples: ['Invalid prefilled_message length. Maximum 140 characters allowed'],
        }),
      type: z.string().meta({ description: 'Error category type', examples: ['OAuthException'] }),
      code: z.int().meta({ description: 'Numeric error code', examples: [100] }),
      error_subcode: z
        .int()
        .meta({ description: 'More specific error subcode when available', examples: [33] })
        .exactOptional(),
      fbtrace_id: z
        .string()
        .meta({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        })
        .exactOptional(),
      is_transient: z
        .boolean()
        .meta({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        })
        .exactOptional(),
      error_user_title: z
        .string()
        .meta({
          description: 'User-friendly error title for display purposes',
          examples: ['Invalid Request'],
        })
        .exactOptional(),
      error_user_msg: z
        .string()
        .meta({
          description: 'User-friendly error message for display purposes',
          examples: [
            'The message text you provided is too long. Please keep it under 140 characters.',
          ],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Standard Graph API error response' })

export type GraphAPIError2 = z.infer<typeof GraphAPIError2Schema>

export const QrCodeResponse1Schema = z
  .object({
    data: z
      .array(QrCodeDetailsSchema)
      .length(1)
      .meta({
        description:
          'Array containing the single QR code object (maintains consistency with collection endpoint)',
      }),
  })
  .meta({
    description: 'Individual QR code response containing a single QR code in data array format',
  })

export type QrCodeResponse1 = z.infer<typeof QrCodeResponse1Schema>

export const DeleteQrCodeResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates whether the QR code was successfully deleted',
        examples: [true],
      }),
  })
  .meta({ description: 'Response confirming successful QR code deletion' })

export type DeleteQrCodeResponse = z.infer<typeof DeleteQrCodeResponseSchema>

export const GraphAPIError3Schema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({ description: 'Human-readable error message', examples: ['QR code not found'] }),
      type: z.string().meta({ description: 'Error category type', examples: ['OAuthException'] }),
      code: z.int().meta({ description: 'Numeric error code', examples: [100] }),
      error_subcode: z
        .int()
        .meta({ description: 'More specific error subcode when available', examples: [33] })
        .exactOptional(),
      fbtrace_id: z
        .string()
        .meta({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        })
        .exactOptional(),
      is_transient: z
        .boolean()
        .meta({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        })
        .exactOptional(),
      error_user_title: z
        .string()
        .meta({
          description: 'User-friendly error title for display purposes',
          examples: ['QR Code Not Found'],
        })
        .exactOptional(),
      error_user_msg: z
        .string()
        .meta({
          description: 'User-friendly error message for display purposes',
          examples: ["The QR code you're trying to access doesn't exist or has been deleted"],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Standard Graph API error response' })

export type GraphAPIError3 = z.infer<typeof GraphAPIError3Schema>

export const EncryptedMessageRequestSchema = z.strictObject({
  messaging_product: z
    .literal('whatsapp')
    .meta({
      description: 'Messaging service used for the request. Use whatsapp.',
      examples: ['whatsapp'],
    }),
  encrypted_contents: z
    .string()
    .meta({
      description:
        'JWE payload with encrypted messages structure. This should be a valid JWE token containing the encrypted message payload.',
      examples: ['eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ...'],
    }),
})

export type EncryptedMessageRequest = z.infer<typeof EncryptedMessageRequestSchema>

export const EncryptedMessageResponseSchema = z.object({
  encrypted_contents: z
    .string()
    .meta({
      description:
        'JWE payload with encrypted messages response structure. Contains the encrypted response from the WhatsApp Business API.',
      examples: ['eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ...'],
    }),
})

export type EncryptedMessageResponse = z.infer<typeof EncryptedMessageResponseSchema>

export const ErrorResponse2Schema = z.object({
  error: z
    .object({
      message: z
        .string()
        .meta({
          description: 'Error message describing what went wrong',
          examples: ['Invalid JWE token format'],
        })
        .exactOptional(),
      type: z
        .string()
        .meta({ description: 'Error type', examples: ['OAuthException'] })
        .exactOptional(),
      code: z
        .int()
        .meta({ description: 'Error code', examples: [400] })
        .exactOptional(),
      error_subcode: z
        .int()
        .meta({
          description: 'Error subcode for more specific error identification',
          examples: [1234567],
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ErrorResponse2 = z.infer<typeof ErrorResponse2Schema>

export const WhatsAppBusinessAppealStatusSchema = z
  .enum(['PENDING', 'APPROVED', 'REJECTED', 'UNDER_REVIEW', 'EXPIRED', 'CANCELLED'])
  .meta({
    description: 'Official Business Account appeal and verification status',
    examples: ['PENDING'],
  })

export type WhatsAppBusinessAppealStatus = z.infer<typeof WhatsAppBusinessAppealStatusSchema>

export const OfficialBusinessAccountStatusSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the WhatsApp Business Account phone number',
        examples: ['1234567890123456'],
      }),
    oba_status: WhatsAppBusinessAppealStatusSchema,
    status_message: z
      .string()
      .meta({
        description:
          'Human-readable message describing the current Official Business Account status',
        examples: ['Your Official Business Account application is under review'],
      }),
  })
  .meta({
    description:
      'Official Business Account status information for a WhatsApp Business Account phone number',
  })

export type OfficialBusinessAccountStatus = z.infer<typeof OfficialBusinessAccountStatusSchema>

export const OfficialBusinessAccountUpdateRequestSchema = z
  .object({
    business_website_url: z
      .url()
      .meta({ description: 'Official business website URL', examples: ['https://www.meta.com'] }),
    primary_country_of_operation: z
      .string()
      .meta({ description: 'Primary country where the business operates', examples: ['US'] }),
    primary_language: z
      .string()
      .meta({ description: 'Primary language used by the business', examples: ['en_US'] })
      .exactOptional(),
    parent_business_or_brand: z
      .string()
      .max(255)
      .meta({ description: 'Parent business or brand name', examples: ['Acme Corporation Ltd'] })
      .exactOptional(),
    supporting_links: z
      .array(z.url())
      .min(5)
      .max(10)
      .meta({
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
      })
      .exactOptional(),
    additional_supporting_information: z
      .string()
      .max(1000)
      .meta({
        description: 'Additional information to support the Official Business Account application',
        examples: ['Leading provider of innovative business solutions'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request payload for updating Official Business Account status' })

export type OfficialBusinessAccountUpdateRequest = z.infer<
  typeof OfficialBusinessAccountUpdateRequestSchema
>

export const OfficialBusinessAccountUpdateResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ description: 'Indicates if the operation was successful', examples: [true] }),
    message: z
      .string()
      .meta({
        description: 'Human-readable message describing the result of the operation',
        examples: ['Official Business Account application submitted successfully'],
      }),
    updated_status: OfficialBusinessAccountStatusSchema.exactOptional(),
    tracking_id: z
      .string()
      .meta({
        description: 'Unique identifier for tracking the application/update request',
        examples: ['oba_req_1234567890abcdef'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for Official Business Account status update operation' })

export type OfficialBusinessAccountUpdateResponse = z.infer<
  typeof OfficialBusinessAccountUpdateResponseSchema
>

export const PhoneNumberInfoSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The ID associated with the phone number',
        examples: ['1906385232743451'],
      })
      .exactOptional(),
    display_phone_number: z
      .string()
      .meta({
        description: 'The string representation of the phone number',
        examples: ['+1 631-555-5555'],
      })
      .exactOptional(),
    verified_name: z
      .string()
      .meta({
        description: 'The verified name associated with the phone number',
        examples: ["Jasper's Market"],
      })
      .exactOptional(),
    quality_rating: z
      .enum(['GREEN', 'YELLOW', 'RED', 'NA'])
      .meta({
        description:
          'The quality rating of the phone number based on how messages have been received by recipients in recent days.\n- GREEN: High Quality\n- YELLOW: Medium Quality\n- RED: Low Quality\n- NA: Quality has not been determined\n',
        examples: ['GREEN'],
      })
      .exactOptional(),
    code_verification_status: z
      .enum(['VERIFIED', 'UNVERIFIED'])
      .meta({
        description:
          'The two-step verification status for the phone number indicating whether the number has completed two-step verification.\n- VERIFIED: Phone number has completed two-step verification\n- UNVERIFIED: Two-step verification is pending or incomplete\n',
        examples: ['VERIFIED'],
      })
      .exactOptional(),
    name_status: z
      .enum([
        'APPROVED',
        'AVAILABLE_WITHOUT_REVIEW',
        'DECLINED',
        'EXPIRED',
        'PENDING_REVIEW',
        'NONE',
      ])
      .meta({
        description:
          'The status of a display name associated with a specific phone number.\n- APPROVED: The display name has been approved and is ready to use.\n- AVAILABLE_WITHOUT_REVIEW: The display name is ready to use without review.\n- DECLINED: The display name has not been approved.\n- EXPIRED: The display name approval has expired.\n- PENDING_REVIEW: The display name is under review.\n- NONE: No display name verification request exists.\n',
        examples: ['AVAILABLE_WITHOUT_REVIEW'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Phone number information and status' })

export type PhoneNumberInfo = z.infer<typeof PhoneNumberInfoSchema>

export const MessageRequestSchema = z
  .object({
    messaging_product: z
      .literal('whatsapp')
      .meta({ description: 'Messaging service used for the request', examples: ['whatsapp'] }),
    recipient_type: z
      .enum(['individual', 'group'])
      .default('individual')
      .meta({ description: 'Type of recipient', examples: ['individual'] })
      .exactOptional(),
    to: z
      .string()
      .meta({
        description: "Recipient's phone number (with country code) or group ID",
        examples: ['+1234567890'],
      }),
    type: z
      .enum([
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
      ])
      .meta({ description: 'Type of message being sent', examples: ['text'] }),
    text: TextMessageSchema.exactOptional(),
    context: MessageContextSchema.exactOptional(),
  })
  .meta({ description: 'Request to send a message via WhatsApp Business API' })

export type MessageRequest = z.infer<typeof MessageRequestSchema>

export const TextMessage1Schema = z.object({
  body: z
    .string()
    .max(4096)
    .meta({
      description: 'Text content of the message',
      examples: ['Hello, this is a test message!'],
    }),
  preview_url: z
    .boolean()
    .default(false)
    .meta({ description: 'Whether to show URL preview', examples: [false] })
    .exactOptional(),
})

export type TextMessage1 = z.infer<typeof TextMessage1Schema>

export const MessageContext1Schema = z.object({
  message_id: z
    .string()
    .meta({
      description: 'ID of message being replied to',
      examples: ['wamid.HBgLMTY3NzE4NDM4NjAVAgARGBI5QTRCMEM4RjA2NzY4RTlBNAA='],
    })
    .exactOptional(),
})

export type MessageContext1 = z.infer<typeof MessageContext1Schema>

export const CallingSettingsSchema = z.object({
  status: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'Enable or disable calling feature', examples: ['enabled'] }),
  call_icon_visibility: z
    .enum(['visible', 'hidden'])
    .meta({ description: 'Control visibility of the call icon', examples: ['visible'] })
    .exactOptional(),
})

export type CallingSettings = z.infer<typeof CallingSettingsSchema>

export const SettingsRequestSchema = z
  .object({ calling: CallingSettingsSchema.exactOptional() })
  .meta({ description: 'Request to update phone number settings' })

export type SettingsRequest = z.infer<typeof SettingsRequestSchema>

export const RegisterRequestSchema = z.object({
  messaging_product: z
    .literal('whatsapp')
    .meta({ description: 'Messaging service used for the request', examples: ['whatsapp'] }),
  pin: z
    .string()
    .regex(/^[0-9]{6}$/)
    .meta({ description: '6-digit PIN for two-step verification', examples: ['123456'] }),
})

export type RegisterRequest = z.infer<typeof RegisterRequestSchema>

export const VerifyCodeRequestSchema = z.object({
  code: z
    .string()
    .regex(/^[0-9]{6}$/)
    .meta({
      description: '6-digit verification code received via SMS or voice',
      examples: ['123456'],
    }),
})

export type VerifyCodeRequest = z.infer<typeof VerifyCodeRequestSchema>

export const TwoStepVerificationRequestSchema = z.object({
  pin: z
    .string()
    .regex(/^[0-9]{6}$/)
    .meta({ description: '6-digit PIN for two-step verification', examples: ['123456'] }),
})

export type TwoStepVerificationRequest = z.infer<typeof TwoStepVerificationRequestSchema>

export const WhatsAppBusinessAccountToNumberStatusSchema = z
  .enum([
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
  ])
  .meta({
    description: 'Connection status between WhatsApp Business Account and phone number',
    examples: ['CONNECTED'],
  })

export type WhatsAppBusinessAccountToNumberStatus = z.infer<
  typeof WhatsAppBusinessAccountToNumberStatusSchema
>

export const WhatsAppBusinessApiDataSchema = z
  .object({
    pin: z
      .string()
      .meta({
        description: 'Two-step verification PIN (can be empty string)',
        examples: ['123456'],
      })
      .exactOptional(),
    show_security_notifications: z
      .boolean()
      .meta({ description: 'Whether to show security notifications', examples: [true] })
      .exactOptional(),
    notify_user_change_number: z
      .boolean()
      .meta({ description: 'Whether to notify users when changing number', examples: [false] })
      .exactOptional(),
  })
  .meta({ description: 'WhatsApp Business API configuration data' })

export type WhatsAppBusinessApiData = z.infer<typeof WhatsAppBusinessApiDataSchema>

export const WAAPIBusinessGlobalSearchStateStatusSchema = z
  .enum(['VISIBLE', 'HIDDEN'])
  .meta({
    description: 'Search visibility status for the WhatsApp Business Account',
    examples: ['VISIBLE'],
  })

export type WAAPIBusinessGlobalSearchStateStatus = z.infer<
  typeof WAAPIBusinessGlobalSearchStateStatusSchema
>

export const WebhookConfigurationSchema = z
  .object({
    override_callback_uri: z
      .url()
      .meta({
        description: 'Override callback URI for webhook notifications (can be empty string)',
        examples: ['https://your-domain.com/webhook/override'],
      }),
    verify_token: z
      .string()
      .meta({
        description: 'Token used to verify webhook requests',
        examples: ['YOUR_VERIFY_TOKEN'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Webhook configuration settings' })

export type WebhookConfiguration = z.infer<typeof WebhookConfigurationSchema>

export const PhoneNumberStatusUpdateRequestSchema = z
  .object({
    connection_status: WhatsAppBusinessAccountToNumberStatusSchema.exactOptional(),
    webhook_url: z
      .url()
      .meta({
        description: 'Webhook URL for receiving message notifications',
        examples: ['https://your-domain.com/webhook'],
      })
      .exactOptional(),
    whatsapp_business_api_data: WhatsAppBusinessApiDataSchema.exactOptional(),
    pin: z
      .string()
      .meta({
        description: 'Two-step verification PIN (can be empty string)',
        examples: ['123456'],
      })
      .exactOptional(),
    search_visibility: WAAPIBusinessGlobalSearchStateStatusSchema.exactOptional(),
    webhook_configuration: WebhookConfigurationSchema.exactOptional(),
    new_display_name: z
      .string()
      .min(2)
      .max(75)
      .meta({
        description: 'New display name for name verification request',
        examples: ['My Business Name'],
      })
      .exactOptional(),
    username: z
      .string()
      .meta({ description: 'Username for the WhatsApp Business Account', examples: ['mybusiness'] })
      .exactOptional(),
  })
  .meta({ description: 'Request to update phone number status and configuration' })

export type PhoneNumberStatusUpdateRequest = z.infer<typeof PhoneNumberStatusUpdateRequestSchema>

export const ContactResponseSchema = z.object({
  input: z.string().meta({ description: 'Input phone number', examples: ['+1234567890'] }),
  wa_id: z
    .string()
    .meta({ description: 'WhatsApp ID', examples: ['1234567890'] })
    .exactOptional(),
})

export type ContactResponse = z.infer<typeof ContactResponseSchema>

export const MessageResponseItemSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'Message ID',
      examples: ['wamid.HBgLMTY3NzE4NDM4NjAVAgARGBI5QTRCMEM4RjA2NzY4RTlBNAA='],
    }),
})

export type MessageResponseItem = z.infer<typeof MessageResponseItemSchema>

export const MessageResponseSchema = z
  .object({
    messaging_product: z
      .literal('whatsapp')
      .meta({ description: 'Messaging service', examples: ['whatsapp'] }),
    contacts: z.array(ContactResponseSchema).meta({ description: 'Contact information' }),
    messages: z.array(MessageResponseItemSchema).meta({ description: 'Message information' }),
  })
  .meta({ description: 'Response from sending a message' })

export type MessageResponse = z.infer<typeof MessageResponseSchema>

export const SuccessResponseSchema = z
  .object({
    success: z.boolean().meta({ description: 'Operation success status', examples: [true] }),
  })
  .meta({ description: 'Generic success response' })

export type SuccessResponse = z.infer<typeof SuccessResponseSchema>

export const GraphAPIError4Schema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({ description: 'Human-readable error message', examples: ['Invalid parameter'] }),
      type: z.string().meta({ description: 'Error category type', examples: ['OAuthException'] }),
      code: z.int().meta({ description: 'Numeric error code', examples: [100] }),
      error_subcode: z
        .int()
        .meta({ description: 'More specific error subcode when available', examples: [33] })
        .exactOptional(),
      fbtrace_id: z
        .string()
        .meta({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        })
        .exactOptional(),
      is_transient: z
        .boolean()
        .meta({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Standard Graph API error response' })

export type GraphAPIError4 = z.infer<typeof GraphAPIError4Schema>

export const DeregisterResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates whether the deregistration was successful',
        examples: [true],
      }),
  })
  .meta({ description: 'Response indicating successful phone number deregistration' })

export type DeregisterResponse = z.infer<typeof DeregisterResponseSchema>

export const GraphAPIError5Schema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({
          description: 'Human-readable error message',
          examples: ['Phone number is not currently linked in Facebook Hosted System'],
        }),
      type: z.string().meta({ description: 'Error category type', examples: ['OAuthException'] }),
      code: z.int().meta({ description: 'Numeric error code', examples: [100] }),
      error_subcode: z
        .int()
        .meta({ description: 'More specific error subcode when available', examples: [33] })
        .exactOptional(),
      fbtrace_id: z
        .string()
        .meta({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        })
        .exactOptional(),
      is_transient: z
        .boolean()
        .meta({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        })
        .exactOptional(),
      error_user_title: z
        .string()
        .meta({
          description: 'User-friendly error title for display purposes',
          examples: ['Invalid Request'],
        })
        .exactOptional(),
      error_user_msg: z
        .string()
        .meta({
          description: 'User-friendly error message for display purposes',
          examples: ['The phone number cannot be deregistered at this time'],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Standard Graph API error response' })

export type GraphAPIError5 = z.infer<typeof GraphAPIError5Schema>

export const WhatsAppMessageDeliveryStatusSchema = z
  .enum(['SENT', 'DELIVERED', 'READ', 'FAILED', 'DELETED'])
  .meta({ description: 'Message delivery status', examples: ['DELIVERED'] })

export type WhatsAppMessageDeliveryStatus = z.infer<typeof WhatsAppMessageDeliveryStatusSchema>

export const WebhookUpdateStateSchema = z
  .enum(['PENDING', 'DELIVERED', 'FAILED', 'RETRYING'])
  .meta({ description: 'State of webhook update delivery', examples: ['DELIVERED'] })

export type WebhookUpdateState = z.infer<typeof WebhookUpdateStateSchema>

export const MessageDeliveryStatusEventSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the delivery status event',
        examples: ['2345678901234567'],
      }),
    delivery_status: WhatsAppMessageDeliveryStatusSchema,
    webhook_update_state: WebhookUpdateStateSchema.exactOptional(),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Unix timestamp when the delivery status event occurred',
        examples: [1640995200],
      }),
    application: z
      .object({
        id: z
          .string()
          .meta({
            description: 'Application ID that processed the event',
            examples: ['9876543210987654'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Application information for the event' })
      .exactOptional(),
    webhook_uri: z
      .url()
      .meta({
        description: 'Webhook URI where the event was delivered',
        examples: ['https://example.com/webhook'],
      })
      .exactOptional(),
    error_description: z
      .string()
      .meta({
        description: 'Error description if the delivery failed',
        examples: ['Webhook endpoint returned HTTP 500'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Message delivery status event occurrence' })

export type MessageDeliveryStatusEvent = z.infer<typeof MessageDeliveryStatusEventSchema>

export const PaginationInfoSchema = z
  .object({
    cursors: z
      .object({
        before: z
          .string()
          .meta({ description: 'Cursor for the previous page of results', examples: ['MAZDZD'] })
          .exactOptional(),
        after: z
          .string()
          .meta({
            description: 'Cursor for the next page of results',
            examples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
          })
          .exactOptional(),
      })
      .meta({ description: 'Pagination cursors for navigation' })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description: 'URL for the previous page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/message_history?before=MAZDZD',
        ],
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description: 'URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/message_history?after=MTAxNTExOTQ1MjAwNzI5NDE=',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Pagination information for navigating through results' })

export type PaginationInfo = z.infer<typeof PaginationInfoSchema>

export const WhatsAppMessageHistorySchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the message history entry',
        examples: ['1234567890123456'],
      }),
    message_id: z
      .string()
      .meta({
        description: 'WhatsApp message ID (WAMID) for the message',
        examples: ['wamid.HBgLMTY0NzM3Nzc3NzUVAgARGBI5QTNEQTA2RjdGMEY4RTRGAA=='],
      }),
    events: z
      .object({
        data: z
          .array(MessageDeliveryStatusEventSchema)
          .meta({ description: 'Array of delivery status events' })
          .exactOptional(),
        paging: PaginationInfoSchema.exactOptional(),
      })
      .meta({ description: 'Message delivery status events and occurrences' })
      .exactOptional(),
  })
  .meta({ description: 'WhatsApp message history entry with delivery status information' })

export type WhatsAppMessageHistory = z.infer<typeof WhatsAppMessageHistorySchema>

export const MessageHistoryResponseSchema = z
  .object({
    data: z
      .array(WhatsAppMessageHistorySchema)
      .meta({ description: 'Array of message history entries' })
      .exactOptional(),
    paging: PaginationInfoSchema.exactOptional(),
  })
  .meta({ description: 'Paginated response containing message history entries' })

export type MessageHistoryResponse = z.infer<typeof MessageHistoryResponseSchema>

export const WhatsAppBusinessAccountBackupSchema = z
  .object({
    password: z
      .string()
      .meta({
        description: 'Backup password for account migration',
        examples: ['YOUR_BACKUP_PASSWORD'],
      })
      .exactOptional(),
    data: z
      .string()
      .meta({
        description: 'Encrypted backup data for account migration',
        examples: ['YOUR_BACKUP_DATA'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Backup data for migrating existing WhatsApp Business accounts' })

export type WhatsAppBusinessAccountBackup = z.infer<typeof WhatsAppBusinessAccountBackupSchema>

export const WhatsAppDataLocalizationRegionSchema = z
  .enum(['AE', 'AU', 'BH', 'BR', 'CA', 'CH', 'DE', 'GB', 'ID', 'IN', 'JP', 'KR', 'SG', 'ZA'])
  .meta({
    description: 'Data localization region for message storage (deprecated in v21+)',
    examples: ['AE'],
  })

export type WhatsAppDataLocalizationRegion = z.infer<typeof WhatsAppDataLocalizationRegionSchema>

export const WhatsAppBusinessPhoneNumberRegistrationRequestSchema = z
  .object({
    messaging_product: z
      .literal('whatsapp')
      .meta({
        description: "Must be 'whatsapp' to indicate WhatsApp Business messaging product",
        examples: ['whatsapp'],
      }),
    pin: z
      .string()
      .regex(/^[0-9]{6}$/)
      .length(6)
      .meta({ description: '6-digit PIN for two-step verification setup', examples: ['123456'] }),
    backup: WhatsAppBusinessAccountBackupSchema.exactOptional(),
    data_localization_region: WhatsAppDataLocalizationRegionSchema.exactOptional(),
    meta_store_retention_minutes: z
      .int()
      .min(60)
      .max(60)
      .meta({
        description: 'Message retention period in minutes (deprecated in v21+)',
        examples: [60],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request payload for registering a WhatsApp Business phone number' })

export type WhatsAppBusinessPhoneNumberRegistrationRequest = z.infer<
  typeof WhatsAppBusinessPhoneNumberRegistrationRequestSchema
>

export const WhatsAppBusinessPhoneNumberRegistrationResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ description: 'Indicates whether the registration was successful', examples: [true] }),
  })
  .meta({ description: 'Response from phone number registration request' })

export type WhatsAppBusinessPhoneNumberRegistrationResponse = z.infer<
  typeof WhatsAppBusinessPhoneNumberRegistrationResponseSchema
>

export const GraphAPIError6Schema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({ description: 'Human-readable error message', examples: ['Invalid parameter'] }),
      type: z.string().meta({ description: 'Error category type', examples: ['OAuthException'] }),
      code: z.int().meta({ description: 'Numeric error code', examples: [100] }),
      error_subcode: z
        .int()
        .meta({ description: 'More specific error subcode when available', examples: [33] })
        .exactOptional(),
      fbtrace_id: z
        .string()
        .meta({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        })
        .exactOptional(),
      is_transient: z
        .boolean()
        .meta({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        })
        .exactOptional(),
      error_user_title: z
        .string()
        .meta({
          description: 'User-friendly error title for display purposes',
          examples: ['Registration Failed'],
        })
        .exactOptional(),
      error_user_msg: z
        .string()
        .meta({
          description: 'User-friendly error message for display purposes',
          examples: ['Phone number registration could not be completed'],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Standard Graph API error response' })

export type GraphAPIError6 = z.infer<typeof GraphAPIError6Schema>

export const RequestCodeRequestSchema = z
  .object({
    code_method: z
      .enum(['SMS', 'VOICE'])
      .meta({ description: 'Method for receiving the verification code', examples: ['SMS'] }),
    language: z
      .string()
      .regex(/^[a-z]{2}_[A-Z]{2}$/)
      .length(5)
      .meta({ description: 'Language locale for the verification message', examples: ['en_US'] }),
  })
  .meta({ description: 'Request body for requesting a verification code' })

export type RequestCodeRequest = z.infer<typeof RequestCodeRequestSchema>

export const RequestCodeResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates whether the verification code request was successful',
        examples: [true],
      }),
  })
  .meta({ description: 'Response after successfully requesting a verification code' })

export type RequestCodeResponse = z.infer<typeof RequestCodeResponseSchema>

export const CallingSettingsRequestSchema = z.object({ calling: CallingSettingsSchema })

export type CallingSettingsRequest = z.infer<typeof CallingSettingsRequestSchema>

export const VideoSettingsSchema = z.object({
  status: z.enum(['enabled', 'disabled']).meta({ description: 'Enable or disable video calling' }),
})

export type VideoSettings = z.infer<typeof VideoSettingsSchema>

export const SipSettingsSchema = z.object({
  status: z.enum(['enabled', 'disabled']).meta({ description: 'Enable or disable SIP calling' }),
})

export type SipSettings = z.infer<typeof SipSettingsSchema>

export const CallingSettings1Schema = z.object({
  status: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'Enable or disable calling feature' }),
  call_icon_visibility: z
    .enum(['visible', 'hidden'])
    .meta({ description: 'Control visibility of the call icon' })
    .exactOptional(),
  video: VideoSettingsSchema.exactOptional(),
  sip: SipSettingsSchema.exactOptional(),
  srtp_key_exchange_protocol: z
    .enum(['DTLS-SRTP', 'SDES-SRTP'])
    .meta({ description: 'SRTP key exchange protocol' })
    .exactOptional(),
})

export type CallingSettings1 = z.infer<typeof CallingSettings1Schema>

export const UserIdentityChangeSettingsSchema = z.object({
  enabled: z
    .boolean()
    .meta({ description: 'Enable or disable user identity change notifications' }),
})

export type UserIdentityChangeSettings = z.infer<typeof UserIdentityChangeSettingsSchema>

export const UserIdentityChangeSettingsRequestSchema = z.object({
  user_identity_change: UserIdentityChangeSettingsSchema,
})

export type UserIdentityChangeSettingsRequest = z.infer<
  typeof UserIdentityChangeSettingsRequestSchema
>

export const PayloadEncryptionSettingsSchema = z.object({
  status: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'Enable or disable payload encryption' }),
  client_encryption_key: z
    .string()
    .meta({
      description:
        'Base64-encoded public key for payload encryption\n(required when enabling encryption)\n',
    })
    .exactOptional(),
})

export type PayloadEncryptionSettings = z.infer<typeof PayloadEncryptionSettingsSchema>

export const PayloadEncryptionSettingsRequestSchema = z.object({
  payload_encryption: PayloadEncryptionSettingsSchema,
})

export type PayloadEncryptionSettingsRequest = z.infer<
  typeof PayloadEncryptionSettingsRequestSchema
>

export const StorageConfigurationSettingsSchema = z.object({
  enabled: z.boolean().meta({ description: 'Enable or disable custom storage configuration' }),
  region: z.string().meta({ description: 'Data storage region' }).exactOptional(),
})

export type StorageConfigurationSettings = z.infer<typeof StorageConfigurationSettingsSchema>

export const StorageConfigurationSettingsRequestSchema = z.object({
  storage_configuration: StorageConfigurationSettingsSchema,
})

export type StorageConfigurationSettingsRequest = z.infer<
  typeof StorageConfigurationSettingsRequestSchema
>

export const CallHoursSettingsSchema = z.object({
  status: z.enum(['enabled', 'disabled']).meta({ description: 'Call hours feature status' }),
  timezone: z.string().meta({ description: 'Timezone for call hours' }).exactOptional(),
  day_of_week_start: z.string().meta({ description: 'Start day of the week' }).exactOptional(),
})

export type CallHoursSettings = z.infer<typeof CallHoursSettingsSchema>

export const CallIconsSettingsSchema = z.object({
  restrict_to_user_countries: z
    .array(z.string())
    .meta({ description: 'List of countries where call icons are restricted' })
    .exactOptional(),
})

export type CallIconsSettings = z.infer<typeof CallIconsSettingsSchema>

export const SipServerInfoSchema = z.object({
  app_id: z.string().meta({ description: 'Application ID for SIP server' }),
  hostname: z.string().meta({ description: 'SIP server hostname' }),
  port: z.int().meta({ description: 'SIP server port (optional)' }).exactOptional(),
  password: z
    .string()
    .meta({ description: 'SIP password (only included when include_sip_credentials=true)' })
    .exactOptional(),
})

export type SipServerInfo = z.infer<typeof SipServerInfoSchema>

export const SipSettingsResponseSchema = z.object({
  status: z.enum(['enabled', 'disabled']).meta({ description: 'SIP calling status' }),
  servers: z
    .array(SipServerInfoSchema)
    .meta({ description: 'SIP server configuration' })
    .exactOptional(),
})

export type SipSettingsResponse = z.infer<typeof SipSettingsResponseSchema>

export const VideoSettingsResponseSchema = z.object({
  status: z.enum(['enabled', 'disabled']).meta({ description: 'Video calling status' }),
})

export type VideoSettingsResponse = z.infer<typeof VideoSettingsResponseSchema>

export const AudioSettingsResponseSchema = z.object({
  status: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'Audio calling status' })
    .exactOptional(),
})

export type AudioSettingsResponse = z.infer<typeof AudioSettingsResponseSchema>

export const CallingRestrictionsResponseSchema = z.object({
  restrictions: z
    .array(
      z.object({
        type: z.string().meta({ description: 'Type of restriction' }).exactOptional(),
        expiration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Expiration timestamp for the restriction' })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type CallingRestrictionsResponse = z.infer<typeof CallingRestrictionsResponseSchema>

export const CallingSettingsResponseSchema = z.object({
  status: z.enum(['enabled', 'disabled']).meta({ description: 'Current calling feature status' }),
  call_icon_visibility: z
    .enum(['visible', 'hidden'])
    .meta({ description: 'Current call icon visibility setting' }),
  ip_addresses: z.object({
    default: z.array(z.string()).meta({ description: 'Default IP addresses for calling' }),
  }),
  callback_permission_status: z
    .enum(['enabled', 'disabled'])
    .meta({ description: 'Callback permission status' }),
  srtp_key_exchange_protocol: z
    .enum(['DTLS-SRTP', 'SDES-SRTP'])
    .meta({ description: 'SRTP key exchange protocol (optional)' })
    .exactOptional(),
  call_hours: CallHoursSettingsSchema.exactOptional(),
  call_icons: CallIconsSettingsSchema.exactOptional(),
  sip: SipSettingsResponseSchema.exactOptional(),
  video: VideoSettingsResponseSchema.exactOptional(),
  audio: AudioSettingsResponseSchema.exactOptional(),
  restrictions: CallingRestrictionsResponseSchema.exactOptional(),
})

export type CallingSettingsResponse = z.infer<typeof CallingSettingsResponseSchema>

export const PayloadEncryptionSettingsResponseSchema = z.object({
  status: z.enum(['enabled', 'disabled']).meta({ description: 'Payload encryption status' }),
  client_encryption_key_fingerprint: z
    .string()
    .meta({ description: 'Client encryption key fingerprint (when encryption is enabled)' })
    .exactOptional(),
  cloud_encryption_key: z
    .string()
    .meta({ description: 'Cloud encryption key (when encryption is enabled)' })
    .exactOptional(),
})

export type PayloadEncryptionSettingsResponse = z.infer<
  typeof PayloadEncryptionSettingsResponseSchema
>

export const StorageConfigurationSettingsResponseSchema = z.object({
  status: z
    .enum(['default', 'in_country_storage_enabled'])
    .meta({ description: 'Data storage configuration status' }),
  data_localization_region: z
    .string()
    .meta({ description: 'Data localization region (when in-country storage is enabled)' })
    .exactOptional(),
})

export type StorageConfigurationSettingsResponse = z.infer<
  typeof StorageConfigurationSettingsResponseSchema
>

export const PhoneNumberSettingsResponseSchema = z.object({
  calling: CallingSettingsResponseSchema,
  payload_encryption: PayloadEncryptionSettingsResponseSchema.exactOptional(),
  storage_configuration: StorageConfigurationSettingsResponseSchema,
})

export type PhoneNumberSettingsResponse = z.infer<typeof PhoneNumberSettingsResponseSchema>

export const VerifyCodeRequest1Schema = z
  .object({
    code: z
      .string()
      .regex(/^[0-9]{6}$/)
      .meta({
        description: 'The verification code received via SMS or voice call',
        examples: ['123456'],
      }),
  })
  .meta({ description: 'Request payload for phone number verification code verification' })

export type VerifyCodeRequest1 = z.infer<typeof VerifyCodeRequest1Schema>

export const VerifyCodeResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates whether the verification code was successfully verified',
        examples: [true],
      }),
    id: z
      .string()
      .meta({
        description: 'The phone number ID that was verified',
        examples: ['1234567890123456'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response from phone number verification code verification' })

export type VerifyCodeResponse = z.infer<typeof VerifyCodeResponseSchema>

export const GraphAPIError7Schema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({
          description: 'Human-readable error message',
          examples: ['Invalid verification code'],
        }),
      type: z.string().meta({ description: 'Error category type', examples: ['OAuthException'] }),
      code: z.int().meta({ description: 'Numeric error code', examples: [100] }),
      error_subcode: z
        .int()
        .meta({ description: 'More specific error subcode when available', examples: [33] })
        .exactOptional(),
      fbtrace_id: z
        .string()
        .meta({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        })
        .exactOptional(),
      is_transient: z
        .boolean()
        .meta({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        })
        .exactOptional(),
      error_user_title: z
        .string()
        .meta({
          description: 'User-friendly error title for display purposes',
          examples: ['Verification Failed'],
        })
        .exactOptional(),
      error_user_msg: z
        .string()
        .meta({
          description: 'User-friendly error message for display purposes',
          examples: ['The verification code you entered is invalid or has expired'],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Standard Graph API error response' })

export type GraphAPIError7 = z.infer<typeof GraphAPIError7Schema>

export const BusinessPublicKeyVerificationStatusSchema = z
  .enum(['VALID', 'MISMATCH'])
  .meta({
    description: 'Status of business public key signature verification',
    examples: ['VALID'],
  })

export type BusinessPublicKeyVerificationStatus = z.infer<
  typeof BusinessPublicKeyVerificationStatusSchema
>

export const WhatsAppBusinessEncryptionInfoSchema = z
  .object({
    business_public_key: z
      .string()
      .meta({
        description:
          'The business public key used for encrypting message payloads.\nThis key is used to encrypt data channel requests and responses.\n',
        examples: [
          '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...\n-----END PUBLIC KEY-----\n',
        ],
      }),
    business_public_key_signature_status: BusinessPublicKeyVerificationStatusSchema,
  })
  .meta({ description: 'Business encryption public key information and verification status' })

export type WhatsAppBusinessEncryptionInfo = z.infer<typeof WhatsAppBusinessEncryptionInfoSchema>

export const WhatsAppBusinessEncryptionUploadRequestSchema = z
  .object({
    business_public_key: z
      .string()
      .meta({
        description:
          'The business public key in PEM format to be uploaded and signed.\nMust be a valid RSA public key that will be used for payload encryption.\n',
        examples: [
          '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...\n-----END PUBLIC KEY-----\n',
        ],
      }),
  })
  .meta({ description: 'Request payload for uploading business public key' })

export type WhatsAppBusinessEncryptionUploadRequest = z.infer<
  typeof WhatsAppBusinessEncryptionUploadRequestSchema
>

export const WhatsAppBusinessEncryptionUploadResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates whether the public key was successfully uploaded and signed',
        examples: [true],
      }),
  })
  .meta({ description: 'Response after successful public key upload' })

export type WhatsAppBusinessEncryptionUploadResponse = z.infer<
  typeof WhatsAppBusinessEncryptionUploadResponseSchema
>

export const GraphAPIError8Schema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({
          description: 'Human-readable error message',
          examples: ['Business public key is invalid'],
        }),
      type: z.string().meta({ description: 'Error category type', examples: ['OAuthException'] }),
      code: z.int().meta({ description: 'Numeric error code', examples: [100] }),
      error_subcode: z
        .int()
        .meta({ description: 'More specific error subcode when available', examples: [33] })
        .exactOptional(),
      fbtrace_id: z
        .string()
        .meta({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        })
        .exactOptional(),
      is_transient: z
        .boolean()
        .meta({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        })
        .exactOptional(),
      error_user_title: z
        .string()
        .meta({
          description: 'User-friendly error title for display purposes',
          examples: ['Invalid Public Key'],
        })
        .exactOptional(),
      error_user_msg: z
        .string()
        .meta({
          description: 'User-friendly error message for display purposes',
          examples: ['The provided public key format is invalid'],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Standard Graph API error response' })

export type GraphAPIError8 = z.infer<typeof GraphAPIError8Schema>

export const WhatsAppBusinessVerticalSchema = z
  .enum([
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
  ])
  .meta({ description: 'The industry type of the business', examples: ['RESTAURANT'] })

export type WhatsAppBusinessVertical = z.infer<typeof WhatsAppBusinessVerticalSchema>

export const WhatsAppBusinessProfileSchema = z
  .object({
    messaging_product: z
      .literal('whatsapp')
      .meta({ description: 'The messaging service used for the request', examples: ['whatsapp'] }),
    about: z
      .string()
      .min(1)
      .max(139)
      .meta({
        description: "The text to display in business profile's About section",
        examples: ['Welcome to our business! We provide excellent service.'],
      })
      .exactOptional(),
    address: z
      .string()
      .max(256)
      .meta({
        description: 'The address of the business',
        examples: ['123 Business Street, City, State 12345'],
      })
      .exactOptional(),
    description: z
      .string()
      .max(256)
      .meta({
        description: 'Description of the business',
        examples: ['We are a leading provider of quality products and services.'],
      })
      .exactOptional(),
    email: z
      .email()
      .max(128)
      .meta({
        description: 'The contact email address of the business',
        examples: ['contact@business.com'],
      })
      .exactOptional(),
    profile_picture_url: z
      .url()
      .meta({
        description: 'URL of the business profile picture',
        examples: ['https://pps.whatsapp.net/v/profile_picture_url'],
      })
      .exactOptional(),
    websites: z
      .array(z.url().max(256))
      .max(2)
      .meta({
        description: 'URLs associated with the business',
        examples: [['https://www.business.com', 'https://www.facebook.com/business']],
      })
      .exactOptional(),
    vertical: WhatsAppBusinessVerticalSchema.exactOptional(),
  })
  .meta({ description: 'WhatsApp Business Profile information and settings' })

export type WhatsAppBusinessProfile = z.infer<typeof WhatsAppBusinessProfileSchema>

export const WhatsAppBusinessProfileUpdateRequestSchema = z
  .object({
    messaging_product: z
      .literal('whatsapp')
      .meta({ description: 'The messaging service used for the request', examples: ['whatsapp'] }),
    about: z
      .string()
      .min(1)
      .max(139)
      .meta({
        description: "The text to display in business profile's About section",
        examples: ['Welcome to our business! We provide excellent service.'],
      })
      .exactOptional(),
    address: z
      .string()
      .max(256)
      .meta({
        description: 'The address of the business',
        examples: ['123 Business Street, City, State 12345'],
      })
      .exactOptional(),
    description: z
      .string()
      .max(256)
      .meta({
        description: 'Description of the business',
        examples: ['We are a leading provider of quality products and services.'],
      })
      .exactOptional(),
    email: z
      .email()
      .max(128)
      .meta({
        description: 'The contact email address of the business',
        examples: ['contact@business.com'],
      })
      .exactOptional(),
    profile_picture_handle: z
      .string()
      .meta({
        description: 'The handle of the profile picture generated from Resumable Upload API',
        examples: [
          '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
        ],
      })
      .exactOptional(),
    websites: z
      .array(z.url().max(256))
      .max(2)
      .meta({
        description: 'URLs associated with the business',
        examples: [['https://www.business.com', 'https://www.facebook.com/business']],
      })
      .exactOptional(),
    vertical: WhatsAppBusinessVerticalSchema.exactOptional(),
  })
  .meta({ description: 'Request payload for updating WhatsApp Business Profile' })

export type WhatsAppBusinessProfileUpdateRequest = z.infer<
  typeof WhatsAppBusinessProfileUpdateRequestSchema
>

export const WhatsAppBusinessProfileResponseSchema = z
  .object({
    data: z
      .array(z.object({ business_profile: WhatsAppBusinessProfileSchema.exactOptional() }))
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ description: 'Response containing business profile information' })

export type WhatsAppBusinessProfileResponse = z.infer<typeof WhatsAppBusinessProfileResponseSchema>

export const WhatsAppBusinessProfileUpdateResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ description: 'Indicates whether the update was successful', examples: [true] })
      .exactOptional(),
  })
  .meta({ description: 'Response after updating business profile' })

export type WhatsAppBusinessProfileUpdateResponse = z.infer<
  typeof WhatsAppBusinessProfileUpdateResponseSchema
>

export const GrievanceOfficerDetailsSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'Full name of the grievance officer', examples: ['Chandravati P.'] })
      .exactOptional(),
    email: z
      .email()
      .meta({
        description: 'Email address for grievance officer contact',
        examples: ['chandravati@luckyshrub.com'],
      })
      .exactOptional(),
    mobile_number: z
      .string()
      .regex(/^\\+[1-9]\\d{1,14}$/)
      .meta({
        description: 'Mobile phone number for grievance officer (with country code)',
        examples: ['+913854559033'],
      })
      .exactOptional(),
    landline_number: z
      .string()
      .regex(/^\\+[1-9]\\d{1,14}$/)
      .meta({
        description: 'Landline phone number for grievance officer (with country code)',
        examples: ['+913857614343'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Contact information for the designated grievance officer' })

export type GrievanceOfficerDetails = z.infer<typeof GrievanceOfficerDetailsSchema>

export const CustomerCareDetailsSchema = z
  .object({
    email: z
      .email()
      .meta({
        description: 'Email address for customer care contact',
        examples: ['support@luckyshrub.com'],
      })
      .exactOptional(),
    mobile_number: z
      .string()
      .regex(/^\\+[1-9]\\d{1,14}$/)
      .meta({
        description: 'Mobile phone number for customer care (with country code)',
        examples: ['+913854559033'],
      })
      .exactOptional(),
    landline_number: z
      .string()
      .regex(/^\\+[1-9]\\d{1,14}$/)
      .meta({
        description: 'Landline phone number for customer care (with country code)',
        examples: ['+913857614343'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Contact information for customer care and support' })

export type CustomerCareDetails = z.infer<typeof CustomerCareDetailsSchema>

export const BusinessComplianceInfoSchema = z
  .object({
    whatsapp_business_account_id: z
      .string()
      .meta({
        description: 'Unique identifier for the WhatsApp Business Account',
        examples: ['1234567890123456'],
      }),
    messaging_product: z
      .literal('whatsapp')
      .meta({
        description: "Messaging product identifier, always 'whatsapp' for WhatsApp Business",
        examples: ['whatsapp'],
      })
      .exactOptional(),
    entity_name: z
      .string()
      .meta({
        description: 'Legal name of the business entity',
        examples: ['Lucky Shrub Private Limited'],
      })
      .exactOptional(),
    entity_type: z
      .string()
      .meta({
        description: 'Type of business entity (e.g., Partnership, Private Limited Company, etc.)',
        examples: ['Partnership'],
      })
      .exactOptional(),
    entity_type_custom: z
      .string()
      .meta({
        description: "Custom entity type description when standard types don't apply",
        examples: ['Limited Liability Partnership'],
      })
      .exactOptional(),
    is_registered: z
      .boolean()
      .meta({
        description:
          'Whether the business entity is officially registered with regulatory authorities',
        examples: [true],
      })
      .exactOptional(),
    grievance_officer_details: GrievanceOfficerDetailsSchema.exactOptional(),
    customer_care_details: CustomerCareDetailsSchema.exactOptional(),
  })
  .meta({ description: 'WhatsApp Business Account compliance information and regulatory details' })

export type BusinessComplianceInfo = z.infer<typeof BusinessComplianceInfoSchema>

export const BusinessEntityTypeSchema = z
  .enum([
    'LIMITED_LIABILITY_PARTNERSHIP',
    'SOLE_PROPRIETORSHIP',
    'PARTNERSHIP',
    'PUBLIC_COMPANY',
    'PRIVATE_COMPANY',
    'OTHER',
  ])
  .meta({
    description: 'Type of business entity for compliance purposes',
    examples: ['PARTNERSHIP'],
  })

export type BusinessEntityType = z.infer<typeof BusinessEntityTypeSchema>

export const GrievanceOfficerUpdateDetailsSchema = z
  .object({
    name: z
      .string()
      .max(128)
      .meta({ description: 'Full name of the grievance officer', examples: ['Chandravati P.'] }),
    email: z
      .email()
      .max(128)
      .meta({
        description: 'Email address for grievance officer contact',
        examples: ['chandravati@luckyshrub.com'],
      }),
    mobile_number: z
      .string()
      .regex(/^\\+[1-9]\\d{1,14}$/)
      .max(20)
      .meta({
        description: 'Mobile phone number for grievance officer (with country code)',
        examples: ['+913854559033'],
      })
      .exactOptional(),
    landline_number: z
      .string()
      .regex(/^\\+[1-9]\\d{1,14}$/)
      .max(20)
      .meta({
        description: 'Landline phone number for grievance officer (with country code)',
        examples: ['+913857614343'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Contact information for the designated grievance officer' })

export type GrievanceOfficerUpdateDetails = z.infer<typeof GrievanceOfficerUpdateDetailsSchema>

export const CustomerCareUpdateDetailsSchema = z
  .object({
    email: z
      .email()
      .max(128)
      .meta({
        description: 'Email address for customer care contact',
        examples: ['support@luckyshrub.com'],
      }),
    mobile_number: z
      .string()
      .regex(/^\\+[1-9]\\d{1,14}$/)
      .max(20)
      .meta({
        description: 'Mobile phone number for customer care (with country code)',
        examples: ['+913854559033'],
      })
      .exactOptional(),
    landline_number: z
      .string()
      .regex(/^\\+[1-9]\\d{1,14}$/)
      .max(20)
      .meta({
        description: 'Landline phone number for customer care (with country code)',
        examples: ['+913857614343'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Contact information for customer care and support' })

export type CustomerCareUpdateDetails = z.infer<typeof CustomerCareUpdateDetailsSchema>

export const BusinessComplianceInfoUpdateRequestSchema = z
  .object({
    messaging_product: z
      .literal('whatsapp')
      .meta({
        description: "Messaging product identifier, must be 'whatsapp'",
        examples: ['whatsapp'],
      }),
    entity_name: z
      .string()
      .min(2)
      .max(128)
      .meta({
        description: 'Legal name of the business entity',
        examples: ['Lucky Shrub Private Limited'],
      }),
    entity_type: BusinessEntityTypeSchema,
    entity_type_custom: z
      .string()
      .max(1024)
      .meta({
        description:
          'Custom entity type description when entity_type is "OTHER". Required for OTHER entity type.',
        examples: ['Limited Liability Partnership'],
      })
      .exactOptional(),
    is_registered: z
      .boolean()
      .meta({
        description:
          'Whether the business entity is officially registered with regulatory authorities. Can only be used with "OTHER" or "PARTNERSHIP" entity types.',
        examples: [true],
      })
      .exactOptional(),
    grievance_officer_details: GrievanceOfficerUpdateDetailsSchema,
    customer_care_details: CustomerCareUpdateDetailsSchema,
  })
  .meta({
    description: 'Request object for updating WhatsApp Business Account compliance information',
  })

export type BusinessComplianceInfoUpdateRequest = z.infer<
  typeof BusinessComplianceInfoUpdateRequestSchema
>

export const ErrorSchema = z.object({
  code: z.int().meta({ description: 'Error code' }).exactOptional(),
  message: z.string().meta({ description: 'Error message' }).exactOptional(),
  title: z.string().meta({ description: 'Error title' }).exactOptional(),
  error_data: z
    .object({ details: z.string().meta({ description: 'Error details' }).exactOptional() })
    .exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const GroupInfoSchema = z.object({
  id: z.string().meta({ description: 'Group ID' }).exactOptional(),
  messaging_product: z
    .string()
    .meta({ examples: ['whatsapp'] })
    .exactOptional(),
  join_approval_mode: z
    .enum(['approval_required', 'auto_approve'])
    .meta({ description: 'Join approval mode for the group' })
    .exactOptional(),
  subject: z
    .string()
    .meta({ description: 'Group subject', examples: ['Artificial Intelligence Insights'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Group description',
      examples: [
        'Explore AI developments, share knowledge, and discuss the future of artificial intelligence with fellow enthusiasts and experts.',
      ],
    })
    .exactOptional(),
  suspended: z
    .boolean()
    .meta({ description: 'Returns true if the group has been suspended by WhatsApp' })
    .exactOptional(),
  creation_timestamp: z
    .int()
    .meta({
      description: 'UNIX timestamp in seconds at which the group was created',
      examples: [683731200],
    })
    .exactOptional(),
  participants: z
    .array(
      z.object({ wa_id: z.string().meta({ description: 'WhatsApp user ID' }).exactOptional() }),
    )
    .meta({ description: 'List of participants in the group' })
    .exactOptional(),
  total_participant_count: z
    .int()
    .meta({
      description: 'Total number of participants in the group, excluding your business',
      examples: [6],
    })
    .exactOptional(),
})

export type GroupInfo = z.infer<typeof GroupInfoSchema>

export const WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the message delivery status occurrence',
        examples: ['2345678901234567'],
      }),
    delivery_status: WhatsAppMessageDeliveryStatusSchema,
    error_description: z
      .string()
      .meta({
        description: 'Error description if the delivery encountered an error',
        examples: ['Message delivery failed due to invalid phone number'],
      })
      .exactOptional(),
    occurrence_timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Unix timestamp when the delivery status occurrence happened',
        examples: [1640995200],
      }),
    status_timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Unix timestamp when the status was recorded', examples: [1640995205] })
      .exactOptional(),
    application: ApplicationNodeSchema.exactOptional(),
  })
  .meta({ description: 'Message delivery status occurrence with detailed event information' })

export type WhatsAppBusinessMessageDeliveryStatusOccurrence = z.infer<
  typeof WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema
>

export const WhatsAppMessageHistoryEventsEdgeSchema = z
  .object({
    cursor: z
      .string()
      .meta({
        description: 'Pagination cursor for this edge',
        examples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
      })
      .exactOptional(),
    node: WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema,
  })
  .meta({
    description: 'Edge containing message delivery status occurrence with pagination cursor',
  })

export type WhatsAppMessageHistoryEventsEdge = z.infer<
  typeof WhatsAppMessageHistoryEventsEdgeSchema
>

export const WhatsAppMessageDeliveryStatus1Schema = z
  .enum(['ACCEPTED', 'DELIVERED', 'ERROR', 'READ', 'SENT'])
  .meta({ description: 'Message delivery status', examples: ['DELIVERED'] })

export type WhatsAppMessageDeliveryStatus1 = z.infer<typeof WhatsAppMessageDeliveryStatus1Schema>

export const ApplicationNode1Schema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the Meta application',
        examples: ['9876543210987654'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'Name of the Meta application',
        examples: ['WhatsApp Business API Client'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Meta application that processed the delivery status event' })

export type ApplicationNode1 = z.infer<typeof ApplicationNode1Schema>

export const MessageHistoryEventsResponseSchema = z
  .object({
    data: z
      .array(WhatsAppMessageHistoryEventsEdgeSchema)
      .meta({ description: 'Array of message history event edges' })
      .exactOptional(),
    paging: PaginationInfoSchema.exactOptional(),
  })
  .meta({ description: 'Paginated response containing message history events' })

export type MessageHistoryEventsResponse = z.infer<typeof MessageHistoryEventsResponseSchema>

export const PaginationInfo1Schema = z
  .object({
    cursors: z
      .object({
        before: z
          .string()
          .meta({ description: 'Cursor for the previous page of results', examples: ['MAZDZD'] })
          .exactOptional(),
        after: z
          .string()
          .meta({
            description: 'Cursor for the next page of results',
            examples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
          })
          .exactOptional(),
      })
      .meta({ description: 'Pagination cursors for navigation' })
      .exactOptional(),
    previous: z
      .url()
      .meta({
        description: 'URL for the previous page of results',
        examples: ['https://graph.facebook.com/v23.0/1234567890123456/events?before=MAZDZD'],
      })
      .exactOptional(),
    next: z
      .url()
      .meta({
        description: 'URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/events?after=MTAxNTExOTQ1MjAwNzI5NDE=',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Pagination information for navigating through results' })

export type PaginationInfo1 = z.infer<typeof PaginationInfo1Schema>

export const WhatsAppBusinessAccountMigrationStatusSchema = z
  .enum(['ACCEPTED', 'COMPLETED', 'INITIATED', 'REJECTED'])
  .meta({
    description: 'Current status of the WhatsApp Business Account migration intent',
    examples: ['INITIATED'],
  })

export type WhatsAppBusinessAccountMigrationStatus = z.infer<
  typeof WhatsAppBusinessAccountMigrationStatusSchema
>

export const WhatsAppBusinessAccountMigrationIntentSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the migration intent',
        examples: ['1234567890123456'],
      }),
    status: WhatsAppBusinessAccountMigrationStatusSchema,
  })
  .meta({ description: 'WhatsApp Business Account migration intent details and status' })

export type WhatsAppBusinessAccountMigrationIntent = z.infer<
  typeof WhatsAppBusinessAccountMigrationIntentSchema
>

export const PreVerifiedPhoneNumberValidationSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the pre-verified phone number',
        examples: ['1234567890123456'],
      })
      .exactOptional(),
    country_prefix: z
      .int()
      .min(1)
      .max(999)
      .meta({ description: 'Country code prefix for the phone number', examples: [1] })
      .exactOptional(),
    display_phone_number: z
      .string()
      .meta({
        description: 'Formatted display version of the phone number',
        examples: ['+1 (555) 123-4567'],
      })
      .exactOptional(),
    error_msg: z
      .string()
      .meta({
        description: 'Error message if validation failed',
        examples: ['Phone number format is invalid'],
      })
      .exactOptional(),
    is_input_id_valid: z
      .boolean()
      .meta({ description: 'Whether the provided phone number ID is valid', examples: [true] }),
  })
  .meta({ description: 'Pre-verified phone number validation details and status' })

export type PreVerifiedPhoneNumberValidation = z.infer<
  typeof PreVerifiedPhoneNumberValidationSchema
>

export const BusinessPartnerSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the partner business',
        examples: ['1234567890123456'],
      }),
    name: z
      .string()
      .meta({
        description: 'Name of the partner business',
        examples: ['Partner Business Solutions Inc'],
      }),
    created_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 timestamp when the business was created',
        examples: ['2023-01-15T10:30:00Z'],
      })
      .exactOptional(),
    updated_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 timestamp when the business was last updated',
        examples: ['2023-06-20T14:45:30Z'],
      })
      .exactOptional(),
    verification_status: z
      .enum(['not_verified', 'pending', 'verified'])
      .meta({ description: 'Business verification status', examples: ['verified'] })
      .exactOptional(),
    primary_page: z
      .string()
      .meta({
        description: 'Primary Facebook Page ID associated with the business',
        examples: ['9876543210987654'],
      })
      .exactOptional(),
    timezone_id: z
      .int()
      .meta({ description: 'Timezone identifier for the business location', examples: [1] })
      .exactOptional(),
    two_factor_type: z
      .enum(['none', 'admin_required'])
      .meta({
        description: 'Two-factor authentication method configured for the business',
        examples: ['admin_required'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Business entity that has partner access to the pre-verified phone number' })

export type BusinessPartner = z.infer<typeof BusinessPartnerSchema>

export const WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema = z
  .object({
    data: z
      .array(BusinessPartnerSchema)
      .meta({
        description: 'List of partner businesses with access to the pre-verified phone number',
      }),
    paging: CursorPagingSchema.exactOptional(),
  })
  .meta({ description: 'Response containing partner businesses for a pre-verified phone number' })

export type WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponse = z.infer<
  typeof WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema
>

export const CursorPaging5Schema = z
  .object({
    cursors: z
      .object({
        before: z
          .string()
          .meta({
            description: 'Cursor pointing to the start of the page of data that has been returned',
            examples: ['MAZDZD'],
          })
          .exactOptional(),
        after: z
          .string()
          .meta({
            description: 'Cursor pointing to the end of the page of data that has been returned',
            examples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
          })
          .exactOptional(),
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description: 'Graph API endpoint URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/partners?after=MTAxNTExOTQ1MjAwNzI5NDE%3D',
        ],
      })
      .exactOptional(),
    previous: z
      .string()
      .meta({
        description: 'Graph API endpoint URL for the previous page of results',
        examples: ['https://graph.facebook.com/v23.0/1234567890123456/partners?before=MAZDZD'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Cursor-based pagination information' })

export type CursorPaging5 = z.infer<typeof CursorPaging5Schema>

export const PhoneVerificationMethodCodeSchema = z
  .enum(['SMS', 'VOICE'])
  .meta({ description: 'Method for receiving the verification code', examples: ['SMS'] })

export type PhoneVerificationMethodCode = z.infer<typeof PhoneVerificationMethodCodeSchema>

export const RequestCodeRequest1Schema = z
  .object({
    code_method: PhoneVerificationMethodCodeSchema,
    language: z
      .string()
      .meta({
        description:
          'Language/locale code for the verification message. Must be a valid locale identifier.\nThe verification message will be sent in this language if supported.\nSupports various formats including xx_XX, xx-XX, and extended locale codes.\n',
        examples: ['en_US'],
      }),
  })
  .meta({ description: 'Request body for requesting verification code' })

export type RequestCodeRequest1 = z.infer<typeof RequestCodeRequest1Schema>

export const RequestCodeResponse1Schema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates whether the verification code request was successful',
        examples: [true],
      }),
  })
  .meta({ description: 'Response after successfully requesting verification code' })

export type RequestCodeResponse1 = z.infer<typeof RequestCodeResponse1Schema>

export const VerifyCodeRequest2Schema = z
  .object({
    code: z
      .string()
      .regex(/^[0-9]+$/)
      .min(4)
      .max(8)
      .meta({
        description:
          'The numeric verification code received via SMS or voice call.\nThis code is provided after calling the request_code endpoint.\n',
        examples: ['123456'],
      }),
  })
  .meta({ description: 'Request payload for verifying OTP code' })

export type VerifyCodeRequest2 = z.infer<typeof VerifyCodeRequest2Schema>

export const VerifyCodeResponse1Schema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates whether the code verification was successful',
        examples: [true],
      }),
  })
  .meta({ description: 'Response indicating successful code verification' })

export type VerifyCodeResponse1 = z.infer<typeof VerifyCodeResponse1Schema>

export const GraphAPIError9Schema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({
          description: 'Human-readable error message',
          examples: ['Invalid verification code'],
        }),
      type: z.string().meta({ description: 'Error category type', examples: ['OAuthException'] }),
      code: z.int().meta({ description: 'Numeric error code', examples: [100] }),
      error_subcode: z
        .int()
        .meta({ description: 'More specific error subcode when available', examples: [33] })
        .exactOptional(),
      fbtrace_id: z
        .string()
        .meta({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        })
        .exactOptional(),
      is_transient: z
        .boolean()
        .meta({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        })
        .exactOptional(),
      error_user_title: z
        .string()
        .meta({
          description: 'User-friendly error title for display purposes',
          examples: ['Verification Failed'],
        })
        .exactOptional(),
      error_user_msg: z
        .string()
        .meta({
          description: 'User-friendly error message for display purposes',
          examples: ['The verification code you entered is invalid or has expired'],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Standard Graph API error response' })

export type GraphAPIError9 = z.infer<typeof GraphAPIError9Schema>

export const WhatsAppBusinessSolutionAccessTokenSchema = z
  .object({
    access_token: z
      .string()
      .meta({
        description: 'Granular BISU access token for accessing customer business resources',
        examples: ['YOUR_GRANULAR_BISU_ACCESS_TOKEN'],
      }),
    expires_at: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'Unix timestamp indicating when the access token expires',
        examples: [1735689600],
      }),
  })
  .meta({ description: 'Granular BISU access token response for Multi-Partner Solution partners' })

export type WhatsAppBusinessSolutionAccessToken = z.infer<
  typeof WhatsAppBusinessSolutionAccessTokenSchema
>

export const WhatsAppBusinessSolution1Schema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the WhatsApp Business Solution',
        examples: ['12345678901234567'],
      }),
    name: z
      .string()
      .min(2)
      .max(75)
      .meta({
        description: 'Human-readable name for the solution (UGC text, 2-75 characters)',
        examples: ['Sample Business Solution Partnership'],
      }),
    status: WhatsAppBusinessSolutionStatusSchema,
    status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
    owner_permissions: z
      .array(WhatsAppBusinessAccountPermissionTaskSchema)
      .meta({
        description: 'Array of permissions granted to the solution owner',
        examples: [['MANAGE', 'DEVELOP']],
      })
      .exactOptional(),
  })
  .meta({
    description: 'WhatsApp Business Multi-Partner Solution object with core node fields only',
  })

export type WhatsAppBusinessSolution1 = z.infer<typeof WhatsAppBusinessSolution1Schema>

export const WhatsAppBusinessSolutionStatus1Schema = z
  .enum(['DRAFT', 'INITIATED', 'ACTIVE', 'REJECTED', 'DEACTIVATED', 'PENDING_DEACTIVATION'])
  .meta({
    description: 'Current status of the WhatsApp Business Solution',
    examples: ['DEACTIVATED'],
  })

export type WhatsAppBusinessSolutionStatus1 = z.infer<typeof WhatsAppBusinessSolutionStatus1Schema>

export const WhatsAppBusinessSolutionPendingStatus1Schema = z
  .enum(['PENDING_ACTIVATION', 'PENDING_DEACTIVATION', 'NONE'])
  .meta({ description: 'Status of any pending requests for the solution', examples: ['NONE'] })

export type WhatsAppBusinessSolutionPendingStatus1 = z.infer<
  typeof WhatsAppBusinessSolutionPendingStatus1Schema
>

export const GraphAPIError10Schema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({
          description: 'Human-readable error message',
          examples: ['Invalid solution state for deactivation acceptance'],
        }),
      type: z
        .enum(['OAuthException', 'GraphMethodException', 'GraphAPIException'])
        .meta({ description: 'Error type classification', examples: ['GraphMethodException'] }),
      code: z.int().meta({ description: 'Numeric error code', examples: [100] }),
      error_subcode: z
        .int()
        .meta({ description: 'More specific error subcode', examples: [33] })
        .exactOptional(),
      fbtrace_id: z
        .string()
        .meta({ description: 'Internal trace ID for debugging', examples: ['FAKE_TRACE_ID_12345'] })
        .exactOptional(),
      is_transient: z
        .boolean()
        .meta({
          description: 'Whether this error might be resolved by retrying',
          examples: [false],
        })
        .exactOptional(),
      error_user_title: z
        .string()
        .meta({
          description: 'User-friendly error title',
          examples: ['Request Cannot Be Processed'],
        })
        .exactOptional(),
      error_user_msg: z
        .string()
        .meta({
          description: 'User-friendly error message',
          examples: ['The solution is not in a valid state to accept deactivation requests.'],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Standard Graph API error response' })

export type GraphAPIError10 = z.infer<typeof GraphAPIError10Schema>

export const WhatsAppBusinessSolutionAcceptRequestSchema = z
  .object({
    partner_app_id: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description:
          'ID of the partner application accepting the solution invitation.\nThis must match the app ID that received the original invitation.\n',
        examples: ['9876543210987654'],
      }),
    log_session_id: z
      .string()
      .meta({
        description:
          'Optional session identifier for logging and debugging purposes.\nUsed to track the acceptance flow across multiple API calls.\n',
        examples: ['session_12345_accept_solution'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request payload for accepting a Multi-Partner Solution invitation' })

export type WhatsAppBusinessSolutionAcceptRequest = z.infer<
  typeof WhatsAppBusinessSolutionAcceptRequestSchema
>

export const WhatsAppBusinessSolutionPartnerStatusSchema = z
  .enum(['DRAFT', 'INITIATED', 'NOTIFICATION_SENT', 'ACCEPTED', 'REJECTED', 'DEACTIVATED'])
  .meta({
    description: "Current status of the partner's participation in the Multi-Partner Solution",
    examples: ['ACCEPTED'],
  })

export type WhatsAppBusinessSolutionPartnerStatus = z.infer<
  typeof WhatsAppBusinessSolutionPartnerStatusSchema
>

export const WhatsAppBusinessSolutionAcceptResponseSchema = z
  .object({
    solution_id: z
      .string()
      .meta({
        description: 'ID of the Multi-Partner Solution that was accepted',
        examples: ['1234567890123456'],
      }),
    partner_status: WhatsAppBusinessSolutionPartnerStatusSchema,
    success: z
      .boolean()
      .meta({ description: 'Indicates whether the acceptance was successful', examples: [true] }),
    message: z
      .string()
      .meta({
        description: 'Human-readable confirmation message',
        examples: ['Solution partnership accepted successfully'],
      })
      .exactOptional(),
    update_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the acceptance was processed',
        examples: ['2024-01-15T10:30:00Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Successful response confirming solution acceptance' })

export type WhatsAppBusinessSolutionAcceptResponse = z.infer<
  typeof WhatsAppBusinessSolutionAcceptResponseSchema
>

export const WhatsAppBusinessSolution2Schema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the Multi-Partner Solution',
        examples: ['1234567890123456'],
      }),
    name: z
      .string()
      .min(2)
      .max(75)
      .meta({
        description: 'Human-readable name of the Multi-Partner Solution',
        examples: ['E-commerce Integration Solution'],
      }),
    status: WhatsAppBusinessSolutionStatusSchema,
    status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
    owner_app: ApplicationNodeSchema.exactOptional(),
    owner_permissions: z
      .array(WhatsAppBusinessAccountPermissionTaskSchema)
      .meta({
        description: 'List of WhatsApp Business Account permissions granted to the solution owner',
        examples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Multi-Partner Solution details after rejecting deactivation request' })

export type WhatsAppBusinessSolution2 = z.infer<typeof WhatsAppBusinessSolution2Schema>

export const GraphAPIError11Schema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({ description: 'Human-readable error message', examples: ['Invalid parameter'] }),
      type: z
        .string()
        .meta({ description: 'Error type classification', examples: ['OAuthException'] }),
      code: z.int().meta({ description: 'Numeric error code', examples: [100] }),
      error_subcode: z
        .int()
        .meta({ description: 'More specific error subcode when available', examples: [33] })
        .exactOptional(),
      fbtrace_id: z
        .string()
        .meta({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
        })
        .exactOptional(),
      is_transient: z
        .boolean()
        .meta({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        })
        .exactOptional(),
      error_user_title: z
        .string()
        .meta({
          description: 'User-friendly error title for display purposes',
          examples: ['Permission Denied'],
        })
        .exactOptional(),
      error_user_msg: z
        .string()
        .meta({
          description: 'User-friendly error message for display purposes',
          examples: ["Your app doesn't have permission to access this resource"],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Standard Graph API error response' })

export type GraphAPIError11 = z.infer<typeof GraphAPIError11Schema>

export const SolutionRejectRequestSchema = z
  .object({
    request_type: z
      .enum(['PARTNERSHIP_REQUEST', 'DEACTIVATION_REQUEST'])
      .meta({ description: 'Type of request being rejected', examples: ['PARTNERSHIP_REQUEST'] }),
    rejection_reason: z
      .string()
      .max(500)
      .meta({
        description: 'Optional reason for rejecting the request',
        examples: ['Partnership terms do not align with our business requirements'],
      })
      .exactOptional(),
    partner_app_id: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description:
          'The app ID of the requesting partner. Required when request_type is PARTNERSHIP_REQUEST, not used for DEACTIVATION_REQUEST',
        examples: ['1234567890123456'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request payload for rejecting a Multi-Partner Solution request' })

export type SolutionRejectRequest = z.infer<typeof SolutionRejectRequestSchema>

export const SolutionRejectResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({ description: 'Indicates whether the rejection was successful', examples: [true] }),
    solution_id: z
      .string()
      .meta({
        description: 'The ID of the Multi-Partner Solution',
        examples: ['1234567890123456'],
      }),
    rejected_request_type: z
      .enum(['PARTNERSHIP_REQUEST', 'DEACTIVATION_REQUEST'])
      .meta({
        description: 'Type of request that was rejected',
        examples: ['PARTNERSHIP_REQUEST'],
      }),
    rejection_timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 timestamp when the rejection was processed',
        examples: ['2024-01-15T10:30:00Z'],
      })
      .exactOptional(),
    partner_app_id: z
      .string()
      .meta({
        description:
          'App ID of the partner whose request was rejected (for partnership rejections)',
        examples: ['1234567890123456'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Successful response for solution rejection operation' })

export type SolutionRejectResponse = z.infer<typeof SolutionRejectResponseSchema>

export const WhatsAppBusinessSolutionDeactivationRequestSchema = z
  .object({
    reason: z
      .string()
      .max(500)
      .meta({
        description: 'Optional reason for the deactivation request',
        examples: ['Solution no longer needed for current business operations'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request payload for sending a Multi-Partner Solution deactivation request',
  })

export type WhatsAppBusinessSolutionDeactivationRequest = z.infer<
  typeof WhatsAppBusinessSolutionDeactivationRequestSchema
>

export const WhatsAppBusinessSolutionDeactivationResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates whether the deactivation request was successfully submitted',
        examples: [true],
      }),
    message: z
      .string()
      .meta({
        description: 'Human-readable message describing the result',
        examples: ['Deactivation request submitted successfully'],
      }),
    request_id: z
      .string()
      .meta({
        description: 'Unique identifier for tracking the deactivation request',
        examples: ['deactivation_req_1234567890'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Successful response for deactivation request submission' })

export type WhatsAppBusinessSolutionDeactivationResponse = z.infer<
  typeof WhatsAppBusinessSolutionDeactivationResponseSchema
>

export const WhatsAppBusinessAccountStatusSchema = z
  .enum(['ACTIVE', 'PENDING', 'RESTRICTED', 'DISABLED'])
  .meta({ description: 'Current status of the WhatsApp Business Account', examples: ['ACTIVE'] })

export type WhatsAppBusinessAccountStatus = z.infer<typeof WhatsAppBusinessAccountStatusSchema>

export const WhatsAppBusinessAccountPermissionSchema = z
  .enum([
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
  ])
  .meta({
    description: 'Permission level for WhatsApp Business Account access',
    examples: ['MANAGE'],
  })

export type WhatsAppBusinessAccountPermission = z.infer<
  typeof WhatsAppBusinessAccountPermissionSchema
>

export const AssignedWhatsAppBusinessAccountSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the WhatsApp Business Account',
        examples: ['1234567890123456'],
      }),
    name: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description: 'Display name of the WhatsApp Business Account',
        examples: ['Business Account Name'],
      }),
    status: WhatsAppBusinessAccountStatusSchema,
    assignment_date: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Date and time when the account was assigned to the user',
        examples: ['2023-10-15T14:30:00Z'],
      })
      .exactOptional(),
    permissions: z
      .array(WhatsAppBusinessAccountPermissionSchema)
      .meta({
        description: 'List of permissions granted to the user for this account',
        examples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']],
      })
      .exactOptional(),
    business_id: z
      .string()
      .meta({
        description: 'Business ID that owns this WhatsApp Business Account',
        examples: ['9876543210987654'],
      })
      .exactOptional(),
    phone_numbers: z
      .array(PhoneNumberInfoSchema)
      .meta({ description: 'Phone numbers associated with this WhatsApp Business Account' })
      .exactOptional(),
  })
  .meta({ description: 'WhatsApp Business Account assigned to a user' })

export type AssignedWhatsAppBusinessAccount = z.infer<typeof AssignedWhatsAppBusinessAccountSchema>

export const PhoneNumberInfo1Schema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Phone number ID', examples: ['1234567890'] })
      .exactOptional(),
    display_phone_number: z
      .string()
      .meta({ description: 'Formatted phone number for display', examples: ['+1 (555) 123-4567'] })
      .exactOptional(),
    verified_name: z
      .string()
      .meta({
        description: 'Verified business name for this phone number',
        examples: ['Business Name'],
      })
      .exactOptional(),
    status: z
      .enum(['CONNECTED', 'DISCONNECTED', 'MIGRATED', 'PENDING', 'DELETED'])
      .meta({ description: 'Status of the phone number', examples: ['CONNECTED'] })
      .exactOptional(),
  })
  .meta({ description: 'Phone number information for WhatsApp Business Account' })

export type PhoneNumberInfo1 = z.infer<typeof PhoneNumberInfo1Schema>

export const AssignedAccountsResponseSchema = z
  .object({
    data: z
      .array(AssignedWhatsAppBusinessAccountSchema)
      .meta({ description: 'List of assigned WhatsApp Business Accounts' }),
    paging: PagingInfoSchema.exactOptional(),
  })
  .meta({ description: 'Response containing assigned WhatsApp Business Accounts' })

export type AssignedAccountsResponse = z.infer<typeof AssignedAccountsResponseSchema>

export const PagingInfo1Schema = z
  .object({
    cursors: z
      .object({
        before: z.string().meta({ description: 'Cursor for the previous page' }).exactOptional(),
        after: z.string().meta({ description: 'Cursor for the next page' }).exactOptional(),
      })
      .exactOptional(),
    next: z.string().meta({ description: 'URL for the next page of results' }).exactOptional(),
    previous: z
      .string()
      .meta({ description: 'URL for the previous page of results' })
      .exactOptional(),
  })
  .meta({ description: 'Pagination information for the response' })

export type PagingInfo1 = z.infer<typeof PagingInfo1Schema>

export const WhatsAppAccountNumberStatusSchema = z
  .enum(['CONNECTED', 'DISCONNECTED', 'UNVERIFIED', 'PENDING', 'FLAGGED', 'RESTRICTED'])
  .meta({ description: 'Current status of the WhatsApp Account Number', examples: ['CONNECTED'] })

export type WhatsAppAccountNumberStatus = z.infer<typeof WhatsAppAccountNumberStatusSchema>

export const WhatsAppPhoneNumberQualityRatingSchema = z
  .enum(['GREEN', 'YELLOW', 'RED', 'NA'])
  .meta({
    description: 'Quality rating based on message delivery and user feedback',
    examples: ['GREEN'],
  })

export type WhatsAppPhoneNumberQualityRating = z.infer<
  typeof WhatsAppPhoneNumberQualityRatingSchema
>

export const WhatsAppCodeVerificationStatusSchema = z
  .enum(['VERIFIED', 'UNVERIFIED'])
  .meta({
    description: 'Two-step verification status for the phone number',
    examples: ['VERIFIED'],
  })

export type WhatsAppCodeVerificationStatus = z.infer<typeof WhatsAppCodeVerificationStatusSchema>

export const WhatsAppDisplayNameStatusSchema = z
  .enum(['APPROVED', 'AVAILABLE_WITHOUT_REVIEW', 'DECLINED', 'EXPIRED', 'PENDING_REVIEW', 'NONE'])
  .meta({
    description: 'Status of the display name associated with the phone number',
    examples: ['AVAILABLE_WITHOUT_REVIEW'],
  })

export type WhatsAppDisplayNameStatus = z.infer<typeof WhatsAppDisplayNameStatusSchema>

export const WhatsAppBusinessSandboxEligibilitySchema = z
  .enum(['LIVE', 'SANDBOX'])
  .meta({ description: 'Account mode indicating sandbox or live environment', examples: ['LIVE'] })

export type WhatsAppBusinessSandboxEligibility = z.infer<
  typeof WhatsAppBusinessSandboxEligibilitySchema
>

export const WhatsAppAccountNumberSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the WhatsApp Account Number',
        examples: ['1234567890123456'],
      }),
    display_phone_number: z
      .string()
      .meta({
        description: 'Phone number in international format for display purposes',
        examples: ['+1 631-555-5555'],
      }),
    verified_name: z
      .string()
      .meta({
        description: 'Business name verified for this phone number',
        examples: ["Jasper's Market"],
      })
      .exactOptional(),
    status: WhatsAppAccountNumberStatusSchema,
    quality_rating: WhatsAppPhoneNumberQualityRatingSchema.exactOptional(),
    country_code: z
      .string()
      .meta({ description: 'ISO 3166-1 alpha-2 country code', examples: ['US'] })
      .exactOptional(),
    country_dial_code: z
      .string()
      .meta({ description: 'Country dialing code', examples: ['1'] })
      .exactOptional(),
    code_verification_status: WhatsAppCodeVerificationStatusSchema.exactOptional(),
    name_status: WhatsAppDisplayNameStatusSchema.exactOptional(),
    messaging_limit_tier: z
      .enum(['TIER_50', 'TIER_250', 'TIER_1K', 'TIER_10K', 'TIER_100K', 'TIER_UNLIMITED'])
      .meta({
        description: 'Current messaging limit tier for the account number',
        examples: ['TIER_1K'],
      })
      .exactOptional(),
    account_mode: WhatsAppBusinessSandboxEligibilitySchema.exactOptional(),
    certificate: z
      .string()
      .meta({
        description: 'Business certificate information for the account number',
        examples: ['certificate_data_placeholder'],
      })
      .exactOptional(),
    is_official_business_account: z
      .boolean()
      .meta({ description: 'Whether this is an official business account', examples: [false] })
      .exactOptional(),
  })
  .meta({ description: 'WhatsApp Account Number details and configuration' })

export type WhatsAppAccountNumber = z.infer<typeof WhatsAppAccountNumberSchema>

export const BusinessNodeSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique identifier for the business', examples: ['9876543210987654'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the business', examples: ['Example Business Inc'] })
      .exactOptional(),
  })
  .meta({ description: 'Business entity associated with the user' })

export type BusinessNode = z.infer<typeof BusinessNodeSchema>

export const AssignedUserTypeSchema = z
  .enum(['BUSINESS_USER', 'SYSTEM_USER', 'PERSONAL_USER'])
  .meta({ description: 'Type of user assignment', examples: ['BUSINESS_USER'] })

export type AssignedUserType = z.infer<typeof AssignedUserTypeSchema>

export const AssignedUserSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the assigned user',
        examples: ['1234567890123456'],
      }),
    name: z
      .string()
      .meta({ description: 'Display name of the assigned user', examples: ['John Smith'] }),
    business: BusinessNodeSchema.exactOptional(),
    user_type: AssignedUserTypeSchema.exactOptional(),
  })
  .meta({ description: 'User assigned to WhatsApp Business Account with permissions' })

export type AssignedUser = z.infer<typeof AssignedUserSchema>

export const AssignedUsersSummarySchema = z
  .object({
    total_count: z
      .int()
      .meta({ description: 'Total number of assigned users', examples: [25] })
      .exactOptional(),
  })
  .meta({ description: 'Summary information about assigned users' })

export type AssignedUsersSummary = z.infer<typeof AssignedUsersSummarySchema>

export const AssignedUsersResponseSchema = z
  .object({
    data: z.array(AssignedUserSchema).meta({ description: 'Array of assigned users' }),
    paging: CursorPagingSchema.exactOptional(),
    summary: AssignedUsersSummarySchema.exactOptional(),
  })
  .meta({ description: 'Response containing list of assigned users with pagination' })

export type AssignedUsersResponse = z.infer<typeof AssignedUsersResponseSchema>

export const CursorPaging6Schema = z
  .object({
    cursors: z
      .object({
        before: z
          .string()
          .meta({
            description: 'Cursor pointing to the start of the page of data',
            examples: ['QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVVhF'],
          })
          .exactOptional(),
        after: z
          .string()
          .meta({
            description: 'Cursor pointing to the end of the page of data',
            examples: ['QVFIUjJ5M2wwdmtONVFHbDZAMVQ4OGJBQUFBQQ'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description: 'Graph API endpoint for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/assigned_users?access_token=YOUR_SYSTEM_USER_ACCESS_TOKEN&limit=25&after=QVFIUjJ5M2wwdmtONVFHbDZAMVQ4OGJBQUFBQQ',
        ],
      })
      .exactOptional(),
    previous: z
      .string()
      .meta({
        description: 'Graph API endpoint for the previous page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890123456/assigned_users?access_token=YOUR_SYSTEM_USER_ACCESS_TOKEN&limit=25&before=QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVVhF',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Cursor-based pagination information' })

export type CursorPaging6 = z.infer<typeof CursorPaging6Schema>

export const SuccessResponse1Schema = z
  .object({
    success: z
      .boolean()
      .meta({ description: 'Indicates whether the operation was successful', examples: [true] }),
  })
  .meta({ description: 'Standard success response for write operations' })

export type SuccessResponse1 = z.infer<typeof SuccessResponse1Schema>

export const BotCommandSchema = z
  .object({
    command_name: z
      .string()
      .regex(/^[a-zA-Z0-9_]+$/)
      .max(30)
      .meta({ description: 'Name of the bot command (without leading slash)', examples: ['help'] }),
    command_description: z
      .string()
      .max(256)
      .meta({
        description: 'Description of what the command does',
        examples: ['Get help with your order'],
      }),
  })
  .meta({ description: 'Bot command configuration for automated responses' })

export type BotCommand = z.infer<typeof BotCommandSchema>

export const ConversationalAutomationRequestSchema = z
  .object({
    enable_welcome_message: z
      .boolean()
      .default(false)
      .meta({
        description: 'Whether to enable welcome messages for new conversations',
        examples: [true],
      })
      .exactOptional(),
    prompts: z
      .array(
        z
          .string()
          .max(80)
          .meta({
            description: 'Individual conversation prompt text',
            examples: ['How can I help you today?'],
          }),
      )
      .max(3)
      .default([])
      .meta({
        description:
          'List of conversation prompts (ice breakers) to help guide customer interactions',
        examples: [
          [
            'How can I help you today?',
            'What product are you interested in?',
            'Do you need support?',
          ],
        ],
      })
      .exactOptional(),
    commands: z
      .array(BotCommandSchema)
      .max(30)
      .default([])
      .meta({
        description: 'List of bot commands for automated responses',
        examples: [
          [
            { command_name: 'help', command_description: 'Get help with your order' },
            { command_name: 'status', command_description: 'Check your order status' },
          ],
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request payload for configuring conversational automation settings' })

export type ConversationalAutomationRequest = z.infer<typeof ConversationalAutomationRequestSchema>

export const ConversationalAutomationResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates whether the automation configuration was successful',
        examples: [true],
      }),
  })
  .meta({ description: 'Response after successfully configuring conversational automation' })

export type ConversationalAutomationResponse = z.infer<
  typeof ConversationalAutomationResponseSchema
>

export const BusinessRequestStatusSchema = z
  .enum(['APPROVE', 'DECLINE', 'IN_PROGRESS', 'EXPIRED', 'PENDING', 'CANCELED', 'INVALID'])
  .meta({ description: 'Current status of the business request', examples: ['IN_PROGRESS'] })

export type BusinessRequestStatus = z.infer<typeof BusinessRequestStatusSchema>

export const BusinessOwnedObjectOnBehalfOfRequestSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the on-behalf request',
        examples: ['1234567890123456'],
      }),
    status: BusinessRequestStatusSchema,
    business_owned_object: z
      .string()
      .meta({
        description: 'ID of the business owned object (WhatsApp Business Account) for this request',
        examples: ['9876543210987654'],
      }),
    receiving_business: BusinessNodeSchema.exactOptional(),
    requesting_business: BusinessNodeSchema.exactOptional(),
  })
  .meta({ description: 'On-behalf request details for business owned objects' })

export type BusinessOwnedObjectOnBehalfOfRequest = z.infer<
  typeof BusinessOwnedObjectOnBehalfOfRequestSchema
>

export const BusinessNode1Schema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique identifier for the business', examples: ['5678901234567890'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Name of the business', examples: ['Example Business Inc'] })
      .exactOptional(),
  })
  .meta({ description: 'Business entity information' })

export type BusinessNode1 = z.infer<typeof BusinessNode1Schema>

export const PaginationInfo2Schema = z
  .object({
    cursors: z
      .object({
        before: z
          .string()
          .meta({
            description: 'Cursor pointing to the start of the page',
            examples: ['CURSOR_BEFORE_PLACEHOLDER'],
          })
          .exactOptional(),
        after: z
          .string()
          .meta({
            description: 'Cursor pointing to the end of the page',
            examples: ['CURSOR_AFTER_PLACEHOLDER'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    paging: z
      .object({
        previous: z
          .string()
          .meta({
            description: 'URL for the previous page of results',
            examples: [
              'https://graph.facebook.com/v23.0/1234567890123456/in_progress_onbehalf_request?before=CURSOR_BEFORE_PLACEHOLDER',
            ],
          })
          .exactOptional(),
        next: z
          .string()
          .meta({
            description: 'URL for the next page of results',
            examples: [
              'https://graph.facebook.com/v23.0/1234567890123456/in_progress_onbehalf_request?after=CURSOR_AFTER_PLACEHOLDER',
            ],
          })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Pagination information for cursor-based pagination' })

export type PaginationInfo2 = z.infer<typeof PaginationInfo2Schema>

export const InProgressOnBehalfRequestResponseSchema = z
  .object({
    data: z
      .array(BusinessOwnedObjectOnBehalfOfRequestSchema)
      .meta({ description: 'Array of in-progress on-behalf requests' }),
    paging: PaginationInfoSchema.exactOptional(),
  })
  .meta({ description: 'Response containing in-progress on-behalf requests with pagination' })

export type InProgressOnBehalfRequestResponse = z.infer<
  typeof InProgressOnBehalfRequestResponseSchema
>

export const OBOMobilityIntentNodeSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the OBO Mobility Intent Node',
        examples: ['1234567890123456'],
      }),
    waba: WhatsAppBusinessAccountSchema,
    solution: WhatsAppBusinessSolutionSchema,
    status: z
      .enum(['PENDING', 'ACTIVE', 'COMPLETED', 'CANCELLED', 'FAILED'])
      .meta({ description: 'Current status of the OBO mobility intent', examples: ['ACTIVE'] })
      .exactOptional(),
    created_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the OBO mobility intent was created (ISO 8601 format)',
        examples: ['2024-01-15T10:30:00Z'],
      })
      .exactOptional(),
    updated_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the OBO mobility intent was last updated (ISO 8601 format)',
        examples: ['2024-01-15T14:45:00Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'WhatsApp Business Account OBO Mobility Intent Node' })

export type OBOMobilityIntentNode = z.infer<typeof OBOMobilityIntentNodeSchema>

export const WhatsAppBusinessAccount2Schema = z
  .object({
    id: z
      .string()
      .meta({ description: 'WhatsApp Business Account ID', examples: ['1234567890123456'] }),
    name: z
      .string()
      .meta({ description: 'Business account name', examples: ['My Business Account'] }),
    status: z
      .enum(['ACTIVE', 'INACTIVE', 'PENDING'])
      .meta({ description: 'Current status of the business account', examples: ['ACTIVE'] })
      .exactOptional(),
  })
  .meta({ description: 'WhatsApp Business Account information' })

export type WhatsAppBusinessAccount2 = z.infer<typeof WhatsAppBusinessAccount2Schema>

export const WhatsAppBusinessSolution3Schema = z
  .object({
    id: z.string().meta({ description: 'Solution ID', examples: ['2345678901234567'] }),
    name: z.string().meta({ description: 'Solution name', examples: ['My Business Solution'] }),
    partner_id: z
      .string()
      .meta({
        description: 'Partner ID associated with the solution',
        examples: ['3456789012345678'],
      })
      .exactOptional(),
    status: z
      .enum(['ACTIVE', 'INACTIVE', 'PENDING'])
      .meta({ description: 'Current status of the solution', examples: ['ACTIVE'] })
      .exactOptional(),
  })
  .meta({ description: 'WhatsApp Business Solution information' })

export type WhatsAppBusinessSolution3 = z.infer<typeof WhatsAppBusinessSolution3Schema>

export const MobilityIntentTypeSchema = z
  .enum([
    'INITIATE_TRANSFER',
    'CONFIRM_TRANSFER',
    'CANCEL_TRANSFER',
    'REQUEST_HANDOVER',
    'APPROVE_HANDOVER',
    'REJECT_HANDOVER',
  ])
  .meta({ description: 'Type of mobility intent operation', examples: ['INITIATE_TRANSFER'] })

export type MobilityIntentType = z.infer<typeof MobilityIntentTypeSchema>

export const OBOMobilityIntentRequestSchema = z
  .object({
    solution_id: z
      .string()
      .meta({
        description: 'Unique identifier for the WhatsApp Business Solution',
        examples: ['2345678901234567'],
      }),
    intent_type: MobilityIntentTypeSchema,
    target_solution_id: z
      .string()
      .meta({
        description: 'Target solution ID for mobility operations (required for transfers)',
        examples: ['3456789012345678'],
      })
      .exactOptional(),
    mobility_reason: z
      .string()
      .max(500)
      .meta({
        description: 'Reason for the mobility intent',
        examples: ['Transferring account management to new solution provider'],
      })
      .exactOptional(),
    scheduled_execution_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Scheduled time for mobility execution (ISO 8601 format)',
        examples: ['2024-12-01T10:00:00Z'],
      })
      .exactOptional(),
    metadata: z
      .any()
      .meta({
        description: 'Additional metadata for the mobility operation',
        examples: [
          {
            partner_approval_id: 'approval_123456',
            business_justification: 'Business restructuring',
          },
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request payload for OBO mobility intent operations' })

export type OBOMobilityIntentRequest = z.infer<typeof OBOMobilityIntentRequestSchema>

export const OBOMobilityIntentResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates if the mobility intent operation was successful',
        examples: [true],
      }),
    mobility_intent_id: z
      .string()
      .meta({
        description: 'Unique identifier for the mobility intent request',
        examples: ['obo_mobility_123456789'],
      }),
    status: z
      .enum(['PENDING', 'APPROVED', 'REJECTED', 'SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'FAILED'])
      .meta({ description: 'Current status of the mobility intent', examples: ['PENDING'] })
      .exactOptional(),
    estimated_completion_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Estimated completion time for the mobility operation (ISO 8601 format)',
        examples: ['2024-12-01T12:00:00Z'],
      })
      .exactOptional(),
    approval_required: z
      .boolean()
      .meta({
        description: 'Indicates if additional approval is required for the operation',
        examples: [true],
      })
      .exactOptional(),
    next_steps: z
      .array(z.string())
      .meta({
        description: 'List of next steps required to complete the mobility operation',
        examples: [['Await partner approval', 'Confirm transfer details']],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for OBO mobility intent operations' })

export type OBOMobilityIntentResponse = z.infer<typeof OBOMobilityIntentResponseSchema>

export const WhatsAppPhoneNumberStatusSchema = z
  .enum(['PENDING', 'LINKED', 'UNLINKED', 'DELETED', 'MIGRATED', 'BANNED', 'RESTRICTED'])
  .meta({
    description: 'Current status of the phone number in the WhatsApp Business Account',
    examples: ['PENDING'],
  })

export type WhatsAppPhoneNumberStatus = z.infer<typeof WhatsAppPhoneNumberStatusSchema>

export const WhatsAppBusinessUnifiedCertStatusSchema = z
  .enum([
    'APPROVED',
    'NAME_PENDING_REVIEW',
    'NAME_NOT_APPROVED',
    'ACCOUNT_REVIEW_NOT_STARTED',
    'LIMITED_ACCESS',
  ])
  .meta({
    description: 'Unified certification status combining business and name verification',
    examples: ['APPROVED'],
  })

export type WhatsAppBusinessUnifiedCertStatus = z.infer<
  typeof WhatsAppBusinessUnifiedCertStatusSchema
>

export const WhatsAppBusinessAccountHostPlatformSchema = z
  .enum(['CLOUD_API', 'ON_PREMISE', 'NOT_APPLICABLE'])
  .meta({ description: 'Platform hosting the WhatsApp Business Account', examples: ['CLOUD_API'] })

export type WhatsAppBusinessAccountHostPlatform = z.infer<
  typeof WhatsAppBusinessAccountHostPlatformSchema
>

export const WhatsAppBusinessAccountPhoneNumberSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the phone number status record',
        examples: ['1906385232743451'],
      }),
    display_phone_number: z
      .string()
      .meta({
        description: 'Phone number in international format for display purposes',
        examples: ['+1 631-555-5555'],
      }),
    verified_name: z
      .string()
      .meta({
        description: 'Business name verified for this phone number',
        examples: ["Jasper's Market"],
      })
      .exactOptional(),
    status: WhatsAppPhoneNumberStatusSchema,
    quality_rating: WhatsAppPhoneNumberQualityRatingSchema.exactOptional(),
    country_code: z
      .string()
      .meta({ description: 'ISO 3166-1 alpha-2 country code', examples: ['US'] })
      .exactOptional(),
    country_dial_code: z
      .string()
      .meta({ description: 'Country dialing code', examples: ['1'] })
      .exactOptional(),
    code_verification_status: WhatsAppCodeVerificationStatusSchema.exactOptional(),
    unified_cert_status: WhatsAppBusinessUnifiedCertStatusSchema.exactOptional(),
    account_mode: WhatsAppBusinessSandboxEligibilitySchema.exactOptional(),
    host_platform: WhatsAppBusinessAccountHostPlatformSchema.exactOptional(),
    messaging_limit_tier: z
      .enum(['TIER_50', 'TIER_250', 'TIER_1K', 'TIER_10K', 'TIER_100K', 'TIER_UNLIMITED'])
      .meta({
        description: 'Current messaging limit tier for the phone number',
        examples: ['TIER_1K'],
      })
      .exactOptional(),
    is_official_business_account: z
      .boolean()
      .meta({ description: 'Whether this is an official business account', examples: [true] })
      .exactOptional(),
    username: z
      .string()
      .nullable()
      .meta({
        description: 'WhatsApp username for the business account (if available)',
        examples: ['business_username'],
      })
      .exactOptional(),
  })
  .meta({ description: 'WhatsApp Business Account phone number details and status information' })

export type WhatsAppBusinessAccountPhoneNumber = z.infer<
  typeof WhatsAppBusinessAccountPhoneNumberSchema
>

export const WhatsAppPhoneNumberQualityRating1Schema = z
  .enum(['GREEN', 'YELLOW', 'RED', 'UNKNOWN'])
  .meta({
    description: 'Quality rating for the phone number based on messaging patterns',
    examples: ['GREEN'],
  })

export type WhatsAppPhoneNumberQualityRating1 = z.infer<
  typeof WhatsAppPhoneNumberQualityRating1Schema
>

export const WhatsAppCodeVerificationStatus1Schema = z
  .enum(['VERIFIED', 'NOT_VERIFIED'])
  .meta({ description: 'Status of phone number verification code', examples: ['NOT_VERIFIED'] })

export type WhatsAppCodeVerificationStatus1 = z.infer<typeof WhatsAppCodeVerificationStatus1Schema>

export const WhatsAppBusinessSandboxEligibility1Schema = z
  .enum(['LIVE', 'SANDBOX'])
  .meta({
    description: 'Account mode indicating sandbox or live environment eligibility',
    examples: ['LIVE'],
  })

export type WhatsAppBusinessSandboxEligibility1 = z.infer<
  typeof WhatsAppBusinessSandboxEligibility1Schema
>

export const WhatsAppBusinessAccountPhoneNumbersConnectionSchema = z
  .object({
    data: z
      .array(WhatsAppBusinessAccountPhoneNumberSchema)
      .meta({ description: 'Array of phone number records' }),
    paging: CursorPagingSchema.exactOptional(),
  })
  .meta({ description: 'Paginated collection of WhatsApp Business Account phone numbers' })

export type WhatsAppBusinessAccountPhoneNumbersConnection = z.infer<
  typeof WhatsAppBusinessAccountPhoneNumbersConnectionSchema
>

export const CursorPaging7Schema = z
  .object({
    cursors: z
      .object({
        before: z
          .string()
          .meta({ description: 'Cursor pointing to the start of the page' })
          .exactOptional(),
        after: z
          .string()
          .meta({ description: 'Cursor pointing to the end of the page' })
          .exactOptional(),
      })
      .exactOptional(),
    previous: z
      .string()
      .meta({ description: 'URL for the previous page of results' })
      .exactOptional(),
    next: z.string().meta({ description: 'URL for the next page of results' }).exactOptional(),
  })
  .meta({ description: 'Cursor-based pagination information' })

export type CursorPaging7 = z.infer<typeof CursorPaging7Schema>

export const PhoneNumberCreateRequestSchema = z
  .object({
    phone_number: z
      .string()
      .regex(/^[1-9][0-9]{6,14}$/)
      .meta({
        description: 'Phone number in E.164 format without the + prefix',
        examples: ['16315551000'],
      }),
    verified_name: z
      .string()
      .min(2)
      .max(75)
      .meta({
        description: 'Business name to be verified for this phone number',
        examples: ['My Business Name'],
      }),
    cc: z
      .string()
      .regex(/^[0-9]{1,3}$/)
      .meta({ description: 'Country code for the phone number', examples: ['1'] })
      .exactOptional(),
    migrate_phone_number: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether this is a phone number migration from on-premises' })
      .exactOptional(),
    preverified_id: z
      .string()
      .meta({
        description: 'Pre-verified phone number ID for BSP scenarios',
        examples: ['preverified_12345'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request payload for creating a new phone number registration' })

export type PhoneNumberCreateRequest = z.infer<typeof PhoneNumberCreateRequestSchema>

export const PhoneNumberCreateResponseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the created phone number status record',
        examples: ['1906385232743451'],
      }),
  })
  .meta({ description: 'Response after successfully creating a phone number registration' })

export type PhoneNumberCreateResponse = z.infer<typeof PhoneNumberCreateResponseSchema>

export const WhatsAppScheduleStatusSchema = z
  .enum(['ACTIVE', 'INACTIVE', 'PAUSED', 'EXPIRED', 'DRAFT'])
  .meta({ description: 'Current status of the schedule', examples: ['ACTIVE'] })

export type WhatsAppScheduleStatus = z.infer<typeof WhatsAppScheduleStatusSchema>

export const WhatsAppScheduleTypeSchema = z
  .enum([
    'BUSINESS_HOURS',
    'AUTOMATED_RESPONSE',
    'MESSAGE_CAMPAIGN',
    'MAINTENANCE_WINDOW',
    'CUSTOM',
  ])
  .meta({ description: 'Type of schedule configuration', examples: ['BUSINESS_HOURS'] })

export type WhatsAppScheduleType = z.infer<typeof WhatsAppScheduleTypeSchema>

export const DayOfWeekSchema = z
  .enum(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'])
  .meta({ description: 'Day of the week', examples: ['MONDAY'] })

export type DayOfWeek = z.infer<typeof DayOfWeekSchema>

export const RecurrencePatternSchema = z
  .object({
    frequency: z
      .enum(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'])
      .meta({ examples: ['WEEKLY'] })
      .exactOptional(),
    interval: z
      .int()
      .min(1)
      .meta({ description: 'Interval between recurrences', examples: [1] })
      .exactOptional(),
    end_date: z.iso
      .date()
      .meta({ description: 'End date for the recurrence pattern', examples: ['2024-12-31'] })
      .exactOptional(),
  })
  .meta({ description: 'Pattern for recurring schedules' })

export type RecurrencePattern = z.infer<typeof RecurrencePatternSchema>

export const WhatsAppBusinessAccountScheduleSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'Unique identifier for the schedule', examples: ['1234567890123456'] }),
    name: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description: 'Human-readable name for the schedule',
        examples: ['Daily Business Hours Schedule'],
      }),
    status: WhatsAppScheduleStatusSchema,
    schedule_type: WhatsAppScheduleTypeSchema,
    description: z
      .string()
      .max(500)
      .meta({
        description: 'Optional description of the schedule purpose',
        examples: ['Automated responses during business hours'],
      })
      .exactOptional(),
    start_time: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .meta({ description: 'Schedule start time in HH:MM format', examples: ['09:00'] })
      .exactOptional(),
    end_time: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .meta({ description: 'Schedule end time in HH:MM format', examples: ['17:00'] })
      .exactOptional(),
    timezone: z
      .string()
      .meta({ description: 'Timezone identifier for the schedule', examples: ['America/New_York'] })
      .exactOptional(),
    days_of_week: z
      .array(DayOfWeekSchema)
      .meta({
        description: 'Days of the week when the schedule is active',
        examples: [['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']],
      })
      .exactOptional(),
    created_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 timestamp when the schedule was created',
        examples: ['2024-01-15T10:30:00Z'],
      })
      .exactOptional(),
    updated_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 timestamp when the schedule was last updated',
        examples: ['2024-01-20T14:45:00Z'],
      })
      .exactOptional(),
    is_active: z
      .boolean()
      .meta({ description: 'Whether the schedule is currently active', examples: [true] })
      .exactOptional(),
    recurrence_pattern: RecurrencePatternSchema.exactOptional(),
  })
  .meta({ description: 'WhatsApp Business Account schedule configuration and details' })

export type WhatsAppBusinessAccountSchedule = z.infer<typeof WhatsAppBusinessAccountScheduleSchema>

export const WhatsAppBusinessAccountSchedulesConnectionSchema = z
  .object({
    data: z
      .array(WhatsAppBusinessAccountScheduleSchema)
      .meta({ description: 'Array of schedule records' }),
    paging: CursorPagingSchema.exactOptional(),
  })
  .meta({ description: 'Paginated collection of WhatsApp Business Account schedules' })

export type WhatsAppBusinessAccountSchedulesConnection = z.infer<
  typeof WhatsAppBusinessAccountSchedulesConnectionSchema
>

export const CursorPaging8Schema = z
  .object({
    cursors: z
      .object({
        before: z
          .string()
          .meta({ description: 'Cursor pointing to the start of the page' })
          .exactOptional(),
        after: z
          .string()
          .meta({ description: 'Cursor pointing to the end of the page' })
          .exactOptional(),
      })
      .exactOptional(),
    previous: z
      .string()
      .meta({ description: 'URL for the previous page of results' })
      .exactOptional(),
    next: z.string().meta({ description: 'URL for the next page of results' }).exactOptional(),
  })
  .meta({ description: 'Cursor-based pagination information' })

export type CursorPaging8 = z.infer<typeof CursorPaging8Schema>

export const ScheduleCreateRequestSchema = z
  .object({
    name: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description: 'Human-readable name for the schedule',
        examples: ['Business Hours Schedule'],
      }),
    schedule_type: WhatsAppScheduleTypeSchema,
    description: z
      .string()
      .max(500)
      .meta({
        description: 'Optional description of the schedule purpose',
        examples: ['Automated responses during business hours'],
      })
      .exactOptional(),
    start_time: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .meta({ description: 'Schedule start time in HH:MM format', examples: ['09:00'] }),
    end_time: z
      .string()
      .regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      )
      .meta({ description: 'Schedule end time in HH:MM format', examples: ['17:00'] }),
    timezone: z
      .string()
      .default('UTC')
      .meta({ description: 'Timezone identifier for the schedule', examples: ['America/New_York'] })
      .exactOptional(),
    days_of_week: z
      .array(DayOfWeekSchema)
      .meta({
        description: 'Days of the week when the schedule is active',
        examples: [['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']],
      })
      .exactOptional(),
    is_active: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether the schedule should be active upon creation' })
      .exactOptional(),
    recurrence_pattern: RecurrencePatternSchema.exactOptional(),
  })
  .meta({ description: 'Request payload for creating a new schedule' })

export type ScheduleCreateRequest = z.infer<typeof ScheduleCreateRequestSchema>

export const ScheduleCreateResponseSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the created schedule',
        examples: ['1234567890123456'],
      }),
  })
  .meta({ description: 'Response after successfully creating a schedule' })

export type ScheduleCreateResponse = z.infer<typeof ScheduleCreateResponseSchema>

export const SetOBOMobilityIntentRequestSchema = z
  .object({
    waba_id: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description: 'WhatsApp Business Account ID for which to set OBO mobility intent',
        examples: ['1234567890123456'],
      }),
    solution_id: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description: 'Unique identifier for the Multi-Partner Solution',
        examples: ['2345678901234567'],
      })
      .exactOptional(),
    app_id: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description: 'Application ID requesting OBO mobility intent',
        examples: ['3456789012345678'],
      })
      .exactOptional(),
    actor_id: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description: 'Actor ID performing the OBO mobility intent operation',
        examples: ['4567890123456789'],
      })
      .exactOptional(),
    client_mutation_id: z
      .string()
      .max(255)
      .meta({
        description: 'Client-provided mutation identifier for request tracking',
        examples: ['obo_mobility_intent_mutation_123'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request payload for setting OBO mobility intent' })

export type SetOBOMobilityIntentRequest = z.infer<typeof SetOBOMobilityIntentRequestSchema>

export const SetOBOMobilityIntentResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates if the OBO mobility intent was set successfully',
        examples: [true],
      }),
    intent_id: z
      .string()
      .meta({
        description: 'Unique identifier for the created OBO mobility intent',
        examples: ['obo_intent_987654321'],
      })
      .exactOptional(),
    client_mutation_id: z
      .string()
      .meta({
        description: 'Client-provided mutation identifier echoed back',
        examples: ['obo_mobility_intent_mutation_123'],
      })
      .exactOptional(),
    error_msg: z
      .string()
      .meta({ description: 'Error message if the operation failed', examples: [null] })
      .exactOptional(),
  })
  .meta({ description: 'Response for setting OBO mobility intent' })

export type SetOBOMobilityIntentResponse = z.infer<typeof SetOBOMobilityIntentResponseSchema>

export const SolutionMigrationIntentSchema = z
  .enum(['INITIATE_MIGRATION', 'CANCEL_MIGRATION', 'CONFIRM_MIGRATION', 'SCHEDULE_MIGRATION'])
  .meta({ description: 'Intent for solution migration', examples: ['INITIATE_MIGRATION'] })

export type SolutionMigrationIntent = z.infer<typeof SolutionMigrationIntentSchema>

export const SetSolutionMigrationIntentRequestSchema = z
  .object({
    solution_id: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description: 'Unique identifier for the Multi-Partner Solution',
        examples: ['1234567890123456'],
      }),
    migration_intent: SolutionMigrationIntentSchema,
    target_solution_id: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description: 'Target solution ID for migration (required for certain migration intents)',
        examples: ['2345678901234567'],
      })
      .exactOptional(),
    migration_reason: z
      .string()
      .max(500)
      .meta({
        description: 'Reason for the migration intent',
        examples: ['Migrating to new solution provider for enhanced features'],
      })
      .exactOptional(),
    scheduled_migration_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Scheduled time for migration execution (ISO 8601 format)',
        examples: ['2024-12-01T10:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request payload for setting solution migration intent' })

export type SetSolutionMigrationIntentRequest = z.infer<
  typeof SetSolutionMigrationIntentRequestSchema
>

export const SetSolutionMigrationIntentResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates if the migration intent was set successfully',
        examples: [true],
      }),
    migration_intent_id: z
      .string()
      .meta({
        description: 'Unique identifier for the migration intent request',
        examples: ['migration_intent_123456789'],
      }),
    status: z
      .enum(['PENDING', 'APPROVED', 'REJECTED', 'SCHEDULED'])
      .meta({ description: 'Current status of the migration intent', examples: ['PENDING'] })
      .exactOptional(),
    estimated_completion_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Estimated completion time for the migration (ISO 8601 format)',
        examples: ['2024-12-01T12:00:00Z'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response for setting solution migration intent' })

export type SetSolutionMigrationIntentResponse = z.infer<
  typeof SetSolutionMigrationIntentResponseSchema
>

export const SolutionsListSchema = z
  .object({
    data: z
      .array(WhatsAppBusinessSolutionSchema)
      .meta({ description: 'Array of Multi-Partner Solutions associated with the WABA' }),
    paging: PagingSchema.exactOptional(),
  })
  .meta({ description: 'Paginated list of Multi-Partner Solutions' })

export type SolutionsList = z.infer<typeof SolutionsListSchema>

export const Paging1Schema = z
  .object({
    cursors: z
      .object({
        before: z
          .string()
          .meta({
            description: 'Cursor pointing to the start of the page of data that has been returned',
            examples: ['FAKE_CURSOR_BEFORE_123ABC'],
          })
          .exactOptional(),
        after: z
          .string()
          .meta({
            description: 'Cursor pointing to the end of the page of data that has been returned',
            examples: ['FAKE_CURSOR_AFTER_456DEF'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    previous: z
      .string()
      .meta({
        description: 'Graph API endpoint URL for the previous page of data',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/solutions?limit=25&before=FAKE_CURSOR_BEFORE_123ABC',
        ],
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description: 'Graph API endpoint URL for the next page of data',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/solutions?limit=25&after=FAKE_CURSOR_AFTER_456DEF',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Pagination information for cursor-based pagination' })

export type Paging1 = z.infer<typeof Paging1Schema>

export const GraphAPIError12Schema = z
  .object({
    error: z.object({
      message: z
        .string()
        .meta({ description: 'Human-readable error message', examples: ['Invalid parameter'] }),
      type: z.string().meta({ description: 'Error category type', examples: ['OAuthException'] }),
      code: z.int().meta({ description: 'Numeric error code', examples: [100] }),
      error_subcode: z
        .int()
        .meta({ description: 'More specific error subcode when available', examples: [33] })
        .exactOptional(),
      fbtrace_id: z
        .string()
        .meta({
          description: 'Unique identifier for debugging and support requests with Meta',
          examples: ['FAKE_TRACE_ID_123ABC456DEF'],
        })
        .exactOptional(),
      is_transient: z
        .boolean()
        .meta({
          description:
            'Indicates whether this error is temporary and the request should be retried',
          examples: [false],
        })
        .exactOptional(),
      error_user_title: z
        .string()
        .meta({
          description: 'User-friendly error title for display purposes',
          examples: ['Permission Denied'],
        })
        .exactOptional(),
      error_user_msg: z
        .string()
        .meta({
          description: 'User-friendly error message for display purposes',
          examples: ["Your app doesn't have permission to access this resource"],
        })
        .exactOptional(),
    }),
  })
  .meta({ description: 'Standard Graph API error response' })

export type GraphAPIError12 = z.infer<typeof GraphAPIError12Schema>

export const WhatsAppBusinessApiData1Schema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the subscribed application',
        examples: ['1234567890123456'],
      }),
    name: z
      .string()
      .meta({
        description: 'Name of the subscribed application',
        examples: ['Business Messaging App'],
      }),
    link: z
      .string()
      .meta({
        description: 'URL link to the application',
        examples: ['https://www.facebook.com/games/?app_id=1234567890123456'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Application subscription data for WhatsApp Business Account' })

export type WhatsAppBusinessApiData1 = z.infer<typeof WhatsAppBusinessApiData1Schema>

export const SubscribedApp1Schema = z
  .object({
    whatsapp_business_api_data: WhatsAppBusinessApiDataSchema,
    override_callback_uri: z
      .string()
      .meta({
        description: 'Custom webhook callback URL for this subscription',
        examples: ['https://your-webhook-endpoint.com/webhook'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Subscribed application details' })

export type SubscribedApp1 = z.infer<typeof SubscribedApp1Schema>

export const SubscribedAppsResponseSchema = z
  .object({
    data: z.array(SubscribedAppSchema).meta({ description: 'Array of subscribed applications' }),
  })
  .meta({ description: 'Response containing list of subscribed applications' })

export type SubscribedAppsResponse = z.infer<typeof SubscribedAppsResponseSchema>

export const SubscriptionRequestSchema = z
  .object({
    override_callback_uri: z
      .string()
      .meta({
        description: 'Custom webhook callback URL to override app default',
        examples: ['https://your-webhook-endpoint.com/webhook'],
      })
      .exactOptional(),
    verify_token: z
      .string()
      .meta({
        description: 'Verification token for webhook security',
        examples: ['YOUR_VERIFY_TOKEN_PLACEHOLDER'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request body for subscribing to WABA webhooks' })

export type SubscriptionRequest = z.infer<typeof SubscriptionRequestSchema>

export const SubscriptionResponseSchema = z
  .object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates whether the subscription operation was successful',
        examples: [true],
      }),
    data: z
      .array(SubscribedAppSchema)
      .meta({ description: 'Array containing subscription details' })
      .exactOptional(),
  })
  .meta({ description: 'Response after successful subscription operation' })

export type SubscriptionResponse = z.infer<typeof SubscriptionResponseSchema>

export const ActivityTypeSchema = z
  .enum([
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
  ])
  .meta({
    description: 'Type of activity performed on the WhatsApp Business Account',
    examples: ['PHONE_NUMBER_VERIFIED'],
  })

export type ActivityType = z.infer<typeof ActivityTypeSchema>

export const ActorTypeSchema = z
  .enum(['USER', 'SYSTEM', 'API', 'ADMIN', 'AUTOMATED_PROCESS'])
  .meta({ description: 'Type of entity that performed the activity', examples: ['USER'] })

export type ActorType = z.infer<typeof ActorTypeSchema>

export const WhatsAppBusinessAccountActivitySchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the activity record',
        examples: ['1234567890123456'],
      }),
    activity_type: ActivityTypeSchema,
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'ISO 8601 timestamp when the activity occurred',
        examples: ['2023-10-15T14:30:00Z'],
      }),
    actor_type: ActorTypeSchema,
    actor_id: z
      .string()
      .meta({
        description: 'ID of the user or system that performed the activity',
        examples: ['9876543210987654'],
      })
      .exactOptional(),
    actor_name: z
      .string()
      .meta({
        description: 'Name of the user or system that performed the activity',
        examples: ['John Smith'],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'Human-readable description of the activity',
        examples: ['Phone number configuration updated'],
      })
      .exactOptional(),
    details: z
      .any()
      .meta({
        description: 'Additional structured details about the activity',
        examples: [
          { phone_number: '+1234567890', previous_status: 'UNVERIFIED', new_status: 'VERIFIED' },
        ],
      })
      .exactOptional(),
    ip_address: z
      .string()
      .meta({
        description: 'IP address from which the activity was performed (when available)',
        examples: ['192.168.1.100'],
      })
      .exactOptional(),
    user_agent: z
      .string()
      .meta({
        description: 'User agent string from the client that performed the activity',
        examples: ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'],
      })
      .exactOptional(),
  })
  .meta({ description: 'WhatsApp Business Account activity record' })

export type WhatsAppBusinessAccountActivity = z.infer<typeof WhatsAppBusinessAccountActivitySchema>

export const ActivityListSchema = z
  .object({
    data: z
      .array(WhatsAppBusinessAccountActivitySchema)
      .meta({ description: 'Array of activity records' }),
    paging: PagingSchema.exactOptional(),
  })
  .meta({ description: 'Paginated list of WhatsApp Business Account activities' })

export type ActivityList = z.infer<typeof ActivityListSchema>

export const Paging2Schema = z
  .object({
    cursors: z
      .object({
        before: z
          .string()
          .meta({
            description: 'Cursor pointing to the start of the page of data',
            examples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
          })
          .exactOptional(),
        after: z
          .string()
          .meta({
            description: 'Cursor pointing to the end of the page of data',
            examples: ['NDMyNzQyODI3OTQw'],
          })
          .exactOptional(),
      })
      .exactOptional(),
    previous: z
      .string()
      .meta({
        description: 'Graph API endpoint URL for the previous page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/activities?limit=25&before=MTAxNTExOTQ1MjAwNzI5NDE=',
        ],
      })
      .exactOptional(),
    next: z
      .string()
      .meta({
        description: 'Graph API endpoint URL for the next page of results',
        examples: [
          'https://graph.facebook.com/v23.0/1234567890/activities?limit=25&after=NDMyNzQyODI3OTQw',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Pagination information for activity results' })

export type Paging2 = z.infer<typeof Paging2Schema>

export const WhatsAppBusinessAccountReviewStatusSchema = z
  .enum(['PENDING', 'APPROVED', 'REJECTED', 'LIMIT_REACHED'])
  .meta({ description: 'Review status of the WhatsApp Business Account', examples: ['APPROVED'] })

export type WhatsAppBusinessAccountReviewStatus = z.infer<
  typeof WhatsAppBusinessAccountReviewStatusSchema
>

export const WhatsAppBusinessAccountVerificationStatusSchema = z
  .enum(['VERIFIED', 'UNVERIFIED', 'PENDING'])
  .meta({
    description: 'Business verification status of the WhatsApp Business Account',
    examples: ['VERIFIED'],
  })

export type WhatsAppBusinessAccountVerificationStatus = z.infer<
  typeof WhatsAppBusinessAccountVerificationStatusSchema
>

export const WhatsAppBusinessAccountOwnershipTypeSchema = z
  .enum(['SELF_OWNED', 'CLIENT_OWNED', 'AGENCY_OWNED'])
  .meta({
    description: 'Ownership type of the WhatsApp Business Account',
    examples: ['SELF_OWNED'],
  })

export type WhatsAppBusinessAccountOwnershipType = z.infer<
  typeof WhatsAppBusinessAccountOwnershipTypeSchema
>

export const WhatsAppBusinessAccount3Schema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the WhatsApp Business Account',
        examples: ['1234567890123456'],
      }),
    name: z
      .string()
      .min(1)
      .max(100)
      .meta({
        description: 'Human-readable name of the WhatsApp Business Account',
        examples: ['My Business WhatsApp Account'],
      }),
    timezone_id: z
      .string()
      .meta({
        description: 'Timezone identifier for the WhatsApp Business Account',
        examples: ['1'],
      })
      .exactOptional(),
    message_template_namespace: z
      .string()
      .meta({
        description: 'Message template namespace for the WhatsApp Business Account',
        examples: ['ba30dd89_2ebd_41e4_b805_f2c05ae04cc9'],
      })
      .exactOptional(),
    account_review_status: WhatsAppBusinessAccountReviewStatusSchema.exactOptional(),
    business_verification_status: WhatsAppBusinessAccountVerificationStatusSchema.exactOptional(),
    country: z
      .string()
      .meta({ description: 'Country code for the WhatsApp Business Account', examples: ['US'] })
      .exactOptional(),
    ownership_type: WhatsAppBusinessAccountOwnershipTypeSchema.exactOptional(),
    primary_business_location: z
      .string()
      .meta({
        description: 'Primary business location for the WhatsApp Business Account',
        examples: ['US'],
      })
      .exactOptional(),
  })
  .meta({ description: 'WhatsApp Business Account details and configuration' })

export type WhatsAppBusinessAccount3 = z.infer<typeof WhatsAppBusinessAccount3Schema>

export const WhatsAppBusinessBotCommandSchema = z
  .object({
    command_name: z.string().meta({ description: 'Name of the bot command', examples: ['help'] }),
    command_description: z
      .string()
      .meta({
        description: 'Description of what the command does',
        examples: ['Display available commands and help information'],
      }),
  })
  .meta({ description: 'Bot command configuration with name and description' })

export type WhatsAppBusinessBotCommand = z.infer<typeof WhatsAppBusinessBotCommandSchema>

export const WhatsAppBusinessBotSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the WhatsApp Business Bot',
        examples: ['1234567890123456'],
      }),
    prompts: z
      .array(z.string())
      .meta({
        description: 'List of bot prompts and automated responses',
        examples: [['Welcome to our service!', 'How can I help you today?']],
      })
      .exactOptional(),
    commands: z
      .array(WhatsAppBusinessBotCommandSchema)
      .meta({ description: 'List of available bot commands and their descriptions' })
      .exactOptional(),
    enable_welcome_message: z
      .boolean()
      .meta({
        description: 'Whether the welcome message is enabled for this bot',
        examples: [true],
      })
      .exactOptional(),
  })
  .meta({ description: 'WhatsApp Business Bot configuration and details' })

export type WhatsAppBusinessBot = z.infer<typeof WhatsAppBusinessBotSchema>

export const WhatsAppBusinessProfileNodeSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the WhatsApp Business Profile',
        examples: ['1234567890123456'],
      }),
    account_name: z
      .string()
      .min(1)
      .max(75)
      .meta({
        description: 'Name of the business account',
        examples: ['E-commerce Business Account'],
      })
      .exactOptional(),
    description: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description: 'Business description text',
        examples: ['Leading e-commerce platform for quality products'],
      })
      .exactOptional(),
    email: z
      .email()
      .max(128)
      .meta({
        description: 'Contact email address of the business',
        examples: ['contact@business-example.com'],
      })
      .exactOptional(),
    about: z
      .string()
      .min(1)
      .max(139)
      .meta({
        description: 'About section text for the business profile',
        examples: ['Quality products delivered worldwide'],
      })
      .exactOptional(),
    address: z
      .string()
      .max(256)
      .meta({
        description: 'Physical address of the business',
        examples: ['123 Business Street, Commerce City, CC 12345'],
      })
      .exactOptional(),
    vertical: WhatsAppBusinessVerticalSchema.exactOptional(),
    websites: z
      .array(
        z
          .url()
          .max(256)
          .meta({ examples: ['https://www.business-example.com'] }),
      )
      .max(2)
      .meta({
        description: 'List of website URLs associated with the business',
        examples: [['https://www.business-example.com', 'https://shop.business-example.com']],
      })
      .exactOptional(),
    profile_picture_url: z
      .url()
      .meta({
        description: 'URL of the business profile picture',
        examples: ['https://pps.whatsapp.net/v/profile-picture-url'],
      })
      .exactOptional(),
    profile_picture_handle: z
      .string()
      .meta({
        description: 'Handle of the profile picture for upload operations',
        examples: [
          '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
        ],
      })
      .exactOptional(),
    messaging_product: z
      .literal('whatsapp')
      .meta({ description: 'The messaging service used', examples: ['whatsapp'] })
      .exactOptional(),
  })
  .meta({ description: 'WhatsApp Business Profile node details and configuration' })

export type WhatsAppBusinessProfileNode = z.infer<typeof WhatsAppBusinessProfileNodeSchema>

export const WhatsAppBusinessProfileUpdateRequest1Schema = z
  .object({
    messaging_product: z
      .literal('whatsapp')
      .meta({ description: 'The messaging service used for the request', examples: ['whatsapp'] }),
    account_name: z
      .string()
      .min(1)
      .max(75)
      .meta({ description: 'Name of the business account', examples: ['Updated Business Account'] })
      .exactOptional(),
    description: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description: 'Business description text',
        examples: ['Updated business description'],
      })
      .exactOptional(),
    email: z
      .email()
      .max(128)
      .meta({
        description: 'Contact email address of the business',
        examples: ['updated@business-example.com'],
      })
      .exactOptional(),
    about: z
      .string()
      .min(1)
      .max(139)
      .meta({
        description: 'About section text for the business profile',
        examples: ['Updated about text'],
      })
      .exactOptional(),
    address: z
      .string()
      .max(256)
      .meta({
        description: 'Physical address of the business',
        examples: ['456 Updated Street, New City, NC 54321'],
      })
      .exactOptional(),
    vertical: WhatsAppBusinessVerticalSchema.exactOptional(),
    websites: z
      .array(
        z
          .url()
          .max(256)
          .meta({ examples: ['https://www.updated-business.com'] }),
      )
      .max(2)
      .meta({
        description: 'List of website URLs associated with the business',
        examples: [['https://www.updated-business.com', 'https://shop.updated-business.com']],
      })
      .exactOptional(),
    profile_picture_handle: z
      .string()
      .meta({
        description: 'Handle of the profile picture generated from Resumable Upload API',
        examples: [
          '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Request payload for updating WhatsApp Business Profile information' })

export type WhatsAppBusinessProfileUpdateRequest1 = z.infer<
  typeof WhatsAppBusinessProfileUpdateRequest1Schema
>

export const WhatsAppBusinessProfileUpdateResponse1Schema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'WhatsApp Business Profile ID that was updated',
        examples: ['1234567890123456'],
      })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ description: 'Indicates if the update was successful', examples: [true] })
      .exactOptional(),
  })
  .meta({ description: 'Response from updating WhatsApp Business Profile' })

export type WhatsAppBusinessProfileUpdateResponse1 = z.infer<
  typeof WhatsAppBusinessProfileUpdateResponse1Schema
>

export const WhatsAppBusinessVertical1Schema = z
  .enum([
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
  ])
  .meta({ description: 'Industry vertical classification for the business', examples: ['RETAIL'] })

export type WhatsAppBusinessVertical1 = z.infer<typeof WhatsAppBusinessVertical1Schema>

export const MetadataSchema = z.object({
  display_phone_number: z
    .string()
    .meta({ description: 'Business display phone number.', examples: ['15550783881'] }),
  phone_number_id: z
    .string()
    .meta({ description: 'Business phone number ID.', examples: ['106540352242922'] }),
})

export type Metadata = z.infer<typeof MetadataSchema>

export const ContactProfileSchema = z.object({
  profile: z.object({
    name: z
      .string()
      .meta({
        description: "WhatsApp user's name as it appears in their profile in the WhatsApp client.",
        examples: ['Sheena Nelson'],
      }),
  }),
  wa_id: z
    .string()
    .meta({
      description:
        "WhatsApp user ID. Note that a WhatsApp user's ID and phone number may not always match.",
      examples: ['16505551234'],
    })
    .exactOptional(),
})

export type ContactProfile = z.infer<typeof ContactProfileSchema>

export const ContactSharingMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z
    .object({
      type: z.literal('contacts').meta({ examples: ['contacts'] }),
      contacts: z
        .array(ContactObjectSchema)
        .meta({
          description:
            'Array of contact objects. Many contact object properties may be omitted if the WhatsApp user chooses not to share them, or their device prevents them from being shared.',
        }),
    })
    .meta({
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
)

export type ContactSharingMessage = z.infer<typeof ContactSharingMessageSchema>

export const UnsupportedMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z
    .object({
      type: z.enum(['unsupported', 'unknown']).meta({ examples: ['unsupported'] }),
      errors: z.array(ErrorObjectSchema),
    })
    .meta({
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
)

export type UnsupportedMessage = z.infer<typeof UnsupportedMessageSchema>

export const ButtonMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z
    .object({
      type: z.literal('button').meta({ examples: ['button'] }),
      context: z.object({
        from: z
          .string()
          .meta({ description: 'Business display phone number.', examples: ['15550783881'] }),
        id: z
          .string()
          .meta({
            description:
              'WhatsApp message ID of the message containing the button the WhatsApp user tapped.',
            examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBJFNjk2OTMwNEZCQjhGMzUyQUYA'],
          }),
      }),
      button: z.object({
        payload: z
          .string()
          .meta({ description: 'Quick-reply button payload.', examples: ['Unsubscribe'] }),
        text: z
          .string()
          .meta({ description: 'Quick-reply button label text.', examples: ['Unsubscribe'] }),
      }),
    })
    .meta({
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
)

export type ButtonMessage = z.infer<typeof ButtonMessageSchema>

export const InteractiveMessageReplySchema = z.intersection(
  BaseMessagePropertiesSchema,
  z
    .object({
      type: z.literal('interactive').meta({ examples: ['interactive'] }),
      context: z.object({
        from: z
          .string()
          .meta({ description: 'Business display phone number.', examples: ['15550783881'] }),
        id: z
          .string()
          .meta({
            description:
              'WhatsApp message ID of the message containing the interactive component the user tapped.',
            examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBJGMzEyNzhENTZDMzNGODlDRDgA'],
          }),
      }),
      interactive: z.object({
        type: z
          .enum(['list_reply', 'button_reply'])
          .meta({
            description: 'Type of interactive reply (list_reply or button_reply).',
            examples: ['list_reply'],
          }),
      }),
    })
    .meta({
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
)

export type InteractiveMessageReply = z.infer<typeof InteractiveMessageReplySchema>

export const OrderMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z
    .object({
      type: z.literal('order').meta({ examples: ['order'] }),
      order: z.object({
        catalog_id: z
          .string()
          .meta({ description: 'Product catalog ID.', examples: ['194836987003835'] }),
        text: z.string().meta({ description: 'Empty string.', examples: [''] }),
        product_items: z.array(
          z.object({
            product_retailer_id: z
              .string()
              .meta({ description: 'Product ID.', examples: ['di9ozbzfi4'] }),
            quantity: z.int().meta({ description: 'Product quantity.', examples: [2] }),
            item_price: z
              .float32()
              .meta({ description: 'Individual product price.', examples: [30] }),
            currency: z.string().meta({ description: 'Catalog currency code.', examples: ['USD'] }),
          }),
        ),
      }),
    })
    .meta({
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
)

export type OrderMessage = z.infer<typeof OrderMessageSchema>

export const IncomingMessageSchema = z.xor([
  z.intersection(TextMessageSchema, z.object({ type: z.literal('text') })),
  z.intersection(ReactionMessageSchema, z.object({ type: z.literal('reaction') })),
  z.intersection(AudioMessageSchema, z.object({ type: z.literal('audio') })),
  z.intersection(DocumentMessageSchema, z.object({ type: z.literal('document') })),
  z.intersection(ImageMessageSchema, z.object({ type: z.literal('image') })),
  z.intersection(StickerMessageSchema, z.object({ type: z.literal('sticker') })),
  z.intersection(VideoMessageSchema, z.object({ type: z.literal('video') })),
  z.intersection(LocationMessageSchema, z.object({ type: z.literal('location') })),
  z.intersection(ContactSharingMessageSchema, z.object({ type: z.literal('contacts') })),
  z.intersection(UnsupportedMessageSchema, z.object({ type: z.enum(['unsupported', 'unknown']) })),
  z.intersection(ButtonMessageSchema, z.object({ type: z.literal('button') })),
  z.intersection(InteractiveMessageReplySchema, z.object({ type: z.literal('interactive') })),
  z.intersection(OrderMessageSchema, z.object({ type: z.literal('order') })),
])

export type IncomingMessage = z.infer<typeof IncomingMessageSchema>

export const IncomingMessageValueGeneralSchema = z.object({
  messaging_product: z.string().meta({ description: "Always 'whatsapp'.", examples: ['whatsapp'] }),
  metadata: MetadataSchema,
  contacts: z
    .array(ContactProfileSchema)
    .meta({
      description:
        'Array of contact profiles for the sender. Included for all non-system incoming messages.',
    }),
  messages: z
    .array(IncomingMessageSchema)
    .meta({
      description: "Array of message objects. The structure varies based on the 'type' property.",
    }),
})

export type IncomingMessageValueGeneral = z.infer<typeof IncomingMessageValueGeneralSchema>

export const SystemMessageSchema = z.intersection(
  BaseMessagePropertiesSchema,
  z
    .object({
      type: z.literal('system').meta({ examples: ['system'] }),
      system: z.object({
        body: z
          .string()
          .meta({
            description: 'Description of the system change (e.g., user changed number).',
            examples: ['User Sheena Nelson changed from 16505551234 to 12195555358'],
          }),
        wa_id: z
          .string()
          .meta({
            description:
              "The user's WhatsApp ID. On user_changed_number messages this is the new phone number. Omitted when the user has no phone number visible to the business.",
            examples: ['12195555358'],
          })
          .exactOptional(),
        type: z
          .enum(['user_changed_number', 'user_changed_user_id'])
          .meta({
            description:
              "Type of system message. user_changed_number reports a change to the user's phone number and carries the new number. user_changed_user_id reports a change to the user's business-scoped user ID, with no phone number included.",
            examples: ['user_changed_number'],
          }),
        user_id: z
          .string()
          .meta({
            description:
              "The user's current business-scoped user ID (BSUID). Omitted when business-scoped user IDs are not enabled for the business.",
            examples: ['US.13491208655302741918'],
          })
          .exactOptional(),
        parent_user_id: z
          .string()
          .meta({
            description:
              "The user's current business-scoped user ID (BSUID) scoped to the parent business portfolio. Omitted when the business is not onboarded to parent-scoped IDs.",
            examples: ['US.ENT.506847293015824'],
          })
          .exactOptional(),
        previous_user_id: z
          .string()
          .meta({
            description:
              'The business-scoped user ID (BSUID) the user had before the change. Omitted when the previous BSUID is unavailable.',
            examples: ['US.10230984751029384756'],
          })
          .exactOptional(),
        previous_parent_user_id: z
          .string()
          .meta({
            description:
              'The parent-scoped business-scoped user ID (BSUID) the user had before the change. Omitted when the previous parent BSUID is unavailable.',
            examples: ['US.ENT.918273645500112'],
          })
          .exactOptional(),
      }),
    })
    .meta({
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
)

export type SystemMessage = z.infer<typeof SystemMessageSchema>

export const IncomingMessageValueSystemSchema = z.object({
  messaging_product: z.string().meta({ description: "Always 'whatsapp'.", examples: ['whatsapp'] }),
  metadata: MetadataSchema,
  messages: z
    .array(SystemMessageSchema)
    .meta({ description: "Array containing only 'system' message objects." }),
})

export type IncomingMessageValueSystem = z.infer<typeof IncomingMessageValueSystemSchema>

export const ConversationOriginSchema = z.object({ type: z.string().exactOptional() })

export type ConversationOrigin = z.infer<typeof ConversationOriginSchema>

export const ConversationSchema = z.object({
  id: z.string().exactOptional(),
  expiration_timestamp: z.string().exactOptional(),
  origin: ConversationOriginSchema.exactOptional(),
})

export type Conversation = z.infer<typeof ConversationSchema>

export const PricingSchema = z.object({
  billable: z.boolean().exactOptional(),
  pricing_model: z.enum(['CBP', 'PMP']).exactOptional(),
  category: z.string().exactOptional(),
})

export type Pricing = z.infer<typeof PricingSchema>

export const ErrorDataSchema = z.object({ details: z.string().exactOptional() })

export type ErrorData = z.infer<typeof ErrorDataSchema>

export const StatusErrorSchema = z.object({
  code: z.int().exactOptional(),
  title: z.string().exactOptional(),
  message: z.string().exactOptional(),
  error_data: ErrorDataSchema.exactOptional(),
  href: z.string().exactOptional(),
})

export type StatusError = z.infer<typeof StatusErrorSchema>

export const StatusesSchema = z.object({
  id: z.string().meta({ description: 'Unique WhatsApp message ID the status is associated with.' }),
  status: z.enum(['sent', 'delivered', 'read', 'failed']),
  timestamp: z.string(),
  recipient_id: z.string().meta({ description: 'Recipeint phone number.' }),
  group_id: z
    .string()
    .meta({ description: 'Group ID if the message was sent to a group.' })
    .exactOptional(),
  conversation: ConversationSchema.exactOptional(),
  pricing: PricingSchema.exactOptional(),
  errors: z.array(StatusErrorSchema).exactOptional(),
})

export type Statuses = z.infer<typeof StatusesSchema>

export const StatusMessageValueSchema = z.object({
  messaging_product: z.string().meta({ description: "Always 'whatsapp'.", examples: ['whatsapp'] }),
  metadata: MetadataSchema,
  statuses: z.array(StatusesSchema).meta({ description: 'Array of status objects.' }),
})

export type StatusMessageValue = z.infer<typeof StatusMessageValueSchema>

export const GroupParticipantSchema = z.object({
  input: z.string().meta({ description: 'Input phone number or WhatsApp ID' }).exactOptional(),
  wa_id: z.string().meta({ description: 'WhatsApp ID of the participant' }).exactOptional(),
})

export type GroupParticipant = z.infer<typeof GroupParticipantSchema>

export const GroupProfilePictureSchema = z.object({
  mime_type: z.string().meta({ description: 'MIME type of the profile picture' }).exactOptional(),
  sha256: z.string().meta({ description: 'SHA256 hash of the profile picture' }).exactOptional(),
})

export type GroupProfilePicture = z.infer<typeof GroupProfilePictureSchema>

export const GroupsSchema = z.object({
  timestamp: z.int().meta({ description: 'Unix timestamp of the group event' }),
  group_id: z.string().meta({ description: 'Unique identifier for the group' }),
  type: z
    .enum([
      'group_create',
      'group_delete',
      'group_settings_update',
      'group_add_participants',
      'group_remove_participants',
    ])
    .meta({ description: 'Type of group event' }),
  request_id: z.string().meta({ description: 'Unique identifier for the request' }),
  subject: z.string().meta({ description: 'Group subject/name' }).exactOptional(),
  description: z.string().meta({ description: 'Group description' }).exactOptional(),
  added_participants: z
    .array(GroupParticipantSchema)
    .meta({ description: 'List of participants added to the group' })
    .exactOptional(),
  removed_participants: z
    .array(GroupParticipantSchema)
    .meta({ description: 'List of participants removed from the group' })
    .exactOptional(),
  profile_picture: GroupProfilePictureSchema.meta({
    description: 'Group profile picture information',
  }).exactOptional(),
})

export type Groups = z.infer<typeof GroupsSchema>

export const GroupValueSchema = z.object({
  messaging_product: z.string().meta({ description: "Always 'whatsapp'.", examples: ['whatsapp'] }),
  metadata: MetadataSchema,
  groups: z.array(GroupsSchema).meta({ description: 'Array of group objects.' }),
})

export type GroupValue = z.infer<typeof GroupValueSchema>

export const ChangeSchema = z.object({
  value: z.xor([
    IncomingMessageValueGeneralSchema,
    IncomingMessageValueSystemSchema,
    StatusMessageValueSchema,
    GroupValueSchema,
  ]),
  field: z
    .enum([
      'messages',
      'group_lifecycle_update',
      'group_settings_update',
      'group_participant_update',
    ])
    .meta({
      description:
        'The field indicate to what object is the webhook related:\n- messages: the webhook is related to messages from consumer or status of message sent by business to consumer.\n- group_lifecycle_update: the webhook is related to group creation and deletion.\n- group_settings_update: the webhook is related to group settings update.\n- group_participant_update: the webhook is related to participants joining and leaving the groups.\n',
      examples: ['messages'],
    }),
})

export type Change = z.infer<typeof ChangeSchema>

export const EntrySchema = z.object({
  id: z
    .string()
    .meta({ description: 'WhatsApp Business Account ID.', examples: ['419561257915477'] }),
  changes: z.array(ChangeSchema),
})

export type Entry = z.infer<typeof EntrySchema>

export const WebhookPayloadSchema = z.object({
  object: z
    .string()
    .meta({
      description: "Always 'whatsapp_business_account' for these webhooks.",
      examples: ['whatsapp_business_account'],
    }),
  entry: z.array(EntrySchema),
})

export type WebhookPayload = z.infer<typeof WebhookPayloadSchema>

export const BaseMessageProperties1Schema = z.object({
  from: z
    .string()
    .meta({
      description:
        "WhatsApp user phone number. Note that a WhatsApp user's phone number and ID may not always match.",
      examples: ['16505551234'],
    }),
  id: z
    .string()
    .meta({
      description: 'Unique WhatsApp message ID.',
      examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTRBNjU5OUFFRTAzODEwMTQ0RgA='],
    }),
  timestamp: z
    .string()
    .meta({
      description: 'Unix timestamp indicating when the webhook was triggered.',
      examples: ['1749416383'],
    }),
})

export type BaseMessageProperties1 = z.infer<typeof BaseMessageProperties1Schema>

export const ContextObjectSchema = z
  .object({
    from: z
      .string()
      .meta({ description: 'Business display phone number.', examples: ['15550783881'] }),
    id: z
      .string()
      .meta({
        description:
          'WhatsApp message ID of the message the user used to access the "Message business" button.',
        examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGA9wcm9kdWN0X2lucXVpcnkA'],
      }),
    referred_product: z.object({
      catalog_id: z
        .string()
        .meta({ description: 'Product catalog ID.', examples: ['194836987003835'] }),
      product_retailer_id: z
        .string()
        .meta({ description: 'Product ID.', examples: ['di9ozbzfi4'] }),
    }),
  })
  .meta({ description: 'Only included if message via a "Message business" button.' })

export type ContextObject = z.infer<typeof ContextObjectSchema>

export const ReferralObjectSchema = z
  .object({
    source_url: z.string().meta({ description: 'Ad URL.', examples: ['https://fb.me/3cr4Wqqkv'] }),
    source_id: z.string().meta({ description: 'Ad ID.', examples: ['120226305854810726'] }),
    source_type: z.enum(['ad', 'post']).meta({ examples: ['ad'] }),
    body: z
      .string()
      .meta({ description: 'Ad primary text.', examples: ['Summer Succulents are here!'] }),
    headline: z.string().meta({ description: 'Ad headline.', examples: ['Chat with us'] }),
    media_type: z.enum(['image', 'video']).meta({ examples: ['image'] }),
    image_url: z
      .string()
      .meta({
        description: 'Only included for image media_type.',
        examples: ['https://scontent.xx.fbcdn.net/v/t45.1...'],
      })
      .exactOptional(),
    video_url: z
      .string()
      .meta({
        description: 'Only included for video media_type.',
        examples: ['https://example.com/video.mp4'],
      })
      .exactOptional(),
    thumbnail_url: z
      .string()
      .meta({
        description: 'Only included for video media_type.',
        examples: ['https://example.com/thumbnail.jpg'],
      })
      .exactOptional(),
    ctwa_clid: z
      .string()
      .meta({
        description: 'Ad click ID.',
        examples: [
          'Aff-n8ZTODiE79d22KtAwQKj9e_mIEOOj27vDVwFjN80dp4_0NiNhEgpGo0AHemvuSoifXaytfTzcchptiErTKCqTrJ5nW1h7IHYeYymGb5K5J5iTROpBhWAGaIAeUzHL50',
        ],
      }),
    welcome_message: z
      .object({
        text: z
          .string()
          .meta({
            description: 'Ad greeting text.',
            examples: ['Hi there! Let us know how we can help!'],
          }),
      })
      .exactOptional(),
  })
  .meta({ description: 'Only included if message via a Click to WhatsApp ad.' })

export type ReferralObject = z.infer<typeof ReferralObjectSchema>

export const TextMessage2Schema = z.intersection(
  BaseMessagePropertiesSchema,
  z
    .object({
      type: z.literal('text').meta({ examples: ['text'] }),
      text: z.object({
        body: z
          .string()
          .meta({
            description: 'Text body of the message.',
            examples: ['Does it come in another color?'],
          }),
      }),
      context: ContextObjectSchema.exactOptional(),
      referral: ReferralObjectSchema.exactOptional(),
    })
    .meta({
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
)

export type TextMessage2 = z.infer<typeof TextMessage2Schema>

export const ReactionMessage1Schema = z.intersection(
  BaseMessagePropertiesSchema,
  z
    .object({
      type: z.literal('reaction').meta({ examples: ['reaction'] }),
      reaction: z.object({
        message_id: z
          .string()
          .meta({
            description: 'WhatsApp message ID of the message the WhatsApp user reacted to.',
            examples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBI0RTJEOTc2ODVERUY5RDlGNkYA'],
          }),
        emoji: z
          .string()
          .meta({
            description: 'Emoji sent by the WhatsApp user as a reaction.',
            examples: ['👍'],
          }),
      }),
    })
    .meta({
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
)

export type ReactionMessage1 = z.infer<typeof ReactionMessage1Schema>

export const MediaMessagePropertiesSchema = z.object({
  mime_type: z.string().meta({ description: 'Media asset MIME type.', examples: ['image/jpeg'] }),
  sha256: z
    .string()
    .meta({
      description: 'Media asset SHA-256 hash.',
      examples: ['SfInY0gGKTsJlUWbwxC1k+FAD0FZHvzwfpvO0zX0GUI='],
    }),
  id: z
    .string()
    .meta({
      description: 'Media asset ID. A GET request on this ID can provide the asset URL.',
      examples: ['1003383421387256'],
    }),
})

export type MediaMessageProperties = z.infer<typeof MediaMessagePropertiesSchema>

export const AudioMessage1Schema = z.intersection(
  BaseMessagePropertiesSchema,
  z.object({
    type: z.literal('audio').meta({ examples: ['audio'] }),
    audio: z.intersection(
      MediaMessagePropertiesSchema,
      z.object({
        voice: z
          .boolean()
          .meta({
            description:
              'Boolean indicating if audio is a recording made with the WhatsApp client voice recording feature (true) or not (false).',
            examples: [true],
          }),
      }),
    ),
  }),
)

export type AudioMessage1 = z.infer<typeof AudioMessage1Schema>

export const DocumentMessage1Schema = z.intersection(
  BaseMessagePropertiesSchema,
  z.object({
    type: z.literal('document').meta({ examples: ['document'] }),
    document: z.intersection(
      MediaMessagePropertiesSchema,
      z.object({
        filename: z
          .string()
          .meta({ description: 'Media asset filename.', examples: ['receipt.pdf'] }),
      }),
    ),
  }),
)

export type DocumentMessage1 = z.infer<typeof DocumentMessage1Schema>

export const ImageMessage1Schema = z.intersection(
  BaseMessagePropertiesSchema,
  z
    .object({
      type: z.literal('image').meta({ examples: ['image'] }),
      image: z.intersection(
        MediaMessagePropertiesSchema,
        z.object({
          caption: z
            .string()
            .meta({ description: 'Media asset caption text.', examples: ['Taj Mahal'] })
            .exactOptional(),
        }),
      ),
    })
    .meta({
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
)

export type ImageMessage1 = z.infer<typeof ImageMessage1Schema>

export const StickerMessage1Schema = z.intersection(
  BaseMessagePropertiesSchema,
  z.object({
    type: z.literal('sticker').meta({ examples: ['sticker'] }),
    sticker: z.intersection(
      MediaMessagePropertiesSchema,
      z.object({
        animated: z
          .boolean()
          .meta({
            description: 'Boolean indicating if the sticker is animated (true) or not (false).',
            examples: [true],
          }),
      }),
    ),
  }),
)

export type StickerMessage1 = z.infer<typeof StickerMessage1Schema>

export const VideoMessage1Schema = z.intersection(
  BaseMessagePropertiesSchema,
  z.object({
    type: z.literal('video').meta({ examples: ['video'] }),
    video: z.intersection(
      MediaMessagePropertiesSchema,
      z.object({
        caption: z
          .string()
          .meta({ description: 'Media asset caption text.', examples: ['My vacation video'] })
          .exactOptional(),
      }),
    ),
  }),
)

export type VideoMessage1 = z.infer<typeof VideoMessage1Schema>

export const LocationMessage1Schema = z.intersection(
  BaseMessagePropertiesSchema,
  z
    .object({
      type: z.literal('location').meta({ examples: ['location'] }),
      location: z.object({
        address: z
          .string()
          .meta({
            description: 'Location address.',
            examples: ['101 Forest Ave, Palo Alto, CA 94301'],
          }),
        latitude: z
          .float32()
          .meta({ description: 'Location latitude.', examples: [37.44221496582] }),
        longitude: z
          .float32()
          .meta({ description: 'Location longitude.', examples: [-122.16165924072] }),
        name: z.string().meta({ description: 'Location name.', examples: ['Philz Coffee'] }),
        url: z
          .string()
          .meta({
            description: 'Location URL. Usually only included for business locations.',
            examples: ['https://philzcoffee.com/'],
          })
          .exactOptional(),
      }),
    })
    .meta({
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
)

export type LocationMessage1 = z.infer<typeof LocationMessage1Schema>

export const ContactObject1Schema = z.object({
  addresses: z
    .array(
      z.object({
        city: z
          .string()
          .meta({ description: 'City mentioned in the contact address', examples: ['Menlo Park'] })
          .exactOptional(),
        country: z
          .string()
          .meta({
            description: 'Country mentioned in the contact address',
            examples: ['United States'],
          })
          .exactOptional(),
        country_code: z
          .string()
          .meta({ description: 'ISO country code for the contact address', examples: ['US'] })
          .exactOptional(),
        state: z
          .string()
          .meta({ description: 'State mentioned in the contact address', examples: ['CA'] })
          .exactOptional(),
        street: z
          .string()
          .meta({
            description: 'Street mentioned in the contact address',
            examples: ['1 Hacker Way'],
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'Type of address, such as home or work', examples: ['Home'] })
          .exactOptional(),
        zip: z
          .string()
          .meta({ description: 'Zip code in the contact address', examples: ['94025'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  birthday: z.iso
    .date()
    .meta({ description: 'Contact birthday (YYYY-MM-DD).', examples: ['1999-01-23'] })
    .exactOptional(),
  emails: z
    .array(
      z.object({
        email: z
          .email()
          .meta({ description: 'Email address of the contact', examples: ['foo@gmail.com'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'Type of email, such as personal or work', examples: ['Personal'] })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  name: z
    .object({
      formatted_name: z
        .string()
        .meta({ description: "Contact's formatted name", examples: ['Barbara J. Johnson'] }),
      first_name: z
        .string()
        .meta({ description: 'Contact’s first name', examples: ['Barbara'] })
        .exactOptional(),
      last_name: z
        .string()
        .meta({ description: 'Contact’s last name', examples: ['Johnson'] })
        .exactOptional(),
      middle_name: z
        .string()
        .meta({ description: 'Contact’s middle name', examples: ['Joana'] })
        .exactOptional(),
      suffix: z
        .string()
        .meta({ description: 'Contact’s name suffix', examples: ['Esq.'] })
        .exactOptional(),
      prefix: z
        .string()
        .meta({ description: 'Contact’s name prefix', examples: ['Dr.'] })
        .exactOptional(),
    })
    .exactOptional(),
  org: z
    .object({
      company: z
        .string()
        .meta({
          description: 'Name of the company where the contact works',
          examples: ['Meta Inc'],
        })
        .exactOptional(),
      department: z
        .string()
        .meta({
          description: 'Name of the department where the contact works',
          examples: ['Engineering'],
        })
        .exactOptional(),
      title: z
        .string()
        .meta({ description: "Contact's job title", examples: ['Software Engineer'] })
        .exactOptional(),
    })
    .exactOptional(),
  phones: z
    .array(
      z.object({
        phone: z
          .string()
          .meta({ description: 'Contact’s Phone number', examples: ['+14125550829'] })
          .exactOptional(),
        wa_id: z
          .string()
          .meta({
            description:
              "Contact's WhatsApp Number. Note that a WhatsApp user's ID and phone number may not always match.",
            examples: ['14125550829'],
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Type of phone number. For example, cell, mobile, main, iPhone, home, work, etc.',
            examples: ['CELL'],
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  urls: z
    .array(
      z.object({
        url: z
          .url()
          .meta({
            description: 'Website URL associated with the contact or their company',
            examples: ['meta.com'],
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description:
              'Type of website. For example, company, work, personal, Facebook Page, Instagram, etc.',
            examples: ['Company'],
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type ContactObject1 = z.infer<typeof ContactObject1Schema>

export const ErrorObject2Schema = z.object({
  code: z.int().meta({ description: 'Error code.', examples: [131051] }),
  title: z.string().meta({ description: 'Error code title.', examples: ['Message type unknown'] }),
  message: z
    .string()
    .meta({ description: 'Error code message.', examples: ['Message type unknown'] }),
  error_data: z.object({
    details: z
      .string()
      .meta({
        description: 'Error code details.',
        examples: ['Message type is currently not supported.'],
      }),
  }),
  href: z
    .url()
    .meta({
      description: 'Link to error code documentation.',
      examples: [
        'https://developers.facebook.com/docs/business-messaging/whatsapp/support/error-codes/',
      ],
    })
    .exactOptional(),
})

export type ErrorObject2 = z.infer<typeof ErrorObject2Schema>

export const InteractiveListReplyContentSchema = z.object({
  list_reply: z.object({
    id: z.string().meta({ description: 'Row ID.', examples: ['priority_express'] }),
    title: z.string().meta({ description: 'Row title.', examples: ['Priority Mail Express'] }),
    description: z
      .string()
      .meta({ description: 'Row description.', examples: ['Next Day to 2 Days'] }),
  }),
})

export type InteractiveListReplyContent = z.infer<typeof InteractiveListReplyContentSchema>

export const InteractiveButtonReplyContentSchema = z.object({
  button_reply: z.object({
    id: z.string().meta({ description: 'Button ID.', examples: ['cancel-button'] }),
    title: z.string().meta({ description: 'Button label text.', examples: ['Cancel'] }),
  }),
})

export type InteractiveButtonReplyContent = z.infer<typeof InteractiveButtonReplyContentSchema>

export const UserAgentParamsSchema = z
  .string()
  .regex(
    /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
  )
  .default('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21')
  .meta({ examples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] })
export const ContentTypeParamsSchema = z
  .enum(['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'])
  .default('application/json')
  .meta({ examples: ['application/json'] })
export const AcceptParamsSchema = z
  .string()
  .default('application/json')
  .meta({ examples: ['application/json'] })
export const AuthorizationParamsSchema = z
  .string()
  .regex(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)
  .meta({ examples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'] })

export const AccessControlAllowOriginHeaderSchema = z.string().meta({ examples: ['*'] })
export const AltSvcHeaderSchema = z.string().meta({ examples: ['h3=":443"; ma=86400'] })
export const CacheControlHeaderSchema = z
  .string()
  .meta({ examples: ['private, no-cache, no-store, must-revalidate'] })
export const ConnectionHeaderSchema = z.string().meta({ examples: ['keep-alive'] })
export const ContentLengthHeaderSchema = z.string().meta({ examples: ['25'] })
export const ContentEncodingHeaderSchema = z.string().meta({ examples: ['br'] })
export const DateHeaderSchema = z.string().meta({ examples: ['Fri, 24 Jan 2025 00:48:41 GMT'] })
export const ETagHeaderSchema = z
  .string()
  .meta({ examples: ['"eb11a43a8f1e633acc57540de90158ed9ede1eb6"'] })
export const ExpiresHeaderSchema = z.string().meta({ examples: ['Sat, 01 Jan 2000 00:00:00 GMT'] })
export const PragmaHeaderSchema = z.string().meta({ examples: ['no-cache'] })
export const StrictTransportSecurityHeaderSchema = z
  .string()
  .meta({ examples: ['max-age=15552000; preload'] })
export const VaryHeaderSchema = z.string().meta({ examples: ['Accept-Encoding'] })
export const CrossOriginResourcePolicyHeaderSchema = z.string().meta({ examples: ['cross-origin'] })
export const XFBConnectionQualityHeaderSchema = z
  .string()
  .meta({
    examples: [
      'EXCELLENT; q=0.9, rtt=7, rtx=0, c=10, mss=1380, tbw=372, tp=-1, tpl=-1, uplat=527, ullat=0',
    ],
  })
export const XFBDebugHeaderSchema = z
  .string()
  .meta({
    examples: [
      '52zkUgodnaVRhbBE+3RiGz6TnmjmDEGunwYd+vKSc4synE+Xii//dy6twB/7yKgOJiMUuV0OF248UAZ1qL3v0A==',
    ],
  })
export const FacebookApiVersionHeaderSchema = z.string().meta({ examples: ['v22.0'] })
export const XBusinessUseCaseUsageHeaderSchema = z
  .string()
  .meta({
    examples: [
      '{"102290129340398":[{"type":"whatsapp_business_management","call_count":1,"total_cputime":1,"total_time":1,"estimated_time_to_regain_access":0},{"type":"whatsapp","call_count":1,"total_cputime":1,"total_time":1,"estimated_time_to_regain_access":0}]}',
    ],
  })
export const XAppUsageHeaderSchema = z
  .string()
  .meta({ examples: ['{"call_count":0,"total_cputime":0,"total_time":0}'] })
export const XFbRequestIdHeaderSchema = z.string().meta({ examples: ['AGaOBl2yM-g8gdON-dhzl5y'] })
export const XFbRevHeaderSchema = z.string().meta({ examples: ['1019544279'] })
export const XFbRlafrHeaderSchema = z.string().meta({ examples: ['0'] })
export const XFbTraceIdHeaderSchema = z.string().meta({ examples: ['E7riEe9OW2e'] })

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
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Application-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    fields: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  header: z.object({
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
  response: ConnectedClientBusinessesResponseSchema,
})

export const postVersionApplicationIDWhatsappBusinessSolutionHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Application-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: WhatsAppBusinessSolutionCreateRequestSchema,
  response: WhatsAppBusinessSolutionCreateResponseSchema,
})

export const getVersionApplicationIDWhatsappBusinessSolutionsHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Application-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    role: WhatsAppBusinessSolutionApplicationRoleSchema.exactOptional(),
    fields: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  header: z.object({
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
  response: WhatsAppBusinessSolutionsResponseSchema,
})

export const postVersionBusinessIDAddPhoneNumbersHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Business-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: AddPhoneNumbersRequestSchema,
  response: AddPhoneNumbersResponseSchema,
})

export const getVersionBusinessIDHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Business-ID': z.string() }),
  query: z.object({
    fields: z
      .string()
      .meta({ examples: ['id,name,timezone_id'] })
      .exactOptional(),
  }),
  header: z.object({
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
  response: z.object({
    id: z
      .string()
      .meta({ examples: ['506914307656634'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Lucky Shrub'] })
      .exactOptional(),
    timezone_id: z
      .number()
      .meta({ examples: [0] })
      .exactOptional(),
  }),
})

export const getVersionBusinessIDPreverifiedNumbersHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Business-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    fields: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  header: z.object({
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
  response: PreVerifiedPhoneNumbersResponseSchema,
})

export const getVersionBusinessIDClientWhatsappBusinessAccountsHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Business-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    fields: z.string().exactOptional(),
    business_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['STANDARD', 'PREMIUM', 'ENTERPRISE'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    find: z.string().exactOptional(),
  }),
  header: z.object({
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
  response: ClientWhatsAppBusinessAccountsResponseSchema,
})

export const postVersionBusinessIDOnboardPartnersToMmLiteHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Business-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    solution_id: z
      .string()
      .regex(/^[0-9]+$/)
      .exactOptional(),
  }),
  header: z.object({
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
  response: MMLiteOnboardingRequestSchema,
})

export const getVersionBusinessIDOwnedWhatsappBusinessAccountsHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Business-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    business_type: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(WhatsAppBusinessTypeSchema),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    first: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    before: z.string().exactOptional(),
    last: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    find: z
      .string()
      .regex(/^[0-9]+$/)
      .exactOptional(),
  }),
  header: z.object({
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
  response: WhatsAppBusinessAccountsConnectionSchema,
})

export const postVersionBusinessIDSharePreverifiedNumbersHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Business-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: PreVerifiedPhoneNumberShareRequestSchema,
  response: PreVerifiedPhoneNumberShareResponseSchema,
})

export const getVersionPhoneNumberIDBlockUsersHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Phone-Number-ID': z.string() }),
  header: z.object({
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
  response: GetBlockedUsersDataSchema,
})

export const postVersionPhoneNumberIDBlockUsersHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Phone-Number-ID': z.string() }),
  header: z.object({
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
  json: z.object({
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
  response: BlockUsersDataSchema,
})

export const deleteVersionPhoneNumberIDBlockUsersHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Phone-Number-ID': z.string() }),
  header: z.object({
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
  json: z.object({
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
  response: UnblockUsersDataSchema,
})

export const getVersionPhoneNumberIDCallPermissionsHandler = defineHandler({
  param: z.object({
    Version: z.string().meta({ examples: ['v21.0'] }),
    'Phone-Number-ID': z.string().meta({ examples: ['102290129340398'] }),
  }),
  query: z.object({ user_wa_id: z.string().meta({ examples: ['14085551234'] }) }),
  header: z.object({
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
  response: CallPermissionCheckResponsePayloadSchema,
})

export const postVersionPhoneNumberIDCallsHandler = defineHandler({
  param: z.object({
    Version: z.string().meta({ examples: ['v21.0'] }),
    'Phone-Number-ID': z.string().meta({ examples: ['102290129340398'] }),
  }),
  header: z.object({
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
  json: z.xor([CallRequestPayloadSchema, CallTerminateRequestPayloadSchema]),
  response: z.xor([CallResponsePayloadSchema, CallTerminateResponsePayloadSchema]),
})

export const getVersionPhoneNumberIDGroupsHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Phone-Number-ID': z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1024),
      )
      .default(25)
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  header: z.object({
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
  response: z.object({
    data: z
      .object({
        groups: z
          .array(
            z.object({
              id: z.string().meta({ description: 'Group ID' }).exactOptional(),
              subject: z.string().meta({ description: 'Group subject' }).exactOptional(),
              created_at: z
                .string()
                .meta({ description: 'Group creation timestamp' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    paging: PagingInfoSchema.exactOptional(),
  }),
})

export const postVersionPhoneNumberIDGroupsHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Phone-Number-ID': z.string() }),
  header: z.object({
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
  json: z.object({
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
  response: z.object({
    messaging_product: z
      .string()
      .meta({ examples: ['whatsapp'] })
      .exactOptional(),
    request_id: z
      .string()
      .meta({ description: 'Group creation request ID', examples: ['106540352242922'] })
      .exactOptional(),
  }),
})

export const postVersionPhoneNumberIDMarketingMessagesHandler = defineHandler({
  param: z.object({
    Version: z.string().meta({ examples: ['v20.0'] }),
    'Phone-Number-ID': z.string().meta({ examples: ['102290129340398'] }),
  }),
  header: z.object({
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
  json: MarketingMessageRequestPayloadSchema,
  response: MarketingMessageResponsePayloadSchema,
})

export const postVersionPhoneNumberIDMediaHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Phone-Number-ID': z.string() }),
  header: z.object({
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
  form: z.object({
    file: z.file().exactOptional(),
    messaging_product: z
      .string()
      .meta({ examples: ['whatsapp'] })
      .exactOptional(),
  }),
  json: z.object({
    file: z
      .string()
      .meta({ examples: ['@/local/path/file.ogg;type=ogg'] })
      .exactOptional(),
    messaging_product: z
      .string()
      .meta({ examples: ['whatsapp'] })
      .exactOptional(),
  }),
  response: z.object({
    id: z
      .string()
      .meta({ examples: ['4490709327384033'] })
      .exactOptional(),
  }),
})

export const postVersionPhoneNumberIDMessagesHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Phone-Number-ID': z.string() }),
  header: z.object({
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
  json: MessageSchema,
  response: MessageResponsePayloadSchema,
})

export const getVersionPhoneNumberIDMessageQrdlsHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    fields: z.string().exactOptional(),
    code: z
      .string()
      .regex(/^[A-Z2-7]{14}$/)
      .length(14)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(25),
      )
      .default(25)
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  header: z.object({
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
  response: QrCodeListSchema,
})

export const postVersionPhoneNumberIDMessageQrdlsHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: z.xor([CreateQrCodeRequestSchema, UpdateQrCodeRequestSchema]),
  response: QrCodeResponseSchema,
})

export const getVersionPhoneNumberIDMessageQrdlsQRCodeIDHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
    'QR-Code-ID': z
      .string()
      .regex(/^[A-Z2-7]{14}$/)
      .length(14),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: QrCodeResponseSchema,
})

export const deleteVersionPhoneNumberIDMessageQrdlsQRCodeIDHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
    'QR-Code-ID': z
      .string()
      .regex(/^[A-Z2-7]{14}$/)
      .length(14),
  }),
  header: z.object({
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
  response: DeleteQrCodeResponseSchema,
})

export const postVersionPhoneNumberIDMessagesEncryptedHandler = defineHandler({
  param: z.object({
    Version: z.string().meta({ examples: ['v22.0'] }),
    'Phone-Number-ID': z.string().meta({ examples: ['1234567890123456'] }),
  }),
  header: z.object({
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
  json: EncryptedMessageRequestSchema,
  response: EncryptedMessageResponseSchema,
})

export const getVersionPhoneNumberIDOfficialBusinessAccountHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: OfficialBusinessAccountStatusSchema,
})

export const postVersionPhoneNumberIDOfficialBusinessAccountHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: OfficialBusinessAccountUpdateRequestSchema,
  response: OfficialBusinessAccountUpdateResponseSchema,
})

export const getVersionPhoneNumberIDHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    fields: z
      .string()
      .meta({ examples: ['name_status,code_verification_status'] })
      .exactOptional(),
  }),
  header: z.object({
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
  response: PhoneNumberInfoSchema,
})

export const postVersionPhoneNumberIDHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: PhoneNumberStatusUpdateRequestSchema,
  response: z.xor([MessageResponseSchema, SuccessResponseSchema]),
})

export const postVersionPhoneNumberIDDeregisterHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  response: DeregisterResponseSchema,
})

export const getVersionPhoneNumberIDMessageHistoryHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    message_id: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  header: z.object({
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
  response: MessageHistoryResponseSchema,
})

export const postVersionPhoneNumberIDRegisterHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: WhatsAppBusinessPhoneNumberRegistrationRequestSchema,
  response: WhatsAppBusinessPhoneNumberRegistrationResponseSchema,
})

export const postVersionPhoneNumberIDRequestCodeHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: RequestCodeRequestSchema,
  response: RequestCodeResponseSchema,
})

export const getVersionPhoneNumberIDSettingsHandler = defineHandler({
  param: z.object({
    Version: z.string().meta({ examples: ['v22.0'] }),
    'Phone-Number-ID': z.string().meta({ examples: ['123456789012345'] }),
  }),
  query: z.object({ include_sip_credentials: z.stringbool().default(false).exactOptional() }),
  header: z.object({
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
  response: PhoneNumberSettingsResponseSchema,
})

export const postVersionPhoneNumberIDSettingsHandler = defineHandler({
  param: z.object({
    Version: z.string().meta({ examples: ['v22.0'] }),
    'Phone-Number-ID': z.string().meta({ examples: ['123456789012345'] }),
  }),
  header: z.object({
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
  json: z.xor([
    CallingSettingsRequestSchema,
    UserIdentityChangeSettingsRequestSchema,
    PayloadEncryptionSettingsRequestSchema,
    StorageConfigurationSettingsRequestSchema,
  ]),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postVersionPhoneNumberIDVerifyCodeHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: VerifyCodeRequestSchema,
  response: VerifyCodeResponseSchema,
})

export const getVersionPhoneNumberIDWhatsappBusinessEncryptionHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: z.object({ data: z.array(WhatsAppBusinessEncryptionInfoSchema).exactOptional() }),
})

export const postVersionPhoneNumberIDWhatsappBusinessEncryptionHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  form: WhatsAppBusinessEncryptionUploadRequestSchema,
  response: WhatsAppBusinessEncryptionUploadResponseSchema,
})

export const getVersionPhoneNumberIDWhatsappBusinessProfileHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: WhatsAppBusinessProfileResponseSchema,
})

export const postVersionPhoneNumberIDWhatsappBusinessProfileHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: WhatsAppBusinessProfileUpdateRequestSchema,
  response: WhatsAppBusinessProfileUpdateResponseSchema,
})

export const getVersionPhoneNumberIDWhatsappCommerceSettingsHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Phone-Number-ID': z.string() }),
  header: z.object({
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
  response: z.object({
    data: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ examples: ['527759822865714'] })
            .exactOptional(),
          is_cart_enabled: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          is_catalog_visible: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
        }),
      )
      .meta({
        examples: [[{ id: '527759822865714', is_cart_enabled: true, is_catalog_visible: true }]],
      })
      .exactOptional(),
  }),
})

export const postVersionPhoneNumberIDWhatsappCommerceSettingsHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Phone-Number-ID': z.string() }),
  query: z.object({
    is_cart_enabled: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
    is_catalog_visible: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
  }),
  header: z.object({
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
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const getVersionPhoneNumberIDBusinessComplianceInfoHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: z.object({ data: z.array(BusinessComplianceInfoSchema).exactOptional() }),
})

export const postVersionPhoneNumberIDBusinessComplianceInfoHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: BusinessComplianceInfoUpdateRequestSchema,
  response: z.object({
    success: z
      .boolean()
      .meta({
        description: 'Indicates whether the compliance information was successfully updated',
        examples: [true],
      }),
  }),
})

export const postVersionGroupIdInviteLinkHandler = defineHandler({
  param: z.object({ Version: z.string(), group_id: z.string() }),
  header: z.object({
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
  json: z.object({ messaging_product: z.literal('whatsapp') }),
  response: z.object({
    messaging_product: z
      .string()
      .meta({ examples: ['whatsapp'] })
      .exactOptional(),
    invite_link: z
      .string()
      .meta({ description: 'Group invite link', examples: ['https://chat.whatsapp.com/LINK_ID'] })
      .exactOptional(),
  }),
})

export const deleteVersionGroupIdInviteLinkHandler = defineHandler({
  param: z.object({ Version: z.string(), group_id: z.string() }),
  header: z.object({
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
  json: z.object({ messaging_product: z.literal('whatsapp') }),
  response: z.object({
    messaging_product: z
      .string()
      .meta({ examples: ['whatsapp'] })
      .exactOptional(),
    success: z
      .string()
      .meta({ examples: ['true'] })
      .exactOptional(),
  }),
})

export const getVersionGroupIdJoinRequestsHandler = defineHandler({
  param: z.object({ Version: z.string(), group_id: z.string() }),
  header: z.object({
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
  response: z.object({
    data: z
      .array(
        z.object({
          join_request_id: z
            .string()
            .meta({
              description: 'Join request ID',
              examples: ['MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw'],
            })
            .exactOptional(),
          wa_id: z
            .string()
            .meta({ description: 'WhatsApp user ID', examples: ['16505551234'] })
            .exactOptional(),
          creation_timestamp: z
            .int()
            .meta({
              description: 'Unix timestamp indicating when the join request was created',
              examples: [1755548877],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    paging: PagingInfoSchema.exactOptional(),
  }),
})

export const postVersionGroupIdJoinRequestsHandler = defineHandler({
  param: z.object({ Version: z.string(), group_id: z.string() }),
  header: z.object({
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
  json: z.object({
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
  response: z.object({
    messaging_product: z
      .string()
      .meta({ examples: ['whatsapp'] })
      .exactOptional(),
    approved_join_requests: z
      .array(z.string().meta({ description: 'ID of approved join request' }))
      .exactOptional(),
    failed_join_requests: z
      .array(
        z.object({
          join_request_id: z.string().exactOptional(),
          errors: z.array(ErrorSchema).exactOptional(),
        }),
      )
      .exactOptional(),
    errors: z.array(ErrorSchema).exactOptional(),
  }),
})

export const deleteVersionGroupIdJoinRequestsHandler = defineHandler({
  param: z.object({ Version: z.string(), group_id: z.string() }),
  header: z.object({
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
  json: z.object({
    messaging_product: z.literal('whatsapp'),
    join_requests: z
      .array(z.string().meta({ description: 'Join request ID' }))
      .meta({ description: 'Array of join request IDs to reject' }),
  }),
  response: z.object({
    messaging_product: z
      .string()
      .meta({ examples: ['whatsapp'] })
      .exactOptional(),
    rejected_join_requests: z
      .array(z.string().meta({ description: 'ID of rejected join request' }))
      .exactOptional(),
    failed_join_requests: z
      .array(
        z.object({
          join_request_id: z.string().exactOptional(),
          errors: z.array(ErrorSchema).exactOptional(),
        }),
      )
      .exactOptional(),
    errors: z.array(ErrorSchema).exactOptional(),
  }),
})

export const postVersionGroupIdParticipantsHandler = defineHandler({
  param: z.object({ Version: z.string(), group_id: z.string() }),
  header: z.object({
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
  json: z.object({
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
})

export const deleteVersionGroupIdParticipantsHandler = defineHandler({
  param: z.object({ Version: z.string(), group_id: z.string() }),
  header: z.object({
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
  json: z.object({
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
})

export const getVersionGroupIdHandler = defineHandler({
  param: z.object({ Version: z.string(), group_id: z.string() }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: GroupInfoSchema,
})

export const postVersionGroupIdHandler = defineHandler({
  param: z.object({ Version: z.string(), group_id: z.string() }),
  header: z.object({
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
  form: z.object({
    messaging_product: z.literal('whatsapp').exactOptional(),
    file: z
      .file()
      .meta({
        description:
          'Image file for group profile picture (JPEG, max 5MB, square format, min 192x192)',
      })
      .exactOptional(),
  }),
  json: z.object({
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
})

export const deleteVersionGroupIdHandler = defineHandler({
  param: z.object({ Version: z.string(), group_id: z.string() }),
  header: z.object({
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
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const getVersionMediaIDHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Media-ID': z.string() }),
  query: z.object({
    phone_number_id: z
      .string()
      .meta({ examples: ['<PHONE_NUMBER_ID>'] })
      .exactOptional(),
  }),
  header: z.object({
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
  response: z.object({
    file_size: z
      .string()
      .meta({ examples: ['303833'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['2621233374848975'] })
      .exactOptional(),
    messaging_product: z
      .string()
      .meta({ examples: ['whatsapp'] })
      .exactOptional(),
    mime_type: z
      .string()
      .meta({ examples: ['image/jpeg'] })
      .exactOptional(),
    sha256: z
      .string()
      .meta({ examples: ['<HASH>'] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: ['<URL>'] })
      .exactOptional(),
  }),
})

export const deleteVersionMediaIDHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Media-ID': z.string() }),
  query: z.object({
    phone_number_id: z
      .string()
      .meta({ examples: ['<PHONE_NUMBER_ID>'] })
      .exactOptional(),
  }),
  header: z.object({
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
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const getVersionMediaURLHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Media-URL': z.string() }),
  header: z.object({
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
})

export const getVersionMessageHistoryIDEventsHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Message-History-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    status_filter: WhatsAppMessageDeliveryStatusSchema.exactOptional(),
    fields: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  header: z.object({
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
  response: MessageHistoryEventsResponseSchema,
})

export const getVersionMigrationIntentIDHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Migration-Intent-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: WhatsAppBusinessAccountMigrationIntentSchema,
})

export const getVersionPreVerifiedPhoneNumberIDHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: PreVerifiedPhoneNumberValidationSchema,
})

export const deleteVersionPreVerifiedPhoneNumberIDHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  response: z.object({
    success: z
      .boolean()
      .meta({ description: 'Indicates whether the deletion was successful', examples: [true] })
      .exactOptional(),
  }),
})

export const getVersionPreVerifiedPhoneNumberIDPartnersHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    fields: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  header: z.object({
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
  response: WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema,
})

export const postVersionPreVerifiedPhoneNumberIDRequestCodeHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: RequestCodeRequestSchema,
  response: RequestCodeResponseSchema,
})

export const postVersionPreVerifiedPhoneNumberIDVerifyCodeHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: VerifyCodeRequestSchema,
  response: VerifyCodeResponseSchema,
})

export const getVersionSolutionIDAccessTokenHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Solution-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({ business_id: z.string().regex(/^[0-9]+$/) }),
  header: z.object({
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
  response: WhatsAppBusinessSolutionAccessTokenSchema,
})

export const postVersionSolutionIDAcceptDeactivationRequestHandler = defineHandler({
  param: z.object({
    Version: z
      .string()
      .regex(/^v[0-9]+\.[0-9]+$/)
      .meta({ examples: ['v23.0'] }),
    'Solution-ID': z.string().meta({ examples: ['12345678901234567'] }),
  }),
  query: z.object({
    fields: z
      .string()
      .meta({ examples: ['id,name,status,status_for_pending_request'] })
      .exactOptional(),
  }),
  header: z.object({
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
  json: z.object({}).meta({ examples: [{}] }),
  response: WhatsAppBusinessSolutionSchema,
})

export const postVersionSolutionIDAcceptHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Solution-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: WhatsAppBusinessSolutionAcceptRequestSchema,
  response: WhatsAppBusinessSolutionAcceptResponseSchema,
})

export const getVersionSolutionIDHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Solution-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: WhatsAppBusinessSolutionSchema,
})

export const postVersionSolutionIDRejectDeactivationRequestHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Solution-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  json: z.object({
    reject_deactivation_request: z
      .boolean()
      .meta({
        description: 'Set to true to reject the pending deactivation request',
        examples: [true],
      }),
  }),
  response: WhatsAppBusinessSolutionSchema,
})

export const postVersionSolutionIDRejectHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Solution-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: SolutionRejectRequestSchema,
  response: SolutionRejectResponseSchema,
})

export const postVersionSolutionIDSendDeactivationRequestHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Solution-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: WhatsAppBusinessSolutionDeactivationRequestSchema,
  response: WhatsAppBusinessSolutionDeactivationResponseSchema,
})

export const getVersionUserIDAssignedWhatsappBusinessAccountsHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'User-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    fields: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  header: z.object({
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
  response: AssignedAccountsResponseSchema,
})

export const getVersionWhatsAppAccountNumberIDHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WhatsApp-Account-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: WhatsAppAccountNumberSchema,
})

export const getVersionWhatsAppBusinessAccountIDAssignedUsersHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WhatsApp-Business-Account-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    business: z.string().regex(/^[0-9]+$/),
    fields: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  header: z.object({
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
  response: AssignedUsersResponseSchema,
})

export const postVersionWhatsAppBusinessAccountIDAssignedUsersHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WhatsApp-Business-Account-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  form: z.object({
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
  response: SuccessResponseSchema,
})

export const deleteVersionWhatsAppBusinessAccountIDAssignedUsersHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WhatsApp-Business-Account-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  form: z.object({
    user: z
      .string()
      .regex(/^[0-9]+$/)
      .meta({
        description:
          'User ID of the person to remove from the WhatsApp Business Account.\nThis must be a valid Facebook user ID that is currently assigned to the account.\n',
        examples: ['2345678901234567'],
      }),
  }),
  response: SuccessResponseSchema,
})

export const postVersionPhoneNumberIDConversationalAutomationHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: ConversationalAutomationRequestSchema,
  response: ConversationalAutomationResponseSchema,
})

export const getVersionBusinessIDExtendedcreditsHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Business-ID': z.string() }),
  header: z.object({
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
  response: z.object({
    data: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ examples: ['1972385232742146'] })
            .exactOptional(),
          legal_entity_name: z
            .string()
            .meta({ examples: ['Lucky Shrub'] })
            .exactOptional(),
        }),
      )
      .meta({ examples: [[{ id: '1972385232742146', legal_entity_name: 'Lucky Shrub' }]] })
      .exactOptional(),
  }),
})

export const getVersionWABAIDFlowsHandler = defineHandler({
  param: z.object({ Version: z.string(), 'WABA-ID': z.string() }),
  header: z.object({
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
  response: z.object({
    data: z
      .array(
        z.object({
          categories: z
            .array(z.string().meta({ examples: ['SIGN_UP'] }))
            .meta({ examples: [['SIGN_UP']] })
            .exactOptional(),
          id: z
            .string()
            .meta({ examples: ['flow-1'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['my first flow'] })
            .exactOptional(),
          status: z
            .string()
            .meta({ examples: ['DRAFT'] })
            .exactOptional(),
          validation_errors: z
            .array(z.any())
            .meta({ examples: [[]] })
            .exactOptional(),
        }),
      )
      .meta({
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
      })
      .exactOptional(),
    paging: z
      .object({
        cursors: z
          .object({
            after: z
              .string()
              .meta({ examples: ['QVFIUnZAWV...'] })
              .exactOptional(),
            before: z
              .string()
              .meta({ examples: ['QVFIUnpKT...'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postVersionWABAIDFlowsHandler = defineHandler({
  param: z.object({ Version: z.string(), 'WABA-ID': z.string() }),
  header: z.object({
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
  form: z.object({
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
  response: z.object({
    id: z
      .string()
      .meta({ examples: ['flow-1'] })
      .exactOptional(),
  }),
})

export const postVersionWABAIDMigrateFlowsHandler = defineHandler({
  param: z.object({ Version: z.string(), 'WABA-ID': z.string() }),
  header: z.object({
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
  form: z.object({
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
  response: z.object({
    failed_flows: z
      .array(
        z.object({
          error_code: z
            .string()
            .meta({ examples: ['4233041'] })
            .exactOptional(),
          error_message: z
            .string()
            .meta({ examples: ['Flows Migration Error: Flow name not found in source WABA.'] })
            .exactOptional(),
          source_name: z
            .string()
            .meta({ examples: ['leadgen'] })
            .exactOptional(),
        }),
      )
      .meta({
        examples: [
          [
            {
              error_code: '4233041',
              error_message: 'Flows Migration Error: Flow name not found in source WABA.',
              source_name: 'leadgen',
            },
          ],
        ],
      })
      .exactOptional(),
    migrated_flows: z
      .array(
        z.object({
          migrated_id: z
            .string()
            .meta({ examples: ['dest-flow-1'] })
            .exactOptional(),
          source_id: z
            .string()
            .meta({ examples: ['source-flow-1'] })
            .exactOptional(),
          source_name: z
            .string()
            .meta({ examples: ['appointment'] })
            .exactOptional(),
        }),
      )
      .meta({
        examples: [
          [{ migrated_id: 'dest-flow-1', source_id: 'source-flow-1', source_name: 'appointment' }],
        ],
      })
      .exactOptional(),
  }),
})

export const getVersionFlowIDHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Flow-ID': z.string() }),
  query: z.object({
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
  header: z.object({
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
  response: z.object({
    application: z
      .object({
        id: z
          .string()
          .meta({ examples: ['app-1'] })
          .exactOptional(),
        link: z
          .string()
          .meta({ examples: ['https://www.facebook.com/games/?app_id=app-1'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['My Awesome App'] })
          .exactOptional(),
      })
      .exactOptional(),
    categories: z
      .array(z.string().meta({ examples: ['OTHER'] }))
      .meta({ examples: [['OTHER']] })
      .exactOptional(),
    data_api_version: z
      .string()
      .meta({ examples: ['3.0'] })
      .exactOptional(),
    data_channel_uri: z
      .string()
      .meta({ examples: ['https://example.com'] })
      .exactOptional(),
    health_status: z
      .object({
        can_send_message: z
          .string()
          .meta({ examples: ['BLOCKED'] })
          .exactOptional(),
        entities: z
          .array(
            z.object({
              can_send_message: z
                .string()
                .meta({ examples: ['AVAILABLE'] })
                .exactOptional(),
              entity_type: z
                .string()
                .meta({ examples: ['FLOW'] })
                .exactOptional(),
              errors: z
                .array(
                  z.object({
                    error_code: z
                      .number()
                      .meta({ examples: [141006] })
                      .exactOptional(),
                    error_description: z
                      .string()
                      .meta({
                        examples: [
                          'There is an error with the payment method. This will block business initiated conversations.',
                        ],
                      })
                      .exactOptional(),
                    possible_solution: z
                      .string()
                      .meta({
                        examples: [
                          'There was an error with your payment method. Please add a new payment method to the account.',
                        ],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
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
                })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['flow-1'] })
                .exactOptional(),
            }),
          )
          .meta({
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
          })
          .exactOptional(),
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['flow-1'] })
      .exactOptional(),
    json_version: z
      .string()
      .meta({ examples: ['2.1'] })
      .exactOptional(),
    metric: z
      .object({
        data_points: z
          .array(
            z.object({
              data: z
                .array(
                  z.object({
                    key: z
                      .string()
                      .meta({ examples: ['value'] })
                      .exactOptional(),
                    value: z
                      .number()
                      .meta({ examples: [138] })
                      .exactOptional(),
                  }),
                )
                .meta({ examples: [[{ key: 'value', value: 138 }]] })
                .exactOptional(),
              timestamp: z
                .string()
                .meta({ examples: ['2024-01-28T08:00:00+0000'] })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
                { data: [{ key: 'value', value: 138 }], timestamp: '2024-01-28T08:00:00+0000' },
                { data: [{ key: 'value', value: 361 }], timestamp: '2024-01-29T08:00:00+0000' },
              ],
            ],
          })
          .exactOptional(),
        granularity: z
          .string()
          .meta({ examples: ['DAY'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['ENDPOINT_REQUEST_COUNT'] })
          .exactOptional(),
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['my first flow'] })
      .exactOptional(),
    preview: z
      .object({
        expires_at: z
          .string()
          .meta({ examples: ['2023-05-21T11:18:09+0000'] })
          .exactOptional(),
        preview_url: z
          .string()
          .meta({
            examples: [
              'https://business.facebook.com/wa/manage/flows/55000..../preview/?token=b9d6.....',
            ],
          })
          .exactOptional(),
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['DRAFT'] })
      .exactOptional(),
    validation_errors: z
      .array(z.any())
      .meta({ examples: [[]] })
      .exactOptional(),
    whatsapp_business_account: z
      .object({
        business_type: z
          .string()
          .meta({ examples: ['ent'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['waba-1'] })
          .exactOptional(),
        message_template_namespace: z
          .string()
          .meta({ examples: ['namespace-1'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['My Awesome WABA'] })
          .exactOptional(),
        timezone_id: z
          .string()
          .meta({ examples: ['54'] })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postVersionFlowIDHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Flow-ID': z.string() }),
  header: z.object({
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
  form: z.object({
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
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const deleteVersionFlowIDHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Flow-ID': z.string() }),
  header: z.object({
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
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const getVersionFlowIDAssetsHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Flow-ID': z.string() }),
  header: z.object({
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
  form: z.object({}),
  response: z.object({
    data: z
      .array(
        z.object({
          asset_type: z
            .string()
            .meta({ examples: ['FLOW_JSON'] })
            .exactOptional(),
          download_url: z
            .string()
            .meta({ examples: ['https://scontent.xx.fbcdn.net/m1/v/t0.57323-24/An_Hq0jnfJ...'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['flow.json'] })
            .exactOptional(),
        }),
      )
      .meta({
        examples: [
          [
            {
              asset_type: 'FLOW_JSON',
              download_url: 'https://scontent.xx.fbcdn.net/m1/v/t0.57323-24/An_Hq0jnfJ...',
              name: 'flow.json',
            },
          ],
        ],
      })
      .exactOptional(),
    paging: z
      .object({
        cursors: z
          .object({
            after: z
              .string()
              .meta({ examples: ['QVFIU...'] })
              .exactOptional(),
            before: z
              .string()
              .meta({ examples: ['QVFIU...'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postVersionFlowIDAssetsHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Flow-ID': z.string() }),
  header: z.object({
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
  form: z.object({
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
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    validation_errors: z
      .array(
        z.object({
          column_end: z
            .number()
            .meta({ examples: [30] })
            .exactOptional(),
          column_start: z
            .number()
            .meta({ examples: [17] })
            .exactOptional(),
          error: z
            .string()
            .meta({ examples: ['INVALID_PROPERTY'] })
            .exactOptional(),
          error_type: z
            .string()
            .meta({ examples: ['JSON_SCHEMA_ERROR'] })
            .exactOptional(),
          line_end: z
            .number()
            .meta({ examples: [46] })
            .exactOptional(),
          line_start: z
            .number()
            .meta({ examples: [46] })
            .exactOptional(),
          message: z
            .string()
            .meta({
              examples: [
                'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
              ],
            })
            .exactOptional(),
        }),
      )
      .meta({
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
      })
      .exactOptional(),
  }),
})

export const postVersionFlowIDPublishHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Flow-ID': z.string() }),
  header: z.object({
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
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const postVersionFlowIDDeprecateHandler = defineHandler({
  param: z.object({ Version: z.string(), 'Flow-ID': z.string() }),
  header: z.object({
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
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const getVersionWABAIDInProgressOnbehalfRequestHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    fields: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  header: z.object({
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
  response: InProgressOnBehalfRequestResponseSchema,
})

export const getVersionOBOMobilityIntentIDHandler = defineHandler({
  param: z.object({ Version: z.string(), 'OBO-Mobility-Intent-ID': z.string() }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: OBOMobilityIntentNodeSchema,
})

export const postVersionWABAIDOboMobilityIntentHandler = defineHandler({
  param: z.object({ Version: z.string(), 'WABA-ID': z.string() }),
  header: z.object({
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
  json: OBOMobilityIntentRequestSchema,
  response: OBOMobilityIntentResponseSchema,
})

export const getVersionWABAIDPhoneNumbersHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  header: z.object({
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
  response: WhatsAppBusinessAccountPhoneNumbersConnectionSchema,
})

export const postVersionWABAIDPhoneNumbersHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: PhoneNumberCreateRequestSchema,
  response: PhoneNumberCreateResponseSchema,
})

export const getVersionWABAIDSchedulesHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    fields: z.string().exactOptional(),
    filtering: z.string().exactOptional(),
    sort: z
      .enum(['created_time.asc', 'created_time.desc', 'updated_time.asc', 'updated_time.desc'])
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  header: z.object({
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
  response: WhatsAppBusinessAccountSchedulesConnectionSchema,
})

export const postVersionWABAIDSchedulesHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: ScheduleCreateRequestSchema,
  response: ScheduleCreateResponseSchema,
})

export const postVersionWABAIDSetOboMobilityIntentHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: SetOBOMobilityIntentRequestSchema,
  response: SetOBOMobilityIntentResponseSchema,
})

export const postVersionWABAIDSetSolutionMigrationIntentHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: SetSolutionMigrationIntentRequestSchema,
  response: SetSolutionMigrationIntentResponseSchema,
})

export const getVersionWABAIDSolutionsHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    fields: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
  }),
  header: z.object({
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
  response: SolutionsListSchema,
})

export const getVersionWABAIDSubscribedAppsHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: SubscribedAppsResponseSchema,
})

export const postVersionWABAIDSubscribedAppsHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: SubscriptionRequestSchema,
  response: SubscriptionResponseSchema,
})

export const deleteVersionWABAIDSubscribedAppsHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  response: SubscriptionResponseSchema,
})

export const getVersionTEMPLATEIDHandler = defineHandler({
  param: z.object({ Version: z.string(), TEMPLATE_ID: z.string() }),
  header: z.object({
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
  response: z.object({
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
    id: z
      .string()
      .meta({ examples: ['920070352646140'] })
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['en_US'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['2023_april_promo'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['APPROVED'] })
      .exactOptional(),
  }),
})

export const postVersionTEMPLATEIDHandler = defineHandler({
  param: z.object({ Version: z.string(), TEMPLATE_ID: z.string() }),
  header: z.object({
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
  json: z.object({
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
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const getVersionWABAIDMessageTemplatesHandler = defineHandler({
  param: z.object({ Version: z.string(), 'WABA-ID': z.string() }),
  query: z.object({
    name: z
      .string()
      .meta({ examples: ['<TEMPLATE_NAME>'] })
      .exactOptional(),
  }),
  header: z.object({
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
  response: z.object({
    data: z
      .array(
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
                  {
                    text: 'Not interested in any of our sales? Tap Stop Promotions',
                    type: 'FOOTER',
                  },
                  { buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }], type: 'BUTTONS' },
                ],
              ],
            })
            .exactOptional(),
          id: z
            .string()
            .meta({ examples: ['920070352646140'] })
            .exactOptional(),
          language: z
            .string()
            .meta({ examples: ['en_US'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['2023_april_promo'] })
            .exactOptional(),
          status: z
            .string()
            .meta({ examples: ['REJECTED'] })
            .exactOptional(),
        }),
      )
      .meta({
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
                { text: 'Not interested in any of our sales? Tap Stop Promotions', type: 'FOOTER' },
                { buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }], type: 'BUTTONS' },
              ],
              id: '920070352646140',
              language: 'en_US',
              name: '2023_april_promo',
              status: 'REJECTED',
            },
          ],
        ],
      })
      .exactOptional(),
    paging: z
      .object({
        cursors: z
          .object({
            after: z
              .string()
              .meta({ examples: ['MjQZD'] })
              .exactOptional(),
            before: z
              .string()
              .meta({ examples: ['MAZDZD'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postVersionWABAIDMessageTemplatesHandler = defineHandler({
  param: z.object({ Version: z.string(), 'WABA-ID': z.string() }),
  header: z.object({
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
  json: z.object({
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
  response: z.object({
    category: z
      .string()
      .meta({ examples: ['AUTHENTICATION'] })
      .exactOptional(),
    id: z
      .string()
      .meta({ examples: ['1473688840035974'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ examples: ['APPROVED'] })
      .exactOptional(),
  }),
})

export const deleteVersionWABAIDMessageTemplatesHandler = defineHandler({
  param: z.object({ Version: z.string(), 'WABA-ID': z.string() }),
  query: z.object({
    name: z
      .string()
      .meta({ examples: ['<TEMPLATE_NAME>'] })
      .exactOptional(),
    hsm_id: z
      .string()
      .meta({ examples: ['<HSM_ID>'] })
      .exactOptional(),
  }),
  header: z.object({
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
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const getVersionWABAIDActivitiesHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({
    fields: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  header: z.object({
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
  response: ActivityListSchema,
})

export const getVersionWABAIDHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: WhatsAppBusinessAccountSchema,
})

export const postVersionWABAIDHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: z.object({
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
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const getVersionWABABotIDHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WABA-Bot-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: WhatsAppBusinessBotSchema,
})

export const getVersionWhatsAppBusinessProfileIDHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WhatsApp-Business-Profile-ID': z.string().regex(/^[0-9]+$/),
  }),
  query: z.object({ fields: z.string().exactOptional() }),
  header: z.object({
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
  response: WhatsAppBusinessProfileNodeSchema,
})

export const postVersionWhatsAppBusinessProfileIDHandler = defineHandler({
  param: z.object({
    Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
    'WhatsApp-Business-Profile-ID': z.string().regex(/^[0-9]+$/),
  }),
  header: z.object({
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
  json: WhatsAppBusinessProfileUpdateRequestSchema,
  response: WhatsAppBusinessProfileUpdateResponseSchema,
})

export const postWhatsappWebhooksHandler = defineHandler({ json: WebhookPayloadSchema })
