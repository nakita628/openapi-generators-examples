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
      description:
        'A string token used as a cursor to retrieve the next page of results. It is returned as the `paging.next.after` JSON property in a paged response.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A URL string that provides a direct link to the next page of results.',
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
      description:
        'A string token used to identify the position in the list before the current page, enabling navigation to the previous page.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A URL string that provides a direct link to the previous page of results.',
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

export const JoinTimeAndRecordIdSchema = Type.Object(
  {
    membershipTimestamp: Type.String({
      format: 'date-time',
      description:
        'The timestamp indicating when the record was added to the list. It is represented as a string in date-time format.',
      examples: [null],
    }),
    recordId: Type.String({
      description:
        'The unique identifier for the record within the list. It is represented as a string.',
      examples: [null],
    }),
  },
  { ref: 'JoinTimeAndRecordId', examples: [null] },
)

export type JoinTimeAndRecordId = Static<typeof JoinTimeAndRecordIdSchema>

export const ApiCollectionResponseJoinTimeAndRecordIdSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(JoinTimeAndRecordIdSchema, {
      description: 'An array of objects, each containing join time and record ID information.',
      examples: [null],
    }),
    total: Type.Optional(
      Type.Integer({
        description: 'An integer representing the total number of results available.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ApiCollectionResponseJoinTimeAndRecordId', examples: [null] },
)

export type ApiCollectionResponseJoinTimeAndRecordId = Static<
  typeof ApiCollectionResponseJoinTimeAndRecordIdSchema
>

export const RecordListMembershipSchema = Type.Object(
  {
    firstAddedTimestamp: Type.String({
      format: 'date-time',
      description:
        'The date and time when the record was first added to the list, in ISO 8601 format.',
      examples: [null],
    }),
    isPublicList: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether the list is public.',
        examples: [null],
      }),
    ),
    lastAddedTimestamp: Type.String({
      format: 'date-time',
      description:
        'The date and time when the record was last added to the list, in ISO 8601 format.',
      examples: [null],
    }),
    listId: Type.String({
      description: 'The unique identifier of the list. It is a string value.',
      examples: [null],
    }),
    listVersion: Type.Integer({
      description: 'The version number of the list, represented as an integer.',
      examples: [null],
    }),
  },
  { ref: 'RecordListMembership', examples: [null] },
)

export type RecordListMembership = Static<typeof RecordListMembershipSchema>

export const ApiCollectionResponseRecordListMembershipSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(RecordListMembershipSchema, {
      description:
        'An array of record list memberships, each detailing the membership of a record in a list.',
      examples: [null],
    }),
    total: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the total number of record list memberships available.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ApiCollectionResponseRecordListMembership', examples: [null] },
)

export type ApiCollectionResponseRecordListMembership = Static<
  typeof ApiCollectionResponseRecordListMembershipSchema
>

export const RecordIdInputSchema = Type.Object(
  {
    objectTypeId: Type.String({
      description:
        'A string representing the unique identifier of the object type associated with the record.',
      examples: [null],
    }),
    recordId: Type.String({
      description: 'A string representing the unique identifier of the record.',
      examples: [null],
    }),
  },
  { ref: 'RecordIdInput', examples: [null] },
)

export type RecordIdInput = Static<typeof RecordIdInputSchema>

export const BatchInputRecordIdInputSchema = Type.Object(
  {
    inputs: Type.Array(RecordIdInputSchema, {
      description:
        'An array of record ID inputs. Each element is a string representing a unique record ID to be processed in the batch operation.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputRecordIdInput', examples: [null] },
)

export type BatchInputRecordIdInput = Static<typeof BatchInputRecordIdInputSchema>

export const RecordIdWithMembershipsSchema = Type.Object(
  {
    objectTypeId: Type.String({
      description:
        'The identifier for the type of object the record belongs to, represented as a string.',
      examples: [null],
    }),
    recordId: Type.String({
      description: 'The unique identifier for the record, represented as a string.',
      examples: [null],
    }),
    recordListMemberships: Type.Array(RecordListMembershipSchema, {
      description:
        'An array of memberships indicating the lists the record is part of, each containing details like list ID, version, and timestamps of when the record was added.',
      examples: [null],
    }),
  },
  { ref: 'RecordIdWithMemberships', examples: [null] },
)

export type RecordIdWithMemberships = Static<typeof RecordIdWithMembershipsSchema>

export const BatchResponseRecordIdWithMembershipsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'An object containing additional links related to the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(RecordIdWithMembershipsSchema, {
      description:
        'An array of results from the batch operation, each containing record IDs and their associated memberships.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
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
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponseRecordIdWithMemberships', examples: [null] },
)

export type BatchResponseRecordIdWithMemberships = Static<
  typeof BatchResponseRecordIdWithMembershipsSchema
>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description:
          'A string representing a specific error code that identifies the type of error.',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'An object containing additional context about the error, represented as a map of strings to arrays of strings, which can include specific parameters or values related to the error.',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description:
          "A string indicating the location where the error occurred, such as 'query', 'header', or 'body'.",
        examples: [null],
      }),
    ),
    message: Type.String({
      description: 'A string containing a human-readable description of the error.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'An object providing additional categorization of the error, which may contain further details.',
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

export const StandardErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'A string indicating the general category of the error.',
      examples: [null],
    }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description:
          'An object containing additional context about the error, represented as a map of strings to arrays of strings.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description:
        'An array of ErrorDetail objects that provide more specific details about individual errors.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({
        description: 'A string that uniquely identifies the error instance.',
        examples: [null],
      }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing related links, represented as a map of strings to strings.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A string containing a human-readable explanation of the error.',
      examples: [null],
    }),
    status: Type.String({
      description: 'A string representing the HTTP status code associated with the error.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.Object(
        {},
        {
          description: 'An object providing additional categorization of the error.',
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'StandardError', description: 'Ye olde error', examples: [null] },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const BatchResponseRecordIdWithMembershipsWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch process was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of errors that occurred during the batch process. Each item in the array is a reference to a StandardError schema.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'An object containing additional links related to the batch process. Each key-value pair represents a link name and its URL.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The total number of errors encountered during the batch process.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the batch process was requested, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(RecordIdWithMembershipsSchema, {
      description:
        'An array of results containing record IDs with their memberships. Each item in the array is a reference to a RecordIdWithMemberships schema.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch process started, in ISO 8601 format.',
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
          "The current status of the batch process. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponseRecordIdWithMembershipsWithErrors', examples: [null] },
)

export type BatchResponseRecordIdWithMembershipsWithErrors = Static<
  typeof BatchResponseRecordIdWithMembershipsWithErrorsSchema
>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'A string indicating the category of the error.',
      examples: [null],
    }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'An object containing additional context about the error, represented as a map of key-value pairs.',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the error instance, used for tracking and debugging purposes.',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description:
          'An array of ErrorDetail objects, each providing additional information about specific errors that occurred.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'An object containing related links, represented as a map of link names to URLs.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description: 'A string that provides a human-readable description of the error.',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'An object representing a more specific classification of the error within its category.',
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

export const PublicNumOccurrencesRefineBySchema = Type.Object(
  {
    maxOccurrences: Type.Optional(
      Type.Integer({
        description: 'An integer specifying the maximum number of occurrences allowed.',
        examples: [null],
      }),
    ),
    minOccurrences: Type.Optional(
      Type.Integer({
        description: 'An integer specifying the minimum number of occurrences required.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('NUM_OCCURRENCES', {
        description:
          "A string indicating the type of refinement, which is 'NUM_OCCURRENCES' by default.",
        examples: [null],
        default: 'NUM_OCCURRENCES',
      }),
    ),
  },
  {
    ref: 'PublicNumOccurrencesRefineBy',
    description:
      'Represents a refinement criterion based on the number of occurrences, used in filtering operations within the ListAppService API. This component is typically used to specify the minimum and maximum number of times an event or condition should occur.',
    examples: [null],
  },
)

export type PublicNumOccurrencesRefineBy = Static<typeof PublicNumOccurrencesRefineBySchema>

export const PublicSetOccurrencesRefineBySchema = Type.Object(
  {
    setType: Type.String({
      description: 'A string specifying the set type used for the refinement.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('SET_OCCURRENCES', {
        description: "A string indicating the type of refinement, which is 'SET_OCCURRENCES'.",
        examples: [null],
        default: 'SET_OCCURRENCES',
      }),
    ),
  },
  {
    ref: 'PublicSetOccurrencesRefineBy',
    description:
      'Represents a refinement criterion for filtering based on a set number of occurrences. This component is used within filter operations to specify how occurrences should be refined.',
    examples: [null],
  },
)

export type PublicSetOccurrencesRefineBy = Static<typeof PublicSetOccurrencesRefineBySchema>

export const PublicTimeOffsetSchema = Type.Object(
  {
    amount: Type.Integer({
      description: 'An integer specifying the amount of time units to offset.',
      examples: [null],
    }),
    offsetDirection: Type.String({
      description:
        "A string indicating the direction of the time offset. Valid values are 'BEFORE' and 'AFTER'.",
      examples: [null],
    }),
    timeUnit: Type.String({
      description:
        "A string representing the unit of time for the offset. Valid values include 'MINUTE', 'HOUR', 'DAY', 'WEEK', 'MONTH', 'QUARTER', and 'YEAR'.",
      examples: [null],
    }),
  },
  {
    ref: 'PublicTimeOffset',
    description:
      'The PublicTimeOffset component represents a time offset used in various operations within the API. It is used to specify a direction, unit, and amount of time to offset, typically in contexts where relative time calculations are needed.',
    examples: [null],
  },
)

export type PublicTimeOffset = Static<typeof PublicTimeOffsetSchema>

export const PublicRelativeComparativeTimestampRefineBySchema = Type.Object(
  {
    comparison: Type.String({
      description: 'A string that defines the comparison operation to be used in the refinement.',
      examples: [null],
    }),
    timeOffset: PublicTimeOffsetSchema,
    type: Type.Optional(
      Type.Literal('RELATIVE_COMPARATIVE', {
        description:
          "A string that specifies the type of refinement, with the default value 'RELATIVE_COMPARATIVE'.",
        examples: [null],
        default: 'RELATIVE_COMPARATIVE',
      }),
    ),
  },
  {
    ref: 'PublicRelativeComparativeTimestampRefineBy',
    description:
      'Represents a refinement criterion for timestamp-based filters in a relative comparative manner. This component is used to specify conditions for filtering data based on relative time comparisons.',
    examples: [null],
  },
)

export type PublicRelativeComparativeTimestampRefineBy = Static<
  typeof PublicRelativeComparativeTimestampRefineBySchema
>

export const PublicRelativeRangedTimestampRefineBySchema = Type.Object(
  {
    lowerBoundOffset: PublicTimeOffsetSchema,
    rangeType: Type.String({
      description: 'A string that specifies the type of range being applied.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('RELATIVE_RANGED', {
        description:
          "A string indicating the type of refinement, with a default value of 'RELATIVE_RANGED'.",
        examples: [null],
        default: 'RELATIVE_RANGED',
      }),
    ),
    upperBoundOffset: PublicTimeOffsetSchema,
  },
  {
    ref: 'PublicRelativeRangedTimestampRefineBy',
    description:
      'Represents a refinement filter for timestamp-based criteria within a relative range. It is used in scenarios where filtering by a time range relative to the current time is necessary.',
    examples: [null],
  },
)

export type PublicRelativeRangedTimestampRefineBy = Static<
  typeof PublicRelativeRangedTimestampRefineBySchema
>

export const PublicAbsoluteComparativeTimestampRefineBySchema = Type.Object(
  {
    comparison: Type.String({
      description:
        'A string representing the comparison operation to be performed with the timestamp.',
      examples: [null],
    }),
    timestamp: Type.Integer({
      description:
        'An integer representing the specific timestamp to be used in the comparison, typically expressed as a Unix timestamp in milliseconds.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('ABSOLUTE_COMPARATIVE', {
        description:
          "A string representing the type of refinement, which is 'ABSOLUTE_COMPARATIVE' by default.",
        examples: [null],
        default: 'ABSOLUTE_COMPARATIVE',
      }),
    ),
  },
  {
    ref: 'PublicAbsoluteComparativeTimestampRefineBy',
    description:
      "The PublicAbsoluteComparativeTimestampRefineBy component is used to refine timestamp-based filters in HubSpot's ListAppService API. It specifies an absolute timestamp and a comparison type to filter data based on specific time criteria.",
    examples: [null],
  },
)

export type PublicAbsoluteComparativeTimestampRefineBy = Static<
  typeof PublicAbsoluteComparativeTimestampRefineBySchema
>

export const PublicAbsoluteRangedTimestampRefineBySchema = Type.Object(
  {
    lowerTimestamp: Type.Integer({
      description:
        'An integer representing the lower bound of the timestamp range, in Unix time format (milliseconds).',
      examples: [null],
    }),
    rangeType: Type.String({
      description: 'A string that specifies the type of range being used in the filter.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('ABSOLUTE_RANGED', {
        description:
          "A string that indicates the type of refine by operation, which is 'ABSOLUTE_RANGED'.",
        examples: [null],
        default: 'ABSOLUTE_RANGED',
      }),
    ),
    upperTimestamp: Type.Integer({
      description:
        'An integer representing the upper bound of the timestamp range, in Unix time format (milliseconds).',
      examples: [null],
    }),
  },
  {
    ref: 'PublicAbsoluteRangedTimestampRefineBy',
    description:
      'The PublicAbsoluteRangedTimestampRefineBy component is used to define a filter based on an absolute time range. It specifies a fixed lower and upper timestamp to refine results in API requests, particularly for filtering data within a specific time period.',
    examples: [null],
  },
)

export type PublicAbsoluteRangedTimestampRefineBy = Static<
  typeof PublicAbsoluteRangedTimestampRefineBySchema
>

export const PublicAllHistoryRefineBySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('ALL_HISTORY', {
        description:
          "A string that specifies the type of refinement, with a default value of 'ALL_HISTORY'.",
        examples: [null],
        default: 'ALL_HISTORY',
      }),
    ),
  },
  {
    ref: 'PublicAllHistoryRefineBy',
    description:
      'The PublicAllHistoryRefineBy component is used to specify a refinement criterion that considers all historical data. It is typically used within filter operations to ensure that all past occurrences are taken into account.',
    examples: [null],
  },
)

export type PublicAllHistoryRefineBy = Static<typeof PublicAllHistoryRefineBySchema>

export const PublicDatePointSchema = Type.Object(
  {
    day: Type.Integer({
      description: 'An integer representing the day component of the date.',
      examples: [null],
    }),
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour component of the time.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond component of the time.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute component of the time.',
        examples: [null],
      }),
    ),
    month: Type.Integer({
      description: 'An integer representing the month component of the date.',
      examples: [null],
    }),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second component of the time.',
        examples: [null],
      }),
    ),
    timeType: Type.Optional(
      Type.Literal('DATE', {
        description: "A string indicating the type of time reference, typically set to 'DATE'.",
        examples: [null],
        default: 'DATE',
      }),
    ),
    timezoneSource: Type.Optional(
      Type.String({
        description: 'A string representing the source of the timezone information.',
        examples: [null],
      }),
    ),
    year: Type.Integer({
      description: 'An integer representing the year component of the date.',
      examples: [null],
    }),
    zoneId: Type.String({
      description: 'A string specifying the identifier for the timezone.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicDatePoint',
    description:
      'The PublicDatePoint component represents a specific point in time, defined by various time-related properties. It is used within the API to specify or reference exact dates and times, potentially for operations that require precise time points.',
    examples: [null],
  },
)

export type PublicDatePoint = Static<typeof PublicDatePointSchema>

export const PublicNowReferenceSchema = Type.Object(
  {
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour part of the current time.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond part of the current time.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute part of the current time.',
        examples: [null],
      }),
    ),
    referenceType: Type.Optional(
      Type.Literal('NOW', {
        description:
          "A string that indicates the type of reference. The default value is 'NOW', and it is used to specify that the reference is to the current time.",
        examples: [null],
        default: 'NOW',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second part of the current time.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PublicNowReference',
    description:
      'The PublicNowReference component represents a reference to the current time, used within the API to specify or manipulate time-related data. It is utilized in scenarios where the current time is needed as a reference point, such as in time-based operations or calculations.',
    examples: [null],
  },
)

export type PublicNowReference = Static<typeof PublicNowReferenceSchema>

export const PublicTodayReferenceSchema = Type.Object(
  {
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour of the day.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      }),
    ),
    referenceType: Type.Optional(
      Type.Literal('TODAY', {
        description: "A string indicating the type of reference, which is 'TODAY' by default.",
        examples: [null],
        default: 'TODAY',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PublicTodayReference',
    description:
      "Represents a reference to the current day, used in time-related operations within the API. This component is typically utilized when specifying or manipulating time points relative to today's date.",
    examples: [null],
  },
)

export type PublicTodayReference = Static<typeof PublicTodayReferenceSchema>

export const PublicWeekReferenceSchema = Type.Object(
  {
    dayOfWeek: Type.Union(
      [
        Type.Literal('FRIDAY'),
        Type.Literal('MONDAY'),
        Type.Literal('SATURDAY'),
        Type.Literal('SUNDAY'),
        Type.Literal('THURSDAY'),
        Type.Literal('TUESDAY'),
        Type.Literal('WEDNESDAY'),
      ],
      { description: 'An integer representing the day of the week.', examples: [null] },
    ),
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour of the day.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond of the second.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute of the hour.',
        examples: [null],
      }),
    ),
    referenceType: Type.Optional(
      Type.Literal('WEEK', {
        description:
          "A string indicating the type of reference, which is 'WEEK' for this component.",
        examples: [null],
        default: 'WEEK',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second of the minute.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PublicWeekReference',
    description:
      'Represents a reference to a specific week, including detailed time components. This component is used to specify a particular week and time within that week in various API operations.',
    examples: [null],
  },
)

export type PublicWeekReference = Static<typeof PublicWeekReferenceSchema>

export const PublicFiscalQuarterReferenceSchema = Type.Object(
  {
    day: Type.Integer({
      description: 'An integer representing the day of the month.',
      examples: [null],
    }),
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour of the day.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      }),
    ),
    month: Type.Integer({
      description: 'An integer representing the month of the year.',
      examples: [null],
    }),
    referenceType: Type.Optional(
      Type.Literal('FISCAL_QUARTER', {
        description: "A string indicating the type of reference, which is 'FISCAL_QUARTER'.",
        examples: [null],
        default: 'FISCAL_QUARTER',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PublicFiscalQuarterReference',
    description:
      'Represents a reference to a specific fiscal quarter, including details such as the time and date components. This component is used to specify or interpret a point in time within a fiscal quarter context.',
    examples: [null],
  },
)

export type PublicFiscalQuarterReference = Static<typeof PublicFiscalQuarterReferenceSchema>

export const PublicFiscalYearReferenceSchema = Type.Object(
  {
    day: Type.Integer({
      description: 'An integer representing the day of the month.',
      examples: [null],
    }),
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour of the day.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      }),
    ),
    month: Type.Integer({
      description: 'An integer representing the month of the fiscal year.',
      examples: [null],
    }),
    referenceType: Type.Optional(
      Type.Literal('FISCAL_YEAR', {
        description: "A string that indicates the type of reference, which is 'FISCAL_YEAR'.",
        examples: [null],
        default: 'FISCAL_YEAR',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PublicFiscalYearReference',
    description:
      'Represents a reference to a fiscal year in the context of the ListAppService API. It is used to specify a particular time point within a fiscal year, including details such as the month, day, and time components.',
    examples: [null],
  },
)

export type PublicFiscalYearReference = Static<typeof PublicFiscalYearReferenceSchema>

export const PublicYearReferenceSchema = Type.Object(
  {
    day: Type.Integer({
      description: 'An integer representing the day of the month.',
      examples: [null],
    }),
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour of the day.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      }),
    ),
    month: Type.Integer({
      description: 'An integer representing the month of the year.',
      examples: [null],
    }),
    referenceType: Type.Optional(
      Type.Literal('YEAR', {
        description: "A string that specifies the type of reference, which is 'YEAR' by default.",
        examples: [null],
        default: 'YEAR',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PublicYearReference',
    description:
      'The PublicYearReference component represents a reference to a specific year within the API. It is used to define a point in time with detailed granularity, including the year, month, day, and optional time components such as hour, minute, second, and millisecond.',
    examples: [null],
  },
)

export type PublicYearReference = Static<typeof PublicYearReferenceSchema>

export const PublicQuarterReferenceSchema = Type.Object(
  {
    day: Type.Integer({
      description: 'An integer representing the day of the month.',
      examples: [null],
    }),
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour of the day.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      }),
    ),
    month: Type.Integer({
      description: 'An integer representing the month of the year.',
      examples: [null],
    }),
    referenceType: Type.Optional(
      Type.Literal('QUARTER', {
        description:
          "A string indicating the type of reference, which is 'QUARTER' for this component.",
        examples: [null],
        default: 'QUARTER',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PublicQuarterReference',
    description:
      'Represents a reference to a specific quarter, including details such as the day, month, and time components. This component is used in the API to specify or retrieve information related to a particular quarter.',
    examples: [null],
  },
)

export type PublicQuarterReference = Static<typeof PublicQuarterReferenceSchema>

export const PublicMonthReferenceSchema = Type.Object(
  {
    day: Type.Integer({
      description: 'An integer representing the day of the month.',
      examples: [null],
    }),
    hour: Type.Optional(
      Type.Integer({
        description: 'An integer representing the hour of the day.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      }),
    ),
    referenceType: Type.Optional(
      Type.Literal('MONTH', {
        description: "A string indicating the type of reference, with a default value of 'MONTH'.",
        examples: [null],
        default: 'MONTH',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PublicMonthReference',
    description:
      'Represents a reference to a specific month, including detailed time components. This component is used within the API to specify or manipulate date and time information at the month level.',
    examples: [null],
  },
)

export type PublicMonthReference = Static<typeof PublicMonthReferenceSchema>

export const PublicIndexOffsetSchema = Type.Object(
  {
    days: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of days to offset.',
        examples: [null],
      }),
    ),
    hours: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of hours to offset.',
        examples: [null],
      }),
    ),
    milliseconds: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of milliseconds to offset.',
        examples: [null],
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of minutes to offset.',
        examples: [null],
      }),
    ),
    months: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of months to offset.',
        examples: [null],
      }),
    ),
    quarters: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of quarters to offset.',
        examples: [null],
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of seconds to offset.',
        examples: [null],
      }),
    ),
    weeks: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of weeks to offset.',
        examples: [null],
      }),
    ),
    years: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of years to offset.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PublicIndexOffset',
    description:
      'The PublicIndexOffset component represents a set of time offsets used in various time-related operations within the API. It is utilized to specify adjustments in time units such as years, months, days, etc., and can be used in contexts where time manipulation is required.',
    examples: [null],
  },
)

export type PublicIndexOffset = Static<typeof PublicIndexOffsetSchema>

export const PublicIndexedTimePointSchema = Type.Object(
  {
    indexReference: Type.Union(
      [
        PublicNowReferenceSchema,
        PublicTodayReferenceSchema,
        PublicWeekReferenceSchema,
        PublicFiscalQuarterReferenceSchema,
        PublicFiscalYearReferenceSchema,
        PublicYearReferenceSchema,
        PublicQuarterReferenceSchema,
        PublicMonthReferenceSchema,
      ],
      {
        description:
          "An object that defines the reference point for the indexed time, which can be one of several predefined references like 'now', 'today', or a specific fiscal period.",
        examples: [null],
      },
    ),
    offset: Type.Optional(PublicIndexOffsetSchema),
    timeType: Type.Optional(
      Type.Literal('INDEXED', {
        description:
          "A string indicating the type of time point, with a default value of 'INDEXED'.",
        examples: [null],
        default: 'INDEXED',
      }),
    ),
    timezoneSource: Type.Optional(
      Type.String({
        description: 'A string representing the source of the timezone information.',
        examples: [null],
      }),
    ),
    zoneId: Type.String({
      description: 'A string specifying the ID of the timezone.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicIndexedTimePoint',
    description:
      "Represents a specific point in time indexed by a reference, used within the API to define time-related operations or filters. It is utilized in contexts where a time point needs to be specified relative to a known index, such as 'now' or 'today'.",
    examples: [null],
  },
)

export type PublicIndexedTimePoint = Static<typeof PublicIndexedTimePointSchema>

export const PublicPropertyReferencedTimeSchema = Type.Object(
  {
    property: Type.String({
      description: 'A string representing the property that is used to reference the time.',
      examples: [null],
    }),
    referenceType: Type.String({
      description:
        "A string indicating the type of reference, with a default value of 'PROPERTY_REFERENCE'.",
      examples: [null],
    }),
    timeType: Type.Optional(
      Type.Literal('PROPERTY_REFERENCED', {
        description:
          "A string indicating the type of time reference. It defaults to 'PROPERTY_REFERENCE'.",
        examples: [null],
        default: 'PROPERTY_REFERENCED',
      }),
    ),
    timezoneSource: Type.Optional(
      Type.String({
        description: 'A string representing the source of the timezone information.',
        examples: [null],
      }),
    ),
    zoneId: Type.String({
      description: 'A string specifying the ID of the timezone.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicPropertyReferencedTime',
    description:
      'The PublicPropertyReferencedTime component represents a specific point in time that is determined by a property value. It is used within the API to specify time-related operations or filters that are based on property values.',
    examples: [null],
  },
)

export type PublicPropertyReferencedTime = Static<typeof PublicPropertyReferencedTimeSchema>

export const PublicTimePointOperationSchema = Type.Object(
  {
    endpointBehavior: Type.Optional(
      Type.String({
        description:
          'A string describing the behavior of the endpoint in the context of the time point operation.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the time point.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('TIME_POINT', {
        description: "A string indicating the type of operation, which is 'TIME_POINT' by default.",
        examples: [null],
        default: 'TIME_POINT',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the time point operation.',
      examples: [null],
    }),
    propertyParser: Type.Optional(
      Type.String({
        description:
          'A string representing the parser used for the property in the time point operation.',
        examples: [null],
      }),
    ),
    timePoint: Type.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        description:
          'An object representing the specific time point used in the operation. It can be one of several types, such as a date point, indexed time point, or property-referenced time.',
        examples: [null],
      },
    ),
    type: Type.String({
      description: 'A string indicating the specific type of the time point operation.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicTimePointOperation',
    description:
      'Represents a time point operation used in filtering or querying data based on specific time-related criteria. This component is typically used in scenarios where time-based operations are required, such as filtering records by a specific date or time point.',
    examples: [null],
  },
)

export type PublicTimePointOperation = Static<typeof PublicTimePointOperationSchema>

export const PublicRangedTimeOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    lowerBoundEndpointBehavior: Type.Optional(
      Type.String({
        description:
          'A string specifying the behavior of the lower bound endpoint in the time range.',
        examples: [null],
      }),
    ),
    lowerBoundTimePoint: Type.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        description:
          'An object representing the lower bound time point of the range, which can be a date point, indexed time point, or property-referenced time.',
        examples: [null],
      },
    ),
    operationType: Type.String({
      description:
        'A string indicating the operation type, which is related to time range operations.',
      examples: [null],
    }),
    operator: Type.String({
      description: 'A string representing the operator used in the time range operation.',
      examples: [null],
    }),
    propertyParser: Type.Optional(
      Type.String({
        description: 'A string that defines the property parser used in the operation.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('TIME_RANGED', {
        description: "A string indicating the type of operation, which is 'TIME_RANGED'.",
        examples: [null],
        default: 'TIME_RANGED',
      }),
    ),
    upperBoundEndpointBehavior: Type.Optional(
      Type.String({
        description:
          'A string specifying the behavior of the upper bound endpoint in the time range.',
        examples: [null],
      }),
    ),
    upperBoundTimePoint: Type.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        description:
          'An object representing the upper bound time point of the range, which can be a date point, indexed time point, or property-referenced time.',
        examples: [null],
      },
    ),
  },
  {
    ref: 'PublicRangedTimeOperation',
    description:
      'Represents a time-based range operation used within the ListAppService API to filter or manipulate data based on time constraints. This component is utilized in scenarios where operations need to consider a range of time points, such as filtering records within a specific time frame.',
    examples: [null],
  },
)

