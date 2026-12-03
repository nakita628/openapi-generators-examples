import { t } from 'elysia'

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'A string token used as a cursor to retrieve the next page of results. It is returned as the `paging.next.after` JSON property in a paged response.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A URL string that provides a direct link to the next page of results.',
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
      description:
        'A string token used to identify the position in the list before the current page, enabling navigation to the previous page.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A URL string that provides a direct link to the previous page of results.',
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

export const JoinTimeAndRecordIdSchema = t.Object(
  {
    membershipTimestamp: t.Date({
      example: null,
      description:
        'The timestamp indicating when the record was added to the list. It is represented as a string in date-time format.',
    }),
    recordId: t.String({
      example: null,
      description:
        'The unique identifier for the record within the list. It is represented as a string.',
    }),
  },
  { example: null },
)

export const ApiCollectionResponseJoinTimeAndRecordIdSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(JoinTimeAndRecordIdSchema, {
      example: null,
      description: 'An array of objects, each containing join time and record ID information.',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'An integer representing the total number of results available.',
      }),
    ),
  },
  { example: null },
)

export const RecordListMembershipSchema = t.Object(
  {
    firstAddedTimestamp: t.Date({
      example: null,
      description:
        'The date and time when the record was first added to the list, in ISO 8601 format.',
    }),
    isPublicList: t.Optional(
      t.Boolean({ example: null, description: 'A boolean indicating whether the list is public.' }),
    ),
    lastAddedTimestamp: t.Date({
      example: null,
      description:
        'The date and time when the record was last added to the list, in ISO 8601 format.',
    }),
    listId: t.String({
      example: null,
      description: 'The unique identifier of the list. It is a string value.',
    }),
    listVersion: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The version number of the list, represented as an integer.',
    }),
  },
  { example: null },
)

export const ApiCollectionResponseRecordListMembershipSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(RecordListMembershipSchema, {
      example: null,
      description:
        'An array of record list memberships, each detailing the membership of a record in a list.',
    }),
    total: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'An integer representing the total number of record list memberships available.',
      }),
    ),
  },
  { example: null },
)

export const RecordIdInputSchema = t.Object(
  {
    objectTypeId: t.String({
      example: null,
      description:
        'A string representing the unique identifier of the object type associated with the record.',
    }),
    recordId: t.String({
      example: null,
      description: 'A string representing the unique identifier of the record.',
    }),
  },
  { example: null },
)

export const BatchInputRecordIdInputSchema = t.Object(
  {
    inputs: t.Array(RecordIdInputSchema, {
      example: null,
      description:
        'An array of record ID inputs. Each element is a string representing a unique record ID to be processed in the batch operation.',
    }),
  },
  { example: null },
)

export const RecordIdWithMembershipsSchema = t.Object(
  {
    objectTypeId: t.String({
      example: null,
      description:
        'The identifier for the type of object the record belongs to, represented as a string.',
    }),
    recordId: t.String({
      example: null,
      description: 'The unique identifier for the record, represented as a string.',
    }),
    recordListMemberships: t.Array(RecordListMembershipSchema, {
      example: null,
      description:
        'An array of memberships indicating the lists the record is part of, each containing details like list ID, version, and timestamps of when the record was added.',
    }),
  },
  { example: null },
)

export const BatchResponseRecordIdWithMembershipsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'An object containing additional links related to the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(RecordIdWithMembershipsSchema, {
      example: null,
      description:
        'An array of results from the batch operation, each containing record IDs and their associated memberships.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing a specific error code that identifies the type of error.',
      }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description:
          'An object containing additional context about the error, represented as a map of strings to arrays of strings, which can include specific parameters or values related to the error.',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description:
          "A string indicating the location where the error occurred, such as 'query', 'header', or 'body'.",
      }),
    ),
    message: t.String({
      example: null,
      description: 'A string containing a human-readable description of the error.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'An object providing additional categorization of the error, which may contain further details.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const StandardErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'A string indicating the general category of the error.',
    }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'An object containing additional context about the error, represented as a map of strings to arrays of strings.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description:
        'An array of ErrorDetail objects that provide more specific details about individual errors.',
    }),
    id: t.Optional(
      t.String({
        example: null,
        description: 'A string that uniquely identifies the error instance.',
      }),
    ),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing related links, represented as a map of strings to strings.',
    }),
    message: t.String({
      example: null,
      description: 'A string containing a human-readable explanation of the error.',
    }),
    status: t.String({
      example: null,
      description: 'A string representing the HTTP status code associated with the error.',
    }),
    subCategory: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description: 'An object providing additional categorization of the error.',
        },
      ),
    ),
  },
  { example: null, description: 'Ye olde error' },
)

export const BatchResponseRecordIdWithMembershipsWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch process was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of errors that occurred during the batch process. Each item in the array is a reference to a StandardError schema.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'An object containing additional links related to the batch process. Each key-value pair represents a link name and its URL.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The total number of errors encountered during the batch process.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the batch process was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(RecordIdWithMembershipsSchema, {
      example: null,
      description:
        'An array of results containing record IDs with their memberships. Each item in the array is a reference to a RecordIdWithMemberships schema.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch process started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the batch process. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'A string indicating the category of the error.',
    }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description:
          'An object containing additional context about the error, represented as a map of key-value pairs.',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the error instance, used for tracking and debugging purposes.',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description:
          'An array of ErrorDetail objects, each providing additional information about specific errors that occurred.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'An object containing related links, represented as a map of link names to URLs.',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description: 'A string that provides a human-readable description of the error.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'An object representing a more specific classification of the error within its category.',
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

export const PublicNumOccurrencesRefineBySchema = t.Object(
  {
    maxOccurrences: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer specifying the maximum number of occurrences allowed.',
      }),
    ),
    minOccurrences: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer specifying the minimum number of occurrences required.',
      }),
    ),
    type: t.Literal('NUM_OCCURRENCES', {
      example: null,
      description:
        "A string indicating the type of refinement, which is 'NUM_OCCURRENCES' by default.",
      default: 'NUM_OCCURRENCES',
    }),
  },
  {
    example: null,
    title: 'NUM_OCCURRENCES',
    description:
      'Represents a refinement criterion based on the number of occurrences, used in filtering operations within the ListAppService API. This component is typically used to specify the minimum and maximum number of times an event or condition should occur.',
  },
)

export const PublicSetOccurrencesRefineBySchema = t.Object(
  {
    setType: t.String({
      example: null,
      description: 'A string specifying the set type used for the refinement.',
    }),
    type: t.Literal('SET_OCCURRENCES', {
      example: null,
      description: "A string indicating the type of refinement, which is 'SET_OCCURRENCES'.",
      default: 'SET_OCCURRENCES',
    }),
  },
  {
    example: null,
    title: 'SET_OCCURRENCES',
    description:
      'Represents a refinement criterion for filtering based on a set number of occurrences. This component is used within filter operations to specify how occurrences should be refined.',
  },
)

export const PublicTimeOffsetSchema = t.Object(
  {
    amount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer specifying the amount of time units to offset.',
    }),
    offsetDirection: t.String({
      example: null,
      description:
        "A string indicating the direction of the time offset. Valid values are 'BEFORE' and 'AFTER'.",
    }),
    timeUnit: t.String({
      example: null,
      description:
        "A string representing the unit of time for the offset. Valid values include 'MINUTE', 'HOUR', 'DAY', 'WEEK', 'MONTH', 'QUARTER', and 'YEAR'.",
    }),
  },
  {
    example: null,
    description:
      'The PublicTimeOffset component represents a time offset used in various operations within the API. It is used to specify a direction, unit, and amount of time to offset, typically in contexts where relative time calculations are needed.',
  },
)

export const PublicRelativeComparativeTimestampRefineBySchema = t.Object(
  {
    comparison: t.String({
      example: null,
      description: 'A string that defines the comparison operation to be used in the refinement.',
    }),
    timeOffset: PublicTimeOffsetSchema,
    type: t.Literal('RELATIVE_COMPARATIVE', {
      example: null,
      description:
        "A string that specifies the type of refinement, with the default value 'RELATIVE_COMPARATIVE'.",
      default: 'RELATIVE_COMPARATIVE',
    }),
  },
  {
    example: null,
    title: 'RELATIVE_COMPARATIVE',
    description:
      'Represents a refinement criterion for timestamp-based filters in a relative comparative manner. This component is used to specify conditions for filtering data based on relative time comparisons.',
  },
)

export const PublicRelativeRangedTimestampRefineBySchema = t.Object(
  {
    lowerBoundOffset: PublicTimeOffsetSchema,
    rangeType: t.String({
      example: null,
      description: 'A string that specifies the type of range being applied.',
    }),
    type: t.Literal('RELATIVE_RANGED', {
      example: null,
      description:
        "A string indicating the type of refinement, with a default value of 'RELATIVE_RANGED'.",
      default: 'RELATIVE_RANGED',
    }),
    upperBoundOffset: PublicTimeOffsetSchema,
  },
  {
    example: null,
    title: 'RELATIVE_RANGED',
    description:
      'Represents a refinement filter for timestamp-based criteria within a relative range. It is used in scenarios where filtering by a time range relative to the current time is necessary.',
  },
)

export const PublicAbsoluteComparativeTimestampRefineBySchema = t.Object(
  {
    comparison: t.String({
      example: null,
      description:
        'A string representing the comparison operation to be performed with the timestamp.',
    }),
    timestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the specific timestamp to be used in the comparison, typically expressed as a Unix timestamp in milliseconds.',
    }),
    type: t.Literal('ABSOLUTE_COMPARATIVE', {
      example: null,
      description:
        "A string representing the type of refinement, which is 'ABSOLUTE_COMPARATIVE' by default.",
      default: 'ABSOLUTE_COMPARATIVE',
    }),
  },
  {
    example: null,
    title: 'ABSOLUTE_COMPARATIVE',
    description:
      "The PublicAbsoluteComparativeTimestampRefineBy component is used to refine timestamp-based filters in HubSpot's ListAppService API. It specifies an absolute timestamp and a comparison type to filter data based on specific time criteria.",
  },
)

