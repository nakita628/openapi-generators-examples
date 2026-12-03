import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BusinessVerificationStatusSchema = Schema.Literals([
  'VERIFIED',
  'UNVERIFIED',
  'PENDING',
  'REJECTED',
])
  .annotate({
    description: 'Verification status of the connected client business',
    jsonSchemaExamples: ['VERIFIED'],
  })
  .annotate({ identifier: 'BusinessVerificationStatus' })

export type BusinessVerificationStatus = Schema.Schema.Type<typeof BusinessVerificationStatusSchema>

export const BusinessStatusSchema = Schema.Literals([
  'ACTIVE',
  'INACTIVE',
  'SUSPENDED',
  'PENDING_APPROVAL',
])
  .annotate({
    description: 'Current status of the connected client business',
    jsonSchemaExamples: ['ACTIVE'],
  })
  .annotate({ identifier: 'BusinessStatus' })

export type BusinessStatus = Schema.Schema.Type<typeof BusinessStatusSchema>

export const ConnectedClientBusinessSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the connected client business',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'Name of the connected client business',
    jsonSchemaExamples: ['Example Client Business'],
  }),
  verification_status: Schema.optionalKey(BusinessVerificationStatusSchema),
  business_status: Schema.optionalKey(BusinessStatusSchema),
  created_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp when the business connection was created',
      jsonSchemaExamples: ['2023-01-15T10:30:00Z'],
    }),
  ),
  updated_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp when the business connection was last updated',
      jsonSchemaExamples: ['2023-06-20T14:45:00Z'],
    }),
  ),
})
  .annotate({ description: 'Connected client business information and configuration' })
  .annotate({ identifier: 'ConnectedClientBusiness' })

export type ConnectedClientBusiness = Schema.Schema.Type<typeof ConnectedClientBusinessSchema>

export const CursorPagingSchema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the start of the page of data',
          jsonSchemaExamples: ['QVFIUjNpUWpVWmRBd0dn'],
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the end of the page of data',
          jsonSchemaExamples: ['QVFIUjNpUWpVWmRBd0Rn'],
        }),
      ),
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL for the previous page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890/connected_client_businesses?before=QVFIUjNpUWpVWmRBd0Dn',
      ],
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL for the next page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890/connected_client_businesses?after=QVFIUjNpUWpVWmRBd0Rn',
      ],
    }),
  ),
})
  .annotate({ description: 'Cursor-based pagination information' })
  .annotate({ identifier: 'CursorPaging' })

export type CursorPaging = Schema.Schema.Type<typeof CursorPagingSchema>

export const ConnectedClientBusinessesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(ConnectedClientBusinessSchema).annotate({
      description: 'Array of connected client businesses',
    }),
  ),
  paging: Schema.optionalKey(CursorPagingSchema),
})
  .annotate({ description: 'Response containing list of connected client businesses' })
  .annotate({ identifier: 'ConnectedClientBusinessesResponse' })

export type ConnectedClientBusinessesResponse = Schema.Schema.Type<
  typeof ConnectedClientBusinessesResponseSchema
>

export const GraphAPIErrorSchema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'Human-readable error message',
      jsonSchemaExamples: ['Invalid parameter'],
    }),
    type: Schema.String.annotate({
      description: 'Error category type',
      jsonSchemaExamples: ['OAuthException'],
    }),
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Numeric error code',
      jsonSchemaExamples: [100],
    }),
    error_subcode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'More specific error subcode when available',
        jsonSchemaExamples: [33],
      }),
    ),
    fbtrace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier for debugging and support requests with Meta',
        jsonSchemaExamples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
      }),
    ),
    is_transient: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this error is temporary and the request should be retried',
        jsonSchemaExamples: [false],
      }),
    ),
    error_user_title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error title for display purposes',
        jsonSchemaExamples: ['Permission Denied'],
      }),
    ),
    error_user_msg: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error message for display purposes',
        jsonSchemaExamples: ["Your app doesn't have permission to access this resource"],
      }),
    ),
  }),
})
  .annotate({ description: 'Standard Graph API error response' })
  .annotate({ identifier: 'GraphAPIError' })

export type GraphAPIError = Schema.Schema.Type<typeof GraphAPIErrorSchema>

export const WhatsAppBusinessAccountConfigurablePermissionTaskSchema = Schema.Literal('MESSAGING')
  .annotate({
    description:
      'Configurable permission tasks for WhatsApp Business Account access in Multi-Partner Solutions.\nCurrently only MESSAGING permission is configurable through this API.\n',
    jsonSchemaExamples: ['MESSAGING'],
  })
  .annotate({ identifier: 'WhatsAppBusinessAccountConfigurablePermissionTask' })

export type WhatsAppBusinessAccountConfigurablePermissionTask = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountConfigurablePermissionTaskSchema
>

export const WhatsAppBusinessSolutionCreateRequestSchema = Schema.Struct({
  owner_permissions: Schema.Array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema)
    .check(Schema.isMaxLength(1))
    .annotate({
      description:
        'Configurable permissions granted to the solution owner app. Currently supports\nonly MESSAGING permission. Use empty array if owner should not have configurable permissions.\n',
      jsonSchemaExamples: [['MESSAGING']],
    }),
  partner_app_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description:
      'Facebook Application ID of the partner app that will participate in this solution.\nMust be a valid application ID accessible to the requesting entity.\n',
    jsonSchemaExamples: ['9876543210987654'],
  }),
  partner_permissions: Schema.Array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema)
    .check(Schema.isMaxLength(1))
    .annotate({
      description:
        'Configurable permissions granted to the partner app. Currently supports\nonly MESSAGING permission. Use empty array if partner should not have configurable permissions.\n',
      jsonSchemaExamples: [[]],
    }),
  solution_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 75, {
      expected: 'a string of at most 75 characters',
    }),
  ).annotate({
    description:
      'Human-readable name for the Multi-Partner Solution. Used for identification\nand management purposes in partner dashboards and solution management interfaces.\n',
    jsonSchemaExamples: ['E-commerce Integration Solution'],
  }),
})
  .annotate({ description: 'Request payload for creating a Multi-Partner Solution' })
  .annotate({ identifier: 'WhatsAppBusinessSolutionCreateRequest' })

export type WhatsAppBusinessSolutionCreateRequest = Schema.Schema.Type<
  typeof WhatsAppBusinessSolutionCreateRequestSchema
>

export const WhatsAppBusinessSolutionCreateResponseSchema = Schema.Struct({
  solution_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description:
      'Unique identifier for the newly created Multi-Partner Solution.\nUse this ID for subsequent solution management operations.\n',
    jsonSchemaExamples: ['1234567890123456'],
  }),
})
  .annotate({ description: 'Successful response containing the created solution identifier' })
  .annotate({ identifier: 'WhatsAppBusinessSolutionCreateResponse' })

export type WhatsAppBusinessSolutionCreateResponse = Schema.Schema.Type<
  typeof WhatsAppBusinessSolutionCreateResponseSchema
>

export const GraphAPIError1Schema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'Human-readable error message describing the issue',
      jsonSchemaExamples: ['Invalid parameter value for owner_permissions'],
    }),
    type: Schema.String.annotate({
      description: 'Error type classification for programmatic handling',
      jsonSchemaExamples: ['OAuthException'],
    }),
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Numeric error code for specific error identification',
      jsonSchemaExamples: [100],
    }),
    error_subcode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'More specific error subcode when applicable',
        jsonSchemaExamples: [33],
      }),
    ),
    fbtrace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Facebook trace ID for debugging and support purposes',
        jsonSchemaExamples: ['A1B2C3D4E5F6G7H8'],
      }),
    ),
    is_transient: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this error is temporary and the request should be retried',
        jsonSchemaExamples: [false],
      }),
    ),
    error_user_title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error title for display purposes',
        jsonSchemaExamples: ['Permission Denied'],
      }),
    ),
    error_user_msg: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error message for display purposes',
        jsonSchemaExamples: ["Your app doesn't have permission to access this resource"],
      }),
    ),
  }),
})
  .annotate({ description: 'Standard Graph API error response structure' })
  .annotate({ identifier: 'GraphAPIError_1' })

export type GraphAPIError1 = Schema.Schema.Type<typeof GraphAPIError1Schema>

export const WhatsAppBusinessSolutionStatusSchema = Schema.Literals([
  'DRAFT',
  'INITIATED',
  'ACTIVE',
  'REJECTED',
  'DEACTIVATED',
])
  .annotate({
    description: 'Current effective status of the Multi-Partner Solution',
    jsonSchemaExamples: ['ACTIVE'],
  })
  .annotate({ identifier: 'WhatsAppBusinessSolutionStatus' })

export type WhatsAppBusinessSolutionStatus = Schema.Schema.Type<
  typeof WhatsAppBusinessSolutionStatusSchema
>

export const WhatsAppBusinessSolutionPendingStatusSchema = Schema.Literals([
  'PENDING_ACTIVATION',
  'PENDING_DEACTIVATION',
  'NONE',
])
  .annotate({
    description: 'Status of any pending solution status transition requests',
    jsonSchemaExamples: ['NONE'],
  })
  .annotate({ identifier: 'WhatsAppBusinessSolutionPendingStatus' })

export type WhatsAppBusinessSolutionPendingStatus = Schema.Schema.Type<
  typeof WhatsAppBusinessSolutionPendingStatusSchema
>

export const ApplicationNodeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the Meta application',
      jsonSchemaExamples: ['9876543210987654'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the Meta application',
      jsonSchemaExamples: ['Solution Partner App'],
    }),
  ),
})
  .annotate({ description: 'Meta application that owns the Multi-Partner Solution' })
  .annotate({ identifier: 'ApplicationNode' })

export type ApplicationNode = Schema.Schema.Type<typeof ApplicationNodeSchema>

export const WhatsAppBusinessAccountPermissionTaskSchema = Schema.Literals([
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
  .annotate({
    description: 'Granular permission tasks for WhatsApp Business Account access',
    jsonSchemaExamples: ['MANAGE'],
  })
  .annotate({ identifier: 'WhatsAppBusinessAccountPermissionTask' })

export type WhatsAppBusinessAccountPermissionTask = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountPermissionTaskSchema
>

export const WhatsAppBusinessSolutionSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the Multi-Partner Solution',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 75, {
      expected: 'a string of at most 75 characters',
    }),
  ).annotate({
    description: 'Human-readable name of the Multi-Partner Solution',
    jsonSchemaExamples: ['E-commerce Integration Solution'],
  }),
  status: WhatsAppBusinessSolutionStatusSchema,
  status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
  owner_app: Schema.optionalKey(ApplicationNodeSchema),
  owner_permissions: Schema.optionalKey(
    Schema.Array(WhatsAppBusinessAccountPermissionTaskSchema).annotate({
      description: 'List of WhatsApp Business Account permissions granted to the solution owner',
      jsonSchemaExamples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']],
    }),
  ),
})
  .annotate({ description: 'Multi-Partner Solution details and configuration' })
  .annotate({ identifier: 'WhatsAppBusinessSolution' })

export type WhatsAppBusinessSolution = Schema.Schema.Type<typeof WhatsAppBusinessSolutionSchema>

export const WhatsAppBusinessSolutionApplicationRoleSchema = Schema.Literals(['OWNER', 'PARTNER'])
  .annotate({
    description: 'Role of the application in relation to the Multi-Partner Solution',
    jsonSchemaExamples: ['OWNER'],
  })
  .annotate({ identifier: 'WhatsAppBusinessSolutionApplicationRole' })

export type WhatsAppBusinessSolutionApplicationRole = Schema.Schema.Type<
  typeof WhatsAppBusinessSolutionApplicationRoleSchema
>

export const WhatsAppBusinessSolutionsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(WhatsAppBusinessSolutionSchema).annotate({
      description: 'Array of Multi-Partner Solutions',
    }),
  ),
  paging: Schema.optionalKey(CursorPagingSchema),
})
  .annotate({ description: 'Response containing list of Multi-Partner Solutions with pagination' })
  .annotate({ identifier: 'WhatsAppBusinessSolutionsResponse' })

export type WhatsAppBusinessSolutionsResponse = Schema.Schema.Type<
  typeof WhatsAppBusinessSolutionsResponseSchema
>

export const CursorPaging1Schema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the start of the page of data that has been returned',
          jsonSchemaExamples: ['MAZDZD'],
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the end of the page of data that has been returned',
          jsonSchemaExamples: ['MTAxNTExOTQ1MjAwNzI5NDE'],
        }),
      ),
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Graph API endpoint URL for the previous page of data',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890/whatsapp_business_solutions?before=MAZDZD',
      ],
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Graph API endpoint URL for the next page of data',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890/whatsapp_business_solutions?after=MTAxNTExOTQ1MjAwNzI5NDE',
      ],
    }),
  ),
})
  .annotate({ description: 'Cursor-based pagination information' })
  .annotate({ identifier: 'CursorPaging_1' })

export type CursorPaging1 = Schema.Schema.Type<typeof CursorPaging1Schema>

export const AddPhoneNumbersRequestSchema = Schema.Struct({
  phone_number: Schema.String.annotate({
    description:
      'Phone number to add to the business account. Accepts E.164 format or formatted numbers\nwith spaces, hyphens, and parentheses (e.g., +1234567890, +1 (631) 555-1000, +1-631-555-1000).\nThe phone number will be normalized and validated by the endpoint.\n',
    jsonSchemaExamples: ['+1234567890'],
  }),
})
  .annotate({ description: 'Request payload for adding a phone number to a business account' })
  .annotate({ identifier: 'AddPhoneNumbersRequest' })

export type AddPhoneNumbersRequest = Schema.Schema.Type<typeof AddPhoneNumbersRequestSchema>

export const AddPhoneNumbersResponseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the preverified phone number entity that was created',
    jsonSchemaExamples: ['1234567890123456'],
  }),
})
  .annotate({ description: 'Response containing the ID of the successfully added phone number' })
  .annotate({ identifier: 'AddPhoneNumbersResponse' })

export type AddPhoneNumbersResponse = Schema.Schema.Type<typeof AddPhoneNumbersResponseSchema>

export const PhoneNumberVerificationStatusSchema = Schema.Literals([
  'VERIFIED',
  'PENDING',
  'FAILED',
  'EXPIRED',
])
  .annotate({
    description: 'Current verification status of the pre-verified phone number',
    jsonSchemaExamples: ['VERIFIED'],
  })
  .annotate({ identifier: 'PhoneNumberVerificationStatus' })

export type PhoneNumberVerificationStatus = Schema.Schema.Type<
  typeof PhoneNumberVerificationStatusSchema
>

export const PhoneNumberAvailabilityStatusSchema = Schema.Literals([
  'AVAILABLE',
  'IN_USE',
  'RESERVED',
  'UNAVAILABLE',
])
  .annotate({
    description: 'Current availability status of the pre-verified phone number',
    jsonSchemaExamples: ['AVAILABLE'],
  })
  .annotate({ identifier: 'PhoneNumberAvailabilityStatus' })

export type PhoneNumberAvailabilityStatus = Schema.Schema.Type<
  typeof PhoneNumberAvailabilityStatusSchema
>

export const WhatsAppBusinessFeatureSchema = Schema.Literals([
  'MESSAGING',
  'BUSINESS_PROFILE',
  'WEBHOOKS',
  'TEMPLATES',
  'ANALYTICS',
  'COMMERCE',
  'FLOWS',
])
  .annotate({
    description: 'WhatsApp Business features supported by the phone number',
    jsonSchemaExamples: ['MESSAGING'],
  })
  .annotate({ identifier: 'WhatsAppBusinessFeature' })

export type WhatsAppBusinessFeature = Schema.Schema.Type<typeof WhatsAppBusinessFeatureSchema>

export const PreVerifiedPhoneNumberSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the pre-verified phone number',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  display_phone_number: Schema.String.annotate({
    description: 'Formatted display version of the phone number',
    jsonSchemaExamples: ['+1 (555) 123-4567'],
  }),
  country_prefix: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(999),
    ).annotate({
      description: 'Country code prefix for the phone number',
      jsonSchemaExamples: [1],
    }),
  ),
  verification_status: PhoneNumberVerificationStatusSchema,
  availability_status: Schema.optionalKey(PhoneNumberAvailabilityStatusSchema),
  created_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp when the phone number was pre-verified',
      jsonSchemaExamples: ['2024-01-15T10:30:00Z'],
    }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp when the phone number information was last updated',
      jsonSchemaExamples: ['2024-01-20T14:45:00Z'],
    }),
  ),
  supported_features: Schema.optionalKey(
    Schema.Array(WhatsAppBusinessFeatureSchema).annotate({
      description: 'List of WhatsApp Business features supported by this phone number',
      jsonSchemaExamples: [['MESSAGING', 'BUSINESS_PROFILE', 'WEBHOOKS']],
    }),
  ),
  country_code: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
      description: 'ISO 3166-1 alpha-2 country code for the phone number',
      jsonSchemaExamples: ['US'],
    }),
  ),
  region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Geographic region or area for the phone number',
      jsonSchemaExamples: ['North America'],
    }),
  ),
})
  .annotate({ description: 'Pre-verified phone number details and status information' })
  .annotate({ identifier: 'PreVerifiedPhoneNumber' })

export type PreVerifiedPhoneNumber = Schema.Schema.Type<typeof PreVerifiedPhoneNumberSchema>

export const PreVerifiedPhoneNumbersResponseSchema = Schema.Struct({
  data: Schema.Array(PreVerifiedPhoneNumberSchema).annotate({
    description: 'List of pre-verified phone numbers',
  }),
  paging: Schema.optionalKey(CursorPagingSchema),
})
  .annotate({ description: 'Response containing list of pre-verified phone numbers' })
  .annotate({ identifier: 'PreVerifiedPhoneNumbersResponse' })

export type PreVerifiedPhoneNumbersResponse = Schema.Schema.Type<
  typeof PreVerifiedPhoneNumbersResponseSchema
>

export const CursorPaging2Schema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the start of the page of data that has been returned',
          jsonSchemaExamples: ['QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVks4ZD0'],
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the end of the page of data that has been returned',
          jsonSchemaExamples: ['QVFIUjJ5WjBpMGpJWXprYzVYaVhabW9PVks4ZD0'],
        }),
      ),
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Graph API endpoint URL for the next page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890123456/preverified_numbers?after=QVFIUjJ5WjBpMGpJWXprYzVYaVhabW9PVks4ZD0',
      ],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Graph API endpoint URL for the previous page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890123456/preverified_numbers?before=QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVks4ZD0',
      ],
    }),
  ),
})
  .annotate({ description: 'Cursor-based pagination information' })
  .annotate({ identifier: 'CursorPaging_2' })

export type CursorPaging2 = Schema.Schema.Type<typeof CursorPaging2Schema>

export const AccountReviewStatusSchema = Schema.Literals([
  'APPROVED',
  'PENDING',
  'REJECTED',
  'RESTRICTED',
])
  .annotate({
    description: 'Review status of the WhatsApp Business Account',
    jsonSchemaExamples: ['APPROVED'],
  })
  .annotate({ identifier: 'AccountReviewStatus' })

export type AccountReviewStatus = Schema.Schema.Type<typeof AccountReviewStatusSchema>

export const OwnershipTypeSchema = Schema.Literals(['SELF_OWNED', 'CLIENT_OWNED', 'AGENCY_OWNED'])
  .annotate({
    description: 'Type of ownership for the WhatsApp Business Account',
    jsonSchemaExamples: ['CLIENT_OWNED'],
  })
  .annotate({ identifier: 'OwnershipType' })

export type OwnershipType = Schema.Schema.Type<typeof OwnershipTypeSchema>

export const SubscribedAppSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Application ID',
      jsonSchemaExamples: ['9876543210987654'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Application name',
      jsonSchemaExamples: ['WhatsApp Integration App'],
    }),
  ),
})
  .annotate({ description: 'Application subscribed to the WABA' })
  .annotate({ identifier: 'SubscribedApp' })

export type SubscribedApp = Schema.Schema.Type<typeof SubscribedAppSchema>

export const OnBehalfOfBusinessInfoSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Business ID',
      jsonSchemaExamples: ['5678901234567890'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Business name',
      jsonSchemaExamples: ['Partner Business Inc'],
    }),
  ),
})
  .annotate({ description: 'Information about the business on whose behalf the WABA operates' })
  .annotate({ identifier: 'OnBehalfOfBusinessInfo' })

export type OnBehalfOfBusinessInfo = Schema.Schema.Type<typeof OnBehalfOfBusinessInfoSchema>

export const BusinessScheduleSchema = Schema.Struct({
  day_of_week: Schema.optionalKey(
    Schema.Literals([
      'MONDAY',
      'TUESDAY',
      'WEDNESDAY',
      'THURSDAY',
      'FRIDAY',
      'SATURDAY',
      'SUNDAY',
    ]).annotate({ jsonSchemaExamples: ['MONDAY'] }),
  ),
  open_time: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)).annotate({
      description: 'Opening time in HH:MM format',
      jsonSchemaExamples: ['09:00'],
    }),
  ),
  close_time: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)).annotate({
      description: 'Closing time in HH:MM format',
      jsonSchemaExamples: ['17:00'],
    }),
  ),
})
  .annotate({ description: 'Business hours schedule information' })
  .annotate({ identifier: 'BusinessSchedule' })

export type BusinessSchedule = Schema.Schema.Type<typeof BusinessScheduleSchema>

export const DCCConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether DCC is enabled', jsonSchemaExamples: [true] }),
  ),
  policy_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL to the DCC policy',
      jsonSchemaExamples: ['https://example.com/dcc-policy'],
    }),
  ),
})
  .annotate({ description: 'Data and Content Control configuration' })
  .annotate({ identifier: 'DCCConfig' })

export type DCCConfig = Schema.Schema.Type<typeof DCCConfigSchema>

export const MessageTemplateSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Template ID', jsonSchemaExamples: ['template_123456'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Template name',
      jsonSchemaExamples: ['welcome_message'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['APPROVED', 'PENDING', 'REJECTED', 'DISABLED']).annotate({
      jsonSchemaExamples: ['APPROVED'],
    }),
  ),
})
  .annotate({ description: 'Message template information' })
  .annotate({ identifier: 'MessageTemplate' })

export type MessageTemplate = Schema.Schema.Type<typeof MessageTemplateSchema>

export const PhoneNumberSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Phone number ID',
      jsonSchemaExamples: ['1234567890123456'],
    }),
  ),
  display_phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Formatted phone number for display',
      jsonSchemaExamples: ['+1 (555) 123-4567'],
    }),
  ),
  verified_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Verified business name for the phone number',
      jsonSchemaExamples: ['Example Business'],
    }),
  ),
})
  .annotate({ description: 'Phone number associated with the WABA' })
  .annotate({ identifier: 'PhoneNumber' })

export type PhoneNumber = Schema.Schema.Type<typeof PhoneNumberSchema>

export const WhatsAppBusinessAccountSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the WhatsApp Business Account',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description: 'Human-readable name of the WhatsApp Business Account',
    jsonSchemaExamples: ['My WhatsApp Business Account'],
  }),
  account_review_status: Schema.optionalKey(AccountReviewStatusSchema),
  purchase_order_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Purchase order number associated with the account',
      jsonSchemaExamples: ['PO-2023-001234'],
    }),
  ),
  audiences: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of audience segments associated with the account',
      jsonSchemaExamples: [['customers', 'prospects']],
    }),
  ),
  ownership_type: Schema.optionalKey(OwnershipTypeSchema),
  subscribed_apps: Schema.optionalKey(
    Schema.Array(SubscribedAppSchema).annotate({
      description: 'List of applications subscribed to this WABA',
    }),
  ),
  business_verification_status: Schema.optionalKey(BusinessVerificationStatusSchema),
  country: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/)).annotate({
      description: 'Country code where the WABA is registered',
      jsonSchemaExamples: ['US'],
    }),
  ),
  currency: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Z]{3}$/)).annotate({
      description: 'Currency code for the WABA',
      jsonSchemaExamples: ['USD'],
    }),
  ),
  timezone_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timezone identifier for the WABA',
      jsonSchemaExamples: ['1'],
    }),
  ),
  on_behalf_of_business_info: Schema.optionalKey(OnBehalfOfBusinessInfoSchema),
  schedules: Schema.optionalKey(
    Schema.Array(BusinessScheduleSchema).annotate({
      description: 'Business hours and scheduling information',
    }),
  ),
  is_enabled_for_insights: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether insights are enabled for this WABA',
      jsonSchemaExamples: [true],
    }),
  ),
  dcc_config: Schema.optionalKey(DCCConfigSchema),
  message_templates: Schema.optionalKey(
    Schema.Array(MessageTemplateSchema).annotate({
      description: 'Message templates associated with the WABA',
    }),
  ),
  phone_numbers: Schema.optionalKey(
    Schema.Array(PhoneNumberSchema).annotate({
      description: 'Phone numbers associated with the WABA',
    }),
  ),
})
  .annotate({ description: 'WhatsApp Business Account details and configuration' })
  .annotate({ identifier: 'WhatsAppBusinessAccount' })

export type WhatsAppBusinessAccount = Schema.Schema.Type<typeof WhatsAppBusinessAccountSchema>

export const BusinessVerificationStatus1Schema = Schema.Literals([
  'VERIFIED',
  'UNVERIFIED',
  'PENDING',
  'REJECTED',
])
  .annotate({
    description: 'Verification status of the business associated with the WABA',
    jsonSchemaExamples: ['VERIFIED'],
  })
  .annotate({ identifier: 'BusinessVerificationStatus_1' })

export type BusinessVerificationStatus1 = Schema.Schema.Type<
  typeof BusinessVerificationStatus1Schema
>

export const ClientWhatsAppBusinessAccountsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(WhatsAppBusinessAccountSchema).annotate({
      description: 'Array of client WhatsApp Business Accounts',
    }),
  ),
  paging: Schema.optionalKey(CursorPagingSchema),
})
  .annotate({ description: 'Response containing list of client WhatsApp Business Accounts' })
  .annotate({ identifier: 'ClientWhatsAppBusinessAccountsResponse' })

export type ClientWhatsAppBusinessAccountsResponse = Schema.Schema.Type<
  typeof ClientWhatsAppBusinessAccountsResponseSchema
>

export const CursorPaging3Schema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the start of the page of data',
          jsonSchemaExamples: ['QVFIUjNpUWpVWmRBd0Dn'],
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the end of the page of data',
          jsonSchemaExamples: ['QVFIUjNpUWpVWmRBd0Rn'],
        }),
      ),
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL for the previous page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890/client_whatsapp_business_accounts?before=QVFIUjNpUWpVWmRBd0Dn',
      ],
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL for the next page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890/client_whatsapp_business_accounts?after=QVFIUjNpUWpVWmRBd0Rn',
      ],
    }),
  ),
})
  .annotate({ description: 'Cursor-based pagination information' })
  .annotate({ identifier: 'CursorPaging_3' })

export type CursorPaging3 = Schema.Schema.Type<typeof CursorPaging3Schema>

export const MMLiteOnboardingRequestSchema = Schema.Struct({
  request_id: Schema.String.annotate({
    description: 'Unique identifier for the MM Lite onboarding request',
    jsonSchemaExamples: ['1234567890123456'],
  }),
})
  .annotate({ description: 'MM Lite onboarding request details' })
  .annotate({ identifier: 'MMLiteOnboardingRequest' })

export type MMLiteOnboardingRequest = Schema.Schema.Type<typeof MMLiteOnboardingRequestSchema>

export const WhatsAppBusinessAccount1Schema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the WhatsApp Business Account',
    jsonSchemaExamples: ['104996122399160'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description: 'Human-readable name of the WhatsApp Business Account',
    jsonSchemaExamples: ['Lucky Shrub'],
  }),
  message_template_namespace: Schema.String.annotate({
    description: 'Namespace identifier for message templates associated with this account',
    jsonSchemaExamples: ['58e6d318_b627_4112_b9c7_2961197553ea'],
  }),
  timezone_id: Schema.String.annotate({
    description: 'Timezone identifier for the WhatsApp Business Account',
    jsonSchemaExamples: ['1'],
  }),
})
  .annotate({ description: 'WhatsApp Business Account owned by the business' })
  .annotate({ identifier: 'WhatsAppBusinessAccount_1' })

export type WhatsAppBusinessAccount1 = Schema.Schema.Type<typeof WhatsAppBusinessAccount1Schema>

export const WhatsAppBusinessTypeSchema = Schema.Literals(['ENTERPRISE', 'SMB'])
  .annotate({
    description: 'Type of WhatsApp Business Account',
    jsonSchemaExamples: ['ENTERPRISE'],
  })
  .annotate({ identifier: 'WhatsAppBusinessType' })

export type WhatsAppBusinessType = Schema.Schema.Type<typeof WhatsAppBusinessTypeSchema>

export const WhatsAppBusinessAccountOnboardingFilterSchema = Schema.Literals([
  'ONBOARDED',
  'NOT_ONBOARDED',
  'ALL',
])
  .annotate({
    description: 'Filter for accounts based on onboarding status',
    jsonSchemaExamples: ['ONBOARDED'],
  })
  .annotate({ identifier: 'WhatsAppBusinessAccountOnboardingFilter' })

export type WhatsAppBusinessAccountOnboardingFilter = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountOnboardingFilterSchema
>

export const WhatsAppBusinessAccountsConnectionSchema = Schema.Struct({
  data: Schema.Array(WhatsAppBusinessAccountSchema).annotate({
    description: 'Array of owned WhatsApp Business Account records',
  }),
  paging: Schema.optionalKey(CursorPagingSchema),
})
  .annotate({ description: 'Paginated collection of owned WhatsApp Business Accounts' })
  .annotate({ identifier: 'WhatsAppBusinessAccountsConnection' })

export type WhatsAppBusinessAccountsConnection = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountsConnectionSchema
>

export const CursorPaging4Schema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the start of the page of data that has been returned',
          jsonSchemaExamples: [
            'QVFIUnpPVXRnY3BPN19rTVItOG51T291YURjV3BaeXRXU29adDVreS04ekhSNl9YWTlfdmN3SHlyTEk1a2FRdnlWanBqM1FuQm1uZAHhfYl9UMTNCYjM3MWV3',
          ],
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the end of the page of data that has been returned',
          jsonSchemaExamples: [
            'QVFIUjBrRUs5QVJuUDhDSmZARMlc2dXRYNXBmMjMtRUt3SmFlbk9PRk43azdiN1VQaW1HcnRkejFzZATNoNDdTdGVWMDhjamVvY25HWnI4WjIzX0hYSk40NHhB',
          ],
        }),
      ),
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL for the next page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890/owned_whatsapp_business_accounts?after=QVFIUjBrRUs5QVJuUDhDSmZARMlc2dXRYNXBmMjMtRUt3SmFlbk9PRk43azdiN1VQaW1HcnRkejFzZATNoNDdTdGVWMDhjamVvY25HWnI4WjIzX0hYSk40NHhB',
      ],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL for the previous page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890/owned_whatsapp_business_accounts?before=QVFIUnpPVXRnY3BPN19rTVItOG51T291YURjV3BaeXRXU29adDVreS04ekhSNl9YWTlfdmN3SHlyTEk1a2FRdnlWanBqM1FuQm1uZAHhfYl9UMTNCYjM3MWV3',
      ],
    }),
  ),
})
  .annotate({ description: 'Cursor-based pagination information' })
  .annotate({ identifier: 'CursorPaging_4' })

export type CursorPaging4 = Schema.Schema.Type<typeof CursorPaging4Schema>

export const PreVerifiedPhoneNumberShareRequestSchema = Schema.Struct({
  preverified_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description:
      'Unique identifier of the pre-verified phone number to be shared.\nMust be a valid phone number ID that the requesting business owns or has sharing rights to.\n',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  partner_business_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description:
      'Business ID of the partner business that will receive access to the pre-verified phone number.\nMust be a valid business entity accessible to the requesting app.\n',
    jsonSchemaExamples: ['9876543210987654'],
  }),
})
  .annotate({
    description: 'Request payload for sharing a pre-verified phone number with another business',
  })
  .annotate({ identifier: 'PreVerifiedPhoneNumberShareRequest' })

export type PreVerifiedPhoneNumberShareRequest = Schema.Schema.Type<
  typeof PreVerifiedPhoneNumberShareRequestSchema
>