export type PublicRangedTimeOperation = Static<typeof PublicRangedTimeOperationSchema>

export const PublicBoolPropertyOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('BOOL', {
        description: "A string indicating the type of operation. The default value is 'BOOLEAN'.",
        examples: [null],
        default: 'BOOL',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the operation.',
      examples: [null],
    }),
    value: Type.Boolean({
      description: 'A boolean representing the value to be used in the operation.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicBoolPropertyOperation',
    description:
      'Represents an operation for boolean properties in a HubSpot account. This component is used to define how boolean properties should be evaluated in various operations, such as filtering or searching.',
    examples: [null],
  },
)

export type PublicBoolPropertyOperation = Static<typeof PublicBoolPropertyOperationSchema>

export const PublicNumberPropertyOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that do not have a value set for the property.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('NUMBER', {
        description: "A string indicating the type of operation. The default value is 'NUMBER'.",
        examples: [null],
        default: 'NUMBER',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the operation.',
      examples: [null],
    }),
    value: Type.Number({
      description: 'A number representing the value involved in the operation.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicNumberPropertyOperation',
    description:
      'Represents an operation for handling number properties in a list within the HubSpot ListAppService API. This component is used to define operations that involve number-based criteria, such as filtering or evaluating list items based on numerical values.',
    examples: [null],
  },
)

export type PublicNumberPropertyOperation = Static<typeof PublicNumberPropertyOperationSchema>

export const PublicStringPropertyOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('STRING', {
        description: "A string indicating the type of operation. The default value is 'STRING'.",
        examples: [null],
        default: 'STRING',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the operation.',
      examples: [null],
    }),
    value: Type.String({
      description: 'A string representing the value involved in the operation.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicStringPropertyOperation',
    description:
      "Represents an operation for handling string properties in the context of HubSpot's ListAppService API. This component is used to define operations on string properties, including specifying the type of operation, the operator to use, and any values involved.",
    examples: [null],
  },
)

export type PublicStringPropertyOperation = Static<typeof PublicStringPropertyOperationSchema>

export const PublicDateTimePropertyOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set for the property should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('DATETIME', {
        description:
          "A string representing the type of operation being performed. The default value is 'DATE_TIME'.",
        examples: [null],
        default: 'DATETIME',
      }),
    ),
    operator: Type.String({
      description: 'A string specifying the operator used in the operation.',
      examples: [null],
    }),
    requiresTimeZoneConversion: Type.Boolean({
      description:
        'A boolean indicating whether the operation requires conversion based on time zones.',
      examples: [null],
    }),
    timestamp: Type.Integer({
      description:
        'An integer representing a Unix timestamp in milliseconds, used as a reference point for the operation.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicDateTimePropertyOperation',
    description:
      'Represents an operation on a date-time property within the HubSpot ListAppService API. This component is used to define operations involving date-time properties, such as filtering or querying data based on specific date-time criteria.',
    examples: [null],
  },
)

export type PublicDateTimePropertyOperation = Static<typeof PublicDateTimePropertyOperationSchema>

export const PublicRangedDatePropertyOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that do not have a value set for the property.',
      examples: [null],
    }),
    lowerBound: Type.Integer({
      description:
        'An integer representing the lower bound of the date range, formatted as an int64.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('RANGED_DATE', {
        description:
          "A string that indicates the type of operation, which is 'RANGED_DATE' by default.",
        examples: [null],
        default: 'RANGED_DATE',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the operation.',
      examples: [null],
    }),
    requiresTimeZoneConversion: Type.Boolean({
      description: 'A boolean indicating whether the operation requires time zone conversion.',
      examples: [null],
    }),
    upperBound: Type.Integer({
      description:
        'An integer representing the upper bound of the date range, formatted as an int64.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicRangedDatePropertyOperation',
    description:
      'Represents an operation for filtering objects based on a date range property, used in contexts where date-based filtering is required. This component is typically used in request bodies to specify criteria for ranged date operations.',
    examples: [null],
  },
)

export type PublicRangedDatePropertyOperation = Static<
  typeof PublicRangedDatePropertyOperationSchema
>

export const PublicComparativePropertyUpdatedOperationSchema = Type.Object(
  {
    comparisonPropertyName: Type.String({
      description: 'A string specifying the name of the property to be compared.',
      examples: [null],
    }),
    defaultComparisonValue: Type.Optional(
      Type.String({
        description:
          'A string representing the default value to use in the comparison if no other value is set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('COMPARATIVE_PROPERTY_UPDATED', {
        description: "A string indicating the type of operation. Defaults to 'COMPARATIVE_STRING'.",
        examples: [null],
        default: 'COMPARATIVE_PROPERTY_UPDATED',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the comparison.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicComparativePropertyUpdatedOperation',
    description:
      'Represents an operation for updating comparative properties in a list within the HubSpot ListAppService API. This component is used to define the criteria for comparing and updating properties based on specified conditions.',
    examples: [null],
  },
)

export type PublicComparativePropertyUpdatedOperation = Static<
  typeof PublicComparativePropertyUpdatedOperationSchema
>

export const PublicComparativeDatePropertyOperationSchema = Type.Object(
  {
    comparisonPropertyName: Type.String({
      description: 'A string specifying the name of the property to be used for comparison.',
      examples: [null],
    }),
    defaultComparisonValue: Type.Optional(
      Type.String({
        description:
          'A string representing the default value to be used in the comparison if no specific value is set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that do not have a value set for the property being compared.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('COMPARATIVE_DATE', {
        description:
          "A string indicating the type of operation, with a default value of 'COMPARATIVE_DATE'.",
        examples: [null],
        default: 'COMPARATIVE_DATE',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the comparison.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicComparativeDatePropertyOperation',
    description:
      'The PublicComparativeDatePropertyOperation component represents an operation used to compare date properties within a HubSpot account. It is typically used in contexts where date-based comparisons are necessary, such as filtering or querying records based on specific date criteria.',
    examples: [null],
  },
)

export type PublicComparativeDatePropertyOperation = Static<
  typeof PublicComparativeDatePropertyOperationSchema
>

export const PublicRollingDateRangePropertyOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that do not have a value set for the property being filtered.',
      examples: [null],
    }),
    numberOfDays: Type.Integer({
      description: 'An integer specifying the number of days for the rolling date range.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('ROLLING_DATE_RANGE', {
        description:
          "A string indicating the type of operation, which is 'ROLLING_DATE_RANGE' by default.",
        examples: [null],
        default: 'ROLLING_DATE_RANGE',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the filter operation.',
      examples: [null],
    }),
    requiresTimeZoneConversion: Type.Boolean({
      description: 'A boolean indicating whether the operation requires time zone conversion.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicRollingDateRangePropertyOperation',
    description:
      "The PublicRollingDateRangePropertyOperation component represents a filter operation for properties that involve a rolling date range. It is used in scenarios where you need to filter data based on a dynamic date range, such as the last 'n' days. This component is typically used in request bodies for filtering operations within the API.",
    examples: [null],
  },
)

export type PublicRollingDateRangePropertyOperation = Static<
  typeof PublicRollingDateRangePropertyOperationSchema
>

export const PublicRollingPropertyUpdatedOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    numberOfDays: Type.Integer({
      description:
        'An integer specifying the number of days over which the rolling operation is applied.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('ROLLING_PROPERTY_UPDATED', {
        description:
          "A string indicating the type of operation, defaulting to 'ROLLING_PROPERTY_UPDATED'.",
        examples: [null],
        default: 'ROLLING_PROPERTY_UPDATED',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the operation.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicRollingPropertyUpdatedOperation',
    description:
      'Represents an operation that updates a property based on a rolling time window. It is used in scenarios where properties need to be updated dynamically over a specified number of days.',
    examples: [null],
  },
)

export type PublicRollingPropertyUpdatedOperation = Static<
  typeof PublicRollingPropertyUpdatedOperationSchema
>

export const PublicEnumerationPropertyOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('ENUMERATION', {
        description:
          "A string indicating the type of operation, with a default value of 'ENUMERATION'.",
        examples: [null],
        default: 'ENUMERATION',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the enumeration operation.',
      examples: [null],
    }),
    values: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the enumeration values involved in the operation.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicEnumerationPropertyOperation',
    description:
      'Represents an operation for handling enumeration properties within the API. This component is used to define operations that involve enumeration types, specifying how they should be processed or filtered.',
    examples: [null],
  },
)

export type PublicEnumerationPropertyOperation = Static<
  typeof PublicEnumerationPropertyOperationSchema
>

export const PublicAllPropertyTypesOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set for the property should be included in the operation. This property is required.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('ALL_PROPERTY', {
        description:
          'A string indicating the type of operation being performed. This property is required.',
        examples: [null],
        default: 'ALL_PROPERTY',
      }),
    ),
    operator: Type.String({
      description:
        'A string representing the operator used in the filter operation. This property is required.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicAllPropertyTypesOperation',
    description:
      'The PublicAllPropertyTypesOperation component represents a filter operation that can handle various property types within the HubSpot API. It is used to specify conditions for filtering objects based on their properties, and it is typically utilized in search or filter operations.',
    examples: [null],
  },
)

export type PublicAllPropertyTypesOperation = Static<typeof PublicAllPropertyTypesOperationSchema>

export const PublicRangedNumberPropertyOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
      examples: [null],
    }),
    lowerBound: Type.Integer({
      description: 'An integer specifying the lower bound of the range.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('NUMBER_RANGED', {
        description:
          "A string indicating the type of operation, which is 'RANGED_NUMBER' by default.",
        examples: [null],
        default: 'NUMBER_RANGED',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the operation.',
      examples: [null],
    }),
    upperBound: Type.Integer({
      description: 'An integer specifying the upper bound of the range.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicRangedNumberPropertyOperation',
    description:
      'Represents a ranged number property operation used in the ListAppService API. This component is utilized to define operations that involve numerical properties with specified upper and lower bounds.',
    examples: [null],
  },
)

export type PublicRangedNumberPropertyOperation = Static<
  typeof PublicRangedNumberPropertyOperationSchema
>

export const PublicMultiStringPropertyOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('MULTISTRING', {
        description:
          "A string indicating the type of operation. The default value is 'MULTI_STRING'.",
        examples: [null],
        default: 'MULTISTRING',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the operation.',
      examples: [null],
    }),
    values: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings representing the values involved in the operation.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicMultiStringPropertyOperation',
    description:
      'The PublicMultiStringPropertyOperation component represents an operation that involves multiple string properties. It is used in the context of filtering or processing data where multiple string values need to be considered. This component is typically used as part of a request or response in APIs that handle complex data operations.',
    examples: [null],
  },
)

export type PublicMultiStringPropertyOperation = Static<
  typeof PublicMultiStringPropertyOperationSchema
>

export const PublicDatePropertyOperationSchema = Type.Object(
  {
    day: Type.Integer({
      description: 'An integer representing the day component of the date.',
      examples: [null],
    }),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that do not have a value set for the date property.',
      examples: [null],
    }),
    month: Type.String({
      description: 'An integer representing the month component of the date.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('DATE', {
        description: 'A string indicating the type of operation, specifically for date properties.',
        examples: [null],
        default: 'DATE',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the date operation.',
      examples: [null],
    }),
    year: Type.Integer({
      description: 'An integer representing the year component of the date.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicDatePropertyOperation',
    description:
      'The PublicDatePropertyOperation component represents a date-based operation used within the ListAppService API. It is utilized to specify date-related criteria for filtering or processing data, often as part of a request or response object.',
    examples: [null],
  },
)

export type PublicDatePropertyOperation = Static<typeof PublicDatePropertyOperationSchema>

export const PublicCalendarDatePropertyOperationSchema = Type.Object(
  {
    fiscalYearStart: Type.Optional(
      Type.Union(
        [
          Type.Literal('APRIL'),
          Type.Literal('AUGUST'),
          Type.Literal('DECEMBER'),
          Type.Literal('FEBRUARY'),
          Type.Literal('JANUARY'),
          Type.Literal('JULY'),
          Type.Literal('JUNE'),
          Type.Literal('MARCH'),
          Type.Literal('MAY'),
          Type.Literal('NOVEMBER'),
          Type.Literal('OCTOBER'),
          Type.Literal('SEPTEMBER'),
        ],
        {
          description:
            'A string indicating the start of the fiscal year, used if the operation involves fiscal year calculations.',
          examples: [null],
        },
      ),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the calendar date property.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('CALENDAR_DATE', {
        description:
          "A string indicating the type of operation. The default value is 'CALENDAR_DATE'.",
        examples: [null],
        default: 'CALENDAR_DATE',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the operation.',
      examples: [null],
    }),
    timeUnit: Type.String({
      description:
        "A string representing the unit of time used in the operation, such as 'DAY', 'WEEK', 'MONTH', or 'YEAR'.",
      examples: [null],
    }),
    timeUnitCount: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the count of the time units involved in the operation.',
        examples: [null],
      }),
    ),
    useFiscalYear: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether to use the fiscal year in the operation.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PublicCalendarDatePropertyOperation',
    description:
      'The PublicCalendarDatePropertyOperation component represents an operation that can be performed on calendar date properties within the HubSpot API. It is used to define operations that involve calendar dates, such as filtering or manipulating date-based data.',
    examples: [null],
  },
)

