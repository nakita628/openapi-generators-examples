import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const NextPageSchema = type({
  after: type('string').describe(
    'A string token used as a cursor to retrieve the next page of results. It is returned as the `paging.next.after` JSON property in a paged response.',
  ),
  'link?': type('string').describe(
    'A URL string that provides a direct link to the next page of results.',
  ),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const PreviousPageSchema = type({
  before: type('string').describe(
    'A string token used to identify the position in the list before the current page, enabling navigation to the previous page.',
  ),
  'link?': type('string').describe(
    'A URL string that provides a direct link to the previous page of results.',
  ),
}).describe(
  'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
)

export type PreviousPage = typeof PreviousPageSchema.infer

export const PagingSchema = type({ 'next?': NextPageSchema, 'prev?': PreviousPageSchema }).describe(
  'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
)

export type Paging = typeof PagingSchema.infer

export const JoinTimeAndRecordIdSchema = type({
  membershipTimestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp indicating when the record was added to the list. It is represented as a string in date-time format.',
  ),
  recordId: type('string').describe(
    'The unique identifier for the record within the list. It is represented as a string.',
  ),
})

export type JoinTimeAndRecordId = typeof JoinTimeAndRecordIdSchema.infer

export const ApiCollectionResponseJoinTimeAndRecordIdSchema = type({
  'paging?': PagingSchema,
  results: type(JoinTimeAndRecordIdSchema)
    .array()
    .describe('An array of objects, each containing join time and record ID information.'),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the total number of results available.'),
})

export type ApiCollectionResponseJoinTimeAndRecordId =
  typeof ApiCollectionResponseJoinTimeAndRecordIdSchema.infer

export const RecordListMembershipSchema = type({
  firstAddedTimestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the record was first added to the list, in ISO 8601 format.'),
  'isPublicList?': type('boolean').describe('A boolean indicating whether the list is public.'),
  lastAddedTimestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the record was last added to the list, in ISO 8601 format.'),
  listId: type('string').describe('The unique identifier of the list. It is a string value.'),
  listVersion: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The version number of the list, represented as an integer.',
  ),
})

export type RecordListMembership = typeof RecordListMembershipSchema.infer

export const ApiCollectionResponseRecordListMembershipSchema = type({
  'paging?': PagingSchema,
  results: type(RecordListMembershipSchema)
    .array()
    .describe(
      'An array of record list memberships, each detailing the membership of a record in a list.',
    ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the total number of record list memberships available.'),
})

export type ApiCollectionResponseRecordListMembership =
  typeof ApiCollectionResponseRecordListMembershipSchema.infer

export const RecordIdInputSchema = type({
  objectTypeId: type('string').describe(
    'A string representing the unique identifier of the object type associated with the record.',
  ),
  recordId: type('string').describe('A string representing the unique identifier of the record.'),
})

export type RecordIdInput = typeof RecordIdInputSchema.infer

export const BatchInputRecordIdInputSchema = type({
  inputs: type(RecordIdInputSchema)
    .array()
    .describe(
      'An array of record ID inputs. Each element is a string representing a unique record ID to be processed in the batch operation.',
    ),
})

export type BatchInputRecordIdInput = typeof BatchInputRecordIdInputSchema.infer

export const RecordIdWithMembershipsSchema = type({
  objectTypeId: type('string').describe(
    'The identifier for the type of object the record belongs to, represented as a string.',
  ),
  recordId: type('string').describe(
    'The unique identifier for the record, represented as a string.',
  ),
  recordListMemberships: type(RecordListMembershipSchema)
    .array()
    .describe(
      'An array of memberships indicating the lists the record is part of, each containing details like list ID, version, and timestamps of when the record was added.',
    ),
})

export type RecordIdWithMemberships = typeof RecordIdWithMembershipsSchema.infer

export const BatchResponseRecordIdWithMembershipsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was completed, in ISO 8601 format.'),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing additional links related to the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation was requested, in ISO 8601 format.'),
  results: type(RecordIdWithMembershipsSchema)
    .array()
    .describe(
      'An array of results from the batch operation, each containing record IDs and their associated memberships.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch operation started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponseRecordIdWithMemberships =
  typeof BatchResponseRecordIdWithMembershipsSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe(
    'A string representing a specific error code that identifies the type of error.',
  ),
  'context?': type({ '[string]': 'string[]' }).describe(
    'An object containing additional context about the error, represented as a map of strings to arrays of strings, which can include specific parameters or values related to the error.',
  ),
  'in?': type('string').describe(
    "A string indicating the location where the error occurred, such as 'query', 'header', or 'body'.",
  ),
  message: type('string').describe(
    'A string containing a human-readable description of the error.',
  ),
  'subCategory?': type('string').describe(
    'An object providing additional categorization of the error, which may contain further details.',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const StandardErrorSchema = type({
  category: type('string').describe('A string indicating the general category of the error.'),
  context: type({ '[string]': 'string[]' }).describe(
    'An object containing additional context about the error, represented as a map of strings to arrays of strings.',
  ),
  errors: type(ErrorDetailSchema)
    .array()
    .describe(
      'An array of ErrorDetail objects that provide more specific details about individual errors.',
    ),
  'id?': type('string').describe('A string that uniquely identifies the error instance.'),
  links: type({ '[string]': 'string' }).describe(
    'An object containing related links, represented as a map of strings to strings.',
  ),
  message: type('string').describe(
    'A string containing a human-readable explanation of the error.',
  ),
  status: type('string').describe(
    'A string representing the HTTP status code associated with the error.',
  ),
  'subCategory?': type({}).describe('An object providing additional categorization of the error.'),
}).describe('Ye olde error')

export type StandardError = typeof StandardErrorSchema.infer

export const BatchResponseRecordIdWithMembershipsWithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch process was completed, in ISO 8601 format.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of errors that occurred during the batch process. Each item in the array is a reference to a StandardError schema.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing additional links related to the batch process. Each key-value pair represents a link name and its URL.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of errors encountered during the batch process.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch process was requested, in ISO 8601 format.'),
  results: type(RecordIdWithMembershipsSchema)
    .array()
    .describe(
      'An array of results containing record IDs with their memberships. Each item in the array is a reference to a RecordIdWithMemberships schema.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch process started, in ISO 8601 format.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    "The current status of the batch process. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
  ),
})

export type BatchResponseRecordIdWithMembershipsWithErrors =
  typeof BatchResponseRecordIdWithMembershipsWithErrorsSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('A string indicating the category of the error.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'An object containing additional context about the error, represented as a map of key-value pairs.',
  ),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the error instance, used for tracking and debugging purposes.',
  ),
  'errors?': type(ErrorDetailSchema)
    .array()
    .describe(
      'An array of ErrorDetail objects, each providing additional information about specific errors that occurred.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing related links, represented as a map of link names to URLs.',
  ),
  message: type('string').describe(
    'A string that provides a human-readable description of the error.',
  ),
  'subCategory?': type('string').describe(
    'An object representing a more specific classification of the error within its category.',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const PublicNumOccurrencesRefineBySchema = type({
  'maxOccurrences?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the maximum number of occurrences allowed.',
  ),
  'minOccurrences?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the minimum number of occurrences required.',
  ),
  type: type("'NUM_OCCURRENCES'").describe(
    "A string indicating the type of refinement, which is 'NUM_OCCURRENCES' by default.",
  ),
}).describe(
  'Represents a refinement criterion based on the number of occurrences, used in filtering operations within the ListAppService API. This component is typically used to specify the minimum and maximum number of times an event or condition should occur.',
)

export type PublicNumOccurrencesRefineBy = typeof PublicNumOccurrencesRefineBySchema.infer

export const PublicSetOccurrencesRefineBySchema = type({
  setType: type('string').describe('A string specifying the set type used for the refinement.'),
  type: type("'SET_OCCURRENCES'").describe(
    "A string indicating the type of refinement, which is 'SET_OCCURRENCES'.",
  ),
}).describe(
  'Represents a refinement criterion for filtering based on a set number of occurrences. This component is used within filter operations to specify how occurrences should be refined.',
)

export type PublicSetOccurrencesRefineBy = typeof PublicSetOccurrencesRefineBySchema.infer

export const PublicTimeOffsetSchema = type({
  amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer specifying the amount of time units to offset.'),
  offsetDirection: type('string').describe(
    "A string indicating the direction of the time offset. Valid values are 'BEFORE' and 'AFTER'.",
  ),
  timeUnit: type('string').describe(
    "A string representing the unit of time for the offset. Valid values include 'MINUTE', 'HOUR', 'DAY', 'WEEK', 'MONTH', 'QUARTER', and 'YEAR'.",
  ),
}).describe(
  'The PublicTimeOffset component represents a time offset used in various operations within the API. It is used to specify a direction, unit, and amount of time to offset, typically in contexts where relative time calculations are needed.',
)

export type PublicTimeOffset = typeof PublicTimeOffsetSchema.infer

export const PublicRelativeComparativeTimestampRefineBySchema = type({
  comparison: type('string').describe(
    'A string that defines the comparison operation to be used in the refinement.',
  ),
  timeOffset: PublicTimeOffsetSchema,
  type: type("'RELATIVE_COMPARATIVE'").describe(
    "A string that specifies the type of refinement, with the default value 'RELATIVE_COMPARATIVE'.",
  ),
}).describe(
  'Represents a refinement criterion for timestamp-based filters in a relative comparative manner. This component is used to specify conditions for filtering data based on relative time comparisons.',
)

export type PublicRelativeComparativeTimestampRefineBy =
  typeof PublicRelativeComparativeTimestampRefineBySchema.infer

export const PublicRelativeRangedTimestampRefineBySchema = type({
  lowerBoundOffset: PublicTimeOffsetSchema,
  rangeType: type('string').describe('A string that specifies the type of range being applied.'),
  type: type("'RELATIVE_RANGED'").describe(
    "A string indicating the type of refinement, with a default value of 'RELATIVE_RANGED'.",
  ),
  upperBoundOffset: PublicTimeOffsetSchema,
}).describe(
  'Represents a refinement filter for timestamp-based criteria within a relative range. It is used in scenarios where filtering by a time range relative to the current time is necessary.',
)

export type PublicRelativeRangedTimestampRefineBy =
  typeof PublicRelativeRangedTimestampRefineBySchema.infer

export const PublicAbsoluteComparativeTimestampRefineBySchema = type({
  comparison: type('string').describe(
    'A string representing the comparison operation to be performed with the timestamp.',
  ),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the specific timestamp to be used in the comparison, typically expressed as a Unix timestamp in milliseconds.',
    ),
  type: type("'ABSOLUTE_COMPARATIVE'").describe(
    "A string representing the type of refinement, which is 'ABSOLUTE_COMPARATIVE' by default.",
  ),
}).describe(
  "The PublicAbsoluteComparativeTimestampRefineBy component is used to refine timestamp-based filters in HubSpot's ListAppService API. It specifies an absolute timestamp and a comparison type to filter data based on specific time criteria.",
)

export type PublicAbsoluteComparativeTimestampRefineBy =
  typeof PublicAbsoluteComparativeTimestampRefineBySchema.infer

export const PublicAbsoluteRangedTimestampRefineBySchema = type({
  lowerTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the lower bound of the timestamp range, in Unix time format (milliseconds).',
    ),
  rangeType: type('string').describe(
    'A string that specifies the type of range being used in the filter.',
  ),
  type: type("'ABSOLUTE_RANGED'").describe(
    "A string that indicates the type of refine by operation, which is 'ABSOLUTE_RANGED'.",
  ),
  upperTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the upper bound of the timestamp range, in Unix time format (milliseconds).',
    ),
}).describe(
  'The PublicAbsoluteRangedTimestampRefineBy component is used to define a filter based on an absolute time range. It specifies a fixed lower and upper timestamp to refine results in API requests, particularly for filtering data within a specific time period.',
)

export type PublicAbsoluteRangedTimestampRefineBy =
  typeof PublicAbsoluteRangedTimestampRefineBySchema.infer

export const PublicAllHistoryRefineBySchema = type({
  type: type("'ALL_HISTORY'").describe(
    "A string that specifies the type of refinement, with a default value of 'ALL_HISTORY'.",
  ),
}).describe(
  'The PublicAllHistoryRefineBy component is used to specify a refinement criterion that considers all historical data. It is typically used within filter operations to ensure that all past occurrences are taken into account.',
)

export type PublicAllHistoryRefineBy = typeof PublicAllHistoryRefineBySchema.infer

export const PublicDatePointSchema = type({
  day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the day component of the date.',
  ),
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the hour component of the time.',
  ),
  'millisecond?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the millisecond component of the time.',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the minute component of the time.',
  ),
  month: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the month component of the date.',
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second component of the time.',
  ),
  timeType: type("'DATE'").describe(
    "A string indicating the type of time reference, typically set to 'DATE'.",
  ),
  'timezoneSource?': type('string').describe(
    'A string representing the source of the timezone information.',
  ),
  year: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the year component of the date.',
  ),
  zoneId: type('string').describe('A string specifying the identifier for the timezone.'),
}).describe(
  'The PublicDatePoint component represents a specific point in time, defined by various time-related properties. It is used within the API to specify or reference exact dates and times, potentially for operations that require precise time points.',
)

export type PublicDatePoint = typeof PublicDatePointSchema.infer

export const PublicNowReferenceSchema = type({
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the hour part of the current time.',
  ),
  'millisecond?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the millisecond part of the current time.',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the minute part of the current time.',
  ),
  referenceType: type("'NOW'").describe(
    "A string that indicates the type of reference. The default value is 'NOW', and it is used to specify that the reference is to the current time.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second part of the current time.',
  ),
}).describe(
  'The PublicNowReference component represents a reference to the current time, used within the API to specify or manipulate time-related data. It is utilized in scenarios where the current time is needed as a reference point, such as in time-based operations or calculations.',
)

export type PublicNowReference = typeof PublicNowReferenceSchema.infer

export const PublicTodayReferenceSchema = type({
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the hour of the day.',
  ),
  'millisecond?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the millisecond within the second.',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the minute within the hour.',
  ),
  referenceType: type("'TODAY'").describe(
    "A string indicating the type of reference, which is 'TODAY' by default.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
}).describe(
  "Represents a reference to the current day, used in time-related operations within the API. This component is typically utilized when specifying or manipulating time points relative to today's date.",
)

export type PublicTodayReference = typeof PublicTodayReferenceSchema.infer

