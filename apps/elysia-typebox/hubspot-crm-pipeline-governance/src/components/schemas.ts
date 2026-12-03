import { t } from 'elysia'

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({
        example: null,
        description: 'The status code associated with the error detail. This is a string property.',
      }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further details.',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description:
          'The name of the field or parameter in which the error was found. This is a string property.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a required string property.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'A specific category that contains more specific detail about the error. This is a string property.',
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
      description: 'A string representing the general category of the error.',
    }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description:
          'An object containing additional context about the error condition, with properties as arrays of strings.',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A string that uniquely identifies the request for tracking and debugging purposes.',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description:
          'An array of ErrorDetail objects that provide detailed information about each error encountered.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'An object containing related links, where each key is a string and the value is a string representing a URL.',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description: 'A string containing a human-readable message describing the error.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A string providing more specific details about the error category.',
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

export const PublicAbsoluteComparativeTimestampRefineBySchema = t.Object(
  {
    comparison: t.String({
      example: null,
      description: 'A string representing the type of comparison to be made with the timestamp.',
    }),
    timestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the specific point in time to be used for the comparison, formatted as a Unix timestamp in milliseconds.',
    }),
    type: t.Literal('ABSOLUTE_COMPARATIVE', {
      example: null,
      description: "A string indicating the type of refinement, which is 'ABSOLUTE_COMPARATIVE'.",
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
        'An integer representing the lower bound of the timestamp range, specified as a Unix timestamp in milliseconds.',
    }),
    rangeType: t.String({
      example: null,
      description: 'A string representing the type of range being defined.',
    }),
    type: t.Literal('ABSOLUTE_RANGED', {
      example: null,
      description:
        "A string that specifies the type of refine by operation. The default value is 'ABSOLUTE_RANGED'.",
      default: 'ABSOLUTE_RANGED',
    }),
    upperTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the upper bound of the timestamp range, specified as a Unix timestamp in milliseconds.',
    }),
  },
  {
    example: null,
    title: 'ABSOLUTE_RANGED',
    description:
      'The PublicAbsoluteRangedTimestampRefineBy component is used to define a filter based on an absolute time range. It specifies a fixed lower and upper timestamp to refine results in API requests, particularly for filtering data within a specific time period.',
  },
)

