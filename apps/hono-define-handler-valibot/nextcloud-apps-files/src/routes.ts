import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CapabilitiesSchema = v.object({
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
})

export type Capabilities = v.InferOutput<typeof CapabilitiesSchema>

export const FolderTreeSchema = v.array(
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
)

export type FolderTree = v.InferOutput<typeof FolderTreeSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMeta = v.InferOutput<typeof OCSMetaSchema>

export const PublicCapabilitiesSchema = v.object({
  files: v.object({
    $comment: v.nullable(v.string()),
    blacklisted_files: v.array(v.object({})),
    forbidden_filenames: v.array(v.string()),
    forbidden_filename_basenames: v.array(v.string()),
    forbidden_filename_characters: v.array(v.string()),
    forbidden_filename_extensions: v.array(v.string()),
  }),
})

export type PublicCapabilities = v.InferOutput<typeof PublicCapabilitiesSchema>

export const TemplateFieldSchema = v.object({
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
})

export type TemplateField = v.InferOutput<typeof TemplateFieldSchema>

export const TemplateSchema = v.object({
  templateType: v.string(),
  templateId: v.string(),
  basename: v.string(),
  etag: v.string(),
  fileid: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  filename: v.string(),
  lastmod: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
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
})

export type Template = v.InferOutput<typeof TemplateSchema>

export const TemplateFileSchema = v.object({
  basename: v.string(),
  etag: v.string(),
  fileid: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  filename: v.nullable(v.string()),
  lastmod: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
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
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
})

export type TemplateFile = v.InferOutput<typeof TemplateFileSchema>

export const TemplateFileCreatorSchema = v.object({
  app: v.string(),
  label: v.string(),
  extension: v.string(),
  iconClass: v.nullable(v.string()),
  iconSvgInline: v.nullable(v.string()),
  mimetypes: v.array(v.string()),
  ratio: v.nullable(v.number()),
  actionLabel: v.string(),
})

export type TemplateFileCreator = v.InferOutput<typeof TemplateFileCreatorSchema>

export const TemplateFileCreatorWithTemplatesSchema = v.intersect([
  TemplateFileCreatorSchema,
  v.object({ templates: v.array(TemplateSchema) }),
])

export type TemplateFileCreatorWithTemplates = v.InferOutput<
  typeof TemplateFileCreatorWithTemplatesSchema
>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getIndexPhpAppsFilesApiV1ThumbnailXYFileHandler = defineHandler({
  param: v.object({
    x: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    y: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    file: v.pipe(v.string(), v.regex(/^.+$/)),
  }),
})

export const getOcsV2PhpAppsFilesApiV1DirectEditingHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        editors: v.record(
          v.string(),
          v.object({
            id: v.string(),
            name: v.string(),
            mimetypes: v.array(v.string()),
            optionalMimetypes: v.array(v.string()),
            secure: v.boolean(),
          }),
        ),
        creators: v.record(
          v.string(),
          v.object({
            id: v.string(),
            editor: v.string(),
            name: v.string(),
            extension: v.string(),
            templates: v.boolean(),
            mimetypes: v.array(v.string()),
          }),
        ),
      }),
    }),
  }),
})

export const getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorIdHandler =
  defineHandler({
    param: v.object({
      editorId: v.pipe(v.string(), v.minCodePoints(1)),
      creatorId: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    header: v.object({
      'ocs-apirequest': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
    }),
    response: v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({
          templates: v.record(
            v.string(),
            v.object({
              id: v.string(),
              title: v.string(),
              preview: v.nullable(v.string()),
              extension: v.string(),
              mimetype: v.string(),
            }),
          ),
        }),
      }),
    }),
  })

export const postOcsV2PhpAppsFilesApiV1DirectEditingOpenHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    path: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Path of the file')),
    editorId: v.pipe(v.optional(v.nullable(v.string()), null), v.description('ID of the editor')),
    fileId: v.pipe(
      v.optional(
        v.nullable(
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
        null,
      ),
      v.description('ID of the file'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ url: v.string() }) }),
  }),
})

