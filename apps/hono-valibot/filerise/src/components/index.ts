import * as v from 'valibot'

export const SimpleSuccessSchema = v.partial(
  v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
)

export type SimpleSuccess = v.InferOutput<typeof SimpleSuccessSchema>

export const SimpleErrorSchema = v.partial(
  v.object({ error: v.pipe(v.string(), v.metadata({ examples: ['Something went wrong'] })) }),
)

export type SimpleError = v.InferOutput<typeof SimpleErrorSchema>

export const ShareLinkEntrySchema = v.partial(
  v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
    file: v.pipe(v.string(), v.metadata({ examples: ['invoice.pdf'] })),
    expires: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1735689600] }),
    ),
    password: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['***'] })),
    token: v.pipe(v.string(), v.metadata({ examples: ['0123456789abcdef0123456789abcdef'] })),
    sourceId: v.pipe(v.string(), v.metadata({ examples: ['local'] })),
    sourceName: v.pipe(v.string(), v.metadata({ examples: ['Local'] })),
  }),
)

export type ShareLinkEntry = v.InferOutput<typeof ShareLinkEntrySchema>

export const ShareLinksMapSchema = v.record(v.string(), ShareLinkEntrySchema)

export type ShareLinksMap = v.InferOutput<typeof ShareLinksMapSchema>

export const ShareFolderLinkEntrySchema = v.partial(
  v.object({
    folder: v.pipe(v.string(), v.metadata({ examples: ['shared/reports'] })),
    expires: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1735689600] }),
    ),
    password: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['***'] })),
    allowUpload: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    token: v.pipe(v.string(), v.metadata({ examples: ['0123456789abcdef0123456789abcdef'] })),
    sourceId: v.pipe(v.string(), v.metadata({ examples: ['local'] })),
    sourceName: v.pipe(v.string(), v.metadata({ examples: ['Local'] })),
  }),
)

export type ShareFolderLinkEntry = v.InferOutput<typeof ShareFolderLinkEntrySchema>

export const ShareFolderLinksMapSchema = v.record(v.string(), ShareFolderLinkEntrySchema)

export type ShareFolderLinksMap = v.InferOutput<typeof ShareFolderLinksMapSchema>

export const LoginOptionsPublicSchema = v.partial(
  v.object({
    disableFormLogin: v.boolean(),
    disableBasicAuth: v.boolean(),
    disableOIDCLogin: v.boolean(),
  }),
)

export type LoginOptionsPublic = v.InferOutput<typeof LoginOptionsPublicSchema>

export const LoginOptionsAdminExtraSchema = v.partial(
  v.object({
    authBypass: v.nullable(v.boolean()),
    authHeaderName: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['X-Remote-User'] })),
  }),
)

export type LoginOptionsAdminExtra = v.InferOutput<typeof LoginOptionsAdminExtraSchema>

export const OIDCConfigPublicSchema = v.partial(
  v.object({
    providerUrl: v.pipe(v.string(), v.metadata({ examples: ['https://accounts.example.com'] })),
    redirectUri: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://your.filerise.app/callback'] }),
    ),
  }),
)

export type OIDCConfigPublic = v.InferOutput<typeof OIDCConfigPublicSchema>

export const AdminGetConfigPublicSchema = v.object({
  header_title: v.pipe(v.string(), v.metadata({ examples: ['FileRise'] })),
  loginOptions: LoginOptionsPublicSchema,
  globalOtpauthUrl: v.string(),
  enableWebDAV: v.boolean(),
  sharedMaxUploadSize: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  uploads: v.partial(
    v.strictObject({
      resumableChunkMb: v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0.5),
          v.maxValue(100),
        ),
        v.metadata({ examples: [1.5] }),
      ),
      resumableTtlHours: v.pipe(
        v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0.5),
          v.maxValue(168),
        ),
        v.metadata({ examples: [6] }),
      ),
    }),
  ),
  oidc: OIDCConfigPublicSchema,
})

export type AdminGetConfigPublic = v.InferOutput<typeof AdminGetConfigPublicSchema>

export const AdminGetConfigAdminSchema = v.intersect([
  AdminGetConfigPublicSchema,
  v.partial(
    v.object({
      loginOptions: v.intersect([LoginOptionsPublicSchema, LoginOptionsAdminExtraSchema]),
    }),
  ),
])

export type AdminGetConfigAdmin = v.InferOutput<typeof AdminGetConfigAdminSchema>

export const AdminUpdateConfigRequestSchema = v.partial(
  v.strictObject({
    header_title: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.metadata({ examples: ['FileRise'] }),
    ),
    loginOptions: v.partial(
      v.strictObject({
        disableFormLogin: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        disableBasicAuth: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        disableOIDCLogin: v.pipe(
          v.boolean(),
          v.description('false = OIDC enabled'),
          v.metadata({ examples: [true] }),
        ),
        authBypass: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        authHeaderName: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9\\-]+$/)),
          v.description('Letters/numbers/dashes only'),
          v.metadata({ examples: ['X-Remote-User'] }),
        ),
      }),
    ),
    globalOtpauthUrl: v.pipe(
      v.string(),
      v.metadata({ examples: ['otpauth://totp/{label}?secret={secret}&issuer=FileRise'] }),
    ),
    enableWebDAV: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    sharedMaxUploadSize: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(0n),
      ),
      v.metadata({ examples: [52428800] }),
    ),
    uploads: v.partial(
      v.strictObject({
        resumableChunkMb: v.pipe(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0.5),
            v.maxValue(100),
          ),
          v.metadata({ examples: [1.5] }),
        ),
        resumableTtlHours: v.pipe(
          v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(0.5),
            v.maxValue(168),
          ),
          v.metadata({ examples: [6] }),
        ),
      }),
    ),
    oidc: v.pipe(
      v.partial(
        v.strictObject({
          providerUrl: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ examples: ['https://issuer.example.com'] }),
          ),
          clientId: v.pipe(v.string(), v.metadata({ examples: ['my-client-id'] })),
          clientSecret: v.pipe(v.string(), v.metadata({ examples: ['***'], writeOnly: true })),
          redirectUri: v.pipe(
            v.pipe(v.string(), v.url()),
            v.metadata({ examples: ['https://app.example.com/auth/callback'] }),
          ),
          groupClaim: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['groups'] })),
          extraScopes: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['groups'] })),
        }),
      ),
      v.description(
        'When disableOIDCLogin=false (OIDC enabled), providerUrl, redirectUri, and clientId are required.',
      ),
    ),
  }),
)

export type AdminUpdateConfigRequest = v.InferOutput<typeof AdminUpdateConfigRequestSchema>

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
      schema: v.object({
        source: v.pipe(v.string(), v.metadata({ examples: ['inbox'] })),
        destination: v.pipe(v.string(), v.metadata({ examples: ['archive'] })),
        files: v.array(v.string()),
      }),
    },
  },
}

export const UnauthorizedResponse = {
  description: 'Unauthorized (no session)',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ error: v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] })) }),
      ),
    },
  },
}
export const ForbiddenResponse = {
  description: 'Forbidden (not enough privileges)',
  content: {
    'application/json': {
      schema: v.partial(
        v.object({ error: v.pipe(v.string(), v.metadata({ examples: ['Invalid CSRF token.'] })) }),
      ),
    },
  },
}