export const PublicAdsSearchFilterSchema = t.Object(
  {
    adNetwork: t.String({
      example: null,
      description: 'A string identifying the ad network where the search is performed.',
    }),
    entityType: t.String({
      example: null,
      description: 'A string representing the type of entity being filtered.',
    }),
    filterType: t.Literal('ADS_SEARCH', {
      example: null,
      description:
        "A string indicating the type of filter being applied. Default value is 'ADS_SEARCH'.",
      default: 'ADS_SEARCH',
    }),
    operator: t.String({
      example: null,
      description: 'A string that specifies the operation or condition applied to the filter.',
    }),
    searchTermType: t.String({
      example: null,
      description: 'A string specifying the type of search term used in the filter.',
    }),
    searchTerms: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings containing the terms used to search within the ad network.',
    }),
  },
  {
    example: null,
    title: 'ADS_SEARCH',
    description:
      'The PublicAdsSearchFilter component is used to define filters for searching advertisements within the HubSpot API. It specifies the criteria for filtering ads based on various parameters such as filter type, entity type, search term type, and more.',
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
      description: "A string indicating the type of refinement, which is 'NUM_OCCURRENCES'.",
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
      description: 'A string that specifies the set type for the occurrences refinement.',
    }),
    type: t.Literal('SET_OCCURRENCES', {
      example: null,
      description:
        "A string representing the type of refinement. The default value is 'SET_OCCURRENCES'.",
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
      description: 'An integer specifying the amount of time units for the offset.',
    }),
    offsetDirection: t.String({
      example: null,
      description:
        "A string indicating the direction of the time offset. Valid values are 'BEFORE' and 'AFTER'.",
    }),
    timeUnit: t.String({
      example: null,
      description:
        "A string representing the unit of time for the offset, such as 'DAYS', 'HOURS', 'MINUTES', etc.",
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
      description: 'A string representing the comparison operation to be performed.',
    }),
    timeOffset: PublicTimeOffsetSchema,
    type: t.Literal('RELATIVE_COMPARATIVE', {
      example: null,
      description: "A string indicating the type of refinement, which is 'RELATIVE_COMPARATIVE'.",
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
      description: 'A string indicating the type of range being used for the timestamp refinement.',
    }),
    type: t.Literal('RELATIVE_RANGED', {
      example: null,
      description:
        "A string that specifies the type of the refine by operation, which is 'RELATIVE_RANGED'.",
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

export const PublicAllHistoryRefineBySchema = t.Object(
  {
    type: t.Literal('ALL_HISTORY', {
      example: null,
      description:
        "A string representing the type of refinement. The default and only valid value is 'ALL_HISTORY'.",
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
      description: 'A string indicating the type of time representation.',
      default: 'DATE',
    }),
    timezoneSource: t.Optional(
      t.String({
        example: null,
        description: 'A string specifying the source of the timezone information.',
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
      description: 'A string representing the identifier for the timezone.',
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
        description: 'An integer representing the hour of the current time.',
      }),
    ),
    millisecond: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the millisecond of the current time.',
      }),
    ),
    minute: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the minute of the current time.',
      }),
    ),
    referenceType: t.Literal('NOW', {
      example: null,
      description:
        "A string that indicates the type of reference, which is always 'NOW' for this component.",
      default: 'NOW',
    }),
    second: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the second of the current time.',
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
        description:
          "A string representing the day of the week. Valid values include 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'.",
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
    referenceType: t.Literal('WEEK', {
      example: null,
      description: "A string indicating the type of reference, which is 'WEEK' by default.",
      default: 'WEEK',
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
      description: 'An integer representing the day of the month within the fiscal quarter.',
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
      description: 'An integer representing the month of the fiscal quarter.',
    }),
    referenceType: t.Literal('FISCAL_QUARTER', {
      example: null,
      description:
        "A string indicating the type of reference, which is 'FISCAL_QUARTER' by default.",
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
    referenceType: t.Literal('FISCAL_YEAR', {
      example: null,
      description: "A string that specifies the type of reference, defaulting to 'FISCAL_YEAR'.",
      default: 'FISCAL_YEAR',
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
      description: "A string that indicates the type of reference, which is 'YEAR' by default.",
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
      description: 'An integer representing the day within the month.',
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
      description: 'An integer representing the month within the quarter.',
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
      description: "A string indicating the type of reference, which is 'MONTH' by default.",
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
        description: 'An integer representing the number of days for the offset.',
      }),
    ),
    hours: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of hours for the offset.',
      }),
    ),
    milliseconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of milliseconds for the offset.',
      }),
    ),
    minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of minutes for the offset.',
      }),
    ),
    months: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of months for the offset.',
      }),
    ),
    quarters: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of quarters for the offset.',
      }),
    ),
    seconds: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of seconds for the offset.',
      }),
    ),
    weeks: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of weeks for the offset.',
      }),
    ),
    years: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the number of years for the offset.',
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
          "A reference point for indexing the time, which can be one of several predefined time references such as 'NOW', 'TODAY', 'WEEK', etc.",
      },
    ),
    offset: t.Optional(PublicIndexOffsetSchema),
    timeType: t.Literal('INDEXED', {
      example: null,
      description: "A string representing the type of time point, which is always 'INDEXED'.",
      default: 'INDEXED',
    }),
    timezoneSource: t.Optional(
      t.String({
        example: null,
        description: 'A string indicating the source of the timezone information.',
      }),
    ),
    zoneId: t.String({
      example: null,
      description: 'A string representing the identifier for the timezone.',
    }),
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
      description:
        'A string that denotes the property used as the reference for the time operation.',
    }),
    referenceType: t.String({
      example: null,
      description: 'A string indicating the type of reference used for the property.',
    }),
    timeType: t.Literal('PROPERTY_REFERENCED', {
      example: null,
      description:
        "A string indicating the type of time reference, which is 'PROPERTY_REFERENCED' by default.",
      default: 'PROPERTY_REFERENCED',
    }),
    timezoneSource: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the source of the timezone information.',
      }),
    ),
    zoneId: t.String({
      example: null,
      description: 'A string specifying the identifier for the timezone.',
    }),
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
        'A boolean indicating whether to include objects with no value set in the operation.',
    }),
    operationType: t.Literal('TIME_POINT', {
      example: null,
      description: "A string indicating the type of operation, defaulting to 'TIME_POINT'.",
      default: 'TIME_POINT',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the time point operation.',
    }),
    propertyParser: t.Optional(
      t.String({
        example: null,
        description: 'A string specifying the parser used for the property in the operation.',
      }),
    ),
    timePoint: t.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        example: null,
        description:
          'Defines the specific time point for the operation. It can be one of several types, including PublicDatePoint, PublicIndexedTimePoint, or PublicPropertyReferencedTime.',
      },
    ),
    type: t.String({
      example: null,
      description: 'A string representing the type of the time point operation.',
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
      description: 'A boolean indicating whether to include objects that have no value set.',
    }),
    lowerBoundEndpointBehavior: t.Optional(
      t.String({
        example: null,
        description:
          'A string that specifies the behavior of the lower bound endpoint in the time range.',
      }),
    ),
    lowerBoundTimePoint: t.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        example: null,
        description:
          'An object that defines the lower bound time point of the range. It can be a date point, indexed time point, or property-referenced time.',
      },
    ),
    operationType: t.String({
      example: null,
      description: 'A string that specifies the type of operation being performed.',
    }),
    operator: t.String({
      example: null,
      description: 'A string that defines the operator used in the time operation.',
    }),
    propertyParser: t.Optional(
      t.String({
        example: null,
        description: 'A string that indicates the property parser used in the operation.',
      }),
    ),
    type: t.Literal('TIME_RANGED', {
      example: null,
      description:
        "A string that specifies the type of operation, with a default value of 'TIME_RANGED'.",
      default: 'TIME_RANGED',
    }),
    upperBoundEndpointBehavior: t.Optional(
      t.String({
        example: null,
        description:
          'A string that specifies the behavior of the upper bound endpoint in the time range.',
      }),
    ),
    upperBoundTimePoint: t.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        example: null,
        description:
          'An object that defines the upper bound time point of the range. It can be a date point, indexed time point, or property-referenced time.',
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

