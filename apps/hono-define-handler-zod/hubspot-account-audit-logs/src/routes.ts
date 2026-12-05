import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActingUserSchema = z
  .object({
    userEmail: z
      .string()
      .meta({
        description: 'The email address of the user who performed the action.',
        examples: [null],
      })
      .exactOptional(),
    userId: z.int32().meta({ description: "The user's unique ID.", examples: [null] }),
  })
  .meta({ examples: [null] })

export type ActingUser = z.infer<typeof ActingUserSchema>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token used as a cursor to fetch the next set of results in a paged response.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A URL string that provides a direct link to the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const ForwardPagingSchema = z
  .object({ next: NextPageSchema.exactOptional() })
  .meta({
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  })

export type ForwardPaging = z.infer<typeof ForwardPagingSchema>

export const HydratedCriticalActionSchema = z
  .object({
    actingUser: z
      .string()
      .meta({
        description: 'Email address of the user associated with the activity.',
        examples: [null],
      })
      .exactOptional(),
    countryCode: z
      .string()
      .meta({ description: 'The approximate country code', examples: [null] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the activity took place.', examples: [null] }),
    id: z.string().meta({ description: "The activity's unique ID.", examples: [null] }),
    infoUrl: z
      .string()
      .meta({
        description: 'A link to the URL where the action was taken in the account.',
        examples: [null],
      })
      .exactOptional(),
    ipAddress: z
      .string()
      .meta({ description: 'IP address where the activity originated.', examples: [null] })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description: 'The approximate location where the activity took place.',
        examples: [null],
      })
      .exactOptional(),
    objectId: z
      .string()
      .meta({ description: 'The ID of the affected object.', examples: [null] })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({ description: 'The approximate region code', examples: [null] })
      .exactOptional(),
    type: z
      .enum([
        'ACCEPTANCE_TEST',
        'ACCOUNT_ADDED_TO_MULTI_ACCOUNT_ORGANIZATION',
        'ACCOUNT_REMOVED_FROM_MULTI_ACCOUNT_ORGANIZATION',
        'ADD_ADMIN_PERMISSIONS',
        'ADD_ADMIN_USER',
        'ADD_SINGLE_SIGN_ON',
        'ADD_TWO_FACTOR_AUTHENTICATION',
        'ADD_USER',
        'ADD_WEBHOOK_IN_WORKFLOW',
        'ALLOWED_GEOLOCATIONS_DISABLED',
        'ALLOWED_GEOLOCATIONS_ENABLED',
        'ALLOWED_LOGIN_METHODS_DELETE',
        'ALLOWED_LOGIN_METHODS_UPDATE',
        'ATTACHMENT_LOGGING_DISABLED',
        'ATTACHMENT_LOGGING_ENABLED',
        'AUTOMATED_INACTIVE_USER_DEACTIVATION_DISABLED',
        'AUTOMATED_INACTIVE_USER_DEACTIVATION_ENABLED',
        'BOTS_WEBHOOK_POST',
        'BOTS_WEBHOOK_UPDATE',
        'BOTS_WEBHOOK_VIEWED',
        'BULK_EMAIL_DOMAIN_CHANGE',
        'CHANGE_AD_EVENT_CONSENT_SETTING',
        'CHANGE_AD_EVENT_DATA_SHARING_SETTING',
        'CHANGE_PASSWORD',
        'CHANNEL_SENSITIVE_DATA_DISABLED',
        'CHANNEL_SENSITIVE_DATA_ENABLED',
        'CONTACT_DATA_EXPORT',
        'CONTACT_OWNER_AUTO_ASSIGN_DISABLED',
        'CONTACT_OWNER_AUTO_ASSIGN_ENABLED',
        'DATA_ACCESS_REQUEST_SUBMITTED',
        'DATA_BACKUP_CREATED',
        'DATA_BACKUP_DOWNLOADED',
        'DATA_BACKUP_SCHEDULE_CREATED',
        'DATA_BACKUP_SCHEDULE_DELETED',
        'DATA_BACKUP_SCHEDULE_UPDATED',
        'DATA_RESTORE_COMPLETED',
        'DATA_SHARING_CONNECTION_ADDED',
        'DATA_SHARING_CONNECTION_REMOVED',
        'DATASET_SYNC',
        'DEACTIVATE_USER',
        'DOMAIN_BASED_INVITE_CREATED',
        'DOMAIN_BASED_INVITE_REMOVED',
        'DOMAIN_BASED_INVITES_DISABLED',
        'DOMAIN_BASED_INVITES_ENABLED',
        'EMAIL_LOGGING_SYNC_SET_ALL',
        'EMAIL_LOGGING_SYNC_SET_CONTACTS',
        'EMAIL_LOGGING_SYNC_SET_REPLIES',
        'EMAIL_TRACKING_DISABLED',
        'EMAIL_TRACKING_ENABLED',
        'EXPORT',
        'EXPORT_APPROVAL',
        'EXPORT_DOWNLOAD',
        'EXPORT_USERS',
        'FORM_SUBMISSIONS_EXPORT',
        'GDPR_DELETE',
        'GDPR_TOGGLE_DISABLED',
        'GDPR_TOGGLE_ENABLED',
        'HAPIKEY_CREATE',
        'HAPIKEY_DEACTIVATE',
        'HAPIKEY_VIEW',
        'HUBSPOT_EMPLOYEE_ACCESS_DISABLED',
        'HUBSPOT_EMPLOYEE_ACCESS_ENABLED',
        'IMPERSONATE_USER',
        'IMPORT',
        'INSTALL_INTEGRATION',
        'IP_RESTRICTIONS_DISABLED',
        'IP_RESTRICTIONS_ENABLED',
        'JOINED_PORTAL_VIA_DOMAIN_BASED_INVITE',
        'LEGAL_BASIS_REQUIREMENT_DISABLED',
        'LEGAL_BASIS_REQUIREMENT_ENABLED',
        'LIVE_CHAT_SENSITIVE_DATA_DISABLED',
        'LIVE_CHAT_SENSITIVE_DATA_ENABLED',
        'MANUAL_PASSWORD_RESET_EMAIL_SEND',
        'MANUAL_REGISTRATION_EMAIL_SEND',
        'MARKETING_CONTACTS_APP_SETTINGS_DISABLED',
        'MARKETING_CONTACTS_APP_SETTINGS_ENABLED',
        'MERGE_REVERT',
        'MODIFY_WEBHOOK_IN_WORKFLOW',
        'MULTI_ACCOUNT_REPORTING_CONNECTION_ADDED',
        'MULTI_ACCOUNT_REPORTING_CONNECTION_REMOVED',
        'MULTI_ACCOUNT_WORKFLOWS_CONNECTION_ADDED',
        'MULTI_ACCOUNT_WORKFLOWS_CONNECTION_REMOVED',
        'NEVER_LOG_FOR_PORTAL_ADDITION',
        'NEVER_LOG_FOR_PORTAL_DELETION',
        'NEVER_LOG_FOR_USER_ADDITION',
        'NEVER_LOG_FOR_USER_DELETION',
        'PASSKEY_ADDED',
        'PASSKEY_DELETED',
        'PAYMENT_ACCOUNT_CREATION',
        'PAYMENT_ACCOUNT_INFO_UPDATE',
        'PAYMENT_BANK_ACCOUNT_CHANGE',
        'PAYMENT_ONBOARDING_LINK_SEND',
        'PERSONAL_ACCESS_KEY_CREATE',
        'PERSONAL_ACCESS_KEY_DEACTIVATE',
        'PERSONAL_ACCESS_KEY_ROTATE',
        'PERSONAL_ACCESS_KEY_VIEW',
        'PRIVATE_APP_ACCESS_TOKEN_CREATE',
        'PRIVATE_APP_ACCESS_TOKEN_DEACTIVATE',
        'PRIVATE_APP_ACCESS_TOKEN_ROTATE',
        'PRIVATE_APP_ACCESS_TOKEN_VIEW',
        'PRIVATE_APP_CLIENT_SECRET_VIEW',
        'PRIVATE_APP_CLIENT_SECRET_WRITE',
        'PRIVATE_APP_SCOPE_GROUPS_UPDATE',
        'PRODUCTION_DEPLOYMENT',
        'PROPERTY_HISTORY_REVISION',
        'PUBLIC_APP_CLIENT_SECRET_VIEW',
        'PUBLIC_APP_CLIENT_SECRET_WRITE',
        'REACTIVATE_USER',
        'REMOVE_ADMIN_PERMISSIONS',
        'REMOVE_ADMIN_USER',
        'REMOVE_SINGLE_SIGN_ON',
        'REMOVE_TWO_FACTOR_AUTHENTICATION',
        'REMOVE_USER',
        'REQUIRE_SINGLE_SIGN_ON',
        'RESTRICTED_LIST_ADDED_TO_CONTENT',
        'SANDBOX_CREATION',
        'SANDBOX_DELETION',
        'SANDBOX_SYNC',
        'SANDBOX_SYNC_TO_PRODUCTION',
        'SECRET_ADDED_TO_SERVERLESS_FUNCTION',
        'SENSITIVE_DATA_DISABLED',
        'SENSITIVE_DATA_ENABLED',
        'SEQUENCE_CLONED',
        'SEQUENCE_CREATED',
        'SEQUENCE_ENROLLMENT_INITIATED',
        'SEQUENCE_ENROLLMENT_STATE_CHANGED',
        'SEQUENCE_MODIFIED',
        'SERVICE_KEY_AUTO_ROTATE',
        'SERVICE_KEY_CREATE',
        'SERVICE_KEY_DEACTIVATE',
        'SERVICE_KEY_PERMISSIONS_UPDATE',
        'SERVICE_KEY_REVEAL',
        'SERVICE_KEY_ROTATE',
        'SERVICE_KEY_ROTATION_SCHEDULE_REMOVED',
        'SERVICE_KEY_ROTATION_SCHEDULE_SET',
        'SERVICE_KEY_ROTATION_SCHEDULE_UPDATED',
        'SMTP_TOKEN_CREATED',
        'SMTP_TOKEN_DELETED',
        'SMTP_TOKEN_PASSWORD_RESET',
        'SMTP_TOKEN_RETRIEVED',
        'TEAM_ADDED',
        'TEAM_DELETED',
        'TEAM_USER_ADDED',
        'TEAM_USER_DELETED',
        'TEMPLATE_DELETED',
        'TEMPLATE_MODIFIED',
        'TOUCHLESS_PURCHASE',
        'TWO_FACTOR_PROTECTED_ENDPOINT_BLOCKED',
        'TWO_FACTOR_PROTECTED_ENDPOINT_SUCCEEDED',
        'UNIFIED_RESTORE_UNDO_EXECUTION',
        'UNINSTALL_INTEGRATION',
        'UNREQUIRE_SINGLE_SIGN_ON',
        'WEBHOOK_SETTINGS_UPDATE',
        'WEBHOOK_SUBSCRIPTION_CREATE',
        'WEBHOOK_SUBSCRIPTION_UPDATE',
      ])
      .meta({ description: 'The type of activity.', examples: [null] }),
    userId: z.int32().meta({ description: "The user's unique ID.", examples: [null] }),
  })
  .meta({ examples: [null] })