export const PublicAbsoluteRangedTimestampRefineBySchema = t.Object(
  {
    lowerTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the lower bound of the timestamp range, in Unix time format (milliseconds).',
    }),
    rangeType: t.String({
      example: null,
      description: 'A string that specifies the type of range being used in the filter.',
    }),
    type: t.Literal('ABSOLUTE_RANGED', {
      example: null,
      description:
        "A string that indicates the type of refine by operation, which is 'ABSOLUTE_RANGED'.",
      default: 'ABSOLUTE_RANGED',
    }),
    upperTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the upper bound of the timestamp range, in Unix time format (milliseconds).',
    }),
  },
  {
    example: null,
    title: 'ABSOLUTE_RANGED',
    description:
      'The PublicAbsoluteRangedTimestampRefineBy component is used to define a filter based on an absolute time range. It specifies a fixed lower and upper timestamp to refine results in API requests, particularly for filtering data within a specific time period.',
  },
)

export const PublicAllHistoryRefineBySchema = t.Object(
  {
    type: t.Literal('ALL_HISTORY', {
      example: null,
      description:
        "A string that specifies the type of refinement, with a default value of 'ALL_HISTORY'.",
      default: 'ALL_HISTORY',
    }),
  },
  {
    example: null,
    title: 'ALL_HISTORY',
    description:
      'The PublicAllHistoryRefineBy component is used to specify a refinement criterion that considers all historical data. It is typically used within filter operations to ensure that all past occurrences are taken into account.',
  },
)

export const PublicDatePointSchema = t.Object(
  {
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the day component of the date.',
    }),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour component of the time.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond component of the time.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute component of the time.',
      }),
    ),
    month: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the month component of the date.',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second component of the time.',
      }),
    ),
    timeType: t.Literal('DATE', {
      example: null,
      description: "A string indicating the type of time reference, typically set to 'DATE'.",
      default: 'DATE',
    }),
    timezoneSource: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the source of the timezone information.',
      }),
    ),
    year: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the year component of the date.',
    }),
    zoneId: t.String({
      example: null,
      description: 'A string specifying the identifier for the timezone.',
    }),
  },
  {
    example: null,
    title: 'DATE',
    description:
      'The PublicDatePoint component represents a specific point in time, defined by various time-related properties. It is used within the API to specify or reference exact dates and times, potentially for operations that require precise time points.',
  },
)

export const PublicNowReferenceSchema = t.Object(
  {
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour part of the current time.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond part of the current time.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute part of the current time.',
      }),
    ),
    referenceType: t.Literal('NOW', {
      example: null,
      description:
        "A string that indicates the type of reference. The default value is 'NOW', and it is used to specify that the reference is to the current time.",
      default: 'NOW',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second part of the current time.',
      }),
    ),
  },
  {
    example: null,
    title: 'NOW',
    description:
      'The PublicNowReference component represents a reference to the current time, used within the API to specify or manipulate time-related data. It is utilized in scenarios where the current time is needed as a reference point, such as in time-based operations or calculations.',
  },
)

export const PublicTodayReferenceSchema = t.Object(
  {
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour of the day.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond within the second.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute within the hour.',
      }),
    ),
    referenceType: t.Literal('TODAY', {
      example: null,
      description: "A string indicating the type of reference, which is 'TODAY' by default.",
      default: 'TODAY',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second within the minute.',
      }),
    ),
  },
  {
    example: null,
    title: 'TODAY',
    description:
      "Represents a reference to the current day, used in time-related operations within the API. This component is typically utilized when specifying or manipulating time points relative to today's date.",
  },
)

export const PublicWeekReferenceSchema = t.Object(
  {
    dayOfWeek: t.UnionEnum(
      ['FRIDAY', 'MONDAY', 'SATURDAY', 'SUNDAY', 'THURSDAY', 'TUESDAY', 'WEDNESDAY'],
      {
        example: null,
        description: 'An integer representing the day of the week.',
        default: undefined,
      },
    ),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour of the day.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond of the second.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute of the hour.',
      }),
    ),
    referenceType: t.Literal('WEEK', {
      example: null,
      description: "A string indicating the type of reference, which is 'WEEK' for this component.",
      default: 'WEEK',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second of the minute.',
      }),
    ),
  },
  {
    example: null,
    title: 'WEEK',
    description:
      'Represents a reference to a specific week, including detailed time components. This component is used to specify a particular week and time within that week in various API operations.',
  },
)

export const PublicFiscalQuarterReferenceSchema = t.Object(
  {
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the day of the month.',
    }),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour of the day.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond within the second.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute within the hour.',
      }),
    ),
    month: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the month of the year.',
    }),
    referenceType: t.Literal('FISCAL_QUARTER', {
      example: null,
      description: "A string indicating the type of reference, which is 'FISCAL_QUARTER'.",
      default: 'FISCAL_QUARTER',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second within the minute.',
      }),
    ),
  },
  {
    example: null,
    title: 'FISCAL_QUARTER',
    description:
      'Represents a reference to a specific fiscal quarter, including details such as the time and date components. This component is used to specify or interpret a point in time within a fiscal quarter context.',
  },
)

export const PublicFiscalYearReferenceSchema = t.Object(
  {
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the day of the month.',
    }),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour of the day.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond within the second.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute within the hour.',
      }),
    ),
    month: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the month of the fiscal year.',
    }),
    referenceType: t.Literal('FISCAL_YEAR', {
      example: null,
      description: "A string that indicates the type of reference, which is 'FISCAL_YEAR'.",
      default: 'FISCAL_YEAR',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second within the minute.',
      }),
    ),
  },
  {
    example: null,
    title: 'FISCAL_YEAR',
    description:
      'Represents a reference to a fiscal year in the context of the ListAppService API. It is used to specify a particular time point within a fiscal year, including details such as the month, day, and time components.',
  },
)

export const PublicYearReferenceSchema = t.Object(
  {
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the day of the month.',
    }),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour of the day.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond within the second.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute within the hour.',
      }),
    ),
    month: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the month of the year.',
    }),
    referenceType: t.Literal('YEAR', {
      example: null,
      description: "A string that specifies the type of reference, which is 'YEAR' by default.",
      default: 'YEAR',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second within the minute.',
      }),
    ),
  },
  {
    example: null,
    title: 'YEAR',
    description:
      'The PublicYearReference component represents a reference to a specific year within the API. It is used to define a point in time with detailed granularity, including the year, month, day, and optional time components such as hour, minute, second, and millisecond.',
  },
)

export const PublicQuarterReferenceSchema = t.Object(
  {
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the day of the month.',
    }),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour of the day.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond within the second.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute within the hour.',
      }),
    ),
    month: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the month of the year.',
    }),
    referenceType: t.Literal('QUARTER', {
      example: null,
      description:
        "A string indicating the type of reference, which is 'QUARTER' for this component.",
      default: 'QUARTER',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second within the minute.',
      }),
    ),
  },
  {
    example: null,
    title: 'QUARTER',
    description:
      'Represents a reference to a specific quarter, including details such as the day, month, and time components. This component is used in the API to specify or retrieve information related to a particular quarter.',
  },
)

export const PublicMonthReferenceSchema = t.Object(
  {
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the day of the month.',
    }),
    hour: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the hour of the day.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond within the second.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute within the hour.',
      }),
    ),
    referenceType: t.Literal('MONTH', {
      example: null,
      description: "A string indicating the type of reference, with a default value of 'MONTH'.",
      default: 'MONTH',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second within the minute.',
      }),
    ),
  },
  {
    example: null,
    title: 'MONTH',
    description:
      'Represents a reference to a specific month, including detailed time components. This component is used within the API to specify or manipulate date and time information at the month level.',
  },
)

export const PublicIndexOffsetSchema = t.Object(
  {
    days: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of days to offset.',
      }),
    ),
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of hours to offset.',
      }),
    ),
    milliseconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of milliseconds to offset.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of minutes to offset.',
      }),
    ),
    months: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of months to offset.',
      }),
    ),
    quarters: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of quarters to offset.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of seconds to offset.',
      }),
    ),
    weeks: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of weeks to offset.',
      }),
    ),
    years: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of years to offset.',
      }),
    ),
  },
  {
    example: null,
    description:
      'The PublicIndexOffset component represents a set of time offsets used in various time-related operations within the API. It is utilized to specify adjustments in time units such as years, months, days, etc., and can be used in contexts where time manipulation is required.',
  },
)

export const PublicIndexedTimePointSchema = t.Object(
  {
    indexReference: t.Union(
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
        example: null,
        description:
          "An object that defines the reference point for the indexed time, which can be one of several predefined references like 'now', 'today', or a specific fiscal period.",
      },
    ),
    offset: t.Optional(PublicIndexOffsetSchema),
    timeType: t.Literal('INDEXED', {
      example: null,
      description: "A string indicating the type of time point, with a default value of 'INDEXED'.",
      default: 'INDEXED',
    }),
    timezoneSource: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the source of the timezone information.',
      }),
    ),
    zoneId: t.String({ example: null, description: 'A string specifying the ID of the timezone.' }),
  },
  {
    example: null,
    title: 'INDEXED',
    description:
      "Represents a specific point in time indexed by a reference, used within the API to define time-related operations or filters. It is utilized in contexts where a time point needs to be specified relative to a known index, such as 'now' or 'today'.",
  },
)

export const PublicPropertyReferencedTimeSchema = t.Object(
  {
    property: t.String({
      example: null,
      description: 'A string representing the property that is used to reference the time.',
    }),
    referenceType: t.String({
      example: null,
      description:
        "A string indicating the type of reference, with a default value of 'PROPERTY_REFERENCE'.",
    }),
    timeType: t.Literal('PROPERTY_REFERENCED', {
      example: null,
      description:
        "A string indicating the type of time reference. It defaults to 'PROPERTY_REFERENCE'.",
      default: 'PROPERTY_REFERENCED',
    }),
    timezoneSource: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the source of the timezone information.',
      }),
    ),
    zoneId: t.String({ example: null, description: 'A string specifying the ID of the timezone.' }),
  },
  {
    example: null,
    title: 'PROPERTY_REFERENCED',
    description:
      'The PublicPropertyReferencedTime component represents a specific point in time that is determined by a property value. It is used within the API to specify time-related operations or filters that are based on property values.',
  },
)