export type PublicCalendarDatePropertyOperation = Static<
  typeof PublicCalendarDatePropertyOperationSchema
>

export const PublicComparativeStringPropertyOperationSchema = Type.Object(
  {
    comparisonPropertyName: Type.String({
      description: 'A string specifying the name of the property to be compared.',
      examples: [null],
    }),
    defaultComparisonValue: Type.Optional(
      Type.String({
        description:
          'A string representing the default value to use in the comparison if the property value is not set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the property being compared.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('COMPARATIVE_STRING', {
        description: "A string indicating the type of operation. Defaults to 'COMPARATIVE_STRING'.",
        examples: [null],
        default: 'COMPARATIVE_STRING',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the comparison.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicComparativeStringPropertyOperation',
    description:
      'Represents a comparative string property operation used in filtering or querying within the HubSpot API. This component is typically used to compare string properties of objects, allowing for operations based on the comparison results.',
    examples: [null],
  },
)

export type PublicComparativeStringPropertyOperation = Static<
  typeof PublicComparativeStringPropertyOperationSchema
>

export const PublicComparativeNumberPropertyOperationSchema = Type.Object(
  {
    comparisonPropertyName: Type.String({
      description:
        'The name of the property to be compared, represented as a string. This property is required.',
      examples: [null],
    }),
    defaultComparisonValue: Type.Optional(
      Type.String({
        description:
          'The default value used for comparison if no specific value is provided. This is an optional string value.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A required boolean that determines whether objects without a set value for the comparison property should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('COMPARATIVE_NUMBER', {
        description: 'A required string that defines the type of operation being performed.',
        examples: [null],
        default: 'COMPARATIVE_NUMBER',
      }),
    ),
    operator: Type.String({
      description:
        "A required string that specifies the comparison operator to be used, such as 'greater than' or 'less than'.",
      examples: [null],
    }),
  },
  {
    ref: 'PublicComparativeNumberPropertyOperation',
    description:
      'The PublicComparativeNumberPropertyOperation component is used to define operations that compare numerical properties within HubSpot. It is typically used in scenarios where numerical comparisons are needed to filter or evaluate data.',
    examples: [null],
  },
)

export type PublicComparativeNumberPropertyOperation = Static<
  typeof PublicComparativeNumberPropertyOperationSchema
>

export const PublicPropertyFilterSchema = Type.Object(
  {
    filterType: Type.Optional(
      Type.Literal('PROPERTY', {
        description:
          'The type of filter being applied. This is a string value that specifies the kind of filter operation.',
        examples: [null],
        default: 'PROPERTY',
      }),
    ),
    operation: Type.Union(
      [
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
      ],
      {
        description:
          'The specific operation or condition used in the filter. This is a string value that defines how the filter should be applied to the property.',
        examples: [null],
      },
    ),
    property: Type.String({
      description:
        'The name of the property to which the filter is applied. This is a string value representing the property name.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicPropertyFilter',
    description:
      'Represents a filter applied to a property within a list in the HubSpot ListAppService API. This component is used to define criteria for filtering list items based on property values.',
    examples: [null],
  },
)

export type PublicPropertyFilter = Static<typeof PublicPropertyFilterSchema>

export const PublicAssociationInListFilterSchema = Type.Object(
  {
    associationCategory: Type.String({
      description:
        'A string that categorizes the type of association, providing additional context for the filter.',
      examples: [null],
    }),
    associationTypeId: Type.Integer({
      description:
        'An integer that identifies the specific type of association that is being filtered.',
      examples: [null],
    }),
    coalescingRefineBy: Type.Union(
      [
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ],
      {
        description:
          'An optional refinement criterion that can be applied to the filter. It can be one of several types, such as PublicNumOccurrencesRefineBy or PublicRelativeComparativeTimestampRefineBy.',
        examples: [null],
      },
    ),
    filterType: Type.Optional(
      Type.Literal('ASSOCIATION', {
        description:
          "A string that specifies the type of filter being applied. The default value is 'IN_LIST'.",
        examples: [null],
        default: 'ASSOCIATION',
      }),
    ),
    listId: Type.String({
      description:
        'A string representing the unique identifier of the list to which the filter is applied.',
      examples: [null],
    }),
    operator: Type.String({
      description:
        'A string that defines the operator used in the filter. This determines how the filter criteria are applied.',
      examples: [null],
    }),
    toObjectType: Type.Optional(
      Type.String({
        description:
          'A string that describes the type of object to which the association is related.',
        examples: [null],
      }),
    ),
    toObjectTypeId: Type.Optional(
      Type.String({
        description:
          'A string that specifies the type ID of the object to which the association is related.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PublicAssociationInListFilter',
    description:
      'The PublicAssociationInListFilter component is used to define a filter that applies to associations within a list. It specifies the criteria for filtering associations based on their type, category, and related object types. This component is typically used as part of a request to filter results in list-related operations.',
    examples: [null],
  },
)

export type PublicAssociationInListFilter = Static<typeof PublicAssociationInListFilterSchema>

export const PublicPageViewAnalyticsFilterSchema = Type.Object(
  {
    coalescingRefineBy: Type.Optional(
      Type.Union(
        [
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ],
        {
          description:
            'An optional property that defines the method for refining the filter by coalescing multiple conditions. It can be one of several predefined refine types.',
          examples: [null],
        },
      ),
    ),
    enableTracking: Type.Optional(
      Type.Boolean({
        description:
          'A boolean value that indicates whether tracking is enabled for the page view analytics filter.',
        examples: [null],
      }),
    ),
    filterType: Type.Optional(
      Type.Literal('PAGE_VIEW', {
        description:
          'A string representing the type of filter being applied. This property determines the category of the filter used in the analytics.',
        examples: [null],
        default: 'PAGE_VIEW',
      }),
    ),
    operator: Type.String({
      description:
        'A string indicating the operator used in the filter, which defines how the filter criteria are applied.',
      examples: [null],
    }),
    pageUrl: Type.String({
      description:
        'A string representing the specific URL of the page to be tracked or analyzed. This property is used to filter analytics data based on page URL.',
      examples: [null],
    }),
    pruningRefineBy: Type.Optional(
      Type.Union(
        [
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ],
        {
          description:
            'An optional property that specifies the method for refining the filter by pruning conditions. It can be one of several predefined refine types.',
          examples: [null],
        },
      ),
    ),
  },
  {
    ref: 'PublicPageViewAnalyticsFilter',
    description:
      'The PublicPageViewAnalyticsFilter component is used to define filters for page view analytics within the HubSpot API. It specifies the criteria for tracking and analyzing page views, including the type of filter, operator, and specific page URL. This component is typically used in contexts where page view data needs to be filtered or refined for analytics purposes.',
    examples: [null],
  },
)

export type PublicPageViewAnalyticsFilter = Static<typeof PublicPageViewAnalyticsFilterSchema>

export const PublicCtaAnalyticsFilterSchema = Type.Object(
  {
    coalescingRefineBy: Type.Optional(
      Type.Union(
        [
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ],
        {
          description:
            'An optional refinement criterion that can be one of several types, such as number of occurrences or time-based refinements.',
          examples: [null],
        },
      ),
    ),
    ctaName: Type.String({
      description: 'The name of the Call-To-Action being filtered for in the analytics data.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('CTA', {
        description: "A string indicating the type of filter being applied. Defaults to 'CTA'.",
        examples: [null],
        default: 'CTA',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operation to be performed by the filter.',
      examples: [null],
    }),
    pruningRefineBy: Type.Optional(
      Type.Union(
        [
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ],
        {
          description:
            'An optional refinement criterion used to further narrow down the filter results, similar to coalescingRefineBy.',
          examples: [null],
        },
      ),
    ),
  },
  {
    ref: 'PublicCtaAnalyticsFilter',
    description:
      'Represents a filter for analyzing Call-To-Action (CTA) interactions in HubSpot. This component is used to specify criteria for filtering CTA analytics data, such as the type of filter, operator, and specific CTA name.',
    examples: [null],
  },
)

export type PublicCtaAnalyticsFilter = Static<typeof PublicCtaAnalyticsFilterSchema>

export const PublicEventAnalyticsFilterSchema = Type.Object(
  {
    coalescingRefineBy: Type.Optional(
      Type.Union(
        [
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ],
        {
          description:
            'An optional property that allows for additional refinement of the filter criteria using a coalescing method. It can be one of several predefined refinement types.',
          examples: [null],
        },
      ),
    ),
    eventId: Type.String({
      description:
        'A string representing the unique identifier of the event to be filtered. This property is required.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('EVENT', {
        description:
          'A string representing the type of filter being applied. This property is required.',
        examples: [null],
        default: 'EVENT',
      }),
    ),
    operator: Type.String({
      description:
        'A string that specifies the operator used in the filter. This property is required.',
      examples: [null],
    }),
    pruningRefineBy: Type.Optional(
      Type.Union(
        [
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ],
        {
          description:
            'An optional property that allows for additional refinement of the filter criteria using a pruning method. It can be one of several predefined refinement types.',
          examples: [null],
        },
      ),
    ),
  },
  {
    ref: 'PublicEventAnalyticsFilter',
    description:
      'The PublicEventAnalyticsFilter is a schema used to define filters for event analytics within the HubSpot API. It is used to specify criteria for filtering event data based on various parameters and is typically utilized in analytics and reporting contexts.',
    examples: [null],
  },
)

export type PublicEventAnalyticsFilter = Static<typeof PublicEventAnalyticsFilterSchema>

export const PublicFormSubmissionFilterSchema = Type.Object(
  {
    coalescingRefineBy: Type.Optional(
      Type.Union(
        [
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ],
        {
          description:
            'An optional refinement criterion used to coalesce form submissions based on specific conditions. It can be one of several types, similar to pruningRefineBy.',
          examples: [null],
        },
      ),
    ),
    filterType: Type.Optional(
      Type.Literal('FORM_SUBMISSION', {
        description:
          "A string that specifies the type of filter being applied. The default value is 'FORM_SUBMISSION'.",
        examples: [null],
        default: 'FORM_SUBMISSION',
      }),
    ),
    formId: Type.Optional(
      Type.String({
        description:
          'A string representing the unique identifier of the form to which the filter applies.',
        examples: [null],
      }),
    ),
    operator: Type.Union([Type.Literal('FILLED_OUT'), Type.Literal('NOT_FILLED_OUT')], {
      description:
        "A string that defines the operation to be performed by the filter. Valid values include 'FILLED_OUT' and 'NOT_FILLED_OUT'.",
      examples: [null],
    }),
    pruningRefineBy: Type.Optional(
      Type.Union(
        [
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ],
        {
          description:
            'An optional refinement criterion that further specifies the conditions for pruning form submissions. It can be one of several types, such as number of occurrences or timestamp comparisons.',
          examples: [null],
        },
      ),
    ),
  },
  {
    ref: 'PublicFormSubmissionFilter',
    description:
      'The PublicFormSubmissionFilter component is used to define criteria for filtering form submissions in HubSpot. It specifies the conditions under which a form submission is considered relevant, such as whether a form was filled out or not. This component is typically used in list filtering operations within the API.',
    examples: [null],
  },
)

export type PublicFormSubmissionFilter = Static<typeof PublicFormSubmissionFilterSchema>

export const PublicFormSubmissionOnPageFilterSchema = Type.Object(
  {
    coalescingRefineBy: Type.Optional(
      Type.Union(
        [
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ],
        {
          description:
            'An optional refinement criterion used to coalesce results based on specific conditions, similar to pruningRefineBy.',
          examples: [null],
        },
      ),
    ),
    filterType: Type.Optional(
      Type.Literal('FORM_SUBMISSION_ON_PAGE', {
        description: "The type of filter applied, which is fixed as 'FORM_SUBMISSION'.",
        examples: [null],
        default: 'FORM_SUBMISSION_ON_PAGE',
      }),
    ),
    formId: Type.Optional(
      Type.String({
        description: 'A string representing the unique identifier of the form to be filtered.',
        examples: [null],
      }),
    ),
    operator: Type.Union([Type.Literal('FILLED_OUT'), Type.Literal('NOT_FILLED_OUT')], {
      description:
        "The operation to be performed by the filter. It is a string and can have values such as 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
      examples: [null],
    }),
    pageId: Type.String({
      description:
        'A string representing the unique identifier of the page where the form submission occurred.',
      examples: [null],
    }),
    pruningRefineBy: Type.Optional(
      Type.Union(
        [
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ],
        {
          description:
            'An optional property that allows further refinement of the filter using various criteria such as occurrences or time ranges.',
          examples: [null],
        },
      ),
    ),
  },
  {
    ref: 'PublicFormSubmissionOnPageFilter',
    description:
      'Represents a filter used to determine form submissions on specific pages in the HubSpot ListAppService API. This component is utilized to filter form submissions based on specific criteria such as form ID and page ID, and is typically used in search or filtering operations.',
    examples: [null],
  },
)

export type PublicFormSubmissionOnPageFilter = Static<typeof PublicFormSubmissionOnPageFilterSchema>

export const PublicEventFilterMetadataSchema = Type.Object(
  {
    operation: Type.Union(
      [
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
      ],
      {
        description:
          'Defines the operation to be applied to the property for filtering. It is a string value.',
        examples: [null],
      },
    ),
    property: Type.String({
      description:
        'Represents the specific property of the event that the filter is targeting. It is a string value.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicEventFilterMetadata',
    description:
      'PublicEventFilterMetadata is a schema used within the ListAppService API to define metadata for event filters. It is utilized to specify the criteria for filtering events based on certain properties and operations.',
    examples: [null],
  },
)

export type PublicEventFilterMetadata = Static<typeof PublicEventFilterMetadataSchema>

export const PublicIntegrationEventFilterSchema = Type.Object(
  {
    eventTypeId: Type.Integer({
      description:
        'A string that uniquely identifies the type of event to be filtered. This property is required.',
      examples: [null],
    }),
    filterLines: Type.Array(PublicEventFilterMetadataSchema, {
      description:
        'An array of filter lines that define additional filtering criteria. Each filter line is an object that specifies conditions for filtering events.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('INTEGRATION_EVENT', {
        description:
          'A string representing the type of filter being applied. This property is required.',
        examples: [null],
        default: 'INTEGRATION_EVENT',
      }),
    ),
  },
  {
    ref: 'PublicIntegrationEventFilter',
    description:
      'The PublicIntegrationEventFilter component is used to define filters for integration events within the HubSpot API. It specifies the criteria for filtering events based on their type and associated filter lines. This component is typically used in contexts where integration event filtering is required, such as in list operations or event processing.',
    examples: [null],
  },
)

export type PublicIntegrationEventFilter = Static<typeof PublicIntegrationEventFilterSchema>

export const PublicEmailSubscriptionFilterSchema = Type.Object(
  {
    acceptedStatuses: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings indicating the statuses that are accepted for the filter.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('EMAIL_SUBSCRIPTION', {
        description:
          "A string indicating the type of filter. The default value is 'EMAIL_SUBSCRIPTION'.",
        examples: [null],
        default: 'EMAIL_SUBSCRIPTION',
      }),
    ),
    subscriptionIds: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings representing the IDs of the subscriptions to filter by.',
      examples: [null],
    }),
    subscriptionType: Type.Optional(
      Type.String({
        description: 'A string representing the type of subscription to filter by.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PublicEmailSubscriptionFilter',
    description:
      'Represents a filter for email subscriptions in a HubSpot account, used to specify criteria for filtering email subscription data. This component is typically used within filter branches to refine search or list operations based on email subscription status and type.',
    examples: [null],
  },
)

export type PublicEmailSubscriptionFilter = Static<typeof PublicEmailSubscriptionFilterSchema>

export const PublicCommunicationSubscriptionFilterSchema = Type.Object(
  {
    acceptedOptStates: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the opt-in states that are accepted for the subscription.',
      examples: [null],
    }),
    businessUnitId: Type.Optional(
      Type.String({
        description:
          'A string representing the ID of the business unit associated with the subscription.',
        examples: [null],
      }),
    ),
    channel: Type.String({
      description: 'A string indicating the communication channel for the subscription.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('COMMUNICATION_SUBSCRIPTION', {
        description:
          "A string representing the type of filter. Defaults to 'COMMUNICATION_SUBSCRIPTION'.",
        examples: [null],
        default: 'COMMUNICATION_SUBSCRIPTION',
      }),
    ),
    subscriptionIds: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings representing the IDs of the subscriptions to be filtered.',
      examples: [null],
    }),
    subscriptionType: Type.String({
      description: 'A string indicating the type of subscription being filtered.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicCommunicationSubscriptionFilter',
    description:
      'Represents a filter for communication subscriptions in the HubSpot API, used to specify criteria for filtering communication subscriptions based on various parameters.',
    examples: [null],
  },
)

export type PublicCommunicationSubscriptionFilter = Static<
  typeof PublicCommunicationSubscriptionFilterSchema
>

export const PublicSurveyMonkeyFilterSchema = Type.Object(
  {
    filterType: Type.Optional(
      Type.Literal('SURVEY_MONKEY', {
        description:
          "A string representing the type of filter. The default value is 'SURVEY_MONKEY_VALUE'.",
        examples: [null],
        default: 'SURVEY_MONKEY',
      }),
    ),
    operator: Type.String({
      description: 'A string that specifies the operation to be performed for the filter.',
      examples: [null],
    }),
    surveyId: Type.String({
      description:
        'A string that uniquely identifies the survey from which the data is being filtered.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicSurveyMonkeyFilter',
    description:
      'Represents a filter used in the ListAppService API to apply conditions based on SurveyMonkey data. This component is utilized when filtering lists by specific survey responses.',
    examples: [null],
  },
)

export type PublicSurveyMonkeyFilter = Static<typeof PublicSurveyMonkeyFilterSchema>

export const PublicSurveyMonkeyValueFilterSchema = Type.Object(
  {
    filterType: Type.Optional(
      Type.Literal('SURVEY_MONKEY_VALUE', {
        description:
          "A string that specifies the type of filter being applied. Default value is 'SURVEY_MONKEY_VALUE'.",
        examples: [null],
        default: 'SURVEY_MONKEY_VALUE',
      }),
    ),
    operator: Type.String({
      description:
        'A string that specifies the operator used in the filter, determining how the survey data should be evaluated against the specified criteria.',
      examples: [null],
    }),
    surveyAnswerColId: Type.Optional(
      Type.String({
        description:
          'A string representing the column identifier for the survey answer being filtered.',
        examples: [null],
      }),
    ),
    surveyAnswerRowId: Type.Optional(
      Type.String({
        description:
          'A string representing the row identifier for the survey answer being filtered.',
        examples: [null],
      }),
    ),
    surveyId: Type.String({
      description: 'A string representing the unique identifier of the SurveyMonkey survey.',
      examples: [null],
    }),
    surveyQuestion: Type.String({
      description:
        'A string indicating the specific question within the survey that the filter is targeting.',
      examples: [null],
    }),
    valueComparison: Type.Union(
      [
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
      ],
      {
        description:
          'An object that defines the operation for comparing values, which can be one of several types such as boolean, number, string, date, or enumeration operations.',
        examples: [null],
      },
    ),
  },
  {
    ref: 'PublicSurveyMonkeyValueFilter',
    description:
      'Represents a filter used to evaluate SurveyMonkey responses within the HubSpot ListAppService API. This component is used to specify criteria for filtering SurveyMonkey survey data based on specific questions and answers.',
    examples: [null],
  },
)

export type PublicSurveyMonkeyValueFilter = Static<typeof PublicSurveyMonkeyValueFilterSchema>

export const PublicWebinarFilterSchema = Type.Object(
  {
    filterType: Type.Optional(
      Type.Literal('WEBINAR', {
        description:
          "A string that specifies the type of filter being applied. The default value is 'WEBINAR'.",
        examples: [null],
        default: 'WEBINAR',
      }),
    ),
    operator: Type.String({
      description: 'A string that defines the operation or condition applied by the filter.',
      examples: [null],
    }),
    webinarId: Type.Optional(
      Type.String({
        description:
          'A string representing the unique identifier of the webinar to which the filter is applied.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PublicWebinarFilter',
    description:
      'Represents a filter used in the context of webinars, specifying the type of filter and its criteria. This component is used to filter webinar-related data based on specific conditions.',
    examples: [null],
  },
)

export type PublicWebinarFilter = Static<typeof PublicWebinarFilterSchema>

export const PublicEmailEventFilterSchema = Type.Object(
  {
    appId: Type.String({
      description: 'A string representing the application ID associated with the email event.',
      examples: [null],
    }),
    clickUrl: Type.Optional(
      Type.String({
        description: 'A string representing the URL that is clicked in the email event.',
        examples: [null],
      }),
    ),
    emailId: Type.String({
      description:
        'A string representing the unique identifier of the email associated with the event.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('EMAIL_EVENT', {
        description:
          'A string representing the type of filter being applied. This property is required.',
        examples: [null],
        default: 'EMAIL_EVENT',
      }),
    ),
    level: Type.String({
      description: 'A string indicating the level of the email event filter.',
      examples: [null],
    }),
    operator: Type.Union(
      [
        Type.Literal('BOUNCED'),
        Type.Literal('LINK_CLICKED'),
        Type.Literal('MARKED_SPAM'),
        Type.Literal('OPENED'),
        Type.Literal('OPENED_BUT_LINK_NOT_CLICKED'),
        Type.Literal('OPENED_BUT_NOT_REPLIED'),
        Type.Literal('RECEIVED'),
        Type.Literal('RECEIVED_BUT_NOT_OPENED'),
        Type.Literal('REPLIED'),
        Type.Literal('SENT'),
        Type.Literal('SENT_BUT_LINK_NOT_CLICKED'),
        Type.Literal('SENT_BUT_NOT_RECEIVED'),
        Type.Literal('UNSUBSCRIBED'),
      ],
      {
        description: 'A string that specifies the operator used in the filter condition.',
        examples: [null],
      },
    ),
    pruningRefineBy: Type.Optional(
      Type.Union(
        [
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ],
        {
          description:
            'An object that provides additional criteria for refining the filter. It can be one of several types such as PublicNumOccurrencesRefineBy, PublicSetOccurrencesRefineBy, etc.',
          examples: [null],
        },
      ),
    ),
  },
  {
    ref: 'PublicEmailEventFilter',
    description:
      'The PublicEmailEventFilter component is used to define filters for email events within the HubSpot API. It specifies criteria for filtering email events based on various properties such as filter type, level, email ID, and more. This component is typically used in scenarios where email event data needs to be filtered or refined according to specific conditions.',
    examples: [null],
  },
)

export type PublicEmailEventFilter = Static<typeof PublicEmailEventFilterSchema>

export const PublicPrivacyAnalyticsFilterSchema = Type.Object(
  {
    filterType: Type.Optional(
      Type.Literal('PRIVACY', {
        description:
          "A string representing the type of filter. The default value is 'PRIVACY_ANALYTICS'.",
        examples: [null],
        default: 'PRIVACY',
      }),
    ),
    operator: Type.String({
      description: 'A string that defines the operator used in the filter condition.',
      examples: [null],
    }),
    privacyName: Type.String({
      description: 'A string that specifies the name of the privacy setting being filtered.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicPrivacyAnalyticsFilter',
    description:
      'The PublicPrivacyAnalyticsFilter is a schema used to define filters related to privacy analytics in the HubSpot API. It is typically used within filter branches to specify conditions based on privacy-related data.',
    examples: [null],
  },
)

export type PublicPrivacyAnalyticsFilter = Static<typeof PublicPrivacyAnalyticsFilterSchema>

export const PublicAdsSearchFilterSchema = Type.Object(
  {
    adNetwork: Type.String({
      description:
        'The advertising network being targeted by the filter. This is a string value indicating the ad network.',
      examples: [null],
    }),
    entityType: Type.String({
      description:
        'The type of entity to which the filter is applied. This is a string value representing the entity type.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('ADS_SEARCH', {
        description:
          'The type of filter being applied. This is a string value that defines the category or nature of the filter.',
        examples: [null],
        default: 'ADS_SEARCH',
      }),
    ),
    operator: Type.String({
      description:
        'The operator used to apply the filter. This is a string value that specifies the logical operation for the filter.',
      examples: [null],
    }),
    searchTermType: Type.String({
      description:
        'The type of search term used in the filter. This is a string value that specifies how the search term is interpreted.',
      examples: [null],
    }),
    searchTerms: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings representing the search terms used in the filter.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicAdsSearchFilter',
    description:
      'The PublicAdsSearchFilter component is used to define filters for searching advertisements within the HubSpot API. It specifies the criteria for filtering ads based on various parameters such as filter type, entity type, search term type, and more.',
    examples: [null],
  },
)

export type PublicAdsSearchFilter = Static<typeof PublicAdsSearchFilterSchema>

export const PublicAdsTimeFilterSchema = Type.Object(
  {
    filterType: Type.Optional(
      Type.Literal('ADS_TIME', {
        description:
          "A string representing the type of filter being applied. The default value is 'ADS_TIME'.",
        examples: [null],
        default: 'ADS_TIME',
      }),
    ),
    pruningRefineBy: Type.Union(
      [
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ],
      {
        description:
          'An optional property that allows further refinement of the filter criteria based on time. It can be one of several types, such as relative or absolute time comparisons.',
        examples: [null],
      },
    ),
  },
  {
    ref: 'PublicAdsTimeFilter',
    description:
      'The PublicAdsTimeFilter component is used to define a filter for advertisements based on time-related criteria. It is typically utilized in scenarios where time-based filtering of ad data is required.',
    examples: [null],
  },
)

export type PublicAdsTimeFilter = Static<typeof PublicAdsTimeFilterSchema>

export const PublicInListFilterMetadataSchema = Type.Object(
  {
    id: Type.String({
      description: 'A string representing the unique identifier for the filter metadata.',
      examples: [null],
    }),
    inListType: Type.String({
      description: 'A string indicating the type of list that the filter applies to.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicInListFilterMetadata',
    description:
      'The PublicInListFilterMetadata component represents metadata information for a filter that checks if an item is part of a list. This component is used within the context of filtering operations in the ListAppService API.',
    examples: [null],
  },
)

export type PublicInListFilterMetadata = Static<typeof PublicInListFilterMetadataSchema>

export const PublicInListFilterSchema = Type.Object(
  {
    filterType: Type.Optional(
      Type.Literal('IN_LIST', {
        description: "A string indicating the type of filter. Defaults to 'IN_LIST'.",
        examples: [null],
        default: 'IN_LIST',
      }),
    ),
    listId: Type.String({
      description:
        'The unique identifier of the list to check for membership, represented as a string.',
      examples: [null],
    }),
    metadata: Type.Optional(PublicInListFilterMetadataSchema),
    operator: Type.String({
      description: 'A string representing the operator used in the filter.',
      examples: [null],
    }),
  },
  {
    ref: 'PublicInListFilter',
    description:
      'Represents a filter used to determine if an item is part of a specified list in HubSpot. This component is used in filtering operations where inclusion in a list is a criterion.',
    examples: [null],
  },
)

export type PublicInListFilter = Static<typeof PublicInListFilterSchema>

export const PublicUnifiedEventsFilterSchema = Type.Object(
  {
    coalescingRefineBy: Type.Optional(
      Type.Union(
        [
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ],
        {
          description:
            'An optional refinement condition used to coalesce events based on specific criteria, such as number of occurrences or time range.',
          examples: [null],
        },
      ),
    ),
    eventTypeId: Type.Optional(
      Type.String({
        description:
          'A string representing the unique identifier for the event type being filtered.',
        examples: [null],
      }),
    ),
    filterLines: Type.Array(PublicEventFilterMetadataSchema, {
      description:
        'An array of filters that are applied to the events. Each filter specifies additional criteria for refining the event data.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('UNIFIED_EVENTS', {
        description: "A string that specifies the type of filter, defaulting to 'UNIFIED_EVENTS'.",
        examples: [null],
        default: 'UNIFIED_EVENTS',
      }),
    ),
    pruningRefineBy: Type.Optional(
      Type.Union(
        [
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ],
        {
          description:
            'An optional refinement condition used to prune the events based on specific criteria, such as number of occurrences or time range.',
          examples: [null],
        },
      ),
    ),
  },
  {
    ref: 'PublicUnifiedEventsFilter',
    description:
      'The PublicUnifiedEventsFilter component is used to define a filter for unified events in the HubSpot API. It specifies the criteria for filtering events based on their type and other refining conditions. This component is typically used within filter branches to refine event data based on specific conditions.',
    examples: [null],
  },
)

export type PublicUnifiedEventsFilter = Static<typeof PublicUnifiedEventsFilterSchema>

export const PublicConstantFilterSchema = Type.Object(
  {
    filterType: Type.Optional(
      Type.Literal('CONSTANT', {
        description:
          "A string that specifies the type of filter. For this component, it is a constant value indicating the filter's nature.",
        examples: [null],
        default: 'CONSTANT',
      }),
    ),
    shouldAccept: Type.Boolean({
      description: 'A boolean indicating whether the filter condition should be accepted or not.',
      examples: [null],
    }),
    source: Type.Optional(
      Type.String({
        description:
          'A string that represents the origin or context of the filter, providing additional information about where or how the filter is applied.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PublicConstantFilter',
    description:
      'The PublicConstantFilter component represents a filter used in the HubSpot ListAppService API to apply constant conditions to lists. It is typically used as part of filter branches to define static criteria that do not change over time.',
    examples: [null],
  },
)

export type PublicConstantFilter = Static<typeof PublicConstantFilterSchema>

export const PublicOrFilterBranchSchema = Type.Cyclic(
  {
    PublicUnifiedEventsFilterBranchSchema: Type.Object(
      {
        coalescingRefineBy: Type.Optional(
          Type.Union(
            [
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ],
            {
              description:
                'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description: 'A string that specifies the ID of the event type being filtered.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
            examples: [null],
            default: 'UNIFIED_EVENTS',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
          examples: [null],
        }),
        pruningRefineBy: Type.Optional(
          Type.Union(
            [
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ],
            {
              description:
                'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
              examples: [null],
            },
          ),
        ),
      },
      {
        description:
          "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
        examples: [null],
      },
    ),
    PublicRestrictedFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('RESTRICTED', {
            description:
              "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
            examples: [null],
            default: 'RESTRICTED',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
            examples: [null],
          },
        ),
      },
      {
        description:
          'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
        examples: [null],
      },
    ),
    PublicNotAnyFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used in the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ANY', {
            description:
              "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
            examples: [null],
            default: 'NOT_ANY',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
            examples: [null],
          },
        ),
      },
      {
        description:
          'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
        examples: [null],
      },
    ),
    PublicNotAllFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
            examples: [null],
            default: 'NOT_ALL',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
            examples: [null],
          },
        ),
      },
      {
        description:
          "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
        examples: [null],
      },
    ),
    PublicAssociationFilterBranchSchema: Type.Object(
      {
        associationCategory: Type.String({
          description: 'A string that categorizes the type of association being filtered.',
          examples: [null],
        }),
        associationTypeId: Type.Integer({
          description: 'An integer representing the type ID of the association.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that defines the logical operator for combining filters within this branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
            examples: [null],
            default: 'ASSOCIATION',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of nested filter branches, allowing for complex logical groupings of filters.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the type ID of the object involved in the association.',
          examples: [null],
        }),
        operator: Type.String({
          description: 'A string that specifies the operator used in the filter logic.',
          examples: [null],
        }),
      },
      {
        description:
          'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
        examples: [null],
      },
    ),
    PublicAndFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('AND', {
            description: "A string indicating the type of filter branch. Defaults to 'AND'.",
            examples: [null],
            default: 'AND',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
            examples: [null],
          },
        ),
      },
      {
        description:
          "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
        examples: [null],
      },
    ),
    PublicOrFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description:
            'A string representing the operator used to combine the filters within the branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string indicating the type of filter branch, which is 'OR' for this component.",
            examples: [null],
            default: 'OR',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
            examples: [null],
          },
        ),
      },
      {
        description:
          "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
        examples: [null],
      },
    ),
  },
  'PublicOrFilterBranchSchema',
  { ref: 'PublicOrFilterBranch' },
)

