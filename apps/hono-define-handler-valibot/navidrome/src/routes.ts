import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PasswordLoginMethodSchema = v.pipe(
  v.object({}),
  v.description('Username and password login (`POST /auth/login`). No settings yet.'),
)

export type PasswordLoginMethod = v.InferOutput<typeof PasswordLoginMethodSchema>

export const LoginMethodsSchema = v.pipe(
  v.partial(v.object({ password: PasswordLoginMethodSchema })),
  v.description(
    'Login methods this server accepts, keyed by method. A missing key means the method is not offered.\nKeys are optional on purpose: discovery is read by clients of any version against servers of any\nversion, so new methods are added as new optional keys. Clients ignore keys they do not know.\n',
  ),
)

export type LoginMethods = v.InferOutput<typeof LoginMethodsSchema>

export const ServerInfoSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Human-readable server product name.')),
    serverVersion: v.pipe(v.string(), v.description('Version of the running server build.')),
    specVersion: v.pipe(
      v.string(),
      v.description('Version of the OpenAPI document this server implements.'),
    ),
    setupRequired: v.pipe(
      v.boolean(),
      v.description('True until the first admin user has been created.'),
    ),
    loginMethods: LoginMethodsSchema,
  }),
  v.description('Public server description. Everything an add-server screen needs before login.'),
)

export type ServerInfo = v.InferOutput<typeof ServerInfoSchema>

export const ValidationErrorSchema = v.pipe(
  v.object({
    field: v.pipe(
      v.string(),
      v.description(
        'Name of the offending query parameter, path parameter, or body field (dotted for nested).',
      ),
    ),
    message: v.pipe(v.string(), v.description('Why the value was rejected.')),
  }),
  v.description('One field-level validation failure.'),
)

export type ValidationError = v.InferOutput<typeof ValidationErrorSchema>

export const ProblemSchema = v.pipe(
  v.object({
    type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URI reference identifying the problem type. Omitted while the problem carries no semantics\nbeyond its HTTP status code, which RFC 9457 defines as `about:blank`. Problems with their\nown semantics get their own URI; switch on `code` instead.\n',
        ),
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description(
        'Short human-readable summary, the same for all occurrences of this problem type.',
      ),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('HTTP status code of this response.'),
    ),
    detail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Human-readable explanation specific to this occurrence. Omitted unless the server marked the text as safe to show clients.',
        ),
      ),
    ),
    code: v.pipe(
      v.picklist([
        'validation',
        'unauthorized',
        'forbidden',
        'insufficient_scope',
        'not_found',
        'method_not_allowed',
        'setup_complete',
        'password_managed_externally',
        'payload_too_large',
        'rate_limited',
        'unavailable',
        'internal',
      ]),
      v.description(
        'Machine-readable error code, and the value clients switch on. New codes may be added.',
      ),
    ),
    referenceId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Present on internal errors. Quote it when reporting a problem; it tags the server's log lines for this request.",
        ),
      ),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ValidationErrorSchema),
        v.description('Per-field failures. Present only when `code` is `validation`.'),
      ),
    ),
  }),
  v.description('RFC 9457 problem details, returned for every 4xx and 5xx response.'),
)

export type Problem = v.InferOutput<typeof ProblemSchema>

export const CoreCapabilitySchema = v.pipe(
  v.object({
    version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Module version. Bumped only on semantic change.'),
    ),
  }),
  v.description('The mandatory core module.'),
)

export type CoreCapability = v.InferOutput<typeof CoreCapabilitySchema>

export const PasswordCapabilitySchema = v.pipe(
  v.object({
    version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Module version. Bumped only on semantic change.'),
    ),
  }),
  v.description('The password login module (login, first-admin setup, password change).'),
)

export type PasswordCapability = v.InferOutput<typeof PasswordCapabilitySchema>

export const GrantsCapabilitySchema = v.pipe(
  v.object({
    version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Module version. Bumped only on semantic change.'),
    ),
  }),
  v.description(
    "The grants module (listing and revoking the user's own grants). Logout stays in core and needs no scope.",
  ),
)

export type GrantsCapability = v.InferOutput<typeof GrantsCapabilitySchema>

export const CapabilitiesSchema = v.pipe(
  v.partial(
    v.object({
      core: CoreCapabilitySchema,
      password: PasswordCapabilitySchema,
      grants: GrantsCapabilitySchema,
    }),
  ),
  v.description(
    'Capability modules this server implements, keyed by module. Keys are optional; a missing key means the\nmodule is not implemented. New modules are added as new optional keys. These are server facts, not what\nthe calling grant may use.\n',
  ),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const ScopeSchema = v.pipe(
  v.picklist(['all', 'read', 'password', 'grants']),
  v.description(
    'A permission scope. Scopes mirror capability modules; `x:write` includes `x`. `all` appears only on\ngrants and means every scope the user is entitled to, now and in future releases. New scopes may be added.\n',
  ),
)

export type Scope = v.InferOutput<typeof ScopeSchema>

export const GrantSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('Grant id.')),
    name: v.pipe(v.string(), v.description('Label shown to the user.')),
    client: v.pipe(v.string(), v.description('Name of the client app that holds the grant.')),
    clientVersion: v.pipe(
      v.nullable(v.string()),
      v.description('Version of the client app, when it sent one.'),
    ),
    scopes: v.pipe(v.array(ScopeSchema), v.description('Scopes this grant carries.')),
    provider: v.pipe(
      v.string(),
      v.description(
        'How the grant was created, for example `password` or `setup`. Free-form; new values may appear.',
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('When the grant was created.'),
    ),
    lastUsedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('When the grant was last used, at a coarse granularity. Null until first use.'),
    ),
    lastUsedIp: v.pipe(
      v.nullable(v.string()),
      v.description('Client IP of the last use. Null until first use.'),
    ),
    current: v.pipe(v.boolean(), v.description('True for the grant that made this request.')),
  }),
  v.description('A long-lived grant held by one client of one user.'),
)

