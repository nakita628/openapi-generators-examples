import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PasswordLoginMethodSchema = z
  .object({})
  .meta({ description: 'Username and password login (`POST /auth/login`). No settings yet.' })

export type PasswordLoginMethod = z.infer<typeof PasswordLoginMethodSchema>

export const LoginMethodsSchema = z
  .object({ password: PasswordLoginMethodSchema.exactOptional() })
  .meta({
    description:
      'Login methods this server accepts, keyed by method. A missing key means the method is not offered.\nKeys are optional on purpose: discovery is read by clients of any version against servers of any\nversion, so new methods are added as new optional keys. Clients ignore keys they do not know.\n',
  })

export type LoginMethods = z.infer<typeof LoginMethodsSchema>

export const ServerInfoSchema = z
  .object({
    name: z.string().meta({ description: 'Human-readable server product name.' }),
    serverVersion: z.string().meta({ description: 'Version of the running server build.' }),
    specVersion: z
      .string()
      .meta({ description: 'Version of the OpenAPI document this server implements.' }),
    setupRequired: z
      .boolean()
      .meta({ description: 'True until the first admin user has been created.' }),
    loginMethods: LoginMethodsSchema,
  })
  .meta({
    description: 'Public server description. Everything an add-server screen needs before login.',
  })

export type ServerInfo = z.infer<typeof ServerInfoSchema>

export const ValidationErrorSchema = z
  .object({
    field: z
      .string()
      .meta({
        description:
          'Name of the offending query parameter, path parameter, or body field (dotted for nested).',
      }),
    message: z.string().meta({ description: 'Why the value was rejected.' }),
  })
  .meta({ description: 'One field-level validation failure.' })

export type ValidationError = z.infer<typeof ValidationErrorSchema>

export const ProblemSchema = z
  .object({
    type: z
      .string()
      .meta({
        description:
          'URI reference identifying the problem type. Omitted while the problem carries no semantics\nbeyond its HTTP status code, which RFC 9457 defines as `about:blank`. Problems with their\nown semantics get their own URI; switch on `code` instead.\n',
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description:
          'Short human-readable summary, the same for all occurrences of this problem type.',
      }),
    status: z.int().meta({ description: 'HTTP status code of this response.' }),
    detail: z
      .string()
      .meta({
        description:
          'Human-readable explanation specific to this occurrence. Omitted unless the server marked the text as safe to show clients.',
      })
      .exactOptional(),
    code: z
      .enum([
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
      ])
      .meta({
        description:
          'Machine-readable error code, and the value clients switch on. New codes may be added.',
      }),
    referenceId: z
      .string()
      .meta({
        description:
          "Present on internal errors. Quote it when reporting a problem; it tags the server's log lines for this request.",
      })
      .exactOptional(),
    errors: z
      .array(ValidationErrorSchema)
      .meta({ description: 'Per-field failures. Present only when `code` is `validation`.' })
      .exactOptional(),
  })
  .meta({ description: 'RFC 9457 problem details, returned for every 4xx and 5xx response.' })

export type Problem = z.infer<typeof ProblemSchema>

export const CoreCapabilitySchema = z
  .object({
    version: z.int().meta({ description: 'Module version. Bumped only on semantic change.' }),
  })
  .meta({ description: 'The mandatory core module.' })

export type CoreCapability = z.infer<typeof CoreCapabilitySchema>

export const PasswordCapabilitySchema = z
  .object({
    version: z.int().meta({ description: 'Module version. Bumped only on semantic change.' }),
  })
  .meta({ description: 'The password login module (login, first-admin setup, password change).' })

export type PasswordCapability = z.infer<typeof PasswordCapabilitySchema>

export const GrantsCapabilitySchema = z
  .object({
    version: z.int().meta({ description: 'Module version. Bumped only on semantic change.' }),
  })
  .meta({
    description:
      "The grants module (listing and revoking the user's own grants). Logout stays in core and needs no scope.",
  })

export type GrantsCapability = z.infer<typeof GrantsCapabilitySchema>

export const CapabilitiesSchema = z
  .object({
    core: CoreCapabilitySchema.exactOptional(),
    password: PasswordCapabilitySchema.exactOptional(),
    grants: GrantsCapabilitySchema.exactOptional(),
  })
  .meta({
    description:
      'Capability modules this server implements, keyed by module. Keys are optional; a missing key means the\nmodule is not implemented. New modules are added as new optional keys. These are server facts, not what\nthe calling grant may use.\n',
  })

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const ScopeSchema = z
  .enum(['all', 'read', 'password', 'grants'])
  .meta({
    description:
      'A permission scope. Scopes mirror capability modules; `x:write` includes `x`. `all` appears only on\ngrants and means every scope the user is entitled to, now and in future releases. New scopes may be added.\n',
  })

export type Scope = z.infer<typeof ScopeSchema>