export const PublicAdsTimeFilterSchema = t.Object(
  {
    filterType: t.Literal('ADS_TIME', {
      example: null,
      description:
        "A string that indicates the type of filter being applied. The default value is 'ADS_TIME'.",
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
          'An object that defines the criteria for refining the filter based on time attributes. It can be one of several types, such as PublicNumOccurrencesRefineBy, PublicSetOccurrencesRefineBy, or various timestamp refine types.',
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

export const PublicAllPropertyTypesOperationSchema = t.Object(
  {
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
    }),
    operationType: t.Literal('ALL_PROPERTY', {
      example: null,
      description:
        "A string indicating the type of operation. The default and only valid value is 'ALL_PROPERTY_TYPES'.",
      default: 'ALL_PROPERTY',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator to be used in the operation.',
    }),
  },
  {
    example: null,
    title: 'ALL_PROPERTY',
    description:
      'The PublicAllPropertyTypesOperation component represents a filter operation that can handle various property types within the HubSpot API. It is used to specify conditions for filtering objects based on their properties, and it is typically utilized in search or filter operations.',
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
      description: "A string representing the type of operation. The default value is 'BOOLEAN'.",
      default: 'BOOL',
    }),
    operator: t.String({
      example: null,
      description: 'A string indicating the operator used in the boolean operation.',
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
        'A boolean indicating whether objects with no value set should be included in the operation.',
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
      description: 'A number representing the value used in the operation.',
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
        'A boolean indicating whether objects without a value set for the property should be included in the operation.',
    }),
    operationType: t.Literal('STRING', {
      example: null,
      description:
        "A string indicating the type of operation, which is always 'STRING' for this component.",
      default: 'STRING',
    }),
    operator: t.String({
      example: null,
      description:
        'A string representing the operator to be used in the operation. The specific operators are not detailed in the spec.',
    }),
    value: t.String({
      example: null,
      description: 'A string representing the value to be used in the operation.',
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
        'A boolean indicating whether objects without a set value should be included in the operation.',
    }),
    operationType: t.Literal('DATETIME', {
      example: null,
      description:
        "A string indicating the type of operation, which is always 'DATETIME' for this component.",
      default: 'DATETIME',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the datetime operation.',
    }),
    requiresTimeZoneConversion: t.Boolean({
      example: null,
      description:
        'A boolean specifying whether the datetime operation requires conversion based on time zones.',
    }),
    timestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'An integer representing the timestamp involved in the operation, formatted as an int64.',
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
      description: 'A boolean indicating whether objects with no value set should be included.',
    }),
    lowerBound: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer representing the lower bound of the date range, in int64 format.',
    }),
    operationType: t.Literal('RANGED_DATE', {
      example: null,
      description:
        "A string that specifies the type of operation, with a default value of 'RANGED_DATE'.",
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
      description: 'An integer representing the upper bound of the date range, in int64 format.',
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
      description: 'A string representing the name of the property to compare against.',
    }),
    defaultComparisonValue: t.Optional(
      t.String({
        example: null,
        description:
          'An optional value used as a default for comparison if the comparison property is not set.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects without a value set for the property should be included in the operation.',
    }),
    operationType: t.Literal('COMPARATIVE_PROPERTY_UPDATED', {
      example: null,
      description:
        "A string that specifies the type of operation. The default value is 'COMPARATIVE_PROPERTY_UPDATED'.",
      default: 'COMPARATIVE_PROPERTY_UPDATED',
    }),
    operator: t.String({
      example: null,
      description: 'A string that defines the operator used in the comparison.',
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
          'A string representing the default value to be used for comparison if no other value is set.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
    }),
    operationType: t.Literal('COMPARATIVE_DATE', {
      example: null,
      description:
        "A string indicating the type of operation. The default value is 'COMPARATIVE_DATE'.",
      default: 'COMPARATIVE_DATE',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used for comparison.',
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
        'A boolean indicating whether to include objects that do not have a value set for the property being operated on.',
    }),
    numberOfDays: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer specifying the number of days that define the rolling date range.',
    }),
    operationType: t.Literal('ROLLING_DATE_RANGE', {
      example: null,
      description:
        "A string indicating the type of operation, which is 'ROLLING_DATE_RANGE' by default.",
      default: 'ROLLING_DATE_RANGE',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the operation.',
    }),
    requiresTimeZoneConversion: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the operation requires conversion based on time zone.',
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
        'A boolean indicating whether to include objects that have no value set for the property.',
    }),
    numberOfDays: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer specifying the number of days over which the rolling update operation is applied.',
    }),
    operationType: t.Literal('ROLLING_PROPERTY_UPDATED', {
      example: null,
      description:
        "A string indicating the type of operation. The default value is 'ROLLING_PROPERTY_UPDATED'.",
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
      description: "A string representing the type of operation, defaulting to 'ENUMERATION'.",
      default: 'ENUMERATION',
    }),
    operator: t.String({
      example: null,
      description: 'A string indicating the operator used in the operation.',
    }),
    values: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the values involved in the enumeration operation.',
    }),
  },
  {
    example: null,
    title: 'ENUMERATION',
    description:
      'Represents an operation for handling enumeration properties within the API. This component is used to define operations that involve enumeration types, specifying how they should be processed or filtered.',
  },
)