export const PreVerifiedPhoneNumberPermissionSchema = Schema.Literals([
  'MESSAGING',
  'VIEW_DETAILS',
  'MANAGE_SETTINGS',
  'VIEW_ANALYTICS',
  'MANAGE_WEBHOOKS',
])
  .annotate({
    description: 'Specific permissions that can be granted for shared pre-verified phone numbers',
    jsonSchemaExamples: ['MESSAGING'],
  })
  .annotate({ identifier: 'PreVerifiedPhoneNumberPermission' })

export type PreVerifiedPhoneNumberPermission = Schema.Schema.Type<
  typeof PreVerifiedPhoneNumberPermissionSchema
>

export const PreVerifiedPhoneNumberShareResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the sharing operation was successful',
    jsonSchemaExamples: [true],
  }),
})
  .annotate({
    description: 'Response containing details of the successful phone number sharing operation',
  })
  .annotate({ identifier: 'PreVerifiedPhoneNumberShareResponse' })

export type PreVerifiedPhoneNumberShareResponse = Schema.Schema.Type<
  typeof PreVerifiedPhoneNumberShareResponseSchema
>

export const SharingStatusSchema = Schema.Literals(['ACTIVE', 'PENDING', 'EXPIRED', 'REVOKED'])
  .annotate({
    description: 'Current status of the phone number sharing relationship',
    jsonSchemaExamples: ['ACTIVE'],
  })
  .annotate({ identifier: 'SharingStatus' })

export type SharingStatus = Schema.Schema.Type<typeof SharingStatusSchema>

export const SharedPreVerifiedPhoneNumberSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the pre-verified phone number',
      jsonSchemaExamples: ['1234567890123456'],
    }),
  ),
  display_phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Formatted display version of the phone number',
      jsonSchemaExamples: ['+1 (555) 123-4567'],
    }),
  ),
  country_prefix: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(999),
    ).annotate({
      description: 'Country code prefix for the phone number',
      jsonSchemaExamples: [1],
    }),
  ),
  verification_status: Schema.optionalKey(
    Schema.Literals(['VERIFIED', 'PENDING', 'FAILED']).annotate({
      description: 'Current verification status of the phone number',
      jsonSchemaExamples: ['VERIFIED'],
    }),
  ),
})
  .annotate({ description: 'Details of the shared pre-verified phone number' })
  .annotate({ identifier: 'SharedPreVerifiedPhoneNumber' })

export type SharedPreVerifiedPhoneNumber = Schema.Schema.Type<
  typeof SharedPreVerifiedPhoneNumberSchema
>

export const BusinessSummarySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the business',
      jsonSchemaExamples: ['9876543210987654'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the business',
      jsonSchemaExamples: ['Partner Business Corp'],
    }),
  ),
  verification_status: Schema.optionalKey(
    Schema.Literals(['VERIFIED', 'UNVERIFIED', 'PENDING']).annotate({
      description: 'Business verification status',
      jsonSchemaExamples: ['VERIFIED'],
    }),
  ),
})
  .annotate({ description: 'Summary information about a business entity' })
  .annotate({ identifier: 'BusinessSummary' })

export type BusinessSummary = Schema.Schema.Type<typeof BusinessSummarySchema>

export const BlockedUserSchema = Schema.Struct({
  messaging_product: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
  ),
  wa_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['16505551234'] })),
}).annotate({ identifier: 'BlockedUser' })

export type BlockedUser = Schema.Schema.Type<typeof BlockedUserSchema>

export const PaginationCursorsSchema = Schema.Struct({
  after: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['eyJvZAmZAzZAXQiOjAsInZAlcnNpb25JZACI6IjE3Mzc2Nzk2ODgzODM1ODQifQZDZD'],
    }),
  ),
  before: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['eyJvZAmZAzZAXQiOjAsInZAlcnNpb25JZACI6IjE3Mzc2Nzk2ODgzODM1ODQifQZDZD'],
    }),
  ),
}).annotate({ identifier: 'PaginationCursors' })

export type PaginationCursors = Schema.Schema.Type<typeof PaginationCursorsSchema>

export const PagingSchema = Schema.Struct({
  cursors: Schema.optionalKey(PaginationCursorsSchema),
}).annotate({ identifier: 'Paging' })

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const GetBlockedUsersDataSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(BlockedUserSchema).annotate({
      jsonSchemaExamples: [[{ messaging_product: 'whatsapp', wa_id: '16505551234' }]],
    }),
  ),
  paging: Schema.optionalKey(PagingSchema),
}).annotate({ identifier: 'GetBlockedUsersData' })

export type GetBlockedUsersData = Schema.Schema.Type<typeof GetBlockedUsersDataSchema>

export const BlockedUserOperationSchema = Schema.Struct({
  input: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['+16505551234'] })),
  wa_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['16505551234'] })),
}).annotate({ identifier: 'BlockedUserOperation' })

export type BlockedUserOperation = Schema.Schema.Type<typeof BlockedUserOperationSchema>

export const BlockUsersResultSchema = Schema.Struct({
  added_users: Schema.optionalKey(
    Schema.Array(BlockedUserOperationSchema).annotate({
      jsonSchemaExamples: [[{ input: '+16505551234', wa_id: '16505551234' }]],
    }),
  ),
}).annotate({ identifier: 'BlockUsersResult' })

export type BlockUsersResult = Schema.Schema.Type<typeof BlockUsersResultSchema>

export const UnblockUsersResultSchema = Schema.Struct({
  removed_users: Schema.optionalKey(
    Schema.Array(BlockedUserOperationSchema).annotate({
      jsonSchemaExamples: [[{ input: '+16505551234', wa_id: '16505551234' }]],
    }),
  ),
}).annotate({ identifier: 'UnblockUsersResult' })

export type UnblockUsersResult = Schema.Schema.Type<typeof UnblockUsersResultSchema>

export const BlockUsersDataSchema = Schema.Struct({
  block_users: Schema.optionalKey(BlockUsersResultSchema),
  messaging_product: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
  ),
}).annotate({ identifier: 'BlockUsersData' })

export type BlockUsersData = Schema.Schema.Type<typeof BlockUsersDataSchema>

export const UnblockUsersDataSchema = Schema.Struct({
  block_users: Schema.optionalKey(UnblockUsersResultSchema),
  messaging_product: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
  ),
}).annotate({ identifier: 'UnblockUsersData' })

export type UnblockUsersData = Schema.Schema.Type<typeof UnblockUsersDataSchema>

export const CallPermissionCheckResponsePayloadSchema = Schema.Struct({
  messaging_product: Schema.String.annotate({
    description: 'Messaging product',
    jsonSchemaExamples: ['whatsapp'],
  }),
  permission: Schema.Struct({
    status: Schema.Literals(['granted', 'pending', 'denied', 'expired']).annotate({
      description: 'Current permission status for calling this user',
      jsonSchemaExamples: ['granted'],
    }),
    expiration_time: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description: 'Unix timestamp when the permission expires (if applicable)',
          jsonSchemaExamples: [1735689600],
        }),
    ),
  }).annotate({ description: 'Call permission details' }),
  actions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        action_name: Schema.Literals(['start_call', 'send_call_permission_request']).annotate({
          description: 'Name of the action',
          jsonSchemaExamples: ['start_call'],
        }),
        can_perform_action: Schema.Boolean.annotate({
          description: 'Whether the business can perform this action',
          jsonSchemaExamples: [true],
        }),
        limits: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              time_period: Schema.String.annotate({
                description: 'Time period for the limit',
                jsonSchemaExamples: ['24h'],
              }),
              current_usage: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Current usage count',
                jsonSchemaExamples: [5],
              }),
              max_allowed: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Maximum allowed usage',
                jsonSchemaExamples: [100],
              }),
              limit_expiration_time: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description: 'Unix timestamp when the limit resets',
                    jsonSchemaExamples: [1735689600],
                  }),
              ),
            }),
          ).annotate({ description: 'Rate limits for this action' }),
        ),
      }),
    ).annotate({ description: 'Available actions and their restrictions' }),
  ),
}).annotate({ identifier: 'CallPermissionCheckResponsePayload' })

export type CallPermissionCheckResponsePayload = Schema.Schema.Type<
  typeof CallPermissionCheckResponsePayloadSchema
>

export const CallRequestPayloadSchema = Schema.Struct({
  messaging_product: Schema.String.annotate({
    description: 'Messaging product',
    jsonSchemaExamples: ['whatsapp'],
  }),
  to: Schema.String.annotate({
    description: 'The number being called (callee)',
    jsonSchemaExamples: ['14085551234'],
  }),
  action: Schema.Literals(['connect', 'pre_accept', 'accept', 'reject', 'terminate']).annotate({
    description: 'The action being taken on the given call ID',
    jsonSchemaExamples: ['connect'],
  }),
  session: Schema.optionalKey(
    Schema.Struct({
      sdp_type: Schema.Literals(['offer', 'answer']).annotate({
        description: 'SDP type - "offer" for connect action, "answer" for accept action',
        jsonSchemaExamples: ['offer'],
      }),
      sdp: Schema.String.annotate({
        description:
          'The SDP info of the device on the other end of the call. The SDP must be compliant with RFC 8866',
        jsonSchemaExamples: [
          'v=0\no=- 3626166318745852955 2 IN IP4 127.0.0.1\ns=-\nt=0 0\na=group:BUNDLE 0\na=extmap-allow-mixed\na=msid-semantic: WMS d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e\nm=audio 9 UDP/TLS/RTP/SAVPF 111 63 9 0 8 110 126\nc=IN IP4 0.0.0.0\na=rtcp:9 IN IP4 0.0.0.0\na=ice-ufrag:4g1c\na=ice-pwd:qY/Bb+jQzg5ICn6X4fhJQetk\na=ice-options:trickle\na=fingerprint:sha-256 35:47:24:24:9F:93:C4:3E:DB:37:7F:BB:ED:F8:20:B5:AD:AC:DC:35:C2:7D:67:EE:6C:35:54:DF:A6:00:5C:4A\na=setup:actpass\na=mid:0\na=extmap:1 urn:ietf:params:rtp-hdrext:ssrc-audio-level\na=extmap:2 http://www.webrtc.org/experiments/rtp-hdrext/abs-send-time\na=extmap:3 http://www.ietf.org/id/draft-holmer-rmcat-transport-wide-cc-extensions-01\na=extmap:4 urn:ietf:params:rtp-hdrext:sdes:mid\na=sendrecv\na=msid:d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e 5b4d3d96-ea9b-44a8-87e6-11a1ad21a3bc\na=rtcp-mux\na=rtpmap:111 opus/48000/2\na=rtcp-fb:111 transport-cc\na=fmtp:111 minptime=10;useinbandfec=1\na=rtpmap:63 red/48000/2\na=fmtp:63 111/111\na=rtpmap:9 G722/8000\na=rtpmap:0 PCMU/8000\na=rtpmap:8 PCMA/8000\na=rtpmap:110 telephone-event/48000\na=rtpmap:126 telephone-event/8000\na=ssrc:2220762577 cname:w/zwpg3jXNiTFTdZ\na=ssrc:2220762577 msid:d8b26053-4474-4eb7-b3c3-c93d6c8c9b2e 5b4d3d96-ea9b-44a8-87e6-11a1ad21a3bc\n',
        ],
      }),
    }).annotate({
      description: 'Contains the session description protocol (SDP) type and description language',
    }),
  ),
  biz_opaque_callback_data: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 512, {
        expected: 'a string of at most 512 characters',
      }),
    ).annotate({
      description:
        'An arbitrary string you can pass in that is useful for tracking and logging purposes. Any app subscribed to the "calls" webhook field on your WhatsApp Business Account can receive this string, as it is included in the calls object within the subsequent Call Terminate Webhook payload. Cloud API does not process this field. Maximum 512 characters\n',
      jsonSchemaExamples: ['0fS5cePMok'],
    }),
  ),
}).annotate({ identifier: 'CallRequestPayload' })

export type CallRequestPayload = Schema.Schema.Type<typeof CallRequestPayloadSchema>

export const CallTerminateRequestPayloadSchema = Schema.Struct({
  messaging_product: Schema.String.annotate({
    description: 'Messaging product',
    jsonSchemaExamples: ['whatsapp'],
  }),
  call_id: Schema.String.annotate({
    description: 'The WhatsApp call ID',
    jsonSchemaExamples: ['wacid.HBgLMTIxODU1NTI4MjgVAgARGCAyODRQIAFRoA'],
  }),
  action: Schema.Literal('terminate').annotate({
    description: 'Action to terminate the call',
    jsonSchemaExamples: ['terminate'],
  }),
}).annotate({ identifier: 'CallTerminateRequestPayload' })

export type CallTerminateRequestPayload = Schema.Schema.Type<
  typeof CallTerminateRequestPayloadSchema
>

export const CallResponsePayloadSchema = Schema.Struct({
  messaging_product: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
  ),
  calls: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['wacid.ABGGFjFVU2AfAgo6V'] }),
        ),
      }),
    ).annotate({ jsonSchemaExamples: [[{ id: 'wacid.ABGGFjFVU2AfAgo6V' }]] }),
  ),
}).annotate({ identifier: 'CallResponsePayload' })

export type CallResponsePayload = Schema.Schema.Type<typeof CallResponsePayloadSchema>

export const CallTerminateResponsePayloadSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
}).annotate({ identifier: 'CallTerminateResponsePayload' })

export type CallTerminateResponsePayload = Schema.Schema.Type<
  typeof CallTerminateResponsePayloadSchema
>

export const ErrorObjectSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Human-readable description of the error' }),
  type: Schema.String.annotate({ description: 'Error type classification' }),
  code: Schema.Number.check(Schema.isInt()).annotate({ description: 'Numeric error code' }),
}).annotate({ identifier: 'ErrorObject' })

export type ErrorObject = Schema.Schema.Type<typeof ErrorObjectSchema>

export const ErrorResponseSchema = Schema.Struct({ error: ErrorObjectSchema }).annotate({
  identifier: 'ErrorResponse',
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const ErrorObject1Schema = ErrorObjectSchema

export type ErrorObject1 = Schema.Schema.Type<typeof ErrorObject1Schema>

export const ErrorResponse1Schema = ErrorResponseSchema

export type ErrorResponse1 = Schema.Schema.Type<typeof ErrorResponse1Schema>

export const PagingInfoSchema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(Schema.String.annotate({ description: 'Before cursor' })),
      after: Schema.optionalKey(Schema.String.annotate({ description: 'After cursor' })),
    }),
  ),
  previous: Schema.optionalKey(Schema.String.annotate({ description: 'Previous page URL' })),
  next: Schema.optionalKey(Schema.String.annotate({ description: 'Next page URL' })),
}).annotate({ identifier: 'PagingInfo' })

export type PagingInfo = Schema.Schema.Type<typeof PagingInfoSchema>

export const LanguageObjectSchema = Schema.Struct({
  policy: Schema.Literal('deterministic').annotate({
    description: 'The language policy the message should follow.',
    jsonSchemaExamples: ['deterministic'],
  }),
  code: Schema.String.annotate({
    description: 'The code of the language or locale to use (e.g., `"en"`, `"en_US"`).',
    jsonSchemaExamples: ['en_US'],
  }),
}).annotate({ identifier: 'LanguageObject' })

export type LanguageObject = Schema.Schema.Type<typeof LanguageObjectSchema>

export const TemplateComponentSchema = Schema.Struct({
  type: Schema.Literals(['header', 'body', 'button']).annotate({
    description: 'Describes the component type.',
  }),
  sub_type: Schema.optionalKey(
    Schema.Literals(['quick_reply', 'url', 'catalog']).annotate({
      description:
        'Required when `type=button`. Not used for other types. Type of button to create.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'Array of parameter objects with the content of the message.',
    }),
  ),
  index: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[2-6, 11-14]$/)).annotate({
      description:
        'Required when `type=button`. Not used for other types. Position index of the button (0-9).',
      jsonSchemaExamples: ['0'],
    }),
  ),
}).annotate({ identifier: 'TemplateComponent' })

export type TemplateComponent = Schema.Schema.Type<typeof TemplateComponentSchema>

export const TemplateObjectSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Name of the template.',
    jsonSchemaExamples: ['TEMPLATE_NAME'],
  }),
  language: LanguageObjectSchema.annotate({
    description:
      'Contains a `language` object. Specifies the language the template may be rendered in',
  }),
  components: Schema.optionalKey(
    Schema.Array(TemplateComponentSchema).annotate({
      description: 'Array of `components` objects containing the parameters of the message.',
      jsonSchemaExamples: [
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
}).annotate({ identifier: 'TemplateObject' })

export type TemplateObject = Schema.Schema.Type<typeof TemplateObjectSchema>

export const ParameterObjectSchema = Schema.Struct({
  type: Schema.Literals(['currency', 'date_time', 'document', 'image', 'text', 'video']).annotate({
    description:
      'Describes the parameter type. For text-based templates, only `"currency"`, `"date_time"`, and `"text"` are supported.',
  }),
}).annotate({ identifier: 'ParameterObject' })

export type ParameterObject = Schema.Schema.Type<typeof ParameterObjectSchema>

export const HeaderComponentSchema = (() => {
  const M0 = TemplateComponentSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('header')),
    parameters: Schema.optionalKey(
      Schema.Array(ParameterObjectSchema)
        .check(Schema.isMinLength(1))
        .annotate({
          description:
            'Parameters for the header component, which can be `image`, `video`, `document`, or `text`. [15, 16]',
          jsonSchemaExamples: [
            [{ type: 'image', image: { link: 'http(s)://example.com/header_image.jpg' } }],
          ],
        }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'HeaderComponent' })

export type HeaderComponent = Schema.Schema.Type<typeof HeaderComponentSchema>

export const BodyComponentSchema = (() => {
  const M0 = TemplateComponentSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('body')),
    parameters: Schema.optionalKey(
      Schema.Array(ParameterObjectSchema).annotate({
        description:
          'Parameters for the body component, which can be `text`, `currency`, or `date_time`. [17]',
        jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'BodyComponent' })

export type BodyComponent = Schema.Schema.Type<typeof BodyComponentSchema>

export const ButtonParameterObjectSchema = Schema.Struct({
  type: Schema.Literals(['payload', 'text']).annotate({
    description: 'Indicates the type of parameter for the button.',
  }),
}).annotate({ identifier: 'ButtonParameterObject' })

export type ButtonParameterObject = Schema.Schema.Type<typeof ButtonParameterObjectSchema>

export const ButtonComponentSchema = (() => {
  const M0 = TemplateComponentSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('button')),
    sub_type: Schema.Literals(['quick_reply', 'url', 'catalog']),
    index: Schema.String.check(Schema.isPattern(/^[2-6, 11-14]$/)),
    parameters: Schema.Array(ButtonParameterObjectSchema)
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'Parameters for the button component, which are `payload` for quick reply or `text` for URL buttons.',
        jsonSchemaExamples: [[{ type: 'payload', payload: 'VIEW_DETAILS_BUTTON_CLICK' }]],
      }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ButtonComponent' })

export type ButtonComponent = Schema.Schema.Type<typeof ButtonComponentSchema>

export const TextParameterSchema = (() => {
  const M0 = ParameterObjectSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('text')),
    text: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 32768, {
        expected: 'a string of at most 32768 characters',
      }),
    ).annotate({ description: "The message's text." }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TextParameter' })

export type TextParameter = Schema.Schema.Type<typeof TextParameterSchema>

export const CurrencyObjectSchema = Schema.Struct({
  fallback_value: Schema.String.annotate({
    description: 'Default text if localization fails.',
    jsonSchemaExamples: ['USD $100.00'],
  }),
  code: Schema.String.annotate({
    description: 'Currency code as defined in ISO 4217.',
    jsonSchemaExamples: ['USD'],
  }),
  amount_1000: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Amount multiplied by 1000 (e.g., 100000 for $100.00).',
    jsonSchemaExamples: [100000],
  }),
}).annotate({ identifier: 'CurrencyObject' })

export type CurrencyObject = Schema.Schema.Type<typeof CurrencyObjectSchema>

export const CurrencyParameterSchema = (() => {
  const M0 = ParameterObjectSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('currency')),
    currency: CurrencyObjectSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'CurrencyParameter' })

export type CurrencyParameter = Schema.Schema.Type<typeof CurrencyParameterSchema>

export const DateTimeObjectSchema = Schema.Struct({
  fallback_value: Schema.String.annotate({
    description: 'Default text. For Cloud API, this fallback value is always used.',
    jsonSchemaExamples: ['December 25, 2024'],
  }),
}).annotate({ identifier: 'DateTimeObject' })

export type DateTimeObject = Schema.Schema.Type<typeof DateTimeObjectSchema>

export const DateTimeParameterSchema = (() => {
  const M0 = ParameterObjectSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('date_time')),
    date_time: DateTimeObjectSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'DateTimeParameter' })

export type DateTimeParameter = Schema.Schema.Type<typeof DateTimeParameterSchema>

export const MediaObjectSchema = Schema.Union([
  Schema.Struct({
    id: Schema.String.annotate({
      description: 'The media object ID. **Required when `link` is not used.**',
      jsonSchemaExamples: ['MEDIA_OBJECT_ID'],
    }),
  }),
  Schema.Struct({
    link: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The protocol and URL of the media to be sent (HTTP/HTTPS only).',
      jsonSchemaExamples: ['http(s)://example.com/media.mp4'],
    }),
  }),
])
  .annotate({ description: 'A media object. Either `id` or `link` is required.' })
  .annotate({ identifier: 'MediaObject' })

export type MediaObject = Schema.Schema.Type<typeof MediaObjectSchema>

export const DocumentParameterSchema = (() => {
  const M0 = ParameterObjectSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('document')),
    document: MediaObjectSchema.annotate({
      description:
        'Only PDF documents are supported for media-based message templates. Captions not supported.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'DocumentParameter' })

export type DocumentParameter = Schema.Schema.Type<typeof DocumentParameterSchema>

export const ImageParameterSchema = (() => {
  const M0 = ParameterObjectSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('image')),
    image: MediaObjectSchema.annotate({
      description: 'A media object of type image. Captions not supported. [15]',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ImageParameter' })

export type ImageParameter = Schema.Schema.Type<typeof ImageParameterSchema>

export const VideoParameterSchema = (() => {
  const M0 = ParameterObjectSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('video')),
    video: MediaObjectSchema.annotate({
      description: 'A media object of type video. Captions not supported. [16]',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'VideoParameter' })

export type VideoParameter = Schema.Schema.Type<typeof VideoParameterSchema>

export const ButtonPayloadParameterSchema = (() => {
  const M0 = ButtonParameterObjectSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('payload')),
    payload: Schema.String.annotate({
      description:
        'Developer-defined payload that is returned when the quick reply button is clicked.',
      jsonSchemaExamples: ['USER_CLICKED_OPTION_A'],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ButtonPayloadParameter' })

export type ButtonPayloadParameter = Schema.Schema.Type<typeof ButtonPayloadParameterSchema>

export const ButtonTextParameterSchema = (() => {
  const M0 = ButtonParameterObjectSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('text')),
    text: Schema.String.annotate({
      description:
        'Developer-provided suffix that is appended to the predefined prefix URL in the template.',
      jsonSchemaExamples: ['product-details-123'],
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ButtonTextParameter' })

export type ButtonTextParameter = Schema.Schema.Type<typeof ButtonTextParameterSchema>

export const MarketingMessageRequestPayloadSchema = Schema.StructWithRest(
  Schema.Struct({
    messaging_product: Schema.Literal('whatsapp').annotate({
      description: 'Messaging service used. Must be "whatsapp"',
      jsonSchemaExamples: ['whatsapp'],
    }),
    recipient_type: Schema.Literal('individual').annotate({
      description: 'Type of recipient. Must be "individual"',
      jsonSchemaExamples: ['individual'],
    }),
    to: Schema.String.annotate({
      description: 'WhatsApp ID or phone number of the message recipient',
      jsonSchemaExamples: ['16315552222'],
    }),
    type: Schema.Literal('template').annotate({
      description: 'Type of message. Must be "template" for marketing messages',
    }),
    template: TemplateObjectSchema,
    product_policy: Schema.optionalKey(
      Schema.Literals(['CLOUD_API_FALLBACK', 'STRICT']).annotate({
        description: 'Optional product policy setting',
        jsonSchemaExamples: ['CLOUD_API_FALLBACK'],
      }),
    ),
    message_activity_sharing: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Optional flag to control message activity sharing',
        jsonSchemaExamples: [true],
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'messaging_product',
          'recipient_type',
          'to',
          'type',
          'template',
          'product_policy',
          'message_activity_sharing',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'MarketingMessageRequestPayload' })

export type MarketingMessageRequestPayload = Schema.Schema.Type<
  typeof MarketingMessageRequestPayloadSchema
>

export const MessageStatusSchema = Schema.Literals([
  'accepted',
  'held_for_quality_assessment',
  'paused',
])
  .annotate({
    description:
      'The status of a WhatsApp message:\n- `accepted`: The message has been accepted by WhatsApp and is being processed\n- `held_for_quality_assessment`: The message is being held for quality assessment before delivery\n- `paused`: The message delivery has been paused\n',
  })
  .annotate({ identifier: 'MessageStatus' })

export type MessageStatus = Schema.Schema.Type<typeof MessageStatusSchema>

export const MarketingMessageResponsePayloadSchema = Schema.Struct({
  contacts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        input: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['16315552222'] })),
        wa_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['16315552222'] })),
      }),
    ).annotate({ jsonSchemaExamples: [[{ input: '16315552222', wa_id: '16315552222' }]] }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww'] }),
        ),
        message_status: Schema.optionalKey(MessageStatusSchema),
      }),
    ).annotate({
      jsonSchemaExamples: [
        [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww', message_status: 'accepted' }],
      ],
    }),
  ),
  messaging_product: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
  ),
}).annotate({ identifier: 'MarketingMessageResponsePayload' })

export type MarketingMessageResponsePayload = Schema.Schema.Type<
  typeof MarketingMessageResponsePayloadSchema
>

export const MessageContextSchema = Schema.Struct({
  message_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the message to which this message is a reply.',
      jsonSchemaExamples: ['wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww'],
    }),
  ),
})
  .annotate({ description: 'Context information for replying to a message' })
  .annotate({ identifier: 'MessageContext' })

export type MessageContext = Schema.Schema.Type<typeof MessageContextSchema>

export const BaseMessagePropertiesSchema = Schema.Struct({
  messaging_product: Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
  recipient_type: Schema.Literals(['individual', 'group']).annotate({
    description: 'The type of recipient.',
    jsonSchemaExamples: ['individual'],
  }),
  to: Schema.String.annotate({
    description:
      "The recipient's phone number for individual messages, and group-id for group message.",
    jsonSchemaExamples: ['19505550005'],
  }),
  type: Schema.String.annotate({ description: 'The type of message' }),
  context: Schema.optionalKey(MessageContextSchema),
})
  .annotate({ description: 'Common properties shared by all message types' })
  .annotate({ identifier: 'BaseMessageProperties' })

export type BaseMessageProperties = Schema.Schema.Type<typeof BaseMessagePropertiesSchema>

export const MediaObject1Schema = Schema.Union([
  Schema.StructWithRest(
    Schema.Struct({
      id: Schema.String.annotate({
        description: 'The media object ID. **Required when `link` is not used.**',
        jsonSchemaExamples: ['MEDIA_OBJECT_ID'],
      }),
      caption: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ description: 'Optional caption for the media' }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'caption'].includes(key)),
    ),
  ),
  Schema.StructWithRest(
    Schema.Struct({
      link: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The protocol and URL of the media to be sent (HTTP/HTTPS only).',
        jsonSchemaExamples: ['http(s)://example.com/media.mp4'],
      }),
      caption: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ).annotate({ description: 'Optional caption for the media' }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['link', 'caption'].includes(key)),
    ),
  ),
])
  .annotate({ description: 'A media object. Either `id` or `link` is required.' })
  .annotate({ identifier: 'MediaObject_1' })

export type MediaObject1 = Schema.Schema.Type<typeof MediaObject1Schema>

export const TextMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('text')),
      text: Schema.StructWithRest(
        Schema.Struct({
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text of the message.',
              jsonSchemaExamples: ['Hello World!'],
            }),
          ),
          preview_url: Schema.optionalKey(Schema.Boolean),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['body', 'preview_url'].includes(key)),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'text'].includes(key))),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TextMessage' })

export type TextMessage = Schema.Schema.Type<typeof TextMessageSchema>

export const AudioMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ type: Schema.optionalKey(Schema.Literal('audio')), audio: MediaObjectSchema }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'audio'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AudioMessage' })

export type AudioMessage = Schema.Schema.Type<typeof AudioMessageSchema>

export const DocumentMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('document')),
      document: MediaObjectSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'document'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'DocumentMessage' })

export type DocumentMessage = Schema.Schema.Type<typeof DocumentMessageSchema>

export const ImageMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ type: Schema.optionalKey(Schema.Literal('image')), image: MediaObjectSchema }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'image'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ImageMessage' })

export type ImageMessage = Schema.Schema.Type<typeof ImageMessageSchema>

export const LocationMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('location')),
      location: Schema.StructWithRest(
        Schema.Struct({
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The address of the location.',
              jsonSchemaExamples: ['1 Hacker Way, Menlo Park, CA 94025'],
            }),
          ),
          latitude: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The latitude of the location.',
              jsonSchemaExamples: [37.4847],
            }),
          ),
          longitude: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The longitude of the location.',
              jsonSchemaExamples: [-122.1486],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the location.',
              jsonSchemaExamples: ['Meta HQ'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['address', 'latitude', 'longitude', 'name'].includes(key),
          ),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'location'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'LocationMessage' })

export type LocationMessage = Schema.Schema.Type<typeof LocationMessageSchema>

export const VideoMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ type: Schema.optionalKey(Schema.Literal('video')), video: MediaObjectSchema }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'video'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'VideoMessage' })

export type VideoMessage = Schema.Schema.Type<typeof VideoMessageSchema>

export const StickerMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('sticker')),
      sticker: Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({ id: Schema.String.annotate({ description: 'The ID of the sticker.' }) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key))),
        ),
        Schema.StructWithRest(
          Schema.Struct({
            link: Schema.String.annotate({ description: 'The URL of the sticker.' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['link'].includes(key))),
        ),
      ]),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'sticker'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'StickerMessage' })

export type StickerMessage = Schema.Schema.Type<typeof StickerMessageSchema>

export const ReactionMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('reaction')),
      reaction: Schema.StructWithRest(
        Schema.Struct({
          emoji: Schema.optionalKey(Schema.String.annotate({ description: 'emoji' })),
          message_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'reacted message-id' }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['emoji', 'message_id'].includes(key)),
        ),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'reaction'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ReactionMessage' })

export type ReactionMessage = Schema.Schema.Type<typeof ReactionMessageSchema>

export const HeaderObjectSchema = Schema.Struct({
  type: Schema.Literals(['text', 'video', 'image', 'document']).annotate({
    description: 'The header type.',
  }),
  text: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({
      description:
        "Text for the header. Required if 'type' is 'text'. Emojis supported, no markdown.",
    }),
  ),
  sub_text: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 60, {
        expected: 'a string of at most 60 characters',
      }),
    ).annotate({ description: 'Optional sub-text for the header. Emojis supported, no markdown.' }),
  ),
  document: Schema.optionalKey(
    MediaObjectSchema.annotate({
      description: "Contains the media object for this document. Required if 'type' is 'document'.",
    }),
  ),
  image: Schema.optionalKey(
    MediaObjectSchema.annotate({
      description: "Contains the media object for this image. Required if 'type' is 'image'.",
    }),
  ),
  video: Schema.optionalKey(
    MediaObjectSchema.annotate({
      description: "Contains the media object for this video. Required if 'type' is 'video'.",
    }),
  ),
})
  .annotate({
    description:
      "Header content displayed on top of a message. Required for 'product_list' type. Cannot be set for 'product' type.",
  })
  .annotate({ identifier: 'HeaderObject' })

export type HeaderObject = Schema.Schema.Type<typeof HeaderObjectSchema>

export const BodyObjectSchema = Schema.Struct({
  text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    description: 'The content of the message body. Emojis and markdown are supported.',
  }),
})
  .annotate({
    description:
      "An object with the body of the message. Optional for 'product' type, required for other interactive message types.",
  })
  .annotate({ identifier: 'BodyObject' })

export type BodyObject = Schema.Schema.Type<typeof BodyObjectSchema>

export const FooterObjectSchema = Schema.Struct({
  text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 60, {
      expected: 'a string of at most 60 characters',
    }),
  ).annotate({ description: 'The footer content. Emojis, markdown, and links are supported.' }),
})
  .annotate({ description: 'An object with the footer of the message. Optional.' })
  .annotate({ identifier: 'FooterObject' })