export const PublicWeekReferenceSchema = type({
  dayOfWeek: type(
    "'FRIDAY' | 'MONDAY' | 'SATURDAY' | 'SUNDAY' | 'THURSDAY' | 'TUESDAY' | 'WEDNESDAY'",
  ).describe('An integer representing the day of the week.'),
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the hour of the day.',
  ),
  'millisecond?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the millisecond of the second.',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the minute of the hour.',
  ),
  referenceType: type("'WEEK'").describe(
    "A string indicating the type of reference, which is 'WEEK' for this component.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second of the minute.',
  ),
}).describe(
  'Represents a reference to a specific week, including detailed time components. This component is used to specify a particular week and time within that week in various API operations.',
)

export type PublicWeekReference = typeof PublicWeekReferenceSchema.infer

export const PublicFiscalQuarterReferenceSchema = type({
  day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the day of the month.',
  ),
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the hour of the day.',
  ),
  'millisecond?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the millisecond within the second.',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the minute within the hour.',
  ),
  month: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the month of the year.',
  ),
  referenceType: type("'FISCAL_QUARTER'").describe(
    "A string indicating the type of reference, which is 'FISCAL_QUARTER'.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
}).describe(
  'Represents a reference to a specific fiscal quarter, including details such as the time and date components. This component is used to specify or interpret a point in time within a fiscal quarter context.',
)

export type PublicFiscalQuarterReference = typeof PublicFiscalQuarterReferenceSchema.infer

export const PublicFiscalYearReferenceSchema = type({
  day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the day of the month.',
  ),
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the hour of the day.',
  ),
  'millisecond?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the millisecond within the second.',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the minute within the hour.',
  ),
  month: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the month of the fiscal year.',
  ),
  referenceType: type("'FISCAL_YEAR'").describe(
    "A string that indicates the type of reference, which is 'FISCAL_YEAR'.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
}).describe(
  'Represents a reference to a fiscal year in the context of the ListAppService API. It is used to specify a particular time point within a fiscal year, including details such as the month, day, and time components.',
)

export type PublicFiscalYearReference = typeof PublicFiscalYearReferenceSchema.infer

export const PublicYearReferenceSchema = type({
  day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the day of the month.',
  ),
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the hour of the day.',
  ),
  'millisecond?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the millisecond within the second.',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the minute within the hour.',
  ),
  month: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the month of the year.',
  ),
  referenceType: type("'YEAR'").describe(
    "A string that specifies the type of reference, which is 'YEAR' by default.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
}).describe(
  'The PublicYearReference component represents a reference to a specific year within the API. It is used to define a point in time with detailed granularity, including the year, month, day, and optional time components such as hour, minute, second, and millisecond.',
)

export type PublicYearReference = typeof PublicYearReferenceSchema.infer

export const PublicQuarterReferenceSchema = type({
  day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the day of the month.',
  ),
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the hour of the day.',
  ),
  'millisecond?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the millisecond within the second.',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the minute within the hour.',
  ),
  month: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the month of the year.',
  ),
  referenceType: type("'QUARTER'").describe(
    "A string indicating the type of reference, which is 'QUARTER' for this component.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
}).describe(
  'Represents a reference to a specific quarter, including details such as the day, month, and time components. This component is used in the API to specify or retrieve information related to a particular quarter.',
)

export type PublicQuarterReference = typeof PublicQuarterReferenceSchema.infer

export const PublicMonthReferenceSchema = type({
  day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the day of the month.',
  ),
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the hour of the day.',
  ),
  'millisecond?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the millisecond within the second.',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the minute within the hour.',
  ),
  referenceType: type("'MONTH'").describe(
    "A string indicating the type of reference, with a default value of 'MONTH'.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
}).describe(
  'Represents a reference to a specific month, including detailed time components. This component is used within the API to specify or manipulate date and time information at the month level.',
)

export type PublicMonthReference = typeof PublicMonthReferenceSchema.infer

export const PublicIndexOffsetSchema = type({
  'days?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of days to offset.',
  ),
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of hours to offset.',
  ),
  'milliseconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of milliseconds to offset.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of minutes to offset.',
  ),
  'months?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of months to offset.',
  ),
  'quarters?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of quarters to offset.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of seconds to offset.',
  ),
  'weeks?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of weeks to offset.',
  ),
  'years?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of years to offset.',
  ),
}).describe(
  'The PublicIndexOffset component represents a set of time offsets used in various time-related operations within the API. It is utilized to specify adjustments in time units such as years, months, days, etc., and can be used in contexts where time manipulation is required.',
)

export type PublicIndexOffset = typeof PublicIndexOffsetSchema.infer

export const PublicIndexedTimePointSchema = type({
  indexReference: type(
    type(
      type(
        type(
          type(
            type(type(PublicNowReferenceSchema).or(PublicTodayReferenceSchema)).or(
              PublicWeekReferenceSchema,
            ),
          ).or(PublicFiscalQuarterReferenceSchema),
        ).or(PublicFiscalYearReferenceSchema),
      ).or(PublicYearReferenceSchema),
    ).or(PublicQuarterReferenceSchema),
  )
    .or(PublicMonthReferenceSchema)
    .describe(
      "An object that defines the reference point for the indexed time, which can be one of several predefined references like 'now', 'today', or a specific fiscal period.",
    ),
  'offset?': PublicIndexOffsetSchema,
  timeType: type("'INDEXED'").describe(
    "A string indicating the type of time point, with a default value of 'INDEXED'.",
  ),
  'timezoneSource?': type('string').describe(
    'A string representing the source of the timezone information.',
  ),
  zoneId: type('string').describe('A string specifying the ID of the timezone.'),
}).describe(
  "Represents a specific point in time indexed by a reference, used within the API to define time-related operations or filters. It is utilized in contexts where a time point needs to be specified relative to a known index, such as 'now' or 'today'.",
)

export type PublicIndexedTimePoint = typeof PublicIndexedTimePointSchema.infer

export const PublicPropertyReferencedTimeSchema = type({
  property: type('string').describe(
    'A string representing the property that is used to reference the time.',
  ),
  referenceType: type('string').describe(
    "A string indicating the type of reference, with a default value of 'PROPERTY_REFERENCE'.",
  ),
  timeType: type("'PROPERTY_REFERENCED'").describe(
    "A string indicating the type of time reference. It defaults to 'PROPERTY_REFERENCE'.",
  ),
  'timezoneSource?': type('string').describe(
    'A string representing the source of the timezone information.',
  ),
  zoneId: type('string').describe('A string specifying the ID of the timezone.'),
}).describe(
  'The PublicPropertyReferencedTime component represents a specific point in time that is determined by a property value. It is used within the API to specify time-related operations or filters that are based on property values.',
)

export type PublicPropertyReferencedTime = typeof PublicPropertyReferencedTimeSchema.infer

export const PublicTimePointOperationSchema = type({
  'endpointBehavior?': type('string').describe(
    'A string describing the behavior of the endpoint in the context of the time point operation.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the time point.',
  ),
  operationType: type("'TIME_POINT'").describe(
    "A string indicating the type of operation, which is 'TIME_POINT' by default.",
  ),
  operator: type('string').describe(
    'A string representing the operator used in the time point operation.',
  ),
  'propertyParser?': type('string').describe(
    'A string representing the parser used for the property in the time point operation.',
  ),
  timePoint: type(type(PublicDatePointSchema).or(PublicIndexedTimePointSchema))
    .or(PublicPropertyReferencedTimeSchema)
    .describe(
      'An object representing the specific time point used in the operation. It can be one of several types, such as a date point, indexed time point, or property-referenced time.',
    ),
  type: type('string').describe(
    'A string indicating the specific type of the time point operation.',
  ),
}).describe(
  'Represents a time point operation used in filtering or querying data based on specific time-related criteria. This component is typically used in scenarios where time-based operations are required, such as filtering records by a specific date or time point.',
)

export type PublicTimePointOperation = typeof PublicTimePointOperationSchema.infer

export const PublicRangedTimeOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  'lowerBoundEndpointBehavior?': type('string').describe(
    'A string specifying the behavior of the lower bound endpoint in the time range.',
  ),
  lowerBoundTimePoint: type(type(PublicDatePointSchema).or(PublicIndexedTimePointSchema))
    .or(PublicPropertyReferencedTimeSchema)
    .describe(
      'An object representing the lower bound time point of the range, which can be a date point, indexed time point, or property-referenced time.',
    ),
  operationType: type('string').describe(
    'A string indicating the operation type, which is related to time range operations.',
  ),
  operator: type('string').describe(
    'A string representing the operator used in the time range operation.',
  ),
  'propertyParser?': type('string').describe(
    'A string that defines the property parser used in the operation.',
  ),
  type: type("'TIME_RANGED'").describe(
    "A string indicating the type of operation, which is 'TIME_RANGED'.",
  ),
  'upperBoundEndpointBehavior?': type('string').describe(
    'A string specifying the behavior of the upper bound endpoint in the time range.',
  ),
  upperBoundTimePoint: type(type(PublicDatePointSchema).or(PublicIndexedTimePointSchema))
    .or(PublicPropertyReferencedTimeSchema)
    .describe(
      'An object representing the upper bound time point of the range, which can be a date point, indexed time point, or property-referenced time.',
    ),
}).describe(
  'Represents a time-based range operation used within the ListAppService API to filter or manipulate data based on time constraints. This component is utilized in scenarios where operations need to consider a range of time points, such as filtering records within a specific time frame.',
)

export type PublicRangedTimeOperation = typeof PublicRangedTimeOperationSchema.infer

export const PublicBoolPropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  operationType: type("'BOOL'").describe(
    "A string indicating the type of operation. The default value is 'BOOLEAN'.",
  ),
  operator: type('string').describe('A string representing the operator used in the operation.'),
  value: type('boolean').describe('A boolean representing the value to be used in the operation.'),
}).describe(
  'Represents an operation for boolean properties in a HubSpot account. This component is used to define how boolean properties should be evaluated in various operations, such as filtering or searching.',
)

export type PublicBoolPropertyOperation = typeof PublicBoolPropertyOperationSchema.infer

export const PublicNumberPropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that do not have a value set for the property.',
  ),
  operationType: type("'NUMBER'").describe(
    "A string indicating the type of operation. The default value is 'NUMBER'.",
  ),
  operator: type('string').describe('A string representing the operator used in the operation.'),
  value: type('number').describe('A number representing the value involved in the operation.'),
}).describe(
  'Represents an operation for handling number properties in a list within the HubSpot ListAppService API. This component is used to define operations that involve number-based criteria, such as filtering or evaluating list items based on numerical values.',
)

export type PublicNumberPropertyOperation = typeof PublicNumberPropertyOperationSchema.infer

export const PublicStringPropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the property.',
  ),
  operationType: type("'STRING'").describe(
    "A string indicating the type of operation. The default value is 'STRING'.",
  ),
  operator: type('string').describe('A string representing the operator used in the operation.'),
  value: type('string').describe('A string representing the value involved in the operation.'),
}).describe(
  "Represents an operation for handling string properties in the context of HubSpot's ListAppService API. This component is used to define operations on string properties, including specifying the type of operation, the operator to use, and any values involved.",
)

export type PublicStringPropertyOperation = typeof PublicStringPropertyOperationSchema.infer

export const PublicDateTimePropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set for the property should be included in the operation.',
  ),
  operationType: type("'DATETIME'").describe(
    "A string representing the type of operation being performed. The default value is 'DATE_TIME'.",
  ),
  operator: type('string').describe('A string specifying the operator used in the operation.'),
  requiresTimeZoneConversion: type('boolean').describe(
    'A boolean indicating whether the operation requires conversion based on time zones.',
  ),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing a Unix timestamp in milliseconds, used as a reference point for the operation.',
    ),
}).describe(
  'Represents an operation on a date-time property within the HubSpot ListAppService API. This component is used to define operations involving date-time properties, such as filtering or querying data based on specific date-time criteria.',
)

export type PublicDateTimePropertyOperation = typeof PublicDateTimePropertyOperationSchema.infer

export const PublicRangedDatePropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that do not have a value set for the property.',
  ),
  lowerBound: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the lower bound of the date range, formatted as an int64.'),
  operationType: type("'RANGED_DATE'").describe(
    "A string that indicates the type of operation, which is 'RANGED_DATE' by default.",
  ),
  operator: type('string').describe('A string representing the operator used in the operation.'),
  requiresTimeZoneConversion: type('boolean').describe(
    'A boolean indicating whether the operation requires time zone conversion.',
  ),
  upperBound: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the upper bound of the date range, formatted as an int64.'),
}).describe(
  'Represents an operation for filtering objects based on a date range property, used in contexts where date-based filtering is required. This component is typically used in request bodies to specify criteria for ranged date operations.',
)

export type PublicRangedDatePropertyOperation = typeof PublicRangedDatePropertyOperationSchema.infer

export const PublicComparativePropertyUpdatedOperationSchema = type({
  comparisonPropertyName: type('string').describe(
    'A string specifying the name of the property to be compared.',
  ),
  'defaultComparisonValue?': type('string').describe(
    'A string representing the default value to use in the comparison if no other value is set.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  operationType: type("'COMPARATIVE_PROPERTY_UPDATED'").describe(
    "A string indicating the type of operation. Defaults to 'COMPARATIVE_STRING'.",
  ),
  operator: type('string').describe('A string representing the operator used in the comparison.'),
}).describe(
  'Represents an operation for updating comparative properties in a list within the HubSpot ListAppService API. This component is used to define the criteria for comparing and updating properties based on specified conditions.',
)

export type PublicComparativePropertyUpdatedOperation =
  typeof PublicComparativePropertyUpdatedOperationSchema.infer

export const PublicComparativeDatePropertyOperationSchema = type({
  comparisonPropertyName: type('string').describe(
    'A string specifying the name of the property to be used for comparison.',
  ),
  'defaultComparisonValue?': type('string').describe(
    'A string representing the default value to be used in the comparison if no specific value is set.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that do not have a value set for the property being compared.',
  ),
  operationType: type("'COMPARATIVE_DATE'").describe(
    "A string indicating the type of operation, with a default value of 'COMPARATIVE_DATE'.",
  ),
  operator: type('string').describe('A string representing the operator used in the comparison.'),
}).describe(
  'The PublicComparativeDatePropertyOperation component represents an operation used to compare date properties within a HubSpot account. It is typically used in contexts where date-based comparisons are necessary, such as filtering or querying records based on specific date criteria.',
)

export type PublicComparativeDatePropertyOperation =
  typeof PublicComparativeDatePropertyOperationSchema.infer

