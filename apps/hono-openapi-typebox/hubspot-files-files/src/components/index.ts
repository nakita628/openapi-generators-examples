import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description: 'A string token used to retrieve the next page of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string URL that provides the link to access the next page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const PreviousPageSchema = Type.Object(
  {
    before: Type.String({
      description: 'A string token representing the cursor for the previous page of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string URL that provides a link to the previous page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PreviousPage',
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  },
)

export type PreviousPage = Static<typeof PreviousPageSchema>

export const PagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema), prev: Type.Optional(PreviousPageSchema) },
  {
    ref: 'Paging',
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  },
)

export type Paging = Static<typeof PagingSchema>

export const FileSchema = Type.Object(
  {
    access: Type.Optional(
      Type.Union(
        [
          Type.Literal('HIDDEN_INDEXABLE'),
          Type.Literal('HIDDEN_NOT_INDEXABLE'),
          Type.Literal('HIDDEN_PRIVATE'),
          Type.Literal('HIDDEN_SENSITIVE'),
          Type.Literal('PRIVATE'),
          Type.Literal('PUBLIC_INDEXABLE'),
          Type.Literal('PUBLIC_NOT_INDEXABLE'),
          Type.Literal('SENSITIVE'),
        ],
        {
          description:
            "The access level of the file, represented as a string. Valid values include 'PUBLIC_INDEXABLE', 'PUBLIC_NOT_INDEXABLE', 'HIDDEN_INDEXABLE', 'HIDDEN_NOT_INDEXABLE', 'HIDDEN_PRIVATE', 'PRIVATE', 'HIDDEN_SENSITIVE', and 'SENSITIVE'.",
          examples: [null],
        },
      ),
    ),
    archived: Type.Boolean({
      description: 'A boolean indicating whether the file is archived.',
      examples: [null],
    }),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the file was deleted, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the file was created, in ISO 8601 format.',
      examples: [null],
    }),
    defaultHostingUrl: Type.Optional(
      Type.String({
        description: 'The static cdn URL where the file is hosted.',
        examples: [null],
      }),
    ),
    encoding: Type.Optional(
      Type.String({ description: 'The encoding of the file.', examples: [null] }),
    ),
    expiresAt: Type.Optional(
      Type.Integer({ description: 'The expiration epoch timestamp, if set.', examples: [null] }),
    ),
    extension: Type.Optional(Type.String({ description: 'The file extension.', examples: [null] })),
    fileMd5: Type.Optional(
      Type.String({ description: 'The MD5 hash of the file.', examples: [null] }),
    ),
    height: Type.Optional(
      Type.Integer({
        description:
          'The height of the file in pixels, applicable if the file is an image or video.',
        examples: [null],
      }),
    ),
    id: Type.String({ description: 'The ID of the file.', examples: [null] }),
    isUsableInContent: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether the file can be used in content.',
        examples: [null],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the file.', examples: [null] })),
    parentFolderId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the parent folder containing the file, represented as a string.',
        examples: [null],
      }),
    ),
    path: Type.Optional(
      Type.String({
        description: 'The path of the file within the file manager.',
        examples: [null],
      }),
    ),
    size: Type.Optional(
      Type.Integer({ description: 'The size of the file in bytes.', examples: [null] }),
    ),
    sourceGroup: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONTENT'),
          Type.Literal('CONVERSATIONS'),
          Type.Literal('FORMS'),
          Type.Literal('UI_EXTENSIONS'),
          Type.Literal('UNKNOWN'),
        ],
        {
          description:
            "The source group of the file, with possible values including 'UNKNOWN', 'CONTENT', 'FORMS', 'CONVERSATIONS', and 'UI_EXTENSIONS'.",
          examples: [null],
        },
      ),
    ),
    type: Type.Optional(
      Type.String({
        description: 'The type of the file. Values include: IMG, DOCUMENT, AUDIO, MOVIE, OTHER.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the file was last updated, in ISO 8601 format.',
      examples: [null],
    }),
    url: Type.Optional(
      Type.String({
        description: 'The URL where the file can be accessed, represented as a string.',
        examples: [null],
      }),
    ),
    width: Type.Optional(
      Type.Integer({
        description:
          'The width of the file in pixels, applicable if the file is an image or video.',
        examples: [null],
      }),
    ),
  },
  { ref: 'File', examples: [null] },
)

export type File = Static<typeof FileSchema>

export const CollectionResponseFileSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(FileSchema, {
      description:
        'An array of file objects, each representing a file with its associated metadata.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseFile', examples: [null] },
)

export type CollectionResponseFile = Static<typeof CollectionResponseFileSchema>

