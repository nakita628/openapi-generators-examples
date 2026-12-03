import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const SimpleSuccessSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
})

export type SimpleSuccess = Schema.Schema.Type<typeof SimpleSuccessSchema>

export const SimpleErrorSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Something went wrong'] }),
  ),
})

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
})

export type ShareLinkEntry = Schema.Schema.Type<typeof ShareLinkEntrySchema>

export const ShareLinksMapSchema = Schema.Record(Schema.String, ShareLinkEntrySchema)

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
})

export type ShareFolderLinkEntry = Schema.Schema.Type<typeof ShareFolderLinkEntrySchema>

export const ShareFolderLinksMapSchema = Schema.Record(Schema.String, ShareFolderLinkEntrySchema)

export type ShareFolderLinksMap = Schema.Schema.Type<typeof ShareFolderLinksMapSchema>

export const LoginOptionsPublicSchema = Schema.Struct({
  disableFormLogin: Schema.optionalKey(Schema.Boolean),
  disableBasicAuth: Schema.optionalKey(Schema.Boolean),
  disableOIDCLogin: Schema.optionalKey(Schema.Boolean),
})

export type LoginOptionsPublic = Schema.Schema.Type<typeof LoginOptionsPublicSchema>

export const LoginOptionsAdminExtraSchema = Schema.Struct({
  authBypass: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  authHeaderName: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['X-Remote-User'] }),
  ),
})

export type LoginOptionsAdminExtra = Schema.Schema.Type<typeof LoginOptionsAdminExtraSchema>

export const OIDCConfigPublicSchema = Schema.Struct({
  providerUrl: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://accounts.example.com'] }),
  ),
  redirectUri: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://your.filerise.app/callback'] }),
  ),
})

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
})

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
})()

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
).check(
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
      schema: Schema.Struct({
        source: Schema.String.annotate({ jsonSchemaExamples: ['inbox'] }),
        destination: Schema.String.annotate({ jsonSchemaExamples: ['archive'] }),
        files: Schema.Array(Schema.String),
      }),
    },
  },
}

export const UnauthorizedResponse = {
  description: 'Unauthorized (no session)',
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Unauthorized'] })),
      }),
    },
  },
}
export const ForbiddenResponse = {
  description: 'Forbidden (not enough privileges)',
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Invalid CSRF token.'] }),
        ),
      }),
    },
  },
}

export const getApiAdminAclGetGrantsPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ user: Schema.String, sourceId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ grants: Schema.optionalKey(Schema.Struct({})) }),
  ),
})

export const postApiAdminAclSaveGrantsPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        user: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
        sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
        grants: Schema.Struct({}).annotate({ description: 'Map of folder -> capabilities' }),
      }),
      Schema.Struct({
        sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
        changes: Schema.Array(
          Schema.Struct({
            user: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
            grants: Schema.Struct({}),
          }),
        ),
      }),
    ]),
  ),
})

export const postApiAdminAddUserPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ setup: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-csrf-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
      password: Schema.String.annotate({ jsonSchemaExamples: ['securepassword'] }),
      isAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['User added successfully'] }),
      ),
    }),
  ),
})

export const postApiAdminChangeUserPasswordPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
      newPassword: Schema.String.annotate({ jsonSchemaExamples: ['newpass123'] }),
    }),
  ),
})

export const postApiAdminClamavTestPhpHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      command: Schema.optionalKey(Schema.String),
      engine: Schema.optionalKey(Schema.NullOr(Schema.String)),
      details: Schema.optionalKey(Schema.String),
      error: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiAdminDiskUsageDeleteSnapshotPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-csrf-token': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
    }),
  ),
})

export const getApiAdminDiskUsageSummaryPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      topFolders: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      topFiles: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      sourceId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiAdminDiskUsageTriggerScanPhpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
    }),
  ),
})

export const postApiAdminDownloadProBundlePhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
})

export const getApiAdminGetConfigPhpHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Union([AdminGetConfigPublicSchema, AdminGetConfigAdminSchema]),
  ),
})

export const getApiAdminGetUsersPhpHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] })),
        role: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['admin'] })),
      }),
    ),
  ),
})

export const postApiAdminInstallProBundlePhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  form: Schema.toStandardSchemaV1(Schema.Struct({ bundle: Schema.instanceOf(File) })),
})

export const getApiAdminOidcDebugInfoPhpHandler = defineHandler({})

export const postApiAdminOidcTestPhpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      providerUrl: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https://issuer.example.com'] }),
      ),
    }),
  ),
})

export const getApiAdminReadMetadataPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.Literals(['share_links.json', 'share_folder_links.json']) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ShareLinksMapSchema, ShareFolderLinksMapSchema]),
  ),
})

export const deleteApiAdminRemoveUserPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['User removed successfully'] }),
      ),
    }),
  ),
})

export const postApiAdminResumableCleanupPhpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      all: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Sweep all sources when supported',
          jsonSchemaExamples: [true],
        }),
      ),
      purgeAll: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Remove all resumable temp folders, ignoring TTL',
          jsonSchemaExamples: [true],
        }),
      ),
      sourceId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Optional source id to sweep',
          jsonSchemaExamples: ['local'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      checked: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
      ),
      removed: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
      ),
      remaining: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
      ),
      sources: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
      ),
    }),
  ),
})

export const postApiAdminSetEncryptionKeyPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      action: Schema.Literals(['generate', 'clear']),
      force: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    }),
  ),
})

export const postApiAdminSetLicensePhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ license: Schema.String.annotate({ jsonSchemaExamples: ['FRPRO-XXXX-XXXX'] }) }),
  ),
})

export const putApiAdminUpdateConfigPhpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminUpdateConfigRequestSchema),
  response: Schema.toStandardSchemaV1(SimpleSuccessSchema),
})

export const putApiAdminUpdateUserPermissionsPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      permissions: Schema.Array(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] })),
          folderOnly: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          readOnly: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          disableUpload: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['User permissions updated successfully.'] }),
      ),
    }),
  ),
})

export const getApiAdminVirusLogPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      format: Schema.optionalKey(Schema.Literals(['json', 'csv'])),
    }),
  ),
})

export const postApiAuthAuthPhpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] }),
      password: Schema.String.annotate({ jsonSchemaExamples: ['secretpassword'] }),
      remember_me: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      totp_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['123456'] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      success: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Login successful'] }),
      ),
      username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] })),
      isAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
    }),
  ),
})

export const getApiAuthCheckAuthPhpHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        authenticated: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        isAdmin: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        totp_enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
        username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['johndoe'] })),
        folderOnly: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      }),
      Schema.Struct({
        setup: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      }),
    ]),
  ),
})

export const getApiAuthLoginBasicPhpHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Login successful'] }),
      ),
    }),
  ),
})

export const postApiAuthLogoutPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-csrf-token': Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiAuthTokenPhpHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      csrf_token: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['0123456789abcdef...'] }),
      ),
      share_url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['https://yourdomain.com/share.php'] }),
      ),
    }),
  ),
})

export const postApiFileCopyFilesPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
      destination: Schema.String.annotate({ jsonSchemaExamples: ['userA/projects'] }),
      files: Schema.Array(Schema.String).annotate({
        jsonSchemaExamples: [['report.pdf', 'notes.txt']],
      }),
    }),
  ),
})

export const postApiFileCreateFilePhpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
      name: Schema.String.annotate({ jsonSchemaExamples: ['new.txt'] }),
    }),
  ),
})

export const postApiFileCreateShareLinkPhpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
      file: Schema.String.annotate({ jsonSchemaExamples: ['invoice.pdf'] }),
      expirationValue: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [60] }),
      ),
      expirationUnit: Schema.optionalKey(
        Schema.Literals(['seconds', 'minutes', 'hours', 'days']).annotate({
          jsonSchemaExamples: ['minutes'],
        }),
      ),
      password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['abc123'] })),
      url: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['/api/file/share.php?token=abc123'] }),
      ),
      expires: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1700000000] }),
      ),
    }),
  ),
})

export const postApiFileDeleteFilesPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
      files: Schema.Array(Schema.String).annotate({
        jsonSchemaExamples: [['old.docx', 'draft.md']],
      }),
    }),
  ),
})

export const postApiFileDeleteShareLinkPhpHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String.annotate({ jsonSchemaExamples: ['abc123'] }) }),
  ),
})

export const postApiFileDeleteTrashFilesPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({ deleteAll: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }) }),
      Schema.Struct({
        files: Schema.Array(Schema.String).annotate({
          jsonSchemaExamples: [['trash/abc', 'trash/def']],
        }),
      }),
    ]),
  ),
})

export const getApiFileDownloadPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.String, file: Schema.String })),
})

export const postApiFileDownloadZipPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
      files: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['a.jpg', 'b.png']] }),
      format: Schema.optionalKey(
        Schema.Literals(['zip', '7z']).annotate({
          description: 'Archive format',
          jsonSchemaExamples: ['zip'],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ok: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      token: Schema.optionalKey(Schema.String),
      statusUrl: Schema.optionalKey(Schema.String),
      downloadUrl: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiFileDownloadZipFilePhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ k: Schema.String, name: Schema.optionalKey(Schema.String) }),
  ),
})

export const postApiFileExtractZipPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
      files: Schema.Array(Schema.String).annotate({
        jsonSchemaExamples: [['archive.zip', 'archive.7z']],
      }),
    }),
  ),
})

export const getApiFileGetFileListPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ folder: Schema.String, sourceId: Schema.optionalKey(Schema.String) }),
  ),
})

export const getApiFileGetFileTagPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.optionalKey(Schema.String) })),
})

export const getApiFileGetShareLinksPhpHandler = defineHandler({})

export const getApiFileGetTrashItemsPhpHandler = defineHandler({})

export const postApiFileMoveFilesPhpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.String.annotate({ jsonSchemaExamples: ['inbox'] }),
      destination: Schema.String.annotate({ jsonSchemaExamples: ['archive'] }),
      files: Schema.Array(Schema.String),
    }),
  ),
})

export const putApiFileRenameFilePhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
      oldName: Schema.String.annotate({ jsonSchemaExamples: ['old.pdf'] }),
      newName: Schema.String.annotate({ jsonSchemaExamples: ['new.pdf'] }),
    }),
  ),
})

export const postApiFileRestoreFilesPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      files: Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['trash/12345.json']] }),
    }),
  ),
})

export const putApiFileSaveFilePhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
      fileName: Schema.String.annotate({ jsonSchemaExamples: ['readme.txt'] }),
      content: Schema.String.annotate({ jsonSchemaExamples: ['Hello world'] }),
    }),
  ),
})

export const postApiFileSaveFileTagPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
      file: Schema.String.annotate({ jsonSchemaExamples: ['doc.md'] }),
      sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
      tags: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['work'] })),
            color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['#ff0000'] })),
          }),
        ).annotate({
          jsonSchemaExamples: [
            [
              { name: 'work', color: '#ff0000' },
              { name: 'urgent', color: '#00ff00' },
            ],
          ],
        }),
      ),
      deleteGlobal: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      tagToDelete: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
})

export const getApiFileSharePhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      pass: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
      ),
      inline: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
      ),
    }),
  ),
})

export const getApiFileSnippetPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ folder: Schema.optionalKey(Schema.String), file: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      snippet: Schema.optionalKey(Schema.String),
      truncated: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export const getApiFileThumbnailPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.String, file: Schema.String })),
})

export const getApiFileZipStatusPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ k: Schema.String })),
})

export const getApiFolderCapabilitiesPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.optionalKey(Schema.String),
      sourceId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiFolderCreateFolderPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folderName: Schema.String.annotate({ jsonSchemaExamples: ['reports'] }),
      parent: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Parent folder (default root)',
          jsonSchemaExamples: ['root'],
        }),
      ),
    }),
  ),
})

export const postApiFolderCreateShareFolderLinkPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['team/reports'] }),
      expirationValue: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [60] }),
      ),
      expirationUnit: Schema.optionalKey(
        Schema.Literals(['seconds', 'minutes', 'hours', 'days']).annotate({
          jsonSchemaExamples: ['minutes'],
        }),
      ),
      password: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
      allowUpload: Schema.optionalKey(
        Schema.Literals([0, 1]).annotate({ jsonSchemaExamples: [0] }),
      ),
      allowSubfolders: Schema.optionalKey(
        Schema.Literals([0, 1]).annotate({ jsonSchemaExamples: [0] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['sf_abc123'] })),
      link: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: ['/api/folder/shareFolder.php?token=sf_abc123'],
        }),
      ),
      expires: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1700000000] }),
      ),
    }),
  ),
})

export const postApiFolderDeleteFolderPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['userA/reports'] }),
      sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
    }),
  ),
})

export const postApiFolderDeleteShareFolderLinkPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String.annotate({ jsonSchemaExamples: ['sf_abc123'] }) }),
  ),
})

export const getApiFolderDownloadSharedFilePhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      pass: Schema.optionalKey(Schema.String),
      file: Schema.optionalKey(Schema.String),
      path: Schema.optionalKey(Schema.String),
      inline: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
      ),
    }),
  ),
})

export const getApiFolderDownloadSharedFolderPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      pass: Schema.optionalKey(Schema.String),
      path: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiFolderEncryptionJobStartPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['team/reports'] }),
      mode: Schema.Literals(['encrypt', 'decrypt']),
      totalFiles: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      totalBytes: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
    }),
  ),
})

export const getApiFolderEncryptionJobStatusPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
})

export const postApiFolderEncryptionJobTickPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      jobId: Schema.String.annotate({ jsonSchemaExamples: ['a1b2c3d4e5f6'] }),
      maxFiles: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
      ),
    }),
  ),
})

export const getApiFolderEncryptionPlanPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.optionalKey(Schema.String),
      mode: Schema.optionalKey(Schema.Literals(['encrypt', 'decrypt'])),
    }),
  ),
})

export const getApiFolderGetFolderColorsPhpHandler = defineHandler({})

export const getApiFolderGetFolderEncryptionPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.optionalKey(Schema.String) })),
})

export const getApiFolderGetFolderListPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.optionalKey(Schema.String),
      sourceId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        folder: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['team/reports'] }),
        ),
        fileCount: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
        ),
        metadataFile: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['/path/to/meta.json'] }),
        ),
      }),
    ),
  ),
})

export const getApiFolderGetShareFolderLinksPhpHandler = defineHandler({})

export const getApiFolderIsEmptyPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.optionalKey(Schema.String),
      sourceId: Schema.optionalKey(Schema.String),
      deep: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      depth: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getApiFolderListChildrenPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(2000),
          ),
      ),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiFolderMoveFolderPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      source: Schema.String.annotate({ jsonSchemaExamples: ['team/q1'] }),
      destination: Schema.String.annotate({ jsonSchemaExamples: ['archive'] }),
      mode: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['move'] })),
      sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
      destSourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['s3-main'] })),
    }),
  ),
})

export const postApiFolderRenameFolderPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      oldFolder: Schema.String.annotate({ jsonSchemaExamples: ['team/q1'] }),
      newFolder: Schema.String.annotate({ jsonSchemaExamples: ['team/quarter-1'] }),
    }),
  ),
})

export const postApiFolderSaveFolderColorPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['team/reports'] }),
      color: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Empty string clears',
          jsonSchemaExamples: ['#ff9900'],
        }),
      ),
    }),
  ),
})

export const postApiFolderSetFolderEncryptionPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['team/reports'] }),
      encrypted: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
    }),
  ),
})

export const getApiFolderShareFolderPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String,
      pass: Schema.optionalKey(Schema.String),
      path: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
})