export const PublicRollingDateRangePropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that do not have a value set for the property being filtered.',
  ),
  numberOfDays: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the number of days for the rolling date range.',
  ),
  operationType: type("'ROLLING_DATE_RANGE'").describe(
    "A string indicating the type of operation, which is 'ROLLING_DATE_RANGE' by default.",
  ),
  operator: type('string').describe(
    'A string representing the operator used in the filter operation.',
  ),
  requiresTimeZoneConversion: type('boolean').describe(
    'A boolean indicating whether the operation requires time zone conversion.',
  ),
}).describe(
  "The PublicRollingDateRangePropertyOperation component represents a filter operation for properties that involve a rolling date range. It is used in scenarios where you need to filter data based on a dynamic date range, such as the last 'n' days. This component is typically used in request bodies for filtering operations within the API.",
)

export type PublicRollingDateRangePropertyOperation =
  typeof PublicRollingDateRangePropertyOperationSchema.infer

export const PublicRollingPropertyUpdatedOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  numberOfDays: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the number of days over which the rolling operation is applied.',
  ),
  operationType: type("'ROLLING_PROPERTY_UPDATED'").describe(
    "A string indicating the type of operation, defaulting to 'ROLLING_PROPERTY_UPDATED'.",
  ),
  operator: type('string').describe('A string representing the operator used in the operation.'),
}).describe(
  'Represents an operation that updates a property based on a rolling time window. It is used in scenarios where properties need to be updated dynamically over a specified number of days.',
)

export type PublicRollingPropertyUpdatedOperation =
  typeof PublicRollingPropertyUpdatedOperationSchema.infer

export const PublicEnumerationPropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  operationType: type("'ENUMERATION'").describe(
    "A string indicating the type of operation, with a default value of 'ENUMERATION'.",
  ),
  operator: type('string').describe(
    'A string representing the operator used in the enumeration operation.',
  ),
  values: type('string[]').describe(
    'An array of strings representing the enumeration values involved in the operation.',
  ),
}).describe(
  'Represents an operation for handling enumeration properties within the API. This component is used to define operations that involve enumeration types, specifying how they should be processed or filtered.',
)

export type PublicEnumerationPropertyOperation =
  typeof PublicEnumerationPropertyOperationSchema.infer

export const PublicAllPropertyTypesOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set for the property should be included in the operation. This property is required.',
  ),
  operationType: type("'ALL_PROPERTY'").describe(
    'A string indicating the type of operation being performed. This property is required.',
  ),
  operator: type('string').describe(
    'A string representing the operator used in the filter operation. This property is required.',
  ),
}).describe(
  'The PublicAllPropertyTypesOperation component represents a filter operation that can handle various property types within the HubSpot API. It is used to specify conditions for filtering objects based on their properties, and it is typically utilized in search or filter operations.',
)

export type PublicAllPropertyTypesOperation = typeof PublicAllPropertyTypesOperationSchema.infer

export const PublicRangedNumberPropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the property.',
  ),
  lowerBound: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer specifying the lower bound of the range.'),
  operationType: type("'NUMBER_RANGED'").describe(
    "A string indicating the type of operation, which is 'RANGED_NUMBER' by default.",
  ),
  operator: type('string').describe('A string representing the operator used in the operation.'),
  upperBound: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer specifying the upper bound of the range.'),
}).describe(
  'Represents a ranged number property operation used in the ListAppService API. This component is utilized to define operations that involve numerical properties with specified upper and lower bounds.',
)

export type PublicRangedNumberPropertyOperation =
  typeof PublicRangedNumberPropertyOperationSchema.infer

export const PublicMultiStringPropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  operationType: type("'MULTISTRING'").describe(
    "A string indicating the type of operation. The default value is 'MULTI_STRING'.",
  ),
  operator: type('string').describe('A string representing the operator used in the operation.'),
  values: type('string[]').describe(
    'An array of strings representing the values involved in the operation.',
  ),
}).describe(
  'The PublicMultiStringPropertyOperation component represents an operation that involves multiple string properties. It is used in the context of filtering or processing data where multiple string values need to be considered. This component is typically used as part of a request or response in APIs that handle complex data operations.',
)

export type PublicMultiStringPropertyOperation =
  typeof PublicMultiStringPropertyOperationSchema.infer

export const PublicDatePropertyOperationSchema = type({
  day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the day component of the date.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that do not have a value set for the date property.',
  ),
  month: type('string').describe('An integer representing the month component of the date.'),
  operationType: type("'DATE'").describe(
    'A string indicating the type of operation, specifically for date properties.',
  ),
  operator: type('string').describe(
    'A string representing the operator used in the date operation.',
  ),
  year: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the year component of the date.',
  ),
}).describe(
  'The PublicDatePropertyOperation component represents a date-based operation used within the ListAppService API. It is utilized to specify date-related criteria for filtering or processing data, often as part of a request or response object.',
)

export type PublicDatePropertyOperation = typeof PublicDatePropertyOperationSchema.infer

export const PublicCalendarDatePropertyOperationSchema = type({
  'fiscalYearStart?': type(
    "'APRIL' | 'AUGUST' | 'DECEMBER' | 'FEBRUARY' | 'JANUARY' | 'JULY' | 'JUNE' | 'MARCH' | 'MAY' | 'NOVEMBER' | 'OCTOBER' | 'SEPTEMBER'",
  ).describe(
    'A string indicating the start of the fiscal year, used if the operation involves fiscal year calculations.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the calendar date property.',
  ),
  operationType: type("'CALENDAR_DATE'").describe(
    "A string indicating the type of operation. The default value is 'CALENDAR_DATE'.",
  ),
  operator: type('string').describe('A string representing the operator used in the operation.'),
  timeUnit: type('string').describe(
    "A string representing the unit of time used in the operation, such as 'DAY', 'WEEK', 'MONTH', or 'YEAR'.",
  ),
  'timeUnitCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the count of the time units involved in the operation.',
  ),
  'useFiscalYear?': type('boolean').describe(
    'A boolean indicating whether to use the fiscal year in the operation.',
  ),
}).describe(
  'The PublicCalendarDatePropertyOperation component represents an operation that can be performed on calendar date properties within the HubSpot API. It is used to define operations that involve calendar dates, such as filtering or manipulating date-based data.',
)

export type PublicCalendarDatePropertyOperation =
  typeof PublicCalendarDatePropertyOperationSchema.infer

export const PublicComparativeStringPropertyOperationSchema = type({
  comparisonPropertyName: type('string').describe(
    'A string specifying the name of the property to be compared.',
  ),
  'defaultComparisonValue?': type('string').describe(
    'A string representing the default value to use in the comparison if the property value is not set.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the property being compared.',
  ),
  operationType: type("'COMPARATIVE_STRING'").describe(
    "A string indicating the type of operation. Defaults to 'COMPARATIVE_STRING'.",
  ),
  operator: type('string').describe('A string representing the operator used in the comparison.'),
}).describe(
  'Represents a comparative string property operation used in filtering or querying within the HubSpot API. This component is typically used to compare string properties of objects, allowing for operations based on the comparison results.',
)

export type PublicComparativeStringPropertyOperation =
  typeof PublicComparativeStringPropertyOperationSchema.infer

export const PublicComparativeNumberPropertyOperationSchema = type({
  comparisonPropertyName: type('string').describe(
    'The name of the property to be compared, represented as a string. This property is required.',
  ),
  'defaultComparisonValue?': type('string').describe(
    'The default value used for comparison if no specific value is provided. This is an optional string value.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A required boolean that determines whether objects without a set value for the comparison property should be included in the operation.',
  ),
  operationType: type("'COMPARATIVE_NUMBER'").describe(
    'A required string that defines the type of operation being performed.',
  ),
  operator: type('string').describe(
    "A required string that specifies the comparison operator to be used, such as 'greater than' or 'less than'.",
  ),
}).describe(
  'The PublicComparativeNumberPropertyOperation component is used to define operations that compare numerical properties within HubSpot. It is typically used in scenarios where numerical comparisons are needed to filter or evaluate data.',
)

export type PublicComparativeNumberPropertyOperation =
  typeof PublicComparativeNumberPropertyOperationSchema.infer

export const PublicPropertyFilterSchema = type({
  filterType: type("'PROPERTY'").describe(
    'The type of filter being applied. This is a string value that specifies the kind of filter operation.',
  ),
  operation: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(PublicBoolPropertyOperationSchema).or(
                                      PublicNumberPropertyOperationSchema,
                                    ),
                                  ).or(PublicStringPropertyOperationSchema),
                                ).or(PublicDateTimePropertyOperationSchema),
                              ).or(PublicRangedDatePropertyOperationSchema),
                            ).or(PublicComparativePropertyUpdatedOperationSchema),
                          ).or(PublicComparativeDatePropertyOperationSchema),
                        ).or(PublicRollingDateRangePropertyOperationSchema),
                      ).or(PublicRollingPropertyUpdatedOperationSchema),
                    ).or(PublicEnumerationPropertyOperationSchema),
                  ).or(PublicAllPropertyTypesOperationSchema),
                ).or(PublicRangedNumberPropertyOperationSchema),
              ).or(PublicMultiStringPropertyOperationSchema),
            ).or(PublicDatePropertyOperationSchema),
          ).or(PublicCalendarDatePropertyOperationSchema),
        ).or(PublicTimePointOperationSchema),
      ).or(PublicRangedTimeOperationSchema),
    ).or(PublicComparativeStringPropertyOperationSchema),
  )
    .or(PublicComparativeNumberPropertyOperationSchema)
    .describe(
      'The specific operation or condition used in the filter. This is a string value that defines how the filter should be applied to the property.',
    ),
  property: type('string').describe(
    'The name of the property to which the filter is applied. This is a string value representing the property name.',
  ),
}).describe(
  'Represents a filter applied to a property within a list in the HubSpot ListAppService API. This component is used to define criteria for filtering list items based on property values.',
)

export type PublicPropertyFilter = typeof PublicPropertyFilterSchema.infer

export const PublicAssociationInListFilterSchema = type({
  associationCategory: type('string').describe(
    'A string that categorizes the type of association, providing additional context for the filter.',
  ),
  associationTypeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer that identifies the specific type of association that is being filtered.',
  ),
  coalescingRefineBy: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An optional refinement criterion that can be applied to the filter. It can be one of several types, such as PublicNumOccurrencesRefineBy or PublicRelativeComparativeTimestampRefineBy.',
    ),
  filterType: type("'ASSOCIATION'").describe(
    "A string that specifies the type of filter being applied. The default value is 'IN_LIST'.",
  ),
  listId: type('string').describe(
    'A string representing the unique identifier of the list to which the filter is applied.',
  ),
  operator: type('string').describe(
    'A string that defines the operator used in the filter. This determines how the filter criteria are applied.',
  ),
  'toObjectType?': type('string').describe(
    'A string that describes the type of object to which the association is related.',
  ),
  'toObjectTypeId?': type('string').describe(
    'A string that specifies the type ID of the object to which the association is related.',
  ),
}).describe(
  'The PublicAssociationInListFilter component is used to define a filter that applies to associations within a list. It specifies the criteria for filtering associations based on their type, category, and related object types. This component is typically used as part of a request to filter results in list-related operations.',
)

export type PublicAssociationInListFilter = typeof PublicAssociationInListFilterSchema.infer

export const PublicPageViewAnalyticsFilterSchema = type({
  'coalescingRefineBy?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An optional property that defines the method for refining the filter by coalescing multiple conditions. It can be one of several predefined refine types.',
    ),
  'enableTracking?': type('boolean').describe(
    'A boolean value that indicates whether tracking is enabled for the page view analytics filter.',
  ),
  filterType: type("'PAGE_VIEW'").describe(
    'A string representing the type of filter being applied. This property determines the category of the filter used in the analytics.',
  ),
  operator: type('string').describe(
    'A string indicating the operator used in the filter, which defines how the filter criteria are applied.',
  ),
  pageUrl: type('string').describe(
    'A string representing the specific URL of the page to be tracked or analyzed. This property is used to filter analytics data based on page URL.',
  ),
  'pruningRefineBy?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An optional property that specifies the method for refining the filter by pruning conditions. It can be one of several predefined refine types.',
    ),
}).describe(
  'The PublicPageViewAnalyticsFilter component is used to define filters for page view analytics within the HubSpot API. It specifies the criteria for tracking and analyzing page views, including the type of filter, operator, and specific page URL. This component is typically used in contexts where page view data needs to be filtered or refined for analytics purposes.',
)

export type PublicPageViewAnalyticsFilter = typeof PublicPageViewAnalyticsFilterSchema.infer

export const PublicCtaAnalyticsFilterSchema = type({
  'coalescingRefineBy?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An optional refinement criterion that can be one of several types, such as number of occurrences or time-based refinements.',
    ),
  ctaName: type('string').describe(
    'The name of the Call-To-Action being filtered for in the analytics data.',
  ),
  filterType: type("'CTA'").describe(
    "A string indicating the type of filter being applied. Defaults to 'CTA'.",
  ),
  operator: type('string').describe(
    'A string representing the operation to be performed by the filter.',
  ),
  'pruningRefineBy?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An optional refinement criterion used to further narrow down the filter results, similar to coalescingRefineBy.',
    ),
}).describe(
  'Represents a filter for analyzing Call-To-Action (CTA) interactions in HubSpot. This component is used to specify criteria for filtering CTA analytics data, such as the type of filter, operator, and specific CTA name.',
)

export type PublicCtaAnalyticsFilter = typeof PublicCtaAnalyticsFilterSchema.infer

export const PublicEventAnalyticsFilterSchema = type({
  'coalescingRefineBy?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An optional property that allows for additional refinement of the filter criteria using a coalescing method. It can be one of several predefined refinement types.',
    ),
  eventId: type('string').describe(
    'A string representing the unique identifier of the event to be filtered. This property is required.',
  ),
  filterType: type("'EVENT'").describe(
    'A string representing the type of filter being applied. This property is required.',
  ),
  operator: type('string').describe(
    'A string that specifies the operator used in the filter. This property is required.',
  ),
  'pruningRefineBy?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An optional property that allows for additional refinement of the filter criteria using a pruning method. It can be one of several predefined refinement types.',
    ),
}).describe(
  'The PublicEventAnalyticsFilter is a schema used to define filters for event analytics within the HubSpot API. It is used to specify criteria for filtering event data based on various parameters and is typically utilized in analytics and reporting contexts.',
)

export type PublicEventAnalyticsFilter = typeof PublicEventAnalyticsFilterSchema.infer