export const PublicTimePointOperationSchema = t.Object(
  {
    endpointBehavior: t.Optional(
      t.String({
        example: null,
        description:
          'A string describing the behavior of the endpoint in the context of the time point operation.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the time point.',
    }),
    operationType: t.Literal('TIME_POINT', {
      example: null,
      description: "A string indicating the type of operation, which is 'TIME_POINT' by default.",
      default: 'TIME_POINT',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the time point operation.',
    }),
    propertyParser: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the parser used for the property in the time point operation.',
      }),
    ),
    timePoint: t.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        example: null,
        description:
          'An object representing the specific time point used in the operation. It can be one of several types, such as a date point, indexed time point, or property-referenced time.',
      },
    ),
    type: t.String({
      example: null,
      description: 'A string indicating the specific type of the time point operation.',
    }),
  },
  {
    example: null,
    title: 'TIME_POINT',
    description:
      'Represents a time point operation used in filtering or querying data based on specific time-related criteria. This component is typically used in scenarios where time-based operations are required, such as filtering records by a specific date or time point.',
  },
)

export const PublicRangedTimeOperationSchema = t.Object(
  {
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
    }),
    lowerBoundEndpointBehavior: t.Optional(
      t.String({
        example: null,
        description:
          'A string specifying the behavior of the lower bound endpoint in the time range.',
      }),
    ),
    lowerBoundTimePoint: t.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        example: null,
        description:
          'An object representing the lower bound time point of the range, which can be a date point, indexed time point, or property-referenced time.',
      },
    ),
    operationType: t.String({
      example: null,
      description:
        'A string indicating the operation type, which is related to time range operations.',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the time range operation.',
    }),
    propertyParser: t.Optional(
      t.String({
        example: null,
        description: 'A string that defines the property parser used in the operation.',
      }),
    ),
    type: t.Literal('TIME_RANGED', {
      example: null,
      description: "A string indicating the type of operation, which is 'TIME_RANGED'.",
      default: 'TIME_RANGED',
    }),
    upperBoundEndpointBehavior: t.Optional(
      t.String({
        example: null,
        description:
          'A string specifying the behavior of the upper bound endpoint in the time range.',
      }),
    ),
    upperBoundTimePoint: t.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        example: null,
        description:
          'An object representing the upper bound time point of the range, which can be a date point, indexed time point, or property-referenced time.',
      },
    ),
  },
  {
    example: null,
    title: 'TIME_RANGED',
    description:
      'Represents a time-based range operation used within the ListAppService API to filter or manipulate data based on time constraints. This component is utilized in scenarios where operations need to consider a range of time points, such as filtering records within a specific time frame.',
  },
)

export const PublicBoolPropertyOperationSchema = t.Object(
  {
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
    }),
    operationType: t.Literal('BOOL', {
      example: null,
      description: "A string indicating the type of operation. The default value is 'BOOLEAN'.",
      default: 'BOOL',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the operation.',
    }),
    value: t.Boolean({
      example: null,
      description: 'A boolean representing the value to be used in the operation.',
    }),
  },
  {
    example: null,
    title: 'BOOL',
    description:
      'Represents an operation for boolean properties in a HubSpot account. This component is used to define how boolean properties should be evaluated in various operations, such as filtering or searching.',
  },
)

export const PublicNumberPropertyOperationSchema = t.Object(
  {
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that do not have a value set for the property.',
    }),
    operationType: t.Literal('NUMBER', {
      example: null,
      description: "A string indicating the type of operation. The default value is 'NUMBER'.",
      default: 'NUMBER',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the operation.',
    }),
    value: t.Number({
      example: null,
      description: 'A number representing the value involved in the operation.',
    }),
  },
  {
    example: null,
    title: 'NUMBER',
    description:
      'Represents an operation for handling number properties in a list within the HubSpot ListAppService API. This component is used to define operations that involve number-based criteria, such as filtering or evaluating list items based on numerical values.',
  },
)

export const PublicStringPropertyOperationSchema = t.Object(
  {
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
    }),
    operationType: t.Literal('STRING', {
      example: null,
      description: "A string indicating the type of operation. The default value is 'STRING'.",
      default: 'STRING',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the operation.',
    }),
    value: t.String({
      example: null,
      description: 'A string representing the value involved in the operation.',
    }),
  },
  {
    example: null,
    title: 'STRING',
    description:
      "Represents an operation for handling string properties in the context of HubSpot's ListAppService API. This component is used to define operations on string properties, including specifying the type of operation, the operator to use, and any values involved.",
  },
)

export const PublicDateTimePropertyOperationSchema = t.Object(
  {
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set for the property should be included in the operation.',
    }),
    operationType: t.Literal('DATETIME', {
      example: null,
      description:
        "A string representing the type of operation being performed. The default value is 'DATE_TIME'.",
      default: 'DATETIME',
    }),
    operator: t.String({
      example: null,
      description: 'A string specifying the operator used in the operation.',
    }),
    requiresTimeZoneConversion: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the operation requires conversion based on time zones.',
    }),
    timestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing a Unix timestamp in milliseconds, used as a reference point for the operation.',
    }),
  },
  {
    example: null,
    title: 'DATETIME',
    description:
      'Represents an operation on a date-time property within the HubSpot ListAppService API. This component is used to define operations involving date-time properties, such as filtering or querying data based on specific date-time criteria.',
  },
)

export const PublicRangedDatePropertyOperationSchema = t.Object(
  {
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that do not have a value set for the property.',
    }),
    lowerBound: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the lower bound of the date range, formatted as an int64.',
    }),
    operationType: t.Literal('RANGED_DATE', {
      example: null,
      description:
        "A string that indicates the type of operation, which is 'RANGED_DATE' by default.",
      default: 'RANGED_DATE',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the operation.',
    }),
    requiresTimeZoneConversion: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the operation requires time zone conversion.',
    }),
    upperBound: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the upper bound of the date range, formatted as an int64.',
    }),
  },
  {
    example: null,
    title: 'RANGED_DATE',
    description:
      'Represents an operation for filtering objects based on a date range property, used in contexts where date-based filtering is required. This component is typically used in request bodies to specify criteria for ranged date operations.',
  },
)

export const PublicComparativePropertyUpdatedOperationSchema = t.Object(
  {
    comparisonPropertyName: t.String({
      example: null,
      description: 'A string specifying the name of the property to be compared.',
    }),
    defaultComparisonValue: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the default value to use in the comparison if no other value is set.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
    }),
    operationType: t.Literal('COMPARATIVE_PROPERTY_UPDATED', {
      example: null,
      description: "A string indicating the type of operation. Defaults to 'COMPARATIVE_STRING'.",
      default: 'COMPARATIVE_PROPERTY_UPDATED',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the comparison.',
    }),
  },
  {
    example: null,
    title: 'COMPARATIVE_PROPERTY_UPDATED',
    description:
      'Represents an operation for updating comparative properties in a list within the HubSpot ListAppService API. This component is used to define the criteria for comparing and updating properties based on specified conditions.',
  },
)

export const PublicComparativeDatePropertyOperationSchema = t.Object(
  {
    comparisonPropertyName: t.String({
      example: null,
      description: 'A string specifying the name of the property to be used for comparison.',
    }),
    defaultComparisonValue: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the default value to be used in the comparison if no specific value is set.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that do not have a value set for the property being compared.',
    }),
    operationType: t.Literal('COMPARATIVE_DATE', {
      example: null,
      description:
        "A string indicating the type of operation, with a default value of 'COMPARATIVE_DATE'.",
      default: 'COMPARATIVE_DATE',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the comparison.',
    }),
  },
  {
    example: null,
    title: 'COMPARATIVE_DATE',
    description:
      'The PublicComparativeDatePropertyOperation component represents an operation used to compare date properties within a HubSpot account. It is typically used in contexts where date-based comparisons are necessary, such as filtering or querying records based on specific date criteria.',
  },
)

export const PublicRollingDateRangePropertyOperationSchema = t.Object(
  {
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that do not have a value set for the property being filtered.',
    }),
    numberOfDays: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer specifying the number of days for the rolling date range.',
    }),
    operationType: t.Literal('ROLLING_DATE_RANGE', {
      example: null,
      description:
        "A string indicating the type of operation, which is 'ROLLING_DATE_RANGE' by default.",
      default: 'ROLLING_DATE_RANGE',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the filter operation.',
    }),
    requiresTimeZoneConversion: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the operation requires time zone conversion.',
    }),
  },
  {
    example: null,
    title: 'ROLLING_DATE_RANGE',
    description:
      "The PublicRollingDateRangePropertyOperation component represents a filter operation for properties that involve a rolling date range. It is used in scenarios where you need to filter data based on a dynamic date range, such as the last 'n' days. This component is typically used in request bodies for filtering operations within the API.",
  },
)

export const PublicRollingPropertyUpdatedOperationSchema = t.Object(
  {
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
    }),
    numberOfDays: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer specifying the number of days over which the rolling operation is applied.',
    }),
    operationType: t.Literal('ROLLING_PROPERTY_UPDATED', {
      example: null,
      description:
        "A string indicating the type of operation, defaulting to 'ROLLING_PROPERTY_UPDATED'.",
      default: 'ROLLING_PROPERTY_UPDATED',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the operation.',
    }),
  },
  {
    example: null,
    title: 'ROLLING_PROPERTY_UPDATED',
    description:
      'Represents an operation that updates a property based on a rolling time window. It is used in scenarios where properties need to be updated dynamically over a specified number of days.',
  },
)

export const PublicEnumerationPropertyOperationSchema = t.Object(
  {
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
    }),
    operationType: t.Literal('ENUMERATION', {
      example: null,
      description:
        "A string indicating the type of operation, with a default value of 'ENUMERATION'.",
      default: 'ENUMERATION',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the enumeration operation.',
    }),
    values: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the enumeration values involved in the operation.',
    }),
  },
  {
    example: null,
    title: 'ENUMERATION',
    description:
      'Represents an operation for handling enumeration properties within the API. This component is used to define operations that involve enumeration types, specifying how they should be processed or filtered.',
  },
)