export type FooterObject = Schema.Schema.Type<typeof FooterObjectSchema>

export const SectionObjectSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 24, {
        expected: 'a string of at most 24 characters',
      }),
    ).annotate({
      description:
        'Title of the section. Required if the message has more than one section. Max 24 characters.',
    }),
  ),
  product_items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        product_retailer_id: Schema.String.annotate({
          description: 'Unique identifier of the product in a catalog.',
        }),
      }),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(30))
      .annotate({ description: 'Array of product objects.' }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ).annotate({ description: 'Unique row identifier.' }),
        title: Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 24, {
            expected: 'a string of at most 24 characters',
          }),
        ).annotate({ description: 'Row title.' }),
        description: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 72, {
              expected: 'a string of at most 72 characters',
            }),
          ).annotate({ description: 'Optional row description.' }),
        ),
      }),
    )
      .check(Schema.isMaxLength(10))
      .annotate({ description: 'Contains a list of rows.' }),
  ),
})
  .annotate({ description: 'A section object, used in List Messages and Multi-Product Messages.' })
  .annotate({ identifier: 'SectionObject' })

export type SectionObject = Schema.Schema.Type<typeof SectionObjectSchema>

export const ActionObjectSchema = Schema.Union([
  Schema.Struct({
    button: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description:
        'Button content for List Messages. Cannot be empty, must be unique. Emojis supported, no markdown.',
    }),
    sections: Schema.Array(SectionObjectSchema)
      .check(Schema.isMinLength(1), Schema.isMaxLength(10))
      .annotate({ description: 'Array of section objects.' }),
  }),
  Schema.Struct({
    buttons: Schema.Array(
      Schema.Struct({
        type: Schema.Literal('reply').annotate({
          description: 'Only supported type is "reply" for Reply Button.',
        }),
        reply: Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({
            description: 'Unique identifier for your button. No leading/trailing spaces.',
          }),
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ).annotate({
            description:
              'Button title. Cannot be empty, must be unique. Emojis supported, no markdown.',
          }),
        }),
      }),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(3))
      .annotate({ description: 'Array of button objects.' }),
  }),
  Schema.Struct({
    catalog_id: Schema.String.annotate({
      description:
        'Unique identifier of the Facebook catalog linked to your WhatsApp Business Account.',
    }),
    product_retailer_id: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Unique identifier of the product in a catalog. Required for Single Product Messages.',
      }),
    ),
    sections: Schema.optionalKey(
      Schema.Array(SectionObjectSchema)
        .check(Schema.isMinLength(1), Schema.isMaxLength(10))
        .annotate({ description: 'Array of section objects.' }),
    ),
  }),
  Schema.Struct({
    name: Schema.Literal('catalog_message'),
    parameters: Schema.Struct({
      thumbnail_product_retailer_id: Schema.String.annotate({
        description: 'Product retailer ID for the thumbnail.',
      }),
    }),
  }),
  Schema.Struct({
    name: Schema.Literal('flow'),
    parameters: Schema.Union([Schema.Unknown, Schema.Unknown]),
  }),
  Schema.Struct({ name: Schema.Literal('call_permission_request') }),
])
  .annotate({
    description:
      'Action you want the user to perform after reading the message. Its structure varies by interactive message type.',
  })
  .annotate({ identifier: 'ActionObject' })

export type ActionObject = Schema.Schema.Type<typeof ActionObjectSchema>

export const InteractiveObjectSchema = Schema.Struct({
  type: Schema.Literals([
    'button',
    'call_permission_request',
    'catalog_message',
    'list',
    'product',
    'product_list',
    'flow',
  ]).annotate({ description: 'The type of interactive message to send.' }),
  header: Schema.optionalKey(HeaderObjectSchema),
  body: Schema.optionalKey(BodyObjectSchema),
  footer: Schema.optionalKey(FooterObjectSchema),
  action: ActionObjectSchema,
})
  .annotate({ description: 'An object containing the content for an interactive message.' })
  .annotate({ identifier: 'InteractiveObject' })

export type InteractiveObject = Schema.Schema.Type<typeof InteractiveObjectSchema>

export const InteractiveMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('interactive')),
      interactive: InteractiveObjectSchema,
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'interactive'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'InteractiveMessage' })

export type InteractiveMessage = Schema.Schema.Type<typeof InteractiveMessageSchema>

export const TemplateMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.Literal('template')),
    template: TemplateObjectSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TemplateMessage' })

export type TemplateMessage = Schema.Schema.Type<typeof TemplateMessageSchema>

export const AddressObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(
      Schema.String.annotate({ description: 'City name', jsonSchemaExamples: ['Menlo Park'] }),
    ),
    country: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Full country name',
        jsonSchemaExamples: ['United States'],
      }),
    ),
    country_code: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Two-letter ISO country code',
        jsonSchemaExamples: ['us'],
      }),
    ),
    state: Schema.optionalKey(
      Schema.String.annotate({ description: 'State abbreviation', jsonSchemaExamples: ['CA'] }),
    ),
    street: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Street address',
        jsonSchemaExamples: ['1 Hacker Way'],
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['HOME', 'WORK']).annotate({ description: 'Address type' }),
    ),
    zip: Schema.optionalKey(
      Schema.String.annotate({ description: 'ZIP code', jsonSchemaExamples: ['94025'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['city', 'country', 'country_code', 'state', 'street', 'type', 'zip'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AddressObject' })

export type AddressObject = Schema.Schema.Type<typeof AddressObjectSchema>

export const EmailObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    email: Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'Email address', jsonSchemaExamples: ['test@fb.com'] }),
    type: Schema.optionalKey(
      Schema.Literals(['HOME', 'WORK']).annotate({ description: 'Email type' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['email', 'type'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EmailObject' })

export type EmailObject = Schema.Schema.Type<typeof EmailObjectSchema>

export const NameObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    first_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'First name', jsonSchemaExamples: ['John'] }),
    ),
    formatted_name: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Formatted full name',
        jsonSchemaExamples: ['John Smith'],
      }),
    ),
    last_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Last name', jsonSchemaExamples: ['Smith'] }),
    ),
    middle_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Middle name', jsonSchemaExamples: ['D.'] }),
    ),
    prefix: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name prefix', jsonSchemaExamples: ['Dr'] }),
    ),
    suffix: Schema.optionalKey(
      Schema.String.annotate({ description: 'Name suffix', jsonSchemaExamples: ['Jr'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['first_name', 'formatted_name', 'last_name', 'middle_name', 'prefix', 'suffix'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'NameObject' })

export type NameObject = Schema.Schema.Type<typeof NameObjectSchema>

export const OrganizationObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    company: Schema.optionalKey(
      Schema.String.annotate({ description: 'Company name', jsonSchemaExamples: ['WhatsApp'] }),
    ),
    department: Schema.optionalKey(
      Schema.String.annotate({ description: 'Department name', jsonSchemaExamples: ['Design'] }),
    ),
    title: Schema.optionalKey(
      Schema.String.annotate({ description: 'Job title', jsonSchemaExamples: ['Manager'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['company', 'department', 'title'].includes(key)),
    ),
  )
  .annotate({ identifier: 'OrganizationObject' })

export type OrganizationObject = Schema.Schema.Type<typeof OrganizationObjectSchema>

export const PhoneObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    phone: Schema.String.annotate({
      description: 'Phone number',
      jsonSchemaExamples: ['+1 (650) 555-1234'],
    }),
    type: Schema.optionalKey(
      Schema.Literals(['HOME', 'WORK']).annotate({ description: 'Phone type' }),
    ),
    wa_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'WhatsApp ID', jsonSchemaExamples: ['16505551234'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['phone', 'type', 'wa_id'].includes(key)),
    ),
  )
  .annotate({ identifier: 'PhoneObject' })

export type PhoneObject = Schema.Schema.Type<typeof PhoneObjectSchema>

export const UrlObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    type: Schema.optionalKey(
      Schema.Literals(['HOME', 'WORK']).annotate({ description: 'URL type' }),
    ),
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL',
      jsonSchemaExamples: ['https://www.facebook.com'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['type', 'url'].includes(key))),
  )
  .annotate({ identifier: 'UrlObject' })

export type UrlObject = Schema.Schema.Type<typeof UrlObjectSchema>

export const ContactObjectSchema = Schema.StructWithRest(
  Schema.Struct({
    addresses: Schema.optionalKey(
      Schema.Array(AddressObjectSchema).annotate({ description: 'Full contact address(es)' }),
    ),
    birthday: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).annotate({
        description: 'Date of birth (YYYY-MM-DD format)',
        jsonSchemaExamples: ['2012-08-18'],
      }),
    ),
    emails: Schema.optionalKey(
      Schema.Array(EmailObjectSchema).annotate({ description: 'Contact email address(es)' }),
    ),
    name: Schema.optionalKey(NameObjectSchema.annotate({ description: 'Contact name object' })),
    org: Schema.optionalKey(
      OrganizationObjectSchema.annotate({ description: 'Contact organization information' }),
    ),
    phones: Schema.optionalKey(
      Schema.Array(PhoneObjectSchema).annotate({ description: 'Contact phone number(s)' }),
    ),
    urls: Schema.optionalKey(
      Schema.Array(UrlObjectSchema).annotate({ description: 'Contact URL(s)' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['addresses', 'birthday', 'emails', 'name', 'org', 'phones', 'urls'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'ContactObject' })

export type ContactObject = Schema.Schema.Type<typeof ContactObjectSchema>

export const ContactsMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('contacts')),
      contacts: Schema.Array(ContactObjectSchema).check(
        Schema.isMinLength(1),
        Schema.isMaxLength(5),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['type', 'contacts'].includes(key)),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ContactsMessage' })

export type ContactsMessage = Schema.Schema.Type<typeof ContactsMessageSchema>

export const MessageSchema = Schema.Union([
  (() => {
    const M0 = TextMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('text') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AudioMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('audio') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DocumentMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('document') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ImageMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('image') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = LocationMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('location') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = VideoMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('video') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = StickerMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('sticker') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ReactionMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('reaction') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = InteractiveMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('interactive') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = TemplateMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('template') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ContactsMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('contacts') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ identifier: 'Message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const MessageResponsePayloadSchema = Schema.Struct({
  contacts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        input: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['48XXXXXXXXX'] })),
        wa_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['48XXXXXXXXX '] })),
      }),
    ).annotate({ jsonSchemaExamples: [[{ input: '48XXXXXXXXX', wa_id: '48XXXXXXXXX ' }]] }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww'] }),
        ),
        message_status: Schema.optionalKey(MessageStatusSchema),
      }),
    ).annotate({
      jsonSchemaExamples: [
        [{ id: 'wamid.gBGGSFcCNEOPAgkO_KJ55r4w_ww', message_status: 'accepted' }],
      ],
    }),
  ),
  messaging_product: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
  ),
}).annotate({ identifier: 'MessageResponsePayload' })

export type MessageResponsePayload = Schema.Schema.Type<typeof MessageResponsePayloadSchema>

export const MarkMessageRequestPayloadSchema = Schema.Struct({
  message_id: Schema.String.annotate({ jsonSchemaExamples: ['wamid.234123'] }),
  messaging_product: Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
  status: Schema.String.annotate({ jsonSchemaExamples: ['read'] }),
}).annotate({ identifier: 'MarkMessageRequestPayload' })

export type MarkMessageRequestPayload = Schema.Schema.Type<typeof MarkMessageRequestPayloadSchema>

export const MarkMessageResponsePayloadSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
}).annotate({ identifier: 'MarkMessageResponsePayload' })

export type MarkMessageResponsePayload = Schema.Schema.Type<typeof MarkMessageResponsePayloadSchema>

export const QrCodeDetailsSchema = Schema.Struct({
  code: Schema.String.check(Schema.isPattern(/^[A-Z2-7]{14}$/)).annotate({
    description: 'Unique 14-character QR code identifier',
    jsonSchemaExamples: ['ANED2T5QRU7HG1'],
  }),
  prefilled_message: Schema.String.annotate({
    description: 'Pre-filled message text that appears in customer chat',
    jsonSchemaExamples: ["Hi! I'm interested in your products. Can you help me?"],
  }),
  deep_link_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'WhatsApp deep link URL for direct conversation initiation',
    jsonSchemaExamples: ['https://wa.me/message/ANED2T5QRU7HG1'],
  }),
  creation_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unix timestamp when QR code was created (first-party apps only)',
      jsonSchemaExamples: [1672531200],
    }),
  ),
  qr_image_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'QR code image download URL (when format specified in fields)',
      jsonSchemaExamples: [
        'https://scontent-iad3-1.xx.fbcdn.net/m1/v/t6/An-H7T8OyTqO07lcRGHlKteuPMKDnx07nua3dGb4i560bVxDscweOV4KoKD_4wCDFoHR_C5LyVjxQISKPxwora1bbFhUEo2nA19ZPLBUVoQSmV12l1x-nuu312jKty-5rmojmde_a0g?ccb=10-5&oh=00_AfASq_vjojFza_9A-HDeRgHM3wZ8yjNprpYBjNKOn8RkSg&oe=64550A9E&_nc_sid=f36290',
      ],
    }),
  ),
})
  .annotate({ description: 'Complete details of a message QR code' })
  .annotate({ identifier: 'QrCodeDetails' })

export type QrCodeDetails = Schema.Schema.Type<typeof QrCodeDetailsSchema>

export const QrCodeListSchema = Schema.Struct({
  data: Schema.Array(QrCodeDetailsSchema).annotate({ description: 'Array of QR code objects' }),
  paging: Schema.optionalKey(
    Schema.Struct({
      cursors: Schema.optionalKey(
        Schema.Struct({
          before: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor for accessing the previous page of results',
              jsonSchemaExamples: ['MTYwNDYxNzIwMA=='],
            }),
          ),
          after: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Cursor for accessing the next page of results',
              jsonSchemaExamples: ['MTYwNDYxNzIwMQ=='],
            }),
          ),
        }),
      ),
      previous: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'URL for the previous page of results',
          jsonSchemaExamples: [
            'https://graph.facebook.com/v23.0/1234567890123456/message_qrdls?before=MTYwNDYxNzIwMA==',
          ],
        }),
      ),
      next: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'URL for the next page of results',
          jsonSchemaExamples: [
            'https://graph.facebook.com/v23.0/1234567890123456/message_qrdls?after=MTYwNDYxNzIwMQ==',
          ],
        }),
      ),
    }).annotate({
      description:
        'Pagination information for navigating through large result sets.\nContains cursors for accessing previous and next pages of results.\n',
    }),
  ),
})
  .annotate({ description: 'List of message QR codes with pagination information' })
  .annotate({ identifier: 'QrCodeList' })

export type QrCodeList = Schema.Schema.Type<typeof QrCodeListSchema>

export const CreateQrCodeRequestSchema = Schema.Struct({
  prefilled_message: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 140, {
      expected: 'a string of at most 140 characters',
    }),
  ).annotate({
    description: 'Pre-filled message text (max 140 characters) that appears in customer chat',
    jsonSchemaExamples: ["Hi! I'm interested in your products. Can you help me?"],
  }),
  generate_qr_image: Schema.optionalKey(
    Schema.Literals(['PNG', 'SVG']).annotate({
      description: 'QR image format. When specified, response includes qr_image_url',
      jsonSchemaExamples: ['SVG'],
    }),
  ),
})
  .annotate({ description: 'Request payload for creating a new message QR code' })
  .annotate({ identifier: 'CreateQrCodeRequest' })

export type CreateQrCodeRequest = Schema.Schema.Type<typeof CreateQrCodeRequestSchema>

export const UpdateQrCodeRequestSchema = Schema.Struct({
  code: Schema.String.check(
    Schema.isPattern(/^[A-Z2-7]{14}$/),
    Schema.makeFilter((input) => [...input].length === 14, {
      expected: 'a string of 14 characters',
    }),
  ).annotate({
    description: '14-character QR code identifier to update',
    jsonSchemaExamples: ['ANED2T5QRU7HG1'],
  }),
  prefilled_message: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 140, {
      expected: 'a string of at most 140 characters',
    }),
  ).annotate({
    description: 'New pre-filled message text (max 140 characters)',
    jsonSchemaExamples: ["Hello! I'd like to know more about your latest offers."],
  }),
})
  .annotate({ description: 'Request payload for updating an existing message QR code' })
  .annotate({ identifier: 'UpdateQrCodeRequest' })

export type UpdateQrCodeRequest = Schema.Schema.Type<typeof UpdateQrCodeRequestSchema>

export const QrCodeResponseSchema = Schema.Struct({
  code: Schema.String.check(Schema.isPattern(/^[A-Z2-7]{14}$/)).annotate({
    description:
      'Unique 14-character identifier for the QR code. This code is used\nfor future updates or deletions.\n',
    jsonSchemaExamples: ['ANED2T5QRU7HG1'],
  }),
  prefilled_message: Schema.String.annotate({
    description:
      'The pre-filled message text associated with this QR code.\nThis text appears when customers use the QR code.\n',
    jsonSchemaExamples: ["Hi! I'm interested in your products. Can you help me?"],
  }),
  deep_link_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'WhatsApp deep link URL that can be used directly without QR code scanning.\nCustomers can click this link to start a conversation with the pre-filled message.\n',
    jsonSchemaExamples: ['https://wa.me/message/ANED2T5QRU7HG1'],
  }),
  qr_image_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'URL to download the QR code image. Only present if generate_qr_image\nparameter was specified in the request. Image format matches the requested format.\n',
      jsonSchemaExamples: [
        'https://scontent-iad3-2.xx.fbcdn.net/m1/v/t6/An-psFmLBls2NFXnhhkSVqwIHEqCTQoNKTLxxlOeci0Wbsukd2RLiwZalHrXwqT5RTFSzOhyw6OLvJJO0itaQtJI1BS2WkNcV67wR3GNx7ZX1tFSNCbpo1e6KPptKF1GbVGzmUfkgSPX?ccb=10-5&oh=00_AfAOAr6oRA2OKV_Ur3GUh4em57sACxUkfhXHsObiFrxOsA&oe=64DCCEF6&_nc_sid=5a413f',
      ],
    }),
  ),
})
  .annotate({ description: 'Response containing QR code details after creation or update' })
  .annotate({ identifier: 'QrCodeResponse' })

export type QrCodeResponse = Schema.Schema.Type<typeof QrCodeResponseSchema>

export const GraphAPIError2Schema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'Human-readable error message',
      jsonSchemaExamples: ['Invalid prefilled_message length. Maximum 140 characters allowed'],
    }),
    type: Schema.String.annotate({
      description: 'Error category type',
      jsonSchemaExamples: ['OAuthException'],
    }),
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Numeric error code',
      jsonSchemaExamples: [100],
    }),
    error_subcode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'More specific error subcode when available',
        jsonSchemaExamples: [33],
      }),
    ),
    fbtrace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier for debugging and support requests with Meta',
        jsonSchemaExamples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
      }),
    ),
    is_transient: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this error is temporary and the request should be retried',
        jsonSchemaExamples: [false],
      }),
    ),
    error_user_title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error title for display purposes',
        jsonSchemaExamples: ['Invalid Request'],
      }),
    ),
    error_user_msg: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error message for display purposes',
        jsonSchemaExamples: [
          'The message text you provided is too long. Please keep it under 140 characters.',
        ],
      }),
    ),
  }),
})
  .annotate({ description: 'Standard Graph API error response' })
  .annotate({ identifier: 'GraphAPIError_2' })

export type GraphAPIError2 = Schema.Schema.Type<typeof GraphAPIError2Schema>

export const QrCodeResponse1Schema = Schema.Struct({
  data: Schema.Array(QrCodeDetailsSchema)
    .check(Schema.isBetweenLength(1, 1))
    .annotate({
      description:
        'Array containing the single QR code object (maintains consistency with collection endpoint)',
    }),
})
  .annotate({
    description: 'Individual QR code response containing a single QR code in data array format',
  })
  .annotate({ identifier: 'QrCodeResponse_1' })

export type QrCodeResponse1 = Schema.Schema.Type<typeof QrCodeResponse1Schema>

export const DeleteQrCodeResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the QR code was successfully deleted',
    jsonSchemaExamples: [true],
  }),
})
  .annotate({ description: 'Response confirming successful QR code deletion' })
  .annotate({ identifier: 'DeleteQrCodeResponse' })

export type DeleteQrCodeResponse = Schema.Schema.Type<typeof DeleteQrCodeResponseSchema>

export const GraphAPIError3Schema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'Human-readable error message',
      jsonSchemaExamples: ['QR code not found'],
    }),
    type: Schema.String.annotate({
      description: 'Error category type',
      jsonSchemaExamples: ['OAuthException'],
    }),
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Numeric error code',
      jsonSchemaExamples: [100],
    }),
    error_subcode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'More specific error subcode when available',
        jsonSchemaExamples: [33],
      }),
    ),
    fbtrace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier for debugging and support requests with Meta',
        jsonSchemaExamples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
      }),
    ),
    is_transient: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this error is temporary and the request should be retried',
        jsonSchemaExamples: [false],
      }),
    ),
    error_user_title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error title for display purposes',
        jsonSchemaExamples: ['QR Code Not Found'],
      }),
    ),
    error_user_msg: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error message for display purposes',
        jsonSchemaExamples: [
          "The QR code you're trying to access doesn't exist or has been deleted",
        ],
      }),
    ),
  }),
})
  .annotate({ description: 'Standard Graph API error response' })
  .annotate({ identifier: 'GraphAPIError_3' })

export type GraphAPIError3 = Schema.Schema.Type<typeof GraphAPIError3Schema>

export const EncryptedMessageRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    messaging_product: Schema.Literal('whatsapp').annotate({
      description: 'Messaging service used for the request. Use whatsapp.',
      jsonSchemaExamples: ['whatsapp'],
    }),
    encrypted_contents: Schema.String.annotate({
      description:
        'JWE payload with encrypted messages structure. This should be a valid JWE token containing the encrypted message payload.',
      jsonSchemaExamples: ['eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ...'],
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['messaging_product', 'encrypted_contents'].includes(key)),
    ),
  )
  .annotate({ identifier: 'EncryptedMessageRequest' })

export type EncryptedMessageRequest = Schema.Schema.Type<typeof EncryptedMessageRequestSchema>

export const EncryptedMessageResponseSchema = Schema.Struct({
  encrypted_contents: Schema.String.annotate({
    description:
      'JWE payload with encrypted messages response structure. Contains the encrypted response from the WhatsApp Business API.',
    jsonSchemaExamples: ['eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ...'],
  }),
}).annotate({ identifier: 'EncryptedMessageResponse' })

export type EncryptedMessageResponse = Schema.Schema.Type<typeof EncryptedMessageResponseSchema>

export const ErrorResponse2Schema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.Struct({
      message: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Error message describing what went wrong',
          jsonSchemaExamples: ['Invalid JWE token format'],
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Error type',
          jsonSchemaExamples: ['OAuthException'],
        }),
      ),
      code: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Error code',
          jsonSchemaExamples: [400],
        }),
      ),
      error_subcode: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Error subcode for more specific error identification',
          jsonSchemaExamples: [1234567],
        }),
      ),
    }),
  ),
}).annotate({ identifier: 'ErrorResponse_2' })

export type ErrorResponse2 = Schema.Schema.Type<typeof ErrorResponse2Schema>

export const WhatsAppBusinessAppealStatusSchema = Schema.Literals([
  'PENDING',
  'APPROVED',
  'REJECTED',
  'UNDER_REVIEW',
  'EXPIRED',
  'CANCELLED',
])
  .annotate({
    description: 'Official Business Account appeal and verification status',
    jsonSchemaExamples: ['PENDING'],
  })
  .annotate({ identifier: 'WhatsAppBusinessAppealStatus' })

export type WhatsAppBusinessAppealStatus = Schema.Schema.Type<
  typeof WhatsAppBusinessAppealStatusSchema
>

export const OfficialBusinessAccountStatusSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the WhatsApp Business Account phone number',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  oba_status: WhatsAppBusinessAppealStatusSchema,
  status_message: Schema.String.annotate({
    description: 'Human-readable message describing the current Official Business Account status',
    jsonSchemaExamples: ['Your Official Business Account application is under review'],
  }),
})
  .annotate({
    description:
      'Official Business Account status information for a WhatsApp Business Account phone number',
  })
  .annotate({ identifier: 'OfficialBusinessAccountStatus' })

export type OfficialBusinessAccountStatus = Schema.Schema.Type<
  typeof OfficialBusinessAccountStatusSchema
>

export const OfficialBusinessAccountUpdateRequestSchema = Schema.Struct({
  business_website_url: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
  ).annotate({
    description: 'Official business website URL',
    jsonSchemaExamples: ['https://www.meta.com'],
  }),
  primary_country_of_operation: Schema.String.annotate({
    description: 'Primary country where the business operates',
    jsonSchemaExamples: ['US'],
  }),
  primary_language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Primary language used by the business',
      jsonSchemaExamples: ['en_US'],
    }),
  ),
  parent_business_or_brand: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Parent business or brand name',
      jsonSchemaExamples: ['Acme Corporation Ltd'],
    }),
  ),
  supporting_links: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))))
      .check(Schema.isMinLength(5), Schema.isMaxLength(10))
      .annotate({
        description:
          'Supporting links that demonstrate business notability (minimum 5, maximum 10)',
        jsonSchemaExamples: [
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
  additional_supporting_information: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ).annotate({
      description: 'Additional information to support the Official Business Account application',
      jsonSchemaExamples: ['Leading provider of innovative business solutions'],
    }),
  ),
})
  .annotate({ description: 'Request payload for updating Official Business Account status' })
  .annotate({ identifier: 'OfficialBusinessAccountUpdateRequest' })

export type OfficialBusinessAccountUpdateRequest = Schema.Schema.Type<
  typeof OfficialBusinessAccountUpdateRequestSchema
>

export const OfficialBusinessAccountUpdateResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates if the operation was successful',
    jsonSchemaExamples: [true],
  }),
  message: Schema.String.annotate({
    description: 'Human-readable message describing the result of the operation',
    jsonSchemaExamples: ['Official Business Account application submitted successfully'],
  }),
  updated_status: Schema.optionalKey(OfficialBusinessAccountStatusSchema),
  tracking_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for tracking the application/update request',
      jsonSchemaExamples: ['oba_req_1234567890abcdef'],
    }),
  ),
})
  .annotate({ description: 'Response for Official Business Account status update operation' })
  .annotate({ identifier: 'OfficialBusinessAccountUpdateResponse' })

export type OfficialBusinessAccountUpdateResponse = Schema.Schema.Type<
  typeof OfficialBusinessAccountUpdateResponseSchema
>

export const PhoneNumberInfoSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID associated with the phone number',
      jsonSchemaExamples: ['1906385232743451'],
    }),
  ),
  display_phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The string representation of the phone number',
      jsonSchemaExamples: ['+1 631-555-5555'],
    }),
  ),
  verified_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The verified name associated with the phone number',
      jsonSchemaExamples: ["Jasper's Market"],
    }),
  ),
  quality_rating: Schema.optionalKey(
    Schema.Literals(['GREEN', 'YELLOW', 'RED', 'NA']).annotate({
      description:
        'The quality rating of the phone number based on how messages have been received by recipients in recent days.\n- GREEN: High Quality\n- YELLOW: Medium Quality\n- RED: Low Quality\n- NA: Quality has not been determined\n',
      jsonSchemaExamples: ['GREEN'],
    }),
  ),
  code_verification_status: Schema.optionalKey(
    Schema.Literals(['VERIFIED', 'UNVERIFIED']).annotate({
      description:
        'The two-step verification status for the phone number indicating whether the number has completed two-step verification.\n- VERIFIED: Phone number has completed two-step verification\n- UNVERIFIED: Two-step verification is pending or incomplete\n',
      jsonSchemaExamples: ['VERIFIED'],
    }),
  ),
  name_status: Schema.optionalKey(
    Schema.Literals([
      'APPROVED',
      'AVAILABLE_WITHOUT_REVIEW',
      'DECLINED',
      'EXPIRED',
      'PENDING_REVIEW',
      'NONE',
    ]).annotate({
      description:
        'The status of a display name associated with a specific phone number.\n- APPROVED: The display name has been approved and is ready to use.\n- AVAILABLE_WITHOUT_REVIEW: The display name is ready to use without review.\n- DECLINED: The display name has not been approved.\n- EXPIRED: The display name approval has expired.\n- PENDING_REVIEW: The display name is under review.\n- NONE: No display name verification request exists.\n',
      jsonSchemaExamples: ['AVAILABLE_WITHOUT_REVIEW'],
    }),
  ),
})
  .annotate({ description: 'Phone number information and status' })
  .annotate({ identifier: 'PhoneNumberInfo' })

export type PhoneNumberInfo = Schema.Schema.Type<typeof PhoneNumberInfoSchema>

export const MessageRequestSchema = Schema.Struct({
  messaging_product: Schema.Literal('whatsapp').annotate({
    description: 'Messaging service used for the request',
    jsonSchemaExamples: ['whatsapp'],
  }),
  recipient_type: Schema.Literals(['individual', 'group'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('individual')))
    .annotate({ description: 'Type of recipient', jsonSchemaExamples: ['individual'] }),
  to: Schema.String.annotate({
    description: "Recipient's phone number (with country code) or group ID",
    jsonSchemaExamples: ['+1234567890'],
  }),
  type: Schema.Literals([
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
  ]).annotate({ description: 'Type of message being sent', jsonSchemaExamples: ['text'] }),
  text: Schema.optionalKey(TextMessageSchema),
  context: Schema.optionalKey(MessageContextSchema),
})
  .annotate({ description: 'Request to send a message via WhatsApp Business API' })
  .annotate({ identifier: 'MessageRequest' })

export type MessageRequest = Schema.Schema.Type<typeof MessageRequestSchema>

export const TextMessage1Schema = Schema.Struct({
  body: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 4096, {
      expected: 'a string of at most 4096 characters',
    }),
  ).annotate({
    description: 'Text content of the message',
    jsonSchemaExamples: ['Hello, this is a test message!'],
  }),
  preview_url: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether to show URL preview',
    jsonSchemaExamples: [false],
  }),
}).annotate({ identifier: 'TextMessage_1' })

export type TextMessage1 = Schema.Schema.Type<typeof TextMessage1Schema>

export const MessageContext1Schema = Schema.Struct({
  message_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of message being replied to',
      jsonSchemaExamples: ['wamid.HBgLMTY3NzE4NDM4NjAVAgARGBI5QTRCMEM4RjA2NzY4RTlBNAA='],
    }),
  ),
}).annotate({ identifier: 'MessageContext_1' })

export type MessageContext1 = Schema.Schema.Type<typeof MessageContext1Schema>

export const CallingSettingsSchema = Schema.Struct({
  status: Schema.Literals(['enabled', 'disabled']).annotate({
    description: 'Enable or disable calling feature',
    jsonSchemaExamples: ['enabled'],
  }),
  call_icon_visibility: Schema.optionalKey(
    Schema.Literals(['visible', 'hidden']).annotate({
      description: 'Control visibility of the call icon',
      jsonSchemaExamples: ['visible'],
    }),
  ),
}).annotate({ identifier: 'CallingSettings' })

export type CallingSettings = Schema.Schema.Type<typeof CallingSettingsSchema>

export const SettingsRequestSchema = Schema.Struct({
  calling: Schema.optionalKey(CallingSettingsSchema),
})
  .annotate({ description: 'Request to update phone number settings' })
  .annotate({ identifier: 'SettingsRequest' })

export type SettingsRequest = Schema.Schema.Type<typeof SettingsRequestSchema>

export const RegisterRequestSchema = Schema.Struct({
  messaging_product: Schema.Literal('whatsapp').annotate({
    description: 'Messaging service used for the request',
    jsonSchemaExamples: ['whatsapp'],
  }),
  pin: Schema.String.check(Schema.isPattern(/^[0-9]{6}$/)).annotate({
    description: '6-digit PIN for two-step verification',
    jsonSchemaExamples: ['123456'],
  }),
}).annotate({ identifier: 'RegisterRequest' })

export type RegisterRequest = Schema.Schema.Type<typeof RegisterRequestSchema>

export const VerifyCodeRequestSchema = Schema.Struct({
  code: Schema.String.check(Schema.isPattern(/^[0-9]{6}$/)).annotate({
    description: '6-digit verification code received via SMS or voice',
    jsonSchemaExamples: ['123456'],
  }),
}).annotate({ identifier: 'VerifyCodeRequest' })

