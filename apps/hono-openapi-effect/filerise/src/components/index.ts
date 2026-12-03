import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const SimpleSuccessSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
}).annotate({ identifier: 'SimpleSuccess' })

export type SimpleSuccess = Schema.Schema.Type<typeof SimpleSuccessSchema>

export const SimpleErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Something went wrong'] }),
  ),
}).annotate({ identifier: 'SimpleError' })

export type SimpleError = Schema.Schema.Type<typeof SimpleErrorSchema>

export const ShareLinkEntrySchema = Schema.Struct({
  folder: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['root'] })),
  file: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['invoice.pdf'] })),
  expires: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1735689600] }),
  ),
  password: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['***'] }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['0123456789abcdef0123456789abcdef'] }),
  ),
  sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
  sourceName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Local'] })),
}).annotate({ identifier: 'ShareLinkEntry' })

export type ShareLinkEntry = Schema.Schema.Type<typeof ShareLinkEntrySchema>

export const ShareLinksMapSchema = Schema.Record(Schema.String, ShareLinkEntrySchema).annotate({
  identifier: 'ShareLinksMap',
})

export type ShareLinksMap = Schema.Schema.Type<typeof ShareLinksMapSchema>

export const ShareFolderLinkEntrySchema = Schema.Struct({
  folder: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['shared/reports'] })),
  expires: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [1735689600] }),
  ),
  password: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['***'] }),
  ),
  allowUpload: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['0123456789abcdef0123456789abcdef'] }),
  ),
  sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
  sourceName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Local'] })),
}).annotate({ identifier: 'ShareFolderLinkEntry' })

export type ShareFolderLinkEntry = Schema.Schema.Type<typeof ShareFolderLinkEntrySchema>

export const ShareFolderLinksMapSchema = Schema.Record(
  Schema.String,
  ShareFolderLinkEntrySchema,
).annotate({ identifier: 'ShareFolderLinksMap' })

export type ShareFolderLinksMap = Schema.Schema.Type<typeof ShareFolderLinksMapSchema>

export const LoginOptionsPublicSchema = Schema.Struct({
  disableFormLogin: Schema.optionalKey(Schema.Boolean),
  disableBasicAuth: Schema.optionalKey(Schema.Boolean),
  disableOIDCLogin: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'LoginOptionsPublic' })

export type LoginOptionsPublic = Schema.Schema.Type<typeof LoginOptionsPublicSchema>

export const LoginOptionsAdminExtraSchema = Schema.Struct({
  authBypass: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  authHeaderName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['X-Remote-User'] }),
  ),
}).annotate({ identifier: 'LoginOptionsAdminExtra' })

export type LoginOptionsAdminExtra = Schema.Schema.Type<typeof LoginOptionsAdminExtraSchema>

export const OIDCConfigPublicSchema = Schema.Struct({
  providerUrl: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://accounts.example.com'] }),
  ),
  redirectUri: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://your.filerise.app/callback'] }),
  ),
}).annotate({ identifier: 'OIDCConfigPublic' })

export type OIDCConfigPublic = Schema.Schema.Type<typeof OIDCConfigPublicSchema>

export const AdminGetConfigPublicSchema = Schema.Struct({
  header_title: Schema.String.annotate({ jsonSchemaExamples: ['FileRise'] }),
  loginOptions: LoginOptionsPublicSchema,
  globalOtpauthUrl: Schema.String,
  enableWebDAV: Schema.Boolean,
  sharedMaxUploadSize: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  uploads: Schema.StructWithRest(
    Schema.Struct({
      resumableChunkMb: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(0.5),
          Schema.isLessThanOrEqualTo(100),
        ).annotate({ jsonSchemaExamples: [1.5] }),
      ),
      resumableTtlHours: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(0.5),
          Schema.isLessThanOrEqualTo(168),
        ).annotate({ jsonSchemaExamples: [6] }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['resumableChunkMb', 'resumableTtlHours'].includes(key)),
    ),
  ),
  oidc: OIDCConfigPublicSchema,
}).annotate({ identifier: 'AdminGetConfigPublic' })