export const PublicAllPropertyTypesOperationSchema = t.Object(
  {
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set for the property should be included in the operation. This property is required.',
    }),
    operationType: t.Literal('ALL_PROPERTY', {
      example: null,
      description:
        'A string indicating the type of operation being performed. This property is required.',
      default: 'ALL_PROPERTY',
    }),
    operator: t.String({
      example: null,
      description:
        'A string representing the operator used in the filter operation. This property is required.',
    }),
  },
  {
    example: null,
    title: 'ALL_PROPERTY',
    description:
      'The PublicAllPropertyTypesOperation component represents a filter operation that can handle various property types within the HubSpot API. It is used to specify conditions for filtering objects based on their properties, and it is typically utilized in search or filter operations.',
  },
)

export const PublicRangedNumberPropertyOperationSchema = t.Object(
  {
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
    }),
    lowerBound: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer specifying the lower bound of the range.',
    }),
    operationType: t.Literal('NUMBER_RANGED', {
      example: null,
      description:
        "A string indicating the type of operation, which is 'RANGED_NUMBER' by default.",
      default: 'NUMBER_RANGED',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the operation.',
    }),
    upperBound: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer specifying the upper bound of the range.',
    }),
  },
  {
    example: null,
    title: 'NUMBER_RANGED',
    description:
      'Represents a ranged number property operation used in the ListAppService API. This component is utilized to define operations that involve numerical properties with specified upper and lower bounds.',
  },
)

export const PublicMultiStringPropertyOperationSchema = t.Object(
  {
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
    }),
    operationType: t.Literal('MULTISTRING', {
      example: null,
      description:
        "A string indicating the type of operation. The default value is 'MULTI_STRING'.",
      default: 'MULTISTRING',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the operation.',
    }),
    values: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings representing the values involved in the operation.',
    }),
  },
  {
    example: null,
    title: 'MULTISTRING',
    description:
      'The PublicMultiStringPropertyOperation component represents an operation that involves multiple string properties. It is used in the context of filtering or processing data where multiple string values need to be considered. This component is typically used as part of a request or response in APIs that handle complex data operations.',
  },
)

export const PublicDatePropertyOperationSchema = t.Object(
  {
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the day component of the date.',
    }),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that do not have a value set for the date property.',
    }),
    month: t.String({
      example: null,
      description: 'An integer representing the month component of the date.',
    }),
    operationType: t.Literal('DATE', {
      example: null,
      description: 'A string indicating the type of operation, specifically for date properties.',
      default: 'DATE',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the date operation.',
    }),
    year: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the year component of the date.',
    }),
  },
  {
    example: null,
    title: 'DATE',
    description:
      'The PublicDatePropertyOperation component represents a date-based operation used within the ListAppService API. It is utilized to specify date-related criteria for filtering or processing data, often as part of a request or response object.',
  },
)

export const PublicCalendarDatePropertyOperationSchema = t.Object(
  {
    fiscalYearStart: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          example: null,
          description:
            'A string indicating the start of the fiscal year, used if the operation involves fiscal year calculations.',
          default: undefined,
        },
      ),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the calendar date property.',
    }),
    operationType: t.Literal('CALENDAR_DATE', {
      example: null,
      description:
        "A string indicating the type of operation. The default value is 'CALENDAR_DATE'.",
      default: 'CALENDAR_DATE',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the operation.',
    }),
    timeUnit: t.String({
      example: null,
      description:
        "A string representing the unit of time used in the operation, such as 'DAY', 'WEEK', 'MONTH', or 'YEAR'.",
    }),
    timeUnitCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'An integer representing the count of the time units involved in the operation.',
      }),
    ),
    useFiscalYear: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether to use the fiscal year in the operation.',
      }),
    ),
  },
  {
    example: null,
    title: 'CALENDAR_DATE',
    description:
      'The PublicCalendarDatePropertyOperation component represents an operation that can be performed on calendar date properties within the HubSpot API. It is used to define operations that involve calendar dates, such as filtering or manipulating date-based data.',
  },
)

export const PublicComparativeStringPropertyOperationSchema = t.Object(
  {
    comparisonPropertyName: t.String({
      example: null,
      description: 'A string specifying the name of the property to be compared.',
    }),
    defaultComparisonValue: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the default value to use in the comparison if the property value is not set.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the property being compared.',
    }),
    operationType: t.Literal('COMPARATIVE_STRING', {
      example: null,
      description: "A string indicating the type of operation. Defaults to 'COMPARATIVE_STRING'.",
      default: 'COMPARATIVE_STRING',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the comparison.',
    }),
  },
  {
    example: null,
    title: 'COMPARATIVE_STRING',
    description:
      'Represents a comparative string property operation used in filtering or querying within the HubSpot API. This component is typically used to compare string properties of objects, allowing for operations based on the comparison results.',
  },
)

export const PublicComparativeNumberPropertyOperationSchema = t.Object(
  {
    comparisonPropertyName: t.String({
      example: null,
      description:
        'The name of the property to be compared, represented as a string. This property is required.',
    }),
    defaultComparisonValue: t.Optional(
      t.String({
        example: null,
        description:
          'The default value used for comparison if no specific value is provided. This is an optional string value.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A required boolean that determines whether objects without a set value for the comparison property should be included in the operation.',
    }),
    operationType: t.Literal('COMPARATIVE_NUMBER', {
      example: null,
      description: 'A required string that defines the type of operation being performed.',
      default: 'COMPARATIVE_NUMBER',
    }),
    operator: t.String({
      example: null,
      description:
        "A required string that specifies the comparison operator to be used, such as 'greater than' or 'less than'.",
    }),
  },
  {
    example: null,
    title: 'COMPARATIVE_NUMBER',
    description:
      'The PublicComparativeNumberPropertyOperation component is used to define operations that compare numerical properties within HubSpot. It is typically used in scenarios where numerical comparisons are needed to filter or evaluate data.',
  },
)

export const PublicPropertyFilterSchema = t.Object(
  {
    filterType: t.Literal('PROPERTY', {
      example: null,
      description:
        'The type of filter being applied. This is a string value that specifies the kind of filter operation.',
      default: 'PROPERTY',
    }),
    operation: t.Union(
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
        example: null,
        description:
          'The specific operation or condition used in the filter. This is a string value that defines how the filter should be applied to the property.',
      },
    ),
    property: t.String({
      example: null,
      description:
        'The name of the property to which the filter is applied. This is a string value representing the property name.',
    }),
  },
  {
    example: null,
    title: 'PROPERTY',
    description:
      'Represents a filter applied to a property within a list in the HubSpot ListAppService API. This component is used to define criteria for filtering list items based on property values.',
  },
)

export const PublicAssociationInListFilterSchema = t.Object(
  {
    associationCategory: t.String({
      example: null,
      description:
        'A string that categorizes the type of association, providing additional context for the filter.',
    }),
    associationTypeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer that identifies the specific type of association that is being filtered.',
    }),
    coalescingRefineBy: t.Union(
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
        example: null,
        description:
          'An optional refinement criterion that can be applied to the filter. It can be one of several types, such as PublicNumOccurrencesRefineBy or PublicRelativeComparativeTimestampRefineBy.',
      },
    ),
    filterType: t.Literal('ASSOCIATION', {
      example: null,
      description:
        "A string that specifies the type of filter being applied. The default value is 'IN_LIST'.",
      default: 'ASSOCIATION',
    }),
    listId: t.String({
      example: null,
      description:
        'A string representing the unique identifier of the list to which the filter is applied.',
    }),
    operator: t.String({
      example: null,
      description:
        'A string that defines the operator used in the filter. This determines how the filter criteria are applied.',
    }),
    toObjectType: t.Optional(
      t.String({
        example: null,
        description:
          'A string that describes the type of object to which the association is related.',
      }),
    ),
    toObjectTypeId: t.Optional(
      t.String({
        example: null,
        description:
          'A string that specifies the type ID of the object to which the association is related.',
      }),
    ),
  },
  {
    example: null,
    title: 'ASSOCIATION',
    description:
      'The PublicAssociationInListFilter component is used to define a filter that applies to associations within a list. It specifies the criteria for filtering associations based on their type, category, and related object types. This component is typically used as part of a request to filter results in list-related operations.',
  },
)

export const PublicPageViewAnalyticsFilterSchema = t.Object(
  {
    coalescingRefineBy: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An optional property that defines the method for refining the filter by coalescing multiple conditions. It can be one of several predefined refine types.',
        },
      ),
    ),
    enableTracking: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean value that indicates whether tracking is enabled for the page view analytics filter.',
      }),
    ),
    filterType: t.Literal('PAGE_VIEW', {
      example: null,
      description:
        'A string representing the type of filter being applied. This property determines the category of the filter used in the analytics.',
      default: 'PAGE_VIEW',
    }),
    operator: t.String({
      example: null,
      description:
        'A string indicating the operator used in the filter, which defines how the filter criteria are applied.',
    }),
    pageUrl: t.String({
      example: null,
      description:
        'A string representing the specific URL of the page to be tracked or analyzed. This property is used to filter analytics data based on page URL.',
    }),
    pruningRefineBy: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An optional property that specifies the method for refining the filter by pruning conditions. It can be one of several predefined refine types.',
        },
      ),
    ),
  },
  {
    example: null,
    title: 'PAGE_VIEW',
    description:
      'The PublicPageViewAnalyticsFilter component is used to define filters for page view analytics within the HubSpot API. It specifies the criteria for tracking and analyzing page views, including the type of filter, operator, and specific page URL. This component is typically used in contexts where page view data needs to be filtered or refined for analytics purposes.',
  },
)

export const PublicCtaAnalyticsFilterSchema = t.Object(
  {
    coalescingRefineBy: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An optional refinement criterion that can be one of several types, such as number of occurrences or time-based refinements.',
        },
      ),
    ),
    ctaName: t.String({
      example: null,
      description: 'The name of the Call-To-Action being filtered for in the analytics data.',
    }),
    filterType: t.Literal('CTA', {
      example: null,
      description: "A string indicating the type of filter being applied. Defaults to 'CTA'.",
      default: 'CTA',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operation to be performed by the filter.',
    }),
    pruningRefineBy: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An optional refinement criterion used to further narrow down the filter results, similar to coalescingRefineBy.',
        },
      ),
    ),
  },
  {
    example: null,
    title: 'CTA',
    description:
      'Represents a filter for analyzing Call-To-Action (CTA) interactions in HubSpot. This component is used to specify criteria for filtering CTA analytics data, such as the type of filter, operator, and specific CTA name.',
  },
)

