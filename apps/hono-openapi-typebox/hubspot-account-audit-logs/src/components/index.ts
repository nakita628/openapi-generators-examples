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

export const ActingUserSchema = Type.Object(
  {
    userEmail: Type.Optional(
      Type.String({
        description: 'The email address of the user who performed the action.',
        examples: [null],
      }),
    ),
    userId: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: "The user's unique ID.",
      examples: [null],
    }),
  },
  { ref: 'ActingUser', examples: [null] },
)

export type ActingUser = Static<typeof ActingUserSchema>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description:
        'A string token used as a cursor to fetch the next set of results in a paged response.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A URL string that provides a direct link to the next page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const ForwardPagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema) },
  {
    ref: 'ForwardPaging',
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  },
)

export type ForwardPaging = Static<typeof ForwardPagingSchema>

export const HydratedCriticalActionSchema = Type.Object(
  {
    actingUser: Type.Optional(
      Type.String({
        description: 'Email address of the user associated with the activity.',
        examples: [null],
      }),
    ),
    countryCode: Type.Optional(
      Type.String({ description: 'The approximate country code', examples: [null] }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The time the activity took place.',
      examples: [null],
    }),
    id: Type.String({ description: "The activity's unique ID.", examples: [null] }),
    infoUrl: Type.Optional(
      Type.String({
        description: 'A link to the URL where the action was taken in the account.',
        examples: [null],
      }),
    ),
    ipAddress: Type.Optional(
      Type.String({ description: 'IP address where the activity originated.', examples: [null] }),
    ),
    location: Type.Optional(
      Type.String({
        description: 'The approximate location where the activity took place.',
        examples: [null],
      }),
    ),
    objectId: Type.Optional(
      Type.String({ description: 'The ID of the affected object.', examples: [null] }),
    ),
    regionCode: Type.Optional(
      Type.String({ description: 'The approximate region code', examples: [null] }),
    ),
    type: Type.Union(
      [
        Type.Literal('ACCEPTANCE_TEST'),
        Type.Literal('ACCOUNT_ADDED_TO_MULTI_ACCOUNT_ORGANIZATION'),
        Type.Literal('ACCOUNT_REMOVED_FROM_MULTI_ACCOUNT_ORGANIZATION'),
        Type.Literal('ADD_ADMIN_PERMISSIONS'),
        Type.Literal('ADD_ADMIN_USER'),
        Type.Literal('ADD_SINGLE_SIGN_ON'),
        Type.Literal('ADD_TWO_FACTOR_AUTHENTICATION'),
        Type.Literal('ADD_USER'),
        Type.Literal('ADD_WEBHOOK_IN_WORKFLOW'),
        Type.Literal('ALLOWED_GEOLOCATIONS_DISABLED'),
        Type.Literal('ALLOWED_GEOLOCATIONS_ENABLED'),
        Type.Literal('ALLOWED_LOGIN_METHODS_DELETE'),
        Type.Literal('ALLOWED_LOGIN_METHODS_UPDATE'),
        Type.Literal('ATTACHMENT_LOGGING_DISABLED'),
        Type.Literal('ATTACHMENT_LOGGING_ENABLED'),
        Type.Literal('AUTOMATED_INACTIVE_USER_DEACTIVATION_DISABLED'),
        Type.Literal('AUTOMATED_INACTIVE_USER_DEACTIVATION_ENABLED'),
        Type.Literal('BOTS_WEBHOOK_POST'),
        Type.Literal('BOTS_WEBHOOK_UPDATE'),
        Type.Literal('BOTS_WEBHOOK_VIEWED'),
        Type.Literal('BULK_EMAIL_DOMAIN_CHANGE'),
        Type.Literal('CHANGE_AD_EVENT_CONSENT_SETTING'),
        Type.Literal('CHANGE_AD_EVENT_DATA_SHARING_SETTING'),
        Type.Literal('CHANGE_PASSWORD'),
        Type.Literal('CHANNEL_SENSITIVE_DATA_DISABLED'),
        Type.Literal('CHANNEL_SENSITIVE_DATA_ENABLED'),
        Type.Literal('CONTACT_DATA_EXPORT'),
        Type.Literal('CONTACT_OWNER_AUTO_ASSIGN_DISABLED'),
        Type.Literal('CONTACT_OWNER_AUTO_ASSIGN_ENABLED'),
        Type.Literal('DATA_ACCESS_REQUEST_SUBMITTED'),
        Type.Literal('DATA_BACKUP_CREATED'),
        Type.Literal('DATA_BACKUP_DOWNLOADED'),
        Type.Literal('DATA_BACKUP_SCHEDULE_CREATED'),
        Type.Literal('DATA_BACKUP_SCHEDULE_DELETED'),
        Type.Literal('DATA_BACKUP_SCHEDULE_UPDATED'),
        Type.Literal('DATA_RESTORE_COMPLETED'),
        Type.Literal('DATA_SHARING_CONNECTION_ADDED'),
        Type.Literal('DATA_SHARING_CONNECTION_REMOVED'),
        Type.Literal('DATASET_SYNC'),
        Type.Literal('DEACTIVATE_USER'),
        Type.Literal('DOMAIN_BASED_INVITE_CREATED'),
        Type.Literal('DOMAIN_BASED_INVITE_REMOVED'),
        Type.Literal('DOMAIN_BASED_INVITES_DISABLED'),
        Type.Literal('DOMAIN_BASED_INVITES_ENABLED'),
        Type.Literal('EMAIL_LOGGING_SYNC_SET_ALL'),
        Type.Literal('EMAIL_LOGGING_SYNC_SET_CONTACTS'),
        Type.Literal('EMAIL_LOGGING_SYNC_SET_REPLIES'),
        Type.Literal('EMAIL_TRACKING_DISABLED'),
        Type.Literal('EMAIL_TRACKING_ENABLED'),
        Type.Literal('EXPORT'),
        Type.Literal('EXPORT_APPROVAL'),
        Type.Literal('EXPORT_DOWNLOAD'),
        Type.Literal('EXPORT_USERS'),
        Type.Literal('FORM_SUBMISSIONS_EXPORT'),
        Type.Literal('GDPR_DELETE'),
        Type.Literal('GDPR_TOGGLE_DISABLED'),
        Type.Literal('GDPR_TOGGLE_ENABLED'),
        Type.Literal('HAPIKEY_CREATE'),
        Type.Literal('HAPIKEY_DEACTIVATE'),
        Type.Literal('HAPIKEY_VIEW'),
        Type.Literal('HUBSPOT_EMPLOYEE_ACCESS_DISABLED'),
        Type.Literal('HUBSPOT_EMPLOYEE_ACCESS_ENABLED'),
        Type.Literal('IMPERSONATE_USER'),
        Type.Literal('IMPORT'),
        Type.Literal('INSTALL_INTEGRATION'),
        Type.Literal('IP_RESTRICTIONS_DISABLED'),
        Type.Literal('IP_RESTRICTIONS_ENABLED'),
        Type.Literal('JOINED_PORTAL_VIA_DOMAIN_BASED_INVITE'),
        Type.Literal('LEGAL_BASIS_REQUIREMENT_DISABLED'),
        Type.Literal('LEGAL_BASIS_REQUIREMENT_ENABLED'),
        Type.Literal('LIVE_CHAT_SENSITIVE_DATA_DISABLED'),
        Type.Literal('LIVE_CHAT_SENSITIVE_DATA_ENABLED'),
        Type.Literal('MANUAL_PASSWORD_RESET_EMAIL_SEND'),
        Type.Literal('MANUAL_REGISTRATION_EMAIL_SEND'),
        Type.Literal('MARKETING_CONTACTS_APP_SETTINGS_DISABLED'),
        Type.Literal('MARKETING_CONTACTS_APP_SETTINGS_ENABLED'),
        Type.Literal('MERGE_REVERT'),
        Type.Literal('MODIFY_WEBHOOK_IN_WORKFLOW'),
        Type.Literal('MULTI_ACCOUNT_REPORTING_CONNECTION_ADDED'),
        Type.Literal('MULTI_ACCOUNT_REPORTING_CONNECTION_REMOVED'),
        Type.Literal('MULTI_ACCOUNT_WORKFLOWS_CONNECTION_ADDED'),
        Type.Literal('MULTI_ACCOUNT_WORKFLOWS_CONNECTION_REMOVED'),
        Type.Literal('NEVER_LOG_FOR_PORTAL_ADDITION'),
        Type.Literal('NEVER_LOG_FOR_PORTAL_DELETION'),
        Type.Literal('NEVER_LOG_FOR_USER_ADDITION'),
        Type.Literal('NEVER_LOG_FOR_USER_DELETION'),
        Type.Literal('PASSKEY_ADDED'),
        Type.Literal('PASSKEY_DELETED'),
        Type.Literal('PAYMENT_ACCOUNT_CREATION'),
        Type.Literal('PAYMENT_ACCOUNT_INFO_UPDATE'),
        Type.Literal('PAYMENT_BANK_ACCOUNT_CHANGE'),
        Type.Literal('PAYMENT_ONBOARDING_LINK_SEND'),
        Type.Literal('PERSONAL_ACCESS_KEY_CREATE'),
        Type.Literal('PERSONAL_ACCESS_KEY_DEACTIVATE'),
        Type.Literal('PERSONAL_ACCESS_KEY_ROTATE'),
        Type.Literal('PERSONAL_ACCESS_KEY_VIEW'),
        Type.Literal('PRIVATE_APP_ACCESS_TOKEN_CREATE'),
        Type.Literal('PRIVATE_APP_ACCESS_TOKEN_DEACTIVATE'),
        Type.Literal('PRIVATE_APP_ACCESS_TOKEN_ROTATE'),
        Type.Literal('PRIVATE_APP_ACCESS_TOKEN_VIEW'),
        Type.Literal('PRIVATE_APP_CLIENT_SECRET_VIEW'),
        Type.Literal('PRIVATE_APP_CLIENT_SECRET_WRITE'),
        Type.Literal('PRIVATE_APP_SCOPE_GROUPS_UPDATE'),
        Type.Literal('PRODUCTION_DEPLOYMENT'),
        Type.Literal('PROPERTY_HISTORY_REVISION'),
        Type.Literal('PUBLIC_APP_CLIENT_SECRET_VIEW'),
        Type.Literal('PUBLIC_APP_CLIENT_SECRET_WRITE'),
        Type.Literal('REACTIVATE_USER'),
        Type.Literal('REMOVE_ADMIN_PERMISSIONS'),
        Type.Literal('REMOVE_ADMIN_USER'),
        Type.Literal('REMOVE_SINGLE_SIGN_ON'),
        Type.Literal('REMOVE_TWO_FACTOR_AUTHENTICATION'),
        Type.Literal('REMOVE_USER'),
        Type.Literal('REQUIRE_SINGLE_SIGN_ON'),
        Type.Literal('RESTRICTED_LIST_ADDED_TO_CONTENT'),
        Type.Literal('SANDBOX_CREATION'),
        Type.Literal('SANDBOX_DELETION'),
        Type.Literal('SANDBOX_SYNC'),
        Type.Literal('SANDBOX_SYNC_TO_PRODUCTION'),
        Type.Literal('SECRET_ADDED_TO_SERVERLESS_FUNCTION'),
        Type.Literal('SENSITIVE_DATA_DISABLED'),
        Type.Literal('SENSITIVE_DATA_ENABLED'),
        Type.Literal('SEQUENCE_CLONED'),
        Type.Literal('SEQUENCE_CREATED'),
        Type.Literal('SEQUENCE_ENROLLMENT_INITIATED'),
        Type.Literal('SEQUENCE_ENROLLMENT_STATE_CHANGED'),
        Type.Literal('SEQUENCE_MODIFIED'),
        Type.Literal('SERVICE_KEY_AUTO_ROTATE'),
        Type.Literal('SERVICE_KEY_CREATE'),
        Type.Literal('SERVICE_KEY_DEACTIVATE'),
        Type.Literal('SERVICE_KEY_PERMISSIONS_UPDATE'),
        Type.Literal('SERVICE_KEY_REVEAL'),
        Type.Literal('SERVICE_KEY_ROTATE'),
        Type.Literal('SERVICE_KEY_ROTATION_SCHEDULE_REMOVED'),
        Type.Literal('SERVICE_KEY_ROTATION_SCHEDULE_SET'),
        Type.Literal('SERVICE_KEY_ROTATION_SCHEDULE_UPDATED'),
        Type.Literal('SMTP_TOKEN_CREATED'),
        Type.Literal('SMTP_TOKEN_DELETED'),
        Type.Literal('SMTP_TOKEN_PASSWORD_RESET'),
        Type.Literal('SMTP_TOKEN_RETRIEVED'),
        Type.Literal('TEAM_ADDED'),
        Type.Literal('TEAM_DELETED'),
        Type.Literal('TEAM_USER_ADDED'),
        Type.Literal('TEAM_USER_DELETED'),
        Type.Literal('TEMPLATE_DELETED'),
        Type.Literal('TEMPLATE_MODIFIED'),
        Type.Literal('TOUCHLESS_PURCHASE'),
        Type.Literal('TWO_FACTOR_PROTECTED_ENDPOINT_BLOCKED'),
        Type.Literal('TWO_FACTOR_PROTECTED_ENDPOINT_SUCCEEDED'),
        Type.Literal('UNIFIED_RESTORE_UNDO_EXECUTION'),
        Type.Literal('UNINSTALL_INTEGRATION'),
        Type.Literal('UNREQUIRE_SINGLE_SIGN_ON'),
        Type.Literal('WEBHOOK_SETTINGS_UPDATE'),
        Type.Literal('WEBHOOK_SUBSCRIPTION_CREATE'),
        Type.Literal('WEBHOOK_SUBSCRIPTION_UPDATE'),
      ],
      { description: 'The type of activity.', examples: [null] },
    ),
    userId: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: "The user's unique ID.",
      examples: [null],
    }),
  },
  { ref: 'HydratedCriticalAction', examples: [null] },
)

