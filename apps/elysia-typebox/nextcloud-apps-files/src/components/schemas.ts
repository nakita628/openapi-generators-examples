import { t } from 'elysia'

export const CapabilitiesSchema = t.Object({
  files: t.Object({
    windows_compatible_filenames: t.Boolean(),
    bigfilechunking: t.Boolean(),
    chunked_upload: t.Object({
      max_size: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      max_parallel_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    }),
    file_conversions: t.Array(
      t.Object({
        from: t.String(),
        to: t.String(),
        extension: t.String(),
        displayName: t.String(),
      }),
    ),
    directEditing: t.Object({ url: t.String(), etag: t.String(), supportsFileId: t.Boolean() }),
  }),
})

export const FolderTreeSchema = t.Array(
  t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    basename: t.String(),
    displayName: t.Optional(t.String()),
    children: t.Array(t.Object({})),
  }),
)

export const OCSMetaSchema = t.Object({
  status: t.String(),
  statuscode: t.Integer({ maximum: 9007199254740991 }),
  message: t.Optional(t.String()),
  totalitems: t.Optional(t.String()),
  itemsperpage: t.Optional(t.String()),
})

export const PublicCapabilitiesSchema = t.Object({
  files: t.Object({
    $comment: t.Union([t.String(), t.Null()]),
    blacklisted_files: t.Array(t.Object({})),
    forbidden_filenames: t.Array(t.String()),
    forbidden_filename_basenames: t.Array(t.String()),
    forbidden_filename_characters: t.Array(t.String()),
    forbidden_filename_extensions: t.Array(t.String()),
  }),
})

export const TemplateFieldSchema = t.Object({
  index: t.String(),
  type: t.String(),
  alias: t.Union([t.String(), t.Null()]),
  tag: t.Union([t.String(), t.Null()]),
  id: t.Union([t.Integer({ format: 'int64', maximum: 9007199254740991 }), t.Null()]),
  content: t.Optional(t.String()),
  checked: t.Optional(t.Boolean()),
})

export const TemplateSchema = t.Object({
  templateType: t.String(),
  templateId: t.String(),
  basename: t.String(),
  etag: t.String(),
  fileid: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  filename: t.String(),
  lastmod: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  mime: t.String(),
  size: t.Union([
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    t.Number({ format: 'double' }),
  ]),
  type: t.String(),
  hasPreview: t.Boolean(),
  previewUrl: t.Union([t.String(), t.Null()]),
  fields: t.Array(TemplateFieldSchema),
})

export const TemplateFileSchema = t.Object({
  basename: t.String(),
  etag: t.String(),
  fileid: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  filename: t.Union([t.String(), t.Null()]),
  lastmod: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  mime: t.String(),
  size: t.Union([
    t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    t.Number({ format: 'double' }),
  ]),
  type: t.String(),
  hasPreview: t.Boolean(),
  permissions: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
})

export const TemplateFileCreatorSchema = t.Object({
  app: t.String(),
  label: t.String(),
  extension: t.String(),
  iconClass: t.Union([t.String(), t.Null()]),
  iconSvgInline: t.Union([t.String(), t.Null()]),
  mimetypes: t.Array(t.String()),
  ratio: t.Union([t.Number({ format: 'double' }), t.Null()]),
  actionLabel: t.String(),
})

export const TemplateFileCreatorWithTemplatesSchema = t.Intersect([
  TemplateFileCreatorSchema,
  t.Object({ templates: t.Array(TemplateSchema) }),
])