export const PublicEventAnalyticsFilterSchema = t.Object(
  {
    coalescingRefineBy: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An optional property that allows for additional refinement of the filter criteria using a coalescing method. It can be one of several predefined refinement types.',
        },
      ),
    ),
    eventId: t.String({
      example: null,
      description:
        'A string representing the unique identifier of the event to be filtered. This property is required.',
    }),
    filterType: t.Literal('EVENT', {
      example: null,
      description:
        'A string representing the type of filter being applied. This property is required.',
      default: 'EVENT',
    }),
    operator: t.String({
      example: null,
      description:
        'A string that specifies the operator used in the filter. This property is required.',
    }),
    pruningRefineBy: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An optional property that allows for additional refinement of the filter criteria using a pruning method. It can be one of several predefined refinement types.',
        },
      ),
    ),
  },
  {
    example: null,
    title: 'EVENT',
    description:
      'The PublicEventAnalyticsFilter is a schema used to define filters for event analytics within the HubSpot API. It is used to specify criteria for filtering event data based on various parameters and is typically utilized in analytics and reporting contexts.',
  },
)

export const PublicFormSubmissionFilterSchema = t.Object(
  {
    coalescingRefineBy: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An optional refinement criterion used to coalesce form submissions based on specific conditions. It can be one of several types, similar to pruningRefineBy.',
        },
      ),
    ),
    filterType: t.Literal('FORM_SUBMISSION', {
      example: null,
      description:
        "A string that specifies the type of filter being applied. The default value is 'FORM_SUBMISSION'.",
      default: 'FORM_SUBMISSION',
    }),
    formId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the unique identifier of the form to which the filter applies.',
      }),
    ),
    operator: t.UnionEnum(['FILLED_OUT', 'NOT_FILLED_OUT'], {
      example: null,
      description:
        "A string that defines the operation to be performed by the filter. Valid values include 'FILLED_OUT' and 'NOT_FILLED_OUT'.",
      default: undefined,
    }),
    pruningRefineBy: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An optional refinement criterion that further specifies the conditions for pruning form submissions. It can be one of several types, such as number of occurrences or timestamp comparisons.',
        },
      ),
    ),
  },
  {
    example: null,
    title: 'FORM_SUBMISSION',
    description:
      'The PublicFormSubmissionFilter component is used to define criteria for filtering form submissions in HubSpot. It specifies the conditions under which a form submission is considered relevant, such as whether a form was filled out or not. This component is typically used in list filtering operations within the API.',
  },
)

export const PublicFormSubmissionOnPageFilterSchema = t.Object(
  {
    coalescingRefineBy: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An optional refinement criterion used to coalesce results based on specific conditions, similar to pruningRefineBy.',
        },
      ),
    ),
    filterType: t.Literal('FORM_SUBMISSION_ON_PAGE', {
      example: null,
      description: "The type of filter applied, which is fixed as 'FORM_SUBMISSION'.",
      default: 'FORM_SUBMISSION_ON_PAGE',
    }),
    formId: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the unique identifier of the form to be filtered.',
      }),
    ),
    operator: t.UnionEnum(['FILLED_OUT', 'NOT_FILLED_OUT'], {
      example: null,
      description:
        "The operation to be performed by the filter. It is a string and can have values such as 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
      default: undefined,
    }),
    pageId: t.String({
      example: null,
      description:
        'A string representing the unique identifier of the page where the form submission occurred.',
    }),
    pruningRefineBy: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An optional property that allows further refinement of the filter using various criteria such as occurrences or time ranges.',
        },
      ),
    ),
  },
  {
    example: null,
    title: 'FORM_SUBMISSION_ON_PAGE',
    description:
      'Represents a filter used to determine form submissions on specific pages in the HubSpot ListAppService API. This component is utilized to filter form submissions based on specific criteria such as form ID and page ID, and is typically used in search or filtering operations.',
  },
)

export const PublicEventFilterMetadataSchema = t.Object(
  {
    operation: t.Union(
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
        example: null,
        description:
          'Defines the operation to be applied to the property for filtering. It is a string value.',
      },
    ),
    property: t.String({
      example: null,
      description:
        'Represents the specific property of the event that the filter is targeting. It is a string value.',
    }),
  },
  {
    example: null,
    description:
      'PublicEventFilterMetadata is a schema used within the ListAppService API to define metadata for event filters. It is utilized to specify the criteria for filtering events based on certain properties and operations.',
  },
)

export const PublicIntegrationEventFilterSchema = t.Object(
  {
    eventTypeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'A string that uniquely identifies the type of event to be filtered. This property is required.',
    }),
    filterLines: t.Array(PublicEventFilterMetadataSchema, {
      example: null,
      description:
        'An array of filter lines that define additional filtering criteria. Each filter line is an object that specifies conditions for filtering events.',
    }),
    filterType: t.Literal('INTEGRATION_EVENT', {
      example: null,
      description:
        'A string representing the type of filter being applied. This property is required.',
      default: 'INTEGRATION_EVENT',
    }),
  },
  {
    example: null,
    title: 'INTEGRATION_EVENT',
    description:
      'The PublicIntegrationEventFilter component is used to define filters for integration events within the HubSpot API. It specifies the criteria for filtering events based on their type and associated filter lines. This component is typically used in contexts where integration event filtering is required, such as in list operations or event processing.',
  },
)

export const PublicEmailSubscriptionFilterSchema = t.Object(
  {
    acceptedStatuses: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings indicating the statuses that are accepted for the filter.',
    }),
    filterType: t.Literal('EMAIL_SUBSCRIPTION', {
      example: null,
      description:
        "A string indicating the type of filter. The default value is 'EMAIL_SUBSCRIPTION'.",
      default: 'EMAIL_SUBSCRIPTION',
    }),
    subscriptionIds: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings representing the IDs of the subscriptions to filter by.',
    }),
    subscriptionType: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the type of subscription to filter by.',
      }),
    ),
  },
  {
    example: null,
    title: 'EMAIL_SUBSCRIPTION',
    description:
      'Represents a filter for email subscriptions in a HubSpot account, used to specify criteria for filtering email subscription data. This component is typically used within filter branches to refine search or list operations based on email subscription status and type.',
  },
)

export const PublicCommunicationSubscriptionFilterSchema = t.Object(
  {
    acceptedOptStates: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the opt-in states that are accepted for the subscription.',
    }),
    businessUnitId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the ID of the business unit associated with the subscription.',
      }),
    ),
    channel: t.String({
      example: null,
      description: 'A string indicating the communication channel for the subscription.',
    }),
    filterType: t.Literal('COMMUNICATION_SUBSCRIPTION', {
      example: null,
      description:
        "A string representing the type of filter. Defaults to 'COMMUNICATION_SUBSCRIPTION'.",
      default: 'COMMUNICATION_SUBSCRIPTION',
    }),
    subscriptionIds: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings representing the IDs of the subscriptions to be filtered.',
    }),
    subscriptionType: t.String({
      example: null,
      description: 'A string indicating the type of subscription being filtered.',
    }),
  },
  {
    example: null,
    title: 'COMMUNICATION_SUBSCRIPTION',
    description:
      'Represents a filter for communication subscriptions in the HubSpot API, used to specify criteria for filtering communication subscriptions based on various parameters.',
  },
)

export const PublicSurveyMonkeyFilterSchema = t.Object(
  {
    filterType: t.Literal('SURVEY_MONKEY', {
      example: null,
      description:
        "A string representing the type of filter. The default value is 'SURVEY_MONKEY_VALUE'.",
      default: 'SURVEY_MONKEY',
    }),
    operator: t.String({
      example: null,
      description: 'A string that specifies the operation to be performed for the filter.',
    }),
    surveyId: t.String({
      example: null,
      description:
        'A string that uniquely identifies the survey from which the data is being filtered.',
    }),
  },
  {
    example: null,
    title: 'SURVEY_MONKEY',
    description:
      'Represents a filter used in the ListAppService API to apply conditions based on SurveyMonkey data. This component is utilized when filtering lists by specific survey responses.',
  },
)

export const PublicSurveyMonkeyValueFilterSchema = t.Object(
  {
    filterType: t.Literal('SURVEY_MONKEY_VALUE', {
      example: null,
      description:
        "A string that specifies the type of filter being applied. Default value is 'SURVEY_MONKEY_VALUE'.",
      default: 'SURVEY_MONKEY_VALUE',
    }),
    operator: t.String({
      example: null,
      description:
        'A string that specifies the operator used in the filter, determining how the survey data should be evaluated against the specified criteria.',
    }),
    surveyAnswerColId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the column identifier for the survey answer being filtered.',
      }),
    ),
    surveyAnswerRowId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the row identifier for the survey answer being filtered.',
      }),
    ),
    surveyId: t.String({
      example: null,
      description: 'A string representing the unique identifier of the SurveyMonkey survey.',
    }),
    surveyQuestion: t.String({
      example: null,
      description:
        'A string indicating the specific question within the survey that the filter is targeting.',
    }),
    valueComparison: t.Union(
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
        example: null,
        description:
          'An object that defines the operation for comparing values, which can be one of several types such as boolean, number, string, date, or enumeration operations.',
      },
    ),
  },
  {
    example: null,
    title: 'SURVEY_MONKEY_VALUE',
    description:
      'Represents a filter used to evaluate SurveyMonkey responses within the HubSpot ListAppService API. This component is used to specify criteria for filtering SurveyMonkey survey data based on specific questions and answers.',
  },
)

export const PublicWebinarFilterSchema = t.Object(
  {
    filterType: t.Literal('WEBINAR', {
      example: null,
      description:
        "A string that specifies the type of filter being applied. The default value is 'WEBINAR'.",
      default: 'WEBINAR',
    }),
    operator: t.String({
      example: null,
      description: 'A string that defines the operation or condition applied by the filter.',
    }),
    webinarId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the unique identifier of the webinar to which the filter is applied.',
      }),
    ),
  },
  {
    example: null,
    title: 'WEBINAR',
    description:
      'Represents a filter used in the context of webinars, specifying the type of filter and its criteria. This component is used to filter webinar-related data based on specific conditions.',
  },
)