export type VerifyCodeRequest = Schema.Schema.Type<typeof VerifyCodeRequestSchema>

export const TwoStepVerificationRequestSchema = Schema.Struct({
  pin: Schema.String.check(Schema.isPattern(/^[0-9]{6}$/)).annotate({
    description: '6-digit PIN for two-step verification',
    jsonSchemaExamples: ['123456'],
  }),
}).annotate({ identifier: 'TwoStepVerificationRequest' })

export type TwoStepVerificationRequest = Schema.Schema.Type<typeof TwoStepVerificationRequestSchema>

export const WhatsAppBusinessAccountToNumberStatusSchema = Schema.Literals([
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
  .annotate({
    description: 'Connection status between WhatsApp Business Account and phone number',
    jsonSchemaExamples: ['CONNECTED'],
  })
  .annotate({ identifier: 'WhatsAppBusinessAccountToNumberStatus' })

export type WhatsAppBusinessAccountToNumberStatus = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountToNumberStatusSchema
>

export const WhatsAppBusinessApiDataSchema = Schema.Struct({
  pin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Two-step verification PIN (can be empty string)',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  show_security_notifications: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to show security notifications',
      jsonSchemaExamples: [true],
    }),
  ),
  notify_user_change_number: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to notify users when changing number',
      jsonSchemaExamples: [false],
    }),
  ),
})
  .annotate({ description: 'WhatsApp Business API configuration data' })
  .annotate({ identifier: 'WhatsAppBusinessApiData' })

export type WhatsAppBusinessApiData = Schema.Schema.Type<typeof WhatsAppBusinessApiDataSchema>

export const WAAPIBusinessGlobalSearchStateStatusSchema = Schema.Literals(['VISIBLE', 'HIDDEN'])
  .annotate({
    description: 'Search visibility status for the WhatsApp Business Account',
    jsonSchemaExamples: ['VISIBLE'],
  })
  .annotate({ identifier: 'WAAPIBusinessGlobalSearchStateStatus' })

export type WAAPIBusinessGlobalSearchStateStatus = Schema.Schema.Type<
  typeof WAAPIBusinessGlobalSearchStateStatusSchema
>

export const WebhookConfigurationSchema = Schema.Struct({
  override_callback_uri: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
  ).annotate({
    description: 'Override callback URI for webhook notifications (can be empty string)',
    jsonSchemaExamples: ['https://your-domain.com/webhook/override'],
  }),
  verify_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Token used to verify webhook requests',
      jsonSchemaExamples: ['YOUR_VERIFY_TOKEN'],
    }),
  ),
})
  .annotate({ description: 'Webhook configuration settings' })
  .annotate({ identifier: 'WebhookConfiguration' })

export type WebhookConfiguration = Schema.Schema.Type<typeof WebhookConfigurationSchema>

export const PhoneNumberStatusUpdateRequestSchema = Schema.Struct({
  connection_status: Schema.optionalKey(WhatsAppBusinessAccountToNumberStatusSchema),
  webhook_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Webhook URL for receiving message notifications',
      jsonSchemaExamples: ['https://your-domain.com/webhook'],
    }),
  ),
  whatsapp_business_api_data: Schema.optionalKey(WhatsAppBusinessApiDataSchema),
  pin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Two-step verification PIN (can be empty string)',
      jsonSchemaExamples: ['123456'],
    }),
  ),
  search_visibility: Schema.optionalKey(WAAPIBusinessGlobalSearchStateStatusSchema),
  webhook_configuration: Schema.optionalKey(WebhookConfigurationSchema),
  new_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 75, {
        expected: 'a string of at most 75 characters',
      }),
    ).annotate({
      description: 'New display name for name verification request',
      jsonSchemaExamples: ['My Business Name'],
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Username for the WhatsApp Business Account',
      jsonSchemaExamples: ['mybusiness'],
    }),
  ),
})
  .annotate({ description: 'Request to update phone number status and configuration' })
  .annotate({ identifier: 'PhoneNumberStatusUpdateRequest' })

export type PhoneNumberStatusUpdateRequest = Schema.Schema.Type<
  typeof PhoneNumberStatusUpdateRequestSchema
>

export const ContactResponseSchema = Schema.Struct({
  input: Schema.String.annotate({
    description: 'Input phone number',
    jsonSchemaExamples: ['+1234567890'],
  }),
  wa_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'WhatsApp ID', jsonSchemaExamples: ['1234567890'] }),
  ),
}).annotate({ identifier: 'ContactResponse' })

export type ContactResponse = Schema.Schema.Type<typeof ContactResponseSchema>

export const MessageResponseItemSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Message ID',
    jsonSchemaExamples: ['wamid.HBgLMTY3NzE4NDM4NjAVAgARGBI5QTRCMEM4RjA2NzY4RTlBNAA='],
  }),
}).annotate({ identifier: 'MessageResponseItem' })

export type MessageResponseItem = Schema.Schema.Type<typeof MessageResponseItemSchema>

export const MessageResponseSchema = Schema.Struct({
  messaging_product: Schema.Literal('whatsapp').annotate({
    description: 'Messaging service',
    jsonSchemaExamples: ['whatsapp'],
  }),
  contacts: Schema.Array(ContactResponseSchema).annotate({ description: 'Contact information' }),
  messages: Schema.Array(MessageResponseItemSchema).annotate({
    description: 'Message information',
  }),
})
  .annotate({ description: 'Response from sending a message' })
  .annotate({ identifier: 'MessageResponse' })

export type MessageResponse = Schema.Schema.Type<typeof MessageResponseSchema>

export const SuccessResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Operation success status',
    jsonSchemaExamples: [true],
  }),
})
  .annotate({ description: 'Generic success response' })
  .annotate({ identifier: 'SuccessResponse' })

export type SuccessResponse = Schema.Schema.Type<typeof SuccessResponseSchema>

export const GraphAPIError4Schema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'Human-readable error message',
      jsonSchemaExamples: ['Invalid parameter'],
    }),
    type: Schema.String.annotate({
      description: 'Error category type',
      jsonSchemaExamples: ['OAuthException'],
    }),
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Numeric error code',
      jsonSchemaExamples: [100],
    }),
    error_subcode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'More specific error subcode when available',
        jsonSchemaExamples: [33],
      }),
    ),
    fbtrace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier for debugging and support requests with Meta',
        jsonSchemaExamples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
      }),
    ),
    is_transient: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this error is temporary and the request should be retried',
        jsonSchemaExamples: [false],
      }),
    ),
  }),
})
  .annotate({ description: 'Standard Graph API error response' })
  .annotate({ identifier: 'GraphAPIError_4' })

export type GraphAPIError4 = Schema.Schema.Type<typeof GraphAPIError4Schema>

export const DeregisterResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the deregistration was successful',
    jsonSchemaExamples: [true],
  }),
})
  .annotate({ description: 'Response indicating successful phone number deregistration' })
  .annotate({ identifier: 'DeregisterResponse' })

export type DeregisterResponse = Schema.Schema.Type<typeof DeregisterResponseSchema>

export const GraphAPIError5Schema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'Human-readable error message',
      jsonSchemaExamples: ['Phone number is not currently linked in Facebook Hosted System'],
    }),
    type: Schema.String.annotate({
      description: 'Error category type',
      jsonSchemaExamples: ['OAuthException'],
    }),
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Numeric error code',
      jsonSchemaExamples: [100],
    }),
    error_subcode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'More specific error subcode when available',
        jsonSchemaExamples: [33],
      }),
    ),
    fbtrace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier for debugging and support requests with Meta',
        jsonSchemaExamples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
      }),
    ),
    is_transient: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this error is temporary and the request should be retried',
        jsonSchemaExamples: [false],
      }),
    ),
    error_user_title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error title for display purposes',
        jsonSchemaExamples: ['Invalid Request'],
      }),
    ),
    error_user_msg: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error message for display purposes',
        jsonSchemaExamples: ['The phone number cannot be deregistered at this time'],
      }),
    ),
  }),
})
  .annotate({ description: 'Standard Graph API error response' })
  .annotate({ identifier: 'GraphAPIError_5' })

export type GraphAPIError5 = Schema.Schema.Type<typeof GraphAPIError5Schema>

export const WhatsAppMessageDeliveryStatusSchema = Schema.Literals([
  'SENT',
  'DELIVERED',
  'READ',
  'FAILED',
  'DELETED',
])
  .annotate({ description: 'Message delivery status', jsonSchemaExamples: ['DELIVERED'] })
  .annotate({ identifier: 'WhatsAppMessageDeliveryStatus' })

export type WhatsAppMessageDeliveryStatus = Schema.Schema.Type<
  typeof WhatsAppMessageDeliveryStatusSchema
>

export const WebhookUpdateStateSchema = Schema.Literals([
  'PENDING',
  'DELIVERED',
  'FAILED',
  'RETRYING',
])
  .annotate({ description: 'State of webhook update delivery', jsonSchemaExamples: ['DELIVERED'] })
  .annotate({ identifier: 'WebhookUpdateState' })

export type WebhookUpdateState = Schema.Schema.Type<typeof WebhookUpdateStateSchema>

export const MessageDeliveryStatusEventSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the delivery status event',
    jsonSchemaExamples: ['2345678901234567'],
  }),
  delivery_status: WhatsAppMessageDeliveryStatusSchema,
  webhook_update_state: Schema.optionalKey(WebhookUpdateStateSchema),
  timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Unix timestamp when the delivery status event occurred',
      jsonSchemaExamples: [1640995200],
    }),
  application: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Application ID that processed the event',
          jsonSchemaExamples: ['9876543210987654'],
        }),
      ),
    }).annotate({ description: 'Application information for the event' }),
  ),
  webhook_uri: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Webhook URI where the event was delivered',
      jsonSchemaExamples: ['https://example.com/webhook'],
    }),
  ),
  error_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error description if the delivery failed',
      jsonSchemaExamples: ['Webhook endpoint returned HTTP 500'],
    }),
  ),
})
  .annotate({ description: 'Message delivery status event occurrence' })
  .annotate({ identifier: 'MessageDeliveryStatusEvent' })

export type MessageDeliveryStatusEvent = Schema.Schema.Type<typeof MessageDeliveryStatusEventSchema>

export const PaginationInfoSchema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor for the previous page of results',
          jsonSchemaExamples: ['MAZDZD'],
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor for the next page of results',
          jsonSchemaExamples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
        }),
      ),
    }).annotate({ description: 'Pagination cursors for navigation' }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL for the previous page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890123456/message_history?before=MAZDZD',
      ],
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL for the next page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890123456/message_history?after=MTAxNTExOTQ1MjAwNzI5NDE=',
      ],
    }),
  ),
})
  .annotate({ description: 'Pagination information for navigating through results' })
  .annotate({ identifier: 'PaginationInfo' })

export type PaginationInfo = Schema.Schema.Type<typeof PaginationInfoSchema>

export const WhatsAppMessageHistorySchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the message history entry',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  message_id: Schema.String.annotate({
    description: 'WhatsApp message ID (WAMID) for the message',
    jsonSchemaExamples: ['wamid.HBgLMTY0NzM3Nzc3NzUVAgARGBI5QTNEQTA2RjdGMEY4RTRGAA=='],
  }),
  events: Schema.optionalKey(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Array(MessageDeliveryStatusEventSchema).annotate({
          description: 'Array of delivery status events',
        }),
      ),
      paging: Schema.optionalKey(PaginationInfoSchema),
    }).annotate({ description: 'Message delivery status events and occurrences' }),
  ),
})
  .annotate({ description: 'WhatsApp message history entry with delivery status information' })
  .annotate({ identifier: 'WhatsAppMessageHistory' })

export type WhatsAppMessageHistory = Schema.Schema.Type<typeof WhatsAppMessageHistorySchema>

export const MessageHistoryResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(WhatsAppMessageHistorySchema).annotate({
      description: 'Array of message history entries',
    }),
  ),
  paging: Schema.optionalKey(PaginationInfoSchema),
})
  .annotate({ description: 'Paginated response containing message history entries' })
  .annotate({ identifier: 'MessageHistoryResponse' })

export type MessageHistoryResponse = Schema.Schema.Type<typeof MessageHistoryResponseSchema>

export const WhatsAppBusinessAccountBackupSchema = Schema.Struct({
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Backup password for account migration',
      jsonSchemaExamples: ['YOUR_BACKUP_PASSWORD'],
    }),
  ),
  data: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Encrypted backup data for account migration',
      jsonSchemaExamples: ['YOUR_BACKUP_DATA'],
    }),
  ),
})
  .annotate({ description: 'Backup data for migrating existing WhatsApp Business accounts' })
  .annotate({ identifier: 'WhatsAppBusinessAccountBackup' })

export type WhatsAppBusinessAccountBackup = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountBackupSchema
>

export const WhatsAppDataLocalizationRegionSchema = Schema.Literals([
  'AE',
  'AU',
  'BH',
  'BR',
  'CA',
  'CH',
  'DE',
  'GB',
  'ID',
  'IN',
  'JP',
  'KR',
  'SG',
  'ZA',
])
  .annotate({
    description: 'Data localization region for message storage (deprecated in v21+)',
    jsonSchemaExamples: ['AE'],
  })
  .annotate({ identifier: 'WhatsAppDataLocalizationRegion' })

export type WhatsAppDataLocalizationRegion = Schema.Schema.Type<
  typeof WhatsAppDataLocalizationRegionSchema
>

export const WhatsAppBusinessPhoneNumberRegistrationRequestSchema = Schema.Struct({
  messaging_product: Schema.Literal('whatsapp').annotate({
    description: "Must be 'whatsapp' to indicate WhatsApp Business messaging product",
    jsonSchemaExamples: ['whatsapp'],
  }),
  pin: Schema.String.check(
    Schema.isPattern(/^[0-9]{6}$/),
    Schema.makeFilter((input) => [...input].length === 6, { expected: 'a string of 6 characters' }),
  ).annotate({
    description: '6-digit PIN for two-step verification setup',
    jsonSchemaExamples: ['123456'],
  }),
  backup: Schema.optionalKey(WhatsAppBusinessAccountBackupSchema),
  data_localization_region: Schema.optionalKey(WhatsAppDataLocalizationRegionSchema),
  meta_store_retention_minutes: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(60),
    ).annotate({
      description: 'Message retention period in minutes (deprecated in v21+)',
      jsonSchemaExamples: [60],
    }),
  ),
})
  .annotate({ description: 'Request payload for registering a WhatsApp Business phone number' })
  .annotate({ identifier: 'WhatsAppBusinessPhoneNumberRegistrationRequest' })

export type WhatsAppBusinessPhoneNumberRegistrationRequest = Schema.Schema.Type<
  typeof WhatsAppBusinessPhoneNumberRegistrationRequestSchema
>

export const WhatsAppBusinessPhoneNumberRegistrationResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the registration was successful',
    jsonSchemaExamples: [true],
  }),
})
  .annotate({ description: 'Response from phone number registration request' })
  .annotate({ identifier: 'WhatsAppBusinessPhoneNumberRegistrationResponse' })

export type WhatsAppBusinessPhoneNumberRegistrationResponse = Schema.Schema.Type<
  typeof WhatsAppBusinessPhoneNumberRegistrationResponseSchema
>

export const GraphAPIError6Schema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'Human-readable error message',
      jsonSchemaExamples: ['Invalid parameter'],
    }),
    type: Schema.String.annotate({
      description: 'Error category type',
      jsonSchemaExamples: ['OAuthException'],
    }),
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Numeric error code',
      jsonSchemaExamples: [100],
    }),
    error_subcode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'More specific error subcode when available',
        jsonSchemaExamples: [33],
      }),
    ),
    fbtrace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier for debugging and support requests with Meta',
        jsonSchemaExamples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
      }),
    ),
    is_transient: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this error is temporary and the request should be retried',
        jsonSchemaExamples: [false],
      }),
    ),
    error_user_title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error title for display purposes',
        jsonSchemaExamples: ['Registration Failed'],
      }),
    ),
    error_user_msg: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error message for display purposes',
        jsonSchemaExamples: ['Phone number registration could not be completed'],
      }),
    ),
  }),
})
  .annotate({ description: 'Standard Graph API error response' })
  .annotate({ identifier: 'GraphAPIError_6' })

export type GraphAPIError6 = Schema.Schema.Type<typeof GraphAPIError6Schema>

export const RequestCodeRequestSchema = Schema.Struct({
  code_method: Schema.Literals(['SMS', 'VOICE']).annotate({
    description: 'Method for receiving the verification code',
    jsonSchemaExamples: ['SMS'],
  }),
  language: Schema.String.check(
    Schema.isPattern(/^[a-z]{2}_[A-Z]{2}$/),
    Schema.makeFilter((input) => [...input].length === 5, { expected: 'a string of 5 characters' }),
  ).annotate({
    description: 'Language locale for the verification message',
    jsonSchemaExamples: ['en_US'],
  }),
})
  .annotate({ description: 'Request body for requesting a verification code' })
  .annotate({ identifier: 'RequestCodeRequest' })

export type RequestCodeRequest = Schema.Schema.Type<typeof RequestCodeRequestSchema>

export const RequestCodeResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the verification code request was successful',
    jsonSchemaExamples: [true],
  }),
})
  .annotate({ description: 'Response after successfully requesting a verification code' })
  .annotate({ identifier: 'RequestCodeResponse' })

export type RequestCodeResponse = Schema.Schema.Type<typeof RequestCodeResponseSchema>

export const CallingSettingsRequestSchema = Schema.Struct({
  calling: CallingSettingsSchema,
}).annotate({ identifier: 'CallingSettingsRequest' })

export type CallingSettingsRequest = Schema.Schema.Type<typeof CallingSettingsRequestSchema>

export const VideoSettingsSchema = Schema.Struct({
  status: Schema.Literals(['enabled', 'disabled']).annotate({
    description: 'Enable or disable video calling',
  }),
}).annotate({ identifier: 'VideoSettings' })

export type VideoSettings = Schema.Schema.Type<typeof VideoSettingsSchema>

export const SipSettingsSchema = Schema.Struct({
  status: Schema.Literals(['enabled', 'disabled']).annotate({
    description: 'Enable or disable SIP calling',
  }),
}).annotate({ identifier: 'SipSettings' })

export type SipSettings = Schema.Schema.Type<typeof SipSettingsSchema>

export const CallingSettings1Schema = Schema.Struct({
  status: Schema.Literals(['enabled', 'disabled']).annotate({
    description: 'Enable or disable calling feature',
  }),
  call_icon_visibility: Schema.optionalKey(
    Schema.Literals(['visible', 'hidden']).annotate({
      description: 'Control visibility of the call icon',
    }),
  ),
  video: Schema.optionalKey(VideoSettingsSchema),
  sip: Schema.optionalKey(SipSettingsSchema),
  srtp_key_exchange_protocol: Schema.optionalKey(
    Schema.Literals(['DTLS-SRTP', 'SDES-SRTP']).annotate({
      description: 'SRTP key exchange protocol',
    }),
  ),
}).annotate({ identifier: 'CallingSettings_1' })

export type CallingSettings1 = Schema.Schema.Type<typeof CallingSettings1Schema>

export const UserIdentityChangeSettingsSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description: 'Enable or disable user identity change notifications',
  }),
}).annotate({ identifier: 'UserIdentityChangeSettings' })

export type UserIdentityChangeSettings = Schema.Schema.Type<typeof UserIdentityChangeSettingsSchema>

export const UserIdentityChangeSettingsRequestSchema = Schema.Struct({
  user_identity_change: UserIdentityChangeSettingsSchema,
}).annotate({ identifier: 'UserIdentityChangeSettingsRequest' })

export type UserIdentityChangeSettingsRequest = Schema.Schema.Type<
  typeof UserIdentityChangeSettingsRequestSchema
>

export const PayloadEncryptionSettingsSchema = Schema.Struct({
  status: Schema.Literals(['enabled', 'disabled']).annotate({
    description: 'Enable or disable payload encryption',
  }),
  client_encryption_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base64-encoded public key for payload encryption\n(required when enabling encryption)\n',
    }),
  ),
}).annotate({ identifier: 'PayloadEncryptionSettings' })

export type PayloadEncryptionSettings = Schema.Schema.Type<typeof PayloadEncryptionSettingsSchema>

export const PayloadEncryptionSettingsRequestSchema = Schema.Struct({
  payload_encryption: PayloadEncryptionSettingsSchema,
}).annotate({ identifier: 'PayloadEncryptionSettingsRequest' })

export type PayloadEncryptionSettingsRequest = Schema.Schema.Type<
  typeof PayloadEncryptionSettingsRequestSchema
>

export const StorageConfigurationSettingsSchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description: 'Enable or disable custom storage configuration',
  }),
  region: Schema.optionalKey(Schema.String.annotate({ description: 'Data storage region' })),
}).annotate({ identifier: 'StorageConfigurationSettings' })

export type StorageConfigurationSettings = Schema.Schema.Type<
  typeof StorageConfigurationSettingsSchema
>

export const StorageConfigurationSettingsRequestSchema = Schema.Struct({
  storage_configuration: StorageConfigurationSettingsSchema,
}).annotate({ identifier: 'StorageConfigurationSettingsRequest' })

export type StorageConfigurationSettingsRequest = Schema.Schema.Type<
  typeof StorageConfigurationSettingsRequestSchema
>

export const CallHoursSettingsSchema = Schema.Struct({
  status: Schema.Literals(['enabled', 'disabled']).annotate({
    description: 'Call hours feature status',
  }),
  timezone: Schema.optionalKey(Schema.String.annotate({ description: 'Timezone for call hours' })),
  day_of_week_start: Schema.optionalKey(
    Schema.String.annotate({ description: 'Start day of the week' }),
  ),
}).annotate({ identifier: 'CallHoursSettings' })

export type CallHoursSettings = Schema.Schema.Type<typeof CallHoursSettingsSchema>

export const CallIconsSettingsSchema = Schema.Struct({
  restrict_to_user_countries: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of countries where call icons are restricted',
    }),
  ),
}).annotate({ identifier: 'CallIconsSettings' })

export type CallIconsSettings = Schema.Schema.Type<typeof CallIconsSettingsSchema>

export const SipServerInfoSchema = Schema.Struct({
  app_id: Schema.String.annotate({ description: 'Application ID for SIP server' }),
  hostname: Schema.String.annotate({ description: 'SIP server hostname' }),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'SIP server port (optional)' }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SIP password (only included when include_sip_credentials=true)',
    }),
  ),
}).annotate({ identifier: 'SipServerInfo' })

export type SipServerInfo = Schema.Schema.Type<typeof SipServerInfoSchema>

export const SipSettingsResponseSchema = Schema.Struct({
  status: Schema.Literals(['enabled', 'disabled']).annotate({ description: 'SIP calling status' }),
  servers: Schema.optionalKey(
    Schema.Array(SipServerInfoSchema).annotate({ description: 'SIP server configuration' }),
  ),
}).annotate({ identifier: 'SipSettingsResponse' })

export type SipSettingsResponse = Schema.Schema.Type<typeof SipSettingsResponseSchema>

export const VideoSettingsResponseSchema = Schema.Struct({
  status: Schema.Literals(['enabled', 'disabled']).annotate({
    description: 'Video calling status',
  }),
}).annotate({ identifier: 'VideoSettingsResponse' })

export type VideoSettingsResponse = Schema.Schema.Type<typeof VideoSettingsResponseSchema>

export const AudioSettingsResponseSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({ description: 'Audio calling status' }),
  ),
}).annotate({ identifier: 'AudioSettingsResponse' })

export type AudioSettingsResponse = Schema.Schema.Type<typeof AudioSettingsResponseSchema>

export const CallingRestrictionsResponseSchema = Schema.Struct({
  restrictions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of restriction' })),
        expiration: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Expiration timestamp for the restriction' }),
        ),
      }),
    ),
  ),
}).annotate({ identifier: 'CallingRestrictionsResponse' })

export type CallingRestrictionsResponse = Schema.Schema.Type<
  typeof CallingRestrictionsResponseSchema
>

export const CallingSettingsResponseSchema = Schema.Struct({
  status: Schema.Literals(['enabled', 'disabled']).annotate({
    description: 'Current calling feature status',
  }),
  call_icon_visibility: Schema.Literals(['visible', 'hidden']).annotate({
    description: 'Current call icon visibility setting',
  }),
  ip_addresses: Schema.Struct({
    default: Schema.Array(Schema.String).annotate({
      description: 'Default IP addresses for calling',
    }),
  }),
  callback_permission_status: Schema.Literals(['enabled', 'disabled']).annotate({
    description: 'Callback permission status',
  }),
  srtp_key_exchange_protocol: Schema.optionalKey(
    Schema.Literals(['DTLS-SRTP', 'SDES-SRTP']).annotate({
      description: 'SRTP key exchange protocol (optional)',
    }),
  ),
  call_hours: Schema.optionalKey(CallHoursSettingsSchema),
  call_icons: Schema.optionalKey(CallIconsSettingsSchema),
  sip: Schema.optionalKey(SipSettingsResponseSchema),
  video: Schema.optionalKey(VideoSettingsResponseSchema),
  audio: Schema.optionalKey(AudioSettingsResponseSchema),
  restrictions: Schema.optionalKey(CallingRestrictionsResponseSchema),
}).annotate({ identifier: 'CallingSettingsResponse' })

export type CallingSettingsResponse = Schema.Schema.Type<typeof CallingSettingsResponseSchema>

export const PayloadEncryptionSettingsResponseSchema = Schema.Struct({
  status: Schema.Literals(['enabled', 'disabled']).annotate({
    description: 'Payload encryption status',
  }),
  client_encryption_key_fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Client encryption key fingerprint (when encryption is enabled)',
    }),
  ),
  cloud_encryption_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cloud encryption key (when encryption is enabled)' }),
  ),
}).annotate({ identifier: 'PayloadEncryptionSettingsResponse' })

export type PayloadEncryptionSettingsResponse = Schema.Schema.Type<
  typeof PayloadEncryptionSettingsResponseSchema
>

export const StorageConfigurationSettingsResponseSchema = Schema.Struct({
  status: Schema.Literals(['default', 'in_country_storage_enabled']).annotate({
    description: 'Data storage configuration status',
  }),
  data_localization_region: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Data localization region (when in-country storage is enabled)',
    }),
  ),
}).annotate({ identifier: 'StorageConfigurationSettingsResponse' })

export type StorageConfigurationSettingsResponse = Schema.Schema.Type<
  typeof StorageConfigurationSettingsResponseSchema
>

export const PhoneNumberSettingsResponseSchema = Schema.Struct({
  calling: CallingSettingsResponseSchema,
  payload_encryption: Schema.optionalKey(PayloadEncryptionSettingsResponseSchema),
  storage_configuration: StorageConfigurationSettingsResponseSchema,
}).annotate({ identifier: 'PhoneNumberSettingsResponse' })

export type PhoneNumberSettingsResponse = Schema.Schema.Type<
  typeof PhoneNumberSettingsResponseSchema
>

export const VerifyCodeRequest1Schema = Schema.Struct({
  code: Schema.String.check(Schema.isPattern(/^[0-9]{6}$/)).annotate({
    description: 'The verification code received via SMS or voice call',
    jsonSchemaExamples: ['123456'],
  }),
})
  .annotate({ description: 'Request payload for phone number verification code verification' })
  .annotate({ identifier: 'VerifyCodeRequest_1' })

export type VerifyCodeRequest1 = Schema.Schema.Type<typeof VerifyCodeRequest1Schema>

export const VerifyCodeResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the verification code was successfully verified',
    jsonSchemaExamples: [true],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number ID that was verified',
      jsonSchemaExamples: ['1234567890123456'],
    }),
  ),
})
  .annotate({ description: 'Response from phone number verification code verification' })
  .annotate({ identifier: 'VerifyCodeResponse' })

export type VerifyCodeResponse = Schema.Schema.Type<typeof VerifyCodeResponseSchema>

export const GraphAPIError7Schema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'Human-readable error message',
      jsonSchemaExamples: ['Invalid verification code'],
    }),
    type: Schema.String.annotate({
      description: 'Error category type',
      jsonSchemaExamples: ['OAuthException'],
    }),
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Numeric error code',
      jsonSchemaExamples: [100],
    }),
    error_subcode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'More specific error subcode when available',
        jsonSchemaExamples: [33],
      }),
    ),
    fbtrace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier for debugging and support requests with Meta',
        jsonSchemaExamples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
      }),
    ),
    is_transient: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this error is temporary and the request should be retried',
        jsonSchemaExamples: [false],
      }),
    ),
    error_user_title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error title for display purposes',
        jsonSchemaExamples: ['Verification Failed'],
      }),
    ),
    error_user_msg: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error message for display purposes',
        jsonSchemaExamples: ['The verification code you entered is invalid or has expired'],
      }),
    ),
  }),
})
  .annotate({ description: 'Standard Graph API error response' })
  .annotate({ identifier: 'GraphAPIError_7' })

export type GraphAPIError7 = Schema.Schema.Type<typeof GraphAPIError7Schema>

export const BusinessPublicKeyVerificationStatusSchema = Schema.Literals(['VALID', 'MISMATCH'])
  .annotate({
    description: 'Status of business public key signature verification',
    jsonSchemaExamples: ['VALID'],
  })
  .annotate({ identifier: 'BusinessPublicKeyVerificationStatus' })

export type BusinessPublicKeyVerificationStatus = Schema.Schema.Type<
  typeof BusinessPublicKeyVerificationStatusSchema
>

export const WhatsAppBusinessEncryptionInfoSchema = Schema.Struct({
  business_public_key: Schema.String.annotate({
    description:
      'The business public key used for encrypting message payloads.\nThis key is used to encrypt data channel requests and responses.\n',
    jsonSchemaExamples: [
      '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...\n-----END PUBLIC KEY-----\n',
    ],
  }),
  business_public_key_signature_status: BusinessPublicKeyVerificationStatusSchema,
})
  .annotate({ description: 'Business encryption public key information and verification status' })
  .annotate({ identifier: 'WhatsAppBusinessEncryptionInfo' })

export type WhatsAppBusinessEncryptionInfo = Schema.Schema.Type<
  typeof WhatsAppBusinessEncryptionInfoSchema
>

export const WhatsAppBusinessEncryptionUploadRequestSchema = Schema.Struct({
  business_public_key: Schema.String.annotate({
    description:
      'The business public key in PEM format to be uploaded and signed.\nMust be a valid RSA public key that will be used for payload encryption.\n',
    jsonSchemaExamples: [
      '-----BEGIN PUBLIC KEY-----\nMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA...\n-----END PUBLIC KEY-----\n',
    ],
  }),
})
  .annotate({ description: 'Request payload for uploading business public key' })
  .annotate({ identifier: 'WhatsAppBusinessEncryptionUploadRequest' })

export type WhatsAppBusinessEncryptionUploadRequest = Schema.Schema.Type<
  typeof WhatsAppBusinessEncryptionUploadRequestSchema
>

export const WhatsAppBusinessEncryptionUploadResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the public key was successfully uploaded and signed',
    jsonSchemaExamples: [true],
  }),
})
  .annotate({ description: 'Response after successful public key upload' })
  .annotate({ identifier: 'WhatsAppBusinessEncryptionUploadResponse' })

export type WhatsAppBusinessEncryptionUploadResponse = Schema.Schema.Type<
  typeof WhatsAppBusinessEncryptionUploadResponseSchema
>

export const GraphAPIError8Schema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'Human-readable error message',
      jsonSchemaExamples: ['Business public key is invalid'],
    }),
    type: Schema.String.annotate({
      description: 'Error category type',
      jsonSchemaExamples: ['OAuthException'],
    }),
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Numeric error code',
      jsonSchemaExamples: [100],
    }),
    error_subcode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'More specific error subcode when available',
        jsonSchemaExamples: [33],
      }),
    ),
    fbtrace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier for debugging and support requests with Meta',
        jsonSchemaExamples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
      }),
    ),
    is_transient: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this error is temporary and the request should be retried',
        jsonSchemaExamples: [false],
      }),
    ),
    error_user_title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error title for display purposes',
        jsonSchemaExamples: ['Invalid Public Key'],
      }),
    ),
    error_user_msg: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error message for display purposes',
        jsonSchemaExamples: ['The provided public key format is invalid'],
      }),
    ),
  }),
})
  .annotate({ description: 'Standard Graph API error response' })
  .annotate({ identifier: 'GraphAPIError_8' })

export type GraphAPIError8 = Schema.Schema.Type<typeof GraphAPIError8Schema>