export const PublicFormSubmissionFilterSchema = type({
  'coalescingRefineBy?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An optional refinement criterion used to coalesce form submissions based on specific conditions. It can be one of several types, similar to pruningRefineBy.',
    ),
  filterType: type("'FORM_SUBMISSION'").describe(
    "A string that specifies the type of filter being applied. The default value is 'FORM_SUBMISSION'.",
  ),
  'formId?': type('string').describe(
    'A string representing the unique identifier of the form to which the filter applies.',
  ),
  operator: type("'FILLED_OUT' | 'NOT_FILLED_OUT'").describe(
    "A string that defines the operation to be performed by the filter. Valid values include 'FILLED_OUT' and 'NOT_FILLED_OUT'.",
  ),
  'pruningRefineBy?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An optional refinement criterion that further specifies the conditions for pruning form submissions. It can be one of several types, such as number of occurrences or timestamp comparisons.',
    ),
}).describe(
  'The PublicFormSubmissionFilter component is used to define criteria for filtering form submissions in HubSpot. It specifies the conditions under which a form submission is considered relevant, such as whether a form was filled out or not. This component is typically used in list filtering operations within the API.',
)

export type PublicFormSubmissionFilter = typeof PublicFormSubmissionFilterSchema.infer

export const PublicFormSubmissionOnPageFilterSchema = type({
  'coalescingRefineBy?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An optional refinement criterion used to coalesce results based on specific conditions, similar to pruningRefineBy.',
    ),
  filterType: type("'FORM_SUBMISSION_ON_PAGE'").describe(
    "The type of filter applied, which is fixed as 'FORM_SUBMISSION'.",
  ),
  'formId?': type('string').describe(
    'A string representing the unique identifier of the form to be filtered.',
  ),
  operator: type("'FILLED_OUT' | 'NOT_FILLED_OUT'").describe(
    "The operation to be performed by the filter. It is a string and can have values such as 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
  ),
  pageId: type('string').describe(
    'A string representing the unique identifier of the page where the form submission occurred.',
  ),
  'pruningRefineBy?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An optional property that allows further refinement of the filter using various criteria such as occurrences or time ranges.',
    ),
}).describe(
  'Represents a filter used to determine form submissions on specific pages in the HubSpot ListAppService API. This component is utilized to filter form submissions based on specific criteria such as form ID and page ID, and is typically used in search or filtering operations.',
)

export type PublicFormSubmissionOnPageFilter = typeof PublicFormSubmissionOnPageFilterSchema.infer

export const PublicEventFilterMetadataSchema = type({
  operation: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(PublicBoolPropertyOperationSchema).or(
                                      PublicNumberPropertyOperationSchema,
                                    ),
                                  ).or(PublicStringPropertyOperationSchema),
                                ).or(PublicDateTimePropertyOperationSchema),
                              ).or(PublicRangedDatePropertyOperationSchema),
                            ).or(PublicComparativePropertyUpdatedOperationSchema),
                          ).or(PublicComparativeDatePropertyOperationSchema),
                        ).or(PublicRollingDateRangePropertyOperationSchema),
                      ).or(PublicRollingPropertyUpdatedOperationSchema),
                    ).or(PublicEnumerationPropertyOperationSchema),
                  ).or(PublicAllPropertyTypesOperationSchema),
                ).or(PublicRangedNumberPropertyOperationSchema),
              ).or(PublicMultiStringPropertyOperationSchema),
            ).or(PublicDatePropertyOperationSchema),
          ).or(PublicCalendarDatePropertyOperationSchema),
        ).or(PublicTimePointOperationSchema),
      ).or(PublicRangedTimeOperationSchema),
    ).or(PublicComparativeStringPropertyOperationSchema),
  )
    .or(PublicComparativeNumberPropertyOperationSchema)
    .describe(
      'Defines the operation to be applied to the property for filtering. It is a string value.',
    ),
  property: type('string').describe(
    'Represents the specific property of the event that the filter is targeting. It is a string value.',
  ),
}).describe(
  'PublicEventFilterMetadata is a schema used within the ListAppService API to define metadata for event filters. It is utilized to specify the criteria for filtering events based on certain properties and operations.',
)

export type PublicEventFilterMetadata = typeof PublicEventFilterMetadataSchema.infer

export const PublicIntegrationEventFilterSchema = type({
  eventTypeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A string that uniquely identifies the type of event to be filtered. This property is required.',
  ),
  filterLines: type(PublicEventFilterMetadataSchema)
    .array()
    .describe(
      'An array of filter lines that define additional filtering criteria. Each filter line is an object that specifies conditions for filtering events.',
    ),
  filterType: type("'INTEGRATION_EVENT'").describe(
    'A string representing the type of filter being applied. This property is required.',
  ),
}).describe(
  'The PublicIntegrationEventFilter component is used to define filters for integration events within the HubSpot API. It specifies the criteria for filtering events based on their type and associated filter lines. This component is typically used in contexts where integration event filtering is required, such as in list operations or event processing.',
)

export type PublicIntegrationEventFilter = typeof PublicIntegrationEventFilterSchema.infer

export const PublicEmailSubscriptionFilterSchema = type({
  acceptedStatuses: type('string[]').describe(
    'An array of strings indicating the statuses that are accepted for the filter.',
  ),
  filterType: type("'EMAIL_SUBSCRIPTION'").describe(
    "A string indicating the type of filter. The default value is 'EMAIL_SUBSCRIPTION'.",
  ),
  subscriptionIds: type('string[]').describe(
    'An array of strings representing the IDs of the subscriptions to filter by.',
  ),
  'subscriptionType?': type('string').describe(
    'A string representing the type of subscription to filter by.',
  ),
}).describe(
  'Represents a filter for email subscriptions in a HubSpot account, used to specify criteria for filtering email subscription data. This component is typically used within filter branches to refine search or list operations based on email subscription status and type.',
)

export type PublicEmailSubscriptionFilter = typeof PublicEmailSubscriptionFilterSchema.infer

export const PublicCommunicationSubscriptionFilterSchema = type({
  acceptedOptStates: type('string[]').describe(
    'An array of strings representing the opt-in states that are accepted for the subscription.',
  ),
  'businessUnitId?': type('string').describe(
    'A string representing the ID of the business unit associated with the subscription.',
  ),
  channel: type('string').describe(
    'A string indicating the communication channel for the subscription.',
  ),
  filterType: type("'COMMUNICATION_SUBSCRIPTION'").describe(
    "A string representing the type of filter. Defaults to 'COMMUNICATION_SUBSCRIPTION'.",
  ),
  subscriptionIds: type('string[]').describe(
    'An array of strings representing the IDs of the subscriptions to be filtered.',
  ),
  subscriptionType: type('string').describe(
    'A string indicating the type of subscription being filtered.',
  ),
}).describe(
  'Represents a filter for communication subscriptions in the HubSpot API, used to specify criteria for filtering communication subscriptions based on various parameters.',
)

export type PublicCommunicationSubscriptionFilter =
  typeof PublicCommunicationSubscriptionFilterSchema.infer

export const PublicSurveyMonkeyFilterSchema = type({
  filterType: type("'SURVEY_MONKEY'").describe(
    "A string representing the type of filter. The default value is 'SURVEY_MONKEY_VALUE'.",
  ),
  operator: type('string').describe(
    'A string that specifies the operation to be performed for the filter.',
  ),
  surveyId: type('string').describe(
    'A string that uniquely identifies the survey from which the data is being filtered.',
  ),
}).describe(
  'Represents a filter used in the ListAppService API to apply conditions based on SurveyMonkey data. This component is utilized when filtering lists by specific survey responses.',
)

export type PublicSurveyMonkeyFilter = typeof PublicSurveyMonkeyFilterSchema.infer

export const PublicSurveyMonkeyValueFilterSchema = type({
  filterType: type("'SURVEY_MONKEY_VALUE'").describe(
    "A string that specifies the type of filter being applied. Default value is 'SURVEY_MONKEY_VALUE'.",
  ),
  operator: type('string').describe(
    'A string that specifies the operator used in the filter, determining how the survey data should be evaluated against the specified criteria.',
  ),
  'surveyAnswerColId?': type('string').describe(
    'A string representing the column identifier for the survey answer being filtered.',
  ),
  'surveyAnswerRowId?': type('string').describe(
    'A string representing the row identifier for the survey answer being filtered.',
  ),
  surveyId: type('string').describe(
    'A string representing the unique identifier of the SurveyMonkey survey.',
  ),
  surveyQuestion: type('string').describe(
    'A string indicating the specific question within the survey that the filter is targeting.',
  ),
  valueComparison: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(PublicBoolPropertyOperationSchema).or(
                                      PublicNumberPropertyOperationSchema,
                                    ),
                                  ).or(PublicStringPropertyOperationSchema),
                                ).or(PublicDateTimePropertyOperationSchema),
                              ).or(PublicRangedDatePropertyOperationSchema),
                            ).or(PublicComparativePropertyUpdatedOperationSchema),
                          ).or(PublicComparativeDatePropertyOperationSchema),
                        ).or(PublicRollingDateRangePropertyOperationSchema),
                      ).or(PublicRollingPropertyUpdatedOperationSchema),
                    ).or(PublicEnumerationPropertyOperationSchema),
                  ).or(PublicAllPropertyTypesOperationSchema),
                ).or(PublicRangedNumberPropertyOperationSchema),
              ).or(PublicMultiStringPropertyOperationSchema),
            ).or(PublicDatePropertyOperationSchema),
          ).or(PublicCalendarDatePropertyOperationSchema),
        ).or(PublicTimePointOperationSchema),
      ).or(PublicRangedTimeOperationSchema),
    ).or(PublicComparativeStringPropertyOperationSchema),
  )
    .or(PublicComparativeNumberPropertyOperationSchema)
    .describe(
      'An object that defines the operation for comparing values, which can be one of several types such as boolean, number, string, date, or enumeration operations.',
    ),
}).describe(
  'Represents a filter used to evaluate SurveyMonkey responses within the HubSpot ListAppService API. This component is used to specify criteria for filtering SurveyMonkey survey data based on specific questions and answers.',
)

export type PublicSurveyMonkeyValueFilter = typeof PublicSurveyMonkeyValueFilterSchema.infer

export const PublicWebinarFilterSchema = type({
  filterType: type("'WEBINAR'").describe(
    "A string that specifies the type of filter being applied. The default value is 'WEBINAR'.",
  ),
  operator: type('string').describe(
    'A string that defines the operation or condition applied by the filter.',
  ),
  'webinarId?': type('string').describe(
    'A string representing the unique identifier of the webinar to which the filter is applied.',
  ),
}).describe(
  'Represents a filter used in the context of webinars, specifying the type of filter and its criteria. This component is used to filter webinar-related data based on specific conditions.',
)

export type PublicWebinarFilter = typeof PublicWebinarFilterSchema.infer

export const PublicEmailEventFilterSchema = type({
  appId: type('string').describe(
    'A string representing the application ID associated with the email event.',
  ),
  'clickUrl?': type('string').describe(
    'A string representing the URL that is clicked in the email event.',
  ),
  emailId: type('string').describe(
    'A string representing the unique identifier of the email associated with the event.',
  ),
  filterType: type("'EMAIL_EVENT'").describe(
    'A string representing the type of filter being applied. This property is required.',
  ),
  level: type('string').describe('A string indicating the level of the email event filter.'),
  operator: type(
    "'BOUNCED' | 'LINK_CLICKED' | 'MARKED_SPAM' | 'OPENED' | 'OPENED_BUT_LINK_NOT_CLICKED' | 'OPENED_BUT_NOT_REPLIED' | 'RECEIVED' | 'RECEIVED_BUT_NOT_OPENED' | 'REPLIED' | 'SENT' | 'SENT_BUT_LINK_NOT_CLICKED' | 'SENT_BUT_NOT_RECEIVED' | 'UNSUBSCRIBED'",
  ).describe('A string that specifies the operator used in the filter condition.'),
  'pruningRefineBy?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An object that provides additional criteria for refining the filter. It can be one of several types such as PublicNumOccurrencesRefineBy, PublicSetOccurrencesRefineBy, etc.',
    ),
}).describe(
  'The PublicEmailEventFilter component is used to define filters for email events within the HubSpot API. It specifies criteria for filtering email events based on various properties such as filter type, level, email ID, and more. This component is typically used in scenarios where email event data needs to be filtered or refined according to specific conditions.',
)

export type PublicEmailEventFilter = typeof PublicEmailEventFilterSchema.infer

export const PublicPrivacyAnalyticsFilterSchema = type({
  filterType: type("'PRIVACY'").describe(
    "A string representing the type of filter. The default value is 'PRIVACY_ANALYTICS'.",
  ),
  operator: type('string').describe(
    'A string that defines the operator used in the filter condition.',
  ),
  privacyName: type('string').describe(
    'A string that specifies the name of the privacy setting being filtered.',
  ),
}).describe(
  'The PublicPrivacyAnalyticsFilter is a schema used to define filters related to privacy analytics in the HubSpot API. It is typically used within filter branches to specify conditions based on privacy-related data.',
)

export type PublicPrivacyAnalyticsFilter = typeof PublicPrivacyAnalyticsFilterSchema.infer

export const PublicAdsSearchFilterSchema = type({
  adNetwork: type('string').describe(
    'The advertising network being targeted by the filter. This is a string value indicating the ad network.',
  ),
  entityType: type('string').describe(
    'The type of entity to which the filter is applied. This is a string value representing the entity type.',
  ),
  filterType: type("'ADS_SEARCH'").describe(
    'The type of filter being applied. This is a string value that defines the category or nature of the filter.',
  ),
  operator: type('string').describe(
    'The operator used to apply the filter. This is a string value that specifies the logical operation for the filter.',
  ),
  searchTermType: type('string').describe(
    'The type of search term used in the filter. This is a string value that specifies how the search term is interpreted.',
  ),
  searchTerms: type('string[]').describe(
    'An array of strings representing the search terms used in the filter.',
  ),
}).describe(
  'The PublicAdsSearchFilter component is used to define filters for searching advertisements within the HubSpot API. It specifies the criteria for filtering ads based on various parameters such as filter type, entity type, search term type, and more.',
)

export type PublicAdsSearchFilter = typeof PublicAdsSearchFilterSchema.infer

export const PublicAdsTimeFilterSchema = type({
  filterType: type("'ADS_TIME'").describe(
    "A string representing the type of filter being applied. The default value is 'ADS_TIME'.",
  ),
  pruningRefineBy: type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An optional property that allows further refinement of the filter criteria based on time. It can be one of several types, such as relative or absolute time comparisons.',
    ),
}).describe(
  'The PublicAdsTimeFilter component is used to define a filter for advertisements based on time-related criteria. It is typically utilized in scenarios where time-based filtering of ad data is required.',
)

export type PublicAdsTimeFilter = typeof PublicAdsTimeFilterSchema.infer