export const PublicEmailEventFilterSchema = t.Object(
  {
    appId: t.String({
      example: null,
      description: 'A string representing the application ID associated with the email event.',
    }),
    clickUrl: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the URL that is clicked in the email event.',
      }),
    ),
    emailId: t.String({
      example: null,
      description:
        'A string representing the unique identifier of the email associated with the event.',
    }),
    filterType: t.Literal('EMAIL_EVENT', {
      example: null,
      description:
        'A string representing the type of filter being applied. This property is required.',
      default: 'EMAIL_EVENT',
    }),
    level: t.String({
      example: null,
      description: 'A string indicating the level of the email event filter.',
    }),
    operator: t.UnionEnum(
      [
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
      ],
      {
        example: null,
        description: 'A string that specifies the operator used in the filter condition.',
        default: undefined,
      },
    ),
    pruningRefineBy: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An object that provides additional criteria for refining the filter. It can be one of several types such as PublicNumOccurrencesRefineBy, PublicSetOccurrencesRefineBy, etc.',
        },
      ),
    ),
  },
  {
    example: null,
    title: 'EMAIL_EVENT',
    description:
      'The PublicEmailEventFilter component is used to define filters for email events within the HubSpot API. It specifies criteria for filtering email events based on various properties such as filter type, level, email ID, and more. This component is typically used in scenarios where email event data needs to be filtered or refined according to specific conditions.',
  },
)

export const PublicPrivacyAnalyticsFilterSchema = t.Object(
  {
    filterType: t.Literal('PRIVACY', {
      example: null,
      description:
        "A string representing the type of filter. The default value is 'PRIVACY_ANALYTICS'.",
      default: 'PRIVACY',
    }),
    operator: t.String({
      example: null,
      description: 'A string that defines the operator used in the filter condition.',
    }),
    privacyName: t.String({
      example: null,
      description: 'A string that specifies the name of the privacy setting being filtered.',
    }),
  },
  {
    example: null,
    title: 'PRIVACY',
    description:
      'The PublicPrivacyAnalyticsFilter is a schema used to define filters related to privacy analytics in the HubSpot API. It is typically used within filter branches to specify conditions based on privacy-related data.',
  },
)

export const PublicAdsSearchFilterSchema = t.Object(
  {
    adNetwork: t.String({
      example: null,
      description:
        'The advertising network being targeted by the filter. This is a string value indicating the ad network.',
    }),
    entityType: t.String({
      example: null,
      description:
        'The type of entity to which the filter is applied. This is a string value representing the entity type.',
    }),
    filterType: t.Literal('ADS_SEARCH', {
      example: null,
      description:
        'The type of filter being applied. This is a string value that defines the category or nature of the filter.',
      default: 'ADS_SEARCH',
    }),
    operator: t.String({
      example: null,
      description:
        'The operator used to apply the filter. This is a string value that specifies the logical operation for the filter.',
    }),
    searchTermType: t.String({
      example: null,
      description:
        'The type of search term used in the filter. This is a string value that specifies how the search term is interpreted.',
    }),
    searchTerms: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings representing the search terms used in the filter.',
    }),
  },
  {
    example: null,
    title: 'ADS_SEARCH',
    description:
      'The PublicAdsSearchFilter component is used to define filters for searching advertisements within the HubSpot API. It specifies the criteria for filtering ads based on various parameters such as filter type, entity type, search term type, and more.',
  },
)

export const PublicAdsTimeFilterSchema = t.Object(
  {
    filterType: t.Literal('ADS_TIME', {
      example: null,
      description:
        "A string representing the type of filter being applied. The default value is 'ADS_TIME'.",
      default: 'ADS_TIME',
    }),
    pruningRefineBy: t.Union(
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
        example: null,
        description:
          'An optional property that allows further refinement of the filter criteria based on time. It can be one of several types, such as relative or absolute time comparisons.',
      },
    ),
  },
  {
    example: null,
    title: 'ADS_TIME',
    description:
      'The PublicAdsTimeFilter component is used to define a filter for advertisements based on time-related criteria. It is typically utilized in scenarios where time-based filtering of ad data is required.',
  },
)

export const PublicInListFilterMetadataSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'A string representing the unique identifier for the filter metadata.',
    }),
    inListType: t.String({
      example: null,
      description: 'A string indicating the type of list that the filter applies to.',
    }),
  },
  {
    example: null,
    description:
      'The PublicInListFilterMetadata component represents metadata information for a filter that checks if an item is part of a list. This component is used within the context of filtering operations in the ListAppService API.',
  },
)

export const PublicInListFilterSchema = t.Object(
  {
    filterType: t.Literal('IN_LIST', {
      example: null,
      description: "A string indicating the type of filter. Defaults to 'IN_LIST'.",
      default: 'IN_LIST',
    }),
    listId: t.String({
      example: null,
      description:
        'The unique identifier of the list to check for membership, represented as a string.',
    }),
    metadata: t.Optional(PublicInListFilterMetadataSchema),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the filter.',
    }),
  },
  {
    example: null,
    title: 'IN_LIST',
    description:
      'Represents a filter used to determine if an item is part of a specified list in HubSpot. This component is used in filtering operations where inclusion in a list is a criterion.',
  },
)

export const PublicUnifiedEventsFilterSchema = t.Object(
  {
    coalescingRefineBy: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An optional refinement condition used to coalesce events based on specific criteria, such as number of occurrences or time range.',
        },
      ),
    ),
    eventTypeId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the unique identifier for the event type being filtered.',
      }),
    ),
    filterLines: t.Array(PublicEventFilterMetadataSchema, {
      example: null,
      description:
        'An array of filters that are applied to the events. Each filter specifies additional criteria for refining the event data.',
    }),
    filterType: t.Literal('UNIFIED_EVENTS', {
      example: null,
      description: "A string that specifies the type of filter, defaulting to 'UNIFIED_EVENTS'.",
      default: 'UNIFIED_EVENTS',
    }),
    pruningRefineBy: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An optional refinement condition used to prune the events based on specific criteria, such as number of occurrences or time range.',
        },
      ),
    ),
  },
  {
    example: null,
    title: 'UNIFIED_EVENTS',
    description:
      'The PublicUnifiedEventsFilter component is used to define a filter for unified events in the HubSpot API. It specifies the criteria for filtering events based on their type and other refining conditions. This component is typically used within filter branches to refine event data based on specific conditions.',
  },
)

export const PublicConstantFilterSchema = t.Object(
  {
    filterType: t.Literal('CONSTANT', {
      example: null,
      description:
        "A string that specifies the type of filter. For this component, it is a constant value indicating the filter's nature.",
      default: 'CONSTANT',
    }),
    shouldAccept: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the filter condition should be accepted or not.',
    }),
    source: t.Optional(
      t.String({
        example: null,
        description:
          'A string that represents the origin or context of the filter, providing additional information about where or how the filter is applied.',
      }),
    ),
  },
  {
    example: null,
    title: 'CONSTANT',
    description:
      'The PublicConstantFilter component represents a filter used in the HubSpot ListAppService API to apply constant conditions to lists. It is typically used as part of filter branches to define static criteria that do not change over time.',
  },
)

