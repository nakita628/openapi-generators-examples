import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const SimpleSuccessSchema = type({ 'success?': 'boolean' }).configure({
  ref: 'SimpleSuccess',
})

export type SimpleSuccess = typeof SimpleSuccessSchema.infer

export const SimpleErrorSchema = type({ 'error?': 'string' }).configure({ ref: 'SimpleError' })

export type SimpleError = typeof SimpleErrorSchema.infer

export const ShareLinkEntrySchema = type({
  'folder?': 'string',
  'file?': 'string',
  'expires?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'password?': 'string | null',
  'token?': 'string',
  'sourceId?': 'string',
  'sourceName?': 'string',
}).configure({ ref: 'ShareLinkEntry' })

export type ShareLinkEntry = typeof ShareLinkEntrySchema.infer

export const ShareLinksMapSchema = type({ '[string]': ShareLinkEntrySchema }).configure({
  ref: 'ShareLinksMap',
})

export type ShareLinksMap = typeof ShareLinksMapSchema.infer

export const ShareFolderLinkEntrySchema = type({
  'folder?': 'string',
  'expires?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'password?': 'string | null',
  'allowUpload?': 'number.integer',
  'token?': 'string',
  'sourceId?': 'string',
  'sourceName?': 'string',
}).configure({ ref: 'ShareFolderLinkEntry' })

export type ShareFolderLinkEntry = typeof ShareFolderLinkEntrySchema.infer

export const ShareFolderLinksMapSchema = type({ '[string]': ShareFolderLinkEntrySchema }).configure(
  { ref: 'ShareFolderLinksMap' },
)

export type ShareFolderLinksMap = typeof ShareFolderLinksMapSchema.infer

export const LoginOptionsPublicSchema = type({
  'disableFormLogin?': 'boolean',
  'disableBasicAuth?': 'boolean',
  'disableOIDCLogin?': 'boolean',
}).configure({ ref: 'LoginOptionsPublic' })

export type LoginOptionsPublic = typeof LoginOptionsPublicSchema.infer

export const LoginOptionsAdminExtraSchema = type({
  'authBypass?': 'boolean | null',
  'authHeaderName?': 'string | null',
}).configure({ ref: 'LoginOptionsAdminExtra' })

export type LoginOptionsAdminExtra = typeof LoginOptionsAdminExtraSchema.infer

export const OIDCConfigPublicSchema = type({
  'providerUrl?': 'string',
  'redirectUri?': 'string',
}).configure({ ref: 'OIDCConfigPublic' })

export type OIDCConfigPublic = typeof OIDCConfigPublicSchema.infer

export const AdminGetConfigPublicSchema = type({
  header_title: 'string',
  loginOptions: LoginOptionsPublicSchema,
  globalOtpauthUrl: 'string',
  enableWebDAV: 'boolean',
  sharedMaxUploadSize: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  uploads: type({
    'resumableChunkMb?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0.5)
      .atMost(100),
    'resumableTtlHours?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0.5)
      .atMost(168),
    '+': 'reject',
  }),
  oidc: OIDCConfigPublicSchema,
}).configure({ ref: 'AdminGetConfigPublic' })

export type AdminGetConfigPublic = typeof AdminGetConfigPublicSchema.infer

export const AdminGetConfigAdminSchema = type(AdminGetConfigPublicSchema)
  .and(type({ 'loginOptions?': type(LoginOptionsPublicSchema).and(LoginOptionsAdminExtraSchema) }))
  .configure({ ref: 'AdminGetConfigAdmin' })

export type AdminGetConfigAdmin = typeof AdminGetConfigAdminSchema.infer

export const AdminUpdateConfigRequestSchema = type({
  'header_title?': type('string').narrow(
    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
  ),
  'loginOptions?': type({
    'disableFormLogin?': 'boolean',
    'disableBasicAuth?': 'boolean',
    'disableOIDCLogin?': type('boolean').describe('false = OIDC enabled'),
    'authBypass?': 'boolean',
    'authHeaderName?': type('string')
      .and(/^[A-Za-z0-9\\-]+$/)
      .describe('Letters/numbers/dashes only'),
    '+': 'reject',
  }),
  'globalOtpauthUrl?': 'string',
  'enableWebDAV?': 'boolean',
  'sharedMaxUploadSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  'uploads?': type({
    'resumableChunkMb?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0.5)
      .atMost(100),
    'resumableTtlHours?': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .atLeast(0.5)
      .atMost(168),
    '+': 'reject',
  }),
  'oidc?': type({
    'providerUrl?': 'string.url',
    'clientId?': 'string',
    'clientSecret?': 'string',
    'redirectUri?': 'string.url',
    'groupClaim?': 'string | null',
    'extraScopes?': 'string | null',
    '+': 'reject',
  }).describe(
    'When disableOIDCLogin=false (OIDC enabled), providerUrl, redirectUri, and clientId are required.',
  ),
  '+': 'reject',
}).configure({ ref: 'AdminUpdateConfigRequest' })

export type AdminUpdateConfigRequest = typeof AdminUpdateConfigRequestSchema.infer

export const CookieAuthSecurityScheme = {
  type: 'apiKey',
  description: 'Session cookie used for authenticated endpoints',
  name: 'PHPSESSID',
  in: 'cookie',
}
export const CsrfHeaderSecurityScheme = {
  type: 'apiKey',
  description: 'CSRF token header required for state-changing requests',
  name: 'X-CSRF-Token',
  in: 'header',
}

export const MoveFilesRequestRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(type({ source: 'string', destination: 'string', files: 'string[]' })),
    },
  },
}

export const UnauthorizedResponse = {
  description: 'Unauthorized (no session)',
  content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
}
export const ForbiddenResponse = {
  description: 'Forbidden (not enough privileges)',
  content: { 'application/json': { schema: resolver(type({ 'error?': 'string' })) } },
}
