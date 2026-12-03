import { Type, type Static } from 'typebox'

export const CapabilitiesSchema = Type.Object(
  {
    files: Type.Object({
      windows_compatible_filenames: Type.Boolean(),
      bigfilechunking: Type.Boolean(),
      chunked_upload: Type.Object({ max_size: Type.Integer(), max_parallel_count: Type.Integer() }),
      file_conversions: Type.Array(
        Type.Object({
          from: Type.String(),
          to: Type.String(),
          extension: Type.String(),
          displayName: Type.String(),
        }),
      ),
      directEditing: Type.Object({
        url: Type.String(),
        etag: Type.String(),
        supportsFileId: Type.Boolean(),
      }),
    }),
  },
  { ref: 'Capabilities' },
)

export type Capabilities = Static<typeof CapabilitiesSchema>

export const FolderTreeSchema = Type.Array(
  Type.Object({
    id: Type.Integer(),
    basename: Type.String(),
    displayName: Type.Optional(Type.String()),
    children: Type.Array(Type.Object({})),
  }),
  { ref: 'FolderTree' },
)

export type FolderTree = Static<typeof FolderTreeSchema>

export const OCSMetaSchema = Type.Object(
  {
    status: Type.String(),
    statuscode: Type.Integer(),
    message: Type.Optional(Type.String()),
    totalitems: Type.Optional(Type.String()),
    itemsperpage: Type.Optional(Type.String()),
  },
  { ref: 'OCSMeta' },
)

export type OCSMeta = Static<typeof OCSMetaSchema>

export const PublicCapabilitiesSchema = Type.Object(
  {
    files: Type.Object({
      $comment: Type.Union([Type.String(), Type.Null()]),
      blacklisted_files: Type.Array(Type.Object({})),
      forbidden_filenames: Type.Array(Type.String()),
      forbidden_filename_basenames: Type.Array(Type.String()),
      forbidden_filename_characters: Type.Array(Type.String()),
      forbidden_filename_extensions: Type.Array(Type.String()),
    }),
  },
  { ref: 'PublicCapabilities' },
)

export type PublicCapabilities = Static<typeof PublicCapabilitiesSchema>

export const TemplateFieldSchema = Type.Object(
  {
    index: Type.String(),
    type: Type.String(),
    alias: Type.Union([Type.String(), Type.Null()]),
    tag: Type.Union([Type.String(), Type.Null()]),
    id: Type.Union([Type.Integer(), Type.Null()]),
    content: Type.Optional(Type.String()),
    checked: Type.Optional(Type.Boolean()),
  },
  { ref: 'TemplateField' },
)

export type TemplateField = Static<typeof TemplateFieldSchema>

export const TemplateSchema = Type.Object(
  {
    templateType: Type.String(),
    templateId: Type.String(),
    basename: Type.String(),
    etag: Type.String(),
    fileid: Type.Integer(),
    filename: Type.String(),
    lastmod: Type.Integer(),
    mime: Type.String(),
    size: Type.Union([Type.Integer(), Type.Number()]),
    type: Type.String(),
    hasPreview: Type.Boolean(),
    previewUrl: Type.Union([Type.String(), Type.Null()]),
    fields: Type.Array(TemplateFieldSchema),
  },
  { ref: 'Template' },
)

export type Template = Static<typeof TemplateSchema>

export const TemplateFileSchema = Type.Object(
  {
    basename: Type.String(),
    etag: Type.String(),
    fileid: Type.Integer(),
    filename: Type.Union([Type.String(), Type.Null()]),
    lastmod: Type.Integer(),
    mime: Type.String(),
    size: Type.Union([Type.Integer(), Type.Number()]),
    type: Type.String(),
    hasPreview: Type.Boolean(),
    permissions: Type.Integer(),
  },
  { ref: 'TemplateFile' },
)

export type TemplateFile = Static<typeof TemplateFileSchema>

export const TemplateFileCreatorSchema = Type.Object(
  {
    app: Type.String(),
    label: Type.String(),
    extension: Type.String(),
    iconClass: Type.Union([Type.String(), Type.Null()]),
    iconSvgInline: Type.Union([Type.String(), Type.Null()]),
    mimetypes: Type.Array(Type.String()),
    ratio: Type.Union([Type.Number(), Type.Null()]),
    actionLabel: Type.String(),
  },
  { ref: 'TemplateFileCreator' },
)

export type TemplateFileCreator = Static<typeof TemplateFileCreatorSchema>

export const TemplateFileCreatorWithTemplatesSchema = Type.Intersect(
  [TemplateFileCreatorSchema, Type.Object({ templates: Type.Array(TemplateSchema) })],
  { ref: 'TemplateFileCreatorWithTemplates' },
)

export type TemplateFileCreatorWithTemplates = Static<typeof TemplateFileCreatorWithTemplatesSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
