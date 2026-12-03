import * as v from 'valibot'

export const CapabilitiesSchema = v.pipe(
  v.object({
    files: v.object({
      windows_compatible_filenames: v.boolean(),
      bigfilechunking: v.boolean(),
      chunked_upload: v.object({
        max_size: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        max_parallel_count: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
      file_conversions: v.array(
        v.object({
          from: v.string(),
          to: v.string(),
          extension: v.string(),
          displayName: v.string(),
        }),
      ),
      directEditing: v.object({ url: v.string(), etag: v.string(), supportsFileId: v.boolean() }),
    }),
  }),
  v.metadata({ ref: 'Capabilities' }),
)

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const FolderTreeSchema = v.pipe(
  v.array(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      basename: v.string(),
      displayName: v.optional(v.string()),
      children: v.array(v.object({})),
    }),
  ),
  v.metadata({ ref: 'FolderTree' }),
)

export type FolderTree = v.InferOutput<typeof FolderTreeSchema>

export const OCSMetaSchema = v.pipe(
  v.object({
    status: v.string(),
    statuscode: v.pipe(v.number(), v.integer()),
    message: v.optional(v.string()),
    totalitems: v.optional(v.string()),
    itemsperpage: v.optional(v.string()),
  }),
  v.metadata({ ref: 'OCSMeta' }),
)

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const PublicCapabilitiesSchema = v.pipe(
  v.object({
    files: v.object({
      $comment: v.nullable(v.string()),
      blacklisted_files: v.array(v.object({})),
      forbidden_filenames: v.array(v.string()),
      forbidden_filename_basenames: v.array(v.string()),
      forbidden_filename_characters: v.array(v.string()),
      forbidden_filename_extensions: v.array(v.string()),
    }),
  }),
  v.metadata({ ref: 'PublicCapabilities' }),
)

export type PublicCapabilities = v.InferOutput<typeof PublicCapabilitiesSchema>

export const TemplateFieldSchema = v.pipe(
  v.object({
    index: v.string(),
    type: v.string(),
    alias: v.nullable(v.string()),
    tag: v.nullable(v.string()),
    id: v.nullable(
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
    ),
    content: v.optional(v.string()),
    checked: v.optional(v.boolean()),
  }),
  v.metadata({ ref: 'TemplateField' }),
)

export type TemplateField = v.InferOutput<typeof TemplateFieldSchema>

export const TemplateSchema = v.pipe(
  v.object({
    templateType: v.string(),
    templateId: v.string(),
    basename: v.string(),
    etag: v.string(),
    fileid: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    filename: v.string(),
    lastmod: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mime: v.string(),
    size: v.union([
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
      v.number(),
    ]),
    type: v.string(),
    hasPreview: v.boolean(),
    previewUrl: v.nullable(v.string()),
    fields: v.array(TemplateFieldSchema),
  }),
  v.metadata({ ref: 'Template' }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const TemplateFileSchema = v.pipe(
  v.object({
    basename: v.string(),
    etag: v.string(),
    fileid: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    filename: v.nullable(v.string()),
    lastmod: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    mime: v.string(),
    size: v.union([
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
      v.number(),
    ]),
    type: v.string(),
    hasPreview: v.boolean(),
    permissions: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.metadata({ ref: 'TemplateFile' }),
)

export type TemplateFile = v.InferOutput<typeof TemplateFileSchema>

export const TemplateFileCreatorSchema = v.pipe(
  v.object({
    app: v.string(),
    label: v.string(),
    extension: v.string(),
    iconClass: v.nullable(v.string()),
    iconSvgInline: v.nullable(v.string()),
    mimetypes: v.array(v.string()),
    ratio: v.nullable(v.number()),
    actionLabel: v.string(),
  }),
  v.metadata({ ref: 'TemplateFileCreator' }),
)

export type TemplateFileCreator = v.InferOutput<typeof TemplateFileCreatorSchema>

export const TemplateFileCreatorWithTemplatesSchema = v.pipe(
  v.intersect([TemplateFileCreatorSchema, v.object({ templates: v.array(TemplateSchema) })]),
  v.metadata({ ref: 'TemplateFileCreatorWithTemplates' }),
)

export type TemplateFileCreatorWithTemplates = v.InferOutput<
  typeof TemplateFileCreatorWithTemplatesSchema
>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