export const PublicInListFilterMetadataSchema = type({
  id: type('string').describe(
    'A string representing the unique identifier for the filter metadata.',
  ),
  inListType: type('string').describe(
    'A string indicating the type of list that the filter applies to.',
  ),
}).describe(
  'The PublicInListFilterMetadata component represents metadata information for a filter that checks if an item is part of a list. This component is used within the context of filtering operations in the ListAppService API.',
)

export type PublicInListFilterMetadata = typeof PublicInListFilterMetadataSchema.infer

export const PublicInListFilterSchema = type({
  filterType: type("'IN_LIST'").describe(
    "A string indicating the type of filter. Defaults to 'IN_LIST'.",
  ),
  listId: type('string').describe(
    'The unique identifier of the list to check for membership, represented as a string.',
  ),
  'metadata?': PublicInListFilterMetadataSchema,
  operator: type('string').describe('A string representing the operator used in the filter.'),
}).describe(
  'Represents a filter used to determine if an item is part of a specified list in HubSpot. This component is used in filtering operations where inclusion in a list is a criterion.',
)

export type PublicInListFilter = typeof PublicInListFilterSchema.infer

export const PublicUnifiedEventsFilterSchema = type({
  'coalescingRefineBy?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An optional refinement condition used to coalesce events based on specific criteria, such as number of occurrences or time range.',
    ),
  'eventTypeId?': type('string').describe(
    'A string representing the unique identifier for the event type being filtered.',
  ),
  filterLines: type(PublicEventFilterMetadataSchema)
    .array()
    .describe(
      'An array of filters that are applied to the events. Each filter specifies additional criteria for refining the event data.',
    ),
  filterType: type("'UNIFIED_EVENTS'").describe(
    "A string that specifies the type of filter, defaulting to 'UNIFIED_EVENTS'.",
  ),
  'pruningRefineBy?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(PublicNumOccurrencesRefineBySchema).or(PublicSetOccurrencesRefineBySchema),
              ).or(PublicRelativeComparativeTimestampRefineBySchema),
            ).or(PublicRelativeRangedTimestampRefineBySchema),
          ).or(PublicAbsoluteComparativeTimestampRefineBySchema),
        ).or(PublicAbsoluteRangedTimestampRefineBySchema),
      ).or(PublicAllHistoryRefineBySchema),
    ).or(PublicTimePointOperationSchema),
  )
    .or(PublicRangedTimeOperationSchema)
    .describe(
      'An optional refinement condition used to prune the events based on specific criteria, such as number of occurrences or time range.',
    ),
}).describe(
  'The PublicUnifiedEventsFilter component is used to define a filter for unified events in the HubSpot API. It specifies the criteria for filtering events based on their type and other refining conditions. This component is typically used within filter branches to refine event data based on specific conditions.',
)

export type PublicUnifiedEventsFilter = typeof PublicUnifiedEventsFilterSchema.infer

export const PublicConstantFilterSchema = type({
  filterType: type("'CONSTANT'").describe(
    "A string that specifies the type of filter. For this component, it is a constant value indicating the filter's nature.",
  ),
  shouldAccept: type('boolean').describe(
    'A boolean indicating whether the filter condition should be accepted or not.',
  ),
  'source?': type('string').describe(
    'A string that represents the origin or context of the filter, providing additional information about where or how the filter is applied.',
  ),
}).describe(
  'The PublicConstantFilter component represents a filter used in the HubSpot ListAppService API to apply constant conditions to lists. It is typically used as part of filter branches to define static criteria that do not change over time.',
)

export type PublicConstantFilter = typeof PublicConstantFilterSchema.infer

export const PublicOrFilterBranchSchema = scope({
  PublicPropertyFilterSchema: PublicPropertyFilterSchema,
  PublicAssociationInListFilterSchema: PublicAssociationInListFilterSchema,
  PublicPageViewAnalyticsFilterSchema: PublicPageViewAnalyticsFilterSchema,
  PublicCtaAnalyticsFilterSchema: PublicCtaAnalyticsFilterSchema,
  PublicEventAnalyticsFilterSchema: PublicEventAnalyticsFilterSchema,
  PublicFormSubmissionFilterSchema: PublicFormSubmissionFilterSchema,
  PublicFormSubmissionOnPageFilterSchema: PublicFormSubmissionOnPageFilterSchema,
  PublicIntegrationEventFilterSchema: PublicIntegrationEventFilterSchema,
  PublicEmailSubscriptionFilterSchema: PublicEmailSubscriptionFilterSchema,
  PublicCommunicationSubscriptionFilterSchema: PublicCommunicationSubscriptionFilterSchema,
  PublicSurveyMonkeyFilterSchema: PublicSurveyMonkeyFilterSchema,
  PublicSurveyMonkeyValueFilterSchema: PublicSurveyMonkeyValueFilterSchema,
  PublicWebinarFilterSchema: PublicWebinarFilterSchema,
  PublicEmailEventFilterSchema: PublicEmailEventFilterSchema,
  PublicPrivacyAnalyticsFilterSchema: PublicPrivacyAnalyticsFilterSchema,
  PublicAdsSearchFilterSchema: PublicAdsSearchFilterSchema,
  PublicAdsTimeFilterSchema: PublicAdsTimeFilterSchema,
  PublicInListFilterSchema: PublicInListFilterSchema,
  PublicUnifiedEventsFilterSchema: PublicUnifiedEventsFilterSchema,
  PublicConstantFilterSchema: PublicConstantFilterSchema,
  PublicNumOccurrencesRefineBySchema: PublicNumOccurrencesRefineBySchema,
  PublicSetOccurrencesRefineBySchema: PublicSetOccurrencesRefineBySchema,
  PublicRelativeComparativeTimestampRefineBySchema:
    PublicRelativeComparativeTimestampRefineBySchema,
  PublicRelativeRangedTimestampRefineBySchema: PublicRelativeRangedTimestampRefineBySchema,
  PublicAbsoluteComparativeTimestampRefineBySchema:
    PublicAbsoluteComparativeTimestampRefineBySchema,
  PublicAbsoluteRangedTimestampRefineBySchema: PublicAbsoluteRangedTimestampRefineBySchema,
  PublicAllHistoryRefineBySchema: PublicAllHistoryRefineBySchema,
  PublicTimePointOperationSchema: PublicTimePointOperationSchema,
  PublicRangedTimeOperationSchema: PublicRangedTimeOperationSchema,
  PublicUnifiedEventsFilterBranchSchema: [
    {
      'coalescingRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
      ],
      eventTypeId: [
        'string',
        '@',
        'A string that specifies the ID of the event type being filtered.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
      ],
      filterBranchType: [
        "'UNIFIED_EVENTS'",
        '@',
        "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
      ],
      operator: [
        "'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'",
        '@',
        "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
      ],
      'pruningRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
      ],
    },
    '@',
    "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
  ],
  PublicRestrictedFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'RESTRICTED'",
        '@',
        "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
      ],
    },
    '@',
    'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
  ],
  PublicOrFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used to combine the filters within the branch.',
      ],
      filterBranchType: [
        "'OR'",
        '@',
        "A string indicating the type of filter branch, which is 'OR' for this component.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
      ],
    },
    '@',
    "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
  ],
  PublicNotAnyFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used in the filter branch.',
      ],
      filterBranchType: [
        "'NOT_ANY'",
        '@',
        "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
      ],
    },
    '@',
    'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
  ],
  PublicNotAllFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'NOT_ALL'",
        '@',
        "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
      ],
    },
    '@',
    "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
  ],
  PublicAssociationFilterBranchSchema: [
    {
      associationCategory: [
        'string',
        '@',
        'A string that categorizes the type of association being filtered.',
      ],
      associationTypeId: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'An integer representing the type ID of the association.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string that defines the logical operator for combining filters within this branch.',
      ],
      filterBranchType: [
        "'ASSOCIATION'",
        '@',
        "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex logical groupings of filters.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
      ],
      objectTypeId: [
        'string',
        '@',
        'A string representing the type ID of the object involved in the association.',
      ],
      operator: ['string', '@', 'A string that specifies the operator used in the filter logic.'],
    },
    '@',
    'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
  ],
  PublicAndFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'AND'",
        '@',
        "A string indicating the type of filter branch. Defaults to 'AND'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
      ],
    },
    '@',
    "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
  ],
}).export().PublicOrFilterBranchSchema

export type PublicOrFilterBranch = typeof PublicOrFilterBranchSchema.infer

export const PublicAndFilterBranchSchema = scope({
  PublicPropertyFilterSchema: PublicPropertyFilterSchema,
  PublicAssociationInListFilterSchema: PublicAssociationInListFilterSchema,
  PublicPageViewAnalyticsFilterSchema: PublicPageViewAnalyticsFilterSchema,
  PublicCtaAnalyticsFilterSchema: PublicCtaAnalyticsFilterSchema,
  PublicEventAnalyticsFilterSchema: PublicEventAnalyticsFilterSchema,
  PublicFormSubmissionFilterSchema: PublicFormSubmissionFilterSchema,
  PublicFormSubmissionOnPageFilterSchema: PublicFormSubmissionOnPageFilterSchema,
  PublicIntegrationEventFilterSchema: PublicIntegrationEventFilterSchema,
  PublicEmailSubscriptionFilterSchema: PublicEmailSubscriptionFilterSchema,
  PublicCommunicationSubscriptionFilterSchema: PublicCommunicationSubscriptionFilterSchema,
  PublicSurveyMonkeyFilterSchema: PublicSurveyMonkeyFilterSchema,
  PublicSurveyMonkeyValueFilterSchema: PublicSurveyMonkeyValueFilterSchema,
  PublicWebinarFilterSchema: PublicWebinarFilterSchema,
  PublicEmailEventFilterSchema: PublicEmailEventFilterSchema,
  PublicPrivacyAnalyticsFilterSchema: PublicPrivacyAnalyticsFilterSchema,
  PublicAdsSearchFilterSchema: PublicAdsSearchFilterSchema,
  PublicAdsTimeFilterSchema: PublicAdsTimeFilterSchema,
  PublicInListFilterSchema: PublicInListFilterSchema,
  PublicUnifiedEventsFilterSchema: PublicUnifiedEventsFilterSchema,
  PublicConstantFilterSchema: PublicConstantFilterSchema,
  PublicNumOccurrencesRefineBySchema: PublicNumOccurrencesRefineBySchema,
  PublicSetOccurrencesRefineBySchema: PublicSetOccurrencesRefineBySchema,
  PublicRelativeComparativeTimestampRefineBySchema:
    PublicRelativeComparativeTimestampRefineBySchema,
  PublicRelativeRangedTimestampRefineBySchema: PublicRelativeRangedTimestampRefineBySchema,
  PublicAbsoluteComparativeTimestampRefineBySchema:
    PublicAbsoluteComparativeTimestampRefineBySchema,
  PublicAbsoluteRangedTimestampRefineBySchema: PublicAbsoluteRangedTimestampRefineBySchema,
  PublicAllHistoryRefineBySchema: PublicAllHistoryRefineBySchema,
  PublicTimePointOperationSchema: PublicTimePointOperationSchema,
  PublicRangedTimeOperationSchema: PublicRangedTimeOperationSchema,
  PublicUnifiedEventsFilterBranchSchema: [
    {
      'coalescingRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
      ],
      eventTypeId: [
        'string',
        '@',
        'A string that specifies the ID of the event type being filtered.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
      ],
      filterBranchType: [
        "'UNIFIED_EVENTS'",
        '@',
        "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
      ],
      operator: [
        "'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'",
        '@',
        "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
      ],
      'pruningRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
      ],
    },
    '@',
    "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
  ],
  PublicRestrictedFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'RESTRICTED'",
        '@',
        "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
      ],
    },
    '@',
    'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
  ],
  PublicOrFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used to combine the filters within the branch.',
      ],
      filterBranchType: [
        "'OR'",
        '@',
        "A string indicating the type of filter branch, which is 'OR' for this component.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
      ],
    },
    '@',
    "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
  ],
  PublicNotAnyFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used in the filter branch.',
      ],
      filterBranchType: [
        "'NOT_ANY'",
        '@',
        "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
      ],
    },
    '@',
    'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
  ],
  PublicNotAllFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'NOT_ALL'",
        '@',
        "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
      ],
    },
    '@',
    "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
  ],
  PublicAssociationFilterBranchSchema: [
    {
      associationCategory: [
        'string',
        '@',
        'A string that categorizes the type of association being filtered.',
      ],
      associationTypeId: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'An integer representing the type ID of the association.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string that defines the logical operator for combining filters within this branch.',
      ],
      filterBranchType: [
        "'ASSOCIATION'",
        '@',
        "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex logical groupings of filters.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
      ],
      objectTypeId: [
        'string',
        '@',
        'A string representing the type ID of the object involved in the association.',
      ],
      operator: ['string', '@', 'A string that specifies the operator used in the filter logic.'],
    },
    '@',
    'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
  ],
  PublicAndFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'AND'",
        '@',
        "A string indicating the type of filter branch. Defaults to 'AND'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
      ],
    },
    '@',
    "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
  ],
}).export().PublicAndFilterBranchSchema

export type PublicAndFilterBranch = typeof PublicAndFilterBranchSchema.infer

