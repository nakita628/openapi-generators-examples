import { t } from 'elysia'

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description: 'A string token used to retrieve the next page of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that provides the link to access the next page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const PreviousPageSchema = t.Object(
  {
    before: t.String({
      example: null,
      description: 'A string token representing the cursor for the previous page of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that provides a link to the previous page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  },
)

export const PagingSchema = t.Object(
  { next: t.Optional(NextPageSchema), prev: t.Optional(PreviousPageSchema) },
  {
    example: null,
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  },
)

export const FileSchema = t.Object(
  {
    access: t.Optional(
      t.UnionEnum(
        [
          'HIDDEN_INDEXABLE',
          'HIDDEN_NOT_INDEXABLE',
          'HIDDEN_PRIVATE',
          'HIDDEN_SENSITIVE',
          'PRIVATE',
          'PUBLIC_INDEXABLE',
          'PUBLIC_NOT_INDEXABLE',
          'SENSITIVE',
        ],
        {
          example: null,
          description:
            "The access level of the file, represented as a string. Valid values include 'PUBLIC_INDEXABLE', 'PUBLIC_NOT_INDEXABLE', 'HIDDEN_INDEXABLE', 'HIDDEN_NOT_INDEXABLE', 'HIDDEN_PRIVATE', 'PRIVATE', 'HIDDEN_SENSITIVE', and 'SENSITIVE'.",
          default: undefined,
        },
      ),
    ),
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the file is archived.',
    }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the file was deleted, in ISO 8601 format.',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the file was created, in ISO 8601 format.',
    }),
    defaultHostingUrl: t.Optional(
      t.String({ example: null, description: 'The static cdn URL where the file is hosted.' }),
    ),
    encoding: t.Optional(t.String({ example: null, description: 'The encoding of the file.' })),
    expiresAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The expiration epoch timestamp, if set.',
      }),
    ),
    extension: t.Optional(t.String({ example: null, description: 'The file extension.' })),
    fileMd5: t.Optional(t.String({ example: null, description: 'The MD5 hash of the file.' })),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'The height of the file in pixels, applicable if the file is an image or video.',
      }),
    ),
    id: t.String({ example: null, description: 'The ID of the file.' }),
    isUsableInContent: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether the file can be used in content.',
      }),
    ),
    name: t.Optional(t.String({ example: null, description: 'The name of the file.' })),
    parentFolderId: t.Optional(
      t.String({
        example: null,
        description:
          'The unique identifier of the parent folder containing the file, represented as a string.',
      }),
    ),
    path: t.Optional(
      t.String({ example: null, description: 'The path of the file within the file manager.' }),
    ),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The size of the file in bytes.',
      }),
    ),
    sourceGroup: t.Optional(
      t.UnionEnum(['CONTENT', 'CONVERSATIONS', 'FORMS', 'UI_EXTENSIONS', 'UNKNOWN'], {
        example: null,
        description:
          "The source group of the file, with possible values including 'UNKNOWN', 'CONTENT', 'FORMS', 'CONVERSATIONS', and 'UI_EXTENSIONS'.",
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.String({
        example: null,
        description: 'The type of the file. Values include: IMG, DOCUMENT, AUDIO, MOVIE, OTHER.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the file was last updated, in ISO 8601 format.',
    }),
    url: t.Optional(
      t.String({
        example: null,
        description: 'The URL where the file can be accessed, represented as a string.',
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'The width of the file in pixels, applicable if the file is an image or video.',
      }),
    ),
  },
  { example: null },
)

export const CollectionResponseFileSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(FileSchema, {
      example: null,
      description:
        'An array of file objects, each representing a file with its associated metadata.',
    }),
  },
  { example: null },
)