export type PublicOrFilterBranch = Static<typeof PublicOrFilterBranchSchema>

export const PublicAndFilterBranchSchema = Type.Cyclic(
  {
    PublicUnifiedEventsFilterBranchSchema: Type.Object(
      {
        coalescingRefineBy: Type.Optional(
          Type.Union(
            [
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ],
            {
              description:
                'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description: 'A string that specifies the ID of the event type being filtered.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
            examples: [null],
            default: 'UNIFIED_EVENTS',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
          examples: [null],
        }),
        pruningRefineBy: Type.Optional(
          Type.Union(
            [
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ],
            {
              description:
                'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
              examples: [null],
            },
          ),
        ),
      },
      {
        description:
          "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
        examples: [null],
      },
    ),
    PublicRestrictedFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('RESTRICTED', {
            description:
              "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
            examples: [null],
            default: 'RESTRICTED',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
            examples: [null],
          },
        ),
      },
      {
        description:
          'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
        examples: [null],
      },
    ),
    PublicOrFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description:
            'A string representing the operator used to combine the filters within the branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string indicating the type of filter branch, which is 'OR' for this component.",
            examples: [null],
            default: 'OR',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
            examples: [null],
          },
        ),
      },
      {
        description:
          "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
        examples: [null],
      },
    ),
    PublicNotAnyFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used in the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ANY', {
            description:
              "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
            examples: [null],
            default: 'NOT_ANY',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
            examples: [null],
          },
        ),
      },
      {
        description:
          'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
        examples: [null],
      },
    ),
    PublicNotAllFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
            examples: [null],
            default: 'NOT_ALL',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
            examples: [null],
          },
        ),
      },
      {
        description:
          "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
        examples: [null],
      },
    ),
    PublicAssociationFilterBranchSchema: Type.Object(
      {
        associationCategory: Type.String({
          description: 'A string that categorizes the type of association being filtered.',
          examples: [null],
        }),
        associationTypeId: Type.Integer({
          description: 'An integer representing the type ID of the association.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that defines the logical operator for combining filters within this branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
            examples: [null],
            default: 'ASSOCIATION',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of nested filter branches, allowing for complex logical groupings of filters.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the type ID of the object involved in the association.',
          examples: [null],
        }),
        operator: Type.String({
          description: 'A string that specifies the operator used in the filter logic.',
          examples: [null],
        }),
      },
      {
        description:
          'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
        examples: [null],
      },
    ),
    PublicAndFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('AND', {
            description: "A string indicating the type of filter branch. Defaults to 'AND'.",
            examples: [null],
            default: 'AND',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
            examples: [null],
          },
        ),
      },
      {
        description:
          "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
        examples: [null],
      },
    ),
  },
  'PublicAndFilterBranchSchema',
  { ref: 'PublicAndFilterBranch' },
)

