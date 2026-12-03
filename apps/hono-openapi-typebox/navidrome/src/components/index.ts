import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const PasswordLoginMethodSchema = Type.Object(
  {},
  {
    ref: 'PasswordLoginMethod',
    description: 'Username and password login (`POST /auth/login`). No settings yet.',
  },
)

export type PasswordLoginMethod = Static<typeof PasswordLoginMethodSchema>

export const LoginMethodsSchema = Type.Object(
  { password: Type.Optional(PasswordLoginMethodSchema) },
  {
    ref: 'LoginMethods',
    description:
      'Login methods this server accepts, keyed by method. A missing key means the method is not offered.\nKeys are optional on purpose: discovery is read by clients of any version against servers of any\nversion, so new methods are added as new optional keys. Clients ignore keys they do not know.\n',
  },
)

export type LoginMethods = Static<typeof LoginMethodsSchema>

export const ServerInfoSchema = Type.Object(
  {
    name: Type.String({ description: 'Human-readable server product name.' }),
    serverVersion: Type.String({ description: 'Version of the running server build.' }),
    specVersion: Type.String({
      description: 'Version of the OpenAPI document this server implements.',
    }),
    setupRequired: Type.Boolean({
      description: 'True until the first admin user has been created.',
    }),
    loginMethods: LoginMethodsSchema,
  },
  {
    ref: 'ServerInfo',
    description: 'Public server description. Everything an add-server screen needs before login.',
  },
)

export type ServerInfo = Static<typeof ServerInfoSchema>

export const ValidationErrorSchema = Type.Object(
  {
    field: Type.String({
      description:
        'Name of the offending query parameter, path parameter, or body field (dotted for nested).',
    }),
    message: Type.String({ description: 'Why the value was rejected.' }),
  },
  { ref: 'ValidationError', description: 'One field-level validation failure.' },
)

export type ValidationError = Static<typeof ValidationErrorSchema>

export const ProblemSchema = Type.Object(
  {
    type: Type.Optional(
      Type.String({
        description:
          'URI reference identifying the problem type. Omitted while the problem carries no semantics\nbeyond its HTTP status code, which RFC 9457 defines as `about:blank`. Problems with their\nown semantics get their own URI; switch on `code` instead.\n',
      }),
    ),
    title: Type.String({
      description:
        'Short human-readable summary, the same for all occurrences of this problem type.',
    }),
    status: Type.Integer({ description: 'HTTP status code of this response.' }),
    detail: Type.Optional(
      Type.String({
        description:
          'Human-readable explanation specific to this occurrence. Omitted unless the server marked the text as safe to show clients.',
      }),
    ),
    code: Type.Union(
      [
        Type.Literal('validation'),
        Type.Literal('unauthorized'),
        Type.Literal('forbidden'),
        Type.Literal('insufficient_scope'),
        Type.Literal('not_found'),
        Type.Literal('method_not_allowed'),
        Type.Literal('setup_complete'),
        Type.Literal('password_managed_externally'),
        Type.Literal('payload_too_large'),
        Type.Literal('rate_limited'),
        Type.Literal('unavailable'),
        Type.Literal('internal'),
      ],
      {
        description:
          'Machine-readable error code, and the value clients switch on. New codes may be added.',
      },
    ),
    referenceId: Type.Optional(
      Type.String({
        description:
          "Present on internal errors. Quote it when reporting a problem; it tags the server's log lines for this request.",
      }),
    ),
    errors: Type.Optional(
      Type.Array(ValidationErrorSchema, {
        description: 'Per-field failures. Present only when `code` is `validation`.',
      }),
    ),
  },
  {
    ref: 'Problem',
    description: 'RFC 9457 problem details, returned for every 4xx and 5xx response.',
  },
)

export type Problem = Static<typeof ProblemSchema>

export const CoreCapabilitySchema = Type.Object(
  { version: Type.Integer({ description: 'Module version. Bumped only on semantic change.' }) },
  { ref: 'CoreCapability', description: 'The mandatory core module.' },
)

export type CoreCapability = Static<typeof CoreCapabilitySchema>

