import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PasswordLoginMethodSchema = type({}).describe(
  'Username and password login (`POST /auth/login`). No settings yet.',
)

export type PasswordLoginMethod = typeof PasswordLoginMethodSchema.infer

export const LoginMethodsSchema = type({ 'password?': PasswordLoginMethodSchema }).describe(
  'Login methods this server accepts, keyed by method. A missing key means the method is not offered.\nKeys are optional on purpose: discovery is read by clients of any version against servers of any\nversion, so new methods are added as new optional keys. Clients ignore keys they do not know.\n',
)

export type LoginMethods = typeof LoginMethodsSchema.infer

export const ServerInfoSchema = type({
  name: type('string').describe('Human-readable server product name.'),
  serverVersion: type('string').describe('Version of the running server build.'),
  specVersion: type('string').describe('Version of the OpenAPI document this server implements.'),
  setupRequired: type('boolean').describe('True until the first admin user has been created.'),
  loginMethods: LoginMethodsSchema,
}).describe('Public server description. Everything an add-server screen needs before login.')

export type ServerInfo = typeof ServerInfoSchema.infer

export const ValidationErrorSchema = type({
  field: type('string').describe(
    'Name of the offending query parameter, path parameter, or body field (dotted for nested).',
  ),
  message: type('string').describe('Why the value was rejected.'),
}).describe('One field-level validation failure.')

export type ValidationError = typeof ValidationErrorSchema.infer

export const ProblemSchema = type({
  'type?': type('string').describe(
    'URI reference identifying the problem type. Omitted while the problem carries no semantics\nbeyond its HTTP status code, which RFC 9457 defines as `about:blank`. Problems with their\nown semantics get their own URI; switch on `code` instead.\n',
  ),
  title: type('string').describe(
    'Short human-readable summary, the same for all occurrences of this problem type.',
  ),
  status: type('number.integer').describe('HTTP status code of this response.'),
  'detail?': type('string').describe(
    'Human-readable explanation specific to this occurrence. Omitted unless the server marked the text as safe to show clients.',
  ),
  code: type(
    "'validation' | 'unauthorized' | 'forbidden' | 'insufficient_scope' | 'not_found' | 'method_not_allowed' | 'setup_complete' | 'password_managed_externally' | 'payload_too_large' | 'rate_limited' | 'unavailable' | 'internal'",
  ).describe(
    'Machine-readable error code, and the value clients switch on. New codes may be added.',
  ),
  'referenceId?': type('string').describe(
    "Present on internal errors. Quote it when reporting a problem; it tags the server's log lines for this request.",
  ),
  'errors?': type(ValidationErrorSchema)
    .array()
    .describe('Per-field failures. Present only when `code` is `validation`.'),
}).describe('RFC 9457 problem details, returned for every 4xx and 5xx response.')

export type Problem = typeof ProblemSchema.infer

export const CoreCapabilitySchema = type({
  version: type('number.integer').describe('Module version. Bumped only on semantic change.'),
}).describe('The mandatory core module.')

export type CoreCapability = typeof CoreCapabilitySchema.infer

export const PasswordCapabilitySchema = type({
  version: type('number.integer').describe('Module version. Bumped only on semantic change.'),
}).describe('The password login module (login, first-admin setup, password change).')

export type PasswordCapability = typeof PasswordCapabilitySchema.infer

export const GrantsCapabilitySchema = type({
  version: type('number.integer').describe('Module version. Bumped only on semantic change.'),
}).describe(
  "The grants module (listing and revoking the user's own grants). Logout stays in core and needs no scope.",
)

export type GrantsCapability = typeof GrantsCapabilitySchema.infer

export const CapabilitiesSchema = type({
  'core?': CoreCapabilitySchema,
  'password?': PasswordCapabilitySchema,
  'grants?': GrantsCapabilitySchema,
}).describe(
  'Capability modules this server implements, keyed by module. Keys are optional; a missing key means the\nmodule is not implemented. New modules are added as new optional keys. These are server facts, not what\nthe calling grant may use.\n',
)

export type Capabilities = typeof CapabilitiesSchema.infer

export const ScopeSchema = type("'all' | 'read' | 'password' | 'grants'").describe(
  'A permission scope. Scopes mirror capability modules; `x:write` includes `x`. `all` appears only on\ngrants and means every scope the user is entitled to, now and in future releases. New scopes may be added.\n',
)

export type Scope = typeof ScopeSchema.infer

export const GrantSchema = type({
  id: type('string').describe('Grant id.'),
  name: type('string').describe('Label shown to the user.'),
  client: type('string').describe('Name of the client app that holds the grant.'),
  clientVersion: type('string | null').describe('Version of the client app, when it sent one.'),
  scopes: type(ScopeSchema).array().describe('Scopes this grant carries.'),
  provider: type('string').describe(
    'How the grant was created, for example `password` or `setup`. Free-form; new values may appear.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the grant was created.'),
  lastUsedAt: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('When the grant was last used, at a coarse granularity. Null until first use.'),
  lastUsedIp: type('string | null').describe('Client IP of the last use. Null until first use.'),
  current: type('boolean').describe('True for the grant that made this request.'),
}).describe('A long-lived grant held by one client of one user.')

export type Grant = typeof GrantSchema.infer

export const GrantListSchema = type({
  items: type(GrantSchema)
    .array()
    .describe('Grants on this page, by last use, most recent first; never-used grants last.'),
  total: type('number.integer').describe('Total number of grants.'),
  offset: type('number.integer').describe('Zero-based index of the first returned item.'),
  limit: type('number.integer').describe('Maximum number of items in this page.'),
}).describe("A page of the caller's grants.")