export const WhatsAppBusinessVerticalSchema = Schema.Literals([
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
  .annotate({
    description: 'The industry type of the business',
    jsonSchemaExamples: ['RESTAURANT'],
  })
  .annotate({ identifier: 'WhatsAppBusinessVertical' })

export type WhatsAppBusinessVertical = Schema.Schema.Type<typeof WhatsAppBusinessVerticalSchema>

export const WhatsAppBusinessProfileSchema = Schema.Struct({
  messaging_product: Schema.Literal('whatsapp').annotate({
    description: 'The messaging service used for the request',
    jsonSchemaExamples: ['whatsapp'],
  }),
  about: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 139, {
        expected: 'a string of at most 139 characters',
      }),
    ).annotate({
      description: "The text to display in business profile's About section",
      jsonSchemaExamples: ['Welcome to our business! We provide excellent service.'],
    }),
  ),
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description: 'The address of the business',
      jsonSchemaExamples: ['123 Business Street, City, State 12345'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description: 'Description of the business',
      jsonSchemaExamples: ['We are a leading provider of quality products and services.'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description: 'The contact email address of the business',
      jsonSchemaExamples: ['contact@business.com'],
    }),
  ),
  profile_picture_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL of the business profile picture',
      jsonSchemaExamples: ['https://pps.whatsapp.net/v/profile_picture_url'],
    }),
  ),
  websites: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    )
      .check(Schema.isMaxLength(2))
      .annotate({
        description: 'URLs associated with the business',
        jsonSchemaExamples: [['https://www.business.com', 'https://www.facebook.com/business']],
      }),
  ),
  vertical: Schema.optionalKey(WhatsAppBusinessVerticalSchema),
})
  .annotate({ description: 'WhatsApp Business Profile information and settings' })
  .annotate({ identifier: 'WhatsAppBusinessProfile' })

export type WhatsAppBusinessProfile = Schema.Schema.Type<typeof WhatsAppBusinessProfileSchema>

export const WhatsAppBusinessProfileUpdateRequestSchema = Schema.Struct({
  messaging_product: Schema.Literal('whatsapp').annotate({
    description: 'The messaging service used for the request',
    jsonSchemaExamples: ['whatsapp'],
  }),
  about: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 139, {
        expected: 'a string of at most 139 characters',
      }),
    ).annotate({
      description: "The text to display in business profile's About section",
      jsonSchemaExamples: ['Welcome to our business! We provide excellent service.'],
    }),
  ),
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description: 'The address of the business',
      jsonSchemaExamples: ['123 Business Street, City, State 12345'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description: 'Description of the business',
      jsonSchemaExamples: ['We are a leading provider of quality products and services.'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description: 'The contact email address of the business',
      jsonSchemaExamples: ['contact@business.com'],
    }),
  ),
  profile_picture_handle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The handle of the profile picture generated from Resumable Upload API',
      jsonSchemaExamples: [
        '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
      ],
    }),
  ),
  websites: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    )
      .check(Schema.isMaxLength(2))
      .annotate({
        description: 'URLs associated with the business',
        jsonSchemaExamples: [['https://www.business.com', 'https://www.facebook.com/business']],
      }),
  ),
  vertical: Schema.optionalKey(WhatsAppBusinessVerticalSchema),
})
  .annotate({ description: 'Request payload for updating WhatsApp Business Profile' })
  .annotate({ identifier: 'WhatsAppBusinessProfileUpdateRequest' })

export type WhatsAppBusinessProfileUpdateRequest = Schema.Schema.Type<
  typeof WhatsAppBusinessProfileUpdateRequestSchema
>

export const WhatsAppBusinessProfileResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ business_profile: Schema.optionalKey(WhatsAppBusinessProfileSchema) }),
    ).annotate({
      jsonSchemaExamples: [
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
})
  .annotate({ description: 'Response containing business profile information' })
  .annotate({ identifier: 'WhatsAppBusinessProfileResponse' })

export type WhatsAppBusinessProfileResponse = Schema.Schema.Type<
  typeof WhatsAppBusinessProfileResponseSchema
>

export const WhatsAppBusinessProfileUpdateResponseSchema = Schema.Struct({
  success: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the update was successful',
      jsonSchemaExamples: [true],
    }),
  ),
})
  .annotate({ description: 'Response after updating business profile' })
  .annotate({ identifier: 'WhatsAppBusinessProfileUpdateResponse' })

export type WhatsAppBusinessProfileUpdateResponse = Schema.Schema.Type<
  typeof WhatsAppBusinessProfileUpdateResponseSchema
>

export const GrievanceOfficerDetailsSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full name of the grievance officer',
      jsonSchemaExamples: ['Chandravati P.'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'Email address for grievance officer contact',
      jsonSchemaExamples: ['chandravati@luckyshrub.com'],
    }),
  ),
  mobile_number: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\\+[1-9]\\d{1,14}$/)).annotate({
      description: 'Mobile phone number for grievance officer (with country code)',
      jsonSchemaExamples: ['+913854559033'],
    }),
  ),
  landline_number: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\\+[1-9]\\d{1,14}$/)).annotate({
      description: 'Landline phone number for grievance officer (with country code)',
      jsonSchemaExamples: ['+913857614343'],
    }),
  ),
})
  .annotate({ description: 'Contact information for the designated grievance officer' })
  .annotate({ identifier: 'GrievanceOfficerDetails' })

export type GrievanceOfficerDetails = Schema.Schema.Type<typeof GrievanceOfficerDetailsSchema>

export const CustomerCareDetailsSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({
      description: 'Email address for customer care contact',
      jsonSchemaExamples: ['support@luckyshrub.com'],
    }),
  ),
  mobile_number: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\\+[1-9]\\d{1,14}$/)).annotate({
      description: 'Mobile phone number for customer care (with country code)',
      jsonSchemaExamples: ['+913854559033'],
    }),
  ),
  landline_number: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\\+[1-9]\\d{1,14}$/)).annotate({
      description: 'Landline phone number for customer care (with country code)',
      jsonSchemaExamples: ['+913857614343'],
    }),
  ),
})
  .annotate({ description: 'Contact information for customer care and support' })
  .annotate({ identifier: 'CustomerCareDetails' })

export type CustomerCareDetails = Schema.Schema.Type<typeof CustomerCareDetailsSchema>

export const BusinessComplianceInfoSchema = Schema.Struct({
  whatsapp_business_account_id: Schema.String.annotate({
    description: 'Unique identifier for the WhatsApp Business Account',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  messaging_product: Schema.optionalKey(
    Schema.Literal('whatsapp').annotate({
      description: "Messaging product identifier, always 'whatsapp' for WhatsApp Business",
      jsonSchemaExamples: ['whatsapp'],
    }),
  ),
  entity_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Legal name of the business entity',
      jsonSchemaExamples: ['Lucky Shrub Private Limited'],
    }),
  ),
  entity_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type of business entity (e.g., Partnership, Private Limited Company, etc.)',
      jsonSchemaExamples: ['Partnership'],
    }),
  ),
  entity_type_custom: Schema.optionalKey(
    Schema.String.annotate({
      description: "Custom entity type description when standard types don't apply",
      jsonSchemaExamples: ['Limited Liability Partnership'],
    }),
  ),
  is_registered: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the business entity is officially registered with regulatory authorities',
      jsonSchemaExamples: [true],
    }),
  ),
  grievance_officer_details: Schema.optionalKey(GrievanceOfficerDetailsSchema),
  customer_care_details: Schema.optionalKey(CustomerCareDetailsSchema),
})
  .annotate({
    description: 'WhatsApp Business Account compliance information and regulatory details',
  })
  .annotate({ identifier: 'BusinessComplianceInfo' })

export type BusinessComplianceInfo = Schema.Schema.Type<typeof BusinessComplianceInfoSchema>

export const BusinessEntityTypeSchema = Schema.Literals([
  'LIMITED_LIABILITY_PARTNERSHIP',
  'SOLE_PROPRIETORSHIP',
  'PARTNERSHIP',
  'PUBLIC_COMPANY',
  'PRIVATE_COMPANY',
  'OTHER',
])
  .annotate({
    description: 'Type of business entity for compliance purposes',
    jsonSchemaExamples: ['PARTNERSHIP'],
  })
  .annotate({ identifier: 'BusinessEntityType' })

export type BusinessEntityType = Schema.Schema.Type<typeof BusinessEntityTypeSchema>

export const GrievanceOfficerUpdateDetailsSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description: 'Full name of the grievance officer',
    jsonSchemaExamples: ['Chandravati P.'],
  }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description: 'Email address for grievance officer contact',
    jsonSchemaExamples: ['chandravati@luckyshrub.com'],
  }),
  mobile_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^\\+[1-9]\\d{1,14}$/),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'Mobile phone number for grievance officer (with country code)',
      jsonSchemaExamples: ['+913854559033'],
    }),
  ),
  landline_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^\\+[1-9]\\d{1,14}$/),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'Landline phone number for grievance officer (with country code)',
      jsonSchemaExamples: ['+913857614343'],
    }),
  ),
})
  .annotate({ description: 'Contact information for the designated grievance officer' })
  .annotate({ identifier: 'GrievanceOfficerUpdateDetails' })

export type GrievanceOfficerUpdateDetails = Schema.Schema.Type<
  typeof GrievanceOfficerUpdateDetailsSchema
>

export const CustomerCareUpdateDetailsSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description: 'Email address for customer care contact',
    jsonSchemaExamples: ['support@luckyshrub.com'],
  }),
  mobile_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^\\+[1-9]\\d{1,14}$/),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'Mobile phone number for customer care (with country code)',
      jsonSchemaExamples: ['+913854559033'],
    }),
  ),
  landline_number: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^\\+[1-9]\\d{1,14}$/),
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({
      description: 'Landline phone number for customer care (with country code)',
      jsonSchemaExamples: ['+913857614343'],
    }),
  ),
})
  .annotate({ description: 'Contact information for customer care and support' })
  .annotate({ identifier: 'CustomerCareUpdateDetails' })

export type CustomerCareUpdateDetails = Schema.Schema.Type<typeof CustomerCareUpdateDetailsSchema>

export const BusinessComplianceInfoUpdateRequestSchema = Schema.Struct({
  messaging_product: Schema.Literal('whatsapp').annotate({
    description: "Messaging product identifier, must be 'whatsapp'",
    jsonSchemaExamples: ['whatsapp'],
  }),
  entity_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ).annotate({
    description: 'Legal name of the business entity',
    jsonSchemaExamples: ['Lucky Shrub Private Limited'],
  }),
  entity_type: BusinessEntityTypeSchema,
  entity_type_custom: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      description:
        'Custom entity type description when entity_type is "OTHER". Required for OTHER entity type.',
      jsonSchemaExamples: ['Limited Liability Partnership'],
    }),
  ),
  is_registered: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the business entity is officially registered with regulatory authorities. Can only be used with "OTHER" or "PARTNERSHIP" entity types.',
      jsonSchemaExamples: [true],
    }),
  ),
  grievance_officer_details: GrievanceOfficerUpdateDetailsSchema,
  customer_care_details: CustomerCareUpdateDetailsSchema,
})
  .annotate({
    description: 'Request object for updating WhatsApp Business Account compliance information',
  })
  .annotate({ identifier: 'BusinessComplianceInfoUpdateRequest' })

export type BusinessComplianceInfoUpdateRequest = Schema.Schema.Type<
  typeof BusinessComplianceInfoUpdateRequestSchema
>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Error code' }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Error title' })),
  error_data: Schema.optionalKey(
    Schema.Struct({
      details: Schema.optionalKey(Schema.String.annotate({ description: 'Error details' })),
    }),
  ),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const GroupInfoSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Group ID' })),
  messaging_product: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
  ),
  join_approval_mode: Schema.optionalKey(
    Schema.Literals(['approval_required', 'auto_approve']).annotate({
      description: 'Join approval mode for the group',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Group subject',
      jsonSchemaExamples: ['Artificial Intelligence Insights'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Group description',
      jsonSchemaExamples: [
        'Explore AI developments, share knowledge, and discuss the future of artificial intelligence with fellow enthusiasts and experts.',
      ],
    }),
  ),
  suspended: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Returns true if the group has been suspended by WhatsApp',
    }),
  ),
  creation_timestamp: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'UNIX timestamp in seconds at which the group was created',
      jsonSchemaExamples: [683731200],
    }),
  ),
  participants: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        wa_id: Schema.optionalKey(Schema.String.annotate({ description: 'WhatsApp user ID' })),
      }),
    ).annotate({ description: 'List of participants in the group' }),
  ),
  total_participant_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of participants in the group, excluding your business',
      jsonSchemaExamples: [6],
    }),
  ),
}).annotate({ identifier: 'GroupInfo' })

export type GroupInfo = Schema.Schema.Type<typeof GroupInfoSchema>

export const WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the message delivery status occurrence',
    jsonSchemaExamples: ['2345678901234567'],
  }),
  delivery_status: WhatsAppMessageDeliveryStatusSchema,
  error_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error description if the delivery encountered an error',
      jsonSchemaExamples: ['Message delivery failed due to invalid phone number'],
    }),
  ),
  occurrence_timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Unix timestamp when the delivery status occurrence happened',
      jsonSchemaExamples: [1640995200],
    }),
  status_timestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'Unix timestamp when the status was recorded',
        jsonSchemaExamples: [1640995205],
      }),
  ),
  application: Schema.optionalKey(ApplicationNodeSchema),
})
  .annotate({ description: 'Message delivery status occurrence with detailed event information' })
  .annotate({ identifier: 'WhatsAppBusinessMessageDeliveryStatusOccurrence' })

export type WhatsAppBusinessMessageDeliveryStatusOccurrence = Schema.Schema.Type<
  typeof WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema
>

export const WhatsAppMessageHistoryEventsEdgeSchema = Schema.Struct({
  cursor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination cursor for this edge',
      jsonSchemaExamples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
    }),
  ),
  node: WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema,
})
  .annotate({
    description: 'Edge containing message delivery status occurrence with pagination cursor',
  })
  .annotate({ identifier: 'WhatsAppMessageHistoryEventsEdge' })

export type WhatsAppMessageHistoryEventsEdge = Schema.Schema.Type<
  typeof WhatsAppMessageHistoryEventsEdgeSchema
>

export const WhatsAppMessageDeliveryStatus1Schema = Schema.Literals([
  'ACCEPTED',
  'DELIVERED',
  'ERROR',
  'READ',
  'SENT',
])
  .annotate({ description: 'Message delivery status', jsonSchemaExamples: ['DELIVERED'] })
  .annotate({ identifier: 'WhatsAppMessageDeliveryStatus_1' })

export type WhatsAppMessageDeliveryStatus1 = Schema.Schema.Type<
  typeof WhatsAppMessageDeliveryStatus1Schema
>

export const ApplicationNode1Schema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the Meta application',
      jsonSchemaExamples: ['9876543210987654'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the Meta application',
      jsonSchemaExamples: ['WhatsApp Business API Client'],
    }),
  ),
})
  .annotate({ description: 'Meta application that processed the delivery status event' })
  .annotate({ identifier: 'ApplicationNode_1' })

export type ApplicationNode1 = Schema.Schema.Type<typeof ApplicationNode1Schema>

export const MessageHistoryEventsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(WhatsAppMessageHistoryEventsEdgeSchema).annotate({
      description: 'Array of message history event edges',
    }),
  ),
  paging: Schema.optionalKey(PaginationInfoSchema),
})
  .annotate({ description: 'Paginated response containing message history events' })
  .annotate({ identifier: 'MessageHistoryEventsResponse' })

export type MessageHistoryEventsResponse = Schema.Schema.Type<
  typeof MessageHistoryEventsResponseSchema
>

export const PaginationInfo1Schema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor for the previous page of results',
          jsonSchemaExamples: ['MAZDZD'],
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor for the next page of results',
          jsonSchemaExamples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
        }),
      ),
    }).annotate({ description: 'Pagination cursors for navigation' }),
  ),
  previous: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL for the previous page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890123456/events?before=MAZDZD',
      ],
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL for the next page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890123456/events?after=MTAxNTExOTQ1MjAwNzI5NDE=',
      ],
    }),
  ),
})
  .annotate({ description: 'Pagination information for navigating through results' })
  .annotate({ identifier: 'PaginationInfo_1' })

export type PaginationInfo1 = Schema.Schema.Type<typeof PaginationInfo1Schema>

export const WhatsAppBusinessAccountMigrationStatusSchema = Schema.Literals([
  'ACCEPTED',
  'COMPLETED',
  'INITIATED',
  'REJECTED',
])
  .annotate({
    description: 'Current status of the WhatsApp Business Account migration intent',
    jsonSchemaExamples: ['INITIATED'],
  })
  .annotate({ identifier: 'WhatsAppBusinessAccountMigrationStatus' })

export type WhatsAppBusinessAccountMigrationStatus = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountMigrationStatusSchema
>

export const WhatsAppBusinessAccountMigrationIntentSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the migration intent',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  status: WhatsAppBusinessAccountMigrationStatusSchema,
})
  .annotate({ description: 'WhatsApp Business Account migration intent details and status' })
  .annotate({ identifier: 'WhatsAppBusinessAccountMigrationIntent' })

export type WhatsAppBusinessAccountMigrationIntent = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountMigrationIntentSchema
>

export const PreVerifiedPhoneNumberValidationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the pre-verified phone number',
      jsonSchemaExamples: ['1234567890123456'],
    }),
  ),
  country_prefix: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(999),
    ).annotate({
      description: 'Country code prefix for the phone number',
      jsonSchemaExamples: [1],
    }),
  ),
  display_phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Formatted display version of the phone number',
      jsonSchemaExamples: ['+1 (555) 123-4567'],
    }),
  ),
  error_msg: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error message if validation failed',
      jsonSchemaExamples: ['Phone number format is invalid'],
    }),
  ),
  is_input_id_valid: Schema.Boolean.annotate({
    description: 'Whether the provided phone number ID is valid',
    jsonSchemaExamples: [true],
  }),
})
  .annotate({ description: 'Pre-verified phone number validation details and status' })
  .annotate({ identifier: 'PreVerifiedPhoneNumberValidation' })

export type PreVerifiedPhoneNumberValidation = Schema.Schema.Type<
  typeof PreVerifiedPhoneNumberValidationSchema
>

export const BusinessPartnerSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the partner business',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the partner business',
    jsonSchemaExamples: ['Partner Business Solutions Inc'],
  }),
  created_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'ISO 8601 timestamp when the business was created',
      jsonSchemaExamples: ['2023-01-15T10:30:00Z'],
    }),
  ),
  updated_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'ISO 8601 timestamp when the business was last updated',
      jsonSchemaExamples: ['2023-06-20T14:45:30Z'],
    }),
  ),
  verification_status: Schema.optionalKey(
    Schema.Literals(['not_verified', 'pending', 'verified']).annotate({
      description: 'Business verification status',
      jsonSchemaExamples: ['verified'],
    }),
  ),
  primary_page: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Primary Facebook Page ID associated with the business',
      jsonSchemaExamples: ['9876543210987654'],
    }),
  ),
  timezone_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timezone identifier for the business location',
      jsonSchemaExamples: [1],
    }),
  ),
  two_factor_type: Schema.optionalKey(
    Schema.Literals(['none', 'admin_required']).annotate({
      description: 'Two-factor authentication method configured for the business',
      jsonSchemaExamples: ['admin_required'],
    }),
  ),
})
  .annotate({
    description: 'Business entity that has partner access to the pre-verified phone number',
  })
  .annotate({ identifier: 'BusinessPartner' })

export type BusinessPartner = Schema.Schema.Type<typeof BusinessPartnerSchema>

export const WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema = Schema.Struct({
  data: Schema.Array(BusinessPartnerSchema).annotate({
    description: 'List of partner businesses with access to the pre-verified phone number',
  }),
  paging: Schema.optionalKey(CursorPagingSchema),
})
  .annotate({
    description: 'Response containing partner businesses for a pre-verified phone number',
  })
  .annotate({ identifier: 'WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponse' })

export type WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponse = Schema.Schema.Type<
  typeof WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema
>

export const CursorPaging5Schema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the start of the page of data that has been returned',
          jsonSchemaExamples: ['MAZDZD'],
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the end of the page of data that has been returned',
          jsonSchemaExamples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
        }),
      ),
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Graph API endpoint URL for the next page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890123456/partners?after=MTAxNTExOTQ1MjAwNzI5NDE%3D',
      ],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Graph API endpoint URL for the previous page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890123456/partners?before=MAZDZD',
      ],
    }),
  ),
})
  .annotate({ description: 'Cursor-based pagination information' })
  .annotate({ identifier: 'CursorPaging_5' })

export type CursorPaging5 = Schema.Schema.Type<typeof CursorPaging5Schema>

export const PhoneVerificationMethodCodeSchema = Schema.Literals(['SMS', 'VOICE'])
  .annotate({
    description: 'Method for receiving the verification code',
    jsonSchemaExamples: ['SMS'],
  })
  .annotate({ identifier: 'PhoneVerificationMethodCode' })

export type PhoneVerificationMethodCode = Schema.Schema.Type<
  typeof PhoneVerificationMethodCodeSchema
>

export const RequestCodeRequest1Schema = Schema.Struct({
  code_method: PhoneVerificationMethodCodeSchema,
  language: Schema.String.annotate({
    description:
      'Language/locale code for the verification message. Must be a valid locale identifier.\nThe verification message will be sent in this language if supported.\nSupports various formats including xx_XX, xx-XX, and extended locale codes.\n',
    jsonSchemaExamples: ['en_US'],
  }),
})
  .annotate({ description: 'Request body for requesting verification code' })
  .annotate({ identifier: 'RequestCodeRequest_1' })

export type RequestCodeRequest1 = Schema.Schema.Type<typeof RequestCodeRequest1Schema>

export const RequestCodeResponse1Schema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the verification code request was successful',
    jsonSchemaExamples: [true],
  }),
})
  .annotate({ description: 'Response after successfully requesting verification code' })
  .annotate({ identifier: 'RequestCodeResponse_1' })

export type RequestCodeResponse1 = Schema.Schema.Type<typeof RequestCodeResponse1Schema>

export const VerifyCodeRequest2Schema = Schema.Struct({
  code: Schema.String.check(
    Schema.isPattern(/^[0-9]+$/),
    Schema.makeFilter((input) => [...input].length >= 4, {
      expected: 'a string of at least 4 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 8, {
      expected: 'a string of at most 8 characters',
    }),
  ).annotate({
    description:
      'The numeric verification code received via SMS or voice call.\nThis code is provided after calling the request_code endpoint.\n',
    jsonSchemaExamples: ['123456'],
  }),
})
  .annotate({ description: 'Request payload for verifying OTP code' })
  .annotate({ identifier: 'VerifyCodeRequest_2' })

export type VerifyCodeRequest2 = Schema.Schema.Type<typeof VerifyCodeRequest2Schema>

export const VerifyCodeResponse1Schema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the code verification was successful',
    jsonSchemaExamples: [true],
  }),
})
  .annotate({ description: 'Response indicating successful code verification' })
  .annotate({ identifier: 'VerifyCodeResponse_1' })

export type VerifyCodeResponse1 = Schema.Schema.Type<typeof VerifyCodeResponse1Schema>

export const GraphAPIError9Schema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'Human-readable error message',
      jsonSchemaExamples: ['Invalid verification code'],
    }),
    type: Schema.String.annotate({
      description: 'Error category type',
      jsonSchemaExamples: ['OAuthException'],
    }),
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Numeric error code',
      jsonSchemaExamples: [100],
    }),
    error_subcode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'More specific error subcode when available',
        jsonSchemaExamples: [33],
      }),
    ),
    fbtrace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier for debugging and support requests with Meta',
        jsonSchemaExamples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
      }),
    ),
    is_transient: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this error is temporary and the request should be retried',
        jsonSchemaExamples: [false],
      }),
    ),
    error_user_title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error title for display purposes',
        jsonSchemaExamples: ['Verification Failed'],
      }),
    ),
    error_user_msg: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error message for display purposes',
        jsonSchemaExamples: ['The verification code you entered is invalid or has expired'],
      }),
    ),
  }),
})
  .annotate({ description: 'Standard Graph API error response' })
  .annotate({ identifier: 'GraphAPIError_9' })

export type GraphAPIError9 = Schema.Schema.Type<typeof GraphAPIError9Schema>

export const WhatsAppBusinessSolutionAccessTokenSchema = Schema.Struct({
  access_token: Schema.String.annotate({
    description: 'Granular BISU access token for accessing customer business resources',
    jsonSchemaExamples: ['YOUR_GRANULAR_BISU_ACCESS_TOKEN'],
  }),
  expires_at: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'Unix timestamp indicating when the access token expires',
      jsonSchemaExamples: [1735689600],
    }),
})
  .annotate({
    description: 'Granular BISU access token response for Multi-Partner Solution partners',
  })
  .annotate({ identifier: 'WhatsAppBusinessSolutionAccessToken' })

export type WhatsAppBusinessSolutionAccessToken = Schema.Schema.Type<
  typeof WhatsAppBusinessSolutionAccessTokenSchema
>

export const WhatsAppBusinessSolution1Schema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the WhatsApp Business Solution',
    jsonSchemaExamples: ['12345678901234567'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 75, {
      expected: 'a string of at most 75 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the solution (UGC text, 2-75 characters)',
    jsonSchemaExamples: ['Sample Business Solution Partnership'],
  }),
  status: WhatsAppBusinessSolutionStatusSchema,
  status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
  owner_permissions: Schema.optionalKey(
    Schema.Array(WhatsAppBusinessAccountPermissionTaskSchema).annotate({
      description: 'Array of permissions granted to the solution owner',
      jsonSchemaExamples: [['MANAGE', 'DEVELOP']],
    }),
  ),
})
  .annotate({
    description: 'WhatsApp Business Multi-Partner Solution object with core node fields only',
  })
  .annotate({ identifier: 'WhatsAppBusinessSolution_1' })

export type WhatsAppBusinessSolution1 = Schema.Schema.Type<typeof WhatsAppBusinessSolution1Schema>

export const WhatsAppBusinessSolutionStatus1Schema = Schema.Literals([
  'DRAFT',
  'INITIATED',
  'ACTIVE',
  'REJECTED',
  'DEACTIVATED',
  'PENDING_DEACTIVATION',
])
  .annotate({
    description: 'Current status of the WhatsApp Business Solution',
    jsonSchemaExamples: ['DEACTIVATED'],
  })
  .annotate({ identifier: 'WhatsAppBusinessSolutionStatus_1' })

export type WhatsAppBusinessSolutionStatus1 = Schema.Schema.Type<
  typeof WhatsAppBusinessSolutionStatus1Schema
>

export const WhatsAppBusinessSolutionPendingStatus1Schema = Schema.Literals([
  'PENDING_ACTIVATION',
  'PENDING_DEACTIVATION',
  'NONE',
])
  .annotate({
    description: 'Status of any pending requests for the solution',
    jsonSchemaExamples: ['NONE'],
  })
  .annotate({ identifier: 'WhatsAppBusinessSolutionPendingStatus_1' })

export type WhatsAppBusinessSolutionPendingStatus1 = Schema.Schema.Type<
  typeof WhatsAppBusinessSolutionPendingStatus1Schema
>

export const GraphAPIError10Schema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'Human-readable error message',
      jsonSchemaExamples: ['Invalid solution state for deactivation acceptance'],
    }),
    type: Schema.Literals(['OAuthException', 'GraphMethodException', 'GraphAPIException']).annotate(
      { description: 'Error type classification', jsonSchemaExamples: ['GraphMethodException'] },
    ),
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Numeric error code',
      jsonSchemaExamples: [100],
    }),
    error_subcode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'More specific error subcode',
        jsonSchemaExamples: [33],
      }),
    ),
    fbtrace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Internal trace ID for debugging',
        jsonSchemaExamples: ['FAKE_TRACE_ID_12345'],
      }),
    ),
    is_transient: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether this error might be resolved by retrying',
        jsonSchemaExamples: [false],
      }),
    ),
    error_user_title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error title',
        jsonSchemaExamples: ['Request Cannot Be Processed'],
      }),
    ),
    error_user_msg: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error message',
        jsonSchemaExamples: [
          'The solution is not in a valid state to accept deactivation requests.',
        ],
      }),
    ),
  }),
})
  .annotate({ description: 'Standard Graph API error response' })
  .annotate({ identifier: 'GraphAPIError_10' })

export type GraphAPIError10 = Schema.Schema.Type<typeof GraphAPIError10Schema>

export const WhatsAppBusinessSolutionAcceptRequestSchema = Schema.Struct({
  partner_app_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description:
      'ID of the partner application accepting the solution invitation.\nThis must match the app ID that received the original invitation.\n',
    jsonSchemaExamples: ['9876543210987654'],
  }),
  log_session_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional session identifier for logging and debugging purposes.\nUsed to track the acceptance flow across multiple API calls.\n',
      jsonSchemaExamples: ['session_12345_accept_solution'],
    }),
  ),
})
  .annotate({ description: 'Request payload for accepting a Multi-Partner Solution invitation' })
  .annotate({ identifier: 'WhatsAppBusinessSolutionAcceptRequest' })

export type WhatsAppBusinessSolutionAcceptRequest = Schema.Schema.Type<
  typeof WhatsAppBusinessSolutionAcceptRequestSchema
>

export const WhatsAppBusinessSolutionPartnerStatusSchema = Schema.Literals([
  'DRAFT',
  'INITIATED',
  'NOTIFICATION_SENT',
  'ACCEPTED',
  'REJECTED',
  'DEACTIVATED',
])
  .annotate({
    description: "Current status of the partner's participation in the Multi-Partner Solution",
    jsonSchemaExamples: ['ACCEPTED'],
  })
  .annotate({ identifier: 'WhatsAppBusinessSolutionPartnerStatus' })

export type WhatsAppBusinessSolutionPartnerStatus = Schema.Schema.Type<
  typeof WhatsAppBusinessSolutionPartnerStatusSchema
>

export const WhatsAppBusinessSolutionAcceptResponseSchema = Schema.Struct({
  solution_id: Schema.String.annotate({
    description: 'ID of the Multi-Partner Solution that was accepted',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  partner_status: WhatsAppBusinessSolutionPartnerStatusSchema,
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the acceptance was successful',
    jsonSchemaExamples: [true],
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable confirmation message',
      jsonSchemaExamples: ['Solution partnership accepted successfully'],
    }),
  ),
  update_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp when the acceptance was processed',
      jsonSchemaExamples: ['2024-01-15T10:30:00Z'],
    }),
  ),
})
  .annotate({ description: 'Successful response confirming solution acceptance' })
  .annotate({ identifier: 'WhatsAppBusinessSolutionAcceptResponse' })

export type WhatsAppBusinessSolutionAcceptResponse = Schema.Schema.Type<
  typeof WhatsAppBusinessSolutionAcceptResponseSchema
>

export const WhatsAppBusinessSolution2Schema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the Multi-Partner Solution',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 75, {
      expected: 'a string of at most 75 characters',
    }),
  ).annotate({
    description: 'Human-readable name of the Multi-Partner Solution',
    jsonSchemaExamples: ['E-commerce Integration Solution'],
  }),
  status: WhatsAppBusinessSolutionStatusSchema,
  status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
  owner_app: Schema.optionalKey(ApplicationNodeSchema),
  owner_permissions: Schema.optionalKey(
    Schema.Array(WhatsAppBusinessAccountPermissionTaskSchema).annotate({
      description: 'List of WhatsApp Business Account permissions granted to the solution owner',
      jsonSchemaExamples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']],
    }),
  ),
})
  .annotate({ description: 'Multi-Partner Solution details after rejecting deactivation request' })
  .annotate({ identifier: 'WhatsAppBusinessSolution_2' })

export type WhatsAppBusinessSolution2 = Schema.Schema.Type<typeof WhatsAppBusinessSolution2Schema>

export const GraphAPIError11Schema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'Human-readable error message',
      jsonSchemaExamples: ['Invalid parameter'],
    }),
    type: Schema.String.annotate({
      description: 'Error type classification',
      jsonSchemaExamples: ['OAuthException'],
    }),
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Numeric error code',
      jsonSchemaExamples: [100],
    }),
    error_subcode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'More specific error subcode when available',
        jsonSchemaExamples: [33],
      }),
    ),
    fbtrace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier for debugging and support requests with Meta',
        jsonSchemaExamples: ['AXsgnV2Cm3ZMGF3dF_cfYIn'],
      }),
    ),
    is_transient: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this error is temporary and the request should be retried',
        jsonSchemaExamples: [false],
      }),
    ),
    error_user_title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error title for display purposes',
        jsonSchemaExamples: ['Permission Denied'],
      }),
    ),
    error_user_msg: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error message for display purposes',
        jsonSchemaExamples: ["Your app doesn't have permission to access this resource"],
      }),
    ),
  }),
})
  .annotate({ description: 'Standard Graph API error response' })
  .annotate({ identifier: 'GraphAPIError_11' })

