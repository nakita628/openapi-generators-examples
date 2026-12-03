import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActionSchema = type('unknown').configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const ClientSchema = type({
  'app_name?': 'string',
  'app_version?': 'string',
  'ip_address?': 'string',
  'os_name?': 'string',
  'os_version?': 'string',
  'platform_name?': 'string',
  'platform_version?': type('string').describe(
    "Depending on the platform used, this can be the version of the browser that the client extension is installed, the model of computer that the native application is installed or the machine's CPU version that the CLI was installed",
  ),
})
  .describe('Metadata gathered about the client')
  .configure({ ref: 'Client' })

export type Client = typeof ClientSchema.infer

export const CursorSchema = type({
  'cursor?': type('string').describe(
    'Cursor to fetch more data if available or continue the polling process if required',
  ),
})
  .describe('Cursor')
  .configure({ ref: 'Cursor' })

export type Cursor = typeof CursorSchema.infer

export const CursorCollectionSchema = type(CursorSchema)
  .and(
    type({
      'has_more?': type('boolean').describe(
        'Whether there may still be more data to fetch using the returned cursor. If true, the subsequent request could still be empty.',
      ),
    }),
  )
  .describe('Common cursor properties for collection responses')
  .configure({ ref: 'CursorCollection' })

export type CursorCollection = typeof CursorCollectionSchema.infer

export const DateTimeRFC3339Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'DateTimeRFC3339' })

export type DateTimeRFC3339 = typeof DateTimeRFC3339Schema.infer

export const DetailsSchema = type({
  'value?': type('string').describe(
    'For firewall prevented sign-ins, the value is the chosen continent, country, etc. that blocked the sign-in attempt',
  ),
})
  .describe('Additional information about the sign-in attempt')
  .configure({ ref: 'Details' })

export type Details = typeof DetailsSchema.infer

export const ErrorSchema = type({
  'Error?': type({ 'Message?': type('string').describe('The error message.') }),
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const IntrospectionSchema = type({
  'Features?': 'string[]',
  'IssuedAt?': DateTimeRFC3339Schema,
  'UUID?': 'string',
}).configure({ ref: 'Introspection' })

export type Introspection = typeof IntrospectionSchema.infer

export const UUIDSchema = type('string').configure({ ref: 'UUID' })

export type UUID = typeof UUIDSchema.infer

export const UserSchema = type({
  'email?': 'string.email',
  'name?': type('string').describe('Full name'),
  'uuid?': UUIDSchema,
})
  .describe('User object')
  .configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const ItemUsageSchema = type({
  'action?': ActionSchema,
  'client?': ClientSchema,
  'item_uuid?': UUIDSchema,
  'timestamp?': DateTimeRFC3339Schema,
  'used_version?': 'number.integer',
  'user?': UserSchema,
  'uuid?': UUIDSchema,
  'vault_uuid?': UUIDSchema,
})
  .describe('A single item usage object')
  .configure({ ref: 'ItemUsage' })

export type ItemUsage = typeof ItemUsageSchema.infer

export const ItemUsageItemsSchema = type(type({ 'items?': type(ItemUsageSchema).array() }))
  .and(CursorCollectionSchema)
  .describe('An object wrapping cursor properties and a list of items usages')
  .configure({ ref: 'ItemUsageItems' })

export type ItemUsageItems = typeof ItemUsageItemsSchema.infer

export const ResetCursorSchema = type({
  'end_time?': DateTimeRFC3339Schema,
  'limit?': 'number >= 1 & number <= 1000',
  'start_time?': DateTimeRFC3339Schema,
})
  .describe('Reset cursor')
  .configure({ ref: 'ResetCursor' })

export type ResetCursor = typeof ResetCursorSchema.infer

export const SignInAttemptSchema = type({
  'category?':
    "'success' | 'credentials_failed' | 'mfa_failed' | 'modern_version_failed' | 'firewall_failed' | 'firewall_reported_success'",
  'client?': ClientSchema,
  'country?': type('string').describe('Country ISO Code'),
  'details?': DetailsSchema,
  'session_uuid?': UUIDSchema,
  'target_user?': UserSchema,
  'timestamp?': DateTimeRFC3339Schema,
  'type?': type.enumerated(
    'credentials_ok',
    'mfa_ok',
    'password_secret_bad',
    'mfa_missing',
    'totp_disabled',
    'totp_bad',
    'totp_timeout',
    'u2f_disabled',
    'u2f_bad',
    'u2f_timout',
    'duo_disabled',
    'duo_bad',
    'duo_timeout',
    'duo_native_bad',
    'platform_secret_disabled',
    'platform_secret_bad',
    'platform_secret_proxy',
    'code_disabled',
    'code_bad',
    'code_timeout',
    'ip_blocked',
    'continent_blocked',
    'country_blocked',
    'anonymous_blocked',
    'all_blocked',
    'modern_version_missing',
    'modern_version_old',
  ),
  'uuid?': UUIDSchema,
})
  .describe('A single sign-in attempt object')
  .configure({ ref: 'SignInAttempt' })

export type SignInAttempt = typeof SignInAttemptSchema.infer

export const SignInAttemptItemsSchema = type(type({ 'items?': type(SignInAttemptSchema).array() }))
  .and(CursorCollectionSchema)
  .describe('An object wrapping cursor properties and a list of sign-in attempts')
  .configure({ ref: 'SignInAttemptItems' })

export type SignInAttemptItems = typeof SignInAttemptItemsSchema.infer

export const JwtsaSecurityScheme = {
  bearerFormat: 'JWT-SA',
  description: 'A JWT SA token issued to this service',
  scheme: 'bearer',
  type: 'http',
}

export const CursorRequestRequestBody = {
  content: {
    'application/json': {
      examples: {
        'Continuing cursor': { $ref: '#/components/examples/Cursor' },
        'Resetting cursor': { $ref: '#/components/examples/ResetCursor' },
      },
      schema: resolver(type(CursorSchema).or(ResetCursorSchema)),
    },
  },
}
export const ItemUsagesRequestRequestBody = { $ref: '#/components/requestBodies/CursorRequest' }
export const SignInAttemptsRequestRequestBody = { $ref: '#/components/requestBodies/CursorRequest' }

export const GenericErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Generic error',
}
export const IntrospectResponseResponse = {
  content: { 'application/json': { schema: resolver(IntrospectionSchema) } },
  description: 'Introspection object',
}
export const ItemUsagesResponseResponse = {
  content: { 'application/json': { schema: resolver(ItemUsageItemsSchema) } },
  description: 'Item usages response object',
}
export const SignInAttemptsResponseResponse = {
  content: { 'application/json': { schema: resolver(SignInAttemptItemsSchema) } },
  description: 'Sign-in attempts response object',
}
export const UnauthorizedErrorResponseResponse = {
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
  description: 'Unauthorized',
}

export const CursorExample = {
  summary: 'Used for continued calling with a cursor',
  value: { cursor: 'aGVsbG8hIGlzIGl0IG1lIHlvdSBhcmUgbG9va2luZyBmb3IK' },
}
export const ResetCursorExample = {
  summary: 'Used for reseting the cursor',
  value: { limit: 100, start_time: '2021-06-11T16:32:50-03:00' },
}