export type PublicAndFilterBranch = Static<typeof PublicAndFilterBranchSchema>

export const PublicNotAllFilterBranchSchema = Type.Cyclic(
  {
    PublicUnifiedEventsFilterBranchSchema: Type.Object(
      {
        coalescingRefineBy: Type.Optional(
          Type.Union(
            [
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ],
            {
              description:
                'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description: 'A string that specifies the ID of the event type being filtered.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
            examples: [null],
            default: 'UNIFIED_EVENTS',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
          examples: [null],
        }),
        pruningRefineBy: Type.Optional(
          Type.Union(
            [
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ],
            {
              description:
                'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
              examples: [null],
            },
          ),
        ),
      },
      {
        description:
          "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
        examples: [null],
      },
    ),
    PublicRestrictedFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('RESTRICTED', {
            description:
              "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
            examples: [null],
            default: 'RESTRICTED',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
            examples: [null],
          },
        ),
      },
      {
        description:
          'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
        examples: [null],
      },
    ),
    PublicOrFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description:
            'A string representing the operator used to combine the filters within the branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string indicating the type of filter branch, which is 'OR' for this component.",
            examples: [null],
            default: 'OR',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
            examples: [null],
          },
        ),
      },
      {
        description:
          "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
        examples: [null],
      },
    ),
    PublicNotAnyFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used in the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ANY', {
            description:
              "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
            examples: [null],
            default: 'NOT_ANY',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
            examples: [null],
          },
        ),
      },
      {
        description:
          'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
        examples: [null],
      },
    ),
    PublicAssociationFilterBranchSchema: Type.Object(
      {
        associationCategory: Type.String({
          description: 'A string that categorizes the type of association being filtered.',
          examples: [null],
        }),
        associationTypeId: Type.Integer({
          description: 'An integer representing the type ID of the association.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that defines the logical operator for combining filters within this branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
            examples: [null],
            default: 'ASSOCIATION',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of nested filter branches, allowing for complex logical groupings of filters.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the type ID of the object involved in the association.',
          examples: [null],
        }),
        operator: Type.String({
          description: 'A string that specifies the operator used in the filter logic.',
          examples: [null],
        }),
      },
      {
        description:
          'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
        examples: [null],
      },
    ),
    PublicAndFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('AND', {
            description: "A string indicating the type of filter branch. Defaults to 'AND'.",
            examples: [null],
            default: 'AND',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
            examples: [null],
          },
        ),
      },
      {
        description:
          "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
        examples: [null],
      },
    ),
    PublicNotAllFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
            examples: [null],
            default: 'NOT_ALL',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
            examples: [null],
          },
        ),
      },
      {
        description:
          "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
        examples: [null],
      },
    ),
  },
  'PublicNotAllFilterBranchSchema',
  { ref: 'PublicNotAllFilterBranch' },
)

export type PublicNotAllFilterBranch = Static<typeof PublicNotAllFilterBranchSchema>

export const PublicNotAnyFilterBranchSchema = Type.Cyclic(
  {
    PublicUnifiedEventsFilterBranchSchema: Type.Object(
      {
        coalescingRefineBy: Type.Optional(
          Type.Union(
            [
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ],
            {
              description:
                'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description: 'A string that specifies the ID of the event type being filtered.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
            examples: [null],
            default: 'UNIFIED_EVENTS',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
          examples: [null],
        }),
        pruningRefineBy: Type.Optional(
          Type.Union(
            [
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ],
            {
              description:
                'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
              examples: [null],
            },
          ),
        ),
      },
      {
        description:
          "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
        examples: [null],
      },
    ),
    PublicRestrictedFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('RESTRICTED', {
            description:
              "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
            examples: [null],
            default: 'RESTRICTED',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
            examples: [null],
          },
        ),
      },
      {
        description:
          'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
        examples: [null],
      },
    ),
    PublicOrFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description:
            'A string representing the operator used to combine the filters within the branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string indicating the type of filter branch, which is 'OR' for this component.",
            examples: [null],
            default: 'OR',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
            examples: [null],
          },
        ),
      },
      {
        description:
          "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
        examples: [null],
      },
    ),
    PublicNotAllFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
            examples: [null],
            default: 'NOT_ALL',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
            examples: [null],
          },
        ),
      },
      {
        description:
          "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
        examples: [null],
      },
    ),
    PublicAssociationFilterBranchSchema: Type.Object(
      {
        associationCategory: Type.String({
          description: 'A string that categorizes the type of association being filtered.',
          examples: [null],
        }),
        associationTypeId: Type.Integer({
          description: 'An integer representing the type ID of the association.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that defines the logical operator for combining filters within this branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
            examples: [null],
            default: 'ASSOCIATION',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of nested filter branches, allowing for complex logical groupings of filters.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the type ID of the object involved in the association.',
          examples: [null],
        }),
        operator: Type.String({
          description: 'A string that specifies the operator used in the filter logic.',
          examples: [null],
        }),
      },
      {
        description:
          'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
        examples: [null],
      },
    ),
    PublicAndFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('AND', {
            description: "A string indicating the type of filter branch. Defaults to 'AND'.",
            examples: [null],
            default: 'AND',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
            examples: [null],
          },
        ),
      },
      {
        description:
          "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
        examples: [null],
      },
    ),
    PublicNotAnyFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used in the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ANY', {
            description:
              "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
            examples: [null],
            default: 'NOT_ANY',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
            examples: [null],
          },
        ),
      },
      {
        description:
          'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
        examples: [null],
      },
    ),
  },
  'PublicNotAnyFilterBranchSchema',
  { ref: 'PublicNotAnyFilterBranch' },
)

export type PublicNotAnyFilterBranch = Static<typeof PublicNotAnyFilterBranchSchema>

