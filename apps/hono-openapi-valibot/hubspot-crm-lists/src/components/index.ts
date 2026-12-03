import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const NextPageSchema = v.pipe(
  v.pipe(
    v.object({
      after: v.pipe(
        v.string(),
        v.description(
          'A string token used as a cursor to retrieve the next page of results. It is returned as the `paging.next.after` JSON property in a paged response.',
        ),
        v.metadata({ examples: [null] }),
      ),
      link: v.optional(
        v.pipe(
          v.string(),
          v.description('A URL string that provides a direct link to the next page of results.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'NextPage' }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const PreviousPageSchema = v.pipe(
  v.pipe(
    v.object({
      before: v.pipe(
        v.string(),
        v.description(
          'A string token used to identify the position in the list before the current page, enabling navigation to the previous page.',
        ),
        v.metadata({ examples: [null] }),
      ),
      link: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A URL string that provides a direct link to the previous page of results.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PreviousPage' }),
)

export type PreviousPage = v.InferOutput<typeof PreviousPageSchema>

export const PagingSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ next: NextPageSchema, prev: PreviousPageSchema })),
    v.description(
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'Paging' }),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const JoinTimeAndRecordIdSchema = v.pipe(
  v.pipe(
    v.object({
      membershipTimestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The timestamp indicating when the record was added to the list. It is represented as a string in date-time format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      recordId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the record within the list. It is represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'JoinTimeAndRecordId' }),
)

export type JoinTimeAndRecordId = v.InferOutput<typeof JoinTimeAndRecordIdSchema>

export const ApiCollectionResponseJoinTimeAndRecordIdSchema = v.pipe(
  v.pipe(
    v.object({
      paging: v.optional(PagingSchema),
      results: v.pipe(
        v.array(JoinTimeAndRecordIdSchema),
        v.description('An array of objects, each containing join time and record ID information.'),
        v.metadata({ examples: [null] }),
      ),
      total: v.optional(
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
          v.description('An integer representing the total number of results available.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ApiCollectionResponseJoinTimeAndRecordId' }),
)

export type ApiCollectionResponseJoinTimeAndRecordId = v.InferOutput<
  typeof ApiCollectionResponseJoinTimeAndRecordIdSchema
>

export const RecordListMembershipSchema = v.pipe(
  v.pipe(
    v.object({
      firstAddedTimestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the record was first added to the list, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      isPublicList: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether the list is public.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      lastAddedTimestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the record was last added to the list, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      listId: v.pipe(
        v.string(),
        v.description('The unique identifier of the list. It is a string value.'),
        v.metadata({ examples: [null] }),
      ),
      listVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The version number of the list, represented as an integer.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'RecordListMembership' }),
)

export type RecordListMembership = v.InferOutput<typeof RecordListMembershipSchema>

export const ApiCollectionResponseRecordListMembershipSchema = v.pipe(
  v.pipe(
    v.object({
      paging: v.optional(PagingSchema),
      results: v.pipe(
        v.array(RecordListMembershipSchema),
        v.description(
          'An array of record list memberships, each detailing the membership of a record in a list.',
        ),
        v.metadata({ examples: [null] }),
      ),
      total: v.optional(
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
          v.description(
            'An integer representing the total number of record list memberships available.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ApiCollectionResponseRecordListMembership' }),
)

export type ApiCollectionResponseRecordListMembership = v.InferOutput<
  typeof ApiCollectionResponseRecordListMembershipSchema
>

export const RecordIdInputSchema = v.pipe(
  v.pipe(
    v.object({
      objectTypeId: v.pipe(
        v.string(),
        v.description(
          'A string representing the unique identifier of the object type associated with the record.',
        ),
        v.metadata({ examples: [null] }),
      ),
      recordId: v.pipe(
        v.string(),
        v.description('A string representing the unique identifier of the record.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'RecordIdInput' }),
)

export type RecordIdInput = v.InferOutput<typeof RecordIdInputSchema>

export const BatchInputRecordIdInputSchema = v.pipe(
  v.pipe(
    v.object({
      inputs: v.pipe(
        v.array(RecordIdInputSchema),
        v.description(
          'An array of record ID inputs. Each element is a string representing a unique record ID to be processed in the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'BatchInputRecordIdInput' }),
)

export type BatchInputRecordIdInput = v.InferOutput<typeof BatchInputRecordIdInputSchema>

export const RecordIdWithMembershipsSchema = v.pipe(
  v.pipe(
    v.object({
      objectTypeId: v.pipe(
        v.string(),
        v.description(
          'The identifier for the type of object the record belongs to, represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      recordId: v.pipe(
        v.string(),
        v.description('The unique identifier for the record, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      recordListMemberships: v.pipe(
        v.array(RecordListMembershipSchema),
        v.description(
          'An array of memberships indicating the lists the record is part of, each containing details like list ID, version, and timestamps of when the record was added.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'RecordIdWithMemberships' }),
)

export type RecordIdWithMemberships = v.InferOutput<typeof RecordIdWithMembershipsSchema>

export const BatchResponseRecordIdWithMembershipsSchema = v.pipe(
  v.pipe(
    v.object({
      completedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('An object containing additional links related to the batch operation.'),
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
          v.description(
            'The date and time when the batch operation was requested, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      results: v.pipe(
        v.array(RecordIdWithMembershipsSchema),
        v.description(
          'An array of results from the batch operation, each containing record IDs and their associated memberships.',
        ),
        v.metadata({ examples: [null] }),
      ),
      startedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the batch operation started, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
        v.description(
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'BatchResponseRecordIdWithMemberships' }),
)

export type BatchResponseRecordIdWithMemberships = v.InferOutput<
  typeof BatchResponseRecordIdWithMembershipsSchema
>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing a specific error code that identifies the type of error.',
          ),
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
            'An object containing additional context about the error, represented as a map of strings to arrays of strings, which can include specific parameters or values related to the error.',
          ),
          v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
        ),
      ),
      in: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "A string indicating the location where the error occurred, such as 'query', 'header', or 'body'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description('A string containing a human-readable description of the error.'),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An object providing additional categorization of the error, which may contain further details.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const StandardErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('A string indicating the general category of the error.'),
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
          'An object containing additional context about the error, represented as a map of strings to arrays of strings.',
        ),
        v.metadata({ examples: [null] }),
      ),
      errors: v.pipe(
        v.array(ErrorDetailSchema),
        v.description(
          'An array of ErrorDetail objects that provide more specific details about individual errors.',
        ),
        v.metadata({ examples: [null] }),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that uniquely identifies the error instance.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An object containing related links, represented as a map of strings to strings.',
        ),
        v.metadata({ examples: [null] }),
      ),
      message: v.pipe(
        v.string(),
        v.description('A string containing a human-readable explanation of the error.'),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.string(),
        v.description('A string representing the HTTP status code associated with the error.'),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.partial(v.object({})),
          v.description('An object providing additional categorization of the error.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description('Ye olde error'),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'StandardError' }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const BatchResponseRecordIdWithMembershipsWithErrorsSchema = v.pipe(
  v.pipe(
    v.object({
      completedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the batch process was completed, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(StandardErrorSchema),
          v.description(
            'An array of errors that occurred during the batch process. Each item in the array is a reference to a StandardError schema.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An object containing additional links related to the batch process. Each key-value pair represents a link name and its URL.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      numErrors: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The total number of errors encountered during the batch process.'),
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
          v.description(
            'The date and time when the batch process was requested, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      results: v.pipe(
        v.array(RecordIdWithMembershipsSchema),
        v.description(
          'An array of results containing record IDs with their memberships. Each item in the array is a reference to a RecordIdWithMemberships schema.',
        ),
        v.metadata({ examples: [null] }),
      ),
      startedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the batch process started, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      status: v.pipe(
        v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
        v.description(
          "The current status of the batch process. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'BatchResponseRecordIdWithMembershipsWithErrors' }),
)

export type BatchResponseRecordIdWithMembershipsWithErrors = v.InferOutput<
  typeof BatchResponseRecordIdWithMembershipsWithErrorsSchema
>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('A string indicating the category of the error.'),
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
            'An object containing additional context about the error, represented as a map of key-value pairs.',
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
          'A unique identifier for the error instance, used for tracking and debugging purposes.',
        ),
        v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(ErrorDetailSchema),
          v.description(
            'An array of ErrorDetail objects, each providing additional information about specific errors that occurred.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An object containing related links, represented as a map of link names to URLs.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description('A string that provides a human-readable description of the error.'),
        v.metadata({ examples: ['An error occurred'] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An object representing a more specific classification of the error within its category.',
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
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PublicNumOccurrencesRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      maxOccurrences: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer specifying the maximum number of occurrences allowed.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minOccurrences: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer specifying the minimum number of occurrences required.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      type: v.pipe(
        v.optional(v.literal('NUM_OCCURRENCES'), 'NUM_OCCURRENCES'),
        v.description(
          "A string indicating the type of refinement, which is 'NUM_OCCURRENCES' by default.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a refinement criterion based on the number of occurrences, used in filtering operations within the ListAppService API. This component is typically used to specify the minimum and maximum number of times an event or condition should occur.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicNumOccurrencesRefineBy' }),
)

export type PublicNumOccurrencesRefineBy = v.InferOutput<typeof PublicNumOccurrencesRefineBySchema>

export const PublicSetOccurrencesRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      setType: v.pipe(
        v.string(),
        v.description('A string specifying the set type used for the refinement.'),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.optional(v.literal('SET_OCCURRENCES'), 'SET_OCCURRENCES'),
        v.description("A string indicating the type of refinement, which is 'SET_OCCURRENCES'."),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a refinement criterion for filtering based on a set number of occurrences. This component is used within filter operations to specify how occurrences should be refined.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSetOccurrencesRefineBy' }),
)

export type PublicSetOccurrencesRefineBy = v.InferOutput<typeof PublicSetOccurrencesRefineBySchema>

export const PublicTimeOffsetSchema = v.pipe(
  v.pipe(
    v.object({
      amount: v.pipe(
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
        v.description('An integer specifying the amount of time units to offset.'),
        v.metadata({ examples: [null] }),
      ),
      offsetDirection: v.pipe(
        v.string(),
        v.description(
          "A string indicating the direction of the time offset. Valid values are 'BEFORE' and 'AFTER'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      timeUnit: v.pipe(
        v.string(),
        v.description(
          "A string representing the unit of time for the offset. Valid values include 'MINUTE', 'HOUR', 'DAY', 'WEEK', 'MONTH', 'QUARTER', and 'YEAR'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicTimeOffset component represents a time offset used in various operations within the API. It is used to specify a direction, unit, and amount of time to offset, typically in contexts where relative time calculations are needed.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicTimeOffset' }),
)

export type PublicTimeOffset = v.InferOutput<typeof PublicTimeOffsetSchema>

export const PublicRelativeComparativeTimestampRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      comparison: v.pipe(
        v.string(),
        v.description(
          'A string that defines the comparison operation to be used in the refinement.',
        ),
        v.metadata({ examples: [null] }),
      ),
      timeOffset: PublicTimeOffsetSchema,
      type: v.pipe(
        v.optional(v.literal('RELATIVE_COMPARATIVE'), 'RELATIVE_COMPARATIVE'),
        v.description(
          "A string that specifies the type of refinement, with the default value 'RELATIVE_COMPARATIVE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a refinement criterion for timestamp-based filters in a relative comparative manner. This component is used to specify conditions for filtering data based on relative time comparisons.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicRelativeComparativeTimestampRefineBy' }),
)

export type PublicRelativeComparativeTimestampRefineBy = v.InferOutput<
  typeof PublicRelativeComparativeTimestampRefineBySchema
>

export const PublicRelativeRangedTimestampRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      lowerBoundOffset: PublicTimeOffsetSchema,
      rangeType: v.pipe(
        v.string(),
        v.description('A string that specifies the type of range being applied.'),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.optional(v.literal('RELATIVE_RANGED'), 'RELATIVE_RANGED'),
        v.description(
          "A string indicating the type of refinement, with a default value of 'RELATIVE_RANGED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      upperBoundOffset: PublicTimeOffsetSchema,
    }),
    v.description(
      'Represents a refinement filter for timestamp-based criteria within a relative range. It is used in scenarios where filtering by a time range relative to the current time is necessary.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicRelativeRangedTimestampRefineBy' }),
)

export type PublicRelativeRangedTimestampRefineBy = v.InferOutput<
  typeof PublicRelativeRangedTimestampRefineBySchema
>

export const PublicAbsoluteComparativeTimestampRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      comparison: v.pipe(
        v.string(),
        v.description(
          'A string representing the comparison operation to be performed with the timestamp.',
        ),
        v.metadata({ examples: [null] }),
      ),
      timestamp: v.pipe(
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
        v.description(
          'An integer representing the specific timestamp to be used in the comparison, typically expressed as a Unix timestamp in milliseconds.',
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.optional(v.literal('ABSOLUTE_COMPARATIVE'), 'ABSOLUTE_COMPARATIVE'),
        v.description(
          "A string representing the type of refinement, which is 'ABSOLUTE_COMPARATIVE' by default.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      "The PublicAbsoluteComparativeTimestampRefineBy component is used to refine timestamp-based filters in HubSpot's ListAppService API. It specifies an absolute timestamp and a comparison type to filter data based on specific time criteria.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAbsoluteComparativeTimestampRefineBy' }),
)

export type PublicAbsoluteComparativeTimestampRefineBy = v.InferOutput<
  typeof PublicAbsoluteComparativeTimestampRefineBySchema
>

export const PublicAbsoluteRangedTimestampRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      lowerTimestamp: v.pipe(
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
        v.description(
          'An integer representing the lower bound of the timestamp range, in Unix time format (milliseconds).',
        ),
        v.metadata({ examples: [null] }),
      ),
      rangeType: v.pipe(
        v.string(),
        v.description('A string that specifies the type of range being used in the filter.'),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.optional(v.literal('ABSOLUTE_RANGED'), 'ABSOLUTE_RANGED'),
        v.description(
          "A string that indicates the type of refine by operation, which is 'ABSOLUTE_RANGED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      upperTimestamp: v.pipe(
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
        v.description(
          'An integer representing the upper bound of the timestamp range, in Unix time format (milliseconds).',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicAbsoluteRangedTimestampRefineBy component is used to define a filter based on an absolute time range. It specifies a fixed lower and upper timestamp to refine results in API requests, particularly for filtering data within a specific time period.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAbsoluteRangedTimestampRefineBy' }),
)

export type PublicAbsoluteRangedTimestampRefineBy = v.InferOutput<
  typeof PublicAbsoluteRangedTimestampRefineBySchema
>

export const PublicAllHistoryRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.optional(v.literal('ALL_HISTORY'), 'ALL_HISTORY'),
        v.description(
          "A string that specifies the type of refinement, with a default value of 'ALL_HISTORY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicAllHistoryRefineBy component is used to specify a refinement criterion that considers all historical data. It is typically used within filter operations to ensure that all past occurrences are taken into account.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAllHistoryRefineBy' }),
)

export type PublicAllHistoryRefineBy = v.InferOutput<typeof PublicAllHistoryRefineBySchema>

export const PublicDatePointSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day component of the date.'),
        v.metadata({ examples: [null] }),
      ),
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour component of the time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond component of the time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute component of the time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the month component of the date.'),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second component of the time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      timeType: v.pipe(
        v.optional(v.literal('DATE'), 'DATE'),
        v.description("A string indicating the type of time reference, typically set to 'DATE'."),
        v.metadata({ examples: [null] }),
      ),
      timezoneSource: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the source of the timezone information.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the year component of the date.'),
        v.metadata({ examples: [null] }),
      ),
      zoneId: v.pipe(
        v.string(),
        v.description('A string specifying the identifier for the timezone.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicDatePoint component represents a specific point in time, defined by various time-related properties. It is used within the API to specify or reference exact dates and times, potentially for operations that require precise time points.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicDatePoint' }),
)

export type PublicDatePoint = v.InferOutput<typeof PublicDatePointSchema>

export const PublicNowReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour part of the current time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond part of the current time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute part of the current time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('NOW'), 'NOW'),
        v.description(
          "A string that indicates the type of reference. The default value is 'NOW', and it is used to specify that the reference is to the current time.",
        ),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second part of the current time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicNowReference component represents a reference to the current time, used within the API to specify or manipulate time-related data. It is utilized in scenarios where the current time is needed as a reference point, such as in time-based operations or calculations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicNowReference' }),
)

export type PublicNowReference = v.InferOutput<typeof PublicNowReferenceSchema>

export const PublicTodayReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the day.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond within the second.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute within the hour.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('TODAY'), 'TODAY'),
        v.description("A string indicating the type of reference, which is 'TODAY' by default."),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second within the minute.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      "Represents a reference to the current day, used in time-related operations within the API. This component is typically utilized when specifying or manipulating time points relative to today's date.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicTodayReference' }),
)

export type PublicTodayReference = v.InferOutput<typeof PublicTodayReferenceSchema>

export const PublicWeekReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      dayOfWeek: v.pipe(
        v.picklist(['FRIDAY', 'MONDAY', 'SATURDAY', 'SUNDAY', 'THURSDAY', 'TUESDAY', 'WEDNESDAY']),
        v.description('An integer representing the day of the week.'),
        v.metadata({ examples: [null] }),
      ),
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the day.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond of the second.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute of the hour.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('WEEK'), 'WEEK'),
        v.description(
          "A string indicating the type of reference, which is 'WEEK' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second of the minute.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a reference to a specific week, including detailed time components. This component is used to specify a particular week and time within that week in various API operations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicWeekReference' }),
)

export type PublicWeekReference = v.InferOutput<typeof PublicWeekReferenceSchema>

export const PublicFiscalQuarterReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day of the month.'),
        v.metadata({ examples: [null] }),
      ),
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the day.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond within the second.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute within the hour.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the month of the year.'),
        v.metadata({ examples: [null] }),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('FISCAL_QUARTER'), 'FISCAL_QUARTER'),
        v.description("A string indicating the type of reference, which is 'FISCAL_QUARTER'."),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second within the minute.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a reference to a specific fiscal quarter, including details such as the time and date components. This component is used to specify or interpret a point in time within a fiscal quarter context.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicFiscalQuarterReference' }),
)

export type PublicFiscalQuarterReference = v.InferOutput<typeof PublicFiscalQuarterReferenceSchema>

export const PublicFiscalYearReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day of the month.'),
        v.metadata({ examples: [null] }),
      ),
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the day.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond within the second.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute within the hour.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the month of the fiscal year.'),
        v.metadata({ examples: [null] }),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('FISCAL_YEAR'), 'FISCAL_YEAR'),
        v.description("A string that indicates the type of reference, which is 'FISCAL_YEAR'."),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second within the minute.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a reference to a fiscal year in the context of the ListAppService API. It is used to specify a particular time point within a fiscal year, including details such as the month, day, and time components.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicFiscalYearReference' }),
)

export type PublicFiscalYearReference = v.InferOutput<typeof PublicFiscalYearReferenceSchema>

export const PublicYearReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day of the month.'),
        v.metadata({ examples: [null] }),
      ),
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the day.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond within the second.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute within the hour.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the month of the year.'),
        v.metadata({ examples: [null] }),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('YEAR'), 'YEAR'),
        v.description("A string that specifies the type of reference, which is 'YEAR' by default."),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second within the minute.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicYearReference component represents a reference to a specific year within the API. It is used to define a point in time with detailed granularity, including the year, month, day, and optional time components such as hour, minute, second, and millisecond.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicYearReference' }),
)

export type PublicYearReference = v.InferOutput<typeof PublicYearReferenceSchema>

export const PublicQuarterReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day of the month.'),
        v.metadata({ examples: [null] }),
      ),
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the day.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond within the second.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute within the hour.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the month of the year.'),
        v.metadata({ examples: [null] }),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('QUARTER'), 'QUARTER'),
        v.description(
          "A string indicating the type of reference, which is 'QUARTER' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second within the minute.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a reference to a specific quarter, including details such as the day, month, and time components. This component is used in the API to specify or retrieve information related to a particular quarter.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicQuarterReference' }),
)

export type PublicQuarterReference = v.InferOutput<typeof PublicQuarterReferenceSchema>

export const PublicMonthReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day of the month.'),
        v.metadata({ examples: [null] }),
      ),
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the day.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond within the second.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute within the hour.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('MONTH'), 'MONTH'),
        v.description(
          "A string indicating the type of reference, with a default value of 'MONTH'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second within the minute.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a reference to a specific month, including detailed time components. This component is used within the API to specify or manipulate date and time information at the month level.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicMonthReference' }),
)

export type PublicMonthReference = v.InferOutput<typeof PublicMonthReferenceSchema>

export const PublicIndexOffsetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        days: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of days to offset.'),
          v.metadata({ examples: [null] }),
        ),
        hours: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of hours to offset.'),
          v.metadata({ examples: [null] }),
        ),
        milliseconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of milliseconds to offset.'),
          v.metadata({ examples: [null] }),
        ),
        minutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of minutes to offset.'),
          v.metadata({ examples: [null] }),
        ),
        months: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of months to offset.'),
          v.metadata({ examples: [null] }),
        ),
        quarters: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of quarters to offset.'),
          v.metadata({ examples: [null] }),
        ),
        seconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of seconds to offset.'),
          v.metadata({ examples: [null] }),
        ),
        weeks: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of weeks to offset.'),
          v.metadata({ examples: [null] }),
        ),
        years: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of years to offset.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    v.description(
      'The PublicIndexOffset component represents a set of time offsets used in various time-related operations within the API. It is utilized to specify adjustments in time units such as years, months, days, etc., and can be used in contexts where time manipulation is required.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicIndexOffset' }),
)

export type PublicIndexOffset = v.InferOutput<typeof PublicIndexOffsetSchema>

export const PublicIndexedTimePointSchema = v.pipe(
  v.pipe(
    v.object({
      indexReference: v.pipe(
        v.union([
          PublicNowReferenceSchema,
          PublicTodayReferenceSchema,
          PublicWeekReferenceSchema,
          PublicFiscalQuarterReferenceSchema,
          PublicFiscalYearReferenceSchema,
          PublicYearReferenceSchema,
          PublicQuarterReferenceSchema,
          PublicMonthReferenceSchema,
        ]),
        v.description(
          "An object that defines the reference point for the indexed time, which can be one of several predefined references like 'now', 'today', or a specific fiscal period.",
        ),
        v.metadata({ examples: [null] }),
      ),
      offset: v.optional(PublicIndexOffsetSchema),
      timeType: v.pipe(
        v.optional(v.literal('INDEXED'), 'INDEXED'),
        v.description(
          "A string indicating the type of time point, with a default value of 'INDEXED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      timezoneSource: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the source of the timezone information.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      zoneId: v.pipe(
        v.string(),
        v.description('A string specifying the ID of the timezone.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      "Represents a specific point in time indexed by a reference, used within the API to define time-related operations or filters. It is utilized in contexts where a time point needs to be specified relative to a known index, such as 'now' or 'today'.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicIndexedTimePoint' }),
)

export type PublicIndexedTimePoint = v.InferOutput<typeof PublicIndexedTimePointSchema>

export const PublicPropertyReferencedTimeSchema = v.pipe(
  v.pipe(
    v.object({
      property: v.pipe(
        v.string(),
        v.description('A string representing the property that is used to reference the time.'),
        v.metadata({ examples: [null] }),
      ),
      referenceType: v.pipe(
        v.string(),
        v.description(
          "A string indicating the type of reference, with a default value of 'PROPERTY_REFERENCE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      timeType: v.pipe(
        v.optional(v.literal('PROPERTY_REFERENCED'), 'PROPERTY_REFERENCED'),
        v.description(
          "A string indicating the type of time reference. It defaults to 'PROPERTY_REFERENCE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      timezoneSource: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the source of the timezone information.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      zoneId: v.pipe(
        v.string(),
        v.description('A string specifying the ID of the timezone.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicPropertyReferencedTime component represents a specific point in time that is determined by a property value. It is used within the API to specify time-related operations or filters that are based on property values.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicPropertyReferencedTime' }),
)

export type PublicPropertyReferencedTime = v.InferOutput<typeof PublicPropertyReferencedTimeSchema>

export const PublicTimePointOperationSchema = v.pipe(
  v.pipe(
    v.object({
      endpointBehavior: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string describing the behavior of the endpoint in the context of the time point operation.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the time point.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('TIME_POINT'), 'TIME_POINT'),
        v.description(
          "A string indicating the type of operation, which is 'TIME_POINT' by default.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the time point operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyParser: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the parser used for the property in the time point operation.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      timePoint: v.pipe(
        v.union([
          PublicDatePointSchema,
          PublicIndexedTimePointSchema,
          PublicPropertyReferencedTimeSchema,
        ]),
        v.description(
          'An object representing the specific time point used in the operation. It can be one of several types, such as a date point, indexed time point, or property-referenced time.',
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('A string indicating the specific type of the time point operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a time point operation used in filtering or querying data based on specific time-related criteria. This component is typically used in scenarios where time-based operations are required, such as filtering records by a specific date or time point.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicTimePointOperation' }),
)

export type PublicTimePointOperation = v.InferOutput<typeof PublicTimePointOperationSchema>

export const PublicRangedTimeOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects with no value set should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      lowerBoundEndpointBehavior: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string specifying the behavior of the lower bound endpoint in the time range.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      lowerBoundTimePoint: v.pipe(
        v.union([
          PublicDatePointSchema,
          PublicIndexedTimePointSchema,
          PublicPropertyReferencedTimeSchema,
        ]),
        v.description(
          'An object representing the lower bound time point of the range, which can be a date point, indexed time point, or property-referenced time.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description(
          'A string indicating the operation type, which is related to time range operations.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the time range operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyParser: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that defines the property parser used in the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      type: v.pipe(
        v.optional(v.literal('TIME_RANGED'), 'TIME_RANGED'),
        v.description("A string indicating the type of operation, which is 'TIME_RANGED'."),
        v.metadata({ examples: [null] }),
      ),
      upperBoundEndpointBehavior: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string specifying the behavior of the upper bound endpoint in the time range.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      upperBoundTimePoint: v.pipe(
        v.union([
          PublicDatePointSchema,
          PublicIndexedTimePointSchema,
          PublicPropertyReferencedTimeSchema,
        ]),
        v.description(
          'An object representing the upper bound time point of the range, which can be a date point, indexed time point, or property-referenced time.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a time-based range operation used within the ListAppService API to filter or manipulate data based on time constraints. This component is utilized in scenarios where operations need to consider a range of time points, such as filtering records within a specific time frame.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicRangedTimeOperation' }),
)

export type PublicRangedTimeOperation = v.InferOutput<typeof PublicRangedTimeOperationSchema>

export const PublicBoolPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects with no value set should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('BOOL'), 'BOOL'),
        v.description("A string indicating the type of operation. The default value is 'BOOLEAN'."),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      value: v.pipe(
        v.boolean(),
        v.description('A boolean representing the value to be used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents an operation for boolean properties in a HubSpot account. This component is used to define how boolean properties should be evaluated in various operations, such as filtering or searching.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicBoolPropertyOperation' }),
)

export type PublicBoolPropertyOperation = v.InferOutput<typeof PublicBoolPropertyOperationSchema>

export const PublicNumberPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that do not have a value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('NUMBER'), 'NUMBER'),
        v.description("A string indicating the type of operation. The default value is 'NUMBER'."),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      value: v.pipe(
        v.number(),
        v.description('A number representing the value involved in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents an operation for handling number properties in a list within the HubSpot ListAppService API. This component is used to define operations that involve number-based criteria, such as filtering or evaluating list items based on numerical values.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicNumberPropertyOperation' }),
)

export type PublicNumberPropertyOperation = v.InferOutput<
  typeof PublicNumberPropertyOperationSchema
>

export const PublicStringPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('STRING'), 'STRING'),
        v.description("A string indicating the type of operation. The default value is 'STRING'."),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('A string representing the value involved in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      "Represents an operation for handling string properties in the context of HubSpot's ListAppService API. This component is used to define operations on string properties, including specifying the type of operation, the operator to use, and any values involved.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicStringPropertyOperation' }),
)

export type PublicStringPropertyOperation = v.InferOutput<
  typeof PublicStringPropertyOperationSchema
>

export const PublicDateTimePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects with no value set for the property should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('DATETIME'), 'DATETIME'),
        v.description(
          "A string representing the type of operation being performed. The default value is 'DATE_TIME'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string specifying the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      requiresTimeZoneConversion: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the operation requires conversion based on time zones.',
        ),
        v.metadata({ examples: [null] }),
      ),
      timestamp: v.pipe(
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
        v.description(
          'An integer representing a Unix timestamp in milliseconds, used as a reference point for the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents an operation on a date-time property within the HubSpot ListAppService API. This component is used to define operations involving date-time properties, such as filtering or querying data based on specific date-time criteria.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicDateTimePropertyOperation' }),
)

export type PublicDateTimePropertyOperation = v.InferOutput<
  typeof PublicDateTimePropertyOperationSchema
>

export const PublicRangedDatePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that do not have a value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      lowerBound: v.pipe(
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
        v.description(
          'An integer representing the lower bound of the date range, formatted as an int64.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('RANGED_DATE'), 'RANGED_DATE'),
        v.description(
          "A string that indicates the type of operation, which is 'RANGED_DATE' by default.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      requiresTimeZoneConversion: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the operation requires time zone conversion.'),
        v.metadata({ examples: [null] }),
      ),
      upperBound: v.pipe(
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
        v.description(
          'An integer representing the upper bound of the date range, formatted as an int64.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents an operation for filtering objects based on a date range property, used in contexts where date-based filtering is required. This component is typically used in request bodies to specify criteria for ranged date operations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicRangedDatePropertyOperation' }),
)

export type PublicRangedDatePropertyOperation = v.InferOutput<
  typeof PublicRangedDatePropertyOperationSchema
>

export const PublicComparativePropertyUpdatedOperationSchema = v.pipe(
  v.pipe(
    v.object({
      comparisonPropertyName: v.pipe(
        v.string(),
        v.description('A string specifying the name of the property to be compared.'),
        v.metadata({ examples: [null] }),
      ),
      defaultComparisonValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the default value to use in the comparison if no other value is set.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects with no value set should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('COMPARATIVE_PROPERTY_UPDATED'), 'COMPARATIVE_PROPERTY_UPDATED'),
        v.description(
          "A string indicating the type of operation. Defaults to 'COMPARATIVE_STRING'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the comparison.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents an operation for updating comparative properties in a list within the HubSpot ListAppService API. This component is used to define the criteria for comparing and updating properties based on specified conditions.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicComparativePropertyUpdatedOperation' }),
)

export type PublicComparativePropertyUpdatedOperation = v.InferOutput<
  typeof PublicComparativePropertyUpdatedOperationSchema
>

export const PublicComparativeDatePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      comparisonPropertyName: v.pipe(
        v.string(),
        v.description('A string specifying the name of the property to be used for comparison.'),
        v.metadata({ examples: [null] }),
      ),
      defaultComparisonValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the default value to be used in the comparison if no specific value is set.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that do not have a value set for the property being compared.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('COMPARATIVE_DATE'), 'COMPARATIVE_DATE'),
        v.description(
          "A string indicating the type of operation, with a default value of 'COMPARATIVE_DATE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the comparison.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicComparativeDatePropertyOperation component represents an operation used to compare date properties within a HubSpot account. It is typically used in contexts where date-based comparisons are necessary, such as filtering or querying records based on specific date criteria.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicComparativeDatePropertyOperation' }),
)

export type PublicComparativeDatePropertyOperation = v.InferOutput<
  typeof PublicComparativeDatePropertyOperationSchema
>

export const PublicRollingDateRangePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that do not have a value set for the property being filtered.',
        ),
        v.metadata({ examples: [null] }),
      ),
      numberOfDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer specifying the number of days for the rolling date range.'),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('ROLLING_DATE_RANGE'), 'ROLLING_DATE_RANGE'),
        v.description(
          "A string indicating the type of operation, which is 'ROLLING_DATE_RANGE' by default.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the filter operation.'),
        v.metadata({ examples: [null] }),
      ),
      requiresTimeZoneConversion: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the operation requires time zone conversion.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      "The PublicRollingDateRangePropertyOperation component represents a filter operation for properties that involve a rolling date range. It is used in scenarios where you need to filter data based on a dynamic date range, such as the last 'n' days. This component is typically used in request bodies for filtering operations within the API.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicRollingDateRangePropertyOperation' }),
)

export type PublicRollingDateRangePropertyOperation = v.InferOutput<
  typeof PublicRollingDateRangePropertyOperationSchema
>

export const PublicRollingPropertyUpdatedOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects with no value set should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      numberOfDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer specifying the number of days over which the rolling operation is applied.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('ROLLING_PROPERTY_UPDATED'), 'ROLLING_PROPERTY_UPDATED'),
        v.description(
          "A string indicating the type of operation, defaulting to 'ROLLING_PROPERTY_UPDATED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents an operation that updates a property based on a rolling time window. It is used in scenarios where properties need to be updated dynamically over a specified number of days.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicRollingPropertyUpdatedOperation' }),
)

export type PublicRollingPropertyUpdatedOperation = v.InferOutput<
  typeof PublicRollingPropertyUpdatedOperationSchema
>

export const PublicEnumerationPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects with no value set should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('ENUMERATION'), 'ENUMERATION'),
        v.description(
          "A string indicating the type of operation, with a default value of 'ENUMERATION'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the enumeration operation.'),
        v.metadata({ examples: [null] }),
      ),
      values: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the enumeration values involved in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents an operation for handling enumeration properties within the API. This component is used to define operations that involve enumeration types, specifying how they should be processed or filtered.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicEnumerationPropertyOperation' }),
)

export type PublicEnumerationPropertyOperation = v.InferOutput<
  typeof PublicEnumerationPropertyOperationSchema
>

export const PublicAllPropertyTypesOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects with no value set for the property should be included in the operation. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('ALL_PROPERTY'), 'ALL_PROPERTY'),
        v.description(
          'A string indicating the type of operation being performed. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description(
          'A string representing the operator used in the filter operation. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicAllPropertyTypesOperation component represents a filter operation that can handle various property types within the HubSpot API. It is used to specify conditions for filtering objects based on their properties, and it is typically utilized in search or filter operations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAllPropertyTypesOperation' }),
)

export type PublicAllPropertyTypesOperation = v.InferOutput<
  typeof PublicAllPropertyTypesOperationSchema
>

export const PublicRangedNumberPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      lowerBound: v.pipe(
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
        v.description('An integer specifying the lower bound of the range.'),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('NUMBER_RANGED'), 'NUMBER_RANGED'),
        v.description(
          "A string indicating the type of operation, which is 'RANGED_NUMBER' by default.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      upperBound: v.pipe(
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
        v.description('An integer specifying the upper bound of the range.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a ranged number property operation used in the ListAppService API. This component is utilized to define operations that involve numerical properties with specified upper and lower bounds.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicRangedNumberPropertyOperation' }),
)

export type PublicRangedNumberPropertyOperation = v.InferOutput<
  typeof PublicRangedNumberPropertyOperationSchema
>

export const PublicMultiStringPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects with no value set should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('MULTISTRING'), 'MULTISTRING'),
        v.description(
          "A string indicating the type of operation. The default value is 'MULTI_STRING'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      values: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An array of strings representing the values involved in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicMultiStringPropertyOperation component represents an operation that involves multiple string properties. It is used in the context of filtering or processing data where multiple string values need to be considered. This component is typically used as part of a request or response in APIs that handle complex data operations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicMultiStringPropertyOperation' }),
)

export type PublicMultiStringPropertyOperation = v.InferOutput<
  typeof PublicMultiStringPropertyOperationSchema
>

export const PublicDatePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day component of the date.'),
        v.metadata({ examples: [null] }),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that do not have a value set for the date property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      month: v.pipe(
        v.string(),
        v.description('An integer representing the month component of the date.'),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('DATE'), 'DATE'),
        v.description(
          'A string indicating the type of operation, specifically for date properties.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the date operation.'),
        v.metadata({ examples: [null] }),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the year component of the date.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicDatePropertyOperation component represents a date-based operation used within the ListAppService API. It is utilized to specify date-related criteria for filtering or processing data, often as part of a request or response object.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicDatePropertyOperation' }),
)

export type PublicDatePropertyOperation = v.InferOutput<typeof PublicDatePropertyOperationSchema>

export const PublicCalendarDatePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      fiscalYearStart: v.optional(
        v.pipe(
          v.picklist([
            'APRIL',
            'AUGUST',
            'DECEMBER',
            'FEBRUARY',
            'JANUARY',
            'JULY',
            'JUNE',
            'MARCH',
            'MAY',
            'NOVEMBER',
            'OCTOBER',
            'SEPTEMBER',
          ]),
          v.description(
            'A string indicating the start of the fiscal year, used if the operation involves fiscal year calculations.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the calendar date property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('CALENDAR_DATE'), 'CALENDAR_DATE'),
        v.description(
          "A string indicating the type of operation. The default value is 'CALENDAR_DATE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      timeUnit: v.pipe(
        v.string(),
        v.description(
          "A string representing the unit of time used in the operation, such as 'DAY', 'WEEK', 'MONTH', or 'YEAR'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      timeUnitCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer representing the count of the time units involved in the operation.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      useFiscalYear: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether to use the fiscal year in the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicCalendarDatePropertyOperation component represents an operation that can be performed on calendar date properties within the HubSpot API. It is used to define operations that involve calendar dates, such as filtering or manipulating date-based data.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicCalendarDatePropertyOperation' }),
)

export type PublicCalendarDatePropertyOperation = v.InferOutput<
  typeof PublicCalendarDatePropertyOperationSchema
>

export const PublicComparativeStringPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      comparisonPropertyName: v.pipe(
        v.string(),
        v.description('A string specifying the name of the property to be compared.'),
        v.metadata({ examples: [null] }),
      ),
      defaultComparisonValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the default value to use in the comparison if the property value is not set.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the property being compared.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('COMPARATIVE_STRING'), 'COMPARATIVE_STRING'),
        v.description(
          "A string indicating the type of operation. Defaults to 'COMPARATIVE_STRING'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the comparison.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a comparative string property operation used in filtering or querying within the HubSpot API. This component is typically used to compare string properties of objects, allowing for operations based on the comparison results.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicComparativeStringPropertyOperation' }),
)

export type PublicComparativeStringPropertyOperation = v.InferOutput<
  typeof PublicComparativeStringPropertyOperationSchema
>

export const PublicComparativeNumberPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      comparisonPropertyName: v.pipe(
        v.string(),
        v.description(
          'The name of the property to be compared, represented as a string. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
      defaultComparisonValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The default value used for comparison if no specific value is provided. This is an optional string value.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A required boolean that determines whether objects without a set value for the comparison property should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.optional(v.literal('COMPARATIVE_NUMBER'), 'COMPARATIVE_NUMBER'),
        v.description('A required string that defines the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description(
          "A required string that specifies the comparison operator to be used, such as 'greater than' or 'less than'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicComparativeNumberPropertyOperation component is used to define operations that compare numerical properties within HubSpot. It is typically used in scenarios where numerical comparisons are needed to filter or evaluate data.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicComparativeNumberPropertyOperation' }),
)

export type PublicComparativeNumberPropertyOperation = v.InferOutput<
  typeof PublicComparativeNumberPropertyOperationSchema
>

export const PublicPropertyFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('PROPERTY'), 'PROPERTY'),
        v.description(
          'The type of filter being applied. This is a string value that specifies the kind of filter operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operation: v.pipe(
        v.union([
          PublicBoolPropertyOperationSchema,
          PublicNumberPropertyOperationSchema,
          PublicStringPropertyOperationSchema,
          PublicDateTimePropertyOperationSchema,
          PublicRangedDatePropertyOperationSchema,
          PublicComparativePropertyUpdatedOperationSchema,
          PublicComparativeDatePropertyOperationSchema,
          PublicRollingDateRangePropertyOperationSchema,
          PublicRollingPropertyUpdatedOperationSchema,
          PublicEnumerationPropertyOperationSchema,
          PublicAllPropertyTypesOperationSchema,
          PublicRangedNumberPropertyOperationSchema,
          PublicMultiStringPropertyOperationSchema,
          PublicDatePropertyOperationSchema,
          PublicCalendarDatePropertyOperationSchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
          PublicComparativeStringPropertyOperationSchema,
          PublicComparativeNumberPropertyOperationSchema,
        ]),
        v.description(
          'The specific operation or condition used in the filter. This is a string value that defines how the filter should be applied to the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      property: v.pipe(
        v.string(),
        v.description(
          'The name of the property to which the filter is applied. This is a string value representing the property name.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a filter applied to a property within a list in the HubSpot ListAppService API. This component is used to define criteria for filtering list items based on property values.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicPropertyFilter' }),
)

export type PublicPropertyFilter = v.InferOutput<typeof PublicPropertyFilterSchema>

export const PublicAssociationInListFilterSchema = v.pipe(
  v.pipe(
    v.object({
      associationCategory: v.pipe(
        v.string(),
        v.description(
          'A string that categorizes the type of association, providing additional context for the filter.',
        ),
        v.metadata({ examples: [null] }),
      ),
      associationTypeId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer that identifies the specific type of association that is being filtered.',
        ),
        v.metadata({ examples: [null] }),
      ),
      coalescingRefineBy: v.pipe(
        v.union([
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ]),
        v.description(
          'An optional refinement criterion that can be applied to the filter. It can be one of several types, such as PublicNumOccurrencesRefineBy or PublicRelativeComparativeTimestampRefineBy.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('ASSOCIATION'), 'ASSOCIATION'),
        v.description(
          "A string that specifies the type of filter being applied. The default value is 'IN_LIST'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      listId: v.pipe(
        v.string(),
        v.description(
          'A string representing the unique identifier of the list to which the filter is applied.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description(
          'A string that defines the operator used in the filter. This determines how the filter criteria are applied.',
        ),
        v.metadata({ examples: [null] }),
      ),
      toObjectType: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string that describes the type of object to which the association is related.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      toObjectTypeId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string that specifies the type ID of the object to which the association is related.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicAssociationInListFilter component is used to define a filter that applies to associations within a list. It specifies the criteria for filtering associations based on their type, category, and related object types. This component is typically used as part of a request to filter results in list-related operations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAssociationInListFilter' }),
)

export type PublicAssociationInListFilter = v.InferOutput<
  typeof PublicAssociationInListFilterSchema
>

export const PublicPageViewAnalyticsFilterSchema = v.pipe(
  v.pipe(
    v.object({
      coalescingRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional property that defines the method for refining the filter by coalescing multiple conditions. It can be one of several predefined refine types.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      enableTracking: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'A boolean value that indicates whether tracking is enabled for the page view analytics filter.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      filterType: v.pipe(
        v.optional(v.literal('PAGE_VIEW'), 'PAGE_VIEW'),
        v.description(
          'A string representing the type of filter being applied. This property determines the category of the filter used in the analytics.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description(
          'A string indicating the operator used in the filter, which defines how the filter criteria are applied.',
        ),
        v.metadata({ examples: [null] }),
      ),
      pageUrl: v.pipe(
        v.string(),
        v.description(
          'A string representing the specific URL of the page to be tracked or analyzed. This property is used to filter analytics data based on page URL.',
        ),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional property that specifies the method for refining the filter by pruning conditions. It can be one of several predefined refine types.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicPageViewAnalyticsFilter component is used to define filters for page view analytics within the HubSpot API. It specifies the criteria for tracking and analyzing page views, including the type of filter, operator, and specific page URL. This component is typically used in contexts where page view data needs to be filtered or refined for analytics purposes.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicPageViewAnalyticsFilter' }),
)

export type PublicPageViewAnalyticsFilter = v.InferOutput<
  typeof PublicPageViewAnalyticsFilterSchema
>

export const PublicCtaAnalyticsFilterSchema = v.pipe(
  v.pipe(
    v.object({
      coalescingRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional refinement criterion that can be one of several types, such as number of occurrences or time-based refinements.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      ctaName: v.pipe(
        v.string(),
        v.description('The name of the Call-To-Action being filtered for in the analytics data.'),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('CTA'), 'CTA'),
        v.description("A string indicating the type of filter being applied. Defaults to 'CTA'."),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operation to be performed by the filter.'),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional refinement criterion used to further narrow down the filter results, similar to coalescingRefineBy.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a filter for analyzing Call-To-Action (CTA) interactions in HubSpot. This component is used to specify criteria for filtering CTA analytics data, such as the type of filter, operator, and specific CTA name.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicCtaAnalyticsFilter' }),
)

export type PublicCtaAnalyticsFilter = v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>

export const PublicEventAnalyticsFilterSchema = v.pipe(
  v.pipe(
    v.object({
      coalescingRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional property that allows for additional refinement of the filter criteria using a coalescing method. It can be one of several predefined refinement types.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      eventId: v.pipe(
        v.string(),
        v.description(
          'A string representing the unique identifier of the event to be filtered. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('EVENT'), 'EVENT'),
        v.description(
          'A string representing the type of filter being applied. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description(
          'A string that specifies the operator used in the filter. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional property that allows for additional refinement of the filter criteria using a pruning method. It can be one of several predefined refinement types.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicEventAnalyticsFilter is a schema used to define filters for event analytics within the HubSpot API. It is used to specify criteria for filtering event data based on various parameters and is typically utilized in analytics and reporting contexts.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicEventAnalyticsFilter' }),
)

export type PublicEventAnalyticsFilter = v.InferOutput<typeof PublicEventAnalyticsFilterSchema>

export const PublicFormSubmissionFilterSchema = v.pipe(
  v.pipe(
    v.object({
      coalescingRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional refinement criterion used to coalesce form submissions based on specific conditions. It can be one of several types, similar to pruningRefineBy.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      filterType: v.pipe(
        v.optional(v.literal('FORM_SUBMISSION'), 'FORM_SUBMISSION'),
        v.description(
          "A string that specifies the type of filter being applied. The default value is 'FORM_SUBMISSION'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      formId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the unique identifier of the form to which the filter applies.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      operator: v.pipe(
        v.picklist(['FILLED_OUT', 'NOT_FILLED_OUT']),
        v.description(
          "A string that defines the operation to be performed by the filter. Valid values include 'FILLED_OUT' and 'NOT_FILLED_OUT'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional refinement criterion that further specifies the conditions for pruning form submissions. It can be one of several types, such as number of occurrences or timestamp comparisons.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicFormSubmissionFilter component is used to define criteria for filtering form submissions in HubSpot. It specifies the conditions under which a form submission is considered relevant, such as whether a form was filled out or not. This component is typically used in list filtering operations within the API.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicFormSubmissionFilter' }),
)

export type PublicFormSubmissionFilter = v.InferOutput<typeof PublicFormSubmissionFilterSchema>

export const PublicFormSubmissionOnPageFilterSchema = v.pipe(
  v.pipe(
    v.object({
      coalescingRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional refinement criterion used to coalesce results based on specific conditions, similar to pruningRefineBy.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      filterType: v.pipe(
        v.optional(v.literal('FORM_SUBMISSION_ON_PAGE'), 'FORM_SUBMISSION_ON_PAGE'),
        v.description("The type of filter applied, which is fixed as 'FORM_SUBMISSION'."),
        v.metadata({ examples: [null] }),
      ),
      formId: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the unique identifier of the form to be filtered.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      operator: v.pipe(
        v.picklist(['FILLED_OUT', 'NOT_FILLED_OUT']),
        v.description(
          "The operation to be performed by the filter. It is a string and can have values such as 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      pageId: v.pipe(
        v.string(),
        v.description(
          'A string representing the unique identifier of the page where the form submission occurred.',
        ),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional property that allows further refinement of the filter using various criteria such as occurrences or time ranges.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a filter used to determine form submissions on specific pages in the HubSpot ListAppService API. This component is utilized to filter form submissions based on specific criteria such as form ID and page ID, and is typically used in search or filtering operations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicFormSubmissionOnPageFilter' }),
)

export type PublicFormSubmissionOnPageFilter = v.InferOutput<
  typeof PublicFormSubmissionOnPageFilterSchema
>

export const PublicEventFilterMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      operation: v.pipe(
        v.union([
          PublicBoolPropertyOperationSchema,
          PublicNumberPropertyOperationSchema,
          PublicStringPropertyOperationSchema,
          PublicDateTimePropertyOperationSchema,
          PublicRangedDatePropertyOperationSchema,
          PublicComparativePropertyUpdatedOperationSchema,
          PublicComparativeDatePropertyOperationSchema,
          PublicRollingDateRangePropertyOperationSchema,
          PublicRollingPropertyUpdatedOperationSchema,
          PublicEnumerationPropertyOperationSchema,
          PublicAllPropertyTypesOperationSchema,
          PublicRangedNumberPropertyOperationSchema,
          PublicMultiStringPropertyOperationSchema,
          PublicDatePropertyOperationSchema,
          PublicCalendarDatePropertyOperationSchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
          PublicComparativeStringPropertyOperationSchema,
          PublicComparativeNumberPropertyOperationSchema,
        ]),
        v.description(
          'Defines the operation to be applied to the property for filtering. It is a string value.',
        ),
        v.metadata({ examples: [null] }),
      ),
      property: v.pipe(
        v.string(),
        v.description(
          'Represents the specific property of the event that the filter is targeting. It is a string value.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'PublicEventFilterMetadata is a schema used within the ListAppService API to define metadata for event filters. It is utilized to specify the criteria for filtering events based on certain properties and operations.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicEventFilterMetadata' }),
)

export type PublicEventFilterMetadata = v.InferOutput<typeof PublicEventFilterMetadataSchema>

export const PublicIntegrationEventFilterSchema = v.pipe(
  v.pipe(
    v.object({
      eventTypeId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'A string that uniquely identifies the type of event to be filtered. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterLines: v.pipe(
        v.array(PublicEventFilterMetadataSchema),
        v.description(
          'An array of filter lines that define additional filtering criteria. Each filter line is an object that specifies conditions for filtering events.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('INTEGRATION_EVENT'), 'INTEGRATION_EVENT'),
        v.description(
          'A string representing the type of filter being applied. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicIntegrationEventFilter component is used to define filters for integration events within the HubSpot API. It specifies the criteria for filtering events based on their type and associated filter lines. This component is typically used in contexts where integration event filtering is required, such as in list operations or event processing.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicIntegrationEventFilter' }),
)

export type PublicIntegrationEventFilter = v.InferOutput<typeof PublicIntegrationEventFilterSchema>

export const PublicEmailSubscriptionFilterSchema = v.pipe(
  v.pipe(
    v.object({
      acceptedStatuses: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings indicating the statuses that are accepted for the filter.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('EMAIL_SUBSCRIPTION'), 'EMAIL_SUBSCRIPTION'),
        v.description(
          "A string indicating the type of filter. The default value is 'EMAIL_SUBSCRIPTION'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      subscriptionIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of the subscriptions to filter by.',
        ),
        v.metadata({ examples: [null] }),
      ),
      subscriptionType: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the type of subscription to filter by.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a filter for email subscriptions in a HubSpot account, used to specify criteria for filtering email subscription data. This component is typically used within filter branches to refine search or list operations based on email subscription status and type.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicEmailSubscriptionFilter' }),
)

export type PublicEmailSubscriptionFilter = v.InferOutput<
  typeof PublicEmailSubscriptionFilterSchema
>

export const PublicCommunicationSubscriptionFilterSchema = v.pipe(
  v.pipe(
    v.object({
      acceptedOptStates: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the opt-in states that are accepted for the subscription.',
        ),
        v.metadata({ examples: [null] }),
      ),
      businessUnitId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the ID of the business unit associated with the subscription.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      channel: v.pipe(
        v.string(),
        v.description('A string indicating the communication channel for the subscription.'),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('COMMUNICATION_SUBSCRIPTION'), 'COMMUNICATION_SUBSCRIPTION'),
        v.description(
          "A string representing the type of filter. Defaults to 'COMMUNICATION_SUBSCRIPTION'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      subscriptionIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of the subscriptions to be filtered.',
        ),
        v.metadata({ examples: [null] }),
      ),
      subscriptionType: v.pipe(
        v.string(),
        v.description('A string indicating the type of subscription being filtered.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a filter for communication subscriptions in the HubSpot API, used to specify criteria for filtering communication subscriptions based on various parameters.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicCommunicationSubscriptionFilter' }),
)

export type PublicCommunicationSubscriptionFilter = v.InferOutput<
  typeof PublicCommunicationSubscriptionFilterSchema
>

export const PublicSurveyMonkeyFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('SURVEY_MONKEY'), 'SURVEY_MONKEY'),
        v.description(
          "A string representing the type of filter. The default value is 'SURVEY_MONKEY_VALUE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string that specifies the operation to be performed for the filter.'),
        v.metadata({ examples: [null] }),
      ),
      surveyId: v.pipe(
        v.string(),
        v.description(
          'A string that uniquely identifies the survey from which the data is being filtered.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a filter used in the ListAppService API to apply conditions based on SurveyMonkey data. This component is utilized when filtering lists by specific survey responses.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSurveyMonkeyFilter' }),
)

export type PublicSurveyMonkeyFilter = v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>

export const PublicSurveyMonkeyValueFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('SURVEY_MONKEY_VALUE'), 'SURVEY_MONKEY_VALUE'),
        v.description(
          "A string that specifies the type of filter being applied. Default value is 'SURVEY_MONKEY_VALUE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description(
          'A string that specifies the operator used in the filter, determining how the survey data should be evaluated against the specified criteria.',
        ),
        v.metadata({ examples: [null] }),
      ),
      surveyAnswerColId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the column identifier for the survey answer being filtered.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      surveyAnswerRowId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the row identifier for the survey answer being filtered.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      surveyId: v.pipe(
        v.string(),
        v.description('A string representing the unique identifier of the SurveyMonkey survey.'),
        v.metadata({ examples: [null] }),
      ),
      surveyQuestion: v.pipe(
        v.string(),
        v.description(
          'A string indicating the specific question within the survey that the filter is targeting.',
        ),
        v.metadata({ examples: [null] }),
      ),
      valueComparison: v.pipe(
        v.union([
          PublicBoolPropertyOperationSchema,
          PublicNumberPropertyOperationSchema,
          PublicStringPropertyOperationSchema,
          PublicDateTimePropertyOperationSchema,
          PublicRangedDatePropertyOperationSchema,
          PublicComparativePropertyUpdatedOperationSchema,
          PublicComparativeDatePropertyOperationSchema,
          PublicRollingDateRangePropertyOperationSchema,
          PublicRollingPropertyUpdatedOperationSchema,
          PublicEnumerationPropertyOperationSchema,
          PublicAllPropertyTypesOperationSchema,
          PublicRangedNumberPropertyOperationSchema,
          PublicMultiStringPropertyOperationSchema,
          PublicDatePropertyOperationSchema,
          PublicCalendarDatePropertyOperationSchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
          PublicComparativeStringPropertyOperationSchema,
          PublicComparativeNumberPropertyOperationSchema,
        ]),
        v.description(
          'An object that defines the operation for comparing values, which can be one of several types such as boolean, number, string, date, or enumeration operations.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a filter used to evaluate SurveyMonkey responses within the HubSpot ListAppService API. This component is used to specify criteria for filtering SurveyMonkey survey data based on specific questions and answers.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicSurveyMonkeyValueFilter' }),
)

export type PublicSurveyMonkeyValueFilter = v.InferOutput<
  typeof PublicSurveyMonkeyValueFilterSchema
>

export const PublicWebinarFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('WEBINAR'), 'WEBINAR'),
        v.description(
          "A string that specifies the type of filter being applied. The default value is 'WEBINAR'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string that defines the operation or condition applied by the filter.'),
        v.metadata({ examples: [null] }),
      ),
      webinarId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the unique identifier of the webinar to which the filter is applied.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents a filter used in the context of webinars, specifying the type of filter and its criteria. This component is used to filter webinar-related data based on specific conditions.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicWebinarFilter' }),
)

export type PublicWebinarFilter = v.InferOutput<typeof PublicWebinarFilterSchema>

export const PublicEmailEventFilterSchema = v.pipe(
  v.pipe(
    v.object({
      appId: v.pipe(
        v.string(),
        v.description('A string representing the application ID associated with the email event.'),
        v.metadata({ examples: [null] }),
      ),
      clickUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the URL that is clicked in the email event.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      emailId: v.pipe(
        v.string(),
        v.description(
          'A string representing the unique identifier of the email associated with the event.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('EMAIL_EVENT'), 'EMAIL_EVENT'),
        v.description(
          'A string representing the type of filter being applied. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
      level: v.pipe(
        v.string(),
        v.description('A string indicating the level of the email event filter.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist([
          'BOUNCED',
          'LINK_CLICKED',
          'MARKED_SPAM',
          'OPENED',
          'OPENED_BUT_LINK_NOT_CLICKED',
          'OPENED_BUT_NOT_REPLIED',
          'RECEIVED',
          'RECEIVED_BUT_NOT_OPENED',
          'REPLIED',
          'SENT',
          'SENT_BUT_LINK_NOT_CLICKED',
          'SENT_BUT_NOT_RECEIVED',
          'UNSUBSCRIBED',
        ]),
        v.description('A string that specifies the operator used in the filter condition.'),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An object that provides additional criteria for refining the filter. It can be one of several types such as PublicNumOccurrencesRefineBy, PublicSetOccurrencesRefineBy, etc.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicEmailEventFilter component is used to define filters for email events within the HubSpot API. It specifies criteria for filtering email events based on various properties such as filter type, level, email ID, and more. This component is typically used in scenarios where email event data needs to be filtered or refined according to specific conditions.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicEmailEventFilter' }),
)

export type PublicEmailEventFilter = v.InferOutput<typeof PublicEmailEventFilterSchema>

export const PublicPrivacyAnalyticsFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('PRIVACY'), 'PRIVACY'),
        v.description(
          "A string representing the type of filter. The default value is 'PRIVACY_ANALYTICS'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description('A string that defines the operator used in the filter condition.'),
        v.metadata({ examples: [null] }),
      ),
      privacyName: v.pipe(
        v.string(),
        v.description('A string that specifies the name of the privacy setting being filtered.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicPrivacyAnalyticsFilter is a schema used to define filters related to privacy analytics in the HubSpot API. It is typically used within filter branches to specify conditions based on privacy-related data.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicPrivacyAnalyticsFilter' }),
)

export type PublicPrivacyAnalyticsFilter = v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>

export const PublicAdsSearchFilterSchema = v.pipe(
  v.pipe(
    v.object({
      adNetwork: v.pipe(
        v.string(),
        v.description(
          'The advertising network being targeted by the filter. This is a string value indicating the ad network.',
        ),
        v.metadata({ examples: [null] }),
      ),
      entityType: v.pipe(
        v.string(),
        v.description(
          'The type of entity to which the filter is applied. This is a string value representing the entity type.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('ADS_SEARCH'), 'ADS_SEARCH'),
        v.description(
          'The type of filter being applied. This is a string value that defines the category or nature of the filter.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.string(),
        v.description(
          'The operator used to apply the filter. This is a string value that specifies the logical operation for the filter.',
        ),
        v.metadata({ examples: [null] }),
      ),
      searchTermType: v.pipe(
        v.string(),
        v.description(
          'The type of search term used in the filter. This is a string value that specifies how the search term is interpreted.',
        ),
        v.metadata({ examples: [null] }),
      ),
      searchTerms: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An array of strings representing the search terms used in the filter.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicAdsSearchFilter component is used to define filters for searching advertisements within the HubSpot API. It specifies the criteria for filtering ads based on various parameters such as filter type, entity type, search term type, and more.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAdsSearchFilter' }),
)

export type PublicAdsSearchFilter = v.InferOutput<typeof PublicAdsSearchFilterSchema>

export const PublicAdsTimeFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('ADS_TIME'), 'ADS_TIME'),
        v.description(
          "A string representing the type of filter being applied. The default value is 'ADS_TIME'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.pipe(
        v.union([
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ]),
        v.description(
          'An optional property that allows further refinement of the filter criteria based on time. It can be one of several types, such as relative or absolute time comparisons.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicAdsTimeFilter component is used to define a filter for advertisements based on time-related criteria. It is typically utilized in scenarios where time-based filtering of ad data is required.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAdsTimeFilter' }),
)

export type PublicAdsTimeFilter = v.InferOutput<typeof PublicAdsTimeFilterSchema>

export const PublicInListFilterMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('A string representing the unique identifier for the filter metadata.'),
        v.metadata({ examples: [null] }),
      ),
      inListType: v.pipe(
        v.string(),
        v.description('A string indicating the type of list that the filter applies to.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'The PublicInListFilterMetadata component represents metadata information for a filter that checks if an item is part of a list. This component is used within the context of filtering operations in the ListAppService API.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicInListFilterMetadata' }),
)

export type PublicInListFilterMetadata = v.InferOutput<typeof PublicInListFilterMetadataSchema>

export const PublicInListFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('IN_LIST'), 'IN_LIST'),
        v.description("A string indicating the type of filter. Defaults to 'IN_LIST'."),
        v.metadata({ examples: [null] }),
      ),
      listId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the list to check for membership, represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      metadata: v.optional(PublicInListFilterMetadataSchema),
      operator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the filter.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a filter used to determine if an item is part of a specified list in HubSpot. This component is used in filtering operations where inclusion in a list is a criterion.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicInListFilter' }),
)

export type PublicInListFilter = v.InferOutput<typeof PublicInListFilterSchema>

export const PublicUnifiedEventsFilterSchema = v.pipe(
  v.pipe(
    v.object({
      coalescingRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional refinement condition used to coalesce events based on specific criteria, such as number of occurrences or time range.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      eventTypeId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the unique identifier for the event type being filtered.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      filterLines: v.pipe(
        v.array(PublicEventFilterMetadataSchema),
        v.description(
          'An array of filters that are applied to the events. Each filter specifies additional criteria for refining the event data.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterType: v.pipe(
        v.optional(v.literal('UNIFIED_EVENTS'), 'UNIFIED_EVENTS'),
        v.description(
          "A string that specifies the type of filter, defaulting to 'UNIFIED_EVENTS'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            PublicNumOccurrencesRefineBySchema,
            PublicSetOccurrencesRefineBySchema,
            PublicRelativeComparativeTimestampRefineBySchema,
            PublicRelativeRangedTimestampRefineBySchema,
            PublicAbsoluteComparativeTimestampRefineBySchema,
            PublicAbsoluteRangedTimestampRefineBySchema,
            PublicAllHistoryRefineBySchema,
            PublicTimePointOperationSchema,
            PublicRangedTimeOperationSchema,
          ]),
          v.description(
            'An optional refinement condition used to prune the events based on specific criteria, such as number of occurrences or time range.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicUnifiedEventsFilter component is used to define a filter for unified events in the HubSpot API. It specifies the criteria for filtering events based on their type and other refining conditions. This component is typically used within filter branches to refine event data based on specific conditions.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicUnifiedEventsFilter' }),
)

export type PublicUnifiedEventsFilter = v.InferOutput<typeof PublicUnifiedEventsFilterSchema>

export const PublicConstantFilterSchema = v.pipe(
  v.pipe(
    v.object({
      filterType: v.pipe(
        v.optional(v.literal('CONSTANT'), 'CONSTANT'),
        v.description(
          "A string that specifies the type of filter. For this component, it is a constant value indicating the filter's nature.",
        ),
        v.metadata({ examples: [null] }),
      ),
      shouldAccept: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the filter condition should be accepted or not.',
        ),
        v.metadata({ examples: [null] }),
      ),
      source: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string that represents the origin or context of the filter, providing additional information about where or how the filter is applied.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'The PublicConstantFilter component represents a filter used in the HubSpot ListAppService API to apply constant conditions to lists. It is typically used as part of filter branches to define static criteria that do not change over time.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicConstantFilter' }),
)

export type PublicConstantFilter = v.InferOutput<typeof PublicConstantFilterSchema>

type PublicOrFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'OR'
  filterBranches: (
    | PublicOrFilterBranchType
    | v.InferOutput<typeof PublicAndFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAllFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAnyFilterBranchSchema>
    | v.InferOutput<typeof PublicRestrictedFilterBranchSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterBranchSchema>
    | v.InferOutput<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | v.InferOutput<typeof PublicPropertyFilterSchema>
    | v.InferOutput<typeof PublicAssociationInListFilterSchema>
    | v.InferOutput<typeof PublicPageViewAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicEventAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionOnPageFilterSchema>
    | v.InferOutput<typeof PublicIntegrationEventFilterSchema>
    | v.InferOutput<typeof PublicEmailSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicCommunicationSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyValueFilterSchema>
    | v.InferOutput<typeof PublicWebinarFilterSchema>
    | v.InferOutput<typeof PublicEmailEventFilterSchema>
    | v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicAdsSearchFilterSchema>
    | v.InferOutput<typeof PublicAdsTimeFilterSchema>
    | v.InferOutput<typeof PublicInListFilterSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterSchema>
    | v.InferOutput<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicOrFilterBranchSchema: v.GenericSchema<PublicOrFilterBranchType> = v.pipe(
  v.pipe(
    v.object({
      filterBranchOperator: v.pipe(
        v.string(),
        v.description(
          'A string representing the operator used to combine the filters within the branch.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filterBranchType: v.pipe(
        v.optional(v.literal('OR'), 'OR'),
        v.description(
          "A string indicating the type of filter branch, which is 'OR' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      filterBranches: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.lazy(() => PublicOrFilterBranchSchema),
              v.lazy(() => PublicAndFilterBranchSchema),
              v.lazy(() => PublicNotAllFilterBranchSchema),
              v.lazy(() => PublicNotAnyFilterBranchSchema),
              v.lazy(() => PublicRestrictedFilterBranchSchema),
              v.lazy(() => PublicUnifiedEventsFilterBranchSchema),
              v.lazy(() => PublicAssociationFilterBranchSchema),
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
        ),
        v.metadata({ examples: [null] }),
      ),
      filters: v.pipe(
        v.array(
          v.pipe(
            v.union([
              PublicPropertyFilterSchema,
              PublicAssociationInListFilterSchema,
              PublicPageViewAnalyticsFilterSchema,
              PublicCtaAnalyticsFilterSchema,
              PublicEventAnalyticsFilterSchema,
              PublicFormSubmissionFilterSchema,
              PublicFormSubmissionOnPageFilterSchema,
              PublicIntegrationEventFilterSchema,
              PublicEmailSubscriptionFilterSchema,
              PublicCommunicationSubscriptionFilterSchema,
              PublicSurveyMonkeyFilterSchema,
              PublicSurveyMonkeyValueFilterSchema,
              PublicWebinarFilterSchema,
              PublicEmailEventFilterSchema,
              PublicPrivacyAnalyticsFilterSchema,
              PublicAdsSearchFilterSchema,
              PublicAdsTimeFilterSchema,
              PublicInListFilterSchema,
              PublicUnifiedEventsFilterSchema,
              PublicConstantFilterSchema,
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicOrFilterBranch' }),
)

export type PublicOrFilterBranch = v.InferOutput<typeof PublicOrFilterBranchSchema>

type PublicAndFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'AND'
  filterBranches: (
    | v.InferOutput<typeof PublicOrFilterBranchSchema>
    | PublicAndFilterBranchType
    | v.InferOutput<typeof PublicNotAllFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAnyFilterBranchSchema>
    | v.InferOutput<typeof PublicRestrictedFilterBranchSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterBranchSchema>
    | v.InferOutput<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | v.InferOutput<typeof PublicPropertyFilterSchema>
    | v.InferOutput<typeof PublicAssociationInListFilterSchema>
    | v.InferOutput<typeof PublicPageViewAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicEventAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionOnPageFilterSchema>
    | v.InferOutput<typeof PublicIntegrationEventFilterSchema>
    | v.InferOutput<typeof PublicEmailSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicCommunicationSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyValueFilterSchema>
    | v.InferOutput<typeof PublicWebinarFilterSchema>
    | v.InferOutput<typeof PublicEmailEventFilterSchema>
    | v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicAdsSearchFilterSchema>
    | v.InferOutput<typeof PublicAdsTimeFilterSchema>
    | v.InferOutput<typeof PublicInListFilterSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterSchema>
    | v.InferOutput<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicAndFilterBranchSchema: v.GenericSchema<PublicAndFilterBranchType> = v.pipe(
  v.pipe(
    v.object({
      filterBranchOperator: v.pipe(
        v.string(),
        v.description('A string representing the operator used within this filter branch.'),
        v.metadata({ examples: [null] }),
      ),
      filterBranchType: v.pipe(
        v.optional(v.literal('AND'), 'AND'),
        v.description("A string indicating the type of filter branch. Defaults to 'AND'."),
        v.metadata({ examples: [null] }),
      ),
      filterBranches: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.lazy(() => PublicOrFilterBranchSchema),
              v.lazy(() => PublicAndFilterBranchSchema),
              v.lazy(() => PublicNotAllFilterBranchSchema),
              v.lazy(() => PublicNotAnyFilterBranchSchema),
              v.lazy(() => PublicRestrictedFilterBranchSchema),
              v.lazy(() => PublicUnifiedEventsFilterBranchSchema),
              v.lazy(() => PublicAssociationFilterBranchSchema),
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
        ),
        v.metadata({ examples: [null] }),
      ),
      filters: v.pipe(
        v.array(
          v.pipe(
            v.union([
              PublicPropertyFilterSchema,
              PublicAssociationInListFilterSchema,
              PublicPageViewAnalyticsFilterSchema,
              PublicCtaAnalyticsFilterSchema,
              PublicEventAnalyticsFilterSchema,
              PublicFormSubmissionFilterSchema,
              PublicFormSubmissionOnPageFilterSchema,
              PublicIntegrationEventFilterSchema,
              PublicEmailSubscriptionFilterSchema,
              PublicCommunicationSubscriptionFilterSchema,
              PublicSurveyMonkeyFilterSchema,
              PublicSurveyMonkeyValueFilterSchema,
              PublicWebinarFilterSchema,
              PublicEmailEventFilterSchema,
              PublicPrivacyAnalyticsFilterSchema,
              PublicAdsSearchFilterSchema,
              PublicAdsTimeFilterSchema,
              PublicInListFilterSchema,
              PublicUnifiedEventsFilterSchema,
              PublicConstantFilterSchema,
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicAndFilterBranch' }),
)

export type PublicAndFilterBranch = v.InferOutput<typeof PublicAndFilterBranchSchema>

type PublicNotAllFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'NOT_ALL'
  filterBranches: (
    | v.InferOutput<typeof PublicOrFilterBranchSchema>
    | v.InferOutput<typeof PublicAndFilterBranchSchema>
    | PublicNotAllFilterBranchType
    | v.InferOutput<typeof PublicNotAnyFilterBranchSchema>
    | v.InferOutput<typeof PublicRestrictedFilterBranchSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterBranchSchema>
    | v.InferOutput<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | v.InferOutput<typeof PublicPropertyFilterSchema>
    | v.InferOutput<typeof PublicAssociationInListFilterSchema>
    | v.InferOutput<typeof PublicPageViewAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicEventAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionOnPageFilterSchema>
    | v.InferOutput<typeof PublicIntegrationEventFilterSchema>
    | v.InferOutput<typeof PublicEmailSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicCommunicationSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyValueFilterSchema>
    | v.InferOutput<typeof PublicWebinarFilterSchema>
    | v.InferOutput<typeof PublicEmailEventFilterSchema>
    | v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicAdsSearchFilterSchema>
    | v.InferOutput<typeof PublicAdsTimeFilterSchema>
    | v.InferOutput<typeof PublicInListFilterSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterSchema>
    | v.InferOutput<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicNotAllFilterBranchSchema: v.GenericSchema<PublicNotAllFilterBranchType> = v.pipe(
  v.pipe(
    v.object({
      filterBranchOperator: v.pipe(
        v.string(),
        v.description('A string representing the operator used within the filter branch.'),
        v.metadata({ examples: [null] }),
      ),
      filterBranchType: v.pipe(
        v.optional(v.literal('NOT_ALL'), 'NOT_ALL'),
        v.description(
          "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      filterBranches: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.lazy(() => PublicOrFilterBranchSchema),
              v.lazy(() => PublicAndFilterBranchSchema),
              v.lazy(() => PublicNotAllFilterBranchSchema),
              v.lazy(() => PublicNotAnyFilterBranchSchema),
              v.lazy(() => PublicRestrictedFilterBranchSchema),
              v.lazy(() => PublicUnifiedEventsFilterBranchSchema),
              v.lazy(() => PublicAssociationFilterBranchSchema),
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
        ),
        v.metadata({ examples: [null] }),
      ),
      filters: v.pipe(
        v.array(
          v.pipe(
            v.union([
              PublicPropertyFilterSchema,
              PublicAssociationInListFilterSchema,
              PublicPageViewAnalyticsFilterSchema,
              PublicCtaAnalyticsFilterSchema,
              PublicEventAnalyticsFilterSchema,
              PublicFormSubmissionFilterSchema,
              PublicFormSubmissionOnPageFilterSchema,
              PublicIntegrationEventFilterSchema,
              PublicEmailSubscriptionFilterSchema,
              PublicCommunicationSubscriptionFilterSchema,
              PublicSurveyMonkeyFilterSchema,
              PublicSurveyMonkeyValueFilterSchema,
              PublicWebinarFilterSchema,
              PublicEmailEventFilterSchema,
              PublicPrivacyAnalyticsFilterSchema,
              PublicAdsSearchFilterSchema,
              PublicAdsTimeFilterSchema,
              PublicInListFilterSchema,
              PublicUnifiedEventsFilterSchema,
              PublicConstantFilterSchema,
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicNotAllFilterBranch' }),
)

export type PublicNotAllFilterBranch = v.InferOutput<typeof PublicNotAllFilterBranchSchema>

type PublicNotAnyFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'NOT_ANY'
  filterBranches: (
    | v.InferOutput<typeof PublicOrFilterBranchSchema>
    | v.InferOutput<typeof PublicAndFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAllFilterBranchSchema>
    | PublicNotAnyFilterBranchType
    | v.InferOutput<typeof PublicRestrictedFilterBranchSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterBranchSchema>
    | v.InferOutput<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | v.InferOutput<typeof PublicPropertyFilterSchema>
    | v.InferOutput<typeof PublicAssociationInListFilterSchema>
    | v.InferOutput<typeof PublicPageViewAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicEventAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionOnPageFilterSchema>
    | v.InferOutput<typeof PublicIntegrationEventFilterSchema>
    | v.InferOutput<typeof PublicEmailSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicCommunicationSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyValueFilterSchema>
    | v.InferOutput<typeof PublicWebinarFilterSchema>
    | v.InferOutput<typeof PublicEmailEventFilterSchema>
    | v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicAdsSearchFilterSchema>
    | v.InferOutput<typeof PublicAdsTimeFilterSchema>
    | v.InferOutput<typeof PublicInListFilterSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterSchema>
    | v.InferOutput<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicNotAnyFilterBranchSchema: v.GenericSchema<PublicNotAnyFilterBranchType> = v.pipe(
  v.pipe(
    v.object({
      filterBranchOperator: v.pipe(
        v.string(),
        v.description('A string representing the operator used in the filter branch.'),
        v.metadata({ examples: [null] }),
      ),
      filterBranchType: v.pipe(
        v.optional(v.literal('NOT_ANY'), 'NOT_ANY'),
        v.description(
          "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      filterBranches: v.pipe(
        v.array(
          v.pipe(
            v.union([
              v.lazy(() => PublicOrFilterBranchSchema),
              v.lazy(() => PublicAndFilterBranchSchema),
              v.lazy(() => PublicNotAllFilterBranchSchema),
              v.lazy(() => PublicNotAnyFilterBranchSchema),
              v.lazy(() => PublicRestrictedFilterBranchSchema),
              v.lazy(() => PublicUnifiedEventsFilterBranchSchema),
              v.lazy(() => PublicAssociationFilterBranchSchema),
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      filters: v.pipe(
        v.array(
          v.pipe(
            v.union([
              PublicPropertyFilterSchema,
              PublicAssociationInListFilterSchema,
              PublicPageViewAnalyticsFilterSchema,
              PublicCtaAnalyticsFilterSchema,
              PublicEventAnalyticsFilterSchema,
              PublicFormSubmissionFilterSchema,
              PublicFormSubmissionOnPageFilterSchema,
              PublicIntegrationEventFilterSchema,
              PublicEmailSubscriptionFilterSchema,
              PublicCommunicationSubscriptionFilterSchema,
              PublicSurveyMonkeyFilterSchema,
              PublicSurveyMonkeyValueFilterSchema,
              PublicWebinarFilterSchema,
              PublicEmailEventFilterSchema,
              PublicPrivacyAnalyticsFilterSchema,
              PublicAdsSearchFilterSchema,
              PublicAdsTimeFilterSchema,
              PublicInListFilterSchema,
              PublicUnifiedEventsFilterSchema,
              PublicConstantFilterSchema,
            ]),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicNotAnyFilterBranch' }),
)

export type PublicNotAnyFilterBranch = v.InferOutput<typeof PublicNotAnyFilterBranchSchema>

type PublicRestrictedFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'RESTRICTED'
  filterBranches: (
    | v.InferOutput<typeof PublicOrFilterBranchSchema>
    | v.InferOutput<typeof PublicAndFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAllFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAnyFilterBranchSchema>
    | PublicRestrictedFilterBranchType
    | v.InferOutput<typeof PublicUnifiedEventsFilterBranchSchema>
    | v.InferOutput<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | v.InferOutput<typeof PublicPropertyFilterSchema>
    | v.InferOutput<typeof PublicAssociationInListFilterSchema>
    | v.InferOutput<typeof PublicPageViewAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicEventAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionOnPageFilterSchema>
    | v.InferOutput<typeof PublicIntegrationEventFilterSchema>
    | v.InferOutput<typeof PublicEmailSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicCommunicationSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyValueFilterSchema>
    | v.InferOutput<typeof PublicWebinarFilterSchema>
    | v.InferOutput<typeof PublicEmailEventFilterSchema>
    | v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicAdsSearchFilterSchema>
    | v.InferOutput<typeof PublicAdsTimeFilterSchema>
    | v.InferOutput<typeof PublicInListFilterSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterSchema>
    | v.InferOutput<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicRestrictedFilterBranchSchema: v.GenericSchema<PublicRestrictedFilterBranchType> =
  v.pipe(
    v.pipe(
      v.object({
        filterBranchOperator: v.pipe(
          v.string(),
          v.description('A string representing the operator used within the filter branch.'),
          v.metadata({ examples: [null] }),
        ),
        filterBranchType: v.pipe(
          v.optional(v.literal('RESTRICTED'), 'RESTRICTED'),
          v.description(
            "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
          ),
          v.metadata({ examples: [null] }),
        ),
        filterBranches: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.lazy(() => PublicOrFilterBranchSchema),
                v.lazy(() => PublicAndFilterBranchSchema),
                v.lazy(() => PublicNotAllFilterBranchSchema),
                v.lazy(() => PublicNotAnyFilterBranchSchema),
                v.lazy(() => PublicRestrictedFilterBranchSchema),
                v.lazy(() => PublicUnifiedEventsFilterBranchSchema),
                v.lazy(() => PublicAssociationFilterBranchSchema),
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
          ),
          v.metadata({ examples: [null] }),
        ),
        filters: v.pipe(
          v.array(
            v.pipe(
              v.union([
                PublicPropertyFilterSchema,
                PublicAssociationInListFilterSchema,
                PublicPageViewAnalyticsFilterSchema,
                PublicCtaAnalyticsFilterSchema,
                PublicEventAnalyticsFilterSchema,
                PublicFormSubmissionFilterSchema,
                PublicFormSubmissionOnPageFilterSchema,
                PublicIntegrationEventFilterSchema,
                PublicEmailSubscriptionFilterSchema,
                PublicCommunicationSubscriptionFilterSchema,
                PublicSurveyMonkeyFilterSchema,
                PublicSurveyMonkeyValueFilterSchema,
                PublicWebinarFilterSchema,
                PublicEmailEventFilterSchema,
                PublicPrivacyAnalyticsFilterSchema,
                PublicAdsSearchFilterSchema,
                PublicAdsTimeFilterSchema,
                PublicInListFilterSchema,
                PublicUnifiedEventsFilterSchema,
                PublicConstantFilterSchema,
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
      v.description(
        'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
      ),
      v.metadata({ examples: [null] }),
    ),
    v.metadata({ ref: 'PublicRestrictedFilterBranch' }),
  )

export type PublicRestrictedFilterBranch = v.InferOutput<typeof PublicRestrictedFilterBranchSchema>

type PublicUnifiedEventsFilterBranchType = {
  coalescingRefineBy?:
    | (
        | v.InferOutput<typeof PublicNumOccurrencesRefineBySchema>
        | v.InferOutput<typeof PublicSetOccurrencesRefineBySchema>
        | v.InferOutput<typeof PublicRelativeComparativeTimestampRefineBySchema>
        | v.InferOutput<typeof PublicRelativeRangedTimestampRefineBySchema>
        | v.InferOutput<typeof PublicAbsoluteComparativeTimestampRefineBySchema>
        | v.InferOutput<typeof PublicAbsoluteRangedTimestampRefineBySchema>
        | v.InferOutput<typeof PublicAllHistoryRefineBySchema>
        | v.InferOutput<typeof PublicTimePointOperationSchema>
        | v.InferOutput<typeof PublicRangedTimeOperationSchema>
      )
    | undefined
  eventTypeId: string
  filterBranchOperator: string
  filterBranchType: 'UNIFIED_EVENTS'
  filterBranches: (
    | v.InferOutput<typeof PublicOrFilterBranchSchema>
    | v.InferOutput<typeof PublicAndFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAllFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAnyFilterBranchSchema>
    | v.InferOutput<typeof PublicRestrictedFilterBranchSchema>
    | PublicUnifiedEventsFilterBranchType
    | v.InferOutput<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | v.InferOutput<typeof PublicPropertyFilterSchema>
    | v.InferOutput<typeof PublicAssociationInListFilterSchema>
    | v.InferOutput<typeof PublicPageViewAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicEventAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionOnPageFilterSchema>
    | v.InferOutput<typeof PublicIntegrationEventFilterSchema>
    | v.InferOutput<typeof PublicEmailSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicCommunicationSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyValueFilterSchema>
    | v.InferOutput<typeof PublicWebinarFilterSchema>
    | v.InferOutput<typeof PublicEmailEventFilterSchema>
    | v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicAdsSearchFilterSchema>
    | v.InferOutput<typeof PublicAdsTimeFilterSchema>
    | v.InferOutput<typeof PublicInListFilterSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterSchema>
    | v.InferOutput<typeof PublicConstantFilterSchema>
  )[]
  operator: 'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'
  pruningRefineBy?:
    | (
        | v.InferOutput<typeof PublicNumOccurrencesRefineBySchema>
        | v.InferOutput<typeof PublicSetOccurrencesRefineBySchema>
        | v.InferOutput<typeof PublicRelativeComparativeTimestampRefineBySchema>
        | v.InferOutput<typeof PublicRelativeRangedTimestampRefineBySchema>
        | v.InferOutput<typeof PublicAbsoluteComparativeTimestampRefineBySchema>
        | v.InferOutput<typeof PublicAbsoluteRangedTimestampRefineBySchema>
        | v.InferOutput<typeof PublicAllHistoryRefineBySchema>
        | v.InferOutput<typeof PublicTimePointOperationSchema>
        | v.InferOutput<typeof PublicRangedTimeOperationSchema>
      )
    | undefined
}

export const PublicUnifiedEventsFilterBranchSchema: v.GenericSchema<PublicUnifiedEventsFilterBranchType> =
  v.pipe(
    v.pipe(
      v.object({
        coalescingRefineBy: v.optional(
          v.pipe(
            v.union([
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ]),
            v.description(
              'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        eventTypeId: v.pipe(
          v.string(),
          v.description('A string that specifies the ID of the event type being filtered.'),
          v.metadata({ examples: [null] }),
        ),
        filterBranchOperator: v.pipe(
          v.string(),
          v.description(
            'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
          ),
          v.metadata({ examples: [null] }),
        ),
        filterBranchType: v.pipe(
          v.optional(v.literal('UNIFIED_EVENTS'), 'UNIFIED_EVENTS'),
          v.description(
            "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
          ),
          v.metadata({ examples: [null] }),
        ),
        filterBranches: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.lazy(() => PublicOrFilterBranchSchema),
                v.lazy(() => PublicAndFilterBranchSchema),
                v.lazy(() => PublicNotAllFilterBranchSchema),
                v.lazy(() => PublicNotAnyFilterBranchSchema),
                v.lazy(() => PublicRestrictedFilterBranchSchema),
                v.lazy(() => PublicUnifiedEventsFilterBranchSchema),
                v.lazy(() => PublicAssociationFilterBranchSchema),
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
          ),
          v.metadata({ examples: [null] }),
        ),
        filters: v.pipe(
          v.array(
            v.pipe(
              v.union([
                PublicPropertyFilterSchema,
                PublicAssociationInListFilterSchema,
                PublicPageViewAnalyticsFilterSchema,
                PublicCtaAnalyticsFilterSchema,
                PublicEventAnalyticsFilterSchema,
                PublicFormSubmissionFilterSchema,
                PublicFormSubmissionOnPageFilterSchema,
                PublicIntegrationEventFilterSchema,
                PublicEmailSubscriptionFilterSchema,
                PublicCommunicationSubscriptionFilterSchema,
                PublicSurveyMonkeyFilterSchema,
                PublicSurveyMonkeyValueFilterSchema,
                PublicWebinarFilterSchema,
                PublicEmailEventFilterSchema,
                PublicPrivacyAnalyticsFilterSchema,
                PublicAdsSearchFilterSchema,
                PublicAdsTimeFilterSchema,
                PublicInListFilterSchema,
                PublicUnifiedEventsFilterSchema,
                PublicConstantFilterSchema,
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
          ),
          v.metadata({ examples: [null] }),
        ),
        operator: v.pipe(
          v.picklist(['HAS_COMPLETED', 'HAS_NOT_COMPLETED']),
          v.description(
            "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
          ),
          v.metadata({ examples: [null] }),
        ),
        pruningRefineBy: v.optional(
          v.pipe(
            v.union([
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ]),
            v.description(
              'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
      v.description(
        "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
      ),
      v.metadata({ examples: [null] }),
    ),
    v.metadata({ ref: 'PublicUnifiedEventsFilterBranch' }),
  )

export type PublicUnifiedEventsFilterBranch = v.InferOutput<
  typeof PublicUnifiedEventsFilterBranchSchema
>

type PublicAssociationFilterBranchType = {
  associationCategory: string
  associationTypeId: number
  filterBranchOperator: string
  filterBranchType: 'ASSOCIATION'
  filterBranches: (
    | v.InferOutput<typeof PublicOrFilterBranchSchema>
    | v.InferOutput<typeof PublicAndFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAllFilterBranchSchema>
    | v.InferOutput<typeof PublicNotAnyFilterBranchSchema>
    | v.InferOutput<typeof PublicRestrictedFilterBranchSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterBranchSchema>
    | PublicAssociationFilterBranchType
  )[]
  filters: (
    | v.InferOutput<typeof PublicPropertyFilterSchema>
    | v.InferOutput<typeof PublicAssociationInListFilterSchema>
    | v.InferOutput<typeof PublicPageViewAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicCtaAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicEventAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionFilterSchema>
    | v.InferOutput<typeof PublicFormSubmissionOnPageFilterSchema>
    | v.InferOutput<typeof PublicIntegrationEventFilterSchema>
    | v.InferOutput<typeof PublicEmailSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicCommunicationSubscriptionFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyFilterSchema>
    | v.InferOutput<typeof PublicSurveyMonkeyValueFilterSchema>
    | v.InferOutput<typeof PublicWebinarFilterSchema>
    | v.InferOutput<typeof PublicEmailEventFilterSchema>
    | v.InferOutput<typeof PublicPrivacyAnalyticsFilterSchema>
    | v.InferOutput<typeof PublicAdsSearchFilterSchema>
    | v.InferOutput<typeof PublicAdsTimeFilterSchema>
    | v.InferOutput<typeof PublicInListFilterSchema>
    | v.InferOutput<typeof PublicUnifiedEventsFilterSchema>
    | v.InferOutput<typeof PublicConstantFilterSchema>
  )[]
  objectTypeId: string
  operator: string
}

export const PublicAssociationFilterBranchSchema: v.GenericSchema<PublicAssociationFilterBranchType> =
  v.pipe(
    v.pipe(
      v.object({
        associationCategory: v.pipe(
          v.string(),
          v.description('A string that categorizes the type of association being filtered.'),
          v.metadata({ examples: [null] }),
        ),
        associationTypeId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the type ID of the association.'),
          v.metadata({ examples: [null] }),
        ),
        filterBranchOperator: v.pipe(
          v.string(),
          v.description(
            'A string that defines the logical operator for combining filters within this branch.',
          ),
          v.metadata({ examples: [null] }),
        ),
        filterBranchType: v.pipe(
          v.optional(v.literal('ASSOCIATION'), 'ASSOCIATION'),
          v.description(
            "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
          ),
          v.metadata({ examples: [null] }),
        ),
        filterBranches: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.lazy(() => PublicOrFilterBranchSchema),
                v.lazy(() => PublicAndFilterBranchSchema),
                v.lazy(() => PublicNotAllFilterBranchSchema),
                v.lazy(() => PublicNotAnyFilterBranchSchema),
                v.lazy(() => PublicRestrictedFilterBranchSchema),
                v.lazy(() => PublicUnifiedEventsFilterBranchSchema),
                v.lazy(() => PublicAssociationFilterBranchSchema),
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'An array of nested filter branches, allowing for complex logical groupings of filters.',
          ),
          v.metadata({ examples: [null] }),
        ),
        filters: v.pipe(
          v.array(
            v.pipe(
              v.union([
                PublicPropertyFilterSchema,
                PublicAssociationInListFilterSchema,
                PublicPageViewAnalyticsFilterSchema,
                PublicCtaAnalyticsFilterSchema,
                PublicEventAnalyticsFilterSchema,
                PublicFormSubmissionFilterSchema,
                PublicFormSubmissionOnPageFilterSchema,
                PublicIntegrationEventFilterSchema,
                PublicEmailSubscriptionFilterSchema,
                PublicCommunicationSubscriptionFilterSchema,
                PublicSurveyMonkeyFilterSchema,
                PublicSurveyMonkeyValueFilterSchema,
                PublicWebinarFilterSchema,
                PublicEmailEventFilterSchema,
                PublicPrivacyAnalyticsFilterSchema,
                PublicAdsSearchFilterSchema,
                PublicAdsTimeFilterSchema,
                PublicInListFilterSchema,
                PublicUnifiedEventsFilterSchema,
                PublicConstantFilterSchema,
              ]),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description(
            'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
          ),
          v.metadata({ examples: [null] }),
        ),
        objectTypeId: v.pipe(
          v.string(),
          v.description(
            'A string representing the type ID of the object involved in the association.',
          ),
          v.metadata({ examples: [null] }),
        ),
        operator: v.pipe(
          v.string(),
          v.description('A string that specifies the operator used in the filter logic.'),
          v.metadata({ examples: [null] }),
        ),
      }),
      v.description(
        'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
      ),
      v.metadata({ examples: [null] }),
    ),
    v.metadata({ ref: 'PublicAssociationFilterBranch' }),
  )

export type PublicAssociationFilterBranch = v.InferOutput<
  typeof PublicAssociationFilterBranchSchema
>

export const PublicListPermissionsSchema = v.pipe(
  v.pipe(
    v.object({
      teamsWithEditAccess: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of integers representing the IDs of teams that have edit access to the list.',
        ),
        v.metadata({ examples: [null] }),
      ),
      usersWithEditAccess: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of integers representing the IDs of users that have edit access to the list.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicListPermissions' }),
)

export type PublicListPermissions = v.InferOutput<typeof PublicListPermissionsSchema>

export const PublicMembershipSettingsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        includeUnassigned: v.pipe(
          v.boolean(),
          v.description(
            'A boolean indicating whether to include unassigned records in the membership settings.',
          ),
          v.metadata({ examples: [null] }),
        ),
        membershipTeamId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'A string representing the unique identifier of the team associated with the membership settings.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicMembershipSettings' }),
)

export type PublicMembershipSettings = v.InferOutput<typeof PublicMembershipSettingsSchema>

export const ListCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      customProperties: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An object containing custom properties for the list. These properties allow for additional customization of the list.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      filterBranch: v.optional(
        v.pipe(
          v.union([
            PublicOrFilterBranchSchema,
            PublicAndFilterBranchSchema,
            PublicNotAllFilterBranchSchema,
            PublicNotAnyFilterBranchSchema,
            PublicRestrictedFilterBranchSchema,
            PublicUnifiedEventsFilterBranchSchema,
            PublicAssociationFilterBranchSchema,
          ]),
          v.description(
            'An object that defines the filter criteria for the list. It determines which records are included in the list based on specified conditions.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      listFolderId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'A string representing the ID of the folder where the list will be stored. This helps in organizing lists into folders.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      listPermissions: v.optional(PublicListPermissionsSchema),
      membershipSettings: v.optional(PublicMembershipSettingsSchema),
      name: v.pipe(
        v.string(),
        v.description(
          'A string representing the name of the list. This is used to identify the list within the system.',
        ),
        v.metadata({ examples: [null] }),
      ),
      objectTypeId: v.pipe(
        v.string(),
        v.description(
          'A string indicating the type of objects that the list will contain. This helps in categorizing the list based on the object type.',
        ),
        v.metadata({ examples: [null] }),
      ),
      processingType: v.pipe(
        v.string(),
        v.description(
          'A string that specifies the processing type of the list. It defines how the list is processed within the system.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ListCreateRequest' }),
)

export type ListCreateRequest = v.InferOutput<typeof ListCreateRequestSchema>

export const PublicObjectListSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the list was created, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdById: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the user who created the list, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      deletedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the list was deleted, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      filterBranch: v.optional(
        v.pipe(
          v.union([
            PublicOrFilterBranchSchema,
            PublicAndFilterBranchSchema,
            PublicNotAllFilterBranchSchema,
            PublicNotAnyFilterBranchSchema,
            PublicRestrictedFilterBranchSchema,
            PublicUnifiedEventsFilterBranchSchema,
            PublicAssociationFilterBranchSchema,
          ]),
          v.description(
            'An object representing the filter branch applied to the list, which can be one of several types of filter branches.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      filtersUpdatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "The date and time when the list's filters were last updated, in ISO 8601 format.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      listId: v.pipe(
        v.string(),
        v.description('The unique identifier for the list, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      listPermissions: v.optional(PublicListPermissionsSchema),
      listVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the version of the list.'),
        v.metadata({ examples: [null] }),
      ),
      membershipSettings: v.optional(PublicMembershipSettingsSchema),
      name: v.pipe(
        v.string(),
        v.description('The name of the list, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      objectTypeId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the type of object associated with the list, represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      processingStatus: v.pipe(
        v.string(),
        v.description('A string representing the current processing status of the list.'),
        v.metadata({ examples: [null] }),
      ),
      processingType: v.pipe(
        v.string(),
        v.description('A string indicating the type of processing applied to the list.'),
        v.metadata({ examples: [null] }),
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
          v.description('An integer representing the size of the list.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the list was last updated, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedById: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the user who last updated the list, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicObjectList' }),
)

export type PublicObjectList = v.InferOutput<typeof PublicObjectListSchema>

export const ListCreateResponseSchema = v.pipe(
  v.pipe(v.object({ list: PublicObjectListSchema }), v.metadata({ examples: [null] })),
  v.metadata({ ref: 'ListCreateResponse' }),
)

export type ListCreateResponse = v.InferOutput<typeof ListCreateResponseSchema>

export const ListFetchResponseSchema = v.pipe(
  v.pipe(v.object({ list: PublicObjectListSchema }), v.metadata({ examples: [null] })),
  v.metadata({ ref: 'ListFetchResponse' }),
)

export type ListFetchResponse = v.InferOutput<typeof ListFetchResponseSchema>

export const ListFilterUpdateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      filterBranch: v.pipe(
        v.union([
          PublicOrFilterBranchSchema,
          PublicAndFilterBranchSchema,
          PublicNotAllFilterBranchSchema,
          PublicNotAnyFilterBranchSchema,
          PublicRestrictedFilterBranchSchema,
          PublicUnifiedEventsFilterBranchSchema,
          PublicAssociationFilterBranchSchema,
        ]),
        v.description(
          'A complex object that defines the structure and logic of the filters to be applied to the list. It can include various types of filter branches and filters, allowing for detailed and specific filtering criteria.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ListFilterUpdateRequest' }),
)

export type ListFilterUpdateRequest = v.InferOutput<typeof ListFilterUpdateRequestSchema>

export const ListFolderCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('A string representing the name of the folder to be created.'),
        v.metadata({ examples: [null] }),
      ),
      parentFolderId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the unique identifier of the parent folder under which the new folder will be created.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ListFolderCreateRequest' }),
)

export type ListFolderCreateRequest = v.InferOutput<typeof ListFolderCreateRequestSchema>

type PublicListFolderType = {
  childLists: number[]
  childNodes: PublicListFolderType[]
  createdAt?: string | undefined
  id: string
  name?: string | undefined
  parentFolderId: string
  updatedAt?: string | undefined
  updatedContentsAt?: string | undefined
  userId?: number | undefined
}

export const PublicListFolderSchema: v.GenericSchema<PublicListFolderType> = v.pipe(
  v.pipe(
    v.object({
      childLists: v.pipe(
        v.array(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of strings, each representing the unique identifier of a list that is a direct child of this folder.',
        ),
        v.metadata({ examples: [null] }),
      ),
      childNodes: v.pipe(
        v.array(v.lazy(() => PublicListFolderSchema)),
        v.description(
          'An array of strings, each representing the unique identifier of a child node, which could be either a folder or a list.',
        ),
        v.metadata({ examples: [null] }),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the folder was created, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the folder, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the folder, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      parentFolderId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the parent folder, represented as a string. This indicates the hierarchical structure of folders.',
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the folder was last updated, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedContentsAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when the contents of the folder were last updated, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The unique identifier of the user who created or last updated the folder, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicListFolder' }),
)

export type PublicListFolder = v.InferOutput<typeof PublicListFolderSchema>

export const ListFolderCreateResponseSchema = v.pipe(
  v.pipe(v.object({ folder: PublicListFolderSchema }), v.metadata({ examples: [null] })),
  v.metadata({ ref: 'ListFolderCreateResponse' }),
)

export type ListFolderCreateResponse = v.InferOutput<typeof ListFolderCreateResponseSchema>

export const ListFolderFetchResponseSchema = v.pipe(
  v.pipe(v.object({ folder: PublicListFolderSchema }), v.metadata({ examples: [null] })),
  v.metadata({ ref: 'ListFolderFetchResponse' }),
)

export type ListFolderFetchResponse = v.InferOutput<typeof ListFolderFetchResponseSchema>

export const ListMoveRequestSchema = v.pipe(
  v.pipe(
    v.object({
      listId: v.pipe(
        v.string(),
        v.description('The unique identifier of the list to be moved. It is a string.'),
        v.metadata({ examples: [null] }),
      ),
      newFolderId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the folder where the list will be moved to. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ListMoveRequest' }),
)

export type ListMoveRequest = v.InferOutput<typeof ListMoveRequestSchema>

export const ListSearchRequestSchema = v.pipe(
  v.pipe(
    v.object({
      additionalProperties: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing additional properties to include in the search.',
        ),
        v.metadata({ examples: [null] }),
      ),
      count: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer specifying the number of results to return.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      listIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An array of strings specifying the IDs of the lists to search.'),
        v.metadata({ examples: [null] }),
      ),
      objectTypeId: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the object type ID to filter the lists.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer used for pagination, indicating the starting point for the search results.',
        ),
        v.metadata({ examples: [null] }),
      ),
      processingTypes: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings indicating the types of processing to apply to the search results.',
        ),
        v.metadata({ examples: [null] }),
      ),
      query: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the search query to filter the lists.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      sort: v.optional(
        v.pipe(
          v.string(),
          v.description('A string specifying the sorting criteria for the search results.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ListSearchRequest' }),
)

export type ListSearchRequest = v.InferOutput<typeof ListSearchRequestSchema>

export const PublicObjectListSearchResultSchema = v.pipe(
  v.pipe(
    v.object({
      additionalProperties: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An object containing additional properties of the list, with each property represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the list was created, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdById: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the user who created the list, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      deletedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the list was deleted, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      filtersUpdatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "The date and time when the list's filters were last updated, in ISO 8601 format.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      listId: v.pipe(
        v.string(),
        v.description('The unique identifier for the list, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      listVersion: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the version of the list.'),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the list, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      objectTypeId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the type of object associated with the list, represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      processingStatus: v.pipe(
        v.string(),
        v.description('A string representing the current processing status of the list.'),
        v.metadata({ examples: [null] }),
      ),
      processingType: v.pipe(
        v.string(),
        v.description('A string indicating the type of processing applied to the list.'),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when the list was last updated, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedById: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The unique identifier of the user who last updated the list, represented as a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicObjectListSearchResult' }),
)

export type PublicObjectListSearchResult = v.InferOutput<typeof PublicObjectListSearchResultSchema>

export const ListSearchResponseSchema = v.pipe(
  v.pipe(
    v.object({
      hasMore: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether there are more results available beyond the current page.',
        ),
        v.metadata({ examples: [null] }),
      ),
      lists: v.pipe(
        v.array(PublicObjectListSearchResultSchema),
        v.description(
          'An array of objects representing the lists found in the search, each conforming to the PublicObjectListSearchResult schema.',
        ),
        v.metadata({ examples: [null] }),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer indicating the position in the list of results where the current page starts.',
        ),
        v.metadata({ examples: [null] }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer indicating the total number of lists found by the search.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ListSearchResponse' }),
)

export type ListSearchResponse = v.InferOutput<typeof ListSearchResponseSchema>

export const ListSizeDataPointSchema = v.pipe(
  v.pipe(
    v.object({
      size: v.pipe(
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
        v.description('An integer representing the size of the list at the given timestamp.'),
        v.metadata({ examples: [null] }),
      ),
      timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'A Unix timestamp in milliseconds indicating the specific point in time when the list size was recorded.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ListSizeDataPoint' }),
)

export type ListSizeDataPoint = v.InferOutput<typeof ListSizeDataPointSchema>

export const ListSizeAndEditHistoryResponseSchema = v.pipe(
  v.pipe(
    v.object({
      editHistory: v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of date-time strings indicating the timestamps of edits made to the list.',
        ),
        v.metadata({ examples: [null] }),
      ),
      sizeHistory: v.pipe(
        v.array(ListSizeDataPointSchema),
        v.description(
          'An array of ListSizeDataPoint objects representing the historical size data of the list.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ListSizeAndEditHistoryResponse' }),
)

export type ListSizeAndEditHistoryResponse = v.InferOutput<
  typeof ListSizeAndEditHistoryResponseSchema
>

export const ListUpdateResponseSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ updatedList: PublicObjectListSchema })),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ListUpdateResponse' }),
)

export type ListUpdateResponse = v.InferOutput<typeof ListUpdateResponseSchema>

export const ListsByIdResponseSchema = v.pipe(
  v.pipe(
    v.object({
      lists: v.pipe(
        v.array(PublicObjectListSchema),
        v.description(
          'An array of PublicObjectList objects, each representing a list retrieved by its ID. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ListsByIdResponse' }),
)

export type ListsByIdResponse = v.InferOutput<typeof ListsByIdResponseSchema>

export const MembershipChangeRequestSchema = v.pipe(
  v.pipe(
    v.object({
      recordIdsToAdd: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the unique identifiers of records to be added to the list.',
        ),
        v.metadata({ examples: [null] }),
      ),
      recordIdsToRemove: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the unique identifiers of records to be removed from the list.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'MembershipChangeRequest' }),
)

export type MembershipChangeRequest = v.InferOutput<typeof MembershipChangeRequestSchema>

export const MembershipsUpdateResponseSchema = v.pipe(
  v.pipe(
    v.object({
      recordIdsMissing: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of records that were not found or could not be processed during the update.',
        ),
        v.metadata({ examples: [null] }),
      ),
      recordIdsRemoved: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of records that were successfully removed from the list.',
        ),
        v.metadata({ examples: [null] }),
      ),
      recordsIdsAdded: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the IDs of records that were successfully added to the list.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'MembershipsUpdateResponse' }),
)

export type MembershipsUpdateResponse = v.InferOutput<typeof MembershipsUpdateResponseSchema>

export const PublicMigrationMappingSchema = v.pipe(
  v.pipe(
    v.object({
      legacyListId: v.pipe(
        v.string(),
        v.description(
          'The legacy list ID from the previous system. This is a string that represents the list ID in the legacy system.',
        ),
        v.metadata({ examples: [null] }),
      ),
      listId: v.pipe(
        v.string(),
        v.description(
          'The new list ID in the HubSpot system. This is a string that uniquely identifies the list in the current system.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicMigrationMapping' }),
)

export type PublicMigrationMapping = v.InferOutput<typeof PublicMigrationMappingSchema>

export const PublicBatchMigrationMappingSchema = v.pipe(
  v.pipe(
    v.object({
      legacyListIdsToIdsMapping: v.pipe(
        v.array(PublicMigrationMappingSchema),
        v.description(
          'An array of PublicMigrationMapping objects that map legacy list IDs to their corresponding new IDs.',
        ),
        v.metadata({ examples: [null] }),
      ),
      missingLegacyListIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing legacy list IDs that could not be found or migrated.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicBatchMigrationMapping' }),
)

export type PublicBatchMigrationMapping = v.InferOutput<typeof PublicBatchMigrationMappingSchema>

export const PublicListConversionDateSchema = v.pipe(
  v.pipe(
    v.object({
      conversionType: v.pipe(
        v.optional(v.literal('CONVERSION_DATE'), 'CONVERSION_DATE'),
        v.description(
          'A string that indicates the type of conversion event. It specifies what kind of conversion has taken place.',
        ),
        v.metadata({ examples: [null] }),
      ),
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer representing the day of the month when the conversion event occurred.',
        ),
        v.metadata({ examples: [null] }),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer representing the month of the year when the conversion event occurred.',
        ),
        v.metadata({ examples: [null] }),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the year when the conversion event occurred.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicListConversionDate' }),
)

export type PublicListConversionDate = v.InferOutput<typeof PublicListConversionDateSchema>

export const PublicListConversionInactivitySchema = v.pipe(
  v.pipe(
    v.object({
      conversionType: v.pipe(
        v.optional(v.literal('INACTIVITY'), 'INACTIVITY'),
        v.description(
          "A string that specifies the type of conversion, with a default value of 'INACTIVITY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer indicating the offset value used in conjunction with the time unit to determine inactivity.',
        ),
        v.metadata({ examples: [null] }),
      ),
      timeUnit: v.pipe(
        v.picklist(['DAY', 'MONTH', 'WEEK']),
        v.description(
          "A string representing the unit of time for measuring inactivity. Valid values include 'DAY', 'WEEK', and 'MONTH'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicListConversionInactivity' }),
)

export type PublicListConversionInactivity = v.InferOutput<
  typeof PublicListConversionInactivitySchema
>

export const PublicListConversionResponseSchema = v.pipe(
  v.pipe(
    v.object({
      convertedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'A string in date-time format indicating when the conversion was completed.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      listId: v.pipe(
        v.string(),
        v.description(
          'A string representing the unique identifier of the list that is being converted.',
        ),
        v.metadata({ examples: [null] }),
      ),
      requestedConversionTime: v.optional(
        v.pipe(
          v.union([PublicListConversionDateSchema, PublicListConversionInactivitySchema]),
          v.description(
            'A string in date-time format indicating when the conversion was requested.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicListConversionResponse' }),
)

export type PublicListConversionResponse = v.InferOutput<typeof PublicListConversionResponseSchema>

export const PublicListConversionTimeSchema = v.pipe(
  v.pipe(
    v.union([PublicListConversionDateSchema, PublicListConversionInactivitySchema]),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicListConversionTime' }),
)

export type PublicListConversionTime = v.InferOutput<typeof PublicListConversionTimeSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'cms.membership.access_groups.write': '',
        'crm.lists.read': '',
        'crm.lists.write': '',
        'crm.segments.read': '',
        'crm.segments.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cms.membership.access_groups.write': { portal: ['public', 'private'], developer: false },
    'crm.lists.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.lists.write': { portal: ['public', 'private'], developer: false },
    'crm.segments.read': { user: ['public', 'private'], developer: false },
    'crm.segments.write': { user: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
