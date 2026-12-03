import { t } from 'elysia'

export const PasswordLoginMethodSchema = t.Object(
  {},
  { description: 'Username and password login (`POST /auth/login`). No settings yet.' },
)

export const LoginMethodsSchema = t.Object(
  { password: t.Optional(PasswordLoginMethodSchema) },
  {
    description:
      'Login methods this server accepts, keyed by method. A missing key means the method is not offered.\nKeys are optional on purpose: discovery is read by clients of any version against servers of any\nversion, so new methods are added as new optional keys. Clients ignore keys they do not know.\n',
  },
)

export const ServerInfoSchema = t.Object(
  {
    name: t.String({ description: 'Human-readable server product name.' }),
    serverVersion: t.String({ description: 'Version of the running server build.' }),
    specVersion: t.String({
      description: 'Version of the OpenAPI document this server implements.',
    }),
    setupRequired: t.Boolean({ description: 'True until the first admin user has been created.' }),
    loginMethods: LoginMethodsSchema,
  },
  { description: 'Public server description. Everything an add-server screen needs before login.' },
)

export const ValidationErrorSchema = t.Object(
  {
    field: t.String({
      description:
        'Name of the offending query parameter, path parameter, or body field (dotted for nested).',
    }),
    message: t.String({ description: 'Why the value was rejected.' }),
  },
  { description: 'One field-level validation failure.' },
)

export const ProblemSchema = t.Object(
  {
    type: t.Optional(
      t.String({
        description:
          'URI reference identifying the problem type. Omitted while the problem carries no semantics\nbeyond its HTTP status code, which RFC 9457 defines as `about:blank`. Problems with their\nown semantics get their own URI; switch on `code` instead.\n',
      }),
    ),
    title: t.String({
      description:
        'Short human-readable summary, the same for all occurrences of this problem type.',
    }),
    status: t.Integer({
      maximum: 9007199254740991,
      description: 'HTTP status code of this response.',
    }),
    detail: t.Optional(
      t.String({
        description:
          'Human-readable explanation specific to this occurrence. Omitted unless the server marked the text as safe to show clients.',
      }),
    ),
    code: t.UnionEnum(
      [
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
      ],
      {
        description:
          'Machine-readable error code, and the value clients switch on. New codes may be added.',
        default: undefined,
      },
    ),
    referenceId: t.Optional(
      t.String({
        description:
          "Present on internal errors. Quote it when reporting a problem; it tags the server's log lines for this request.",
      }),
    ),
    errors: t.Optional(
      t.Array(ValidationErrorSchema, {
        description: 'Per-field failures. Present only when `code` is `validation`.',
      }),
    ),
  },
  { description: 'RFC 9457 problem details, returned for every 4xx and 5xx response.' },
)

export const CoreCapabilitySchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'Module version. Bumped only on semantic change.',
    }),
  },
  { description: 'The mandatory core module.' },
)

export const PasswordCapabilitySchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'Module version. Bumped only on semantic change.',
    }),
  },
  { description: 'The password login module (login, first-admin setup, password change).' },
)

export const GrantsCapabilitySchema = t.Object(
  {
    version: t.Integer({
      maximum: 9007199254740991,
      description: 'Module version. Bumped only on semantic change.',
    }),
  },
  {
    description:
      "The grants module (listing and revoking the user's own grants). Logout stays in core and needs no scope.",
  },
)

export const CapabilitiesSchema = t.Object(
  {
    core: t.Optional(CoreCapabilitySchema),
    password: t.Optional(PasswordCapabilitySchema),
    grants: t.Optional(GrantsCapabilitySchema),
  },
  {
    description:
      'Capability modules this server implements, keyed by module. Keys are optional; a missing key means the\nmodule is not implemented. New modules are added as new optional keys. These are server facts, not what\nthe calling grant may use.\n',
  },
)

export const ScopeSchema = t.UnionEnum(['all', 'read', 'password', 'grants'], {
  description:
    'A permission scope. Scopes mirror capability modules; `x:write` includes `x`. `all` appears only on\ngrants and means every scope the user is entitled to, now and in future releases. New scopes may be added.\n',
  default: undefined,
})