export const postOcsV2PhpAppsFilesApiV1DirectEditingCreateHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    path: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Path of the file')),
    editorId: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('ID of the editor')),
    creatorId: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('ID of the creator')),
    templateId: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description('ID of the template'),
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.object({ url: v.string() }) }),
  }),
})

export const getOcsV2PhpAppsFilesApiV1TemplatesHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.array(TemplateFileCreatorWithTemplatesSchema) }),
  }),
})

export const getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileIdHandler = defineHandler({
  param: v.object({
    fileId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({
    ocs: v.object({ meta: OCSMetaSchema, data: v.record(v.string(), TemplateFieldSchema) }),
  }),
})

export const postOcsV2PhpAppsFilesApiV1TemplatesCreateHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    filePath: v.pipe(v.string(), v.description('Path of the file')),
    templatePath: v.pipe(v.optional(v.string(), ''), v.description('Name of the template')),
    templateType: v.pipe(v.optional(v.string(), 'user'), v.description('Type of the template')),
    templateFields: v.pipe(
      v.optional(v.array(TemplateFieldSchema), []),
      v.description('Fields of the template'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: TemplateFileSchema }) }),
})

export const postOcsV2PhpAppsFilesApiV1TemplatesPathHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    templatePath: v.pipe(
      v.optional(v.string(), ''),
      v.description('Path of the template directory'),
    ),
    copySystemTemplates: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether to copy the system templates to the template directory'),
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({ template_path: v.string(), templates: v.array(TemplateFileCreatorSchema) }),
    }),
  }),
})

export const postOcsV2PhpAppsFilesApiV1TransferownershipHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    recipient: v.pipe(v.string(), v.description('Username of the recipient')),
    path: v.pipe(v.string(), v.description('Path of the file')),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpAppsFilesApiV1TransferownershipIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const deleteOcsV2PhpAppsFilesApiV1TransferownershipIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
      v.minValue(1n),
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})

export const postOcsV2PhpAppsFilesApiV1OpenlocaleditorHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    path: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Path of the file')),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        userId: v.nullable(v.string()),
        pathHash: v.string(),
        expirationTime: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        token: v.string(),
      }),
    }),
  }),
})

export const postOcsV2PhpAppsFilesApiV1OpenlocaleditorTokenHandler = defineHandler({
  param: v.object({ token: v.pipe(v.string(), v.minCodePoints(1)) }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    path: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Path of the file')),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        userId: v.string(),
        pathHash: v.string(),
        expirationTime: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        token: v.string(),
      }),
    }),
  }),
})

export const getOcsV2PhpAppsFilesApiV1FolderTreeHandler = defineHandler({
  query: v.object({
    path: v.optional(v.string(), '/'),
    depth: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '1',
    ),
    withParents: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: FolderTreeSchema,
})

export const postOcsV2PhpAppsFilesApiV1ConvertHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    fileId: v.pipe(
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
      v.description('ID of the file to be converted'),
    ),
    targetMimeType: v.pipe(
      v.string(),
      v.description('The MIME type to which you want to convert the file'),
    ),
    destination: v.pipe(
      v.optional(v.nullable(v.string()), null),
      v.description(
        'The target path of the converted file. Written to a temporary file if left empty',
      ),
    ),
  }),
  response: v.object({
    ocs: v.object({
      meta: OCSMetaSchema,
      data: v.object({
        path: v.string(),
        fileId: v.pipe(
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
    }),
  }),
})

export const postOcsV2PhpAppsFilesApiV1OpenedHandler = defineHandler({
  header: v.object({
    'ocs-apirequest': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  json: v.object({
    fileId: v.pipe(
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
      v.description('ID of the opened file or folder'),
    ),
  }),
  response: v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }),
})