export type HydratedCriticalAction = z.infer<typeof HydratedCriticalActionSchema>

export const CollectionResponseHydratedCriticalActionForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(HydratedCriticalActionSchema)
      .meta({
        description:
          'An array of hydrated critical actions, each containing detailed information about a specific critical action.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseHydratedCriticalActionForwardPaging = z.infer<
  typeof CollectionResponseHydratedCriticalActionForwardPagingSchema
>

export const PublicApiUserActionEventSchema = z
  .object({
    actingUser: ActingUserSchema,
    action: z.string().meta({ description: 'The type of action taken.', examples: [null] }),
    category: z.string().meta({ description: 'The category of the activity.', examples: [null] }),
    id: z.string().meta({ description: "The login activity's unique ID.", examples: [null] }),
    occurredAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time that the action occurred at.', examples: [null] }),
    subCategory: z
      .string()
      .meta({ description: 'The subcategory of the activity.', examples: [null] })
      .exactOptional(),
    targetObjectId: z
      .string()
      .meta({ description: 'The ID of the impacted object.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicApiUserActionEvent = z.infer<typeof PublicApiUserActionEventSchema>

export const CollectionResponsePublicApiUserActionEventForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PublicApiUserActionEventSchema)
      .meta({
        description:
          'An array of user action events, each represented by a PublicApiUserActionEvent object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicApiUserActionEventForwardPaging = z.infer<
  typeof CollectionResponsePublicApiUserActionEventForwardPagingSchema
>

export const PublicLoginAuditSchema = z
  .object({
    countryCode: z
      .string()
      .meta({ description: 'The approximate country code of the login', examples: [null] })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: 'Email address of the user associated with the login.',
        examples: [null],
      })
      .exactOptional(),
    id: z.string().meta({ description: "The login activity's unique ID.", examples: [null] }),
    ipAddress: z
      .string()
      .meta({ description: 'IP address where the activity originated.', examples: [null] })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description: 'The approximate location where the login activity originated.',
        examples: [null],
      })
      .exactOptional(),
    loginAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The time the login took place.', examples: [null] }),
    loginSucceeded: z
      .boolean()
      .meta({ description: 'Whether the login was successful or not.', examples: [null] }),
    regionCode: z
      .string()
      .meta({ description: 'The approximate region code of the login', examples: [null] })
      .exactOptional(),
    userAgent: z
      .string()
      .meta({ description: 'Information about the device used for logging in.', examples: [null] })
      .exactOptional(),
    userId: z
      .int32()
      .meta({ description: "The user's unique ID.", examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicLoginAudit = z.infer<typeof PublicLoginAuditSchema>

export const CollectionResponsePublicLoginAuditForwardPagingSchema = z
  .object({
    paging: ForwardPagingSchema.exactOptional(),
    results: z
      .array(PublicLoginAuditSchema)
      .meta({
        description:
          'An array of PublicLoginAudit objects, each representing a single login audit event.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponsePublicLoginAuditForwardPaging = z.infer<
  typeof CollectionResponsePublicLoginAuditForwardPagingSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'account-info.security.read': '', 'account.audit_logs.read': '', oauth: '' },
    },
  },
  'x-hubspot-app-availability': {
    'account-info.security.read': { portal: ['public', 'private'], developer: false },
    'account.audit_logs.read': { user: ['public'], developer: false },
    oauth: { portal: ['public', 'private'], user: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getAccountInfo202609ActivityAuditLogsHandler = defineHandler({
  query: z.object({
    actingUserId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({ examples: [null] }),
        ),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    fillFinalTimestamp: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    occurredAfter: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    occurredBefore: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePublicApiUserActionEventForwardPagingSchema,
})

export const getAccountInfo202609ActivityLoginHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponsePublicLoginAuditForwardPagingSchema,
})

export const getAccountInfo202609ActivitySecurityHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    fromTimestamp: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    toTimestamp: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    userId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseHydratedCriticalActionForwardPagingSchema,
})
