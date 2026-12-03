import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description: 'A string token used to retrieve the next page of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string URL that provides the link to access the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description: 'A string token representing the cursor for the previous page of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string URL that provides a link to the previous page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })

export type PreviousPage = z.infer<typeof PreviousPageSchema>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging = z.infer<typeof PagingSchema>

export const FileSchema = z
  .object({
    access: z
      .enum([
        'HIDDEN_INDEXABLE',
        'HIDDEN_NOT_INDEXABLE',
        'HIDDEN_PRIVATE',
        'HIDDEN_SENSITIVE',
        'PRIVATE',
        'PUBLIC_INDEXABLE',
        'PUBLIC_NOT_INDEXABLE',
        'SENSITIVE',
      ])
      .meta({
        description:
          "The access level of the file, represented as a string. Valid values include 'PUBLIC_INDEXABLE', 'PUBLIC_NOT_INDEXABLE', 'HIDDEN_INDEXABLE', 'HIDDEN_NOT_INDEXABLE', 'HIDDEN_PRIVATE', 'PRIVATE', 'HIDDEN_SENSITIVE', and 'SENSITIVE'.",
        examples: [null],
      })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the file is archived.',
        examples: [null],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file was deleted, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file was created, in ISO 8601 format.',
        examples: [null],
      }),
    defaultHostingUrl: z
      .string()
      .meta({ description: 'The static cdn URL where the file is hosted.', examples: [null] })
      .exactOptional(),
    encoding: z
      .string()
      .meta({ description: 'The encoding of the file.', examples: [null] })
      .exactOptional(),
    expiresAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The expiration epoch timestamp, if set.', examples: [null] })
      .exactOptional(),
    extension: z
      .string()
      .meta({ description: 'The file extension.', examples: [null] })
      .exactOptional(),
    fileMd5: z
      .string()
      .meta({ description: 'The MD5 hash of the file.', examples: [null] })
      .exactOptional(),
    height: z
      .int32()
      .meta({
        description:
          'The height of the file in pixels, applicable if the file is an image or video.',
        examples: [null],
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the file.', examples: [null] }),
    isUsableInContent: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the file can be used in content.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the file.', examples: [null] })
      .exactOptional(),
    parentFolderId: z
      .string()
      .meta({
        description:
          'The unique identifier of the parent folder containing the file, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'The path of the file within the file manager.', examples: [null] })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the file in bytes.', examples: [null] })
      .exactOptional(),
    sourceGroup: z
      .enum(['CONTENT', 'CONVERSATIONS', 'FORMS', 'UI_EXTENSIONS', 'UNKNOWN'])
      .meta({
        description:
          "The source group of the file, with possible values including 'UNKNOWN', 'CONTENT', 'FORMS', 'CONVERSATIONS', and 'UI_EXTENSIONS'.",
        examples: [null],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'The type of the file. Values include: IMG, DOCUMENT, AUDIO, MOVIE, OTHER.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    url: z
      .string()
      .meta({
        description: 'The URL where the file can be accessed, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    width: z
      .int32()
      .meta({
        description:
          'The width of the file in pixels, applicable if the file is an image or video.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type File = z.infer<typeof FileSchema>

export const CollectionResponseFileSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(FileSchema)
      .meta({
        description:
          'An array of file objects, each representing a file with its associated metadata.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseFile = z.infer<typeof CollectionResponseFileSchema>

export const FolderSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the folder is archived.',
        examples: [null],
      }),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the folder was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the folder was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique ID for the folder, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the folder, represented as a string.', examples: [null] })
      .exactOptional(),
    parentFolderId: z
      .string()
      .meta({
        description: 'The unique identifier of the parent folder, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    path: z
      .string()
      .meta({
        description: 'The path of the folder within the file system, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the folder was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type Folder = z.infer<typeof FolderSchema>

export const CollectionResponseFolderSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(FolderSchema)
      .meta({
        description:
          'An array of folder objects, each representing a folder within the file manager.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseFolder = z.infer<typeof CollectionResponseFolderSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail.', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'A specific category that contains more specific detail about the error. This is a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'The error category, represented as a string.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets. It is a string in UUID format.',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string properties.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'A specific category that contains more specific detail about the error. It is a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const StandardErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'A string that categorizes the type of error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional context about the error condition, with properties as arrays of strings.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects that provide further information about the error.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'A string representing a unique identifier for the error.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object mapping link names to associated URIs with documentation or remediation steps for the error.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description: 'A string containing a human-readable message describing the error.',
        examples: [null],
      }),
    status: z
      .string()
      .meta({ description: 'A string indicating the status of the error.', examples: [null] }),
    subCategory: z
      .object({})
      .meta({
        description: 'An object providing more specific details about the error category.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const FileActionResponseSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file action was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of StandardError objects detailing any errors that occurred during the file action.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs, providing additional information about the file action.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description:
          'The number of errors encountered during the file action, represented as an integer.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file action was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    result: FileSchema.exactOptional(),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file action started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the file action. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
    taskId: z
      .string()
      .meta({
        description: 'The unique identifier for the task associated with the file action.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type FileActionResponse = z.infer<typeof FileActionResponseSchema>

export const FileStatSchema = z
  .object({ file: FileSchema.exactOptional(), folder: FolderSchema.exactOptional() })
  .meta({ examples: [null] })

export type FileStat = z.infer<typeof FileStatSchema>

export const FileUpdateInputSchema = z
  .object({
    access: z
      .enum([
        'HIDDEN_INDEXABLE',
        'HIDDEN_NOT_INDEXABLE',
        'HIDDEN_PRIVATE',
        'HIDDEN_SENSITIVE',
        'PRIVATE',
        'PUBLIC_INDEXABLE',
        'PUBLIC_NOT_INDEXABLE',
        'SENSITIVE',
      ])
      .meta({
        description:
          "The access level to update the file to. Valid values include 'PUBLIC_INDEXABLE', 'PUBLIC_NOT_INDEXABLE', 'HIDDEN_INDEXABLE', 'HIDDEN_NOT_INDEXABLE', 'HIDDEN_PRIVATE', 'PRIVATE', 'HIDDEN_SENSITIVE', and 'SENSITIVE'.",
        examples: [null],
      })
      .exactOptional(),
    clearExpires: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether to clear the expires TTL on the file.',
        examples: [null],
      }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file will expire, represented in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    isUsableInContent: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the file can be used in content.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'New Name to rename the file to.', examples: [null] })
      .exactOptional(),
    parentFolderId: z
      .string()
      .meta({
        description:
          'The ID of the parent folder where the file should be moved. This cannot be set in tandem with parentFolderPath.',
        examples: [null],
      })
      .exactOptional(),
    parentFolderPath: z
      .string()
      .meta({
        description:
          'The new parentFolder path to move the file to. This cannot be set in tandem with parentFolderId.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type FileUpdateInput = z.infer<typeof FileUpdateInputSchema>

export const FolderInputSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the folder to be created. This is a required string property.',
        examples: [null],
      }),
    parentFolderId: z
      .string()
      .meta({
        description:
          'The ID of the parent folder under which the new folder will be created. This is an optional string field.',
        examples: [null],
      })
      .exactOptional(),
    parentPath: z
      .string()
      .meta({
        description:
          'The path of the parent folder under which the new folder will be created. This is an optional string property.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type FolderInput = z.infer<typeof FolderInputSchema>

export const FolderUpdateInputSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The new name for the folder.', examples: [null] })
      .exactOptional(),
    parentFolderId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ID of the parent folder to which this folder will be moved. ',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type FolderUpdateInput = z.infer<typeof FolderUpdateInputSchema>

export const ImportFromUrlInputSchema = z
  .object({
    access: z
      .enum([
        'HIDDEN_INDEXABLE',
        'HIDDEN_NOT_INDEXABLE',
        'HIDDEN_PRIVATE',
        'HIDDEN_SENSITIVE',
        'PRIVATE',
        'PUBLIC_INDEXABLE',
        'PUBLIC_NOT_INDEXABLE',
        'SENSITIVE',
      ])
      .meta({
        description:
          "Specifies the access level of the file. Valid values include 'PUBLIC_INDEXABLE', 'PUBLIC_NOT_INDEXABLE', 'HIDDEN_INDEXABLE', 'HIDDEN_NOT_INDEXABLE', 'HIDDEN_PRIVATE', 'PRIVATE', 'HIDDEN_SENSITIVE', and 'SENSITIVE'.",
        examples: [null],
      }),
    duplicateValidationScope: z
      .enum(['ENTIRE_PORTAL', 'EXACT_FOLDER'])
      .meta({
        description:
          "Optional: Specifies the scope for duplicate validation. Valid values include 'ENTIRE_PORTAL' and 'EXACT_FOLDER'.",
        examples: [null],
      }),
    duplicateValidationStrategy: z
      .enum(['NONE', 'REJECT', 'RETURN_EXISTING'])
      .meta({
        description:
          "Defines the strategy for handling duplicate files. Valid values are 'NONE', 'REJECT', and 'RETURN_EXISTING'.",
        examples: [null],
      }),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Optional: Epoch time when the file will expire, in ISO 8601 format. Do not set if the file should live indefinitely',
        examples: [null],
      })
      .exactOptional(),
    folderId: z
      .string()
      .meta({
        description:
          'The ID of the folder where the file will be stored. This or folderPath must be set',
        examples: [null],
      })
      .exactOptional(),
    folderPath: z
      .string()
      .meta({
        description:
          'The path of the folder where the file will be stored. This or FolderId must be set.',
        examples: ['"/destinationPath/folder"'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the file to be imported.', examples: [null] })
      .exactOptional(),
    overwrite: z
      .boolean()
      .meta({
        description:
          'Optional  boolean indicating whether to overwrite an existing file at the same location.',
        examples: [null],
      }),
    ttl: z
      .string()
      .meta({
        description:
          'Deprecated Do Not use. Optional: String representing the time-to-live for the file, same a expiresAt but takes a Period String.',
        examples: [null],
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'The URL from which the file will be imported.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ImportFromUrlInput = z.infer<typeof ImportFromUrlInputSchema>

export const ImportFromUrlTaskLocatorSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the import task.', examples: [null] }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs related to the import task. Each entry in the map is a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ImportFromUrlTaskLocator = z.infer<typeof ImportFromUrlTaskLocatorSchema>

export const SignedUrlSchema = z
  .object({
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the URL expires, in ISO 8601 format.',
        examples: [null],
      }),
    extension: z
      .string()
      .meta({ description: 'The file extension of the file.', examples: [null] })
      .exactOptional(),
    height: z
      .int32()
      .meta({ description: 'The height of the file in pixels.', examples: [null] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the file.', examples: [null] })
      .exactOptional(),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The size of the file in bytes.', examples: [null] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'The type of the file.', examples: [null] })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'The signed URL string that provides access to the file.',
        examples: [null],
      }),
    width: z
      .int32()
      .meta({ description: 'The width of the file in pixels.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type SignedUrl = z.infer<typeof SignedUrlSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        files: '',
        'files.delete': '',
        'files.read': '',
        'files.ui_hidden.read': '',
        'files.ui_hidden.write': '',
        'files.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    files: { developer: true },
    'files.delete': { portal: ['public', 'private'], developer: false },
    'files.read': { portal: ['public', 'private'], user: ['public'], developer: false },
    'files.ui_hidden.read': { portal: ['public', 'private'], developer: false },
    'files.ui_hidden.write': { portal: ['public', 'private'], developer: false },
    'files.write': { portal: ['public', 'private'], user: ['public'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const postFiles202609FilesHandler = defineHandler({
  form: z
    .object({
      charsetHunch: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      file: z
        .file()
        .meta({ examples: [null] })
        .exactOptional(),
      fileName: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      folderId: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      folderPath: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      options: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    })
    .meta({ examples: [null] }),
  response: FileSchema,
})

export const postFiles202609FilesImportFromUrlAsyncHandler = defineHandler({
  json: ImportFromUrlInputSchema,
  response: ImportFromUrlTaskLocatorSchema,
})

export const getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusHandler = defineHandler({
  param: z.object({ taskId: z.string().meta({ examples: [null] }) }),
  response: FileActionResponseSchema,
})

export const getFiles202609FilesSearchHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    allowsAnonymousAccess: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    before: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdAtGte: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdAtLte: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    encoding: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    expiresAtGte: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    expiresAtLte: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    extension: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    fileMd5: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    height: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    heightGte: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    heightLte: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    idGte: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    idLte: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ examples: [null] }),
        ),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    isUsableInContent: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    parentFolderIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ examples: [null] }),
        ),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    path: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    size: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    sizeGte: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    sizeLte: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAtGte: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAtLte: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    url: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    width: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    widthGte: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    widthLte: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseFileSchema,
})

export const getFiles202609FilesStatPathHandler = defineHandler({
  param: z.object({
    path: z
      .string()
      .regex(/.+/)
      .meta({ examples: [null] }),
  }),
  query: z.object({
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: FileStatSchema,
})

export const getFiles202609FilesFileIdHandler = defineHandler({
  param: z.object({
    fileId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
  }),
  query: z.object({
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: FileSchema,
})

export const putFiles202609FilesFileIdHandler = defineHandler({
  param: z.object({
    fileId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
  }),
  form: z
    .object({
      charsetHunch: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      file: z
        .file()
        .meta({ examples: [null] })
        .exactOptional(),
      options: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
    })
    .meta({ examples: [null] }),
  response: FileSchema,
})

export const deleteFiles202609FilesFileIdHandler = defineHandler({
  param: z.object({
    fileId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
  }),
})

export const patchFiles202609FilesFileIdHandler = defineHandler({
  param: z.object({
    fileId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
  }),
  json: FileUpdateInputSchema,
  response: FileSchema,
})

export const getFiles202609FilesFileIdDownloadHandler = defineHandler({
  param: z.object({
    fileId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
  }),
})

export const deleteFiles202609FilesFileIdGdprDeleteHandler = defineHandler({
  param: z.object({
    fileId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
  }),
})

export const getFiles202609FilesFileIdSignedUrlHandler = defineHandler({
  param: z.object({
    fileId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
  }),
  query: z.object({
    expirationSeconds: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    size: z
      .enum(['icon', 'medium', 'preview', 'thumb'])
      .meta({ examples: [null] })
      .exactOptional(),
    upscale: z
      .stringbool()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: SignedUrlSchema,
})

export const postFiles202609FoldersHandler = defineHandler({
  json: FolderInputSchema,
  response: FolderSchema,
})

export const getFiles202609FoldersSearchHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    before: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdAtGte: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    createdAtLte: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    idGte: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    idLte: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ examples: [null] }),
        ),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    parentFolderIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.coerce
            .bigint()
            .pipe(z.int64())
            .meta({ examples: [null] }),
        ),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    path: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAtGte: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    updatedAtLte: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseFolderSchema,
})

export const getFiles202609FoldersFolderIdHandler = defineHandler({
  param: z.object({
    folderId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
  }),
  query: z.object({
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: FolderSchema,
})

export const deleteFiles202609FoldersFolderIdHandler = defineHandler({
  param: z.object({
    folderId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
  }),
})

export const patchFiles202609FoldersFolderIdHandler = defineHandler({
  param: z.object({
    folderId: z
      .string()
      .regex(/\d+/)
      .meta({ examples: [null] }),
  }),
  json: FolderUpdateInputSchema,
  response: FolderSchema,
})

export const getFiles202609FoldersFolderPathHandler = defineHandler({
  param: z.object({
    folderPath: z
      .string()
      .regex(/.+/)
      .meta({ examples: [null] }),
  }),
  query: z.object({
    properties: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: FolderSchema,
})

export const deleteFiles202609FoldersFolderPathHandler = defineHandler({
  param: z.object({
    folderPath: z
      .string()
      .regex(/.+/)
      .meta({ examples: [null] }),
  }),
})