export const PublicRangedNumberPropertyOperationSchema = t.Object(
  {
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description: 'A boolean indicating whether to include objects that do not have a value set.',
    }),
    lowerBound: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer representing the lower bound of the range.',
    }),
    operationType: t.Literal('NUMBER_RANGED', {
      example: null,
      description:
        "A string that specifies the type of operation. The default value is 'RANGED_NUMBER'.",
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
      description: 'An integer representing the upper bound of the range.',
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
      description: "A string indicating the type of operation, which is 'MULTISTRING' by default.",
      default: 'MULTISTRING',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used for the operation.',
    }),
    values: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings representing the values to be used in the operation.',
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
      description: 'An integer representing the day involved in the date operation.',
    }),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether objects without a set value should be included in the operation.',
    }),
    month: t.String({
      example: null,
      description: 'A string representing the month involved in the date operation.',
    }),
    operationType: t.Literal('DATE', {
      example: null,
      description: "A string indicating the type of operation, which is always 'DATE'.",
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
      description: 'An integer representing the year involved in the date operation.',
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
            "A string indicating the start month of the fiscal year. Valid values include 'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', and 'DECEMBER'.",
          default: undefined,
        },
      ),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
    }),
    operationType: t.Literal('CALENDAR_DATE', {
      example: null,
      description: "A string indicating the type of operation, which is always 'CALENDAR_DATE'.",
      default: 'CALENDAR_DATE',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the operation.',
    }),
    timeUnit: t.String({
      example: null,
      description: 'A string specifying the unit of time for the operation.',
    }),
    timeUnitCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer specifying the count of the time units for the operation.',
      }),
    ),
    useFiscalYear: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether the fiscal year should be used.',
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
          'The default value to be used for comparison if the property value is not set, represented as a string.',
      }),
    ),
    includeObjectsWithNoValueSet: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
    }),
    operationType: t.Literal('COMPARATIVE_STRING', {
      example: null,
      description:
        "A string indicating the type of operation, which is 'COMPARATIVE_STRING' by default.",
      default: 'COMPARATIVE_STRING',
    }),
    operator: t.String({
      example: null,
      description: 'The operator used for the comparison operation. It is a string value.',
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
      description: "A string indicating the type of filter. The default value is 'PROPERTY'.",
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
          'Defines the operation to be performed on the property. This can be one of several operation types, such as boolean, number, string, date, and more, each with its own specific behavior.',
      },
    ),
    property: t.String({
      example: null,
      description: 'A string representing the name of the property to be filtered.',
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
      description: 'A string that specifies the category of the association.',
    }),
    associationTypeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer that identifies the type of association.',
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
          'An object that defines the criteria for refining the filter. It can be one of several types, such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
      },
    ),
    filterType: t.Literal('ASSOCIATION', {
      example: null,
      description:
        "A string that specifies the type of filter. The default value is 'ASSOCIATION'.",
      default: 'ASSOCIATION',
    }),
    listId: t.String({
      example: null,
      description: 'A string that identifies the list to which the filter is applied.',
    }),
    operator: t.String({
      example: null,
      description: 'A string that represents the operator used in the filter.',
    }),
    toObjectType: t.Optional(
      t.String({
        example: null,
        description:
          'A string that specifies the type of the object to which the association is made.',
      }),
    ),
    toObjectTypeId: t.Optional(
      t.String({
        example: null,
        description:
          'A string that specifies the type ID of the object to which the association is made.',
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
            'An optional refinement criterion that can be one of several predefined schemas, used to further refine the filter results.',
        },
      ),
    ),
    enableTracking: t.Optional(
      t.Boolean({
        example: null,
        description: 'A boolean indicating whether tracking is enabled for this filter.',
      }),
    ),
    filterType: t.Literal('PAGE_VIEW', {
      example: null,
      description: "A string representing the type of filter. Default value is 'PAGE_VIEW'.",
      default: 'PAGE_VIEW',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the filter.',
    }),
    pageUrl: t.String({
      example: null,
      description: 'A string representing the URL of the page to be filtered.',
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
            'An optional refinement criterion that can be one of several predefined schemas, used to prune the filter results.',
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
            'An optional refinement criterion that can be one of several types, including occurrences and timestamp comparisons.',
        },
      ),
    ),
    ctaName: t.String({
      example: null,
      description: 'A string representing the name of the Call-To-Action being filtered.',
    }),
    filterType: t.Literal('CTA', {
      example: null,
      description: "A string that specifies the type of filter, defaulting to 'CTA'.",
      default: 'CTA',
    }),
    operator: t.String({
      example: null,
      description: 'A string that defines the operation to be applied in the filter.',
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
            'An optional refinement criterion used to narrow down data, similar to coalescingRefineBy, with options like occurrences and timestamp comparisons.',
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
            'An optional refinement criterion that can be one of several types, such as occurrences or timestamp comparisons, to further refine the filter results.',
        },
      ),
    ),
    eventId: t.String({
      example: null,
      description: 'A string that uniquely identifies the event to be filtered.',
    }),
    filterType: t.Literal('EVENT', {
      example: null,
      description:
        "A string indicating the type of filter, which is always 'EVENT' for this component.",
      default: 'EVENT',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operation or condition applied in the filter.',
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
            'An optional refinement criterion similar to coalescingRefineBy, used to prune the filter results based on specific conditions.',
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
            'An object used to refine the filter by coalescing criteria. It can be one of several types, such as occurrences or timestamp-based refinements.',
        },
      ),
    ),
    filterType: t.Literal('FORM_SUBMISSION', {
      example: null,
      description:
        "A string that specifies the type of filter. The default value is 'FORM_SUBMISSION'.",
      default: 'FORM_SUBMISSION',
    }),
    formId: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the unique identifier of the form.',
      }),
    ),
    operator: t.UnionEnum(['FILLED_OUT', 'NOT_FILLED_OUT'], {
      example: null,
      description:
        "A string that specifies the operation to apply, with valid values being 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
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
            'An object used to refine the filter by pruning criteria. It can be one of several types, such as occurrences or timestamp-based refinements.',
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
            'Criteria used to refine the filter by coalescing, which can include various timestamp operations.',
        },
      ),
    ),
    filterType: t.Literal('FORM_SUBMISSION_ON_PAGE', {
      example: null,
      description: "The type of filter being applied. Defaults to 'FORM_SUBMISSION_ON_PAGE'.",
      default: 'FORM_SUBMISSION_ON_PAGE',
    }),
    formId: t.Optional(
      t.String({ example: null, description: 'The unique identifier of the form being filtered.' }),
    ),
    operator: t.UnionEnum(['FILLED_OUT', 'NOT_FILLED_OUT'], {
      example: null,
      description: "The operation to apply, which can be either 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
      default: undefined,
    }),
    pageId: t.String({
      example: null,
      description: 'The unique identifier of the page where the form submission is being filtered.',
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
            'Criteria used to refine the filter by pruning, which can include various timestamp operations.',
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
          'An object that defines the operation to be performed on the specified property. This operation can be one of several types, such as boolean, number, string, or date operations, among others.',
      },
    ),
    property: t.String({
      example: null,
      description:
        'A string representing the specific property of the event that the filter is targeting.',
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
        'A string that uniquely identifies the type of event to be filtered. This property is used to specify which event type the filter applies to.',
    }),
    filterLines: t.Array(PublicEventFilterMetadataSchema, {
      example: null,
      description:
        'An array of filter lines that contain the metadata for the event filter. Each item in the array is a detailed specification of the criteria used to filter events.',
    }),
    filterType: t.Literal('INTEGRATION_EVENT', {
      example: null,
      description:
        'A string representing the type of filter. It is a required field and typically has a default value specific to the filter type.',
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
        "A string indicating the type of filter, which is 'EMAIL_SUBSCRIPTION' for this component.",
      default: 'EMAIL_SUBSCRIPTION',
    }),
    subscriptionIds: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings representing the IDs of the subscriptions to be filtered.',
    }),
    subscriptionType: t.Optional(
      t.String({ example: null, description: 'A string representing the type of subscription.' }),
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
        'An array of strings representing the accepted opt-in states for the subscription.',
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
      description:
        'A string indicating the communication channel associated with the subscription.',
    }),
    filterType: t.Literal('COMMUNICATION_SUBSCRIPTION', {
      example: null,
      description:
        "A string that indicates the type of filter. The default value is 'COMMUNICATION_SUBSCRIPTION'.",
      default: 'COMMUNICATION_SUBSCRIPTION',
    }),
    subscriptionIds: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of strings representing the IDs of the subscriptions to be filtered.',
    }),
    subscriptionType: t.String({
      example: null,
      description: 'A string indicating the type of subscription.',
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
        "A string that specifies the type of filter being used. The default value is 'SURVEY_MONKEY', indicating that this filter is for SurveyMonkey data.",
      default: 'SURVEY_MONKEY',
    }),
    operator: t.String({
      example: null,
      description:
        'A string that defines the operation or condition to apply when filtering the survey data.',
    }),
    surveyId: t.String({
      example: null,
      description:
        'A string representing the unique identifier of the SurveyMonkey survey to be filtered.',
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
      description: "A string indicating the type of filter. Defaults to 'SURVEY_MONKEY_VALUE'.",
      default: 'SURVEY_MONKEY_VALUE',
    }),
    operator: t.String({
      example: null,
      description:
        'A string that specifies the operator used in the filter, determining how the survey data is evaluated against the filter criteria.',
    }),
    surveyAnswerColId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the column identifier of the survey answer, used for filtering specific responses.',
      }),
    ),
    surveyAnswerRowId: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the row identifier of the survey answer, used for filtering specific responses.',
      }),
    ),
    surveyId: t.String({
      example: null,
      description: 'A string representing the unique identifier of the SurveyMonkey survey.',
    }),
    surveyQuestion: t.String({
      example: null,
      description: 'A string specifying the question within the survey to filter responses by.',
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
          'An object that defines the operation for comparing survey answer values. It can be one of several types, such as number, string, or date operations.',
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
      description: "A string that specifies the type of filter. The default value is 'WEBINAR'.",
      default: 'WEBINAR',
    }),
    operator: t.String({
      example: null,
      description: 'A string representing the operator used in the filter.',
    }),
    webinarId: t.Optional(
      t.String({
        example: null,
        description: 'A string that uniquely identifies the webinar to be filtered.',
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
      description: 'A string that identifies the application associated with the email event.',
    }),
    clickUrl: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the URL that was clicked in the email event.',
      }),
    ),
    emailId: t.String({
      example: null,
      description: 'A string that uniquely identifies the email associated with the event.',
    }),
    filterType: t.Literal('EMAIL_EVENT', {
      example: null,
      description:
        "A string that specifies the type of filter. The default value is 'EMAIL_EVENT'.",
      default: 'EMAIL_EVENT',
    }),
    level: t.String({
      example: null,
      description: 'A string representing the level of the email event.',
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
        description:
          "A string that defines the operation or event type for filtering. Valid values include 'LINK_CLICKED', 'MARKED_SPAM', 'OPENED', 'OPENED_BUT_LINK_NOT_CLICKED', 'OPENED_BUT_NOT_REPLIED', 'REPLIED', 'UNSUBSCRIBED', 'BOUNCED', 'RECEIVED', 'RECEIVED_BUT_NOT_OPENED', 'SENT', 'SENT_BUT_LINK_NOT_CLICKED', and 'SENT_BUT_NOT_RECEIVED'.",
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
            "An object that specifies additional criteria for refining the filter, which can be one of several types such as 'PublicNumOccurrencesRefineBy', 'PublicSetOccurrencesRefineBy', 'PublicRelativeComparativeTimestampRefineBy', 'PublicRelativeRangedTimestampRefineBy', 'PublicAbsoluteComparativeTimestampRefineBy', 'PublicAbsoluteRangedTimestampRefineBy', 'PublicAllHistoryRefineBy', 'PublicTimePointOperation', or 'PublicRangedTimeOperation'.",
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
      description: "A string indicating the type of filter, which is 'PRIVACY' for this component.",
      default: 'PRIVACY',
    }),
    operator: t.String({
      example: null,
      description:
        'A string specifying the operator to be used in conjunction with the privacyName for filtering.',
    }),
    privacyName: t.String({
      example: null,
      description:
        'A string representing the name of the privacy setting to be used in the filter.',
    }),
  },
  {
    example: null,
    title: 'PRIVACY',
    description:
      'The PublicPrivacyAnalyticsFilter is a schema used to define filters related to privacy analytics in the HubSpot API. It is typically used within filter branches to specify conditions based on privacy-related data.',
  },
)