export type HydratedCriticalAction = Static<typeof HydratedCriticalActionSchema>

export const CollectionResponseHydratedCriticalActionForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(HydratedCriticalActionSchema, {
      description:
        'An array of hydrated critical actions, each containing detailed information about a specific critical action.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseHydratedCriticalActionForwardPaging', examples: [null] },
)

export type CollectionResponseHydratedCriticalActionForwardPaging = Static<
  typeof CollectionResponseHydratedCriticalActionForwardPagingSchema
>

export const PublicApiUserActionEventSchema = Type.Object(
  {
    actingUser: ActingUserSchema,
    action: Type.String({ description: 'The type of action taken.', examples: [null] }),
    category: Type.String({ description: 'The category of the activity.', examples: [null] }),
    id: Type.String({ description: "The login activity's unique ID.", examples: [null] }),
    occurredAt: Type.String({
      format: 'date-time',
      description: 'The time that the action occurred at.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({ description: 'The subcategory of the activity.', examples: [null] }),
    ),
    targetObjectId: Type.Optional(
      Type.String({ description: 'The ID of the impacted object.', examples: [null] }),
    ),
  },
  { ref: 'PublicApiUserActionEvent', examples: [null] },
)

export type PublicApiUserActionEvent = Static<typeof PublicApiUserActionEventSchema>

export const CollectionResponsePublicApiUserActionEventForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(PublicApiUserActionEventSchema, {
      description:
        'An array of user action events, each represented by a PublicApiUserActionEvent object.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicApiUserActionEventForwardPaging', examples: [null] },
)

export type CollectionResponsePublicApiUserActionEventForwardPaging = Static<
  typeof CollectionResponsePublicApiUserActionEventForwardPagingSchema
>

export const PublicLoginAuditSchema = Type.Object(
  {
    countryCode: Type.Optional(
      Type.String({ description: 'The approximate country code of the login', examples: [null] }),
    ),
    email: Type.Optional(
      Type.String({
        description: 'Email address of the user associated with the login.',
        examples: [null],
      }),
    ),
    id: Type.String({ description: "The login activity's unique ID.", examples: [null] }),
    ipAddress: Type.Optional(
      Type.String({ description: 'IP address where the activity originated.', examples: [null] }),
    ),
    location: Type.Optional(
      Type.String({
        description: 'The approximate location where the login activity originated.',
        examples: [null],
      }),
    ),
    loginAt: Type.String({
      format: 'date-time',
      description: 'The time the login took place.',
      examples: [null],
    }),
    loginSucceeded: Type.Boolean({
      description: 'Whether the login was successful or not.',
      examples: [null],
    }),
    regionCode: Type.Optional(
      Type.String({ description: 'The approximate region code of the login', examples: [null] }),
    ),
    userAgent: Type.Optional(
      Type.String({
        description: 'Information about the device used for logging in.',
        examples: [null],
      }),
    ),
    userId: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: "The user's unique ID.",
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicLoginAudit', examples: [null] },
)

export type PublicLoginAudit = Static<typeof PublicLoginAuditSchema>

export const CollectionResponsePublicLoginAuditForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(PublicLoginAuditSchema, {
      description:
        'An array of PublicLoginAudit objects, each representing a single login audit event.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicLoginAuditForwardPaging', examples: [null] },
)

export type CollectionResponsePublicLoginAuditForwardPaging = Static<
  typeof CollectionResponsePublicLoginAuditForwardPagingSchema
>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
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
  },
)

export type Error = Static<typeof ErrorSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
