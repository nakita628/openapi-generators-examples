import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description('A string token used to retrieve the next page of results.'),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A string URL that provides the link to access the next page of results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const PreviousPageSchema = v.pipe(
  v.object({
    before: v.pipe(
      v.string(),
      v.description('A string token representing the cursor for the previous page of results.'),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A string URL that provides a link to the previous page of results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type PreviousPage = v.InferOutput<typeof PreviousPageSchema>

export const PagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema, prev: PreviousPageSchema })),
  v.description(
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  ),
  v.metadata({ examples: [null] }),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const FileSchema = v.pipe(
  v.object({
    access: v.optional(
      v.pipe(
        v.picklist([
          'HIDDEN_INDEXABLE',
          'HIDDEN_NOT_INDEXABLE',
          'HIDDEN_PRIVATE',
          'HIDDEN_SENSITIVE',
          'PRIVATE',
          'PUBLIC_INDEXABLE',
          'PUBLIC_NOT_INDEXABLE',
          'SENSITIVE',
        ]),
        v.description(
          "The access level of the file, represented as a string. Valid values include 'PUBLIC_INDEXABLE', 'PUBLIC_NOT_INDEXABLE', 'HIDDEN_INDEXABLE', 'HIDDEN_NOT_INDEXABLE', 'HIDDEN_PRIVATE', 'PRIVATE', 'HIDDEN_SENSITIVE', and 'SENSITIVE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the file is archived.'),
      v.metadata({ examples: [null] }),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the file was deleted, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the file was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    defaultHostingUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('The static cdn URL where the file is hosted.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    encoding: v.optional(
      v.pipe(
        v.string(),
        v.description('The encoding of the file.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    expiresAt: v.optional(
      v.pipe(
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
        v.description('The expiration epoch timestamp, if set.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    extension: v.optional(
      v.pipe(v.string(), v.description('The file extension.'), v.metadata({ examples: [null] })),
    ),
    fileMd5: v.optional(
      v.pipe(
        v.string(),
        v.description('The MD5 hash of the file.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The height of the file in pixels, applicable if the file is an image or video.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(v.string(), v.description('The ID of the file.'), v.metadata({ examples: [null] })),
    isUsableInContent: v.optional(
      v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the file can be used in content.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('The name of the file.'), v.metadata({ examples: [null] })),
    ),
    parentFolderId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the parent folder containing the file, represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description('The path of the file within the file manager.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    size: v.optional(
      v.pipe(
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
        v.description('The size of the file in bytes.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    sourceGroup: v.optional(
      v.pipe(
        v.picklist(['CONTENT', 'CONVERSATIONS', 'FORMS', 'UI_EXTENSIONS', 'UNKNOWN']),
        v.description(
          "The source group of the file, with possible values including 'UNKNOWN', 'CONTENT', 'FORMS', 'CONVERSATIONS', and 'UI_EXTENSIONS'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description('The type of the file. Values include: IMG, DOCUMENT, AUDIO, MOVIE, OTHER.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the file was last updated, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL where the file can be accessed, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The width of the file in pixels, applicable if the file is an image or video.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type File = v.InferOutput<typeof FileSchema>

export const CollectionResponseFileSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(FileSchema),
      v.description(
        'An array of file objects, each representing a file with its associated metadata.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseFile = v.InferOutput<typeof CollectionResponseFileSchema>

export const FolderSchema = v.pipe(
  v.object({
    archived: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the folder is archived.'),
      v.metadata({ examples: [null] }),
    ),
    archivedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the folder was archived, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the folder was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique ID for the folder, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the folder, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    parentFolderId: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier of the parent folder, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description('The path of the folder within the file system, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the folder was last updated, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const CollectionResponseFolderSchema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(FolderSchema),
      v.description(
        'An array of folder objects, each representing a folder within the file manager.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseFolder = v.InferOutput<typeof CollectionResponseFolderSchema>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
        ),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A specific category that contains more specific detail about the error. This is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'Context about the error condition, represented as an object with additional properties that are arrays of strings.',
        ),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets. It is a string in UUID format.',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description(
          'An array providing further information about the error, with each item being an ErrorDetail object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string properties.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A specific category that contains more specific detail about the error. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const StandardErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('A string that categorizes the type of error.'),
      v.metadata({ examples: [null] }),
    ),
    context: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An object containing additional context about the error condition, with properties as arrays of strings.',
      ),
      v.metadata({ examples: [null] }),
    ),
    errors: v.pipe(
      v.array(ErrorDetailSchema),
      v.description(
        'An array of ErrorDetail objects that provide further information about the error.',
      ),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('A string representing a unique identifier for the error.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object mapping link names to associated URIs with documentation or remediation steps for the error.',
      ),
      v.metadata({ examples: [null] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A string containing a human-readable message describing the error.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('A string indicating the status of the error.'),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.partial(v.object({})),
        v.description('An object providing more specific details about the error category.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('Ye olde error'),
  v.metadata({ examples: [null] }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const FileActionResponseSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the file action was completed, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of StandardError objects detailing any errors that occurred during the file action.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs, providing additional information about the file action.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of errors encountered during the file action, represented as an integer.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the file action was requested, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    result: v.optional(FileSchema),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the file action started, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        "The current status of the file action. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    taskId: v.pipe(
      v.string(),
      v.description('The unique identifier for the task associated with the file action.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FileActionResponse = v.InferOutput<typeof FileActionResponseSchema>

export const FileStatSchema = v.pipe(
  v.partial(v.object({ file: FileSchema, folder: FolderSchema })),
  v.metadata({ examples: [null] }),
)

export type FileStat = v.InferOutput<typeof FileStatSchema>

export const FileUpdateInputSchema = v.pipe(
  v.object({
    access: v.optional(
      v.pipe(
        v.picklist([
          'HIDDEN_INDEXABLE',
          'HIDDEN_NOT_INDEXABLE',
          'HIDDEN_PRIVATE',
          'HIDDEN_SENSITIVE',
          'PRIVATE',
          'PUBLIC_INDEXABLE',
          'PUBLIC_NOT_INDEXABLE',
          'SENSITIVE',
        ]),
        v.description(
          "The access level to update the file to. Valid values include 'PUBLIC_INDEXABLE', 'PUBLIC_NOT_INDEXABLE', 'HIDDEN_INDEXABLE', 'HIDDEN_NOT_INDEXABLE', 'HIDDEN_PRIVATE', 'PRIVATE', 'HIDDEN_SENSITIVE', and 'SENSITIVE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    clearExpires: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether to clear the expires TTL on the file.'),
      v.metadata({ examples: [null] }),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the file will expire, represented in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    isUsableInContent: v.optional(
      v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the file can be used in content.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('New Name to rename the file to.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    parentFolderId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the parent folder where the file should be moved. This cannot be set in tandem with parentFolderPath.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    parentFolderPath: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The new parentFolder path to move the file to. This cannot be set in tandem with parentFolderId.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FileUpdateInput = v.InferOutput<typeof FileUpdateInputSchema>

export const FolderInputSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the folder to be created. This is a required string property.'),
      v.metadata({ examples: [null] }),
    ),
    parentFolderId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the parent folder under which the new folder will be created. This is an optional string field.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    parentPath: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The path of the parent folder under which the new folder will be created. This is an optional string property.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FolderInput = v.InferOutput<typeof FolderInputSchema>

export const FolderUpdateInputSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The new name for the folder.'),
        v.metadata({ examples: [null] }),
      ),
      parentFolderId: v.pipe(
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
        v.description('The ID of the parent folder to which this folder will be moved. '),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type FolderUpdateInput = v.InferOutput<typeof FolderUpdateInputSchema>

export const ImportFromUrlInputSchema = v.pipe(
  v.object({
    access: v.pipe(
      v.picklist([
        'HIDDEN_INDEXABLE',
        'HIDDEN_NOT_INDEXABLE',
        'HIDDEN_PRIVATE',
        'HIDDEN_SENSITIVE',
        'PRIVATE',
        'PUBLIC_INDEXABLE',
        'PUBLIC_NOT_INDEXABLE',
        'SENSITIVE',
      ]),
      v.description(
        "Specifies the access level of the file. Valid values include 'PUBLIC_INDEXABLE', 'PUBLIC_NOT_INDEXABLE', 'HIDDEN_INDEXABLE', 'HIDDEN_NOT_INDEXABLE', 'HIDDEN_PRIVATE', 'PRIVATE', 'HIDDEN_SENSITIVE', and 'SENSITIVE'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    duplicateValidationScope: v.pipe(
      v.picklist(['ENTIRE_PORTAL', 'EXACT_FOLDER']),
      v.description(
        "Optional: Specifies the scope for duplicate validation. Valid values include 'ENTIRE_PORTAL' and 'EXACT_FOLDER'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    duplicateValidationStrategy: v.pipe(
      v.picklist(['NONE', 'REJECT', 'RETURN_EXISTING']),
      v.description(
        "Defines the strategy for handling duplicate files. Valid values are 'NONE', 'REJECT', and 'RETURN_EXISTING'.",
      ),
      v.metadata({ examples: [null] }),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Optional: Epoch time when the file will expire, in ISO 8601 format. Do not set if the file should live indefinitely',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    folderId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The ID of the folder where the file will be stored. This or folderPath must be set',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    folderPath: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The path of the folder where the file will be stored. This or FolderId must be set.',
        ),
        v.metadata({ examples: ['"/destinationPath/folder"'] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the file to be imported.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    overwrite: v.pipe(
      v.boolean(),
      v.description(
        'Optional  boolean indicating whether to overwrite an existing file at the same location.',
      ),
      v.metadata({ examples: [null] }),
    ),
    ttl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Deprecated Do Not use. Optional: String representing the time-to-live for the file, same a expiresAt but takes a Period String.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL from which the file will be imported.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ImportFromUrlInput = v.InferOutput<typeof ImportFromUrlInputSchema>

export const ImportFromUrlTaskLocatorSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the import task.'),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs related to the import task. Each entry in the map is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ImportFromUrlTaskLocator = v.InferOutput<typeof ImportFromUrlTaskLocatorSchema>

export const SignedUrlSchema = v.pipe(
  v.object({
    expiresAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the URL expires, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    extension: v.optional(
      v.pipe(
        v.string(),
        v.description('The file extension of the file.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The height of the file in pixels.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('The name of the file.'), v.metadata({ examples: [null] })),
    ),
    size: v.optional(
      v.pipe(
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
        v.description('The size of the file in bytes.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.optional(
      v.pipe(v.string(), v.description('The type of the file.'), v.metadata({ examples: [null] })),
    ),
    url: v.pipe(
      v.string(),
      v.description('The signed URL string that provides access to the file.'),
      v.metadata({ examples: [null] }),
    ),
    width: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The width of the file in pixels.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SignedUrl = v.InferOutput<typeof SignedUrlSchema>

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
  form: v.pipe(
    v.partial(
      v.object({
        charsetHunch: v.pipe(v.string(), v.metadata({ examples: [null] })),
        file: v.pipe(v.file(), v.metadata({ examples: [null] })),
        fileName: v.pipe(v.string(), v.metadata({ examples: [null] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        folderPath: v.pipe(v.string(), v.metadata({ examples: [null] })),
        options: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  response: FileSchema,
})

export const postFiles202609FilesImportFromUrlAsyncHandler = defineHandler({
  json: ImportFromUrlInputSchema,
  response: ImportFromUrlTaskLocatorSchema,
})

export const getFiles202609FilesImportFromUrlAsyncTasksTaskIdStatusHandler = defineHandler({
  param: v.object({ taskId: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  response: FileActionResponseSchema,
})

export const getFiles202609FilesSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      allowsAnonymousAccess: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [null] }),
      ),
      before: v.pipe(v.string(), v.metadata({ examples: [null] })),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      createdAtGte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      createdAtLte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      encoding: v.pipe(v.string(), v.metadata({ examples: [null] })),
      expiresAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      expiresAtGte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      expiresAtLte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      extension: v.pipe(v.string(), v.metadata({ examples: [null] })),
      fileMd5: v.pipe(v.string(), v.metadata({ examples: [null] })),
      height: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      heightGte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      heightLte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      idGte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      idLte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      ids: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      isUsableInContent: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: [null] })),
      parentFolderIds: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      path: v.pipe(v.string(), v.metadata({ examples: [null] })),
      properties: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      size: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      sizeGte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      sizeLte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(v.string(), v.metadata({ examples: [null] })),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAtGte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAtLte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      url: v.pipe(v.string(), v.metadata({ examples: [null] })),
      width: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      widthGte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      widthLte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponseFileSchema,
})

export const getFiles202609FilesStatPathHandler = defineHandler({
  param: v.object({
    path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
  }),
  query: v.partial(
    v.object({
      properties: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: FileStatSchema,
})

export const getFiles202609FilesFileIdHandler = defineHandler({
  param: v.object({
    fileId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
  }),
  query: v.partial(
    v.object({
      properties: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: FileSchema,
})

export const putFiles202609FilesFileIdHandler = defineHandler({
  param: v.object({
    fileId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
  }),
  form: v.pipe(
    v.partial(
      v.object({
        charsetHunch: v.pipe(v.string(), v.metadata({ examples: [null] })),
        file: v.pipe(v.file(), v.metadata({ examples: [null] })),
        options: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  response: FileSchema,
})

export const deleteFiles202609FilesFileIdHandler = defineHandler({
  param: v.object({
    fileId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
  }),
})

export const patchFiles202609FilesFileIdHandler = defineHandler({
  param: v.object({
    fileId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
  }),
  json: FileUpdateInputSchema,
  response: FileSchema,
})

export const getFiles202609FilesFileIdDownloadHandler = defineHandler({
  param: v.object({
    fileId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
  }),
})

export const deleteFiles202609FilesFileIdGdprDeleteHandler = defineHandler({
  param: v.object({
    fileId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
  }),
})

export const getFiles202609FilesFileIdSignedUrlHandler = defineHandler({
  param: v.object({
    fileId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
  }),
  query: v.partial(
    v.object({
      expirationSeconds: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      size: v.pipe(
        v.picklist(['icon', 'medium', 'preview', 'thumb']),
        v.metadata({ examples: [null] }),
      ),
      upscale: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: SignedUrlSchema,
})

export const postFiles202609FoldersHandler = defineHandler({
  json: FolderInputSchema,
  response: FolderSchema,
})

export const getFiles202609FoldersSearchHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      before: v.pipe(v.string(), v.metadata({ examples: [null] })),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      createdAtGte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      createdAtLte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      idGte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      idLte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
      ids: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: [null] })),
      parentFolderIds: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      path: v.pipe(v.string(), v.metadata({ examples: [null] })),
      properties: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAtGte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAtLte: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponseFolderSchema,
})

export const getFiles202609FoldersFolderIdHandler = defineHandler({
  param: v.object({
    folderId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
  }),
  query: v.partial(
    v.object({
      properties: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: FolderSchema,
})

export const deleteFiles202609FoldersFolderIdHandler = defineHandler({
  param: v.object({
    folderId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
  }),
})

export const patchFiles202609FoldersFolderIdHandler = defineHandler({
  param: v.object({
    folderId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
  }),
  json: FolderUpdateInputSchema,
  response: FolderSchema,
})

export const getFiles202609FoldersFolderPathHandler = defineHandler({
  param: v.object({
    folderPath: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
  }),
  query: v.partial(
    v.object({
      properties: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: FolderSchema,
})

export const deleteFiles202609FoldersFolderPathHandler = defineHandler({
  param: v.object({
    folderPath: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
  }),
})