export type GraphAPIError11 = Schema.Schema.Type<typeof GraphAPIError11Schema>

export const SolutionRejectRequestSchema = Schema.Struct({
  request_type: Schema.Literals(['PARTNERSHIP_REQUEST', 'DEACTIVATION_REQUEST']).annotate({
    description: 'Type of request being rejected',
    jsonSchemaExamples: ['PARTNERSHIP_REQUEST'],
  }),
  rejection_reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description: 'Optional reason for rejecting the request',
      jsonSchemaExamples: ['Partnership terms do not align with our business requirements'],
    }),
  ),
  partner_app_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description:
        'The app ID of the requesting partner. Required when request_type is PARTNERSHIP_REQUEST, not used for DEACTIVATION_REQUEST',
      jsonSchemaExamples: ['1234567890123456'],
    }),
  ),
})
  .annotate({ description: 'Request payload for rejecting a Multi-Partner Solution request' })
  .annotate({ identifier: 'SolutionRejectRequest' })

export type SolutionRejectRequest = Schema.Schema.Type<typeof SolutionRejectRequestSchema>

export const SolutionRejectResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the rejection was successful',
    jsonSchemaExamples: [true],
  }),
  solution_id: Schema.String.annotate({
    description: 'The ID of the Multi-Partner Solution',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  rejected_request_type: Schema.Literals(['PARTNERSHIP_REQUEST', 'DEACTIVATION_REQUEST']).annotate({
    description: 'Type of request that was rejected',
    jsonSchemaExamples: ['PARTNERSHIP_REQUEST'],
  }),
  rejection_timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'ISO 8601 timestamp when the rejection was processed',
      jsonSchemaExamples: ['2024-01-15T10:30:00Z'],
    }),
  ),
  partner_app_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'App ID of the partner whose request was rejected (for partnership rejections)',
      jsonSchemaExamples: ['1234567890123456'],
    }),
  ),
})
  .annotate({ description: 'Successful response for solution rejection operation' })
  .annotate({ identifier: 'SolutionRejectResponse' })

export type SolutionRejectResponse = Schema.Schema.Type<typeof SolutionRejectResponseSchema>

export const WhatsAppBusinessSolutionDeactivationRequestSchema = Schema.Struct({
  reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description: 'Optional reason for the deactivation request',
      jsonSchemaExamples: ['Solution no longer needed for current business operations'],
    }),
  ),
})
  .annotate({
    description: 'Request payload for sending a Multi-Partner Solution deactivation request',
  })
  .annotate({ identifier: 'WhatsAppBusinessSolutionDeactivationRequest' })

export type WhatsAppBusinessSolutionDeactivationRequest = Schema.Schema.Type<
  typeof WhatsAppBusinessSolutionDeactivationRequestSchema
>

export const WhatsAppBusinessSolutionDeactivationResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the deactivation request was successfully submitted',
    jsonSchemaExamples: [true],
  }),
  message: Schema.String.annotate({
    description: 'Human-readable message describing the result',
    jsonSchemaExamples: ['Deactivation request submitted successfully'],
  }),
  request_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for tracking the deactivation request',
      jsonSchemaExamples: ['deactivation_req_1234567890'],
    }),
  ),
})
  .annotate({ description: 'Successful response for deactivation request submission' })
  .annotate({ identifier: 'WhatsAppBusinessSolutionDeactivationResponse' })

export type WhatsAppBusinessSolutionDeactivationResponse = Schema.Schema.Type<
  typeof WhatsAppBusinessSolutionDeactivationResponseSchema
>

export const WhatsAppBusinessAccountStatusSchema = Schema.Literals([
  'ACTIVE',
  'PENDING',
  'RESTRICTED',
  'DISABLED',
])
  .annotate({
    description: 'Current status of the WhatsApp Business Account',
    jsonSchemaExamples: ['ACTIVE'],
  })
  .annotate({ identifier: 'WhatsAppBusinessAccountStatus' })

export type WhatsAppBusinessAccountStatus = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountStatusSchema
>

export const WhatsAppBusinessAccountPermissionSchema = Schema.Literals([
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
  .annotate({
    description: 'Permission level for WhatsApp Business Account access',
    jsonSchemaExamples: ['MANAGE'],
  })
  .annotate({ identifier: 'WhatsAppBusinessAccountPermission' })

export type WhatsAppBusinessAccountPermission = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountPermissionSchema
>

export const AssignedWhatsAppBusinessAccountSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the WhatsApp Business Account',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description: 'Display name of the WhatsApp Business Account',
    jsonSchemaExamples: ['Business Account Name'],
  }),
  status: WhatsAppBusinessAccountStatusSchema,
  assignment_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Date and time when the account was assigned to the user',
      jsonSchemaExamples: ['2023-10-15T14:30:00Z'],
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(WhatsAppBusinessAccountPermissionSchema).annotate({
      description: 'List of permissions granted to the user for this account',
      jsonSchemaExamples: [['MANAGE', 'DEVELOP', 'MANAGE_TEMPLATES']],
    }),
  ),
  business_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Business ID that owns this WhatsApp Business Account',
      jsonSchemaExamples: ['9876543210987654'],
    }),
  ),
  phone_numbers: Schema.optionalKey(
    Schema.Array(PhoneNumberInfoSchema).annotate({
      description: 'Phone numbers associated with this WhatsApp Business Account',
    }),
  ),
})
  .annotate({ description: 'WhatsApp Business Account assigned to a user' })
  .annotate({ identifier: 'AssignedWhatsAppBusinessAccount' })

export type AssignedWhatsAppBusinessAccount = Schema.Schema.Type<
  typeof AssignedWhatsAppBusinessAccountSchema
>

export const PhoneNumberInfo1Schema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Phone number ID', jsonSchemaExamples: ['1234567890'] }),
  ),
  display_phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Formatted phone number for display',
      jsonSchemaExamples: ['+1 (555) 123-4567'],
    }),
  ),
  verified_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Verified business name for this phone number',
      jsonSchemaExamples: ['Business Name'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['CONNECTED', 'DISCONNECTED', 'MIGRATED', 'PENDING', 'DELETED']).annotate({
      description: 'Status of the phone number',
      jsonSchemaExamples: ['CONNECTED'],
    }),
  ),
})
  .annotate({ description: 'Phone number information for WhatsApp Business Account' })
  .annotate({ identifier: 'PhoneNumberInfo_1' })

export type PhoneNumberInfo1 = Schema.Schema.Type<typeof PhoneNumberInfo1Schema>

export const AssignedAccountsResponseSchema = Schema.Struct({
  data: Schema.Array(AssignedWhatsAppBusinessAccountSchema).annotate({
    description: 'List of assigned WhatsApp Business Accounts',
  }),
  paging: Schema.optionalKey(PagingInfoSchema),
})
  .annotate({ description: 'Response containing assigned WhatsApp Business Accounts' })
  .annotate({ identifier: 'AssignedAccountsResponse' })

export type AssignedAccountsResponse = Schema.Schema.Type<typeof AssignedAccountsResponseSchema>

export const PagingInfo1Schema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({ description: 'Cursor for the previous page' }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({ description: 'Cursor for the next page' }),
      ),
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for the next page of results' }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for the previous page of results' }),
  ),
})
  .annotate({ description: 'Pagination information for the response' })
  .annotate({ identifier: 'PagingInfo_1' })

export type PagingInfo1 = Schema.Schema.Type<typeof PagingInfo1Schema>

export const WhatsAppAccountNumberStatusSchema = Schema.Literals([
  'CONNECTED',
  'DISCONNECTED',
  'UNVERIFIED',
  'PENDING',
  'FLAGGED',
  'RESTRICTED',
])
  .annotate({
    description: 'Current status of the WhatsApp Account Number',
    jsonSchemaExamples: ['CONNECTED'],
  })
  .annotate({ identifier: 'WhatsAppAccountNumberStatus' })

export type WhatsAppAccountNumberStatus = Schema.Schema.Type<
  typeof WhatsAppAccountNumberStatusSchema
>

export const WhatsAppPhoneNumberQualityRatingSchema = Schema.Literals([
  'GREEN',
  'YELLOW',
  'RED',
  'NA',
])
  .annotate({
    description: 'Quality rating based on message delivery and user feedback',
    jsonSchemaExamples: ['GREEN'],
  })
  .annotate({ identifier: 'WhatsAppPhoneNumberQualityRating' })

export type WhatsAppPhoneNumberQualityRating = Schema.Schema.Type<
  typeof WhatsAppPhoneNumberQualityRatingSchema
>

export const WhatsAppCodeVerificationStatusSchema = Schema.Literals(['VERIFIED', 'UNVERIFIED'])
  .annotate({
    description: 'Two-step verification status for the phone number',
    jsonSchemaExamples: ['VERIFIED'],
  })
  .annotate({ identifier: 'WhatsAppCodeVerificationStatus' })

export type WhatsAppCodeVerificationStatus = Schema.Schema.Type<
  typeof WhatsAppCodeVerificationStatusSchema
>

export const WhatsAppDisplayNameStatusSchema = Schema.Literals([
  'APPROVED',
  'AVAILABLE_WITHOUT_REVIEW',
  'DECLINED',
  'EXPIRED',
  'PENDING_REVIEW',
  'NONE',
])
  .annotate({
    description: 'Status of the display name associated with the phone number',
    jsonSchemaExamples: ['AVAILABLE_WITHOUT_REVIEW'],
  })
  .annotate({ identifier: 'WhatsAppDisplayNameStatus' })

export type WhatsAppDisplayNameStatus = Schema.Schema.Type<typeof WhatsAppDisplayNameStatusSchema>

export const WhatsAppBusinessSandboxEligibilitySchema = Schema.Literals(['LIVE', 'SANDBOX'])
  .annotate({
    description: 'Account mode indicating sandbox or live environment',
    jsonSchemaExamples: ['LIVE'],
  })
  .annotate({ identifier: 'WhatsAppBusinessSandboxEligibility' })

export type WhatsAppBusinessSandboxEligibility = Schema.Schema.Type<
  typeof WhatsAppBusinessSandboxEligibilitySchema
>

export const WhatsAppAccountNumberSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the WhatsApp Account Number',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  display_phone_number: Schema.String.annotate({
    description: 'Phone number in international format for display purposes',
    jsonSchemaExamples: ['+1 631-555-5555'],
  }),
  verified_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Business name verified for this phone number',
      jsonSchemaExamples: ["Jasper's Market"],
    }),
  ),
  status: WhatsAppAccountNumberStatusSchema,
  quality_rating: Schema.optionalKey(WhatsAppPhoneNumberQualityRatingSchema),
  country_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ISO 3166-1 alpha-2 country code',
      jsonSchemaExamples: ['US'],
    }),
  ),
  country_dial_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country dialing code', jsonSchemaExamples: ['1'] }),
  ),
  code_verification_status: Schema.optionalKey(WhatsAppCodeVerificationStatusSchema),
  name_status: Schema.optionalKey(WhatsAppDisplayNameStatusSchema),
  messaging_limit_tier: Schema.optionalKey(
    Schema.Literals([
      'TIER_50',
      'TIER_250',
      'TIER_1K',
      'TIER_10K',
      'TIER_100K',
      'TIER_UNLIMITED',
    ]).annotate({
      description: 'Current messaging limit tier for the account number',
      jsonSchemaExamples: ['TIER_1K'],
    }),
  ),
  account_mode: Schema.optionalKey(WhatsAppBusinessSandboxEligibilitySchema),
  certificate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Business certificate information for the account number',
      jsonSchemaExamples: ['certificate_data_placeholder'],
    }),
  ),
  is_official_business_account: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this is an official business account',
      jsonSchemaExamples: [false],
    }),
  ),
})
  .annotate({ description: 'WhatsApp Account Number details and configuration' })
  .annotate({ identifier: 'WhatsAppAccountNumber' })

export type WhatsAppAccountNumber = Schema.Schema.Type<typeof WhatsAppAccountNumberSchema>

export const BusinessNodeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the business',
      jsonSchemaExamples: ['9876543210987654'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the business',
      jsonSchemaExamples: ['Example Business Inc'],
    }),
  ),
})
  .annotate({ description: 'Business entity associated with the user' })
  .annotate({ identifier: 'BusinessNode' })

export type BusinessNode = Schema.Schema.Type<typeof BusinessNodeSchema>

export const AssignedUserTypeSchema = Schema.Literals([
  'BUSINESS_USER',
  'SYSTEM_USER',
  'PERSONAL_USER',
])
  .annotate({ description: 'Type of user assignment', jsonSchemaExamples: ['BUSINESS_USER'] })
  .annotate({ identifier: 'AssignedUserType' })

export type AssignedUserType = Schema.Schema.Type<typeof AssignedUserTypeSchema>

export const AssignedUserSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the assigned user',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  name: Schema.String.annotate({
    description: 'Display name of the assigned user',
    jsonSchemaExamples: ['John Smith'],
  }),
  business: Schema.optionalKey(BusinessNodeSchema),
  user_type: Schema.optionalKey(AssignedUserTypeSchema),
})
  .annotate({ description: 'User assigned to WhatsApp Business Account with permissions' })
  .annotate({ identifier: 'AssignedUser' })

export type AssignedUser = Schema.Schema.Type<typeof AssignedUserSchema>

export const AssignedUsersSummarySchema = Schema.Struct({
  total_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of assigned users',
      jsonSchemaExamples: [25],
    }),
  ),
})
  .annotate({ description: 'Summary information about assigned users' })
  .annotate({ identifier: 'AssignedUsersSummary' })

export type AssignedUsersSummary = Schema.Schema.Type<typeof AssignedUsersSummarySchema>

export const AssignedUsersResponseSchema = Schema.Struct({
  data: Schema.Array(AssignedUserSchema).annotate({ description: 'Array of assigned users' }),
  paging: Schema.optionalKey(CursorPagingSchema),
  summary: Schema.optionalKey(AssignedUsersSummarySchema),
})
  .annotate({ description: 'Response containing list of assigned users with pagination' })
  .annotate({ identifier: 'AssignedUsersResponse' })

export type AssignedUsersResponse = Schema.Schema.Type<typeof AssignedUsersResponseSchema>

export const CursorPaging6Schema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the start of the page of data',
          jsonSchemaExamples: ['QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVVhF'],
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the end of the page of data',
          jsonSchemaExamples: ['QVFIUjJ5M2wwdmtONVFHbDZAMVQ4OGJBQUFBQQ'],
        }),
      ),
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Graph API endpoint for the next page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890123456/assigned_users?access_token=YOUR_SYSTEM_USER_ACCESS_TOKEN&limit=25&after=QVFIUjJ5M2wwdmtONVFHbDZAMVQ4OGJBQUFBQQ',
      ],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Graph API endpoint for the previous page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890123456/assigned_users?access_token=YOUR_SYSTEM_USER_ACCESS_TOKEN&limit=25&before=QVFIUmx1WTBpMGpJWXprYzVYaVhabW9PVVhF',
      ],
    }),
  ),
})
  .annotate({ description: 'Cursor-based pagination information' })
  .annotate({ identifier: 'CursorPaging_6' })

export type CursorPaging6 = Schema.Schema.Type<typeof CursorPaging6Schema>

export const SuccessResponse1Schema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the operation was successful',
    jsonSchemaExamples: [true],
  }),
})
  .annotate({ description: 'Standard success response for write operations' })
  .annotate({ identifier: 'SuccessResponse_1' })

export type SuccessResponse1 = Schema.Schema.Type<typeof SuccessResponse1Schema>

export const BotCommandSchema = Schema.Struct({
  command_name: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9_]+$/),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ).annotate({
    description: 'Name of the bot command (without leading slash)',
    jsonSchemaExamples: ['help'],
  }),
  command_description: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ).annotate({
    description: 'Description of what the command does',
    jsonSchemaExamples: ['Get help with your order'],
  }),
})
  .annotate({ description: 'Bot command configuration for automated responses' })
  .annotate({ identifier: 'BotCommand' })

export type BotCommand = Schema.Schema.Type<typeof BotCommandSchema>

export const ConversationalAutomationRequestSchema = Schema.Struct({
  enable_welcome_message: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Whether to enable welcome messages for new conversations',
    jsonSchemaExamples: [true],
  }),
  prompts: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'Individual conversation prompt text',
      jsonSchemaExamples: ['How can I help you today?'],
    }),
  )
    .check(Schema.isMaxLength(3))
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description:
        'List of conversation prompts (ice breakers) to help guide customer interactions',
      jsonSchemaExamples: [
        [
          'How can I help you today?',
          'What product are you interested in?',
          'Do you need support?',
        ],
      ],
    }),
  commands: Schema.Array(BotCommandSchema)
    .check(Schema.isMaxLength(30))
    .pipe(Schema.withDecodingDefault(Effect.succeed([])))
    .annotate({
      description: 'List of bot commands for automated responses',
      jsonSchemaExamples: [
        [
          { command_name: 'help', command_description: 'Get help with your order' },
          { command_name: 'status', command_description: 'Check your order status' },
        ],
      ],
    }),
})
  .annotate({ description: 'Request payload for configuring conversational automation settings' })
  .annotate({ identifier: 'ConversationalAutomationRequest' })

export type ConversationalAutomationRequest = Schema.Schema.Type<
  typeof ConversationalAutomationRequestSchema
>

export const ConversationalAutomationResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the automation configuration was successful',
    jsonSchemaExamples: [true],
  }),
})
  .annotate({ description: 'Response after successfully configuring conversational automation' })
  .annotate({ identifier: 'ConversationalAutomationResponse' })

export type ConversationalAutomationResponse = Schema.Schema.Type<
  typeof ConversationalAutomationResponseSchema
>

export const BusinessRequestStatusSchema = Schema.Literals([
  'APPROVE',
  'DECLINE',
  'IN_PROGRESS',
  'EXPIRED',
  'PENDING',
  'CANCELED',
  'INVALID',
])
  .annotate({
    description: 'Current status of the business request',
    jsonSchemaExamples: ['IN_PROGRESS'],
  })
  .annotate({ identifier: 'BusinessRequestStatus' })

export type BusinessRequestStatus = Schema.Schema.Type<typeof BusinessRequestStatusSchema>

export const BusinessOwnedObjectOnBehalfOfRequestSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the on-behalf request',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  status: BusinessRequestStatusSchema,
  business_owned_object: Schema.String.annotate({
    description: 'ID of the business owned object (WhatsApp Business Account) for this request',
    jsonSchemaExamples: ['9876543210987654'],
  }),
  receiving_business: Schema.optionalKey(BusinessNodeSchema),
  requesting_business: Schema.optionalKey(BusinessNodeSchema),
})
  .annotate({ description: 'On-behalf request details for business owned objects' })
  .annotate({ identifier: 'BusinessOwnedObjectOnBehalfOfRequest' })

export type BusinessOwnedObjectOnBehalfOfRequest = Schema.Schema.Type<
  typeof BusinessOwnedObjectOnBehalfOfRequestSchema
>

export const BusinessNode1Schema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the business',
      jsonSchemaExamples: ['5678901234567890'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the business',
      jsonSchemaExamples: ['Example Business Inc'],
    }),
  ),
})
  .annotate({ description: 'Business entity information' })
  .annotate({ identifier: 'BusinessNode_1' })

export type BusinessNode1 = Schema.Schema.Type<typeof BusinessNode1Schema>

export const PaginationInfo2Schema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the start of the page',
          jsonSchemaExamples: ['CURSOR_BEFORE_PLACEHOLDER'],
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the end of the page',
          jsonSchemaExamples: ['CURSOR_AFTER_PLACEHOLDER'],
        }),
      ),
    }),
  ),
  paging: Schema.optionalKey(
    Schema.Struct({
      previous: Schema.optionalKey(
        Schema.String.annotate({
          description: 'URL for the previous page of results',
          jsonSchemaExamples: [
            'https://graph.facebook.com/v23.0/1234567890123456/in_progress_onbehalf_request?before=CURSOR_BEFORE_PLACEHOLDER',
          ],
        }),
      ),
      next: Schema.optionalKey(
        Schema.String.annotate({
          description: 'URL for the next page of results',
          jsonSchemaExamples: [
            'https://graph.facebook.com/v23.0/1234567890123456/in_progress_onbehalf_request?after=CURSOR_AFTER_PLACEHOLDER',
          ],
        }),
      ),
    }),
  ),
})
  .annotate({ description: 'Pagination information for cursor-based pagination' })
  .annotate({ identifier: 'PaginationInfo_2' })

export type PaginationInfo2 = Schema.Schema.Type<typeof PaginationInfo2Schema>

export const InProgressOnBehalfRequestResponseSchema = Schema.Struct({
  data: Schema.Array(BusinessOwnedObjectOnBehalfOfRequestSchema).annotate({
    description: 'Array of in-progress on-behalf requests',
  }),
  paging: Schema.optionalKey(PaginationInfoSchema),
})
  .annotate({ description: 'Response containing in-progress on-behalf requests with pagination' })
  .annotate({ identifier: 'InProgressOnBehalfRequestResponse' })

export type InProgressOnBehalfRequestResponse = Schema.Schema.Type<
  typeof InProgressOnBehalfRequestResponseSchema
>

export const OBOMobilityIntentNodeSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the OBO Mobility Intent Node',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  waba: WhatsAppBusinessAccountSchema,
  solution: WhatsAppBusinessSolutionSchema,
  status: Schema.optionalKey(
    Schema.Literals(['PENDING', 'ACTIVE', 'COMPLETED', 'CANCELLED', 'FAILED']).annotate({
      description: 'Current status of the OBO mobility intent',
      jsonSchemaExamples: ['ACTIVE'],
    }),
  ),
  created_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp when the OBO mobility intent was created (ISO 8601 format)',
      jsonSchemaExamples: ['2024-01-15T10:30:00Z'],
    }),
  ),
  updated_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Timestamp when the OBO mobility intent was last updated (ISO 8601 format)',
      jsonSchemaExamples: ['2024-01-15T14:45:00Z'],
    }),
  ),
})
  .annotate({ description: 'WhatsApp Business Account OBO Mobility Intent Node' })
  .annotate({ identifier: 'OBOMobilityIntentNode' })

export type OBOMobilityIntentNode = Schema.Schema.Type<typeof OBOMobilityIntentNodeSchema>

export const WhatsAppBusinessAccount2Schema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'WhatsApp Business Account ID',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  name: Schema.String.annotate({
    description: 'Business account name',
    jsonSchemaExamples: ['My Business Account'],
  }),
  status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'INACTIVE', 'PENDING']).annotate({
      description: 'Current status of the business account',
      jsonSchemaExamples: ['ACTIVE'],
    }),
  ),
})
  .annotate({ description: 'WhatsApp Business Account information' })
  .annotate({ identifier: 'WhatsAppBusinessAccount_2' })

export type WhatsAppBusinessAccount2 = Schema.Schema.Type<typeof WhatsAppBusinessAccount2Schema>

export const WhatsAppBusinessSolution3Schema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Solution ID',
    jsonSchemaExamples: ['2345678901234567'],
  }),
  name: Schema.String.annotate({
    description: 'Solution name',
    jsonSchemaExamples: ['My Business Solution'],
  }),
  partner_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Partner ID associated with the solution',
      jsonSchemaExamples: ['3456789012345678'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['ACTIVE', 'INACTIVE', 'PENDING']).annotate({
      description: 'Current status of the solution',
      jsonSchemaExamples: ['ACTIVE'],
    }),
  ),
})
  .annotate({ description: 'WhatsApp Business Solution information' })
  .annotate({ identifier: 'WhatsAppBusinessSolution_3' })

export type WhatsAppBusinessSolution3 = Schema.Schema.Type<typeof WhatsAppBusinessSolution3Schema>

export const MobilityIntentTypeSchema = Schema.Literals([
  'INITIATE_TRANSFER',
  'CONFIRM_TRANSFER',
  'CANCEL_TRANSFER',
  'REQUEST_HANDOVER',
  'APPROVE_HANDOVER',
  'REJECT_HANDOVER',
])
  .annotate({
    description: 'Type of mobility intent operation',
    jsonSchemaExamples: ['INITIATE_TRANSFER'],
  })
  .annotate({ identifier: 'MobilityIntentType' })

export type MobilityIntentType = Schema.Schema.Type<typeof MobilityIntentTypeSchema>

export const OBOMobilityIntentRequestSchema = Schema.Struct({
  solution_id: Schema.String.annotate({
    description: 'Unique identifier for the WhatsApp Business Solution',
    jsonSchemaExamples: ['2345678901234567'],
  }),
  intent_type: MobilityIntentTypeSchema,
  target_solution_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Target solution ID for mobility operations (required for transfers)',
      jsonSchemaExamples: ['3456789012345678'],
    }),
  ),
  mobility_reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description: 'Reason for the mobility intent',
      jsonSchemaExamples: ['Transferring account management to new solution provider'],
    }),
  ),
  scheduled_execution_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Scheduled time for mobility execution (ISO 8601 format)',
      jsonSchemaExamples: ['2024-12-01T10:00:00Z'],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Additional metadata for the mobility operation',
      jsonSchemaExamples: [
        {
          partner_approval_id: 'approval_123456',
          business_justification: 'Business restructuring',
        },
      ],
    }),
  ),
})
  .annotate({ description: 'Request payload for OBO mobility intent operations' })
  .annotate({ identifier: 'OBOMobilityIntentRequest' })

export type OBOMobilityIntentRequest = Schema.Schema.Type<typeof OBOMobilityIntentRequestSchema>

export const OBOMobilityIntentResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates if the mobility intent operation was successful',
    jsonSchemaExamples: [true],
  }),
  mobility_intent_id: Schema.String.annotate({
    description: 'Unique identifier for the mobility intent request',
    jsonSchemaExamples: ['obo_mobility_123456789'],
  }),
  status: Schema.optionalKey(
    Schema.Literals([
      'PENDING',
      'APPROVED',
      'REJECTED',
      'SCHEDULED',
      'IN_PROGRESS',
      'COMPLETED',
      'FAILED',
    ]).annotate({
      description: 'Current status of the mobility intent',
      jsonSchemaExamples: ['PENDING'],
    }),
  ),
  estimated_completion_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Estimated completion time for the mobility operation (ISO 8601 format)',
      jsonSchemaExamples: ['2024-12-01T12:00:00Z'],
    }),
  ),
  approval_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if additional approval is required for the operation',
      jsonSchemaExamples: [true],
    }),
  ),
  next_steps: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of next steps required to complete the mobility operation',
      jsonSchemaExamples: [['Await partner approval', 'Confirm transfer details']],
    }),
  ),
})
  .annotate({ description: 'Response for OBO mobility intent operations' })
  .annotate({ identifier: 'OBOMobilityIntentResponse' })

export type OBOMobilityIntentResponse = Schema.Schema.Type<typeof OBOMobilityIntentResponseSchema>

export const WhatsAppPhoneNumberStatusSchema = Schema.Literals([
  'PENDING',
  'LINKED',
  'UNLINKED',
  'DELETED',
  'MIGRATED',
  'BANNED',
  'RESTRICTED',
])
  .annotate({
    description: 'Current status of the phone number in the WhatsApp Business Account',
    jsonSchemaExamples: ['PENDING'],
  })
  .annotate({ identifier: 'WhatsAppPhoneNumberStatus' })

export type WhatsAppPhoneNumberStatus = Schema.Schema.Type<typeof WhatsAppPhoneNumberStatusSchema>

export const WhatsAppBusinessUnifiedCertStatusSchema = Schema.Literals([
  'APPROVED',
  'NAME_PENDING_REVIEW',
  'NAME_NOT_APPROVED',
  'ACCOUNT_REVIEW_NOT_STARTED',
  'LIMITED_ACCESS',
])
  .annotate({
    description: 'Unified certification status combining business and name verification',
    jsonSchemaExamples: ['APPROVED'],
  })
  .annotate({ identifier: 'WhatsAppBusinessUnifiedCertStatus' })

export type WhatsAppBusinessUnifiedCertStatus = Schema.Schema.Type<
  typeof WhatsAppBusinessUnifiedCertStatusSchema
>

export const WhatsAppBusinessAccountHostPlatformSchema = Schema.Literals([
  'CLOUD_API',
  'ON_PREMISE',
  'NOT_APPLICABLE',
])
  .annotate({
    description: 'Platform hosting the WhatsApp Business Account',
    jsonSchemaExamples: ['CLOUD_API'],
  })
  .annotate({ identifier: 'WhatsAppBusinessAccountHostPlatform' })

export type WhatsAppBusinessAccountHostPlatform = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountHostPlatformSchema
>

export const WhatsAppBusinessAccountPhoneNumberSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the phone number status record',
    jsonSchemaExamples: ['1906385232743451'],
  }),
  display_phone_number: Schema.String.annotate({
    description: 'Phone number in international format for display purposes',
    jsonSchemaExamples: ['+1 631-555-5555'],
  }),
  verified_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Business name verified for this phone number',
      jsonSchemaExamples: ["Jasper's Market"],
    }),
  ),
  status: WhatsAppPhoneNumberStatusSchema,
  quality_rating: Schema.optionalKey(WhatsAppPhoneNumberQualityRatingSchema),
  country_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ISO 3166-1 alpha-2 country code',
      jsonSchemaExamples: ['US'],
    }),
  ),
  country_dial_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country dialing code', jsonSchemaExamples: ['1'] }),
  ),
  code_verification_status: Schema.optionalKey(WhatsAppCodeVerificationStatusSchema),
  unified_cert_status: Schema.optionalKey(WhatsAppBusinessUnifiedCertStatusSchema),
  account_mode: Schema.optionalKey(WhatsAppBusinessSandboxEligibilitySchema),
  host_platform: Schema.optionalKey(WhatsAppBusinessAccountHostPlatformSchema),
  messaging_limit_tier: Schema.optionalKey(
    Schema.Literals([
      'TIER_50',
      'TIER_250',
      'TIER_1K',
      'TIER_10K',
      'TIER_100K',
      'TIER_UNLIMITED',
    ]).annotate({
      description: 'Current messaging limit tier for the phone number',
      jsonSchemaExamples: ['TIER_1K'],
    }),
  ),
  is_official_business_account: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether this is an official business account',
      jsonSchemaExamples: [true],
    }),
  ),
  username: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'WhatsApp username for the business account (if available)',
      jsonSchemaExamples: ['business_username'],
    }),
  ),
})
  .annotate({
    description: 'WhatsApp Business Account phone number details and status information',
  })
  .annotate({ identifier: 'WhatsAppBusinessAccountPhoneNumber' })

export type WhatsAppBusinessAccountPhoneNumber = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountPhoneNumberSchema
>

export const WhatsAppPhoneNumberQualityRating1Schema = Schema.Literals([
  'GREEN',
  'YELLOW',
  'RED',
  'UNKNOWN',
])
  .annotate({
    description: 'Quality rating for the phone number based on messaging patterns',
    jsonSchemaExamples: ['GREEN'],
  })
  .annotate({ identifier: 'WhatsAppPhoneNumberQualityRating_1' })

export type WhatsAppPhoneNumberQualityRating1 = Schema.Schema.Type<
  typeof WhatsAppPhoneNumberQualityRating1Schema
>

export const WhatsAppCodeVerificationStatus1Schema = Schema.Literals(['VERIFIED', 'NOT_VERIFIED'])
  .annotate({
    description: 'Status of phone number verification code',
    jsonSchemaExamples: ['NOT_VERIFIED'],
  })
  .annotate({ identifier: 'WhatsAppCodeVerificationStatus_1' })

export type WhatsAppCodeVerificationStatus1 = Schema.Schema.Type<
  typeof WhatsAppCodeVerificationStatus1Schema
>

export const WhatsAppBusinessSandboxEligibility1Schema = Schema.Literals(['LIVE', 'SANDBOX'])
  .annotate({
    description: 'Account mode indicating sandbox or live environment eligibility',
    jsonSchemaExamples: ['LIVE'],
  })
  .annotate({ identifier: 'WhatsAppBusinessSandboxEligibility_1' })

export type WhatsAppBusinessSandboxEligibility1 = Schema.Schema.Type<
  typeof WhatsAppBusinessSandboxEligibility1Schema
