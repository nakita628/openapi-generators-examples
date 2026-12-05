import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActingUserSchema = v.pipe(
  v.object({
    userEmail: v.optional(
      v.pipe(
        v.string(),
        v.description('The email address of the user who performed the action.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    userId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("The user's unique ID."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ActingUser = v.InferOutput<typeof ActingUserSchema>

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description(
        'A string token used as a cursor to fetch the next set of results in a paged response.',
      ),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A URL string that provides a direct link to the next page of results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const ForwardPagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema })),
  v.description(
    'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  ),
  v.metadata({ examples: [null] }),
)

export type ForwardPaging = v.InferOutput<typeof ForwardPagingSchema>

export const HydratedCriticalActionSchema = v.pipe(
  v.object({
    actingUser: v.optional(
      v.pipe(
        v.string(),
        v.description('Email address of the user associated with the activity.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    countryCode: v.optional(
      v.pipe(
        v.string(),
        v.description('The approximate country code'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the activity took place.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description("The activity's unique ID."),
      v.metadata({ examples: [null] }),
    ),
    infoUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('A link to the URL where the action was taken in the account.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    ipAddress: v.optional(
      v.pipe(
        v.string(),
        v.description('IP address where the activity originated.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    location: v.optional(
      v.pipe(
        v.string(),
        v.description('The approximate location where the activity took place.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the affected object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    regionCode: v.optional(
      v.pipe(
        v.string(),
        v.description('The approximate region code'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('The type of activity.'),
      v.metadata({ examples: [null] }),
    ),
    userId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("The user's unique ID."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type HydratedCriticalAction = v.InferOutput<typeof HydratedCriticalActionSchema>

export const CollectionResponseHydratedCriticalActionForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(HydratedCriticalActionSchema),
      v.description(
        'An array of hydrated critical actions, each containing detailed information about a specific critical action.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseHydratedCriticalActionForwardPaging = v.InferOutput<
  typeof CollectionResponseHydratedCriticalActionForwardPagingSchema
>

export const PublicApiUserActionEventSchema = v.pipe(
  v.object({
    actingUser: ActingUserSchema,
    action: v.pipe(
      v.string(),
      v.description('The type of action taken.'),
      v.metadata({ examples: [null] }),
    ),
    category: v.pipe(
      v.string(),
      v.description('The category of the activity.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description("The login activity's unique ID."),
      v.metadata({ examples: [null] }),
    ),
    occurredAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time that the action occurred at.'),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('The subcategory of the activity.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    targetObjectId: v.optional(
      v.pipe(
        v.string(),
        v.description('The ID of the impacted object.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicApiUserActionEvent = v.InferOutput<typeof PublicApiUserActionEventSchema>

export const CollectionResponsePublicApiUserActionEventForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(PublicApiUserActionEventSchema),
      v.description(
        'An array of user action events, each represented by a PublicApiUserActionEvent object.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicApiUserActionEventForwardPaging = v.InferOutput<
  typeof CollectionResponsePublicApiUserActionEventForwardPagingSchema
>

export const PublicLoginAuditSchema = v.pipe(
  v.object({
    countryCode: v.optional(
      v.pipe(
        v.string(),
        v.description('The approximate country code of the login'),
        v.metadata({ examples: [null] }),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description('Email address of the user associated with the login.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description("The login activity's unique ID."),
      v.metadata({ examples: [null] }),
    ),
    ipAddress: v.optional(
      v.pipe(
        v.string(),
        v.description('IP address where the activity originated.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    location: v.optional(
      v.pipe(
        v.string(),
        v.description('The approximate location where the login activity originated.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    loginAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time the login took place.'),
      v.metadata({ examples: [null] }),
    ),
    loginSucceeded: v.pipe(
      v.boolean(),
      v.description('Whether the login was successful or not.'),
      v.metadata({ examples: [null] }),
    ),
    regionCode: v.optional(
      v.pipe(
        v.string(),
        v.description('The approximate region code of the login'),
        v.metadata({ examples: [null] }),
      ),
    ),
    userAgent: v.optional(
      v.pipe(
        v.string(),
        v.description('Information about the device used for logging in.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    userId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description("The user's unique ID."),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicLoginAudit = v.InferOutput<typeof PublicLoginAuditSchema>

export const CollectionResponsePublicLoginAuditForwardPagingSchema = v.pipe(
  v.object({
    paging: v.optional(ForwardPagingSchema),
    results: v.pipe(
      v.array(PublicLoginAuditSchema),
      v.description(
        'An array of PublicLoginAudit objects, each representing a single login audit event.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponsePublicLoginAuditForwardPaging = v.InferOutput<
  typeof CollectionResponsePublicLoginAuditForwardPagingSchema
>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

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
  query: v.partial(
    v.object({
      actingUserId: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'integer', format: 'int32', examples: [null] },
            examples: [null],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                  examples: [null],
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      fillFinalTimestamp: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      occurredAfter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      occurredBefore: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'string', examples: [null] },
            examples: [null],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponsePublicApiUserActionEventForwardPagingSchema,
})

export const getAccountInfo202609ActivityLoginHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponsePublicLoginAuditForwardPagingSchema,
})

export const getAccountInfo202609ActivitySecurityHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      fromTimestamp: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      toTimestamp: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'integer', format: 'int64', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      userId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponseHydratedCriticalActionForwardPagingSchema,
})