export const postApiFolderUploadToSharedFolderPhpHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.annotate({ description: 'Share token' }),
      pass: Schema.optionalKey(
        Schema.String.annotate({ description: 'Share password (if required)' }),
      ),
      path: Schema.optionalKey(
        Schema.String.annotate({ description: 'Optional subfolder path within the shared folder' }),
      ),
      fileToUpload: Schema.instanceOf(File).annotate({ description: 'File to upload' }),
    }),
  ),
})

export const getApiMediaGetProgressPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.String, file: Schema.String })),
})

export const getApiMediaGetViewedMapPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ folder: Schema.optionalKey(Schema.String) })),
})

export const postApiMediaUpdateProgressPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
      file: Schema.String.annotate({ jsonSchemaExamples: ['video.mp4'] }),
      seconds: Schema.optionalKey(
        Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ).annotate({ jsonSchemaExamples: [42.5] }),
      ),
      duration: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
        ).annotate({ jsonSchemaExamples: [3600] }),
      ),
      completed: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      clear: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    }),
  ),
})

export const postApiOnlyofficeCallbackPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ sourceId: Schema.optionalKey(Schema.String) })),
})

export const getApiOnlyofficeConfigPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.optionalKey(Schema.String),
      file: Schema.optionalKey(Schema.String),
      sourceId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiOnlyofficeSignedDownloadPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ tok: Schema.String })),
})

export const getApiOnlyofficeStatusPhpHandler = defineHandler({})

export const getApiProAuditExportCsvPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(Schema.String),
      action: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
      storage: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(5000),
          ),
      ),
    }),
  ),
})

export const getApiProAuditListPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.optionalKey(Schema.String),
      user: Schema.optionalKey(Schema.String),
      action: Schema.optionalKey(Schema.String),
      source: Schema.optionalKey(Schema.String),
      storage: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      to: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500)),
      ),
    }),
  ),
})

export const getApiProDiskUsageChildrenPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.optionalKey(Schema.String),
      sourceId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postApiProDiskUsageDeleteFilePermanentPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['root'] })),
      name: Schema.String.annotate({ jsonSchemaExamples: ['large.zip'] }),
      sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
    }),
  ),
})

export const postApiProDiskUsageDeleteFolderRecursivePhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['team/archive'] }),
      sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
    }),
  ),
})

export const getApiProDiskUsageTopFilesPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      sourceId: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiProGroupsListPhpHandler = defineHandler({})

export const postApiProGroupsSavePhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ groups: Schema.Struct({}) })),
})

export const getApiProPortalsGetPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const getApiProPortalsListPhpHandler = defineHandler({})

export const getApiProPortalsPublicMetaPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const postApiProPortalsSavePhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ portals: Schema.Struct({}) })),
})

export const getApiProPortalsSubmissionsPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
})

export const postApiProPortalsSubmitFormPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      slug: Schema.String.annotate({ jsonSchemaExamples: ['client-portal'] }),
      form: Schema.Struct({
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Jane Doe'] })),
        email: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['jane@example.com'] }),
        ),
        reference: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PO-123'] })),
        notes: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Please review'] }),
        ),
      }),
    }),
  ),
})

export const postApiProPortalsUploadLogoPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      portal_logo: Schema.instanceOf(File),
      slug: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['client-portal'] })),
    }),
  ),
})

export const getApiProSearchQueryPhpHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      q: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
      sourceId: Schema.optionalKey(Schema.String),
      force: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postApiProUploadBrandLogoPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  form: Schema.toStandardSchemaV1(Schema.Struct({ brand_logo: Schema.instanceOf(File) })),
})

export const postApiProfileChangePasswordPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      oldPassword: Schema.String.annotate({ jsonSchemaExamples: ['oldpass123'] }),
      newPassword: Schema.String.annotate({ jsonSchemaExamples: ['newpass456'] }),
      confirmPassword: Schema.String.annotate({ jsonSchemaExamples: ['newpass456'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Password updated successfully.'] }),
      ),
    }),
  ),
})

export const getApiProfileGetCurrentUserPhpHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      username: Schema.String.annotate({ jsonSchemaExamples: ['ryan'] }),
      isAdmin: Schema.Boolean,
      totp_enabled: Schema.Boolean,
      profile_picture: Schema.String.annotate({
        jsonSchemaExamples: ['/api/public/profilePic.php?file=ryan.png'],
      }),
    }),
  ),
})

export const getApiProfileGetUserPermissionsPhpHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const putApiProfileTotpDisablePhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['TOTP disabled successfully.'] }),
      ),
    }),
  ),
})

export const postApiProfileTotpRecoverPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      recovery_code: Schema.String.annotate({ jsonSchemaExamples: ['ABC123DEF456'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
    }),
  ),
})

export const postApiProfileTotpSaveCodePhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      recoveryCode: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['ABC123DEF456'] }),
      ),
    }),
  ),
})

export const getApiProfileTotpSetupPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
})

export const postApiProfileTotpVerifyPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ totp_code: Schema.String.annotate({ jsonSchemaExamples: ['123456'] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Login successful'] }),
      ),
    }),
  ),
})

export const putApiProfileUpdateUserPanelPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ totp_enabled: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['User panel updated: TOTP disabled'] }),
      ),
    }),
  ),
})

export const postApiProfileUploadPicturePhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-csrf-token': Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      profile_picture: Schema.instanceOf(File).annotate({
        description: 'JPEG, PNG, or GIF image. Max size: 2 MB.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
      url: Schema.String.annotate({
        jsonSchemaExamples: ['/api/public/profilePic.php?file=alice_9f3c2e1a8bcd.png'],
      }),
    }),
  ),
})

export const getApiPublicSiteConfigPhpHandler = defineHandler({})

export const postApiUploadCheckExistingPhpHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['root'] }),
      sourceId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['local'] })),
      files: Schema.Array(
        Schema.Struct({
          path: Schema.String.annotate({ jsonSchemaExamples: ['team/reports/report.pdf'] }),
          size: Schema.optionalKey(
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
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [123456] }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      existing: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            path: Schema.optionalKey(Schema.String),
            size: Schema.optionalKey(
              Schema.NullOr(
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ),
            ),
            sameSize: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          }),
        ),
      ),
    }),
  ),
})

export const postApiUploadRemoveChunksPhpHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      folder: Schema.String.annotate({ jsonSchemaExamples: ['resumable_myupload123'] }),
      csrf_token: Schema.String.annotate({ description: 'CSRF token for this session' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      message: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Temporary folder removed.'] }),
      ),
    }),
  ),
})

export const postApiUploadUploadPhpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-csrf-token': Schema.optionalKey(Schema.String) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      fileToUpload: Schema.instanceOf(File).annotate({ description: 'File or chunk payload.' }),
      folder: Schema.optionalKey(
        Schema.String.annotate({
          description: "Target folder (defaults to 'root' if omitted).",
          jsonSchemaExamples: ['root'],
        }),
      ),
      csrf_token: Schema.optionalKey(
        Schema.String.annotate({ description: 'CSRF token (form fallback).' }),
      ),
      upload_token: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Legacy alias for CSRF token (accepted by server).',
        }),
      ),
      resumableChunkNumber: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      resumableTotalChunks: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      resumableChunkSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      resumableCurrentChunkSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      resumableTotalSize: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      resumableType: Schema.optionalKey(Schema.String),
      resumableIdentifier: Schema.optionalKey(Schema.String),
      resumableFilename: Schema.optionalKey(Schema.String),
      resumableRelativePath: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        success: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['File uploaded successfully'] }),
        ),
        newFilename: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['5f2d7c123a_example.png'] }),
        ),
      }),
      Schema.Struct({
        status: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['chunk uploaded'] }),
        ),
      }),
      Schema.Struct({
        csrf_expired: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        csrf_token: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['b1c2...f9'] }),
        ),
      }),
    ]),
  ),
})