export type AdminGetConfigPublic = Schema.Schema.Type<typeof AdminGetConfigPublicSchema>

export const AdminGetConfigAdminSchema = (() => {
  const M0 = AdminGetConfigPublicSchema
  const M1 = Schema.Struct({
    loginOptions: Schema.optionalKey(
      (() => {
        const M0 = LoginOptionsPublicSchema
        const M1 = LoginOptionsAdminExtraSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'AdminGetConfigAdmin' })

export type AdminGetConfigAdmin = Schema.Schema.Type<typeof AdminGetConfigAdminSchema>

export const AdminUpdateConfigRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    header_title: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({ jsonSchemaExamples: ['FileRise'] }),
    ),
    loginOptions: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          disableFormLogin: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          disableBasicAuth: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
          disableOIDCLogin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'false = OIDC enabled',
              jsonSchemaExamples: [true],
            }),
          ),
          authBypass: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          authHeaderName: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[A-Za-z0-9\\-]+$/)).annotate({
              description: 'Letters/numbers/dashes only',
              jsonSchemaExamples: ['X-Remote-User'],
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'disableFormLogin',
              'disableBasicAuth',
              'disableOIDCLogin',
              'authBypass',
              'authHeaderName',
            ].includes(key),
          ),
        ),
      ),
    ),
    globalOtpauthUrl: Schema.optionalKey(
      Schema.String.annotate({
        jsonSchemaExamples: ['otpauth://totp/{label}?secret={secret}&issuer=FileRise'],
      }),
    ),
    enableWebDAV: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    sharedMaxUploadSize: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
          Schema.isGreaterThanOrEqualToBigInt(0n),
        )
        .annotate({ jsonSchemaExamples: [52428800] }),
    ),
    uploads: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          resumableChunkMb: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0.5),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1.5] }),
          ),
          resumableTtlHours: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0.5),
              Schema.isLessThanOrEqualTo(168),
            ).annotate({ jsonSchemaExamples: [6] }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['resumableChunkMb', 'resumableTtlHours'].includes(key),
          ),
        ),
      ),
    ),
    oidc: Schema.optionalKey(
      Schema.StructWithRest(
        Schema.Struct({
          providerUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              jsonSchemaExamples: ['https://issuer.example.com'],
            }),
          ),
          clientId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my-client-id'] }),
          ),
          clientSecret: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['***'], writeOnly: true }),
          ),
          redirectUri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              jsonSchemaExamples: ['https://app.example.com/auth/callback'],
            }),
          ),
          groupClaim: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['groups'] }),
          ),
          extraScopes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['groups'] }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'providerUrl',
                'clientId',
                'clientSecret',
                'redirectUri',
                'groupClaim',
                'extraScopes',
              ].includes(key),
            ),
          ),
        )
        .annotate({
          description:
            'When disableOIDCLogin=false (OIDC enabled), providerUrl, redirectUri, and clientId are required.',
        }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'header_title',
          'loginOptions',
          'globalOtpauthUrl',
          'enableWebDAV',
          'sharedMaxUploadSize',
          'uploads',
          'oidc',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'AdminUpdateConfigRequest' })

export type AdminUpdateConfigRequest = Schema.Schema.Type<typeof AdminUpdateConfigRequestSchema>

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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            source: Schema.String.annotate({ jsonSchemaExamples: ['inbox'] }),
            destination: Schema.String.annotate({ jsonSchemaExamples: ['archive'] }),
            files: Schema.Array(Schema.String),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            error: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] }),
            ),
          }),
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
        Schema.toStandardSchemaV1(
          Schema.Struct({
            error: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Invalid CSRF token.'] }),
            ),
          }),
        ),
      ),
    },
  },
}