>

export const WhatsAppBusinessAccountPhoneNumbersConnectionSchema = Schema.Struct({
  data: Schema.Array(WhatsAppBusinessAccountPhoneNumberSchema).annotate({
    description: 'Array of phone number records',
  }),
  paging: Schema.optionalKey(CursorPagingSchema),
})
  .annotate({ description: 'Paginated collection of WhatsApp Business Account phone numbers' })
  .annotate({ identifier: 'WhatsAppBusinessAccountPhoneNumbersConnection' })

export type WhatsAppBusinessAccountPhoneNumbersConnection = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountPhoneNumbersConnectionSchema
>

export const CursorPaging7Schema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({ description: 'Cursor pointing to the start of the page' }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({ description: 'Cursor pointing to the end of the page' }),
      ),
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for the previous page of results' }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for the next page of results' }),
  ),
})
  .annotate({ description: 'Cursor-based pagination information' })
  .annotate({ identifier: 'CursorPaging_7' })

export type CursorPaging7 = Schema.Schema.Type<typeof CursorPaging7Schema>

export const PhoneNumberCreateRequestSchema = Schema.Struct({
  phone_number: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{6,14}$/)).annotate({
    description: 'Phone number in E.164 format without the + prefix',
    jsonSchemaExamples: ['16315551000'],
  }),
  verified_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 2, {
      expected: 'a string of at least 2 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 75, {
      expected: 'a string of at most 75 characters',
    }),
  ).annotate({
    description: 'Business name to be verified for this phone number',
    jsonSchemaExamples: ['My Business Name'],
  }),
  cc: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]{1,3}$/)).annotate({
      description: 'Country code for the phone number',
      jsonSchemaExamples: ['1'],
    }),
  ),
  migrate_phone_number: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Whether this is a phone number migration from on-premises' }),
  preverified_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pre-verified phone number ID for BSP scenarios',
      jsonSchemaExamples: ['preverified_12345'],
    }),
  ),
})
  .annotate({ description: 'Request payload for creating a new phone number registration' })
  .annotate({ identifier: 'PhoneNumberCreateRequest' })

export type PhoneNumberCreateRequest = Schema.Schema.Type<typeof PhoneNumberCreateRequestSchema>

export const PhoneNumberCreateResponseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the created phone number status record',
    jsonSchemaExamples: ['1906385232743451'],
  }),
})
  .annotate({ description: 'Response after successfully creating a phone number registration' })
  .annotate({ identifier: 'PhoneNumberCreateResponse' })

export type PhoneNumberCreateResponse = Schema.Schema.Type<typeof PhoneNumberCreateResponseSchema>

export const WhatsAppScheduleStatusSchema = Schema.Literals([
  'ACTIVE',
  'INACTIVE',
  'PAUSED',
  'EXPIRED',
  'DRAFT',
])
  .annotate({ description: 'Current status of the schedule', jsonSchemaExamples: ['ACTIVE'] })
  .annotate({ identifier: 'WhatsAppScheduleStatus' })

export type WhatsAppScheduleStatus = Schema.Schema.Type<typeof WhatsAppScheduleStatusSchema>

export const WhatsAppScheduleTypeSchema = Schema.Literals([
  'BUSINESS_HOURS',
  'AUTOMATED_RESPONSE',
  'MESSAGE_CAMPAIGN',
  'MAINTENANCE_WINDOW',
  'CUSTOM',
])
  .annotate({
    description: 'Type of schedule configuration',
    jsonSchemaExamples: ['BUSINESS_HOURS'],
  })
  .annotate({ identifier: 'WhatsAppScheduleType' })

export type WhatsAppScheduleType = Schema.Schema.Type<typeof WhatsAppScheduleTypeSchema>

export const DayOfWeekSchema = Schema.Literals([
  'MONDAY',
  'TUESDAY',
  'WEDNESDAY',
  'THURSDAY',
  'FRIDAY',
  'SATURDAY',
  'SUNDAY',
])
  .annotate({ description: 'Day of the week', jsonSchemaExamples: ['MONDAY'] })
  .annotate({ identifier: 'DayOfWeek' })

export type DayOfWeek = Schema.Schema.Type<typeof DayOfWeekSchema>

export const RecurrencePatternSchema = Schema.Struct({
  frequency: Schema.optionalKey(
    Schema.Literals(['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY']).annotate({
      jsonSchemaExamples: ['WEEKLY'],
    }),
  ),
  interval: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Interval between recurrences',
      jsonSchemaExamples: [1],
    }),
  ),
  end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'End date for the recurrence pattern',
      jsonSchemaExamples: ['2024-12-31'],
    }),
  ),
})
  .annotate({ description: 'Pattern for recurring schedules' })
  .annotate({ identifier: 'RecurrencePattern' })

export type RecurrencePattern = Schema.Schema.Type<typeof RecurrencePatternSchema>

export const WhatsAppBusinessAccountScheduleSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the schedule',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the schedule',
    jsonSchemaExamples: ['Daily Business Hours Schedule'],
  }),
  status: WhatsAppScheduleStatusSchema,
  schedule_type: WhatsAppScheduleTypeSchema,
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description: 'Optional description of the schedule purpose',
      jsonSchemaExamples: ['Automated responses during business hours'],
    }),
  ),
  start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      ),
    ).annotate({
      description: 'Schedule start time in HH:MM format',
      jsonSchemaExamples: ['09:00'],
    }),
  ),
  end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      ),
    ).annotate({ description: 'Schedule end time in HH:MM format', jsonSchemaExamples: ['17:00'] }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timezone identifier for the schedule',
      jsonSchemaExamples: ['America/New_York'],
    }),
  ),
  days_of_week: Schema.optionalKey(
    Schema.Array(DayOfWeekSchema).annotate({
      description: 'Days of the week when the schedule is active',
      jsonSchemaExamples: [['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']],
    }),
  ),
  created_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'ISO 8601 timestamp when the schedule was created',
      jsonSchemaExamples: ['2024-01-15T10:30:00Z'],
    }),
  ),
  updated_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'ISO 8601 timestamp when the schedule was last updated',
      jsonSchemaExamples: ['2024-01-20T14:45:00Z'],
    }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the schedule is currently active',
      jsonSchemaExamples: [true],
    }),
  ),
  recurrence_pattern: Schema.optionalKey(RecurrencePatternSchema),
})
  .annotate({ description: 'WhatsApp Business Account schedule configuration and details' })
  .annotate({ identifier: 'WhatsAppBusinessAccountSchedule' })

export type WhatsAppBusinessAccountSchedule = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountScheduleSchema
>

export const WhatsAppBusinessAccountSchedulesConnectionSchema = Schema.Struct({
  data: Schema.Array(WhatsAppBusinessAccountScheduleSchema).annotate({
    description: 'Array of schedule records',
  }),
  paging: Schema.optionalKey(CursorPagingSchema),
})
  .annotate({ description: 'Paginated collection of WhatsApp Business Account schedules' })
  .annotate({ identifier: 'WhatsAppBusinessAccountSchedulesConnection' })

export type WhatsAppBusinessAccountSchedulesConnection = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountSchedulesConnectionSchema
>

export const CursorPaging8Schema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({ description: 'Cursor pointing to the start of the page' }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({ description: 'Cursor pointing to the end of the page' }),
      ),
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for the previous page of results' }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL for the next page of results' }),
  ),
})
  .annotate({ description: 'Cursor-based pagination information' })
  .annotate({ identifier: 'CursorPaging_8' })

export type CursorPaging8 = Schema.Schema.Type<typeof CursorPaging8Schema>

export const ScheduleCreateRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description: 'Human-readable name for the schedule',
    jsonSchemaExamples: ['Business Hours Schedule'],
  }),
  schedule_type: WhatsAppScheduleTypeSchema,
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description: 'Optional description of the schedule purpose',
      jsonSchemaExamples: ['Automated responses during business hours'],
    }),
  ),
  start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
    ),
  ).annotate({ description: 'Schedule start time in HH:MM format', jsonSchemaExamples: ['09:00'] }),
  end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
    ),
  ).annotate({ description: 'Schedule end time in HH:MM format', jsonSchemaExamples: ['17:00'] }),
  timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))).annotate({
    description: 'Timezone identifier for the schedule',
    jsonSchemaExamples: ['America/New_York'],
  }),
  days_of_week: Schema.optionalKey(
    Schema.Array(DayOfWeekSchema).annotate({
      description: 'Days of the week when the schedule is active',
      jsonSchemaExamples: [['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']],
    }),
  ),
  is_active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether the schedule should be active upon creation',
  }),
  recurrence_pattern: Schema.optionalKey(RecurrencePatternSchema),
})
  .annotate({ description: 'Request payload for creating a new schedule' })
  .annotate({ identifier: 'ScheduleCreateRequest' })

export type ScheduleCreateRequest = Schema.Schema.Type<typeof ScheduleCreateRequestSchema>

export const ScheduleCreateResponseSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the created schedule',
    jsonSchemaExamples: ['1234567890123456'],
  }),
})
  .annotate({ description: 'Response after successfully creating a schedule' })
  .annotate({ identifier: 'ScheduleCreateResponse' })

export type ScheduleCreateResponse = Schema.Schema.Type<typeof ScheduleCreateResponseSchema>

export const SetOBOMobilityIntentRequestSchema = Schema.Struct({
  waba_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'WhatsApp Business Account ID for which to set OBO mobility intent',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  solution_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'Unique identifier for the Multi-Partner Solution',
      jsonSchemaExamples: ['2345678901234567'],
    }),
  ),
  app_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'Application ID requesting OBO mobility intent',
      jsonSchemaExamples: ['3456789012345678'],
    }),
  ),
  actor_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'Actor ID performing the OBO mobility intent operation',
      jsonSchemaExamples: ['4567890123456789'],
    }),
  ),
  client_mutation_id: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Client-provided mutation identifier for request tracking',
      jsonSchemaExamples: ['obo_mobility_intent_mutation_123'],
    }),
  ),
})
  .annotate({ description: 'Request payload for setting OBO mobility intent' })
  .annotate({ identifier: 'SetOBOMobilityIntentRequest' })

export type SetOBOMobilityIntentRequest = Schema.Schema.Type<
  typeof SetOBOMobilityIntentRequestSchema
>

export const SetOBOMobilityIntentResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates if the OBO mobility intent was set successfully',
    jsonSchemaExamples: [true],
  }),
  intent_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the created OBO mobility intent',
      jsonSchemaExamples: ['obo_intent_987654321'],
    }),
  ),
  client_mutation_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Client-provided mutation identifier echoed back',
      jsonSchemaExamples: ['obo_mobility_intent_mutation_123'],
    }),
  ),
  error_msg: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Error message if the operation failed',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ description: 'Response for setting OBO mobility intent' })
  .annotate({ identifier: 'SetOBOMobilityIntentResponse' })

export type SetOBOMobilityIntentResponse = Schema.Schema.Type<
  typeof SetOBOMobilityIntentResponseSchema
>

export const SolutionMigrationIntentSchema = Schema.Literals([
  'INITIATE_MIGRATION',
  'CANCEL_MIGRATION',
  'CONFIRM_MIGRATION',
  'SCHEDULE_MIGRATION',
])
  .annotate({
    description: 'Intent for solution migration',
    jsonSchemaExamples: ['INITIATE_MIGRATION'],
  })
  .annotate({ identifier: 'SolutionMigrationIntent' })

export type SolutionMigrationIntent = Schema.Schema.Type<typeof SolutionMigrationIntentSchema>

export const SetSolutionMigrationIntentRequestSchema = Schema.Struct({
  solution_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
    description: 'Unique identifier for the Multi-Partner Solution',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  migration_intent: SolutionMigrationIntentSchema,
  target_solution_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
      description: 'Target solution ID for migration (required for certain migration intents)',
      jsonSchemaExamples: ['2345678901234567'],
    }),
  ),
  migration_reason: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({
      description: 'Reason for the migration intent',
      jsonSchemaExamples: ['Migrating to new solution provider for enhanced features'],
    }),
  ),
  scheduled_migration_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Scheduled time for migration execution (ISO 8601 format)',
      jsonSchemaExamples: ['2024-12-01T10:00:00Z'],
    }),
  ),
})
  .annotate({ description: 'Request payload for setting solution migration intent' })
  .annotate({ identifier: 'SetSolutionMigrationIntentRequest' })

export type SetSolutionMigrationIntentRequest = Schema.Schema.Type<
  typeof SetSolutionMigrationIntentRequestSchema
>

export const SetSolutionMigrationIntentResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates if the migration intent was set successfully',
    jsonSchemaExamples: [true],
  }),
  migration_intent_id: Schema.String.annotate({
    description: 'Unique identifier for the migration intent request',
    jsonSchemaExamples: ['migration_intent_123456789'],
  }),
  status: Schema.optionalKey(
    Schema.Literals(['PENDING', 'APPROVED', 'REJECTED', 'SCHEDULED']).annotate({
      description: 'Current status of the migration intent',
      jsonSchemaExamples: ['PENDING'],
    }),
  ),
  estimated_completion_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Estimated completion time for the migration (ISO 8601 format)',
      jsonSchemaExamples: ['2024-12-01T12:00:00Z'],
    }),
  ),
})
  .annotate({ description: 'Response for setting solution migration intent' })
  .annotate({ identifier: 'SetSolutionMigrationIntentResponse' })

export type SetSolutionMigrationIntentResponse = Schema.Schema.Type<
  typeof SetSolutionMigrationIntentResponseSchema
>

export const SolutionsListSchema = Schema.Struct({
  data: Schema.Array(WhatsAppBusinessSolutionSchema).annotate({
    description: 'Array of Multi-Partner Solutions associated with the WABA',
  }),
  paging: Schema.optionalKey(PagingSchema),
})
  .annotate({ description: 'Paginated list of Multi-Partner Solutions' })
  .annotate({ identifier: 'SolutionsList' })

export type SolutionsList = Schema.Schema.Type<typeof SolutionsListSchema>

export const Paging1Schema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the start of the page of data that has been returned',
          jsonSchemaExamples: ['FAKE_CURSOR_BEFORE_123ABC'],
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the end of the page of data that has been returned',
          jsonSchemaExamples: ['FAKE_CURSOR_AFTER_456DEF'],
        }),
      ),
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Graph API endpoint URL for the previous page of data',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890/solutions?limit=25&before=FAKE_CURSOR_BEFORE_123ABC',
      ],
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Graph API endpoint URL for the next page of data',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890/solutions?limit=25&after=FAKE_CURSOR_AFTER_456DEF',
      ],
    }),
  ),
})
  .annotate({ description: 'Pagination information for cursor-based pagination' })
  .annotate({ identifier: 'Paging_1' })

export type Paging1 = Schema.Schema.Type<typeof Paging1Schema>

export const GraphAPIError12Schema = Schema.Struct({
  error: Schema.Struct({
    message: Schema.String.annotate({
      description: 'Human-readable error message',
      jsonSchemaExamples: ['Invalid parameter'],
    }),
    type: Schema.String.annotate({
      description: 'Error category type',
      jsonSchemaExamples: ['OAuthException'],
    }),
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Numeric error code',
      jsonSchemaExamples: [100],
    }),
    error_subcode: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'More specific error subcode when available',
        jsonSchemaExamples: [33],
      }),
    ),
    fbtrace_id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Unique identifier for debugging and support requests with Meta',
        jsonSchemaExamples: ['FAKE_TRACE_ID_123ABC456DEF'],
      }),
    ),
    is_transient: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Indicates whether this error is temporary and the request should be retried',
        jsonSchemaExamples: [false],
      }),
    ),
    error_user_title: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error title for display purposes',
        jsonSchemaExamples: ['Permission Denied'],
      }),
    ),
    error_user_msg: Schema.optionalKey(
      Schema.String.annotate({
        description: 'User-friendly error message for display purposes',
        jsonSchemaExamples: ["Your app doesn't have permission to access this resource"],
      }),
    ),
  }),
})
  .annotate({ description: 'Standard Graph API error response' })
  .annotate({ identifier: 'GraphAPIError_12' })

export type GraphAPIError12 = Schema.Schema.Type<typeof GraphAPIError12Schema>

export const WhatsAppBusinessApiData1Schema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the subscribed application',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  name: Schema.String.annotate({
    description: 'Name of the subscribed application',
    jsonSchemaExamples: ['Business Messaging App'],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL link to the application',
      jsonSchemaExamples: ['https://www.facebook.com/games/?app_id=1234567890123456'],
    }),
  ),
})
  .annotate({ description: 'Application subscription data for WhatsApp Business Account' })
  .annotate({ identifier: 'WhatsAppBusinessApiData_1' })

export type WhatsAppBusinessApiData1 = Schema.Schema.Type<typeof WhatsAppBusinessApiData1Schema>

export const SubscribedApp1Schema = Schema.Struct({
  whatsapp_business_api_data: WhatsAppBusinessApiDataSchema,
  override_callback_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom webhook callback URL for this subscription',
      jsonSchemaExamples: ['https://your-webhook-endpoint.com/webhook'],
    }),
  ),
})
  .annotate({ description: 'Subscribed application details' })
  .annotate({ identifier: 'SubscribedApp_1' })

export type SubscribedApp1 = Schema.Schema.Type<typeof SubscribedApp1Schema>

export const SubscribedAppsResponseSchema = Schema.Struct({
  data: Schema.Array(SubscribedAppSchema).annotate({
    description: 'Array of subscribed applications',
  }),
})
  .annotate({ description: 'Response containing list of subscribed applications' })
  .annotate({ identifier: 'SubscribedAppsResponse' })

export type SubscribedAppsResponse = Schema.Schema.Type<typeof SubscribedAppsResponseSchema>

export const SubscriptionRequestSchema = Schema.Struct({
  override_callback_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom webhook callback URL to override app default',
      jsonSchemaExamples: ['https://your-webhook-endpoint.com/webhook'],
    }),
  ),
  verify_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Verification token for webhook security',
      jsonSchemaExamples: ['YOUR_VERIFY_TOKEN_PLACEHOLDER'],
    }),
  ),
})
  .annotate({ description: 'Request body for subscribing to WABA webhooks' })
  .annotate({ identifier: 'SubscriptionRequest' })

export type SubscriptionRequest = Schema.Schema.Type<typeof SubscriptionRequestSchema>

export const SubscriptionResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({
    description: 'Indicates whether the subscription operation was successful',
    jsonSchemaExamples: [true],
  }),
  data: Schema.optionalKey(
    Schema.Array(SubscribedAppSchema).annotate({
      description: 'Array containing subscription details',
    }),
  ),
})
  .annotate({ description: 'Response after successful subscription operation' })
  .annotate({ identifier: 'SubscriptionResponse' })

export type SubscriptionResponse = Schema.Schema.Type<typeof SubscriptionResponseSchema>

export const ActivityTypeSchema = Schema.Literals([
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
  .annotate({
    description: 'Type of activity performed on the WhatsApp Business Account',
    jsonSchemaExamples: ['PHONE_NUMBER_VERIFIED'],
  })
  .annotate({ identifier: 'ActivityType' })

export type ActivityType = Schema.Schema.Type<typeof ActivityTypeSchema>

export const ActorTypeSchema = Schema.Literals([
  'USER',
  'SYSTEM',
  'API',
  'ADMIN',
  'AUTOMATED_PROCESS',
])
  .annotate({
    description: 'Type of entity that performed the activity',
    jsonSchemaExamples: ['USER'],
  })
  .annotate({ identifier: 'ActorType' })

export type ActorType = Schema.Schema.Type<typeof ActorTypeSchema>

export const WhatsAppBusinessAccountActivitySchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the activity record',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  activity_type: ActivityTypeSchema,
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'ISO 8601 timestamp when the activity occurred',
    jsonSchemaExamples: ['2023-10-15T14:30:00Z'],
  }),
  actor_type: ActorTypeSchema,
  actor_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ID of the user or system that performed the activity',
      jsonSchemaExamples: ['9876543210987654'],
    }),
  ),
  actor_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the user or system that performed the activity',
      jsonSchemaExamples: ['John Smith'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable description of the activity',
      jsonSchemaExamples: ['Phone number configuration updated'],
    }),
  ),
  details: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Additional structured details about the activity',
      jsonSchemaExamples: [
        { phone_number: '+1234567890', previous_status: 'UNVERIFIED', new_status: 'VERIFIED' },
      ],
    }),
  ),
  ip_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IP address from which the activity was performed (when available)',
      jsonSchemaExamples: ['192.168.1.100'],
    }),
  ),
  user_agent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'User agent string from the client that performed the activity',
      jsonSchemaExamples: ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'],
    }),
  ),
})
  .annotate({ description: 'WhatsApp Business Account activity record' })
  .annotate({ identifier: 'WhatsAppBusinessAccountActivity' })

export type WhatsAppBusinessAccountActivity = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountActivitySchema
>

export const ActivityListSchema = Schema.Struct({
  data: Schema.Array(WhatsAppBusinessAccountActivitySchema).annotate({
    description: 'Array of activity records',
  }),
  paging: Schema.optionalKey(PagingSchema),
})
  .annotate({ description: 'Paginated list of WhatsApp Business Account activities' })
  .annotate({ identifier: 'ActivityList' })

export type ActivityList = Schema.Schema.Type<typeof ActivityListSchema>

export const Paging2Schema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the start of the page of data',
          jsonSchemaExamples: ['MTAxNTExOTQ1MjAwNzI5NDE='],
        }),
      ),
      after: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Cursor pointing to the end of the page of data',
          jsonSchemaExamples: ['NDMyNzQyODI3OTQw'],
        }),
      ),
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Graph API endpoint URL for the previous page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890/activities?limit=25&before=MTAxNTExOTQ1MjAwNzI5NDE=',
      ],
    }),
  ),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Graph API endpoint URL for the next page of results',
      jsonSchemaExamples: [
        'https://graph.facebook.com/v23.0/1234567890/activities?limit=25&after=NDMyNzQyODI3OTQw',
      ],
    }),
  ),
})
  .annotate({ description: 'Pagination information for activity results' })
  .annotate({ identifier: 'Paging_2' })

export type Paging2 = Schema.Schema.Type<typeof Paging2Schema>

export const WhatsAppBusinessAccountReviewStatusSchema = Schema.Literals([
  'PENDING',
  'APPROVED',
  'REJECTED',
  'LIMIT_REACHED',
])
  .annotate({
    description: 'Review status of the WhatsApp Business Account',
    jsonSchemaExamples: ['APPROVED'],
  })
  .annotate({ identifier: 'WhatsAppBusinessAccountReviewStatus' })

export type WhatsAppBusinessAccountReviewStatus = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountReviewStatusSchema
>

export const WhatsAppBusinessAccountVerificationStatusSchema = Schema.Literals([
  'VERIFIED',
  'UNVERIFIED',
  'PENDING',
])
  .annotate({
    description: 'Business verification status of the WhatsApp Business Account',
    jsonSchemaExamples: ['VERIFIED'],
  })
  .annotate({ identifier: 'WhatsAppBusinessAccountVerificationStatus' })

export type WhatsAppBusinessAccountVerificationStatus = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountVerificationStatusSchema
>

export const WhatsAppBusinessAccountOwnershipTypeSchema = Schema.Literals([
  'SELF_OWNED',
  'CLIENT_OWNED',
  'AGENCY_OWNED',
])
  .annotate({
    description: 'Ownership type of the WhatsApp Business Account',
    jsonSchemaExamples: ['SELF_OWNED'],
  })
  .annotate({ identifier: 'WhatsAppBusinessAccountOwnershipType' })

export type WhatsAppBusinessAccountOwnershipType = Schema.Schema.Type<
  typeof WhatsAppBusinessAccountOwnershipTypeSchema
>

export const WhatsAppBusinessAccount3Schema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the WhatsApp Business Account',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({
    description: 'Human-readable name of the WhatsApp Business Account',
    jsonSchemaExamples: ['My Business WhatsApp Account'],
  }),
  timezone_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timezone identifier for the WhatsApp Business Account',
      jsonSchemaExamples: ['1'],
    }),
  ),
  message_template_namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message template namespace for the WhatsApp Business Account',
      jsonSchemaExamples: ['ba30dd89_2ebd_41e4_b805_f2c05ae04cc9'],
    }),
  ),
  account_review_status: Schema.optionalKey(WhatsAppBusinessAccountReviewStatusSchema),
  business_verification_status: Schema.optionalKey(WhatsAppBusinessAccountVerificationStatusSchema),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country code for the WhatsApp Business Account',
      jsonSchemaExamples: ['US'],
    }),
  ),
  ownership_type: Schema.optionalKey(WhatsAppBusinessAccountOwnershipTypeSchema),
  primary_business_location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Primary business location for the WhatsApp Business Account',
      jsonSchemaExamples: ['US'],
    }),
  ),
})
  .annotate({ description: 'WhatsApp Business Account details and configuration' })
  .annotate({ identifier: 'WhatsAppBusinessAccount_3' })

export type WhatsAppBusinessAccount3 = Schema.Schema.Type<typeof WhatsAppBusinessAccount3Schema>

export const WhatsAppBusinessBotCommandSchema = Schema.Struct({
  command_name: Schema.String.annotate({
    description: 'Name of the bot command',
    jsonSchemaExamples: ['help'],
  }),
  command_description: Schema.String.annotate({
    description: 'Description of what the command does',
    jsonSchemaExamples: ['Display available commands and help information'],
  }),
})
  .annotate({ description: 'Bot command configuration with name and description' })
  .annotate({ identifier: 'WhatsAppBusinessBotCommand' })

export type WhatsAppBusinessBotCommand = Schema.Schema.Type<typeof WhatsAppBusinessBotCommandSchema>

export const WhatsAppBusinessBotSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the WhatsApp Business Bot',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  prompts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of bot prompts and automated responses',
      jsonSchemaExamples: [['Welcome to our service!', 'How can I help you today?']],
    }),
  ),
  commands: Schema.optionalKey(
    Schema.Array(WhatsAppBusinessBotCommandSchema).annotate({
      description: 'List of available bot commands and their descriptions',
    }),
  ),
  enable_welcome_message: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the welcome message is enabled for this bot',
      jsonSchemaExamples: [true],
    }),
  ),
})
  .annotate({ description: 'WhatsApp Business Bot configuration and details' })
  .annotate({ identifier: 'WhatsAppBusinessBot' })

export type WhatsAppBusinessBot = Schema.Schema.Type<typeof WhatsAppBusinessBotSchema>

export const WhatsAppBusinessProfileNodeSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the WhatsApp Business Profile',
    jsonSchemaExamples: ['1234567890123456'],
  }),
  account_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 75, {
        expected: 'a string of at most 75 characters',
      }),
    ).annotate({
      description: 'Name of the business account',
      jsonSchemaExamples: ['E-commerce Business Account'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description: 'Business description text',
      jsonSchemaExamples: ['Leading e-commerce platform for quality products'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description: 'Contact email address of the business',
      jsonSchemaExamples: ['contact@business-example.com'],
    }),
  ),
  about: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 139, {
        expected: 'a string of at most 139 characters',
      }),
    ).annotate({
      description: 'About section text for the business profile',
      jsonSchemaExamples: ['Quality products delivered worldwide'],
    }),
  ),
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description: 'Physical address of the business',
      jsonSchemaExamples: ['123 Business Street, Commerce City, CC 12345'],
    }),
  ),
  vertical: Schema.optionalKey(WhatsAppBusinessVerticalSchema),
  websites: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['https://www.business-example.com'] }),
    )
      .check(Schema.isMaxLength(2))
      .annotate({
        description: 'List of website URLs associated with the business',
        jsonSchemaExamples: [
          ['https://www.business-example.com', 'https://shop.business-example.com'],
        ],
      }),
  ),
  profile_picture_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL of the business profile picture',
      jsonSchemaExamples: ['https://pps.whatsapp.net/v/profile-picture-url'],
    }),
  ),
  profile_picture_handle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Handle of the profile picture for upload operations',
      jsonSchemaExamples: [
        '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
      ],
    }),
  ),
  messaging_product: Schema.optionalKey(
    Schema.Literal('whatsapp').annotate({
      description: 'The messaging service used',
      jsonSchemaExamples: ['whatsapp'],
    }),
  ),
})
  .annotate({ description: 'WhatsApp Business Profile node details and configuration' })
  .annotate({ identifier: 'WhatsAppBusinessProfileNode' })

export type WhatsAppBusinessProfileNode = Schema.Schema.Type<
  typeof WhatsAppBusinessProfileNodeSchema
>

export const WhatsAppBusinessProfileUpdateRequest1Schema = Schema.Struct({
  messaging_product: Schema.Literal('whatsapp').annotate({
    description: 'The messaging service used for the request',
    jsonSchemaExamples: ['whatsapp'],
  }),
  account_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 75, {
        expected: 'a string of at most 75 characters',
      }),
    ).annotate({
      description: 'Name of the business account',
      jsonSchemaExamples: ['Updated Business Account'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description: 'Business description text',
      jsonSchemaExamples: ['Updated business description'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description: 'Contact email address of the business',
      jsonSchemaExamples: ['updated@business-example.com'],
    }),
  ),
  about: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 139, {
        expected: 'a string of at most 139 characters',
      }),
    ).annotate({
      description: 'About section text for the business profile',
      jsonSchemaExamples: ['Updated about text'],
    }),
  ),
  address: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ).annotate({
      description: 'Physical address of the business',
      jsonSchemaExamples: ['456 Updated Street, New City, NC 54321'],
    }),
  ),
  vertical: Schema.optionalKey(WhatsAppBusinessVerticalSchema),
  websites: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['https://www.updated-business.com'] }),
    )
      .check(Schema.isMaxLength(2))
      .annotate({
        description: 'List of website URLs associated with the business',
        jsonSchemaExamples: [
          ['https://www.updated-business.com', 'https://shop.updated-business.com'],
        ],
      }),
  ),
  profile_picture_handle: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Handle of the profile picture generated from Resumable Upload API',
      jsonSchemaExamples: [
        '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
      ],
    }),
  ),
})
  .annotate({ description: 'Request payload for updating WhatsApp Business Profile information' })
  .annotate({ identifier: 'WhatsAppBusinessProfileUpdateRequest_1' })

export type WhatsAppBusinessProfileUpdateRequest1 = Schema.Schema.Type<
  typeof WhatsAppBusinessProfileUpdateRequest1Schema
>

export const WhatsAppBusinessProfileUpdateResponse1Schema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'WhatsApp Business Profile ID that was updated',
      jsonSchemaExamples: ['1234567890123456'],
    }),
  ),
  success: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the update was successful',
      jsonSchemaExamples: [true],
    }),
  ),
})
  .annotate({ description: 'Response from updating WhatsApp Business Profile' })
  .annotate({ identifier: 'WhatsAppBusinessProfileUpdateResponse_1' })

export type WhatsAppBusinessProfileUpdateResponse1 = Schema.Schema.Type<
  typeof WhatsAppBusinessProfileUpdateResponse1Schema
>

export const WhatsAppBusinessVertical1Schema = Schema.Literals([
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
  .annotate({
    description: 'Industry vertical classification for the business',
    jsonSchemaExamples: ['RETAIL'],
  })
  .annotate({ identifier: 'WhatsAppBusinessVertical_1' })

export type WhatsAppBusinessVertical1 = Schema.Schema.Type<typeof WhatsAppBusinessVertical1Schema>

export const MetadataSchema = Schema.Struct({
  display_phone_number: Schema.String.annotate({
    description: 'Business display phone number.',
    jsonSchemaExamples: ['15550783881'],
  }),
  phone_number_id: Schema.String.annotate({
    description: 'Business phone number ID.',
    jsonSchemaExamples: ['106540352242922'],
  }),
}).annotate({ identifier: 'Metadata' })

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const ContactProfileSchema = Schema.Struct({
  profile: Schema.Struct({
    name: Schema.String.annotate({
      description: "WhatsApp user's name as it appears in their profile in the WhatsApp client.",
      jsonSchemaExamples: ['Sheena Nelson'],
    }),
  }),
  wa_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "WhatsApp user ID. Note that a WhatsApp user's ID and phone number may not always match.",
      jsonSchemaExamples: ['16505551234'],
    }),
  ),
}).annotate({ identifier: 'ContactProfile' })

export type ContactProfile = Schema.Schema.Type<typeof ContactProfileSchema>