const PublicAssociationFilterBranchModule = t.Module({
  PublicAssociationFilterBranch: t.Object(
    {
      associationCategory: t.String({
        example: null,
        description: 'A string that categorizes the type of association being filtered.',
      }),
      associationTypeId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the type ID of the association.',
      }),
      filterBranchOperator: t.String({
        example: null,
        description:
          'A string that defines the logical operator for combining filters within this branch.',
      }),
      filterBranchType: t.Literal('ASSOCIATION', {
        example: null,
        description:
          "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
        default: 'ASSOCIATION',
      }),
      filterBranches: t.Array(
        t.Union(
          [
            t.Ref('PublicOrFilterBranch'),
            t.Ref('PublicAndFilterBranch'),
            t.Ref('PublicNotAllFilterBranch'),
            t.Ref('PublicNotAnyFilterBranch'),
            t.Ref('PublicRestrictedFilterBranch'),
            t.Ref('PublicUnifiedEventsFilterBranch'),
            t.Ref('PublicAssociationFilterBranch'),
          ],
          { example: null },
        ),
        {
          example: null,
          description:
            'An array of nested filter branches, allowing for complex logical groupings of filters.',
        },
      ),
      filters: t.Array(
        t.Union(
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
          { example: null },
        ),
        {
          example: null,
          description:
            'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
        },
      ),
      objectTypeId: t.String({
        example: null,
        description: 'A string representing the type ID of the object involved in the association.',
      }),
      operator: t.String({
        example: null,
        description: 'A string that specifies the operator used in the filter logic.',
      }),
    },
    {
      example: null,
      title: 'ASSOCIATION',
      description:
        'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
    },
  ),
  PublicUnifiedEventsFilterBranch: t.Object(
    {
      coalescingRefineBy: t.Optional(
        t.Union(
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
            example: null,
            description:
              'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
          },
        ),
      ),
      eventTypeId: t.String({
        example: null,
        description: 'A string that specifies the ID of the event type being filtered.',
      }),
      filterBranchOperator: t.String({
        example: null,
        description:
          'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
      }),
      filterBranchType: t.Literal('UNIFIED_EVENTS', {
        example: null,
        description:
          "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
        default: 'UNIFIED_EVENTS',
      }),
      filterBranches: t.Array(
        t.Union(
          [
            t.Ref('PublicOrFilterBranch'),
            t.Ref('PublicAndFilterBranch'),
            t.Ref('PublicNotAllFilterBranch'),
            t.Ref('PublicNotAnyFilterBranch'),
            t.Ref('PublicRestrictedFilterBranch'),
            t.Ref('PublicUnifiedEventsFilterBranch'),
            t.Ref('PublicAssociationFilterBranch'),
          ],
          { example: null },
        ),
        {
          example: null,
          description:
            'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
        },
      ),
      filters: t.Array(
        t.Union(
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
          { example: null },
        ),
        {
          example: null,
          description:
            'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
        },
      ),
      operator: t.UnionEnum(['HAS_COMPLETED', 'HAS_NOT_COMPLETED'], {
        example: null,
        description:
          "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
        default: undefined,
      }),
      pruningRefineBy: t.Optional(
        t.Union(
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
            example: null,
            description:
              'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
          },
        ),
      ),
    },
    {
      example: null,
      title: 'UNIFIED_EVENTS',
      description:
        "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
    },
  ),
  PublicRestrictedFilterBranch: t.Object(
    {
      filterBranchOperator: t.String({
        example: null,
        description: 'A string representing the operator used within the filter branch.',
      }),
      filterBranchType: t.Literal('RESTRICTED', {
        example: null,
        description:
          "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
        default: 'RESTRICTED',
      }),
      filterBranches: t.Array(
        t.Union(
          [
            t.Ref('PublicOrFilterBranch'),
            t.Ref('PublicAndFilterBranch'),
            t.Ref('PublicNotAllFilterBranch'),
            t.Ref('PublicNotAnyFilterBranch'),
            t.Ref('PublicRestrictedFilterBranch'),
            t.Ref('PublicUnifiedEventsFilterBranch'),
            t.Ref('PublicAssociationFilterBranch'),
          ],
          { example: null },
        ),
        {
          example: null,
          description:
            "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
        },
      ),
      filters: t.Array(
        t.Union(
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
          { example: null },
        ),
        {
          example: null,
          description:
            "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
        },
      ),
    },
    {
      example: null,
      title: 'RESTRICTED',
      description:
        'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
    },
  ),
  PublicNotAnyFilterBranch: t.Object(
    {
      filterBranchOperator: t.String({
        example: null,
        description: 'A string representing the operator used in the filter branch.',
      }),
      filterBranchType: t.Literal('NOT_ANY', {
        example: null,
        description:
          "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
        default: 'NOT_ANY',
      }),
      filterBranches: t.Array(
        t.Union(
          [
            t.Ref('PublicOrFilterBranch'),
            t.Ref('PublicAndFilterBranch'),
            t.Ref('PublicNotAllFilterBranch'),
            t.Ref('PublicNotAnyFilterBranch'),
            t.Ref('PublicRestrictedFilterBranch'),
            t.Ref('PublicUnifiedEventsFilterBranch'),
            t.Ref('PublicAssociationFilterBranch'),
          ],
          { example: null },
        ),
        {
          example: null,
          description:
            "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
        },
      ),
      filters: t.Array(
        t.Union(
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
          { example: null },
        ),
        {
          example: null,
          description:
            "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
        },
      ),
    },
    {
      example: null,
      title: 'NOT_ANY',
      description:
        'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
    },
  ),
  PublicNotAllFilterBranch: t.Object(
    {
      filterBranchOperator: t.String({
        example: null,
        description: 'A string representing the operator used within the filter branch.',
      }),
      filterBranchType: t.Literal('NOT_ALL', {
        example: null,
        description:
          "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
        default: 'NOT_ALL',
      }),
      filterBranches: t.Array(
        t.Union(
          [
            t.Ref('PublicOrFilterBranch'),
            t.Ref('PublicAndFilterBranch'),
            t.Ref('PublicNotAllFilterBranch'),
            t.Ref('PublicNotAnyFilterBranch'),
            t.Ref('PublicRestrictedFilterBranch'),
            t.Ref('PublicUnifiedEventsFilterBranch'),
            t.Ref('PublicAssociationFilterBranch'),
          ],
          { example: null },
        ),
        {
          example: null,
          description:
            'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
        },
      ),
      filters: t.Array(
        t.Union(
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
          { example: null },
        ),
        {
          example: null,
          description:
            'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
        },
      ),
    },
    {
      example: null,
      title: 'NOT_ALL',
      description:
        "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
    },
  ),
  PublicAndFilterBranch: t.Object(
    {
      filterBranchOperator: t.String({
        example: null,
        description: 'A string representing the operator used within this filter branch.',
      }),
      filterBranchType: t.Literal('AND', {
        example: null,
        description: "A string indicating the type of filter branch. Defaults to 'AND'.",
        default: 'AND',
      }),
      filterBranches: t.Array(
        t.Union(
          [
            t.Ref('PublicOrFilterBranch'),
            t.Ref('PublicAndFilterBranch'),
            t.Ref('PublicNotAllFilterBranch'),
            t.Ref('PublicNotAnyFilterBranch'),
            t.Ref('PublicRestrictedFilterBranch'),
            t.Ref('PublicUnifiedEventsFilterBranch'),
            t.Ref('PublicAssociationFilterBranch'),
          ],
          { example: null },
        ),
        {
          example: null,
          description:
            "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
        },
      ),
      filters: t.Array(
        t.Union(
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
          { example: null },
        ),
        {
          example: null,
          description:
            'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
        },
      ),
    },
    {
      example: null,
      title: 'AND',
      description:
        "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
    },
  ),
  PublicOrFilterBranch: t.Object(
    {
      filterBranchOperator: t.String({
        example: null,
        description:
          'A string representing the operator used to combine the filters within the branch.',
      }),
      filterBranchType: t.Literal('OR', {
        example: null,
        description:
          "A string indicating the type of filter branch, which is 'OR' for this component.",
        default: 'OR',
      }),
      filterBranches: t.Array(
        t.Union(
          [
            t.Ref('PublicOrFilterBranch'),
            t.Ref('PublicAndFilterBranch'),
            t.Ref('PublicNotAllFilterBranch'),
            t.Ref('PublicNotAnyFilterBranch'),
            t.Ref('PublicRestrictedFilterBranch'),
            t.Ref('PublicUnifiedEventsFilterBranch'),
            t.Ref('PublicAssociationFilterBranch'),
          ],
          { example: null },
        ),
        {
          example: null,
          description:
            "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
        },
      ),
      filters: t.Array(
        t.Union(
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
          { example: null },
        ),
        {
          example: null,
          description:
            "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
        },
      ),
    },
    {
      example: null,
      title: 'OR',
      description:
        "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
    },
  ),
})

export const PublicAssociationFilterBranchSchema = PublicAssociationFilterBranchModule.Import(
  'PublicAssociationFilterBranch',
)

export const PublicUnifiedEventsFilterBranchSchema = PublicAssociationFilterBranchModule.Import(
  'PublicUnifiedEventsFilterBranch',
)

export const PublicRestrictedFilterBranchSchema = PublicAssociationFilterBranchModule.Import(
  'PublicRestrictedFilterBranch',
)

export const PublicNotAnyFilterBranchSchema = PublicAssociationFilterBranchModule.Import(
  'PublicNotAnyFilterBranch',
)

export const PublicNotAllFilterBranchSchema = PublicAssociationFilterBranchModule.Import(
  'PublicNotAllFilterBranch',
)

export const PublicAndFilterBranchSchema =
  PublicAssociationFilterBranchModule.Import('PublicAndFilterBranch')

export const PublicOrFilterBranchSchema =
  PublicAssociationFilterBranchModule.Import('PublicOrFilterBranch')

export const PublicListPermissionsSchema = t.Object(
  {
    teamsWithEditAccess: t.Array(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      {
        example: null,
        description:
          'An array of integers representing the IDs of teams that have edit access to the list.',
      },
    ),
    usersWithEditAccess: t.Array(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      {
        example: null,
        description:
          'An array of integers representing the IDs of users that have edit access to the list.',
      },
    ),
  },
  { example: null },
)

export const PublicMembershipSettingsSchema = t.Object(
  {
    includeUnassigned: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean indicating whether to include unassigned records in the membership settings.',
      }),
    ),
    membershipTeamId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'A string representing the unique identifier of the team associated with the membership settings.',
      }),
    ),
  },
  { example: null },
)

export const ListCreateRequestSchema = t.Object(
  {
    customProperties: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'An object containing custom properties for the list. These properties allow for additional customization of the list.',
      }),
    ),
    filterBranch: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An object that defines the filter criteria for the list. It determines which records are included in the list based on specified conditions.',
        },
      ),
    ),
    listFolderId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'A string representing the ID of the folder where the list will be stored. This helps in organizing lists into folders.',
      }),
    ),
    listPermissions: t.Optional(PublicListPermissionsSchema),
    membershipSettings: t.Optional(PublicMembershipSettingsSchema),
    name: t.String({
      example: null,
      description:
        'A string representing the name of the list. This is used to identify the list within the system.',
    }),
    objectTypeId: t.String({
      example: null,
      description:
        'A string indicating the type of objects that the list will contain. This helps in categorizing the list based on the object type.',
    }),
    processingType: t.String({
      example: null,
      description:
        'A string that specifies the processing type of the list. It defines how the list is processed within the system.',
    }),
  },
  { example: null },
)

export const PublicObjectListSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the list was created, in ISO 8601 format.',
      }),
    ),
    createdById: t.Optional(
      t.String({
        example: null,
        description:
          'The unique identifier of the user who created the list, represented as a string.',
      }),
    ),
    deletedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the list was deleted, in ISO 8601 format.',
      }),
    ),
    filterBranch: t.Optional(
      t.Union(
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
          example: null,
          description:
            'An object representing the filter branch applied to the list, which can be one of several types of filter branches.',
        },
      ),
    ),
    filtersUpdatedAt: t.Optional(
      t.Date({
        example: null,
        description:
          "The date and time when the list's filters were last updated, in ISO 8601 format.",
      }),
    ),
    listId: t.String({
      example: null,
      description: 'The unique identifier for the list, represented as a string.',
    }),
    listPermissions: t.Optional(PublicListPermissionsSchema),
    listVersion: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the version of the list.',
    }),
    membershipSettings: t.Optional(PublicMembershipSettingsSchema),
    name: t.String({
      example: null,
      description: 'The name of the list, represented as a string.',
    }),
    objectTypeId: t.String({
      example: null,
      description:
        'The unique identifier for the type of object associated with the list, represented as a string.',
    }),
    processingStatus: t.String({
      example: null,
      description: 'A string representing the current processing status of the list.',
    }),
    processingType: t.String({
      example: null,
      description: 'A string indicating the type of processing applied to the list.',
    }),
    size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'An integer representing the size of the list.',
      }),
    ),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the list was last updated, in ISO 8601 format.',
      }),
    ),
    updatedById: t.Optional(
      t.String({
        example: null,
        description:
          'The unique identifier of the user who last updated the list, represented as a string.',
      }),
    ),
  },
  { example: null },
)