export const GrantSchema = t.Object(
  {
    id: t.String({ description: 'Grant id.' }),
    name: t.String({ description: 'Label shown to the user.' }),
    client: t.String({ description: 'Name of the client app that holds the grant.' }),
    clientVersion: t.Union([
      t.String({ description: 'Version of the client app, when it sent one.' }),
      t.Null(),
    ]),
    scopes: t.Array(ScopeSchema, { description: 'Scopes this grant carries.' }),
    provider: t.String({
      description:
        'How the grant was created, for example `password` or `setup`. Free-form; new values may appear.',
    }),
    createdAt: t.Date({ description: 'When the grant was created.' }),
    lastUsedAt: t.Union([
      t.Date({
        description: 'When the grant was last used, at a coarse granularity. Null until first use.',
      }),
      t.Null(),
    ]),
    lastUsedIp: t.Union([
      t.String({ description: 'Client IP of the last use. Null until first use.' }),
      t.Null(),
    ]),
    current: t.Boolean({ description: 'True for the grant that made this request.' }),
  },
  { description: 'A long-lived grant held by one client of one user.' },
)

export const GrantListSchema = t.Object(
  {
    items: t.Array(GrantSchema, {
      description: 'Grants on this page, by last use, most recent first; never-used grants last.',
    }),
    total: t.Integer({ maximum: 9007199254740991, description: 'Total number of grants.' }),
    offset: t.Integer({
      maximum: 9007199254740991,
      description: 'Zero-based index of the first returned item.',
    }),
    limit: t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum number of items in this page.',
    }),
  },
  { description: "A page of the caller's grants." },
)

export const LogoutResponseSchema = t.Object(
  {
    logoutUrl: t.Union([
      t.String({
        description:
          'Where to send the browser to finish logging out of an external provider. Null when there is nothing more to do.',
      }),
      t.Null(),
    ]),
  },
  { description: 'Result of a logout.' },
)

export const ScopeRequestSchema = t.String({
  pattern: '^[a-z][a-z-]*(:write)?$',
  maxLength: 64,
  description:
    'A requested scope. Scopes the server does not know are dropped, not rejected, so newer clients keep working.',
})

export const CredentialsRequestSchema = t.Object(
  {
    username: t.String({ minLength: 1, maxLength: 255, description: 'Login name.' }),
    password: t.String({ minLength: 1, maxLength: 1024, description: 'Password.' }),
    client: t.String({ minLength: 1, maxLength: 64, description: 'Name of the client app.' }),
    clientVersion: t.Optional(
      t.String({ maxLength: 32, description: 'Version of the client app.' }),
    ),
    name: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 64,
        description: 'Label for this grant. Defaults to `client`.',
      }),
    ),
    scopes: t.Optional(
      t.Array(ScopeRequestSchema, {
        maxItems: 32,
        description: 'Scopes the grant may hold. Omit for `all`.',
      }),
    ),
  },
  { description: 'Username, password and client description for a login or first-admin setup.' },
)

export const AuthUserSchema = t.Object(
  {
    id: t.String({ description: 'User id.' }),
    userName: t.String({ description: 'Login name.' }),
    name: t.String({ description: 'Display name.' }),
    isAdmin: t.Boolean({ description: 'Whether the user is an administrator.' }),
    passwordChangeable: t.Boolean({
      description:
        'Whether `POST /auth/password` can change this user\'s password. Clients hide "change password" when false.',
    }),
  },
  { description: 'The user a grant belongs to.' },
)

export const GrantCreatedSchema = t.Object(
  {
    secret: t.String({
      maxLength: 512,
      description: 'Opaque grant secret. Send it as `Authorization: Bearer <secret>`.',
    }),
    grant: GrantSchema,
    user: AuthUserSchema,
  },
  {
    description:
      'Returned by every login method. The secret is shown only here; store it and never parse it.',
  },
)

export const PasswordChangeRequestSchema = t.Object(
  {
    currentPassword: t.String({
      minLength: 1,
      maxLength: 1024,
      description: 'The current password.',
    }),
    newPassword: t.String({ minLength: 1, maxLength: 1024, description: 'The new password.' }),
    revokeOtherGrants: t.Optional(
      t.Boolean({
        description:
          'Revoke every other grant of the user. The calling grant always survives. Default true.',
        default: true,
      }),
    ),
  },
  { description: "Change the caller's own password." },
)