export const ContactSharingMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('contacts').annotate({ jsonSchemaExamples: ['contacts'] }),
    contacts: Schema.Array(ContactObjectSchema).annotate({
      description:
        'Array of contact objects. Many contact object properties may be omitted if the WhatsApp user chooses not to share them, or their device prevents them from being shared.',
    }),
  }).annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ContactSharingMessage' })

export type ContactSharingMessage = Schema.Schema.Type<typeof ContactSharingMessageSchema>

export const UnsupportedMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.Literals(['unsupported', 'unknown']).annotate({
      jsonSchemaExamples: ['unsupported'],
    }),
    errors: Schema.Array(ErrorObjectSchema),
  }).annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'UnsupportedMessage' })

export type UnsupportedMessage = Schema.Schema.Type<typeof UnsupportedMessageSchema>

export const ButtonMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('button').annotate({ jsonSchemaExamples: ['button'] }),
    context: Schema.Struct({
      from: Schema.String.annotate({
        description: 'Business display phone number.',
        jsonSchemaExamples: ['15550783881'],
      }),
      id: Schema.String.annotate({
        description:
          'WhatsApp message ID of the message containing the button the WhatsApp user tapped.',
        jsonSchemaExamples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBJFNjk2OTMwNEZCQjhGMzUyQUYA'],
      }),
    }),
    button: Schema.Struct({
      payload: Schema.String.annotate({
        description: 'Quick-reply button payload.',
        jsonSchemaExamples: ['Unsubscribe'],
      }),
      text: Schema.String.annotate({
        description: 'Quick-reply button label text.',
        jsonSchemaExamples: ['Unsubscribe'],
      }),
    }),
  }).annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ButtonMessage' })

export type ButtonMessage = Schema.Schema.Type<typeof ButtonMessageSchema>

export const InteractiveMessageReplySchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('interactive').annotate({ jsonSchemaExamples: ['interactive'] }),
    context: Schema.Struct({
      from: Schema.String.annotate({
        description: 'Business display phone number.',
        jsonSchemaExamples: ['15550783881'],
      }),
      id: Schema.String.annotate({
        description:
          'WhatsApp message ID of the message containing the interactive component the user tapped.',
        jsonSchemaExamples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBJGMzEyNzhENTZDMzNGODlDRDgA'],
      }),
    }),
    interactive: Schema.Struct({
      type: Schema.Literals(['list_reply', 'button_reply']).annotate({
        description: 'Type of interactive reply (list_reply or button_reply).',
        jsonSchemaExamples: ['list_reply'],
      }),
    }),
  }).annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'InteractiveMessageReply' })

export type InteractiveMessageReply = Schema.Schema.Type<typeof InteractiveMessageReplySchema>

export const OrderMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('order').annotate({ jsonSchemaExamples: ['order'] }),
    order: Schema.Struct({
      catalog_id: Schema.String.annotate({
        description: 'Product catalog ID.',
        jsonSchemaExamples: ['194836987003835'],
      }),
      text: Schema.String.annotate({ description: 'Empty string.', jsonSchemaExamples: [''] }),
      product_items: Schema.Array(
        Schema.Struct({
          product_retailer_id: Schema.String.annotate({
            description: 'Product ID.',
            jsonSchemaExamples: ['di9ozbzfi4'],
          }),
          quantity: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Product quantity.',
            jsonSchemaExamples: [2],
          }),
          item_price: Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ).annotate({ description: 'Individual product price.', jsonSchemaExamples: [30] }),
          currency: Schema.String.annotate({
            description: 'Catalog currency code.',
            jsonSchemaExamples: ['USD'],
          }),
        }),
      ),
    }),
  }).annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'OrderMessage' })

export type OrderMessage = Schema.Schema.Type<typeof OrderMessageSchema>

export const IncomingMessageSchema = Schema.Union([
  (() => {
    const M0 = TextMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('text') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ReactionMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('reaction') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = AudioMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('audio') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = DocumentMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('document') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ImageMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('image') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = StickerMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('sticker') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = VideoMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('video') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = LocationMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('location') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ContactSharingMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('contacts') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UnsupportedMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literals(['unsupported', 'unknown']) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ButtonMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('button') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = InteractiveMessageReplySchema
    const M1 = Schema.Struct({ type: Schema.Literal('interactive') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = OrderMessageSchema
    const M1 = Schema.Struct({ type: Schema.Literal('order') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ identifier: 'IncomingMessage' })

export type IncomingMessage = Schema.Schema.Type<typeof IncomingMessageSchema>

export const IncomingMessageValueGeneralSchema = Schema.Struct({
  messaging_product: Schema.String.annotate({
    description: "Always 'whatsapp'.",
    jsonSchemaExamples: ['whatsapp'],
  }),
  metadata: MetadataSchema,
  contacts: Schema.Array(ContactProfileSchema).annotate({
    description:
      'Array of contact profiles for the sender. Included for all non-system incoming messages.',
  }),
  messages: Schema.Array(IncomingMessageSchema).annotate({
    description: "Array of message objects. The structure varies based on the 'type' property.",
  }),
}).annotate({ identifier: 'IncomingMessageValueGeneral' })

export type IncomingMessageValueGeneral = Schema.Schema.Type<
  typeof IncomingMessageValueGeneralSchema
>

export const SystemMessageSchema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('system').annotate({ jsonSchemaExamples: ['system'] }),
    system: Schema.Struct({
      body: Schema.String.annotate({
        description: 'Description of the system change (e.g., user changed number).',
        jsonSchemaExamples: ['User Sheena Nelson changed from 16505551234 to 12195555358'],
      }),
      wa_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The user's WhatsApp ID. On user_changed_number messages this is the new phone number. Omitted when the user has no phone number visible to the business.",
          jsonSchemaExamples: ['12195555358'],
        }),
      ),
      type: Schema.Literals(['user_changed_number', 'user_changed_user_id']).annotate({
        description:
          "Type of system message. user_changed_number reports a change to the user's phone number and carries the new number. user_changed_user_id reports a change to the user's business-scoped user ID, with no phone number included.",
        jsonSchemaExamples: ['user_changed_number'],
      }),
      user_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The user's current business-scoped user ID (BSUID). Omitted when business-scoped user IDs are not enabled for the business.",
          jsonSchemaExamples: ['US.13491208655302741918'],
        }),
      ),
      parent_user_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The user's current business-scoped user ID (BSUID) scoped to the parent business portfolio. Omitted when the business is not onboarded to parent-scoped IDs.",
          jsonSchemaExamples: ['US.ENT.506847293015824'],
        }),
      ),
      previous_user_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The business-scoped user ID (BSUID) the user had before the change. Omitted when the previous BSUID is unavailable.',
          jsonSchemaExamples: ['US.10230984751029384756'],
        }),
      ),
      previous_parent_user_id: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The parent-scoped business-scoped user ID (BSUID) the user had before the change. Omitted when the previous parent BSUID is unavailable.',
          jsonSchemaExamples: ['US.ENT.918273645500112'],
        }),
      ),
    }),
  }).annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SystemMessage' })

export type SystemMessage = Schema.Schema.Type<typeof SystemMessageSchema>

export const IncomingMessageValueSystemSchema = Schema.Struct({
  messaging_product: Schema.String.annotate({
    description: "Always 'whatsapp'.",
    jsonSchemaExamples: ['whatsapp'],
  }),
  metadata: MetadataSchema,
  messages: Schema.Array(SystemMessageSchema).annotate({
    description: "Array containing only 'system' message objects.",
  }),
}).annotate({ identifier: 'IncomingMessageValueSystem' })

export type IncomingMessageValueSystem = Schema.Schema.Type<typeof IncomingMessageValueSystemSchema>

export const ConversationOriginSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ConversationOrigin' })

export type ConversationOrigin = Schema.Schema.Type<typeof ConversationOriginSchema>

export const ConversationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  expiration_timestamp: Schema.optionalKey(Schema.String),
  origin: Schema.optionalKey(ConversationOriginSchema),
}).annotate({ identifier: 'Conversation' })

export type Conversation = Schema.Schema.Type<typeof ConversationSchema>

export const PricingSchema = Schema.Struct({
  billable: Schema.optionalKey(Schema.Boolean),
  pricing_model: Schema.optionalKey(Schema.Literals(['CBP', 'PMP'])),
  category: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Pricing' })

export type Pricing = Schema.Schema.Type<typeof PricingSchema>

export const ErrorDataSchema = Schema.Struct({
  details: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ErrorData' })

export type ErrorData = Schema.Schema.Type<typeof ErrorDataSchema>

export const StatusErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  error_data: Schema.optionalKey(ErrorDataSchema),
  href: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'StatusError' })

export type StatusError = Schema.Schema.Type<typeof StatusErrorSchema>

export const StatusesSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique WhatsApp message ID the status is associated with.',
  }),
  status: Schema.Literals(['sent', 'delivered', 'read', 'failed']),
  timestamp: Schema.String,
  recipient_id: Schema.String.annotate({ description: 'Recipeint phone number.' }),
  group_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Group ID if the message was sent to a group.' }),
  ),
  conversation: Schema.optionalKey(ConversationSchema),
  pricing: Schema.optionalKey(PricingSchema),
  errors: Schema.optionalKey(Schema.Array(StatusErrorSchema)),
}).annotate({ identifier: 'Statuses' })

export type Statuses = Schema.Schema.Type<typeof StatusesSchema>

export const StatusMessageValueSchema = Schema.Struct({
  messaging_product: Schema.String.annotate({
    description: "Always 'whatsapp'.",
    jsonSchemaExamples: ['whatsapp'],
  }),
  metadata: MetadataSchema,
  statuses: Schema.Array(StatusesSchema).annotate({ description: 'Array of status objects.' }),
}).annotate({ identifier: 'StatusMessageValue' })

export type StatusMessageValue = Schema.Schema.Type<typeof StatusMessageValueSchema>

export const GroupParticipantSchema = Schema.Struct({
  input: Schema.optionalKey(
    Schema.String.annotate({ description: 'Input phone number or WhatsApp ID' }),
  ),
  wa_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'WhatsApp ID of the participant' }),
  ),
}).annotate({ identifier: 'GroupParticipant' })

export type GroupParticipant = Schema.Schema.Type<typeof GroupParticipantSchema>

export const GroupProfilePictureSchema = Schema.Struct({
  mime_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'MIME type of the profile picture' }),
  ),
  sha256: Schema.optionalKey(
    Schema.String.annotate({ description: 'SHA256 hash of the profile picture' }),
  ),
}).annotate({ identifier: 'GroupProfilePicture' })

export type GroupProfilePicture = Schema.Schema.Type<typeof GroupProfilePictureSchema>

export const GroupsSchema = Schema.Struct({
  timestamp: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Unix timestamp of the group event',
  }),
  group_id: Schema.String.annotate({ description: 'Unique identifier for the group' }),
  type: Schema.Literals([
    'group_create',
    'group_delete',
    'group_settings_update',
    'group_add_participants',
    'group_remove_participants',
  ]).annotate({ description: 'Type of group event' }),
  request_id: Schema.String.annotate({ description: 'Unique identifier for the request' }),
  subject: Schema.optionalKey(Schema.String.annotate({ description: 'Group subject/name' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Group description' })),
  added_participants: Schema.optionalKey(
    Schema.Array(GroupParticipantSchema).annotate({
      description: 'List of participants added to the group',
    }),
  ),
  removed_participants: Schema.optionalKey(
    Schema.Array(GroupParticipantSchema).annotate({
      description: 'List of participants removed from the group',
    }),
  ),
  profile_picture: Schema.optionalKey(
    GroupProfilePictureSchema.annotate({ description: 'Group profile picture information' }),
  ),
}).annotate({ identifier: 'Groups' })

export type Groups = Schema.Schema.Type<typeof GroupsSchema>

export const GroupValueSchema = Schema.Struct({
  messaging_product: Schema.String.annotate({
    description: "Always 'whatsapp'.",
    jsonSchemaExamples: ['whatsapp'],
  }),
  metadata: MetadataSchema,
  groups: Schema.Array(GroupsSchema).annotate({ description: 'Array of group objects.' }),
}).annotate({ identifier: 'GroupValue' })

export type GroupValue = Schema.Schema.Type<typeof GroupValueSchema>

export const ChangeSchema = Schema.Struct({
  value: Schema.Union([
    IncomingMessageValueGeneralSchema,
    IncomingMessageValueSystemSchema,
    StatusMessageValueSchema,
    GroupValueSchema,
  ]),
  field: Schema.Literals([
    'messages',
    'group_lifecycle_update',
    'group_settings_update',
    'group_participant_update',
  ]).annotate({
    description:
      'The field indicate to what object is the webhook related:\n- messages: the webhook is related to messages from consumer or status of message sent by business to consumer.\n- group_lifecycle_update: the webhook is related to group creation and deletion.\n- group_settings_update: the webhook is related to group settings update.\n- group_participant_update: the webhook is related to participants joining and leaving the groups.\n',
    jsonSchemaExamples: ['messages'],
  }),
}).annotate({ identifier: 'Change' })

export type Change = Schema.Schema.Type<typeof ChangeSchema>

export const EntrySchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'WhatsApp Business Account ID.',
    jsonSchemaExamples: ['419561257915477'],
  }),
  changes: Schema.Array(ChangeSchema),
}).annotate({ identifier: 'Entry' })

export type Entry = Schema.Schema.Type<typeof EntrySchema>

export const WebhookPayloadSchema = Schema.Struct({
  object: Schema.String.annotate({
    description: "Always 'whatsapp_business_account' for these webhooks.",
    jsonSchemaExamples: ['whatsapp_business_account'],
  }),
  entry: Schema.Array(EntrySchema),
}).annotate({ identifier: 'WebhookPayload' })

export type WebhookPayload = Schema.Schema.Type<typeof WebhookPayloadSchema>

export const BaseMessageProperties1Schema = Schema.Struct({
  from: Schema.String.annotate({
    description:
      "WhatsApp user phone number. Note that a WhatsApp user's phone number and ID may not always match.",
    jsonSchemaExamples: ['16505551234'],
  }),
  id: Schema.String.annotate({
    description: 'Unique WhatsApp message ID.',
    jsonSchemaExamples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTRBNjU5OUFFRTAzODEwMTQ0RgA='],
  }),
  timestamp: Schema.String.annotate({
    description: 'Unix timestamp indicating when the webhook was triggered.',
    jsonSchemaExamples: ['1749416383'],
  }),
}).annotate({ identifier: 'BaseMessageProperties_1' })

export type BaseMessageProperties1 = Schema.Schema.Type<typeof BaseMessageProperties1Schema>

export const ContextObjectSchema = Schema.Struct({
  from: Schema.String.annotate({
    description: 'Business display phone number.',
    jsonSchemaExamples: ['15550783881'],
  }),
  id: Schema.String.annotate({
    description:
      'WhatsApp message ID of the message the user used to access the "Message business" button.',
    jsonSchemaExamples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGA9wcm9kdWN0X2lucXVpcnkA'],
  }),
  referred_product: Schema.Struct({
    catalog_id: Schema.String.annotate({
      description: 'Product catalog ID.',
      jsonSchemaExamples: ['194836987003835'],
    }),
    product_retailer_id: Schema.String.annotate({
      description: 'Product ID.',
      jsonSchemaExamples: ['di9ozbzfi4'],
    }),
  }),
})
  .annotate({ description: 'Only included if message via a "Message business" button.' })
  .annotate({ identifier: 'ContextObject' })

export type ContextObject = Schema.Schema.Type<typeof ContextObjectSchema>

export const ReferralObjectSchema = Schema.Struct({
  source_url: Schema.String.annotate({
    description: 'Ad URL.',
    jsonSchemaExamples: ['https://fb.me/3cr4Wqqkv'],
  }),
  source_id: Schema.String.annotate({
    description: 'Ad ID.',
    jsonSchemaExamples: ['120226305854810726'],
  }),
  source_type: Schema.Literals(['ad', 'post']).annotate({ jsonSchemaExamples: ['ad'] }),
  body: Schema.String.annotate({
    description: 'Ad primary text.',
    jsonSchemaExamples: ['Summer Succulents are here!'],
  }),
  headline: Schema.String.annotate({
    description: 'Ad headline.',
    jsonSchemaExamples: ['Chat with us'],
  }),
  media_type: Schema.Literals(['image', 'video']).annotate({ jsonSchemaExamples: ['image'] }),
  image_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Only included for image media_type.',
      jsonSchemaExamples: ['https://scontent.xx.fbcdn.net/v/t45.1...'],
    }),
  ),
  video_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Only included for video media_type.',
      jsonSchemaExamples: ['https://example.com/video.mp4'],
    }),
  ),
  thumbnail_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Only included for video media_type.',
      jsonSchemaExamples: ['https://example.com/thumbnail.jpg'],
    }),
  ),
  ctwa_clid: Schema.String.annotate({
    description: 'Ad click ID.',
    jsonSchemaExamples: [
      'Aff-n8ZTODiE79d22KtAwQKj9e_mIEOOj27vDVwFjN80dp4_0NiNhEgpGo0AHemvuSoifXaytfTzcchptiErTKCqTrJ5nW1h7IHYeYymGb5K5J5iTROpBhWAGaIAeUzHL50',
    ],
  }),
  welcome_message: Schema.optionalKey(
    Schema.Struct({
      text: Schema.String.annotate({
        description: 'Ad greeting text.',
        jsonSchemaExamples: ['Hi there! Let us know how we can help!'],
      }),
    }),
  ),
})
  .annotate({ description: 'Only included if message via a Click to WhatsApp ad.' })
  .annotate({ identifier: 'ReferralObject' })

export type ReferralObject = Schema.Schema.Type<typeof ReferralObjectSchema>

export const TextMessage2Schema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('text').annotate({ jsonSchemaExamples: ['text'] }),
    text: Schema.Struct({
      body: Schema.String.annotate({
        description: 'Text body of the message.',
        jsonSchemaExamples: ['Does it come in another color?'],
      }),
    }),
    context: Schema.optionalKey(ContextObjectSchema),
    referral: Schema.optionalKey(ReferralObjectSchema),
  }).annotate({
    jsonSchemaExamples: [
      {
        from: '16505551234',
        id: 'wamid.HBgLMTY1MDM4Nzk0MzkVAgASGBQzQTRBNjU5OUFFRTAzODEwMTQ0RgA=',
        timestamp: '1749416383',
        type: 'text',
        text: { body: 'Does it come in another color?' },
      },
    ],
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'TextMessage_2' })

export type TextMessage2 = Schema.Schema.Type<typeof TextMessage2Schema>

export const ReactionMessage1Schema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('reaction').annotate({ jsonSchemaExamples: ['reaction'] }),
    reaction: Schema.Struct({
      message_id: Schema.String.annotate({
        description: 'WhatsApp message ID of the message the WhatsApp user reacted to.',
        jsonSchemaExamples: ['wamid.HBgLMTY1MDM4Nzk0MzkVAgARGBI0RTJEOTc2ODVERUY5RDlGNkYA'],
      }),
      emoji: Schema.String.annotate({
        description: 'Emoji sent by the WhatsApp user as a reaction.',
        jsonSchemaExamples: ['👍'],
      }),
    }),
  }).annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ReactionMessage_1' })

export type ReactionMessage1 = Schema.Schema.Type<typeof ReactionMessage1Schema>

export const MediaMessagePropertiesSchema = Schema.Struct({
  mime_type: Schema.String.annotate({
    description: 'Media asset MIME type.',
    jsonSchemaExamples: ['image/jpeg'],
  }),
  sha256: Schema.String.annotate({
    description: 'Media asset SHA-256 hash.',
    jsonSchemaExamples: ['SfInY0gGKTsJlUWbwxC1k+FAD0FZHvzwfpvO0zX0GUI='],
  }),
  id: Schema.String.annotate({
    description: 'Media asset ID. A GET request on this ID can provide the asset URL.',
    jsonSchemaExamples: ['1003383421387256'],
  }),
}).annotate({ identifier: 'MediaMessageProperties' })

export type MediaMessageProperties = Schema.Schema.Type<typeof MediaMessagePropertiesSchema>

export const AudioMessage1Schema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('audio').annotate({ jsonSchemaExamples: ['audio'] }),
    audio: (() => {
      const M0 = MediaMessagePropertiesSchema
      const M1 = Schema.Struct({
        voice: Schema.Boolean.annotate({
          description:
            'Boolean indicating if audio is a recording made with the WhatsApp client voice recording feature (true) or not (false).',
          jsonSchemaExamples: [true],
        }),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AudioMessage_1' })

export type AudioMessage1 = Schema.Schema.Type<typeof AudioMessage1Schema>

export const DocumentMessage1Schema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('document').annotate({ jsonSchemaExamples: ['document'] }),
    document: (() => {
      const M0 = MediaMessagePropertiesSchema
      const M1 = Schema.Struct({
        filename: Schema.String.annotate({
          description: 'Media asset filename.',
          jsonSchemaExamples: ['receipt.pdf'],
        }),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'DocumentMessage_1' })

export type DocumentMessage1 = Schema.Schema.Type<typeof DocumentMessage1Schema>

export const ImageMessage1Schema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('image').annotate({ jsonSchemaExamples: ['image'] }),
    image: (() => {
      const M0 = MediaMessagePropertiesSchema
      const M1 = Schema.Struct({
        caption: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Media asset caption text.',
            jsonSchemaExamples: ['Taj Mahal'],
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  }).annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'ImageMessage_1' })

export type ImageMessage1 = Schema.Schema.Type<typeof ImageMessage1Schema>

export const StickerMessage1Schema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('sticker').annotate({ jsonSchemaExamples: ['sticker'] }),
    sticker: (() => {
      const M0 = MediaMessagePropertiesSchema
      const M1 = Schema.Struct({
        animated: Schema.Boolean.annotate({
          description: 'Boolean indicating if the sticker is animated (true) or not (false).',
          jsonSchemaExamples: [true],
        }),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'StickerMessage_1' })

export type StickerMessage1 = Schema.Schema.Type<typeof StickerMessage1Schema>

export const VideoMessage1Schema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('video').annotate({ jsonSchemaExamples: ['video'] }),
    video: (() => {
      const M0 = MediaMessagePropertiesSchema
      const M1 = Schema.Struct({
        caption: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Media asset caption text.',
            jsonSchemaExamples: ['My vacation video'],
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'VideoMessage_1' })

export type VideoMessage1 = Schema.Schema.Type<typeof VideoMessage1Schema>

export const LocationMessage1Schema = (() => {
  const M0 = BaseMessagePropertiesSchema
  const M1 = Schema.Struct({
    type: Schema.Literal('location').annotate({ jsonSchemaExamples: ['location'] }),
    location: Schema.Struct({
      address: Schema.String.annotate({
        description: 'Location address.',
        jsonSchemaExamples: ['101 Forest Ave, Palo Alto, CA 94301'],
      }),
      latitude: Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'Location latitude.', jsonSchemaExamples: [37.44221496582] }),
      longitude: Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'Location longitude.', jsonSchemaExamples: [-122.16165924072] }),
      name: Schema.String.annotate({
        description: 'Location name.',
        jsonSchemaExamples: ['Philz Coffee'],
      }),
      url: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Location URL. Usually only included for business locations.',
          jsonSchemaExamples: ['https://philzcoffee.com/'],
        }),
      ),
    }),
  }).annotate({
    jsonSchemaExamples: [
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
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'LocationMessage_1' })

export type LocationMessage1 = Schema.Schema.Type<typeof LocationMessage1Schema>

export const ContactObject1Schema = Schema.Struct({
  addresses: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        city: Schema.optionalKey(
          Schema.String.annotate({
            description: 'City mentioned in the contact address',
            jsonSchemaExamples: ['Menlo Park'],
          }),
        ),
        country: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Country mentioned in the contact address',
            jsonSchemaExamples: ['United States'],
          }),
        ),
        country_code: Schema.optionalKey(
          Schema.String.annotate({
            description: 'ISO country code for the contact address',
            jsonSchemaExamples: ['US'],
          }),
        ),
        state: Schema.optionalKey(
          Schema.String.annotate({
            description: 'State mentioned in the contact address',
            jsonSchemaExamples: ['CA'],
          }),
        ),
        street: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Street mentioned in the contact address',
            jsonSchemaExamples: ['1 Hacker Way'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Type of address, such as home or work',
            jsonSchemaExamples: ['Home'],
          }),
        ),
        zip: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Zip code in the contact address',
            jsonSchemaExamples: ['94025'],
          }),
        ),
      }),
    ),
  ),
  birthday: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({
      description: 'Contact birthday (YYYY-MM-DD).',
      jsonSchemaExamples: ['1999-01-23'],
    }),
  ),
  emails: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        email: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description: 'Email address of the contact',
            jsonSchemaExamples: ['foo@gmail.com'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Type of email, such as personal or work',
            jsonSchemaExamples: ['Personal'],
          }),
        ),
      }),
    ),
  ),
  name: Schema.optionalKey(
    Schema.Struct({
      formatted_name: Schema.String.annotate({
        description: "Contact's formatted name",
        jsonSchemaExamples: ['Barbara J. Johnson'],
      }),
      first_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Contact’s first name',
          jsonSchemaExamples: ['Barbara'],
        }),
      ),
      last_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Contact’s last name',
          jsonSchemaExamples: ['Johnson'],
        }),
      ),
      middle_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Contact’s middle name',
          jsonSchemaExamples: ['Joana'],
        }),
      ),
      suffix: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Contact’s name suffix',
          jsonSchemaExamples: ['Esq.'],
        }),
      ),
      prefix: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Contact’s name prefix',
          jsonSchemaExamples: ['Dr.'],
        }),
      ),
    }),
  ),
  org: Schema.optionalKey(
    Schema.Struct({
      company: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the company where the contact works',
          jsonSchemaExamples: ['Meta Inc'],
        }),
      ),
      department: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Name of the department where the contact works',
          jsonSchemaExamples: ['Engineering'],
        }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description: "Contact's job title",
          jsonSchemaExamples: ['Software Engineer'],
        }),
      ),
    }),
  ),
  phones: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        phone: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Contact’s Phone number',
            jsonSchemaExamples: ['+14125550829'],
          }),
        ),
        wa_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Contact's WhatsApp Number. Note that a WhatsApp user's ID and phone number may not always match.",
            jsonSchemaExamples: ['14125550829'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Type of phone number. For example, cell, mobile, main, iPhone, home, work, etc.',
            jsonSchemaExamples: ['CELL'],
          }),
        ),
      }),
    ),
  ),
  urls: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'Website URL associated with the contact or their company',
            jsonSchemaExamples: ['meta.com'],
          }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Type of website. For example, company, work, personal, Facebook Page, Instagram, etc.',
            jsonSchemaExamples: ['Company'],
          }),
        ),
      }),
    ),
  ),
}).annotate({ identifier: 'ContactObject_1' })

export type ContactObject1 = Schema.Schema.Type<typeof ContactObject1Schema>

export const ErrorObject2Schema = Schema.Struct({
  code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Error code.',
    jsonSchemaExamples: [131051],
  }),
  title: Schema.String.annotate({
    description: 'Error code title.',
    jsonSchemaExamples: ['Message type unknown'],
  }),
  message: Schema.String.annotate({
    description: 'Error code message.',
    jsonSchemaExamples: ['Message type unknown'],
  }),
  error_data: Schema.Struct({
    details: Schema.String.annotate({
      description: 'Error code details.',
      jsonSchemaExamples: ['Message type is currently not supported.'],
    }),
  }),
  href: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Link to error code documentation.',
      jsonSchemaExamples: [
        'https://developers.facebook.com/docs/business-messaging/whatsapp/support/error-codes/',
      ],
    }),
  ),
}).annotate({ identifier: 'ErrorObject_2' })

export type ErrorObject2 = Schema.Schema.Type<typeof ErrorObject2Schema>

export const InteractiveListReplyContentSchema = Schema.Struct({
  list_reply: Schema.Struct({
    id: Schema.String.annotate({
      description: 'Row ID.',
      jsonSchemaExamples: ['priority_express'],
    }),
    title: Schema.String.annotate({
      description: 'Row title.',
      jsonSchemaExamples: ['Priority Mail Express'],
    }),
    description: Schema.String.annotate({
      description: 'Row description.',
      jsonSchemaExamples: ['Next Day to 2 Days'],
    }),
  }),
}).annotate({ identifier: 'InteractiveListReplyContent' })

export type InteractiveListReplyContent = Schema.Schema.Type<
  typeof InteractiveListReplyContentSchema
>

export const InteractiveButtonReplyContentSchema = Schema.Struct({
  button_reply: Schema.Struct({
    id: Schema.String.annotate({
      description: 'Button ID.',
      jsonSchemaExamples: ['cancel-button'],
    }),
    title: Schema.String.annotate({
      description: 'Button label text.',
      jsonSchemaExamples: ['Cancel'],
    }),
  }),
}).annotate({ identifier: 'InteractiveButtonReplyContent' })

export type InteractiveButtonReplyContent = Schema.Schema.Type<
  typeof InteractiveButtonReplyContentSchema
>

export const UserAgentParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(
        /^[a-zA-Z0-9\-_]+\/[0-9]+\.[0-9]+\.[0-9]+(;[a-zA-Z0-9\-=\.]+)?(\s+[a-zA-Z0-9\-_]+\/[0-9\-\.]+)?$/,
      ),
    )
      .pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'),
        ),
      )
      .annotate({ jsonSchemaExamples: ['Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21'] }),
  ),
)
export const ContentTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'application/json',
      'application/x-www-form-urlencoded',
      'multipart/form-data',
    ])
      .pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json')))
      .annotate({ jsonSchemaExamples: ['application/json'] }),
  ),
)
export const AcceptParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('application/json'))).annotate(
      { jsonSchemaExamples: ['application/json'] },
    ),
  ),
)
export const AuthorizationParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^Bearer\s+[A-Za-z0-9\-_.]+.*$/)).annotate({
      jsonSchemaExamples: ['Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...'],
    }),
  ),
)

export const AccessControlAllowOriginHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['*'] })),
)
export const AltSvcHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['h3=":443"; ma=86400'] }),
  ),
)
export const CacheControlHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({
      jsonSchemaExamples: ['private, no-cache, no-store, must-revalidate'],
    }),
  ),
)
export const ConnectionHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['keep-alive'] })),
)
export const ContentLengthHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['25'] })),
)
export const ContentEncodingHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['br'] })),
)
export const DateHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['Fri, 24 Jan 2025 00:48:41 GMT'] }),
  ),
)
export const ETagHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['"eb11a43a8f1e633acc57540de90158ed9ede1eb6"'] }),
  ),
)
export const ExpiresHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['Sat, 01 Jan 2000 00:00:00 GMT'] }),
  ),
)
export const PragmaHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['no-cache'] })),
)
export const StrictTransportSecurityHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['max-age=15552000; preload'] }),
  ),
)
export const VaryHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['Accept-Encoding'] })),
)
export const CrossOriginResourcePolicyHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['cross-origin'] })),
)
export const XFBConnectionQualityHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'EXCELLENT; q=0.9, rtt=7, rtx=0, c=10, mss=1380, tbw=372, tp=-1, tpl=-1, uplat=527, ullat=0',
      ],
    }),
  ),
)
export const XFBDebugHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '52zkUgodnaVRhbBE+3RiGz6TnmjmDEGunwYd+vKSc4synE+Xii//dy6twB/7yKgOJiMUuV0OF248UAZ1qL3v0A==',
      ],
    }),
  ),
)
export const FacebookApiVersionHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['v22.0'] })),
)
export const XBusinessUseCaseUsageHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '{"102290129340398":[{"type":"whatsapp_business_management","call_count":1,"total_cputime":1,"total_time":1,"estimated_time_to_regain_access":0},{"type":"whatsapp","call_count":1,"total_cputime":1,"total_time":1,"estimated_time_to_regain_access":0}]}',
      ],
    }),
  ),
)
export const XAppUsageHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({
      jsonSchemaExamples: ['{"call_count":0,"total_cputime":0,"total_time":0}'],
    }),
  ),
)
export const XFbRequestIdHeaderSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.annotate({ jsonSchemaExamples: ['AGaOBl2yM-g8gdON-dhzl5y'] }),
  ),
)
export const XFbRevHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['1019544279'] })),
)
export const XFbRlafrHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['0'] })),
)
export const XFbTraceIdHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: ['E7riEe9OW2e'] })),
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
      schema: resolver(Schema.toStandardSchemaV1(GetBlockedUsersDataSchema)),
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
      schema: resolver(Schema.toStandardSchemaV1(BlockUsersDataSchema)),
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
      schema: resolver(Schema.toStandardSchemaV1(UnblockUsersDataSchema)),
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
      schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)),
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