export const GrantSchema = z
  .object({
    id: z.string().meta({ description: 'Grant id.' }),
    name: z.string().meta({ description: 'Label shown to the user.' }),
    client: z.string().meta({ description: 'Name of the client app that holds the grant.' }),
    clientVersion: z
      .string()
      .nullable()
      .meta({ description: 'Version of the client app, when it sent one.' }),
    scopes: z.array(ScopeSchema).meta({ description: 'Scopes this grant carries.' }),
    provider: z
      .string()
      .meta({
        description:
          'How the grant was created, for example `password` or `setup`. Free-form; new values may appear.',
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the grant was created.' }),
    lastUsedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({
        description: 'When the grant was last used, at a coarse granularity. Null until first use.',
      }),
    lastUsedIp: z
      .string()
      .nullable()
      .meta({ description: 'Client IP of the last use. Null until first use.' }),
    current: z.boolean().meta({ description: 'True for the grant that made this request.' }),
  })
  .meta({ description: 'A long-lived grant held by one client of one user.' })

export type Grant = z.infer<typeof GrantSchema>

export const GrantListSchema = z
  .object({
    items: z
      .array(GrantSchema)
      .meta({
        description: 'Grants on this page, by last use, most recent first; never-used grants last.',
      }),
    total: z.int().meta({ description: 'Total number of grants.' }),
    offset: z.int().meta({ description: 'Zero-based index of the first returned item.' }),
    limit: z.int().meta({ description: 'Maximum number of items in this page.' }),
  })
  .meta({ description: "A page of the caller's grants." })

export type GrantList = z.infer<typeof GrantListSchema>

export const LogoutResponseSchema = z
  .object({
    logoutUrl: z
      .string()
      .nullable()
      .meta({
        description:
          'Where to send the browser to finish logging out of an external provider. Null when there is nothing more to do.',
      }),
  })
  .meta({ description: 'Result of a logout.' })

export type LogoutResponse = z.infer<typeof LogoutResponseSchema>

export const ScopeRequestSchema = z
  .string()
  .regex(/^[a-z][a-z-]*(:write)?$/)
  .max(64)
  .meta({
    description:
      'A requested scope. Scopes the server does not know are dropped, not rejected, so newer clients keep working.',
  })

export type ScopeRequest = z.infer<typeof ScopeRequestSchema>

export const CredentialsRequestSchema = z
  .object({
    username: z.string().min(1).max(255).meta({ description: 'Login name.' }),
    password: z.string().min(1).max(1024).meta({ description: 'Password.' }),
    client: z.string().min(1).max(64).meta({ description: 'Name of the client app.' }),
    clientVersion: z
      .string()
      .max(32)
      .meta({ description: 'Version of the client app.' })
      .exactOptional(),
    name: z
      .string()
      .min(1)
      .max(64)
      .meta({ description: 'Label for this grant. Defaults to `client`.' })
      .exactOptional(),
    scopes: z
      .array(ScopeRequestSchema)
      .max(32)
      .meta({ description: 'Scopes the grant may hold. Omit for `all`.' })
      .exactOptional(),
  })
  .meta({
    description: 'Username, password and client description for a login or first-admin setup.',
  })

export type CredentialsRequest = z.infer<typeof CredentialsRequestSchema>

export const AuthUserSchema = z
  .object({
    id: z.string().meta({ description: 'User id.' }),
    userName: z.string().meta({ description: 'Login name.' }),
    name: z.string().meta({ description: 'Display name.' }),
    isAdmin: z.boolean().meta({ description: 'Whether the user is an administrator.' }),
    passwordChangeable: z
      .boolean()
      .meta({
        description:
          'Whether `POST /auth/password` can change this user\'s password. Clients hide "change password" when false.',
      }),
  })
  .meta({ description: 'The user a grant belongs to.' })

export type AuthUser = z.infer<typeof AuthUserSchema>

export const GrantCreatedSchema = z
  .object({
    secret: z
      .string()
      .max(512)
      .meta({ description: 'Opaque grant secret. Send it as `Authorization: Bearer <secret>`.' }),
    grant: GrantSchema.meta({ description: 'The new grant.' }),
    user: AuthUserSchema.meta({ description: 'The user the grant belongs to.' }),
  })
  .meta({
    description:
      'Returned by every login method. The secret is shown only here; store it and never parse it.',
  })

export type GrantCreated = z.infer<typeof GrantCreatedSchema>

export const PasswordChangeRequestSchema = z
  .object({
    currentPassword: z.string().min(1).max(1024).meta({ description: 'The current password.' }),
    newPassword: z.string().min(1).max(1024).meta({ description: 'The new password.' }),
    revokeOtherGrants: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Revoke every other grant of the user. The calling grant always survives. Default true.',
      })
      .exactOptional(),
  })
  .meta({ description: "Change the caller's own password." })

export type PasswordChangeRequest = z.infer<typeof PasswordChangeRequestSchema>

export const OffsetParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(0),
  )
  .default(0)
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(2000),
  )
  .default(100)

export const WWWAuthenticateHeaderSchema = z.string()
export const ETagHeaderSchema = z.string()
export const CacheControlNoStoreHeaderSchema = z.literal('no-store')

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
  headers: { 'Retry-After': { description: 'Seconds to wait before retrying.', schema: z.int() } },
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
  response: z.object({}).meta({ description: 'OpenAPI 3.0 document.' }),
})

export const getAuthGrantsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(2000),
      )
      .default(100)
      .exactOptional(),
  }),
  response: GrantListSchema,
})

export const deleteAuthGrantsIdHandler = defineHandler({
  param: z.object({ id: z.string().max(64) }),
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