export type GrantList = typeof GrantListSchema.infer

export const LogoutResponseSchema = type({
  logoutUrl: type('string | null').describe(
    'Where to send the browser to finish logging out of an external provider. Null when there is nothing more to do.',
  ),
}).describe('Result of a logout.')

export type LogoutResponse = typeof LogoutResponseSchema.infer

export const ScopeRequestSchema = type('string')
  .and(/^[a-z][a-z-]*(:write)?$/)
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe(
    'A requested scope. Scopes the server does not know are dropped, not rejected, so newer clients keep working.',
  )

export type ScopeRequest = typeof ScopeRequestSchema.infer

export const CredentialsRequestSchema = type({
  username: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Login name.'),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Password.'),
  client: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Name of the client app.'),
  'clientVersion?': type('string')
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Version of the client app.'),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Label for this grant. Defaults to `client`.'),
  'scopes?': type(type(ScopeRequestSchema).array())
    .and(type('unknown[] <= 32'))
    .describe('Scopes the grant may hold. Omit for `all`.'),
}).describe('Username, password and client description for a login or first-admin setup.')

export type CredentialsRequest = typeof CredentialsRequestSchema.infer

export const AuthUserSchema = type({
  id: type('string').describe('User id.'),
  userName: type('string').describe('Login name.'),
  name: type('string').describe('Display name.'),
  isAdmin: type('boolean').describe('Whether the user is an administrator.'),
  passwordChangeable: type('boolean').describe(
    'Whether `POST /auth/password` can change this user\'s password. Clients hide "change password" when false.',
  ),
}).describe('The user a grant belongs to.')

export type AuthUser = typeof AuthUserSchema.infer

export const GrantCreatedSchema = type({
  secret: type('string')
    .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
    .describe('Opaque grant secret. Send it as `Authorization: Bearer <secret>`.'),
  grant: GrantSchema.describe('The new grant.'),
  user: AuthUserSchema.describe('The user the grant belongs to.'),
}).describe(
  'Returned by every login method. The secret is shown only here; store it and never parse it.',
)

export type GrantCreated = typeof GrantCreatedSchema.infer

export const PasswordChangeRequestSchema = type({
  currentPassword: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('The current password.'),
  newPassword: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('The new password.'),
  'revokeOtherGrants?': type('boolean').describe(
    'Revoke every other grant of the user. The calling grant always survives. Default true.',
  ),
}).describe("Change the caller's own password.")

export type PasswordChangeRequest = typeof PasswordChangeRequestSchema.infer

export const OffsetParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 0')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 2000')

export const WWWAuthenticateHeaderSchema = type('string')
export const ETagHeaderSchema = type('string')
export const CacheControlNoStoreHeaderSchema = type("'no-store'")

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    "Grant secret from a login method (`POST /auth/login`, `POST /auth/setup`). Opaque. The required scope is in each operation's `x-scope`.",
}

export const InternalErrorResponse = {
  description: 'Unexpected server failure. Details are in the server log.',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const UnauthorizedResponse = {
  description: 'Missing, invalid, or expired credentials.',
  headers: { 'WWW-Authenticate': { $ref: '#/components/headers/WWWAuthenticate' } },
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const NotModifiedResponse = {
  description: 'Not modified.',
  headers: { ETag: { $ref: '#/components/headers/ETag' } },
}
export const BadRequestResponse = {
  description: 'The request is malformed or fails validation.',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const ForbiddenResponse = {
  description: 'The caller is authenticated but not allowed to do this.',
  headers: { 'WWW-Authenticate': { $ref: '#/components/headers/WWWAuthenticate' } },
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const NotFoundResponse = {
  description: 'No such resource or endpoint.',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const PayloadTooLargeResponse = {
  description: 'The request body is too large (`payload_too_large`).',
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const TooManyRequestsResponse = {
  description: 'Rate limited (`rate_limited`). Retry after the `Retry-After` seconds.',
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying.',
      schema: type('number.integer'),
    },
  },
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const ConflictResponse = {
  description:
    "The request conflicts with the server's state, for example `setup_complete` or `password_managed_externally`.",
  content: { 'application/problem+json': { schema: ProblemSchema } },
}

export const getServerHandler = defineHandler({
  response: { '~standard': ServerInfoSchema['~standard'] },
})

export const getCapabilitiesHandler = defineHandler({
  response: { '~standard': CapabilitiesSchema['~standard'] },
})

export const getOpenapiJsonHandler = defineHandler({
  response: { '~standard': type({}).describe('OpenAPI 3.0 document.')['~standard'] },
})

export const getAuthGrantsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 2000'),
    })['~standard'],
  },
  response: { '~standard': GrantListSchema['~standard'] },
})

export const deleteAuthGrantsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
    })['~standard'],
  },
})

export const postAuthLogoutHandler = defineHandler({
  response: { '~standard': LogoutResponseSchema['~standard'] },
})

export const postAuthLoginHandler = defineHandler({
  json: { '~standard': CredentialsRequestSchema['~standard'] },
  response: { '~standard': GrantCreatedSchema['~standard'] },
})

export const postAuthSetupHandler = defineHandler({
  json: { '~standard': CredentialsRequestSchema['~standard'] },
  response: { '~standard': GrantCreatedSchema['~standard'] },
})

export const postAuthPasswordHandler = defineHandler({
  json: { '~standard': PasswordChangeRequestSchema['~standard'] },
})

export const getOpenapiYamlHandler = defineHandler({})