export const PasswordCapabilitySchema = Type.Object(
  { version: Type.Integer({ description: 'Module version. Bumped only on semantic change.' }) },
  {
    ref: 'PasswordCapability',
    description: 'The password login module (login, first-admin setup, password change).',
  },
)

export type PasswordCapability = Static<typeof PasswordCapabilitySchema>

export const GrantsCapabilitySchema = Type.Object(
  { version: Type.Integer({ description: 'Module version. Bumped only on semantic change.' }) },
  {
    ref: 'GrantsCapability',
    description:
      "The grants module (listing and revoking the user's own grants). Logout stays in core and needs no scope.",
  },
)

export type GrantsCapability = Static<typeof GrantsCapabilitySchema>

export const CapabilitiesSchema = Type.Object(
  {
    core: Type.Optional(CoreCapabilitySchema),
    password: Type.Optional(PasswordCapabilitySchema),
    grants: Type.Optional(GrantsCapabilitySchema),
  },
  {
    ref: 'Capabilities',
    description:
      'Capability modules this server implements, keyed by module. Keys are optional; a missing key means the\nmodule is not implemented. New modules are added as new optional keys. These are server facts, not what\nthe calling grant may use.\n',
  },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const ScopeSchema = Type.Union(
  [Type.Literal('all'), Type.Literal('read'), Type.Literal('password'), Type.Literal('grants')],
  {
    ref: 'Scope',
    description:
      'A permission scope. Scopes mirror capability modules; `x:write` includes `x`. `all` appears only on\ngrants and means every scope the user is entitled to, now and in future releases. New scopes may be added.\n',
  },
)

export type Scope = Static<typeof ScopeSchema>

export const GrantSchema = Type.Object(
  {
    id: Type.String({ description: 'Grant id.' }),
    name: Type.String({ description: 'Label shown to the user.' }),
    client: Type.String({ description: 'Name of the client app that holds the grant.' }),
    clientVersion: Type.Union([
      Type.String({ description: 'Version of the client app, when it sent one.' }),
      Type.Null(),
    ]),
    scopes: Type.Array(ScopeSchema, { description: 'Scopes this grant carries.' }),
    provider: Type.String({
      description:
        'How the grant was created, for example `password` or `setup`. Free-form; new values may appear.',
    }),
    createdAt: Type.String({ format: 'date-time', description: 'When the grant was created.' }),
    lastUsedAt: Type.Union([
      Type.String({
        format: 'date-time',
        description: 'When the grant was last used, at a coarse granularity. Null until first use.',
      }),
      Type.Null(),
    ]),
    lastUsedIp: Type.Union([
      Type.String({ description: 'Client IP of the last use. Null until first use.' }),
      Type.Null(),
    ]),
    current: Type.Boolean({ description: 'True for the grant that made this request.' }),
  },
  { ref: 'Grant', description: 'A long-lived grant held by one client of one user.' },
)

export type Grant = Static<typeof GrantSchema>

export const GrantListSchema = Type.Object(
  {
    items: Type.Array(GrantSchema, {
      description: 'Grants on this page, by last use, most recent first; never-used grants last.',
    }),
    total: Type.Integer({ description: 'Total number of grants.' }),
    offset: Type.Integer({ description: 'Zero-based index of the first returned item.' }),
    limit: Type.Integer({ description: 'Maximum number of items in this page.' }),
  },
  { ref: 'GrantList', description: "A page of the caller's grants." },
)

export type GrantList = Static<typeof GrantListSchema>

export const LogoutResponseSchema = Type.Object(
  {
    logoutUrl: Type.Union([
      Type.String({
        description:
          'Where to send the browser to finish logging out of an external provider. Null when there is nothing more to do.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'LogoutResponse', description: 'Result of a logout.' },
)

export type LogoutResponse = Static<typeof LogoutResponseSchema>

export const ScopeRequestSchema = Type.String({
  ref: 'ScopeRequest',
  pattern: '^[a-z][a-z-]*(:write)?$',
  maxLength: 64,
  description:
    'A requested scope. Scopes the server does not know are dropped, not rejected, so newer clients keep working.',
})

export type ScopeRequest = Static<typeof ScopeRequestSchema>

export const CredentialsRequestSchema = Type.Object(
  {
    username: Type.String({ minLength: 1, maxLength: 255, description: 'Login name.' }),
    password: Type.String({ minLength: 1, maxLength: 1024, description: 'Password.' }),
    client: Type.String({ minLength: 1, maxLength: 64, description: 'Name of the client app.' }),
    clientVersion: Type.Optional(
      Type.String({ maxLength: 32, description: 'Version of the client app.' }),
    ),
    name: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description: 'Label for this grant. Defaults to `client`.',
      }),
    ),
    scopes: Type.Optional(
      Type.Array(ScopeRequestSchema, {
        maxItems: 32,
        description: 'Scopes the grant may hold. Omit for `all`.',
      }),
    ),
  },
  {
    ref: 'CredentialsRequest',
    description: 'Username, password and client description for a login or first-admin setup.',
  },
)

export type CredentialsRequest = Static<typeof CredentialsRequestSchema>

export const AuthUserSchema = Type.Object(
  {
    id: Type.String({ description: 'User id.' }),
    userName: Type.String({ description: 'Login name.' }),
    name: Type.String({ description: 'Display name.' }),
    isAdmin: Type.Boolean({ description: 'Whether the user is an administrator.' }),
    passwordChangeable: Type.Boolean({
      description:
        'Whether `POST /auth/password` can change this user\'s password. Clients hide "change password" when false.',
    }),
  },
  { ref: 'AuthUser', description: 'The user a grant belongs to.' },
)

export type AuthUser = Static<typeof AuthUserSchema>

export const GrantCreatedSchema = Type.Object(
  {
    secret: Type.String({
      maxLength: 512,
      description: 'Opaque grant secret. Send it as `Authorization: Bearer <secret>`.',
    }),
    grant: GrantSchema,
    user: AuthUserSchema,
  },
  {
    ref: 'GrantCreated',
    description:
      'Returned by every login method. The secret is shown only here; store it and never parse it.',
  },
)

export type GrantCreated = Static<typeof GrantCreatedSchema>

export const PasswordChangeRequestSchema = Type.Object(
  {
    currentPassword: Type.String({
      minLength: 1,
      maxLength: 1024,
      description: 'The current password.',
    }),
    newPassword: Type.String({ minLength: 1, maxLength: 1024, description: 'The new password.' }),
    revokeOtherGrants: Type.Optional(
      Type.Boolean({
        description:
          'Revoke every other grant of the user. The calling grant always survives. Default true.',
        default: true,
      }),
    ),
  },
  { ref: 'PasswordChangeRequest', description: "Change the caller's own password." },
)

export type PasswordChangeRequest = Static<typeof PasswordChangeRequestSchema>

export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 2000,
          () => 'must be <= 2000',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)

export const WWWAuthenticateHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const ETagHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const CacheControlNoStoreHeaderSchema = resolver(
  toStandardSchemaV1(Type.Literal('no-store')),
)

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    "Grant secret from a login method (`POST /auth/login`, `POST /auth/setup`). Opaque. The required scope is in each operation's `x-scope`.",
}

export const InternalErrorResponse = {
  description: 'Unexpected server failure. Details are in the server log.',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const UnauthorizedResponse = {
  description: 'Missing, invalid, or expired credentials.',
  headers: { 'WWW-Authenticate': { $ref: '#/components/headers/WWWAuthenticate' } },
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const NotModifiedResponse = {
  description: 'Not modified.',
  headers: { ETag: { $ref: '#/components/headers/ETag' } },
}
export const BadRequestResponse = {
  description: 'The request is malformed or fails validation.',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const ForbiddenResponse = {
  description: 'The caller is authenticated but not allowed to do this.',
  headers: { 'WWW-Authenticate': { $ref: '#/components/headers/WWWAuthenticate' } },
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const NotFoundResponse = {
  description: 'No such resource or endpoint.',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const PayloadTooLargeResponse = {
  description: 'The request body is too large (`payload_too_large`).',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const TooManyRequestsResponse = {
  description: 'Rate limited (`rate_limited`). Retry after the `Retry-After` seconds.',
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying.',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const ConflictResponse = {
  description:
    "The request conflicts with the server's state, for example `setup_complete` or `password_managed_externally`.",
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