export const PublicNotAllFilterBranchSchema = scope({
  PublicPropertyFilterSchema: PublicPropertyFilterSchema,
  PublicAssociationInListFilterSchema: PublicAssociationInListFilterSchema,
  PublicPageViewAnalyticsFilterSchema: PublicPageViewAnalyticsFilterSchema,
  PublicCtaAnalyticsFilterSchema: PublicCtaAnalyticsFilterSchema,
  PublicEventAnalyticsFilterSchema: PublicEventAnalyticsFilterSchema,
  PublicFormSubmissionFilterSchema: PublicFormSubmissionFilterSchema,
  PublicFormSubmissionOnPageFilterSchema: PublicFormSubmissionOnPageFilterSchema,
  PublicIntegrationEventFilterSchema: PublicIntegrationEventFilterSchema,
  PublicEmailSubscriptionFilterSchema: PublicEmailSubscriptionFilterSchema,
  PublicCommunicationSubscriptionFilterSchema: PublicCommunicationSubscriptionFilterSchema,
  PublicSurveyMonkeyFilterSchema: PublicSurveyMonkeyFilterSchema,
  PublicSurveyMonkeyValueFilterSchema: PublicSurveyMonkeyValueFilterSchema,
  PublicWebinarFilterSchema: PublicWebinarFilterSchema,
  PublicEmailEventFilterSchema: PublicEmailEventFilterSchema,
  PublicPrivacyAnalyticsFilterSchema: PublicPrivacyAnalyticsFilterSchema,
  PublicAdsSearchFilterSchema: PublicAdsSearchFilterSchema,
  PublicAdsTimeFilterSchema: PublicAdsTimeFilterSchema,
  PublicInListFilterSchema: PublicInListFilterSchema,
  PublicUnifiedEventsFilterSchema: PublicUnifiedEventsFilterSchema,
  PublicConstantFilterSchema: PublicConstantFilterSchema,
  PublicNumOccurrencesRefineBySchema: PublicNumOccurrencesRefineBySchema,
  PublicSetOccurrencesRefineBySchema: PublicSetOccurrencesRefineBySchema,
  PublicRelativeComparativeTimestampRefineBySchema:
    PublicRelativeComparativeTimestampRefineBySchema,
  PublicRelativeRangedTimestampRefineBySchema: PublicRelativeRangedTimestampRefineBySchema,
  PublicAbsoluteComparativeTimestampRefineBySchema:
    PublicAbsoluteComparativeTimestampRefineBySchema,
  PublicAbsoluteRangedTimestampRefineBySchema: PublicAbsoluteRangedTimestampRefineBySchema,
  PublicAllHistoryRefineBySchema: PublicAllHistoryRefineBySchema,
  PublicTimePointOperationSchema: PublicTimePointOperationSchema,
  PublicRangedTimeOperationSchema: PublicRangedTimeOperationSchema,
  PublicUnifiedEventsFilterBranchSchema: [
    {
      'coalescingRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
      ],
      eventTypeId: [
        'string',
        '@',
        'A string that specifies the ID of the event type being filtered.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
      ],
      filterBranchType: [
        "'UNIFIED_EVENTS'",
        '@',
        "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
      ],
      operator: [
        "'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'",
        '@',
        "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
      ],
      'pruningRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
      ],
    },
    '@',
    "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
  ],
  PublicRestrictedFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'RESTRICTED'",
        '@',
        "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
      ],
    },
    '@',
    'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
  ],
  PublicOrFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used to combine the filters within the branch.',
      ],
      filterBranchType: [
        "'OR'",
        '@',
        "A string indicating the type of filter branch, which is 'OR' for this component.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
      ],
    },
    '@',
    "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
  ],
  PublicNotAnyFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used in the filter branch.',
      ],
      filterBranchType: [
        "'NOT_ANY'",
        '@',
        "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
      ],
    },
    '@',
    'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
  ],
  PublicNotAllFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'NOT_ALL'",
        '@',
        "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
      ],
    },
    '@',
    "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
  ],
  PublicAssociationFilterBranchSchema: [
    {
      associationCategory: [
        'string',
        '@',
        'A string that categorizes the type of association being filtered.',
      ],
      associationTypeId: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'An integer representing the type ID of the association.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string that defines the logical operator for combining filters within this branch.',
      ],
      filterBranchType: [
        "'ASSOCIATION'",
        '@',
        "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex logical groupings of filters.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
      ],
      objectTypeId: [
        'string',
        '@',
        'A string representing the type ID of the object involved in the association.',
      ],
      operator: ['string', '@', 'A string that specifies the operator used in the filter logic.'],
    },
    '@',
    'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
  ],
  PublicAndFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'AND'",
        '@',
        "A string indicating the type of filter branch. Defaults to 'AND'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
      ],
    },
    '@',
    "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
  ],
}).export().PublicNotAllFilterBranchSchema

export type PublicNotAllFilterBranch = typeof PublicNotAllFilterBranchSchema.infer

export const PublicNotAnyFilterBranchSchema = scope({
  PublicPropertyFilterSchema: PublicPropertyFilterSchema,
  PublicAssociationInListFilterSchema: PublicAssociationInListFilterSchema,
  PublicPageViewAnalyticsFilterSchema: PublicPageViewAnalyticsFilterSchema,
  PublicCtaAnalyticsFilterSchema: PublicCtaAnalyticsFilterSchema,
  PublicEventAnalyticsFilterSchema: PublicEventAnalyticsFilterSchema,
  PublicFormSubmissionFilterSchema: PublicFormSubmissionFilterSchema,
  PublicFormSubmissionOnPageFilterSchema: PublicFormSubmissionOnPageFilterSchema,
  PublicIntegrationEventFilterSchema: PublicIntegrationEventFilterSchema,
  PublicEmailSubscriptionFilterSchema: PublicEmailSubscriptionFilterSchema,
  PublicCommunicationSubscriptionFilterSchema: PublicCommunicationSubscriptionFilterSchema,
  PublicSurveyMonkeyFilterSchema: PublicSurveyMonkeyFilterSchema,
  PublicSurveyMonkeyValueFilterSchema: PublicSurveyMonkeyValueFilterSchema,
  PublicWebinarFilterSchema: PublicWebinarFilterSchema,
  PublicEmailEventFilterSchema: PublicEmailEventFilterSchema,
  PublicPrivacyAnalyticsFilterSchema: PublicPrivacyAnalyticsFilterSchema,
  PublicAdsSearchFilterSchema: PublicAdsSearchFilterSchema,
  PublicAdsTimeFilterSchema: PublicAdsTimeFilterSchema,
  PublicInListFilterSchema: PublicInListFilterSchema,
  PublicUnifiedEventsFilterSchema: PublicUnifiedEventsFilterSchema,
  PublicConstantFilterSchema: PublicConstantFilterSchema,
  PublicNumOccurrencesRefineBySchema: PublicNumOccurrencesRefineBySchema,
  PublicSetOccurrencesRefineBySchema: PublicSetOccurrencesRefineBySchema,
  PublicRelativeComparativeTimestampRefineBySchema:
    PublicRelativeComparativeTimestampRefineBySchema,
  PublicRelativeRangedTimestampRefineBySchema: PublicRelativeRangedTimestampRefineBySchema,
  PublicAbsoluteComparativeTimestampRefineBySchema:
    PublicAbsoluteComparativeTimestampRefineBySchema,
  PublicAbsoluteRangedTimestampRefineBySchema: PublicAbsoluteRangedTimestampRefineBySchema,
  PublicAllHistoryRefineBySchema: PublicAllHistoryRefineBySchema,
  PublicTimePointOperationSchema: PublicTimePointOperationSchema,
  PublicRangedTimeOperationSchema: PublicRangedTimeOperationSchema,
  PublicUnifiedEventsFilterBranchSchema: [
    {
      'coalescingRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
      ],
      eventTypeId: [
        'string',
        '@',
        'A string that specifies the ID of the event type being filtered.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
      ],
      filterBranchType: [
        "'UNIFIED_EVENTS'",
        '@',
        "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
      ],
      operator: [
        "'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'",
        '@',
        "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
      ],
      'pruningRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
      ],
    },
    '@',
    "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
  ],
  PublicRestrictedFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'RESTRICTED'",
        '@',
        "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
      ],
    },
    '@',
    'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
  ],
  PublicOrFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used to combine the filters within the branch.',
      ],
      filterBranchType: [
        "'OR'",
        '@',
        "A string indicating the type of filter branch, which is 'OR' for this component.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
      ],
    },
    '@',
    "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
  ],
  PublicNotAnyFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used in the filter branch.',
      ],
      filterBranchType: [
        "'NOT_ANY'",
        '@',
        "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
      ],
    },
    '@',
    'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
  ],
  PublicNotAllFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'NOT_ALL'",
        '@',
        "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
      ],
    },
    '@',
    "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
  ],
  PublicAssociationFilterBranchSchema: [
    {
      associationCategory: [
        'string',
        '@',
        'A string that categorizes the type of association being filtered.',
      ],
      associationTypeId: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'An integer representing the type ID of the association.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string that defines the logical operator for combining filters within this branch.',
      ],
      filterBranchType: [
        "'ASSOCIATION'",
        '@',
        "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex logical groupings of filters.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
      ],
      objectTypeId: [
        'string',
        '@',
        'A string representing the type ID of the object involved in the association.',
      ],
      operator: ['string', '@', 'A string that specifies the operator used in the filter logic.'],
    },
    '@',
    'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
  ],
  PublicAndFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'AND'",
        '@',
        "A string indicating the type of filter branch. Defaults to 'AND'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
      ],
    },
    '@',
    "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
  ],
}).export().PublicNotAnyFilterBranchSchema

export type PublicNotAnyFilterBranch = typeof PublicNotAnyFilterBranchSchema.infer

export const PublicRestrictedFilterBranchSchema = scope({
  PublicPropertyFilterSchema: PublicPropertyFilterSchema,
  PublicAssociationInListFilterSchema: PublicAssociationInListFilterSchema,
  PublicPageViewAnalyticsFilterSchema: PublicPageViewAnalyticsFilterSchema,
  PublicCtaAnalyticsFilterSchema: PublicCtaAnalyticsFilterSchema,
  PublicEventAnalyticsFilterSchema: PublicEventAnalyticsFilterSchema,
  PublicFormSubmissionFilterSchema: PublicFormSubmissionFilterSchema,
  PublicFormSubmissionOnPageFilterSchema: PublicFormSubmissionOnPageFilterSchema,
  PublicIntegrationEventFilterSchema: PublicIntegrationEventFilterSchema,
  PublicEmailSubscriptionFilterSchema: PublicEmailSubscriptionFilterSchema,
  PublicCommunicationSubscriptionFilterSchema: PublicCommunicationSubscriptionFilterSchema,
  PublicSurveyMonkeyFilterSchema: PublicSurveyMonkeyFilterSchema,
  PublicSurveyMonkeyValueFilterSchema: PublicSurveyMonkeyValueFilterSchema,
  PublicWebinarFilterSchema: PublicWebinarFilterSchema,
  PublicEmailEventFilterSchema: PublicEmailEventFilterSchema,
  PublicPrivacyAnalyticsFilterSchema: PublicPrivacyAnalyticsFilterSchema,
  PublicAdsSearchFilterSchema: PublicAdsSearchFilterSchema,
  PublicAdsTimeFilterSchema: PublicAdsTimeFilterSchema,
  PublicInListFilterSchema: PublicInListFilterSchema,
  PublicUnifiedEventsFilterSchema: PublicUnifiedEventsFilterSchema,
  PublicConstantFilterSchema: PublicConstantFilterSchema,
  PublicNumOccurrencesRefineBySchema: PublicNumOccurrencesRefineBySchema,
  PublicSetOccurrencesRefineBySchema: PublicSetOccurrencesRefineBySchema,
  PublicRelativeComparativeTimestampRefineBySchema:
    PublicRelativeComparativeTimestampRefineBySchema,
  PublicRelativeRangedTimestampRefineBySchema: PublicRelativeRangedTimestampRefineBySchema,
  PublicAbsoluteComparativeTimestampRefineBySchema:
    PublicAbsoluteComparativeTimestampRefineBySchema,
  PublicAbsoluteRangedTimestampRefineBySchema: PublicAbsoluteRangedTimestampRefineBySchema,
  PublicAllHistoryRefineBySchema: PublicAllHistoryRefineBySchema,
  PublicTimePointOperationSchema: PublicTimePointOperationSchema,
  PublicRangedTimeOperationSchema: PublicRangedTimeOperationSchema,
  PublicUnifiedEventsFilterBranchSchema: [
    {
      'coalescingRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
      ],
      eventTypeId: [
        'string',
        '@',
        'A string that specifies the ID of the event type being filtered.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
      ],
      filterBranchType: [
        "'UNIFIED_EVENTS'",
        '@',
        "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
      ],
      operator: [
        "'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'",
        '@',
        "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
      ],
      'pruningRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
      ],
    },
    '@',
    "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
  ],
  PublicRestrictedFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'RESTRICTED'",
        '@',
        "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
      ],
    },
    '@',
    'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
  ],
  PublicOrFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used to combine the filters within the branch.',
      ],
      filterBranchType: [
        "'OR'",
        '@',
        "A string indicating the type of filter branch, which is 'OR' for this component.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
      ],
    },
    '@',
    "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
  ],
  PublicNotAnyFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used in the filter branch.',
      ],
      filterBranchType: [
        "'NOT_ANY'",
        '@',
        "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
      ],
    },
    '@',
    'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
  ],
  PublicNotAllFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'NOT_ALL'",
        '@',
        "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
      ],
    },
    '@',
    "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
  ],
  PublicAssociationFilterBranchSchema: [
    {
      associationCategory: [
        'string',
        '@',
        'A string that categorizes the type of association being filtered.',
      ],
      associationTypeId: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'An integer representing the type ID of the association.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string that defines the logical operator for combining filters within this branch.',
      ],
      filterBranchType: [
        "'ASSOCIATION'",
        '@',
        "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex logical groupings of filters.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
      ],
      objectTypeId: [
        'string',
        '@',
        'A string representing the type ID of the object involved in the association.',
      ],
      operator: ['string', '@', 'A string that specifies the operator used in the filter logic.'],
    },
    '@',
    'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
  ],
  PublicAndFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'AND'",
        '@',
        "A string indicating the type of filter branch. Defaults to 'AND'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
      ],
    },
    '@',
    "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
  ],
}).export().PublicRestrictedFilterBranchSchema

export type PublicRestrictedFilterBranch = typeof PublicRestrictedFilterBranchSchema.infer

