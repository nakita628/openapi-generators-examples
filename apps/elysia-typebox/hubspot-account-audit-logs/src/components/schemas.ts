import { t } from 'elysia'

export const ActingUserSchema = t.Object(
  {
    userEmail: t.Optional(
      t.String({
        example: null,
        description: 'The email address of the user who performed the action.',
      }),
    ),
    userId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: "The user's unique ID.",
    }),
  },
  { example: null },
)

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'A string token used as a cursor to fetch the next set of results in a paged response.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A URL string that provides a direct link to the next page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const ForwardPagingSchema = t.Object(
  { next: t.Optional(NextPageSchema) },
  {
    example: null,
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  },
)

export const HydratedCriticalActionSchema = t.Object(
  {
    actingUser: t.Optional(
      t.String({
        example: null,
        description: 'Email address of the user associated with the activity.',
      }),
    ),
    countryCode: t.Optional(
      t.String({ example: null, description: 'The approximate country code' }),
    ),
    createdAt: t.Date({ example: null, description: 'The time the activity took place.' }),
    id: t.String({ example: null, description: "The activity's unique ID." }),
    infoUrl: t.Optional(
      t.String({
        example: null,
        description: 'A link to the URL where the action was taken in the account.',
      }),
    ),
    ipAddress: t.Optional(
      t.String({ example: null, description: 'IP address where the activity originated.' }),
    ),
    location: t.Optional(
      t.String({
        example: null,
        description: 'The approximate location where the activity took place.',
      }),
    ),
    objectId: t.Optional(
      t.String({ example: null, description: 'The ID of the affected object.' }),
    ),
    regionCode: t.Optional(t.String({ example: null, description: 'The approximate region code' })),
    type: t.UnionEnum(
      [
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
      ],
      { example: null, description: 'The type of activity.', default: undefined },
    ),
    userId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: "The user's unique ID.",
    }),
  },
  { example: null },
)

export const CollectionResponseHydratedCriticalActionForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(HydratedCriticalActionSchema, {
      example: null,
      description:
        'An array of hydrated critical actions, each containing detailed information about a specific critical action.',
    }),
  },
  { example: null },
)

export const PublicApiUserActionEventSchema = t.Object(
  {
    actingUser: ActingUserSchema,
    action: t.String({ example: null, description: 'The type of action taken.' }),
    category: t.String({ example: null, description: 'The category of the activity.' }),
    id: t.String({ example: null, description: "The login activity's unique ID." }),
    occurredAt: t.Date({ example: null, description: 'The time that the action occurred at.' }),
    subCategory: t.Optional(
      t.String({ example: null, description: 'The subcategory of the activity.' }),
    ),
    targetObjectId: t.Optional(
      t.String({ example: null, description: 'The ID of the impacted object.' }),
    ),
  },
  { example: null },
)

export const CollectionResponsePublicApiUserActionEventForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PublicApiUserActionEventSchema, {
      example: null,
      description:
        'An array of user action events, each represented by a PublicApiUserActionEvent object.',
    }),
  },
  { example: null },
)

export const PublicLoginAuditSchema = t.Object(
  {
    countryCode: t.Optional(
      t.String({ example: null, description: 'The approximate country code of the login' }),
    ),
    email: t.Optional(
      t.String({
        example: null,
        description: 'Email address of the user associated with the login.',
      }),
    ),
    id: t.String({ example: null, description: "The login activity's unique ID." }),
    ipAddress: t.Optional(
      t.String({ example: null, description: 'IP address where the activity originated.' }),
    ),
    location: t.Optional(
      t.String({
        example: null,
        description: 'The approximate location where the login activity originated.',
      }),
    ),
    loginAt: t.Date({ example: null, description: 'The time the login took place.' }),
    loginSucceeded: t.Boolean({
      example: null,
      description: 'Whether the login was successful or not.',
    }),
    regionCode: t.Optional(
      t.String({ example: null, description: 'The approximate region code of the login' }),
    ),
    userAgent: t.Optional(
      t.String({ example: null, description: 'Information about the device used for logging in.' }),
    ),
    userId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: "The user's unique ID.",
      }),
    ),
  },
  { example: null },
)

export const CollectionResponsePublicLoginAuditForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PublicLoginAuditSchema, {
      example: null,
      description:
        'An array of PublicLoginAudit objects, each representing a single login audit event.',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)
