import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CapabilitiesSchema = z.object({
  files: z.object({
    windows_compatible_filenames: z.boolean(),
    bigfilechunking: z.boolean(),
    chunked_upload: z.object({
      max_size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      max_parallel_count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
    }),
    file_conversions: z.array(
      z.object({
        from: z.string(),
        to: z.string(),
        extension: z.string(),
        displayName: z.string(),
      }),
    ),
    directEditing: z.object({ url: z.string(), etag: z.string(), supportsFileId: z.boolean() }),
  }),
})

export type Capabilities = z.infer<typeof CapabilitiesSchema>

export const FolderTreeSchema = z.array(
  z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    basename: z.string(),
    displayName: z.string().exactOptional(),
    children: z.array(z.object({})),
  }),
)

export type FolderTree = z.infer<typeof FolderTreeSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMeta = z.infer<typeof OCSMetaSchema>

export const PublicCapabilitiesSchema = z.object({
  files: z.object({
    $comment: z.string().nullable(),
    blacklisted_files: z.array(z.object({})),
    forbidden_filenames: z.array(z.string()),
    forbidden_filename_basenames: z.array(z.string()),
    forbidden_filename_characters: z.array(z.string()),
    forbidden_filename_extensions: z.array(z.string()),
  }),
})

export type PublicCapabilities = z.infer<typeof PublicCapabilitiesSchema>

export const TemplateFieldSchema = z.object({
  index: z.string(),
  type: z.string(),
  alias: z.string().nullable(),
  tag: z.string().nullable(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .nullable(),
  content: z.string().exactOptional(),
  checked: z.boolean().exactOptional(),
})

export type TemplateField = z.infer<typeof TemplateFieldSchema>

export const TemplateSchema = z.object({
  templateType: z.string(),
  templateId: z.string(),
  basename: z.string(),
  etag: z.string(),
  fileid: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  filename: z.string(),
  lastmod: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  mime: z.string(),
  size: z.union([
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    z.number(),
  ]),
  type: z.string(),
  hasPreview: z.boolean(),
  previewUrl: z.string().nullable(),
  fields: z.array(TemplateFieldSchema),
})

export type Template = z.infer<typeof TemplateSchema>

export const TemplateFileSchema = z.object({
  basename: z.string(),
  etag: z.string(),
  fileid: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  filename: z.string().nullable(),
  lastmod: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  mime: z.string(),
  size: z.union([
    z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    z.number(),
  ]),
  type: z.string(),
  hasPreview: z.boolean(),
  permissions: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
})

export type TemplateFile = z.infer<typeof TemplateFileSchema>

export const TemplateFileCreatorSchema = z.object({
  app: z.string(),
  label: z.string(),
  extension: z.string(),
  iconClass: z.string().nullable(),
  iconSvgInline: z.string().nullable(),
  mimetypes: z.array(z.string()),
  ratio: z.number().nullable(),
  actionLabel: z.string(),
})

export type TemplateFileCreator = z.infer<typeof TemplateFileCreatorSchema>

export const TemplateFileCreatorWithTemplatesSchema = z.intersection(
  TemplateFileCreatorSchema,
  z.object({ templates: z.array(TemplateSchema) }),
)

export type TemplateFileCreatorWithTemplates = z.infer<
  typeof TemplateFileCreatorWithTemplatesSchema
>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpAppsFilesApiV1ThumbnailXYFileHandler = defineHandler({
  param: z.object({
    x: z.coerce.bigint().pipe(z.int64()),
    y: z.coerce.bigint().pipe(z.int64()),
    file: z.string().regex(/^.+$/),
  }),
})

export const getOcsV2PhpAppsFilesApiV1DirectEditingHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        editors: z.record(
          z.string(),
          z.object({
            id: z.string(),
            name: z.string(),
            mimetypes: z.array(z.string()),
            optionalMimetypes: z.array(z.string()),
            secure: z.boolean(),
          }),
        ),
        creators: z.record(
          z.string(),
          z.object({
            id: z.string(),
            editor: z.string(),
            name: z.string(),
            extension: z.string(),
            templates: z.boolean(),
            mimetypes: z.array(z.string()),
          }),
        ),
      }),
    }),
  }),
})

export const getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorIdHandler =
  defineHandler({
    param: z.object({ editorId: z.string().min(1), creatorId: z.string().min(1) }),
    header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
    response: z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({
          templates: z.record(
            z.string(),
            z.object({
              id: z.string(),
              title: z.string(),
              preview: z.string().nullable(),
              extension: z.string(),
              mimetype: z.string(),
            }),
          ),
        }),
      }),
    }),
  })