export const PublicInListFilterMetadataSchema = t.Object(
  {
    id: t.String({
      example: null,
      description:
        'The unique identifier for the list. It is a string that specifies which list the filter is associated with.',
    }),
    inListType: t.String({
      example: null,
      description:
        'A string representing the type of list used in the filter. This property defines the context or category of the list being referenced.',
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
      description:
        "A string that specifies the type of filter being applied. The default value is 'IN_LIST'.",
      default: 'IN_LIST',
    }),
    listId: t.String({
      example: null,
      description:
        'A string representing the unique identifier of the list to be used in the filter.',
    }),
    metadata: t.Optional(PublicInListFilterMetadataSchema),
    operator: t.String({
      example: null,
      description: 'A string that defines the operator used in the filter.',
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
            'An object that specifies refinement criteria for coalescing events. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
        },
      ),
    ),
    eventTypeId: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the unique identifier for the event type.',
      }),
    ),
    filterLines: t.Array(PublicEventFilterMetadataSchema, {
      example: null,
      description:
        'An array of objects, each conforming to the PublicEventFilterMetadata schema, representing the individual filter lines that make up the unified events filter.',
    }),
    filterType: t.Literal('UNIFIED_EVENTS', {
      example: null,
      description: "A string indicating the type of filter. The default value is 'UNIFIED_EVENTS'.",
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
            'An object that specifies refinement criteria for pruning events. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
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
        "A string indicating the type of filter. It defaults to 'CONSTANT' and must be one of the predefined filter types.",
      default: 'CONSTANT',
    }),
    shouldAccept: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the filter should accept the criteria it evaluates.',
    }),
    source: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the origin or context from which the filter is applied.',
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
        description: 'A string indicating the category of the association.',
      }),
      associationTypeId: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the ID of the association type.',
      }),
      filterBranchOperator: t.String({
        example: null,
        description: 'A string representing the operator used to combine the filter branches.',
      }),
      filterBranchType: t.Literal('ASSOCIATION', {
        example: null,
        description:
          "A string indicating the type of filter branch, which is 'ASSOCIATION' by default.",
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
            'An array of filter branches that can include various types of branches such as OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, and ASSOCIATION.',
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
            'An array of filters that can include different types of filters such as property filters, association filters, and various analytics filters.',
        },
      ),
      objectTypeId: t.String({
        example: null,
        description: 'A string representing the ID of the object type involved in the association.',
      }),
      operator: t.String({
        example: null,
        description: 'A string representing the operator used in the filter branch.',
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
              'An optional refinement criterion that allows for additional filtering based on coalescing logic. This can be one of several predefined refinement schemas.',
          },
        ),
      ),
      eventTypeId: t.String({
        example: null,
        description:
          'A string representing the unique identifier for the event type that this filter branch is targeting.',
      }),
      filterBranchOperator: t.String({
        example: null,
        description:
          'A string that specifies the operator used to combine multiple filter branches within this component.',
      }),
      filterBranchType: t.Literal('UNIFIED_EVENTS', {
        example: null,
        description:
          "A string indicating the type of filter branch, which is 'UNIFIED_EVENTS' for this component.",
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
            'An array of nested filter branches, each of which can be a complex filter structure involving various logical operators.',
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
            'An array of filters that apply specific conditions to the unified events. Each filter can be one of several types, such as property filters or event analytics filters.',
        },
      ),
      operator: t.UnionEnum(['HAS_COMPLETED', 'HAS_NOT_COMPLETED'], {
        example: null,
        description:
          "A string that specifies the logical operator for the filter branch, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
              'An optional refinement criterion that allows for additional filtering based on pruning logic. This can be one of several predefined refinement schemas.',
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
        description: "A string indicating the type of the filter branch. Defaults to 'RESTRICTED'.",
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
            "An array of nested filter branches. Each item can be one of several types, including 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', or 'PublicAssociationFilterBranch'.",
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
            "An array of filters applied within this branch. Each filter can be one of several types, such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', or 'PublicConstantFilter'.",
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
        description: 'A string representing the logical operator used within the filter branch.',
      }),
      filterBranchType: t.Literal('NOT_ANY', {
        example: null,
        description:
          "A string indicating the type of filter branch, which is 'NOT_ANY' for this component.",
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
            "An array of nested filter branches, each of which can be of various types including 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION'.",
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
            'An array of filters that can include different types such as property filters, association filters, and various analytics filters.',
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
        description: 'A string representing the operator used to combine the filter branches.',
      }),
      filterBranchType: t.Literal('NOT_ALL', {
        example: null,
        description:
          "A string indicating the type of filter branch, which is 'NOT_ALL' for this component.",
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
            "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', etc.",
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
            'An array of filters that can include various types of filters such as property filters, association filters, and more.',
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
  PublicOrFilterBranch: t.Object(
    {
      filterBranchOperator: t.String({
        example: null,
        description: 'A string representing the operator used in the filter branch.',
      }),
      filterBranchType: t.Literal('OR', {
        example: null,
        description: "A string that specifies the type of filter branch, which is 'OR' by default.",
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
            "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
            "An array of filters that can include different types of filters such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
  PublicAndFilterBranch: t.Object(
    {
      filterBranchOperator: t.String({
        example: null,
        description: 'A string representing the logical operator used in the filter branch.',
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
            "An array of nested filter branches, which can include 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION' filter branches.",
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
            'An array of filters that are applied within this branch. These can include various types of filters such as property filters, event filters, and subscription filters.',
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

export const PublicOrFilterBranchSchema =
  PublicAssociationFilterBranchModule.Import('PublicOrFilterBranch')

export const PublicAndFilterBranchSchema =
  PublicAssociationFilterBranchModule.Import('PublicAndFilterBranch')

export const PublicApprovalStageRuleSchema = t.Object(
  {
    approvalComment: t.Optional(
      t.String({
        example: null,
        description:
          'A string that allows for an optional comment or note regarding the approval process.',
      }),
    ),
    approvalMode: t.UnionEnum(['ALL', 'ANY'], {
      example: null,
      description:
        "Specifies the mode of approval required. It can be either 'ALL', meaning all approvers must approve, or 'ANY', meaning any one approver can approve. It is a string.",
      default: undefined,
    }),
    approverUserIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of user IDs representing the users who are designated as approvers for this stage. Each user ID is a string.',
    }),
    conditionalApprovalFilterBranch: t.Optional(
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
            'Defines the conditions under which the approval is required. It can be one of several filter branch types, such as PublicOrFilterBranch or PublicAndFilterBranch, which determine the logical conditions for approval.',
        },
      ),
    ),
    pipelineStageId: t.String({
      example: null,
      description:
        'The unique identifier for the pipeline stage that this approval rule applies to. It is a string.',
    }),
  },
  { example: null },
)

export const PublicApprovalStageRuleRequestSchema = t.Object(
  {
    approvalComment: t.Optional(
      t.String({
        example: null,
        description: 'A string that allows an optional comment to be added to the approval rule.',
      }),
    ),
    approvalMode: t.UnionEnum(['ALL', 'ANY'], {
      example: null,
      description:
        "Specifies the mode of approval required. It can be either 'ALL', meaning all specified users must approve, or 'ANY', meaning any one of the specified users can approve.",
      default: undefined,
    }),
    approverUserIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of user IDs representing the users who are authorized to approve the stage transition. Each ID is a string.',
    }),
    conditionalApprovalFilterBranch: t.Optional(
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
            'Defines conditional logic for the approval process using a filter branch. It can be one of several types, such as PublicOrFilterBranch or PublicAndFilterBranch, to specify complex approval conditions.',
        },
      ),
    ),
    pipelineStageId: t.String({
      example: null,
      description:
        'The unique identifier for the pipeline stage that the approval rule applies to. It is a string.',
    }),
  },
  { example: null },
)

export const PublicCreateApprovalRequestSchema = t.Object(
  {
    objectId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The unique identifier of the object for which the approval request is being created. It is an integer formatted as int64.',
    }),
  },
  { example: null },
)