export const FolderSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether the folder is archived.',
      examples: [null],
    }),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the folder was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the folder was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique ID for the folder, represented as a string.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({
        description: 'The name of the folder, represented as a string.',
        examples: [null],
      }),
    ),
    parentFolderId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the parent folder, represented as a string.',
        examples: [null],
      }),
    ),
    path: Type.Optional(
      Type.String({
        description: 'The path of the folder within the file system, represented as a string.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the folder was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'Folder', examples: [null] },
)

export type Folder = Static<typeof FolderSchema>

export const CollectionResponseFolderSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(FolderSchema, {
      description:
        'An array of folder objects, each representing a folder within the file manager.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseFolder', examples: [null] },
)

export type CollectionResponseFolder = Static<typeof CollectionResponseFolderSchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail.',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A specific category that contains more specific detail about the error. This is a string.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'The error category, represented as a string.',
      examples: [null],
    }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets. It is a string in UUID format.',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string properties.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A specific category that contains more specific detail about the error. It is a string.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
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
  },
)

export type Error = Static<typeof ErrorSchema>

export const StandardErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'A string that categorizes the type of error.',
      examples: [null],
    }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description:
          'An object containing additional context about the error condition, with properties as arrays of strings.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description:
        'An array of ErrorDetail objects that provide further information about the error.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({
        description: 'A string representing a unique identifier for the error.',
        examples: [null],
      }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object mapping link names to associated URIs with documentation or remediation steps for the error.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A string containing a human-readable message describing the error.',
      examples: [null],
    }),
    status: Type.String({
      description: 'A string indicating the status of the error.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.Object(
        {},
        {
          description: 'An object providing more specific details about the error category.',
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'StandardError', description: 'Ye olde error', examples: [null] },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const FileActionResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the file action was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of StandardError objects detailing any errors that occurred during the file action.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs, providing additional information about the file action.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description:
          'The number of errors encountered during the file action, represented as an integer.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the file action was requested, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    result: Type.Optional(FileSchema),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the file action started, in ISO 8601 format.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          "The current status of the file action. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      },
    ),
    taskId: Type.String({
      description: 'The unique identifier for the task associated with the file action.',
      examples: [null],
    }),
  },
  { ref: 'FileActionResponse', examples: [null] },
)

export type FileActionResponse = Static<typeof FileActionResponseSchema>

export const FileStatSchema = Type.Object(
  { file: Type.Optional(FileSchema), folder: Type.Optional(FolderSchema) },
  { ref: 'FileStat', examples: [null] },
)

export type FileStat = Static<typeof FileStatSchema>

export const FileUpdateInputSchema = Type.Object(
  {
    access: Type.Optional(
      Type.Union(
        [
          Type.Literal('HIDDEN_INDEXABLE'),
          Type.Literal('HIDDEN_NOT_INDEXABLE'),
          Type.Literal('HIDDEN_PRIVATE'),
          Type.Literal('HIDDEN_SENSITIVE'),
          Type.Literal('PRIVATE'),
          Type.Literal('PUBLIC_INDEXABLE'),
          Type.Literal('PUBLIC_NOT_INDEXABLE'),
          Type.Literal('SENSITIVE'),
        ],
        {
          description:
            "The access level to update the file to. Valid values include 'PUBLIC_INDEXABLE', 'PUBLIC_NOT_INDEXABLE', 'HIDDEN_INDEXABLE', 'HIDDEN_NOT_INDEXABLE', 'HIDDEN_PRIVATE', 'PRIVATE', 'HIDDEN_SENSITIVE', and 'SENSITIVE'.",
          examples: [null],
        },
      ),
    ),
    clearExpires: Type.Boolean({
      description: 'A boolean indicating whether to clear the expires TTL on the file.',
      examples: [null],
    }),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the file will expire, represented in ISO 8601 format.',
        examples: [null],
      }),
    ),
    isUsableInContent: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether the file can be used in content.',
        examples: [null],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'New Name to rename the file to.', examples: [null] }),
    ),
    parentFolderId: Type.Optional(
      Type.String({
        description:
          'The ID of the parent folder where the file should be moved. This cannot be set in tandem with parentFolderPath.',
        examples: [null],
      }),
    ),
    parentFolderPath: Type.Optional(
      Type.String({
        description:
          'The new parentFolder path to move the file to. This cannot be set in tandem with parentFolderId.',
        examples: [null],
      }),
    ),
  },
  { ref: 'FileUpdateInput', examples: [null] },
)

export type FileUpdateInput = Static<typeof FileUpdateInputSchema>

export const FolderInputSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the folder to be created. This is a required string property.',
      examples: [null],
    }),
    parentFolderId: Type.Optional(
      Type.String({
        description:
          'The ID of the parent folder under which the new folder will be created. This is an optional string field.',
        examples: [null],
      }),
    ),
    parentPath: Type.Optional(
      Type.String({
        description:
          'The path of the parent folder under which the new folder will be created. This is an optional string property.',
        examples: [null],
      }),
    ),
  },
  { ref: 'FolderInput', examples: [null] },
)