export const ListCreateResponseSchema = t.Object(
  { list: PublicObjectListSchema },
  { example: null },
)

export const ListFetchResponseSchema = t.Object({ list: PublicObjectListSchema }, { example: null })

export const ListFilterUpdateRequestSchema = t.Object(
  {
    filterBranch: t.Union(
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
        example: null,
        description:
          'A complex object that defines the structure and logic of the filters to be applied to the list. It can include various types of filter branches and filters, allowing for detailed and specific filtering criteria.',
      },
    ),
  },
  { example: null },
)

export const ListFolderCreateRequestSchema = t.Object(
  {
    name: t.String({
      example: null,
      description: 'A string representing the name of the folder to be created.',
    }),
    parentFolderId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the unique identifier of the parent folder under which the new folder will be created.',
      }),
    ),
  },
  { example: null },
)

export const PublicListFolderSchema = t.Recursive((Self) =>
  t.Object(
    {
      childLists: t.Array(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
        {
          example: null,
          description:
            'An array of strings, each representing the unique identifier of a list that is a direct child of this folder.',
        },
      ),
      childNodes: t.Array(Self, {
        example: null,
        description:
          'An array of strings, each representing the unique identifier of a child node, which could be either a folder or a list.',
      }),
      createdAt: t.Optional(
        t.Date({
          example: null,
          description: 'The date and time when the folder was created, in ISO 8601 format.',
        }),
      ),
      id: t.String({
        example: null,
        description: 'The unique identifier for the folder, represented as a string.',
      }),
      name: t.Optional(
        t.String({
          example: null,
          description: 'The name of the folder, represented as a string.',
        }),
      ),
      parentFolderId: t.String({
        example: null,
        description:
          'The unique identifier of the parent folder, represented as a string. This indicates the hierarchical structure of folders.',
      }),
      updatedAt: t.Optional(
        t.Date({
          example: null,
          description: 'The date and time when the folder was last updated, in ISO 8601 format.',
        }),
      ),
      updatedContentsAt: t.Optional(
        t.Date({
          example: null,
          description:
            'The date and time when the contents of the folder were last updated, in ISO 8601 format.',
        }),
      ),
      userId: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: null,
          description:
            'The unique identifier of the user who created or last updated the folder, represented as a string.',
        }),
      ),
    },
    { example: null },
  ),
)

export const ListFolderCreateResponseSchema = t.Object(
  { folder: PublicListFolderSchema },
  { example: null },
)

export const ListFolderFetchResponseSchema = t.Object(
  { folder: PublicListFolderSchema },
  { example: null },
)

export const ListMoveRequestSchema = t.Object(
  {
    listId: t.String({
      example: null,
      description: 'The unique identifier of the list to be moved. It is a string.',
    }),
    newFolderId: t.String({
      example: null,
      description:
        'The unique identifier of the folder where the list will be moved to. It is a string.',
    }),
  },
  { example: null },
)

export const ListSearchRequestSchema = t.Object(
  {
    additionalProperties: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing additional properties to include in the search.',
    }),
    count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer specifying the number of results to return.',
      }),
    ),
    listIds: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings specifying the IDs of the lists to search.',
    }),
    objectTypeId: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the object type ID to filter the lists.',
      }),
    ),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer used for pagination, indicating the starting point for the search results.',
    }),
    processingTypes: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings indicating the types of processing to apply to the search results.',
    }),
    query: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the search query to filter the lists.',
      }),
    ),
    sort: t.Optional(
      t.String({
        example: null,
        description: 'A string specifying the sorting criteria for the search results.',
      }),
    ),
  },
  { example: null },
)

export const PublicObjectListSearchResultSchema = t.Object(
  {
    additionalProperties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing additional properties of the list, with each property represented as a string.',
    }),
    createdAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the list was created, in ISO 8601 format.',
      }),
    ),
    createdById: t.Optional(
      t.String({
        example: null,
        description:
          'The unique identifier of the user who created the list, represented as a string.',
      }),
    ),
    deletedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the list was deleted, in ISO 8601 format.',
      }),
    ),
    filtersUpdatedAt: t.Optional(
      t.Date({
        example: null,
        description:
          "The date and time when the list's filters were last updated, in ISO 8601 format.",
      }),
    ),
    listId: t.String({
      example: null,
      description: 'The unique identifier for the list, represented as a string.',
    }),
    listVersion: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the version of the list.',
    }),
    name: t.String({
      example: null,
      description: 'The name of the list, represented as a string.',
    }),
    objectTypeId: t.String({
      example: null,
      description:
        'The unique identifier for the type of object associated with the list, represented as a string.',
    }),
    processingStatus: t.String({
      example: null,
      description: 'A string representing the current processing status of the list.',
    }),
    processingType: t.String({
      example: null,
      description: 'A string indicating the type of processing applied to the list.',
    }),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the list was last updated, in ISO 8601 format.',
      }),
    ),
    updatedById: t.Optional(
      t.String({
        example: null,
        description:
          'The unique identifier of the user who last updated the list, represented as a string.',
      }),
    ),
  },
  { example: null },
)

export const ListSearchResponseSchema = t.Object(
  {
    hasMore: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether there are more results available beyond the current page.',
    }),
    lists: t.Array(PublicObjectListSearchResultSchema, {
      example: null,
      description:
        'An array of objects representing the lists found in the search, each conforming to the PublicObjectListSearchResult schema.',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer indicating the position in the list of results where the current page starts.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer indicating the total number of lists found by the search.',
    }),
  },
  { example: null },
)

export const ListSizeDataPointSchema = t.Object(
  {
    size: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer representing the size of the list at the given timestamp.',
    }),
    timestamp: t.Date({
      example: null,
      description:
        'A Unix timestamp in milliseconds indicating the specific point in time when the list size was recorded.',
    }),
  },
  { example: null },
)

export const ListSizeAndEditHistoryResponseSchema = t.Object(
  {
    editHistory: t.Array(t.Date({ example: null }), {
      example: null,
      description:
        'An array of date-time strings indicating the timestamps of edits made to the list.',
    }),
    sizeHistory: t.Array(ListSizeDataPointSchema, {
      example: null,
      description:
        'An array of ListSizeDataPoint objects representing the historical size data of the list.',
    }),
  },
  { example: null },
)

export const ListUpdateResponseSchema = t.Object(
  { updatedList: t.Optional(PublicObjectListSchema) },
  { example: null },
)

export const ListsByIdResponseSchema = t.Object(
  {
    lists: t.Array(PublicObjectListSchema, {
      example: null,
      description:
        'An array of PublicObjectList objects, each representing a list retrieved by its ID. This property is required.',
    }),
  },
  { example: null },
)

export const MembershipChangeRequestSchema = t.Object(
  {
    recordIdsToAdd: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the unique identifiers of records to be added to the list.',
    }),
    recordIdsToRemove: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the unique identifiers of records to be removed from the list.',
    }),
  },
  { example: null },
)

export const MembershipsUpdateResponseSchema = t.Object(
  {
    recordIdsMissing: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the IDs of records that were not found or could not be processed during the update.',
    }),
    recordIdsRemoved: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the IDs of records that were successfully removed from the list.',
    }),
    recordsIdsAdded: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the IDs of records that were successfully added to the list.',
    }),
  },
  { example: null },
)

export const PublicMigrationMappingSchema = t.Object(
  {
    legacyListId: t.String({
      example: null,
      description:
        'The legacy list ID from the previous system. This is a string that represents the list ID in the legacy system.',
    }),
    listId: t.String({
      example: null,
      description:
        'The new list ID in the HubSpot system. This is a string that uniquely identifies the list in the current system.',
    }),
  },
  { example: null },
)

export const PublicBatchMigrationMappingSchema = t.Object(
  {
    legacyListIdsToIdsMapping: t.Array(PublicMigrationMappingSchema, {
      example: null,
      description:
        'An array of PublicMigrationMapping objects that map legacy list IDs to their corresponding new IDs.',
    }),
    missingLegacyListIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing legacy list IDs that could not be found or migrated.',
    }),
  },
  { example: null },
)

export const PublicListConversionDateSchema = t.Object(
  {
    conversionType: t.Literal('CONVERSION_DATE', {
      example: null,
      description:
        'A string that indicates the type of conversion event. It specifies what kind of conversion has taken place.',
      default: 'CONVERSION_DATE',
    }),
    day: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the day of the month when the conversion event occurred.',
    }),
    month: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer representing the month of the year when the conversion event occurred.',
    }),
    year: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the year when the conversion event occurred.',
    }),
  },
  { example: null },
)

export const PublicListConversionInactivitySchema = t.Object(
  {
    conversionType: t.Literal('INACTIVITY', {
      example: null,
      description:
        "A string that specifies the type of conversion, with a default value of 'INACTIVITY'.",
      default: 'INACTIVITY',
    }),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer indicating the offset value used in conjunction with the time unit to determine inactivity.',
    }),
    timeUnit: t.UnionEnum(['DAY', 'MONTH', 'WEEK'], {
      example: null,
      description:
        "A string representing the unit of time for measuring inactivity. Valid values include 'DAY', 'WEEK', and 'MONTH'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const PublicListConversionResponseSchema = t.Object(
  {
    convertedAt: t.Optional(
      t.Date({
        example: null,
        description: 'A string in date-time format indicating when the conversion was completed.',
      }),
    ),
    listId: t.String({
      example: null,
      description:
        'A string representing the unique identifier of the list that is being converted.',
    }),
    requestedConversionTime: t.Optional(
      t.Union([PublicListConversionDateSchema, PublicListConversionInactivitySchema], {
        example: null,
        description: 'A string in date-time format indicating when the conversion was requested.',
      }),
    ),
  },
  { example: null },
)

export const PublicListConversionTimeSchema = t.Union(
  [PublicListConversionDateSchema, PublicListConversionInactivitySchema],
  { example: null },
)
