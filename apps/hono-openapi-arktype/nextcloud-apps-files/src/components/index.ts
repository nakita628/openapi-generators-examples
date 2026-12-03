import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CapabilitiesSchema = type({
  files: type({
    windows_compatible_filenames: 'boolean',
    bigfilechunking: 'boolean',
    chunked_upload: type({
      max_size: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      max_parallel_count: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
    file_conversions: type(
      type({ from: 'string', to: 'string', extension: 'string', displayName: 'string' }),
    ).array(),
    directEditing: type({ url: 'string', etag: 'string', supportsFileId: 'boolean' }),
  }),
}).configure({ ref: 'Capabilities' })

export type Capabilities = typeof CapabilitiesSchema.infer

export const FolderTreeSchema = type(
  type({
    id: type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    basename: 'string',
    'displayName?': 'string',
    children: type(type({})).array(),
  }),
)
  .array()
  .configure({ ref: 'FolderTree' })

export type FolderTree = typeof FolderTreeSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
}).configure({ ref: 'OCSMeta' })

export type OCSMeta = typeof OCSMetaSchema.infer

export const PublicCapabilitiesSchema = type({
  files: type({
    $comment: 'string | null',
    blacklisted_files: type(type({})).array(),
    forbidden_filenames: 'string[]',
    forbidden_filename_basenames: 'string[]',
    forbidden_filename_characters: 'string[]',
    forbidden_filename_extensions: 'string[]',
  }),
}).configure({ ref: 'PublicCapabilities' })

export type PublicCapabilities = typeof PublicCapabilitiesSchema.infer

export const TemplateFieldSchema = type({
  index: 'string',
  type: 'string',
  alias: 'string | null',
  tag: 'string | null',
  id: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('null'),
  'content?': 'string',
  'checked?': 'boolean',
}).configure({ ref: 'TemplateField' })

export type TemplateField = typeof TemplateFieldSchema.infer

export const TemplateSchema = type({
  templateType: 'string',
  templateId: 'string',
  basename: 'string',
  etag: 'string',
  fileid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  filename: 'string',
  lastmod: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  mime: 'string',
  size: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('number'),
  type: 'string',
  hasPreview: 'boolean',
  previewUrl: 'string | null',
  fields: type(TemplateFieldSchema).array(),
}).configure({ ref: 'Template' })

export type Template = typeof TemplateSchema.infer

export const TemplateFileSchema = type({
  basename: 'string',
  etag: 'string',
  fileid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  filename: 'string | null',
  lastmod: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  mime: 'string',
  size: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).or('number'),
  type: 'string',
  hasPreview: 'boolean',
  permissions: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'TemplateFile' })

export type TemplateFile = typeof TemplateFileSchema.infer

export const TemplateFileCreatorSchema = type({
  app: 'string',
  label: 'string',
  extension: 'string',
  iconClass: 'string | null',
  iconSvgInline: 'string | null',
  mimetypes: 'string[]',
  ratio: 'number | null',
  actionLabel: 'string',
}).configure({ ref: 'TemplateFileCreator' })

export type TemplateFileCreator = typeof TemplateFileCreatorSchema.infer

export const TemplateFileCreatorWithTemplatesSchema = type(TemplateFileCreatorSchema)
  .and(type({ templates: type(TemplateSchema).array() }))
  .configure({ ref: 'TemplateFileCreatorWithTemplates' })

export type TemplateFileCreatorWithTemplates = typeof TemplateFileCreatorWithTemplatesSchema.infer

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
