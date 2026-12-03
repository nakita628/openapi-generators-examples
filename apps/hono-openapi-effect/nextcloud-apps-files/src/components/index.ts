import { Effect, Schema, SchemaTransformation } from 'effect'

export const CapabilitiesSchema = Schema.Struct({
  files: Schema.Struct({
    windows_compatible_filenames: Schema.Boolean,
    bigfilechunking: Schema.Boolean,
    chunked_upload: Schema.Struct({
      max_size: Schema.Union([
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
      max_parallel_count: Schema.Union([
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
    }),
    file_conversions: Schema.Array(
      Schema.Struct({
        from: Schema.String,
        to: Schema.String,
        extension: Schema.String,
        displayName: Schema.String,
      }),
    ),
    directEditing: Schema.Struct({
      url: Schema.String,
      etag: Schema.String,
      supportsFileId: Schema.Boolean,
    }),
  }),
}).annotate({ identifier: 'Capabilities' })

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const FolderTreeSchema = Schema.Array(
  Schema.Struct({
    id: Schema.Union([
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
    basename: Schema.String,
    displayName: Schema.optionalKey(Schema.String),
    children: Schema.Array(Schema.Struct({})),
  }),
).annotate({ identifier: 'FolderTree' })

export type FolderTree = Schema.Schema.Type<typeof FolderTreeSchema>

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OCSMeta' })

export type OCSMeta = Schema.Schema.Type<typeof OCSMetaSchema>

export const PublicCapabilitiesSchema = Schema.Struct({
  files: Schema.Struct({
    $comment: Schema.NullOr(Schema.String),
    blacklisted_files: Schema.Array(Schema.Struct({})),
    forbidden_filenames: Schema.Array(Schema.String),
    forbidden_filename_basenames: Schema.Array(Schema.String),
    forbidden_filename_characters: Schema.Array(Schema.String),
    forbidden_filename_extensions: Schema.Array(Schema.String),
  }),
}).annotate({ identifier: 'PublicCapabilities' })

export type PublicCapabilities = Schema.Schema.Type<typeof PublicCapabilitiesSchema>

export const TemplateFieldSchema = Schema.Struct({
  index: Schema.String,
  type: Schema.String,
  alias: Schema.NullOr(Schema.String),
  tag: Schema.NullOr(Schema.String),
  id: Schema.NullOr(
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
      ),
  ),
  content: Schema.optionalKey(Schema.String),
  checked: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'TemplateField' })

export type TemplateField = Schema.Schema.Type<typeof TemplateFieldSchema>

export const TemplateSchema = Schema.Struct({
  templateType: Schema.String,
  templateId: Schema.String,
  basename: Schema.String,
  etag: Schema.String,
  fileid: Schema.Union([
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
  filename: Schema.String,
  lastmod: Schema.Union([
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
  mime: Schema.String,
  size: Schema.Union([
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
      ),
    Schema.Number,
  ]),
  type: Schema.String,
  hasPreview: Schema.Boolean,
  previewUrl: Schema.NullOr(Schema.String),
  fields: Schema.Array(TemplateFieldSchema),
}).annotate({ identifier: 'Template' })

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const TemplateFileSchema = Schema.Struct({
  basename: Schema.String,
  etag: Schema.String,
  fileid: Schema.Union([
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
  filename: Schema.NullOr(Schema.String),
  lastmod: Schema.Union([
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
  mime: Schema.String,
  size: Schema.Union([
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
      ),
    Schema.Number,
  ]),
  type: Schema.String,
  hasPreview: Schema.Boolean,
  permissions: Schema.Union([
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
}).annotate({ identifier: 'TemplateFile' })

export type TemplateFile = Schema.Schema.Type<typeof TemplateFileSchema>

export const TemplateFileCreatorSchema = Schema.Struct({
  app: Schema.String,
  label: Schema.String,
  extension: Schema.String,
  iconClass: Schema.NullOr(Schema.String),
  iconSvgInline: Schema.NullOr(Schema.String),
  mimetypes: Schema.Array(Schema.String),
  ratio: Schema.NullOr(Schema.Number),
  actionLabel: Schema.String,
}).annotate({ identifier: 'TemplateFileCreator' })

export type TemplateFileCreator = Schema.Schema.Type<typeof TemplateFileCreatorSchema>

export const TemplateFileCreatorWithTemplatesSchema = (() => {
  const M0 = TemplateFileCreatorSchema
  const M1 = Schema.Struct({ templates: Schema.Array(TemplateSchema) })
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
})().annotate({ identifier: 'TemplateFileCreatorWithTemplates' })

export type TemplateFileCreatorWithTemplates = Schema.Schema.Type<
  typeof TemplateFileCreatorWithTemplatesSchema
>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