export const postOcsV2PhpAppsFilesApiV1DirectEditingOpenHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    path: z.string().min(1).meta({ description: 'Path of the file' }),
    editorId: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'ID of the editor' })
      .exactOptional(),
    fileId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .nullable()
      .default(null)
      .meta({ description: 'ID of the file' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ url: z.string() }) }),
  }),
})

export const postOcsV2PhpAppsFilesApiV1DirectEditingCreateHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    path: z.string().min(1).meta({ description: 'Path of the file' }),
    editorId: z.string().min(1).meta({ description: 'ID of the editor' }),
    creatorId: z.string().min(1).meta({ description: 'ID of the creator' }),
    templateId: z
      .string()
      .nullable()
      .default(null)
      .meta({ description: 'ID of the template' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ url: z.string() }) }),
  }),
})

export const getOcsV2PhpAppsFilesApiV1TemplatesHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.array(TemplateFileCreatorWithTemplatesSchema) }),
  }),
})

export const getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileIdHandler = defineHandler({
  param: z.object({ fileId: z.coerce.bigint().pipe(z.int64()) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({
    ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), TemplateFieldSchema) }),
  }),
})

export const postOcsV2PhpAppsFilesApiV1TemplatesCreateHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    filePath: z.string().meta({ description: 'Path of the file' }),
    templatePath: z
      .string()
      .default('')
      .meta({ description: 'Name of the template' })
      .exactOptional(),
    templateType: z
      .string()
      .default('user')
      .meta({ description: 'Type of the template' })
      .exactOptional(),
    templateFields: z
      .array(TemplateFieldSchema)
      .default([])
      .meta({ description: 'Fields of the template' })
      .exactOptional(),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: TemplateFileSchema }) }),
})

export const postOcsV2PhpAppsFilesApiV1TemplatesPathHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    templatePath: z
      .string()
      .default('')
      .meta({ description: 'Path of the template directory' })
      .exactOptional(),
    copySystemTemplates: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether to copy the system templates to the template directory' })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({ template_path: z.string(), templates: z.array(TemplateFileCreatorSchema) }),
    }),
  }),
})

export const postOcsV2PhpAppsFilesApiV1TransferownershipHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    recipient: z.string().meta({ description: 'Username of the recipient' }),
    path: z.string().meta({ description: 'Path of the file' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpAppsFilesApiV1TransferownershipIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const deleteOcsV2PhpAppsFilesApiV1TransferownershipIdHandler = defineHandler({
  param: z.object({ id: z.coerce.bigint().pipe(z.int64().min(1n)) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})

export const postOcsV2PhpAppsFilesApiV1OpenlocaleditorHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ path: z.string().min(1).meta({ description: 'Path of the file' }) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        userId: z.string().nullable(),
        pathHash: z.string(),
        expirationTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        token: z.string(),
      }),
    }),
  }),
})

export const postOcsV2PhpAppsFilesApiV1OpenlocaleditorTokenHandler = defineHandler({
  param: z.object({ token: z.string().min(1) }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({ path: z.string().min(1).meta({ description: 'Path of the file' }) }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        userId: z.string(),
        pathHash: z.string(),
        expirationTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        token: z.string(),
      }),
    }),
  }),
})

export const getOcsV2PhpAppsFilesApiV1FolderTreeHandler = defineHandler({
  query: z.object({
    path: z.string().default('/').exactOptional(),
    depth: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
    withParents: z.stringbool().default(false).exactOptional(),
  }),
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  response: FolderTreeSchema,
})

export const postOcsV2PhpAppsFilesApiV1ConvertHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    fileId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the file to be converted' }),
    targetMimeType: z
      .string()
      .meta({ description: 'The MIME type to which you want to convert the file' }),
    destination: z
      .string()
      .nullable()
      .default(null)
      .meta({
        description:
          'The target path of the converted file. Written to a temporary file if left empty',
      })
      .exactOptional(),
  }),
  response: z.object({
    ocs: z.object({
      meta: OCSMetaSchema,
      data: z.object({
        path: z.string(),
        fileId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    }),
  }),
})

export const postOcsV2PhpAppsFilesApiV1OpenedHandler = defineHandler({
  header: z.object({ 'ocs-apirequest': z.stringbool().default(true) }),
  json: z.object({
    fileId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the opened file or folder' }),
  }),
  response: z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
})
