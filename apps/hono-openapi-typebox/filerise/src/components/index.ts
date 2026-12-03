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

export const SimpleSuccessSchema = Type.Object(
  { success: Type.Optional(Type.Boolean({ examples: [true] })) },
  { ref: 'SimpleSuccess' },
)

export type SimpleSuccess = Static<typeof SimpleSuccessSchema>

export const SimpleErrorSchema = Type.Object(
  { error: Type.Optional(Type.String({ examples: ['Something went wrong'] })) },
  { ref: 'SimpleError' },
)

export type SimpleError = Static<typeof SimpleErrorSchema>

export const ShareLinkEntrySchema = Type.Object(
  {
    folder: Type.Optional(Type.String({ examples: ['root'] })),
    file: Type.Optional(Type.String({ examples: ['invoice.pdf'] })),
    expires: Type.Optional(Type.Integer({ examples: [1735689600] })),
    password: Type.Optional(Type.Union([Type.String({ examples: ['***'] }), Type.Null()])),
    token: Type.Optional(Type.String({ examples: ['0123456789abcdef0123456789abcdef'] })),
    sourceId: Type.Optional(Type.String({ examples: ['local'] })),
    sourceName: Type.Optional(Type.String({ examples: ['Local'] })),
  },
  { ref: 'ShareLinkEntry' },
)

export type ShareLinkEntry = Static<typeof ShareLinkEntrySchema>

export const ShareLinksMapSchema = Type.Record(Type.String(), ShareLinkEntrySchema, {
  ref: 'ShareLinksMap',
})

export type ShareLinksMap = Static<typeof ShareLinksMapSchema>

export const ShareFolderLinkEntrySchema = Type.Object(
  {
    folder: Type.Optional(Type.String({ examples: ['shared/reports'] })),
    expires: Type.Optional(Type.Integer({ examples: [1735689600] })),
    password: Type.Optional(Type.Union([Type.String({ examples: ['***'] }), Type.Null()])),
    allowUpload: Type.Optional(Type.Integer({ examples: [1] })),
    token: Type.Optional(Type.String({ examples: ['0123456789abcdef0123456789abcdef'] })),
    sourceId: Type.Optional(Type.String({ examples: ['local'] })),
    sourceName: Type.Optional(Type.String({ examples: ['Local'] })),
  },
  { ref: 'ShareFolderLinkEntry' },
)

export type ShareFolderLinkEntry = Static<typeof ShareFolderLinkEntrySchema>

export const ShareFolderLinksMapSchema = Type.Record(Type.String(), ShareFolderLinkEntrySchema, {
  ref: 'ShareFolderLinksMap',
})

export type ShareFolderLinksMap = Static<typeof ShareFolderLinksMapSchema>

export const LoginOptionsPublicSchema = Type.Object(
  {
    disableFormLogin: Type.Optional(Type.Boolean()),
    disableBasicAuth: Type.Optional(Type.Boolean()),
    disableOIDCLogin: Type.Optional(Type.Boolean()),
  },
  { ref: 'LoginOptionsPublic' },
)

export type LoginOptionsPublic = Static<typeof LoginOptionsPublicSchema>

export const LoginOptionsAdminExtraSchema = Type.Object(
  {
    authBypass: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    authHeaderName: Type.Optional(
      Type.Union([Type.String({ examples: ['X-Remote-User'] }), Type.Null()]),
    ),
  },
  { ref: 'LoginOptionsAdminExtra' },
)

export type LoginOptionsAdminExtra = Static<typeof LoginOptionsAdminExtraSchema>

export const OIDCConfigPublicSchema = Type.Object(
  {
    providerUrl: Type.Optional(Type.String({ examples: ['https://accounts.example.com'] })),
    redirectUri: Type.Optional(Type.String({ examples: ['https://your.filerise.app/callback'] })),
  },
  { ref: 'OIDCConfigPublic' },
)

export type OIDCConfigPublic = Static<typeof OIDCConfigPublicSchema>