export type FolderInput = Static<typeof FolderInputSchema>

export const FolderUpdateInputSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The new name for the folder.', examples: [null] }),
    ),
    parentFolderId: Type.Optional(
      Type.Integer({
        description: 'The ID of the parent folder to which this folder will be moved. ',
        examples: [null],
      }),
    ),
  },
  { ref: 'FolderUpdateInput', examples: [null] },
)

export type FolderUpdateInput = Static<typeof FolderUpdateInputSchema>

export const ImportFromUrlInputSchema = Type.Object(
  {
    access: Type.Union(
      [
        Type.Literal('HIDDEN_INDEXABLE'),
        Type.Literal('HIDDEN_NOT_INDEXABLE'),
        Type.Literal('HIDDEN_PRIVATE'),
        Type.Literal('HIDDEN_SENSITIVE'),
        Type.Literal('PRIVATE'),
        Type.Literal('PUBLIC_INDEXABLE'),
        Type.Literal('PUBLIC_NOT_INDEXABLE'),
        Type.Literal('SENSITIVE'),
      ],
      {
        description:
          "Specifies the access level of the file. Valid values include 'PUBLIC_INDEXABLE', 'PUBLIC_NOT_INDEXABLE', 'HIDDEN_INDEXABLE', 'HIDDEN_NOT_INDEXABLE', 'HIDDEN_PRIVATE', 'PRIVATE', 'HIDDEN_SENSITIVE', and 'SENSITIVE'.",
        examples: [null],
      },
    ),
    duplicateValidationScope: Type.Union(
      [Type.Literal('ENTIRE_PORTAL'), Type.Literal('EXACT_FOLDER')],
      {
        description:
          "Optional: Specifies the scope for duplicate validation. Valid values include 'ENTIRE_PORTAL' and 'EXACT_FOLDER'.",
        examples: [null],
      },
    ),
    duplicateValidationStrategy: Type.Union(
      [Type.Literal('NONE'), Type.Literal('REJECT'), Type.Literal('RETURN_EXISTING')],
      {
        description:
          "Defines the strategy for handling duplicate files. Valid values are 'NONE', 'REJECT', and 'RETURN_EXISTING'.",
        examples: [null],
      },
    ),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Optional: Epoch time when the file will expire, in ISO 8601 format. Do not set if the file should live indefinitely',
        examples: [null],
      }),
    ),
    folderId: Type.Optional(
      Type.String({
        description:
          'The ID of the folder where the file will be stored. This or folderPath must be set',
        examples: [null],
      }),
    ),
    folderPath: Type.Optional(
      Type.String({
        description:
          'The path of the folder where the file will be stored. This or FolderId must be set.',
        examples: ['"/destinationPath/folder"'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The name of the file to be imported.', examples: [null] }),
    ),
    overwrite: Type.Boolean({
      description:
        'Optional  boolean indicating whether to overwrite an existing file at the same location.',
      examples: [null],
    }),
    ttl: Type.Optional(
      Type.String({
        description:
          'Deprecated Do Not use. Optional: String representing the time-to-live for the file, same a expiresAt but takes a Period String.',
        examples: [null],
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL from which the file will be imported.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ImportFromUrlInput', examples: [null] },
)

export type ImportFromUrlInput = Static<typeof ImportFromUrlInputSchema>

export const ImportFromUrlTaskLocatorSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the import task.', examples: [null] }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs related to the import task. Each entry in the map is a string.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ImportFromUrlTaskLocator', examples: [null] },
)

export type ImportFromUrlTaskLocator = Static<typeof ImportFromUrlTaskLocatorSchema>

export const SignedUrlSchema = Type.Object(
  {
    expiresAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the URL expires, in ISO 8601 format.',
      examples: [null],
    }),
    extension: Type.Optional(
      Type.String({ description: 'The file extension of the file.', examples: [null] }),
    ),
    height: Type.Optional(
      Type.Integer({ description: 'The height of the file in pixels.', examples: [null] }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the file.', examples: [null] })),
    size: Type.Optional(
      Type.Integer({ description: 'The size of the file in bytes.', examples: [null] }),
    ),
    type: Type.Optional(Type.String({ description: 'The type of the file.', examples: [null] })),
    url: Type.String({
      description: 'The signed URL string that provides access to the file.',
      examples: [null],
    }),
    width: Type.Optional(
      Type.Integer({ description: 'The width of the file in pixels.', examples: [null] }),
    ),
  },
  { ref: 'SignedUrl', examples: [null] },
)

export type SignedUrl = Static<typeof SignedUrlSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