export const PublicUnifiedEventsFilterBranchSchema = scope({
  PublicPropertyFilterSchema: PublicPropertyFilterSchema,
  PublicAssociationInListFilterSchema: PublicAssociationInListFilterSchema,
  PublicPageViewAnalyticsFilterSchema: PublicPageViewAnalyticsFilterSchema,
  PublicCtaAnalyticsFilterSchema: PublicCtaAnalyticsFilterSchema,
  PublicEventAnalyticsFilterSchema: PublicEventAnalyticsFilterSchema,
  PublicFormSubmissionFilterSchema: PublicFormSubmissionFilterSchema,
  PublicFormSubmissionOnPageFilterSchema: PublicFormSubmissionOnPageFilterSchema,
  PublicIntegrationEventFilterSchema: PublicIntegrationEventFilterSchema,
  PublicEmailSubscriptionFilterSchema: PublicEmailSubscriptionFilterSchema,
  PublicCommunicationSubscriptionFilterSchema: PublicCommunicationSubscriptionFilterSchema,
  PublicSurveyMonkeyFilterSchema: PublicSurveyMonkeyFilterSchema,
  PublicSurveyMonkeyValueFilterSchema: PublicSurveyMonkeyValueFilterSchema,
  PublicWebinarFilterSchema: PublicWebinarFilterSchema,
  PublicEmailEventFilterSchema: PublicEmailEventFilterSchema,
  PublicPrivacyAnalyticsFilterSchema: PublicPrivacyAnalyticsFilterSchema,
  PublicAdsSearchFilterSchema: PublicAdsSearchFilterSchema,
  PublicAdsTimeFilterSchema: PublicAdsTimeFilterSchema,
  PublicInListFilterSchema: PublicInListFilterSchema,
  PublicUnifiedEventsFilterSchema: PublicUnifiedEventsFilterSchema,
  PublicConstantFilterSchema: PublicConstantFilterSchema,
  PublicNumOccurrencesRefineBySchema: PublicNumOccurrencesRefineBySchema,
  PublicSetOccurrencesRefineBySchema: PublicSetOccurrencesRefineBySchema,
  PublicRelativeComparativeTimestampRefineBySchema:
    PublicRelativeComparativeTimestampRefineBySchema,
  PublicRelativeRangedTimestampRefineBySchema: PublicRelativeRangedTimestampRefineBySchema,
  PublicAbsoluteComparativeTimestampRefineBySchema:
    PublicAbsoluteComparativeTimestampRefineBySchema,
  PublicAbsoluteRangedTimestampRefineBySchema: PublicAbsoluteRangedTimestampRefineBySchema,
  PublicAllHistoryRefineBySchema: PublicAllHistoryRefineBySchema,
  PublicTimePointOperationSchema: PublicTimePointOperationSchema,
  PublicRangedTimeOperationSchema: PublicRangedTimeOperationSchema,
  PublicUnifiedEventsFilterBranchSchema: [
    {
      'coalescingRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
      ],
      eventTypeId: [
        'string',
        '@',
        'A string that specifies the ID of the event type being filtered.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
      ],
      filterBranchType: [
        "'UNIFIED_EVENTS'",
        '@',
        "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
      ],
      operator: [
        "'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'",
        '@',
        "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
      ],
      'pruningRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
      ],
    },
    '@',
    "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
  ],
  PublicRestrictedFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'RESTRICTED'",
        '@',
        "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
      ],
    },
    '@',
    'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
  ],
  PublicOrFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used to combine the filters within the branch.',
      ],
      filterBranchType: [
        "'OR'",
        '@',
        "A string indicating the type of filter branch, which is 'OR' for this component.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
      ],
    },
    '@',
    "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
  ],
  PublicNotAnyFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used in the filter branch.',
      ],
      filterBranchType: [
        "'NOT_ANY'",
        '@',
        "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
      ],
    },
    '@',
    'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
  ],
  PublicNotAllFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'NOT_ALL'",
        '@',
        "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
      ],
    },
    '@',
    "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
  ],
  PublicAssociationFilterBranchSchema: [
    {
      associationCategory: [
        'string',
        '@',
        'A string that categorizes the type of association being filtered.',
      ],
      associationTypeId: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'An integer representing the type ID of the association.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string that defines the logical operator for combining filters within this branch.',
      ],
      filterBranchType: [
        "'ASSOCIATION'",
        '@',
        "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex logical groupings of filters.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
      ],
      objectTypeId: [
        'string',
        '@',
        'A string representing the type ID of the object involved in the association.',
      ],
      operator: ['string', '@', 'A string that specifies the operator used in the filter logic.'],
    },
    '@',
    'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
  ],
  PublicAndFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'AND'",
        '@',
        "A string indicating the type of filter branch. Defaults to 'AND'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
      ],
    },
    '@',
    "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
  ],
}).export().PublicUnifiedEventsFilterBranchSchema

export type PublicUnifiedEventsFilterBranch = typeof PublicUnifiedEventsFilterBranchSchema.infer

export const PublicAssociationFilterBranchSchema = scope({
  PublicPropertyFilterSchema: PublicPropertyFilterSchema,
  PublicAssociationInListFilterSchema: PublicAssociationInListFilterSchema,
  PublicPageViewAnalyticsFilterSchema: PublicPageViewAnalyticsFilterSchema,
  PublicCtaAnalyticsFilterSchema: PublicCtaAnalyticsFilterSchema,
  PublicEventAnalyticsFilterSchema: PublicEventAnalyticsFilterSchema,
  PublicFormSubmissionFilterSchema: PublicFormSubmissionFilterSchema,
  PublicFormSubmissionOnPageFilterSchema: PublicFormSubmissionOnPageFilterSchema,
  PublicIntegrationEventFilterSchema: PublicIntegrationEventFilterSchema,
  PublicEmailSubscriptionFilterSchema: PublicEmailSubscriptionFilterSchema,
  PublicCommunicationSubscriptionFilterSchema: PublicCommunicationSubscriptionFilterSchema,
  PublicSurveyMonkeyFilterSchema: PublicSurveyMonkeyFilterSchema,
  PublicSurveyMonkeyValueFilterSchema: PublicSurveyMonkeyValueFilterSchema,
  PublicWebinarFilterSchema: PublicWebinarFilterSchema,
  PublicEmailEventFilterSchema: PublicEmailEventFilterSchema,
  PublicPrivacyAnalyticsFilterSchema: PublicPrivacyAnalyticsFilterSchema,
  PublicAdsSearchFilterSchema: PublicAdsSearchFilterSchema,
  PublicAdsTimeFilterSchema: PublicAdsTimeFilterSchema,
  PublicInListFilterSchema: PublicInListFilterSchema,
  PublicUnifiedEventsFilterSchema: PublicUnifiedEventsFilterSchema,
  PublicConstantFilterSchema: PublicConstantFilterSchema,
  PublicNumOccurrencesRefineBySchema: PublicNumOccurrencesRefineBySchema,
  PublicSetOccurrencesRefineBySchema: PublicSetOccurrencesRefineBySchema,
  PublicRelativeComparativeTimestampRefineBySchema:
    PublicRelativeComparativeTimestampRefineBySchema,
  PublicRelativeRangedTimestampRefineBySchema: PublicRelativeRangedTimestampRefineBySchema,
  PublicAbsoluteComparativeTimestampRefineBySchema:
    PublicAbsoluteComparativeTimestampRefineBySchema,
  PublicAbsoluteRangedTimestampRefineBySchema: PublicAbsoluteRangedTimestampRefineBySchema,
  PublicAllHistoryRefineBySchema: PublicAllHistoryRefineBySchema,
  PublicTimePointOperationSchema: PublicTimePointOperationSchema,
  PublicRangedTimeOperationSchema: PublicRangedTimeOperationSchema,
  PublicUnifiedEventsFilterBranchSchema: [
    {
      'coalescingRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
      ],
      eventTypeId: [
        'string',
        '@',
        'A string that specifies the ID of the event type being filtered.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
      ],
      filterBranchType: [
        "'UNIFIED_EVENTS'",
        '@',
        "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
      ],
      operator: [
        "'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'",
        '@',
        "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
      ],
      'pruningRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
      ],
    },
    '@',
    "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
  ],
  PublicRestrictedFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'RESTRICTED'",
        '@',
        "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
      ],
    },
    '@',
    'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
  ],
  PublicOrFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used to combine the filters within the branch.',
      ],
      filterBranchType: [
        "'OR'",
        '@',
        "A string indicating the type of filter branch, which is 'OR' for this component.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
      ],
    },
    '@',
    "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
  ],
  PublicNotAnyFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used in the filter branch.',
      ],
      filterBranchType: [
        "'NOT_ANY'",
        '@',
        "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
      ],
    },
    '@',
    'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
  ],
  PublicNotAllFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'NOT_ALL'",
        '@',
        "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
      ],
    },
    '@',
    "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
  ],
  PublicAssociationFilterBranchSchema: [
    {
      associationCategory: [
        'string',
        '@',
        'A string that categorizes the type of association being filtered.',
      ],
      associationTypeId: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'An integer representing the type ID of the association.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string that defines the logical operator for combining filters within this branch.',
      ],
      filterBranchType: [
        "'ASSOCIATION'",
        '@',
        "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex logical groupings of filters.',
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
      ],
      objectTypeId: [
        'string',
        '@',
        'A string representing the type ID of the object involved in the association.',
      ],
      operator: ['string', '@', 'A string that specifies the operator used in the filter logic.'],
    },
    '@',
    'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
  ],
  PublicAndFilterBranchSchema: [
    {
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'AND'",
        '@',
        "A string indicating the type of filter branch. Defaults to 'AND'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
      ],
      filters: [
        [
          [
            'PublicPropertyFilterSchema | PublicAssociationInListFilterSchema | PublicPageViewAnalyticsFilterSchema | PublicCtaAnalyticsFilterSchema | PublicEventAnalyticsFilterSchema | PublicFormSubmissionFilterSchema | PublicFormSubmissionOnPageFilterSchema | PublicIntegrationEventFilterSchema | PublicEmailSubscriptionFilterSchema | PublicCommunicationSubscriptionFilterSchema | PublicSurveyMonkeyFilterSchema | PublicSurveyMonkeyValueFilterSchema',
            '|',
            'PublicWebinarFilterSchema | PublicEmailEventFilterSchema | PublicPrivacyAnalyticsFilterSchema | PublicAdsSearchFilterSchema | PublicAdsTimeFilterSchema | PublicInListFilterSchema | PublicUnifiedEventsFilterSchema | PublicConstantFilterSchema',
          ],
          '[]',
        ],
        '@',
        'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
      ],
    },
    '@',
    "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
  ],
}).export().PublicAssociationFilterBranchSchema

export type PublicAssociationFilterBranch = typeof PublicAssociationFilterBranchSchema.infer

export const PublicListPermissionsSchema = type({
  teamsWithEditAccess: type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'An array of integers representing the IDs of teams that have edit access to the list.',
    ),
  usersWithEditAccess: type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'An array of integers representing the IDs of users that have edit access to the list.',
    ),
})

export type PublicListPermissions = typeof PublicListPermissionsSchema.infer

export const PublicMembershipSettingsSchema = type({
  'includeUnassigned?': type('boolean').describe(
    'A boolean indicating whether to include unassigned records in the membership settings.',
  ),
  'membershipTeamId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'A string representing the unique identifier of the team associated with the membership settings.',
  ),
})

export type PublicMembershipSettings = typeof PublicMembershipSettingsSchema.infer

export const ListCreateRequestSchema = type({
  'customProperties?': type({ '[string]': 'string' }).describe(
    'An object containing custom properties for the list. These properties allow for additional customization of the list.',
  ),
  'filterBranch?': type(
    type(
      type(
        type(
          type(type(PublicOrFilterBranchSchema).or(PublicAndFilterBranchSchema)).or(
            PublicNotAllFilterBranchSchema,
          ),
        ).or(PublicNotAnyFilterBranchSchema),
      ).or(PublicRestrictedFilterBranchSchema),
    ).or(PublicUnifiedEventsFilterBranchSchema),
  )
    .or(PublicAssociationFilterBranchSchema)
    .describe(
      'An object that defines the filter criteria for the list. It determines which records are included in the list based on specified conditions.',
    ),
  'listFolderId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A string representing the ID of the folder where the list will be stored. This helps in organizing lists into folders.',
  ),
  'listPermissions?': PublicListPermissionsSchema,
  'membershipSettings?': PublicMembershipSettingsSchema,
  name: type('string').describe(
    'A string representing the name of the list. This is used to identify the list within the system.',
  ),
  objectTypeId: type('string').describe(
    'A string indicating the type of objects that the list will contain. This helps in categorizing the list based on the object type.',
  ),
  processingType: type('string').describe(
    'A string that specifies the processing type of the list. It defines how the list is processed within the system.',
  ),
})

export type ListCreateRequest = typeof ListCreateRequestSchema.infer

export const PublicObjectListSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the list was created, in ISO 8601 format.'),
  'createdById?': type('string').describe(
    'The unique identifier of the user who created the list, represented as a string.',
  ),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the list was deleted, in ISO 8601 format.'),
  'filterBranch?': type(
    type(
      type(
        type(
          type(type(PublicOrFilterBranchSchema).or(PublicAndFilterBranchSchema)).or(
            PublicNotAllFilterBranchSchema,
          ),
        ).or(PublicNotAnyFilterBranchSchema),
      ).or(PublicRestrictedFilterBranchSchema),
    ).or(PublicUnifiedEventsFilterBranchSchema),
  )
    .or(PublicAssociationFilterBranchSchema)
    .describe(
      'An object representing the filter branch applied to the list, which can be one of several types of filter branches.',
    ),
  'filtersUpdatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The date and time when the list's filters were last updated, in ISO 8601 format."),
  listId: type('string').describe('The unique identifier for the list, represented as a string.'),
  'listPermissions?': PublicListPermissionsSchema,
  listVersion: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the version of the list.',
  ),
  'membershipSettings?': PublicMembershipSettingsSchema,
  name: type('string').describe('The name of the list, represented as a string.'),
  objectTypeId: type('string').describe(
    'The unique identifier for the type of object associated with the list, represented as a string.',
  ),
  processingStatus: type('string').describe(
    'A string representing the current processing status of the list.',
  ),
  processingType: type('string').describe(
    'A string indicating the type of processing applied to the list.',
  ),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the size of the list.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the list was last updated, in ISO 8601 format.'),
  'updatedById?': type('string').describe(
    'The unique identifier of the user who last updated the list, represented as a string.',
  ),
})

export type PublicObjectList = typeof PublicObjectListSchema.infer

export const ListCreateResponseSchema = type({ list: PublicObjectListSchema })

export type ListCreateResponse = typeof ListCreateResponseSchema.infer

export const ListFetchResponseSchema = type({ list: PublicObjectListSchema })

export type ListFetchResponse = typeof ListFetchResponseSchema.infer

export const ListFilterUpdateRequestSchema = type({
  filterBranch: type(
    type(
      type(
        type(
          type(type(PublicOrFilterBranchSchema).or(PublicAndFilterBranchSchema)).or(
            PublicNotAllFilterBranchSchema,
          ),
        ).or(PublicNotAnyFilterBranchSchema),
      ).or(PublicRestrictedFilterBranchSchema),
    ).or(PublicUnifiedEventsFilterBranchSchema),
  )
    .or(PublicAssociationFilterBranchSchema)
    .describe(
      'A complex object that defines the structure and logic of the filters to be applied to the list. It can include various types of filter branches and filters, allowing for detailed and specific filtering criteria.',
    ),
})

export type ListFilterUpdateRequest = typeof ListFilterUpdateRequestSchema.infer

export const ListFolderCreateRequestSchema = type({
  name: type('string').describe('A string representing the name of the folder to be created.'),
  'parentFolderId?': type('string').describe(
    'A string representing the unique identifier of the parent folder under which the new folder will be created.',
  ),
})