export const AdminGetConfigPublicSchema = Type.Object(
  {
    header_title: Type.String({ examples: ['FileRise'] }),
    loginOptions: LoginOptionsPublicSchema,
    globalOtpauthUrl: Type.String(),
    enableWebDAV: Type.Boolean(),
    sharedMaxUploadSize: Type.Integer(),
    uploads: Type.Object(
      {
        resumableChunkMb: Type.Optional(
          Type.Number({ minimum: 0.5, maximum: 100, examples: [1.5] }),
        ),
        resumableTtlHours: Type.Optional(
          Type.Number({ minimum: 0.5, maximum: 168, examples: [6] }),
        ),
      },
      { additionalProperties: false },
    ),
    oidc: OIDCConfigPublicSchema,
  },
  { ref: 'AdminGetConfigPublic' },
)

export type AdminGetConfigPublic = Static<typeof AdminGetConfigPublicSchema>

export const AdminGetConfigAdminSchema = Type.Intersect(
  [
    AdminGetConfigPublicSchema,
    Type.Object({
      loginOptions: Type.Optional(
        Type.Intersect([LoginOptionsPublicSchema, LoginOptionsAdminExtraSchema]),
      ),
    }),
  ],
  { ref: 'AdminGetConfigAdmin' },
)

export type AdminGetConfigAdmin = Static<typeof AdminGetConfigAdminSchema>

export const AdminUpdateConfigRequestSchema = Type.Object(
  {
    header_title: Type.Optional(Type.String({ maxLength: 100, examples: ['FileRise'] })),
    loginOptions: Type.Optional(
      Type.Object(
        {
          disableFormLogin: Type.Optional(Type.Boolean({ examples: [false] })),
          disableBasicAuth: Type.Optional(Type.Boolean({ examples: [false] })),
          disableOIDCLogin: Type.Optional(
            Type.Boolean({ description: 'false = OIDC enabled', examples: [true] }),
          ),
          authBypass: Type.Optional(Type.Boolean({ examples: [false] })),
          authHeaderName: Type.Optional(
            Type.String({
              pattern: '^[A-Za-z0-9\\\\-]+$',
              description: 'Letters/numbers/dashes only',
              examples: ['X-Remote-User'],
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    globalOtpauthUrl: Type.Optional(
      Type.String({ examples: ['otpauth://totp/{label}?secret={secret}&issuer=FileRise'] }),
    ),
    enableWebDAV: Type.Optional(Type.Boolean({ examples: [false] })),
    sharedMaxUploadSize: Type.Optional(Type.Integer({ minimum: 0, examples: [52428800] })),
    uploads: Type.Optional(
      Type.Object(
        {
          resumableChunkMb: Type.Optional(
            Type.Number({ minimum: 0.5, maximum: 100, examples: [1.5] }),
          ),
          resumableTtlHours: Type.Optional(
            Type.Number({ minimum: 0.5, maximum: 168, examples: [6] }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    oidc: Type.Optional(
      Type.Object(
        {
          providerUrl: Type.Optional(
            Type.String({ format: 'uri', examples: ['https://issuer.example.com'] }),
          ),
          clientId: Type.Optional(Type.String({ examples: ['my-client-id'] })),
          clientSecret: Type.Optional(Type.String({ examples: ['***'], writeOnly: true })),
          redirectUri: Type.Optional(
            Type.String({ format: 'uri', examples: ['https://app.example.com/auth/callback'] }),
          ),
          groupClaim: Type.Optional(
            Type.Union([Type.String({ examples: ['groups'] }), Type.Null()]),
          ),
          extraScopes: Type.Optional(
            Type.Union([Type.String({ examples: ['groups'] }), Type.Null()]),
          ),
        },
        {
          additionalProperties: false,
          description:
            'When disableOIDCLogin=false (OIDC enabled), providerUrl, redirectUri, and clientId are required.',
        },
      ),
    ),
  },
  { ref: 'AdminUpdateConfigRequest', additionalProperties: false },
)

export type AdminUpdateConfigRequest = Static<typeof AdminUpdateConfigRequestSchema>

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
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            source: Type.String({ examples: ['inbox'] }),
            destination: Type.String({ examples: ['archive'] }),
            files: Type.Array(Type.String()),
          }),
        ),
      ),
    },
  },
}

export const UnauthorizedResponse = {
  description: 'Unauthorized (no session)',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ error: Type.Optional(Type.String({ examples: ['Unauthorized'] })) }),
        ),
      ),
    },
  },
}
export const ForbiddenResponse = {
  description: 'Forbidden (not enough privileges)',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({ error: Type.Optional(Type.String({ examples: ['Invalid CSRF token.'] })) }),
        ),
      ),
    },
  },
}
