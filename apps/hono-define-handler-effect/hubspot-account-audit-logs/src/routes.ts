import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ActingUserSchema = Schema.Struct({
  userEmail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the user who performed the action.',
      jsonSchemaExamples: [null],
    }),
  ),
  userId: Schema.Number.check(Schema.isInt32()).annotate({
    description: "The user's unique ID.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ActingUser = Schema.Schema.Type<typeof ActingUserSchema>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'A string token used as a cursor to fetch the next set of results in a paged response.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL string that provides a direct link to the next page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const ForwardPagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
}).annotate({
  description:
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  jsonSchemaExamples: [null],
})

export type ForwardPaging = Schema.Schema.Type<typeof ForwardPagingSchema>

export const HydratedCriticalActionSchema = Schema.Struct({
  actingUser: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email address of the user associated with the activity.',
      jsonSchemaExamples: [null],
    }),
  ),
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The approximate country code',
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time the activity took place.', jsonSchemaExamples: [null] }),
  id: Schema.String.annotate({
    description: "The activity's unique ID.",
    jsonSchemaExamples: [null],
  }),
  infoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link to the URL where the action was taken in the account.',
      jsonSchemaExamples: [null],
    }),
  ),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IP address where the activity originated.',
      jsonSchemaExamples: [null],
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The approximate location where the activity took place.',
      jsonSchemaExamples: [null],
    }),
  ),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the affected object.',
      jsonSchemaExamples: [null],
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The approximate region code',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({ description: 'The type of activity.', jsonSchemaExamples: [null] }),
  userId: Schema.Number.check(Schema.isInt32()).annotate({
    description: "The user's unique ID.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type HydratedCriticalAction = Schema.Schema.Type<typeof HydratedCriticalActionSchema>

export const CollectionResponseHydratedCriticalActionForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(HydratedCriticalActionSchema).annotate({
    description:
      'An array of hydrated critical actions, each containing detailed information about a specific critical action.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseHydratedCriticalActionForwardPaging = Schema.Schema.Type<
  typeof CollectionResponseHydratedCriticalActionForwardPagingSchema
>

export const PublicApiUserActionEventSchema = Schema.Struct({
  actingUser: ActingUserSchema,
  action: Schema.String.annotate({
    description: 'The type of action taken.',
    jsonSchemaExamples: [null],
  }),
  category: Schema.String.annotate({
    description: 'The category of the activity.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: "The login activity's unique ID.",
    jsonSchemaExamples: [null],
  }),
  occurredAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time that the action occurred at.', jsonSchemaExamples: [null] }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The subcategory of the activity.',
      jsonSchemaExamples: [null],
    }),
  ),
  targetObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the impacted object.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicApiUserActionEvent = Schema.Schema.Type<typeof PublicApiUserActionEventSchema>

export const CollectionResponsePublicApiUserActionEventForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(PublicApiUserActionEventSchema).annotate({
    description:
      'An array of user action events, each represented by a PublicApiUserActionEvent object.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicApiUserActionEventForwardPaging = Schema.Schema.Type<
  typeof CollectionResponsePublicApiUserActionEventForwardPagingSchema
>

export const PublicLoginAuditSchema = Schema.Struct({
  countryCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The approximate country code of the login',
      jsonSchemaExamples: [null],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email address of the user associated with the login.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: "The login activity's unique ID.",
    jsonSchemaExamples: [null],
  }),
  ipAddress: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IP address where the activity originated.',
      jsonSchemaExamples: [null],
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The approximate location where the login activity originated.',
      jsonSchemaExamples: [null],
    }),
  ),
  loginAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The time the login took place.', jsonSchemaExamples: [null] }),
  loginSucceeded: Schema.Boolean.annotate({
    description: 'Whether the login was successful or not.',
    jsonSchemaExamples: [null],
  }),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The approximate region code of the login',
      jsonSchemaExamples: [null],
    }),
  ),
  userAgent: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Information about the device used for logging in.',
      jsonSchemaExamples: [null],
    }),
  ),
  userId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: "The user's unique ID.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicLoginAudit = Schema.Schema.Type<typeof PublicLoginAuditSchema>

export const CollectionResponsePublicLoginAuditForwardPagingSchema = Schema.Struct({
  paging: Schema.optionalKey(ForwardPagingSchema),
  results: Schema.Array(PublicLoginAuditSchema).annotate({
    description:
      'An array of PublicLoginAudit objects, each representing a single login audit event.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponsePublicLoginAuditForwardPaging = Schema.Schema.Type<
  typeof CollectionResponsePublicLoginAuditForwardPagingSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      actingUserId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32())
                .annotate({ jsonSchemaExamples: [null] }),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      fillFinalTimestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      occurredAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      occurredBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    CollectionResponsePublicApiUserActionEventForwardPagingSchema,
  ),
})

export const getAccountInfo202609ActivityLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponsePublicLoginAuditForwardPagingSchema),
})

export const getAccountInfo202609ActivitySecurityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      fromTimestamp: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      toTimestamp: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      userId: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseHydratedCriticalActionForwardPagingSchema),
})