export const FolderSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the folder is archived.',
    }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the folder was archived, in ISO 8601 format.',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the folder was created, in ISO 8601 format.',
    }),
    id: t.String({
      example: null,
      description: 'The unique ID for the folder, represented as a string.',
    }),
    name: t.Optional(
      t.String({ example: null, description: 'The name of the folder, represented as a string.' }),
    ),
    parentFolderId: t.Optional(
      t.String({
        example: null,
        description: 'The unique identifier of the parent folder, represented as a string.',
      }),
    ),
    path: t.Optional(
      t.String({
        example: null,
        description: 'The path of the folder within the file system, represented as a string.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the folder was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const CollectionResponseFolderSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(FolderSchema, {
      example: null,
      description:
        'An array of folder objects, each representing a folder within the file manager.',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail.' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'A specific category that contains more specific detail about the error. This is a string.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'The error category, represented as a string.',
    }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets. It is a string in UUID format.',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string properties.',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'A specific category that contains more specific detail about the error. It is a string.',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const StandardErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'A string that categorizes the type of error.',
    }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'An object containing additional context about the error condition, with properties as arrays of strings.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description:
        'An array of ErrorDetail objects that provide further information about the error.',
    }),
    id: t.Optional(
      t.String({
        example: null,
        description: 'A string representing a unique identifier for the error.',
      }),
    ),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object mapping link names to associated URIs with documentation or remediation steps for the error.',
    }),
    message: t.String({
      example: null,
      description: 'A string containing a human-readable message describing the error.',
    }),
    status: t.String({
      example: null,
      description: 'A string indicating the status of the error.',
    }),
    subCategory: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description: 'An object providing more specific details about the error category.',
        },
      ),
    ),
  },
  { example: null, description: 'Ye olde error' },
)

export const FileActionResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the file action was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of StandardError objects detailing any errors that occurred during the file action.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs, providing additional information about the file action.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'The number of errors encountered during the file action, represented as an integer.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the file action was requested, in ISO 8601 format.',
      }),
    ),
    result: t.Optional(FileSchema),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the file action started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the file action. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      default: undefined,
    }),
    taskId: t.String({
      example: null,
      description: 'The unique identifier for the task associated with the file action.',
    }),
  },
  { example: null },
)

export const FileStatSchema = t.Object(
  { file: t.Optional(FileSchema), folder: t.Optional(FolderSchema) },
  { example: null },
)

export const FileUpdateInputSchema = t.Object(
  {
    access: t.Optional(
      t.UnionEnum(
        [
          'HIDDEN_INDEXABLE',
          'HIDDEN_NOT_INDEXABLE',
          'HIDDEN_PRIVATE',
          'HIDDEN_SENSITIVE',
          'PRIVATE',
          'PUBLIC_INDEXABLE',
          'PUBLIC_NOT_INDEXABLE',
          'SENSITIVE',
        ],
        {
          example: null,
          description:
            "The access level to update the file to. Valid values include 'PUBLIC_INDEXABLE', 'PUBLIC_NOT_INDEXABLE', 'HIDDEN_INDEXABLE', 'HIDDEN_NOT_INDEXABLE', 'HIDDEN_PRIVATE', 'PRIVATE', 'HIDDEN_SENSITIVE', and 'SENSITIVE'.",
          default: undefined,
        },
      ),
    ),
    clearExpires: t.Boolean({
      example: null,
      description: 'A boolean indicating whether to clear the expires TTL on the file.',
    }),
    expiresAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the file will expire, represented in ISO 8601 format.',
      }),
    ),
    isUsableInContent: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether the file can be used in content.',
      }),
    ),
    name: t.Optional(t.String({ example: null, description: 'New Name to rename the file to.' })),
    parentFolderId: t.Optional(
      t.String({
        example: null,
        description:
          'The ID of the parent folder where the file should be moved. This cannot be set in tandem with parentFolderPath.',
      }),
    ),
    parentFolderPath: t.Optional(
      t.String({
        example: null,
        description:
          'The new parentFolder path to move the file to. This cannot be set in tandem with parentFolderId.',
      }),
    ),
  },
  { example: null },
)

export const FolderInputSchema = t.Object(
  {
    name: t.String({
      example: null,
      description: 'The name of the folder to be created. This is a required string property.',
    }),
    parentFolderId: t.Optional(
      t.String({
        example: null,
        description:
          'The ID of the parent folder under which the new folder will be created. This is an optional string field.',
      }),
    ),
    parentPath: t.Optional(
      t.String({
        example: null,
        description:
          'The path of the parent folder under which the new folder will be created. This is an optional string property.',
      }),
    ),
  },
  { example: null },
)