export const PublicRestrictedFilterBranchSchema = Type.Cyclic(
  {
    PublicUnifiedEventsFilterBranchSchema: Type.Object(
      {
        coalescingRefineBy: Type.Optional(
          Type.Union(
            [
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ],
            {
              description:
                'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description: 'A string that specifies the ID of the event type being filtered.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
            examples: [null],
            default: 'UNIFIED_EVENTS',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
          examples: [null],
        }),
        pruningRefineBy: Type.Optional(
          Type.Union(
            [
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ],
            {
              description:
                'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
              examples: [null],
            },
          ),
        ),
      },
      {
        description:
          "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
        examples: [null],
      },
    ),
    PublicOrFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description:
            'A string representing the operator used to combine the filters within the branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string indicating the type of filter branch, which is 'OR' for this component.",
            examples: [null],
            default: 'OR',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
            examples: [null],
          },
        ),
      },
      {
        description:
          "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
        examples: [null],
      },
    ),
    PublicNotAnyFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used in the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ANY', {
            description:
              "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
            examples: [null],
            default: 'NOT_ANY',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
            examples: [null],
          },
        ),
      },
      {
        description:
          'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
        examples: [null],
      },
    ),
    PublicNotAllFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
            examples: [null],
            default: 'NOT_ALL',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
            examples: [null],
          },
        ),
      },
      {
        description:
          "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
        examples: [null],
      },
    ),
    PublicAssociationFilterBranchSchema: Type.Object(
      {
        associationCategory: Type.String({
          description: 'A string that categorizes the type of association being filtered.',
          examples: [null],
        }),
        associationTypeId: Type.Integer({
          description: 'An integer representing the type ID of the association.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that defines the logical operator for combining filters within this branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
            examples: [null],
            default: 'ASSOCIATION',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of nested filter branches, allowing for complex logical groupings of filters.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the type ID of the object involved in the association.',
          examples: [null],
        }),
        operator: Type.String({
          description: 'A string that specifies the operator used in the filter logic.',
          examples: [null],
        }),
      },
      {
        description:
          'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
        examples: [null],
      },
    ),
    PublicAndFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('AND', {
            description: "A string indicating the type of filter branch. Defaults to 'AND'.",
            examples: [null],
            default: 'AND',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
            examples: [null],
          },
        ),
      },
      {
        description:
          "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
        examples: [null],
      },
    ),
    PublicRestrictedFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('RESTRICTED', {
            description:
              "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
            examples: [null],
            default: 'RESTRICTED',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
            examples: [null],
          },
        ),
      },
      {
        description:
          'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
        examples: [null],
      },
    ),
  },
  'PublicRestrictedFilterBranchSchema',
  { ref: 'PublicRestrictedFilterBranch' },
)

export type PublicRestrictedFilterBranch = Static<typeof PublicRestrictedFilterBranchSchema>

export const PublicUnifiedEventsFilterBranchSchema = Type.Cyclic(
  {
    PublicRestrictedFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('RESTRICTED', {
            description:
              "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
            examples: [null],
            default: 'RESTRICTED',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
            examples: [null],
          },
        ),
      },
      {
        description:
          'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
        examples: [null],
      },
    ),
    PublicOrFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description:
            'A string representing the operator used to combine the filters within the branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string indicating the type of filter branch, which is 'OR' for this component.",
            examples: [null],
            default: 'OR',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
            examples: [null],
          },
        ),
      },
      {
        description:
          "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
        examples: [null],
      },
    ),
    PublicNotAnyFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used in the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ANY', {
            description:
              "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
            examples: [null],
            default: 'NOT_ANY',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
            examples: [null],
          },
        ),
      },
      {
        description:
          'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
        examples: [null],
      },
    ),
    PublicNotAllFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
            examples: [null],
            default: 'NOT_ALL',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
            examples: [null],
          },
        ),
      },
      {
        description:
          "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
        examples: [null],
      },
    ),
    PublicAssociationFilterBranchSchema: Type.Object(
      {
        associationCategory: Type.String({
          description: 'A string that categorizes the type of association being filtered.',
          examples: [null],
        }),
        associationTypeId: Type.Integer({
          description: 'An integer representing the type ID of the association.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that defines the logical operator for combining filters within this branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
            examples: [null],
            default: 'ASSOCIATION',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of nested filter branches, allowing for complex logical groupings of filters.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the type ID of the object involved in the association.',
          examples: [null],
        }),
        operator: Type.String({
          description: 'A string that specifies the operator used in the filter logic.',
          examples: [null],
        }),
      },
      {
        description:
          'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
        examples: [null],
      },
    ),
    PublicAndFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('AND', {
            description: "A string indicating the type of filter branch. Defaults to 'AND'.",
            examples: [null],
            default: 'AND',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
            examples: [null],
          },
        ),
      },
      {
        description:
          "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
        examples: [null],
      },
    ),
    PublicUnifiedEventsFilterBranchSchema: Type.Object(
      {
        coalescingRefineBy: Type.Optional(
          Type.Union(
            [
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ],
            {
              description:
                'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description: 'A string that specifies the ID of the event type being filtered.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
            examples: [null],
            default: 'UNIFIED_EVENTS',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
          examples: [null],
        }),
        pruningRefineBy: Type.Optional(
          Type.Union(
            [
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ],
            {
              description:
                'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
              examples: [null],
            },
          ),
        ),
      },
      {
        description:
          "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
        examples: [null],
      },
    ),
  },
  'PublicUnifiedEventsFilterBranchSchema',
  { ref: 'PublicUnifiedEventsFilterBranch' },
)

export type PublicUnifiedEventsFilterBranch = Static<typeof PublicUnifiedEventsFilterBranchSchema>

export const PublicAssociationFilterBranchSchema = Type.Cyclic(
  {
    PublicUnifiedEventsFilterBranchSchema: Type.Object(
      {
        coalescingRefineBy: Type.Optional(
          Type.Union(
            [
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ],
            {
              description:
                'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description: 'A string that specifies the ID of the event type being filtered.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
            examples: [null],
            default: 'UNIFIED_EVENTS',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
          examples: [null],
        }),
        pruningRefineBy: Type.Optional(
          Type.Union(
            [
              PublicNumOccurrencesRefineBySchema,
              PublicSetOccurrencesRefineBySchema,
              PublicRelativeComparativeTimestampRefineBySchema,
              PublicRelativeRangedTimestampRefineBySchema,
              PublicAbsoluteComparativeTimestampRefineBySchema,
              PublicAbsoluteRangedTimestampRefineBySchema,
              PublicAllHistoryRefineBySchema,
              PublicTimePointOperationSchema,
              PublicRangedTimeOperationSchema,
            ],
            {
              description:
                'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
              examples: [null],
            },
          ),
        ),
      },
      {
        description:
          "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
        examples: [null],
      },
    ),
    PublicRestrictedFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('RESTRICTED', {
            description:
              "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
            examples: [null],
            default: 'RESTRICTED',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
            examples: [null],
          },
        ),
      },
      {
        description:
          'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
        examples: [null],
      },
    ),
    PublicOrFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description:
            'A string representing the operator used to combine the filters within the branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string indicating the type of filter branch, which is 'OR' for this component.",
            examples: [null],
            default: 'OR',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
            examples: [null],
          },
        ),
      },
      {
        description:
          "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
        examples: [null],
      },
    ),
    PublicNotAnyFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used in the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ANY', {
            description:
              "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
            examples: [null],
            default: 'NOT_ANY',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
            examples: [null],
          },
        ),
      },
      {
        description:
          'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
        examples: [null],
      },
    ),
    PublicNotAllFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
            examples: [null],
            default: 'NOT_ALL',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
            examples: [null],
          },
        ),
      },
      {
        description:
          "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
        examples: [null],
      },
    ),
    PublicAndFilterBranchSchema: Type.Object(
      {
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('AND', {
            description: "A string indicating the type of filter branch. Defaults to 'AND'.",
            examples: [null],
            default: 'AND',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
            examples: [null],
          },
        ),
      },
      {
        description:
          "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
        examples: [null],
      },
    ),
    PublicAssociationFilterBranchSchema: Type.Object(
      {
        associationCategory: Type.String({
          description: 'A string that categorizes the type of association being filtered.',
          examples: [null],
        }),
        associationTypeId: Type.Integer({
          description: 'An integer representing the type ID of the association.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that defines the logical operator for combining filters within this branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
            examples: [null],
            default: 'ASSOCIATION',
          }),
        ),
        filterBranches: Type.Array(
          Type.Union(
            [
              Type.Ref('PublicOrFilterBranchSchema'),
              Type.Ref('PublicAndFilterBranchSchema'),
              Type.Ref('PublicNotAllFilterBranchSchema'),
              Type.Ref('PublicNotAnyFilterBranchSchema'),
              Type.Ref('PublicRestrictedFilterBranchSchema'),
              Type.Ref('PublicUnifiedEventsFilterBranchSchema'),
              Type.Ref('PublicAssociationFilterBranchSchema'),
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of nested filter branches, allowing for complex logical groupings of filters.',
            examples: [null],
          },
        ),
        filters: Type.Array(
          Type.Union(
            [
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
            ],
            { examples: [null] },
          ),
          {
            description:
              'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the type ID of the object involved in the association.',
          examples: [null],
        }),
        operator: Type.String({
          description: 'A string that specifies the operator used in the filter logic.',
          examples: [null],
        }),
      },
      {
        description:
          'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
        examples: [null],
      },
    ),
  },
  'PublicAssociationFilterBranchSchema',
  { ref: 'PublicAssociationFilterBranch' },
)

export type PublicAssociationFilterBranch = Static<typeof PublicAssociationFilterBranchSchema>

export const PublicListPermissionsSchema = Type.Object(
  {
    teamsWithEditAccess: Type.Array(Type.Integer({ examples: [null] }), {
      description:
        'An array of integers representing the IDs of teams that have edit access to the list.',
      examples: [null],
    }),
    usersWithEditAccess: Type.Array(Type.Integer({ examples: [null] }), {
      description:
        'An array of integers representing the IDs of users that have edit access to the list.',
      examples: [null],
    }),
  },
  { ref: 'PublicListPermissions', examples: [null] },
)

export type PublicListPermissions = Static<typeof PublicListPermissionsSchema>

export const PublicMembershipSettingsSchema = Type.Object(
  {
    includeUnassigned: Type.Optional(
      Type.Boolean({
        description:
          'A boolean indicating whether to include unassigned records in the membership settings.',
        examples: [null],
      }),
    ),
    membershipTeamId: Type.Optional(
      Type.Integer({
        description:
          'A string representing the unique identifier of the team associated with the membership settings.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicMembershipSettings', examples: [null] },
)

export type PublicMembershipSettings = Static<typeof PublicMembershipSettingsSchema>

export const ListCreateRequestSchema = Type.Object(
  {
    customProperties: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'An object containing custom properties for the list. These properties allow for additional customization of the list.',
        examples: [null],
      }),
    ),
    filterBranch: Type.Optional(
      Type.Union(
        [
          PublicOrFilterBranchSchema,
          PublicAndFilterBranchSchema,
          PublicNotAllFilterBranchSchema,
          PublicNotAnyFilterBranchSchema,
          PublicRestrictedFilterBranchSchema,
          PublicUnifiedEventsFilterBranchSchema,
          PublicAssociationFilterBranchSchema,
        ],
        {
          description:
            'An object that defines the filter criteria for the list. It determines which records are included in the list based on specified conditions.',
          examples: [null],
        },
      ),
    ),
    listFolderId: Type.Optional(
      Type.Integer({
        description:
          'A string representing the ID of the folder where the list will be stored. This helps in organizing lists into folders.',
        examples: [null],
      }),
    ),
    listPermissions: Type.Optional(PublicListPermissionsSchema),
    membershipSettings: Type.Optional(PublicMembershipSettingsSchema),
    name: Type.String({
      description:
        'A string representing the name of the list. This is used to identify the list within the system.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description:
        'A string indicating the type of objects that the list will contain. This helps in categorizing the list based on the object type.',
      examples: [null],
    }),
    processingType: Type.String({
      description:
        'A string that specifies the processing type of the list. It defines how the list is processed within the system.',
      examples: [null],
    }),
  },
  { ref: 'ListCreateRequest', examples: [null] },
)

export type ListCreateRequest = Static<typeof ListCreateRequestSchema>

export const PublicObjectListSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the list was created, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdById: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the user who created the list, represented as a string.',
        examples: [null],
      }),
    ),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the list was deleted, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    filterBranch: Type.Optional(
      Type.Union(
        [
          PublicOrFilterBranchSchema,
          PublicAndFilterBranchSchema,
          PublicNotAllFilterBranchSchema,
          PublicNotAnyFilterBranchSchema,
          PublicRestrictedFilterBranchSchema,
          PublicUnifiedEventsFilterBranchSchema,
          PublicAssociationFilterBranchSchema,
        ],
        {
          description:
            'An object representing the filter branch applied to the list, which can be one of several types of filter branches.',
          examples: [null],
        },
      ),
    ),
    filtersUpdatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The date and time when the list's filters were last updated, in ISO 8601 format.",
        examples: [null],
      }),
    ),
    listId: Type.String({
      description: 'The unique identifier for the list, represented as a string.',
      examples: [null],
    }),
    listPermissions: Type.Optional(PublicListPermissionsSchema),
    listVersion: Type.Integer({
      description: 'An integer indicating the version of the list.',
      examples: [null],
    }),
    membershipSettings: Type.Optional(PublicMembershipSettingsSchema),
    name: Type.String({
      description: 'The name of the list, represented as a string.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description:
        'The unique identifier for the type of object associated with the list, represented as a string.',
      examples: [null],
    }),
    processingStatus: Type.String({
      description: 'A string representing the current processing status of the list.',
      examples: [null],
    }),
    processingType: Type.String({
      description: 'A string indicating the type of processing applied to the list.',
      examples: [null],
    }),
    size: Type.Optional(
      Type.Integer({
        description: 'An integer representing the size of the list.',
        examples: [null],
      }),
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the list was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    updatedById: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the user who last updated the list, represented as a string.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicObjectList', examples: [null] },
)

export type PublicObjectList = Static<typeof PublicObjectListSchema>

export const ListCreateResponseSchema = Type.Object(
  { list: PublicObjectListSchema },
  { ref: 'ListCreateResponse', examples: [null] },
)

