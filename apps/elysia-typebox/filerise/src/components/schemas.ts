import { t } from 'elysia'

export const SimpleSuccessSchema = t.Object({ success: t.Optional(t.Boolean({ example: true })) })

export const SimpleErrorSchema = t.Object({
  error: t.Optional(t.String({ example: 'Something went wrong' })),
})

export const ShareLinkEntrySchema = t.Object({
  folder: t.Optional(t.String({ example: 'root' })),
  file: t.Optional(t.String({ example: 'invoice.pdf' })),
  expires: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1735689600 }),
  ),
  password: t.Optional(t.Union([t.String({ example: '***' }), t.Null()])),
  token: t.Optional(t.String({ example: '0123456789abcdef0123456789abcdef' })),
  sourceId: t.Optional(t.String({ example: 'local' })),
  sourceName: t.Optional(t.String({ example: 'Local' })),
})

export const ShareLinksMapSchema = t.Record(t.String(), ShareLinkEntrySchema)

export const ShareFolderLinkEntrySchema = t.Object({
  folder: t.Optional(t.String({ example: 'shared/reports' })),
  expires: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1735689600 }),
  ),
  password: t.Optional(t.Union([t.String({ example: '***' }), t.Null()])),
  allowUpload: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
  token: t.Optional(t.String({ example: '0123456789abcdef0123456789abcdef' })),
  sourceId: t.Optional(t.String({ example: 'local' })),
  sourceName: t.Optional(t.String({ example: 'Local' })),
})

export const ShareFolderLinksMapSchema = t.Record(t.String(), ShareFolderLinkEntrySchema)

export const LoginOptionsPublicSchema = t.Object({
  disableFormLogin: t.Optional(t.Boolean()),
  disableBasicAuth: t.Optional(t.Boolean()),
  disableOIDCLogin: t.Optional(t.Boolean()),
})

export const LoginOptionsAdminExtraSchema = t.Object({
  authBypass: t.Optional(t.Union([t.Boolean(), t.Null()])),
  authHeaderName: t.Optional(t.Union([t.String({ example: 'X-Remote-User' }), t.Null()])),
})

export const OIDCConfigPublicSchema = t.Object({
  providerUrl: t.Optional(t.String({ example: 'https://accounts.example.com' })),
  redirectUri: t.Optional(t.String({ example: 'https://your.filerise.app/callback' })),
})

export const AdminGetConfigPublicSchema = t.Object({
  header_title: t.String({ example: 'FileRise' }),
  loginOptions: LoginOptionsPublicSchema,
  globalOtpauthUrl: t.String(),
  enableWebDAV: t.Boolean(),
  sharedMaxUploadSize: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  uploads: t.Object(
    {
      resumableChunkMb: t.Optional(
        t.Number({ format: 'float', minimum: 0.5, maximum: 100, example: 1.5 }),
      ),
      resumableTtlHours: t.Optional(
        t.Number({ format: 'float', minimum: 0.5, maximum: 168, example: 6 }),
      ),
    },
    { additionalProperties: false },
  ),
  oidc: OIDCConfigPublicSchema,
})

export const AdminGetConfigAdminSchema = t.Intersect([
  AdminGetConfigPublicSchema,
  t.Object({
    loginOptions: t.Optional(t.Intersect([LoginOptionsPublicSchema, LoginOptionsAdminExtraSchema])),
  }),
])

export const AdminUpdateConfigRequestSchema = t.Object(
  {
    header_title: t.Optional(t.String({ maxLength: 100, example: 'FileRise' })),
    loginOptions: t.Optional(
      t.Object(
        {
          disableFormLogin: t.Optional(t.Boolean({ example: false })),
          disableBasicAuth: t.Optional(t.Boolean({ example: false })),
          disableOIDCLogin: t.Optional(
            t.Boolean({ example: true, description: 'false = OIDC enabled' }),
          ),
          authBypass: t.Optional(t.Boolean({ example: false })),
          authHeaderName: t.Optional(
            t.String({
              pattern: '^[A-Za-z0-9\\\\-]+$',
              example: 'X-Remote-User',
              description: 'Letters/numbers/dashes only',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    globalOtpauthUrl: t.Optional(
      t.String({ example: 'otpauth://totp/{label}?secret={secret}&issuer=FileRise' }),
    ),
    enableWebDAV: t.Optional(t.Boolean({ example: false })),
    sharedMaxUploadSize: t.Optional(
      t.Integer({ format: 'int64', minimum: 0, maximum: 9007199254740991, example: 52428800 }),
    ),
    uploads: t.Optional(
      t.Object(
        {
          resumableChunkMb: t.Optional(
            t.Number({ format: 'float', minimum: 0.5, maximum: 100, example: 1.5 }),
          ),
          resumableTtlHours: t.Optional(
            t.Number({ format: 'float', minimum: 0.5, maximum: 168, example: 6 }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    oidc: t.Optional(
      t.Object(
        {
          providerUrl: t.Optional(
            t.String({ format: 'uri', example: 'https://issuer.example.com' }),
          ),
          clientId: t.Optional(t.String({ example: 'my-client-id' })),
          clientSecret: t.Optional(t.String({ example: '***', writeOnly: true })),
          redirectUri: t.Optional(
            t.String({ format: 'uri', example: 'https://app.example.com/auth/callback' }),
          ),
          groupClaim: t.Optional(t.Union([t.String({ example: 'groups' }), t.Null()])),
          extraScopes: t.Optional(t.Union([t.String({ example: 'groups' }), t.Null()])),
        },
        {
          additionalProperties: false,
          description:
            'When disableOIDCLogin=false (OIDC enabled), providerUrl, redirectUri, and clientId are required.',
        },
      ),
    ),
  },
  { additionalProperties: false },
)