export type Grant = v.InferOutput<typeof GrantSchema>

export const GrantListSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(GrantSchema),
      v.description('Grants on this page, by last use, most recent first; never-used grants last.'),
    ),
    total: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of grants.')),
    offset: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Zero-based index of the first returned item.'),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of items in this page.'),
    ),
  }),
  v.description("A page of the caller's grants."),
)

export type GrantList = v.InferOutput<typeof GrantListSchema>

export const LogoutResponseSchema = v.pipe(
  v.object({
    logoutUrl: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Where to send the browser to finish logging out of an external provider. Null when there is nothing more to do.',
      ),
    ),
  }),
  v.description('Result of a logout.'),
)

export type LogoutResponse = v.InferOutput<typeof LogoutResponseSchema>

export const ScopeRequestSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-z][a-z-]*(:write)?$/), v.maxCodePoints(64)),
  v.description(
    'A requested scope. Scopes the server does not know are dropped, not rejected, so newer clients keep working.',
  ),
)

export type ScopeRequest = v.InferOutput<typeof ScopeRequestSchema>

export const CredentialsRequestSchema = v.pipe(
  v.object({
    username: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Login name.'),
    ),
    password: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description('Password.'),
    ),
    client: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
      v.description('Name of the client app.'),
    ),
    clientVersion: v.optional(
      v.pipe(v.pipe(v.string(), v.maxCodePoints(32)), v.description('Version of the client app.')),
    ),
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Label for this grant. Defaults to `client`.'),
      ),
    ),
    scopes: v.optional(
      v.pipe(
        v.pipe(v.array(ScopeRequestSchema), v.maxLength(32)),
        v.description('Scopes the grant may hold. Omit for `all`.'),
      ),
    ),
  }),
  v.description('Username, password and client description for a login or first-admin setup.'),
)

export type CredentialsRequest = v.InferOutput<typeof CredentialsRequestSchema>

export const AuthUserSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('User id.')),
    userName: v.pipe(v.string(), v.description('Login name.')),
    name: v.pipe(v.string(), v.description('Display name.')),
    isAdmin: v.pipe(v.boolean(), v.description('Whether the user is an administrator.')),
    passwordChangeable: v.pipe(
      v.boolean(),
      v.description(
        'Whether `POST /auth/password` can change this user\'s password. Clients hide "change password" when false.',
      ),
    ),
  }),
  v.description('The user a grant belongs to.'),
)

export type AuthUser = v.InferOutput<typeof AuthUserSchema>

export const GrantCreatedSchema = v.pipe(
  v.object({
    secret: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(512)),
      v.description('Opaque grant secret. Send it as `Authorization: Bearer <secret>`.'),
    ),
    grant: v.pipe(GrantSchema, v.description('The new grant.')),
    user: v.pipe(AuthUserSchema, v.description('The user the grant belongs to.')),
  }),
  v.description(
    'Returned by every login method. The secret is shown only here; store it and never parse it.',
  ),
)

export type GrantCreated = v.InferOutput<typeof GrantCreatedSchema>

export const PasswordChangeRequestSchema = v.pipe(
  v.object({
    currentPassword: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description('The current password.'),
    ),
    newPassword: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.description('The new password.'),
    ),
    revokeOtherGrants: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Revoke every other grant of the user. The calling grant always survives. Default true.',
      ),
    ),
  }),
  v.description("Change the caller's own password."),
)

export type PasswordChangeRequest = v.InferOutput<typeof PasswordChangeRequestSchema>

export const OffsetParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
    ),
    '0',
  ),
  v.metadata({ default: 0 }),
)
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(2000),
    ),
    '100',
  ),
  v.metadata({ default: 100 }),
)

export const WWWAuthenticateHeaderSchema = v.string()
export const ETagHeaderSchema = v.string()
export const CacheControlNoStoreHeaderSchema = v.literal('no-store')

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
      schema: v.pipe(v.number(), v.integer()),
    },
  },
  content: { 'application/problem+json': { schema: ProblemSchema } },
}
export const ConflictResponse = {
  description:
    "The request conflicts with the server's state, for example `setup_complete` or `password_managed_externally`.",
  content: { 'application/problem+json': { schema: ProblemSchema } },
}

export const getServerHandler = defineHandler({ response: ServerInfoSchema })

export const getCapabilitiesHandler = defineHandler({ response: CapabilitiesSchema })

export const getOpenapiJsonHandler = defineHandler({
  response: v.pipe(v.object({}), v.description('OpenAPI 3.0 document.')),
})

export const getAuthGrantsHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(2000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  response: GrantListSchema,
})

export const deleteAuthGrantsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.maxCodePoints(64)) }),
})

export const postAuthLogoutHandler = defineHandler({ response: LogoutResponseSchema })

export const postAuthLoginHandler = defineHandler({
  json: CredentialsRequestSchema,
  response: GrantCreatedSchema,
})

export const postAuthSetupHandler = defineHandler({
  json: CredentialsRequestSchema,
  response: GrantCreatedSchema,
})

export const postAuthPasswordHandler = defineHandler({ json: PasswordChangeRequestSchema })

export const getOpenapiYamlHandler = defineHandler({})