export type ListCreateResponse = Static<typeof ListCreateResponseSchema>

export const ListFetchResponseSchema = Type.Object(
  { list: PublicObjectListSchema },
  { ref: 'ListFetchResponse', examples: [null] },
)

export type ListFetchResponse = Static<typeof ListFetchResponseSchema>

export const ListFilterUpdateRequestSchema = Type.Object(
  {
    filterBranch: Type.Union(
      [
        PublicOrFilterBranchSchema,
        PublicAndFilterBranchSchema,
        PublicNotAllFilterBranchSchema,
        PublicNotAnyFilterBranchSchema,
        PublicRestrictedFilterBranchSchema,
        PublicUnifiedEventsFilterBranchSchema,
        PublicAssociationFilterBranchSchema,
      ],
      {
        description:
          'A complex object that defines the structure and logic of the filters to be applied to the list. It can include various types of filter branches and filters, allowing for detailed and specific filtering criteria.',
        examples: [null],
      },
    ),
  },
  { ref: 'ListFilterUpdateRequest', examples: [null] },
)

export type ListFilterUpdateRequest = Static<typeof ListFilterUpdateRequestSchema>

export const ListFolderCreateRequestSchema = Type.Object(
  {
    name: Type.String({
      description: 'A string representing the name of the folder to be created.',
      examples: [null],
    }),
    parentFolderId: Type.Optional(
      Type.String({
        description:
          'A string representing the unique identifier of the parent folder under which the new folder will be created.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ListFolderCreateRequest', examples: [null] },
)

export type ListFolderCreateRequest = Static<typeof ListFolderCreateRequestSchema>

export const PublicListFolderSchema = Type.Cyclic(
  {
    PublicListFolderSchema: Type.Object(
      {
        childLists: Type.Array(Type.Integer({ examples: [null] }), {
          description:
            'An array of strings, each representing the unique identifier of a list that is a direct child of this folder.',
          examples: [null],
        }),
        childNodes: Type.Array(Type.Ref('PublicListFolderSchema'), {
          description:
            'An array of strings, each representing the unique identifier of a child node, which could be either a folder or a list.',
          examples: [null],
        }),
        createdAt: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The date and time when the folder was created, in ISO 8601 format.',
            examples: [null],
          }),
        ),
        id: Type.String({
          description: 'The unique identifier for the folder, represented as a string.',
          examples: [null],
        }),
        name: Type.Optional(
          Type.String({
            description: 'The name of the folder, represented as a string.',
            examples: [null],
          }),
        ),
        parentFolderId: Type.String({
          description:
            'The unique identifier of the parent folder, represented as a string. This indicates the hierarchical structure of folders.',
          examples: [null],
        }),
        updatedAt: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The date and time when the folder was last updated, in ISO 8601 format.',
            examples: [null],
          }),
        ),
        updatedContentsAt: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'The date and time when the contents of the folder were last updated, in ISO 8601 format.',
            examples: [null],
          }),
        ),
        userId: Type.Optional(
          Type.Integer({
            description:
              'The unique identifier of the user who created or last updated the folder, represented as a string.',
            examples: [null],
          }),
        ),
      },
      { examples: [null] },
    ),
  },
  'PublicListFolderSchema',
  { ref: 'PublicListFolder' },
)

export type PublicListFolder = Static<typeof PublicListFolderSchema>

export const ListFolderCreateResponseSchema = Type.Object(
  { folder: PublicListFolderSchema },
  { ref: 'ListFolderCreateResponse', examples: [null] },
)

export type ListFolderCreateResponse = Static<typeof ListFolderCreateResponseSchema>

export const ListFolderFetchResponseSchema = Type.Object(
  { folder: PublicListFolderSchema },
  { ref: 'ListFolderFetchResponse', examples: [null] },
)

export type ListFolderFetchResponse = Static<typeof ListFolderFetchResponseSchema>

export const ListMoveRequestSchema = Type.Object(
  {
    listId: Type.String({
      description: 'The unique identifier of the list to be moved. It is a string.',
      examples: [null],
    }),
    newFolderId: Type.String({
      description:
        'The unique identifier of the folder where the list will be moved to. It is a string.',
      examples: [null],
    }),
  },
  { ref: 'ListMoveRequest', examples: [null] },
)

export type ListMoveRequest = Static<typeof ListMoveRequestSchema>

export const ListSearchRequestSchema = Type.Object(
  {
    additionalProperties: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing additional properties to include in the search.',
      examples: [null],
    }),
    count: Type.Optional(
      Type.Integer({
        description: 'An integer specifying the number of results to return.',
        examples: [null],
      }),
    ),
    listIds: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings specifying the IDs of the lists to search.',
      examples: [null],
    }),
    objectTypeId: Type.Optional(
      Type.String({
        description: 'A string representing the object type ID to filter the lists.',
        examples: [null],
      }),
    ),
    offset: Type.Integer({
      description:
        'An integer used for pagination, indicating the starting point for the search results.',
      examples: [null],
    }),
    processingTypes: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings indicating the types of processing to apply to the search results.',
      examples: [null],
    }),
    query: Type.Optional(
      Type.String({
        description: 'A string representing the search query to filter the lists.',
        examples: [null],
      }),
    ),
    sort: Type.Optional(
      Type.String({
        description: 'A string specifying the sorting criteria for the search results.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ListSearchRequest', examples: [null] },
)

export type ListSearchRequest = Static<typeof ListSearchRequestSchema>

export const PublicObjectListSearchResultSchema = Type.Object(
  {
    additionalProperties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing additional properties of the list, with each property represented as a string.',
      examples: [null],
    }),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the list was created, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdById: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the user who created the list, represented as a string.',
        examples: [null],
      }),
    ),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the list was deleted, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    filtersUpdatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "The date and time when the list's filters were last updated, in ISO 8601 format.",
        examples: [null],
      }),
    ),
    listId: Type.String({
      description: 'The unique identifier for the list, represented as a string.',
      examples: [null],
    }),
    listVersion: Type.Integer({
      description: 'An integer indicating the version of the list.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the list, represented as a string.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description:
        'The unique identifier for the type of object associated with the list, represented as a string.',
      examples: [null],
    }),
    processingStatus: Type.String({
      description: 'A string representing the current processing status of the list.',
      examples: [null],
    }),
    processingType: Type.String({
      description: 'A string indicating the type of processing applied to the list.',
      examples: [null],
    }),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the list was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    updatedById: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the user who last updated the list, represented as a string.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicObjectListSearchResult', examples: [null] },
)

export type PublicObjectListSearchResult = Static<typeof PublicObjectListSearchResultSchema>

export const ListSearchResponseSchema = Type.Object(
  {
    hasMore: Type.Boolean({
      description:
        'A boolean indicating whether there are more results available beyond the current page.',
      examples: [null],
    }),
    lists: Type.Array(PublicObjectListSearchResultSchema, {
      description:
        'An array of objects representing the lists found in the search, each conforming to the PublicObjectListSearchResult schema.',
      examples: [null],
    }),
    offset: Type.Integer({
      description:
        'An integer indicating the position in the list of results where the current page starts.',
      examples: [null],
    }),
    total: Type.Integer({
      description: 'An integer indicating the total number of lists found by the search.',
      examples: [null],
    }),
  },
  { ref: 'ListSearchResponse', examples: [null] },
)

export type ListSearchResponse = Static<typeof ListSearchResponseSchema>

export const ListSizeDataPointSchema = Type.Object(
  {
    size: Type.Integer({
      description: 'An integer representing the size of the list at the given timestamp.',
      examples: [null],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description:
        'A Unix timestamp in milliseconds indicating the specific point in time when the list size was recorded.',
      examples: [null],
    }),
  },
  { ref: 'ListSizeDataPoint', examples: [null] },
)

export type ListSizeDataPoint = Static<typeof ListSizeDataPointSchema>

export const ListSizeAndEditHistoryResponseSchema = Type.Object(
  {
    editHistory: Type.Array(Type.String({ format: 'date-time', examples: [null] }), {
      description:
        'An array of date-time strings indicating the timestamps of edits made to the list.',
      examples: [null],
    }),
    sizeHistory: Type.Array(ListSizeDataPointSchema, {
      description:
        'An array of ListSizeDataPoint objects representing the historical size data of the list.',
      examples: [null],
    }),
  },
  { ref: 'ListSizeAndEditHistoryResponse', examples: [null] },
)

export type ListSizeAndEditHistoryResponse = Static<typeof ListSizeAndEditHistoryResponseSchema>

export const ListUpdateResponseSchema = Type.Object(
  { updatedList: Type.Optional(PublicObjectListSchema) },
  { ref: 'ListUpdateResponse', examples: [null] },
)

export type ListUpdateResponse = Static<typeof ListUpdateResponseSchema>

export const ListsByIdResponseSchema = Type.Object(
  {
    lists: Type.Array(PublicObjectListSchema, {
      description:
        'An array of PublicObjectList objects, each representing a list retrieved by its ID. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'ListsByIdResponse', examples: [null] },
)

export type ListsByIdResponse = Static<typeof ListsByIdResponseSchema>

export const MembershipChangeRequestSchema = Type.Object(
  {
    recordIdsToAdd: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the unique identifiers of records to be added to the list.',
      examples: [null],
    }),
    recordIdsToRemove: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the unique identifiers of records to be removed from the list.',
      examples: [null],
    }),
  },
  { ref: 'MembershipChangeRequest', examples: [null] },
)

export type MembershipChangeRequest = Static<typeof MembershipChangeRequestSchema>

export const MembershipsUpdateResponseSchema = Type.Object(
  {
    recordIdsMissing: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the IDs of records that were not found or could not be processed during the update.',
      examples: [null],
    }),
    recordIdsRemoved: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the IDs of records that were successfully removed from the list.',
      examples: [null],
    }),
    recordsIdsAdded: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the IDs of records that were successfully added to the list.',
      examples: [null],
    }),
  },
  { ref: 'MembershipsUpdateResponse', examples: [null] },
)

export type MembershipsUpdateResponse = Static<typeof MembershipsUpdateResponseSchema>

export const PublicMigrationMappingSchema = Type.Object(
  {
    legacyListId: Type.String({
      description:
        'The legacy list ID from the previous system. This is a string that represents the list ID in the legacy system.',
      examples: [null],
    }),
    listId: Type.String({
      description:
        'The new list ID in the HubSpot system. This is a string that uniquely identifies the list in the current system.',
      examples: [null],
    }),
  },
  { ref: 'PublicMigrationMapping', examples: [null] },
)

export type PublicMigrationMapping = Static<typeof PublicMigrationMappingSchema>

export const PublicBatchMigrationMappingSchema = Type.Object(
  {
    legacyListIdsToIdsMapping: Type.Array(PublicMigrationMappingSchema, {
      description:
        'An array of PublicMigrationMapping objects that map legacy list IDs to their corresponding new IDs.',
      examples: [null],
    }),
    missingLegacyListIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing legacy list IDs that could not be found or migrated.',
      examples: [null],
    }),
  },
  { ref: 'PublicBatchMigrationMapping', examples: [null] },
)

export type PublicBatchMigrationMapping = Static<typeof PublicBatchMigrationMappingSchema>

export const PublicListConversionDateSchema = Type.Object(
  {
    conversionType: Type.Optional(
      Type.Literal('CONVERSION_DATE', {
        description:
          'A string that indicates the type of conversion event. It specifies what kind of conversion has taken place.',
        examples: [null],
        default: 'CONVERSION_DATE',
      }),
    ),
    day: Type.Integer({
      description:
        'An integer representing the day of the month when the conversion event occurred.',
      examples: [null],
    }),
    month: Type.Integer({
      description:
        'An integer representing the month of the year when the conversion event occurred.',
      examples: [null],
    }),
    year: Type.Integer({
      description: 'An integer representing the year when the conversion event occurred.',
      examples: [null],
    }),
  },
  { ref: 'PublicListConversionDate', examples: [null] },
)

export type PublicListConversionDate = Static<typeof PublicListConversionDateSchema>

export const PublicListConversionInactivitySchema = Type.Object(
  {
    conversionType: Type.Optional(
      Type.Literal('INACTIVITY', {
        description:
          "A string that specifies the type of conversion, with a default value of 'INACTIVITY'.",
        examples: [null],
        default: 'INACTIVITY',
      }),
    ),
    offset: Type.Integer({
      description:
        'An integer indicating the offset value used in conjunction with the time unit to determine inactivity.',
      examples: [null],
    }),
    timeUnit: Type.Union([Type.Literal('DAY'), Type.Literal('MONTH'), Type.Literal('WEEK')], {
      description:
        "A string representing the unit of time for measuring inactivity. Valid values include 'DAY', 'WEEK', and 'MONTH'.",
      examples: [null],
    }),
  },
  { ref: 'PublicListConversionInactivity', examples: [null] },
)

export type PublicListConversionInactivity = Static<typeof PublicListConversionInactivitySchema>

export const PublicListConversionResponseSchema = Type.Object(
  {
    convertedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A string in date-time format indicating when the conversion was completed.',
        examples: [null],
      }),
    ),
    listId: Type.String({
      description:
        'A string representing the unique identifier of the list that is being converted.',
      examples: [null],
    }),
    requestedConversionTime: Type.Optional(
      Type.Union([PublicListConversionDateSchema, PublicListConversionInactivitySchema], {
        description: 'A string in date-time format indicating when the conversion was requested.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicListConversionResponse', examples: [null] },
)

export type PublicListConversionResponse = Static<typeof PublicListConversionResponseSchema>

export const PublicListConversionTimeSchema = Type.Union(
  [PublicListConversionDateSchema, PublicListConversionInactivitySchema],
  { ref: 'PublicListConversionTime', examples: [null] },
)

export type PublicListConversionTime = Static<typeof PublicListConversionTimeSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