export const FolderUpdateInputSchema = t.Object(
  {
    name: t.Optional(t.String({ example: null, description: 'The new name for the folder.' })),
    parentFolderId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The ID of the parent folder to which this folder will be moved. ',
      }),
    ),
  },
  { example: null },
)

export const ImportFromUrlInputSchema = t.Object(
  {
    access: t.UnionEnum(
      [
        'HIDDEN_INDEXABLE',
        'HIDDEN_NOT_INDEXABLE',
        'HIDDEN_PRIVATE',
        'HIDDEN_SENSITIVE',
        'PRIVATE',
        'PUBLIC_INDEXABLE',
        'PUBLIC_NOT_INDEXABLE',
        'SENSITIVE',
      ],
      {
        example: null,
        description:
          "Specifies the access level of the file. Valid values include 'PUBLIC_INDEXABLE', 'PUBLIC_NOT_INDEXABLE', 'HIDDEN_INDEXABLE', 'HIDDEN_NOT_INDEXABLE', 'HIDDEN_PRIVATE', 'PRIVATE', 'HIDDEN_SENSITIVE', and 'SENSITIVE'.",
        default: undefined,
      },
    ),
    duplicateValidationScope: t.UnionEnum(['ENTIRE_PORTAL', 'EXACT_FOLDER'], {
      example: null,
      description:
        "Optional: Specifies the scope for duplicate validation. Valid values include 'ENTIRE_PORTAL' and 'EXACT_FOLDER'.",
      default: undefined,
    }),
    duplicateValidationStrategy: t.UnionEnum(['NONE', 'REJECT', 'RETURN_EXISTING'], {
      example: null,
      description:
        "Defines the strategy for handling duplicate files. Valid values are 'NONE', 'REJECT', and 'RETURN_EXISTING'.",
      default: undefined,
    }),
    expiresAt: t.Optional(
      t.Date({
        example: null,
        description:
          'Optional: Epoch time when the file will expire, in ISO 8601 format. Do not set if the file should live indefinitely',
      }),
    ),
    folderId: t.Optional(
      t.String({
        example: null,
        description:
          'The ID of the folder where the file will be stored. This or folderPath must be set',
      }),
    ),
    folderPath: t.Optional(
      t.String({
        example: '"/destinationPath/folder"',
        description:
          'The path of the folder where the file will be stored. This or FolderId must be set.',
      }),
    ),
    name: t.Optional(
      t.String({ example: null, description: 'The name of the file to be imported.' }),
    ),
    overwrite: t.Boolean({
      example: null,
      description:
        'Optional  boolean indicating whether to overwrite an existing file at the same location.',
    }),
    ttl: t.Optional(
      t.String({
        example: null,
        description:
          'Deprecated Do Not use. Optional: String representing the time-to-live for the file, same a expiresAt but takes a Period String.',
      }),
    ),
    url: t.Optional(
      t.String({ example: null, description: 'The URL from which the file will be imported.' }),
    ),
  },
  { example: null },
)

export const ImportFromUrlTaskLocatorSchema = t.Object(
  {
    id: t.String({ example: null, description: 'The ID of the import task.' }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs related to the import task. Each entry in the map is a string.',
      }),
    ),
  },
  { example: null },
)

export const SignedUrlSchema = t.Object(
  {
    expiresAt: t.Date({
      example: null,
      description: 'The date and time when the URL expires, in ISO 8601 format.',
    }),
    extension: t.Optional(
      t.String({ example: null, description: 'The file extension of the file.' }),
    ),
    height: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The height of the file in pixels.',
      }),
    ),
    name: t.Optional(t.String({ example: null, description: 'The name of the file.' })),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The size of the file in bytes.',
      }),
    ),
    type: t.Optional(t.String({ example: null, description: 'The type of the file.' })),
    url: t.String({
      example: null,
      description: 'The signed URL string that provides access to the file.',
    }),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The width of the file in pixels.',
      }),
    ),
  },
  { example: null },
)