export const PublicSequenceValidationRuleSchema = t.Object(
  {
    enabledForAllStages: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the validation rule is enabled for all stages in the pipeline.',
    }),
    pipelineStageIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the specific pipeline stage IDs for which the validation rule is applicable.',
    }),
  },
  { example: null },
)

export const PublicObjectCreationRuleSchema = t.Object(
  {
    pipelineStageIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the IDs of pipeline stages where objects can be created.',
    }),
  },
  { example: null },
)

export const PublicGovernanceValidationRulesSchema = t.Object(
  {
    noBackwardsMovementRule: PublicSequenceValidationRuleSchema,
    noSkippingStagesRule: PublicSequenceValidationRuleSchema,
    objectCreationRule: PublicObjectCreationRuleSchema,
  },
  { example: null },
)

export const PublicObjectApprovalStatusSchema = t.Object(
  {
    approvalId: t.Optional(
      t.String({
        example: null,
        description:
          'The unique identifier for the approval process instance associated with this object.',
      }),
    ),
    approvalStatus: t.UnionEnum(
      ['APPROVED', 'NO_APPROVAL_NEEDED', 'NOT_APPLICABLE', 'PENDING', 'REJECTED'],
      {
        example: null,
        description:
          'The current approval status of the object. This indicates whether the object is approved, pending approval, or rejected.',
        default: undefined,
      },
    ),
    createdAt: t.Date({
      example: null,
      description:
        'The date and time when this approval status record was created, in ISO 8601 format.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for this approval status object.',
    }),
    objectId: t.String({
      example: null,
      description: 'The unique identifier of the object whose approval status is being tracked.',
    }),
    objectTypeId: t.String({
      example: null,
      description:
        'The type identifier of the object, indicating what kind of object is being approved.',
    }),
    pipelineId: t.String({
      example: null,
      description: 'The unique identifier of the pipeline in which the object is located.',
    }),
    pipelineStageId: t.String({
      example: null,
      description:
        'The unique identifier of the pipeline stage where the object currently resides.',
    }),
    updatedAt: t.Date({
      example: null,
      description:
        'The date and time when this approval status record was last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const PublicPipelineRulesSchema = t.Object(
  {
    approvalStage: t.Optional(PublicApprovalStageRuleSchema),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the pipeline rule was created.',
    }),
    governanceValidationRules: PublicGovernanceValidationRulesSchema,
    id: t.String({ example: null, description: 'The unique identifier for the pipeline rule.' }),
    objectTypeId: t.String({
      example: null,
      description: 'The identifier for the type of object the pipeline rule is associated with.',
    }),
    pipelineId: t.String({
      example: null,
      description: 'The unique identifier for the pipeline to which the rule applies.',
    }),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the pipeline rule was last updated.',
    }),
  },
  { example: null },
)