export type ListFolderCreateRequest = typeof ListFolderCreateRequestSchema.infer

export const PublicListFolderSchema = scope({
  PublicListFolderSchema: {
    childLists: [
      ['number.integer >= -2147483648 & number.integer <= 2147483647', '[]'],
      '@',
      'An array of strings, each representing the unique identifier of a list that is a direct child of this folder.',
    ],
    childNodes: [
      'PublicListFolderSchema[]',
      '@',
      'An array of strings, each representing the unique identifier of a child node, which could be either a folder or a list.',
    ],
    'createdAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time when the folder was created, in ISO 8601 format.'),
    id: ['string', '@', 'The unique identifier for the folder, represented as a string.'],
    'name?': ['string', '@', 'The name of the folder, represented as a string.'],
    parentFolderId: [
      'string',
      '@',
      'The unique identifier of the parent folder, represented as a string. This indicates the hierarchical structure of folders.',
    ],
    'updatedAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The date and time when the folder was last updated, in ISO 8601 format.'),
    'updatedContentsAt?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time when the contents of the folder were last updated, in ISO 8601 format.',
    ),
    'userId?': [
      'number.integer >= -2147483648 & number.integer <= 2147483647',
      '@',
      'The unique identifier of the user who created or last updated the folder, represented as a string.',
    ],
  },
}).export().PublicListFolderSchema

export type PublicListFolder = typeof PublicListFolderSchema.infer

export const ListFolderCreateResponseSchema = type({ folder: PublicListFolderSchema })

export type ListFolderCreateResponse = typeof ListFolderCreateResponseSchema.infer

export const ListFolderFetchResponseSchema = type({ folder: PublicListFolderSchema })

export type ListFolderFetchResponse = typeof ListFolderFetchResponseSchema.infer

export const ListMoveRequestSchema = type({
  listId: type('string').describe('The unique identifier of the list to be moved. It is a string.'),
  newFolderId: type('string').describe(
    'The unique identifier of the folder where the list will be moved to. It is a string.',
  ),
})

export type ListMoveRequest = typeof ListMoveRequestSchema.infer

export const ListSearchRequestSchema = type({
  additionalProperties: type('string[]').describe(
    'An array of strings representing additional properties to include in the search.',
  ),
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the number of results to return.',
  ),
  listIds: type('string[]').describe(
    'An array of strings specifying the IDs of the lists to search.',
  ),
  'objectTypeId?': type('string').describe(
    'A string representing the object type ID to filter the lists.',
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer used for pagination, indicating the starting point for the search results.',
  ),
  processingTypes: type('string[]').describe(
    'An array of strings indicating the types of processing to apply to the search results.',
  ),
  'query?': type('string').describe('A string representing the search query to filter the lists.'),
  'sort?': type('string').describe(
    'A string specifying the sorting criteria for the search results.',
  ),
})

export type ListSearchRequest = typeof ListSearchRequestSchema.infer

export const PublicObjectListSearchResultSchema = type({
  additionalProperties: type({ '[string]': 'string' }).describe(
    'An object containing additional properties of the list, with each property represented as a string.',
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the list was created, in ISO 8601 format.'),
  'createdById?': type('string').describe(
    'The unique identifier of the user who created the list, represented as a string.',
  ),
  'deletedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the list was deleted, in ISO 8601 format.'),
  'filtersUpdatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The date and time when the list's filters were last updated, in ISO 8601 format."),
  listId: type('string').describe('The unique identifier for the list, represented as a string.'),
  listVersion: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the version of the list.',
  ),
  name: type('string').describe('The name of the list, represented as a string.'),
  objectTypeId: type('string').describe(
    'The unique identifier for the type of object associated with the list, represented as a string.',
  ),
  processingStatus: type('string').describe(
    'A string representing the current processing status of the list.',
  ),
  processingType: type('string').describe(
    'A string indicating the type of processing applied to the list.',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the list was last updated, in ISO 8601 format.'),
  'updatedById?': type('string').describe(
    'The unique identifier of the user who last updated the list, represented as a string.',
  ),
})

export type PublicObjectListSearchResult = typeof PublicObjectListSearchResultSchema.infer

export const ListSearchResponseSchema = type({
  hasMore: type('boolean').describe(
    'A boolean indicating whether there are more results available beyond the current page.',
  ),
  lists: type(PublicObjectListSearchResultSchema)
    .array()
    .describe(
      'An array of objects representing the lists found in the search, each conforming to the PublicObjectListSearchResult schema.',
    ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the position in the list of results where the current page starts.',
  ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the total number of lists found by the search.',
  ),
})

export type ListSearchResponse = typeof ListSearchResponseSchema.infer

export const ListSizeDataPointSchema = type({
  size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the size of the list at the given timestamp.'),
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'A Unix timestamp in milliseconds indicating the specific point in time when the list size was recorded.',
  ),
})

export type ListSizeDataPoint = typeof ListSizeDataPointSchema.infer

export const ListSizeAndEditHistoryResponseSchema = type({
  editHistory: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .array()
    .describe('An array of date-time strings indicating the timestamps of edits made to the list.'),
  sizeHistory: type(ListSizeDataPointSchema)
    .array()
    .describe(
      'An array of ListSizeDataPoint objects representing the historical size data of the list.',
    ),
})

export type ListSizeAndEditHistoryResponse = typeof ListSizeAndEditHistoryResponseSchema.infer

export const ListUpdateResponseSchema = type({ 'updatedList?': PublicObjectListSchema })

export type ListUpdateResponse = typeof ListUpdateResponseSchema.infer

export const ListsByIdResponseSchema = type({
  lists: type(PublicObjectListSchema)
    .array()
    .describe(
      'An array of PublicObjectList objects, each representing a list retrieved by its ID. This property is required.',
    ),
})

export type ListsByIdResponse = typeof ListsByIdResponseSchema.infer

export const MembershipChangeRequestSchema = type({
  recordIdsToAdd: type('string[]').describe(
    'An array of strings representing the unique identifiers of records to be added to the list.',
  ),
  recordIdsToRemove: type('string[]').describe(
    'An array of strings representing the unique identifiers of records to be removed from the list.',
  ),
})

export type MembershipChangeRequest = typeof MembershipChangeRequestSchema.infer

export const MembershipsUpdateResponseSchema = type({
  recordIdsMissing: type('string[]').describe(
    'An array of strings representing the IDs of records that were not found or could not be processed during the update.',
  ),
  recordIdsRemoved: type('string[]').describe(
    'An array of strings representing the IDs of records that were successfully removed from the list.',
  ),
  recordsIdsAdded: type('string[]').describe(
    'An array of strings representing the IDs of records that were successfully added to the list.',
  ),
})

export type MembershipsUpdateResponse = typeof MembershipsUpdateResponseSchema.infer

export const PublicMigrationMappingSchema = type({
  legacyListId: type('string').describe(
    'The legacy list ID from the previous system. This is a string that represents the list ID in the legacy system.',
  ),
  listId: type('string').describe(
    'The new list ID in the HubSpot system. This is a string that uniquely identifies the list in the current system.',
  ),
})

export type PublicMigrationMapping = typeof PublicMigrationMappingSchema.infer

export const PublicBatchMigrationMappingSchema = type({
  legacyListIdsToIdsMapping: type(PublicMigrationMappingSchema)
    .array()
    .describe(
      'An array of PublicMigrationMapping objects that map legacy list IDs to their corresponding new IDs.',
    ),
  missingLegacyListIds: type('string[]').describe(
    'An array of strings representing legacy list IDs that could not be found or migrated.',
  ),
})

export type PublicBatchMigrationMapping = typeof PublicBatchMigrationMappingSchema.infer

export const PublicListConversionDateSchema = type({
  conversionType: type("'CONVERSION_DATE'").describe(
    'A string that indicates the type of conversion event. It specifies what kind of conversion has taken place.',
  ),
  day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the day of the month when the conversion event occurred.',
  ),
  month: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the month of the year when the conversion event occurred.',
  ),
  year: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the year when the conversion event occurred.',
  ),
})

export type PublicListConversionDate = typeof PublicListConversionDateSchema.infer

export const PublicListConversionInactivitySchema = type({
  conversionType: type("'INACTIVITY'").describe(
    "A string that specifies the type of conversion, with a default value of 'INACTIVITY'.",
  ),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the offset value used in conjunction with the time unit to determine inactivity.',
  ),
  timeUnit: type("'DAY' | 'MONTH' | 'WEEK'").describe(
    "A string representing the unit of time for measuring inactivity. Valid values include 'DAY', 'WEEK', and 'MONTH'.",
  ),
})

export type PublicListConversionInactivity = typeof PublicListConversionInactivitySchema.infer

export const PublicListConversionResponseSchema = type({
  'convertedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A string in date-time format indicating when the conversion was completed.'),
  listId: type('string').describe(
    'A string representing the unique identifier of the list that is being converted.',
  ),
  'requestedConversionTime?': type(PublicListConversionDateSchema)
    .or(PublicListConversionInactivitySchema)
    .describe('A string in date-time format indicating when the conversion was requested.'),
})

export type PublicListConversionResponse = typeof PublicListConversionResponseSchema.infer

export const PublicListConversionTimeSchema = type(PublicListConversionDateSchema).or(
  PublicListConversionInactivitySchema,
)

export type PublicListConversionTime = typeof PublicListConversionTimeSchema.infer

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCrmLists202609Handler = defineHandler({
  query: {
    '~standard': type({
      'includeFilters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'listIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ListsByIdResponseSchema['~standard'] },
})

export const postCrmLists202609Handler = defineHandler({
  json: { '~standard': ListCreateRequestSchema['~standard'] },
  response: { '~standard': ListCreateResponseSchema['~standard'] },
})

export const getCrmLists202609FoldersHandler = defineHandler({
  query: { '~standard': type({ 'folderId?': 'string' })['~standard'] },
  response: { '~standard': ListFolderFetchResponseSchema['~standard'] },
})

export const postCrmLists202609FoldersHandler = defineHandler({
  json: { '~standard': ListFolderCreateRequestSchema['~standard'] },
  response: { '~standard': ListFolderCreateResponseSchema['~standard'] },
})

export const putCrmLists202609FoldersMoveListHandler = defineHandler({
  json: { '~standard': ListMoveRequestSchema['~standard'] },
})

export const deleteCrmLists202609FoldersFolderIdHandler = defineHandler({
  param: { '~standard': type({ folderId: 'string' })['~standard'] },
})

export const putCrmLists202609FoldersFolderIdMoveNewParentFolderIdHandler = defineHandler({
  param: { '~standard': type({ folderId: 'string', newParentFolderId: 'string' })['~standard'] },
  response: { '~standard': ListFolderFetchResponseSchema['~standard'] },
})

export const putCrmLists202609FoldersFolderIdRenameHandler = defineHandler({
  param: { '~standard': type({ folderId: 'string' })['~standard'] },
  query: { '~standard': type({ 'newFolderName?': 'string' })['~standard'] },
  response: { '~standard': ListFolderFetchResponseSchema['~standard'] },
})

export const getCrmLists202609IdmappingHandler = defineHandler({
  query: { '~standard': type({ 'legacyListId?': 'string' })['~standard'] },
  response: { '~standard': PublicMigrationMappingSchema['~standard'] },
})

export const postCrmLists202609IdmappingHandler = defineHandler({
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': PublicBatchMigrationMappingSchema['~standard'] },
})

export const getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameHandler = defineHandler({
  param: { '~standard': type({ listName: 'string', objectTypeId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeFilters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListFetchResponseSchema['~standard'] },
})

export const postCrmLists202609RecordsMembershipsBatchReadHandler = defineHandler({
  json: { '~standard': BatchInputRecordIdInputSchema['~standard'] },
  response: {
    '~standard': type(BatchResponseRecordIdWithMembershipsSchema).or(
      BatchResponseRecordIdWithMembershipsWithErrorsSchema,
    )['~standard'],
  },
})

export const getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ objectTypeId: 'string', recordId: 'string' })['~standard'] },
  response: { '~standard': ApiCollectionResponseRecordListMembershipSchema['~standard'] },
})

export const postCrmLists202609SearchHandler = defineHandler({
  json: { '~standard': ListSearchRequestSchema['~standard'] },
  response: { '~standard': ListSearchResponseSchema['~standard'] },
})

export const getCrmLists202609ListIdHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeFilters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ListFetchResponseSchema['~standard'] },
})

export const deleteCrmLists202609ListIdHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
})

export const getCrmLists202609ListIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiCollectionResponseJoinTimeAndRecordIdSchema['~standard'] },
})

export const deleteCrmLists202609ListIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
})

export const putCrmLists202609ListIdMembershipsAddHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': MembershipsUpdateResponseSchema['~standard'] },
})

export const putCrmLists202609ListIdMembershipsAddAndRemoveHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
  json: { '~standard': MembershipChangeRequestSchema['~standard'] },
  response: { '~standard': MembershipsUpdateResponseSchema['~standard'] },
})

export const putCrmLists202609ListIdMembershipsAddFromSourceListIdHandler = defineHandler({
  param: { '~standard': type({ listId: 'string', sourceListId: 'string' })['~standard'] },
})

export const getCrmLists202609ListIdMembershipsJoinOrderHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': 'string',
      'before?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ApiCollectionResponseJoinTimeAndRecordIdSchema['~standard'] },
})

export const putCrmLists202609ListIdMembershipsRemoveHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
  json: { '~standard': type('string[]')['~standard'] },
  response: { '~standard': MembershipsUpdateResponseSchema['~standard'] },
})

export const putCrmLists202609ListIdRestoreHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
})

export const getCrmLists202609ListIdScheduleConversionHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
  response: { '~standard': PublicListConversionResponseSchema['~standard'] },
})

export const putCrmLists202609ListIdScheduleConversionHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
  json: { '~standard': PublicListConversionTimeSchema['~standard'] },
  response: { '~standard': PublicListConversionResponseSchema['~standard'] },
})

export const deleteCrmLists202609ListIdScheduleConversionHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
})

export const getCrmLists202609ListIdSizeAndEditsHistoryBetweenHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'endDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ListSizeAndEditHistoryResponseSchema['~standard'] },
})

export const putCrmLists202609ListIdUpdateListFiltersHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'enrollObjectsInWorkflows?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': ListFilterUpdateRequestSchema['~standard'] },
  response: { '~standard': ListUpdateResponseSchema['~standard'] },
})

export const putCrmLists202609ListIdUpdateListNameHandler = defineHandler({
  param: { '~standard': type({ listId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeFilters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'listName?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListUpdateResponseSchema['~standard'] },
})