export const PublicPipelineRulesPatchRequestSchema = t.Object(
  {
    approvalStage: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description:
            'A rule that defines the approval process for a specific pipeline stage. It is defined using the PublicApprovalStageRuleRequest schema.',
        },
      ),
    ),
    noBackwardsMovementRule: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description:
            'A rule that prevents moving backwards in the pipeline stages. It is defined using the PublicSequenceValidationRule schema.',
        },
      ),
    ),
    noSkippingStagesRule: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description:
            'A rule that prevents skipping stages in the pipeline. It is defined using the PublicSequenceValidationRule schema.',
        },
      ),
    ),
    objectCreationRule: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description:
            'A rule that specifies conditions for object creation within the pipeline. It is defined using the PublicObjectCreationRule schema.',
        },
      ),
    ),
  },
  { example: null },
)

export const PublicPipelineRulesUpdateRequestSchema = t.Object(
  {
    approvalStage: t.Optional(PublicApprovalStageRuleRequestSchema),
    governanceValidationRules: PublicGovernanceValidationRulesSchema,
  },
  { example: null },
)

export const PublicStagePermissionSchema = t.Object(
  {
    label: t.String({
      example: null,
      description:
        "A descriptive label for the stage, used for display purposes. It is a string that helps identify the stage's purpose or function.",
    }),
    permissionMode: t.UnionEnum(['OPEN', 'RESTRICTED'], {
      example: null,
      description:
        "Defines the mode of permission for the stage. It is a string that can be either 'OPEN' or 'RESTRICTED', indicating whether the stage is accessible to all users or restricted to certain users or teams.",
      default: undefined,
    }),
    pipelineStageId: t.String({
      example: null,
      description:
        'The unique identifier for the pipeline stage. It is a string that distinguishes this stage from others within the pipeline.',
    }),
    superAdmin: t.Boolean({
      example: null,
      description:
        'A boolean value indicating whether super administrators have access to this stage. If true, super admins can access the stage regardless of other permissions.',
    }),
    teamIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the IDs of teams that have access to this stage. This property is used to specify which teams are allowed to interact with the stage.',
    }),
    userIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the IDs of individual users who have access to this stage. This property allows for specifying user-level access control.',
    }),
  },
  { example: null },
)

export const PublicPipelineStagePermissionsSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The date and time when these permissions were created, in ISO 8601 format.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for this set of pipeline stage permissions.',
    }),
    objectTypeId: t.String({
      example: null,
      description: 'The identifier for the type of object associated with these permissions.',
    }),
    pipelineId: t.String({
      example: null,
      description: 'The unique identifier for the pipeline to which these stage permissions apply.',
    }),
    stages: t.Array(PublicStagePermissionSchema, {
      example: null,
      description:
        'An array of stage permissions, each defining access rules for a specific stage within the pipeline.',
    }),
    updatedAt: t.Date({
      example: null,
      description:
        'The date and time when these permissions were last updated, in ISO 8601 format.',
    }),
  },
  { example: null },
)

export const PublicStagePermissionRequestSchema = t.Object(
  {
    permissionMode: t.UnionEnum(['OPEN', 'RESTRICTED'], {
      example: null,
      description:
        "The mode of permission for the stage. It is a string that can be either 'OPEN' or 'RESTRICTED', indicating the level of access allowed.",
      default: undefined,
    }),
    pipelineStageId: t.String({
      example: null,
      description:
        'The unique identifier for the pipeline stage. It is a string that specifies which stage the permissions apply to.',
    }),
    superAdmin: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether super admin users have permission to edit the stage.',
    }),
    teamIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the IDs of teams that have permission to edit the stage.',
    }),
    userIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the IDs of individual users who have permission to edit the stage.',
    }),
  },
  { example: null },
)

export const PublicPipelineStagePermissionsUpdateRequestSchema = t.Object(
  {
    stages: t.Array(PublicStagePermissionRequestSchema, {
      example: null,
      description:
        'An array of stage permission requests, each defined by the PublicStagePermissionRequest schema. This property specifies the permissions to be updated for each stage in the pipeline.',
    }),
  },
  { example: null },
)
