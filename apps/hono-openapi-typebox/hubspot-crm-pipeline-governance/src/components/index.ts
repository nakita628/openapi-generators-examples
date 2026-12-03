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

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail. This is a string property.',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further details.',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description:
          'The name of the field or parameter in which the error was found. This is a string property.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a required string property.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A specific category that contains more specific detail about the error. This is a string property.',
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
      description: 'A string representing the general category of the error.',
      examples: [null],
    }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'An object containing additional context about the error condition, with properties as arrays of strings.',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A string that uniquely identifies the request for tracking and debugging purposes.',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description:
          'An array of ErrorDetail objects that provide detailed information about each error encountered.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'An object containing related links, where each key is a string and the value is a string representing a URL.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description: 'A string containing a human-readable message describing the error.',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A string providing more specific details about the error category.',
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

export const PublicAbsoluteComparativeTimestampRefineBySchema = Type.Object(
  {
    comparison: Type.String({
      description: 'A string representing the type of comparison to be made with the timestamp.',
      examples: [null],
    }),
    timestamp: Type.Integer({
      description:
        'An integer representing the specific point in time to be used for the comparison, formatted as a Unix timestamp in milliseconds.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('ABSOLUTE_COMPARATIVE', {
        description: "A string indicating the type of refinement, which is 'ABSOLUTE_COMPARATIVE'.",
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
        'An integer representing the lower bound of the timestamp range, specified as a Unix timestamp in milliseconds.',
      examples: [null],
    }),
    rangeType: Type.String({
      description: 'A string representing the type of range being defined.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('ABSOLUTE_RANGED', {
        description:
          "A string that specifies the type of refine by operation. The default value is 'ABSOLUTE_RANGED'.",
        examples: [null],
        default: 'ABSOLUTE_RANGED',
      }),
    ),
    upperTimestamp: Type.Integer({
      description:
        'An integer representing the upper bound of the timestamp range, specified as a Unix timestamp in milliseconds.',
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

export const PublicAdsSearchFilterSchema = Type.Object(
  {
    adNetwork: Type.String({
      description: 'A string identifying the ad network where the search is performed.',
      examples: [null],
    }),
    entityType: Type.String({
      description: 'A string representing the type of entity being filtered.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('ADS_SEARCH', {
        description:
          "A string indicating the type of filter being applied. Default value is 'ADS_SEARCH'.",
        examples: [null],
        default: 'ADS_SEARCH',
      }),
    ),
    operator: Type.String({
      description: 'A string that specifies the operation or condition applied to the filter.',
      examples: [null],
    }),
    searchTermType: Type.String({
      description: 'A string specifying the type of search term used in the filter.',
      examples: [null],
    }),
    searchTerms: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings containing the terms used to search within the ad network.',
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
        description: "A string indicating the type of refinement, which is 'NUM_OCCURRENCES'.",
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
      description: 'A string that specifies the set type for the occurrences refinement.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('SET_OCCURRENCES', {
        description:
          "A string representing the type of refinement. The default value is 'SET_OCCURRENCES'.",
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
      description: 'An integer specifying the amount of time units for the offset.',
      examples: [null],
    }),
    offsetDirection: Type.String({
      description:
        "A string indicating the direction of the time offset. Valid values are 'BEFORE' and 'AFTER'.",
      examples: [null],
    }),
    timeUnit: Type.String({
      description:
        "A string representing the unit of time for the offset, such as 'DAYS', 'HOURS', 'MINUTES', etc.",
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
      description: 'A string representing the comparison operation to be performed.',
      examples: [null],
    }),
    timeOffset: PublicTimeOffsetSchema,
    type: Type.Optional(
      Type.Literal('RELATIVE_COMPARATIVE', {
        description: "A string indicating the type of refinement, which is 'RELATIVE_COMPARATIVE'.",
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
      description: 'A string indicating the type of range being used for the timestamp refinement.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('RELATIVE_RANGED', {
        description:
          "A string that specifies the type of the refine by operation, which is 'RELATIVE_RANGED'.",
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

export const PublicAllHistoryRefineBySchema = Type.Object(
  {
    type: Type.Optional(
      Type.Literal('ALL_HISTORY', {
        description:
          "A string representing the type of refinement. The default and only valid value is 'ALL_HISTORY'.",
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
        description: 'A string indicating the type of time representation.',
        examples: [null],
        default: 'DATE',
      }),
    ),
    timezoneSource: Type.Optional(
      Type.String({
        description: 'A string specifying the source of the timezone information.',
        examples: [null],
      }),
    ),
    year: Type.Integer({
      description: 'An integer representing the year component of the date.',
      examples: [null],
    }),
    zoneId: Type.String({
      description: 'A string representing the identifier for the timezone.',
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
        description: 'An integer representing the hour of the current time.',
        examples: [null],
      }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the millisecond of the current time.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the minute of the current time.',
        examples: [null],
      }),
    ),
    referenceType: Type.Optional(
      Type.Literal('NOW', {
        description:
          "A string that indicates the type of reference, which is always 'NOW' for this component.",
        examples: [null],
        default: 'NOW',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second of the current time.',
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
      {
        description:
          "A string representing the day of the week. Valid values include 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'.",
        examples: [null],
      },
    ),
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
      Type.Literal('WEEK', {
        description: "A string indicating the type of reference, which is 'WEEK' by default.",
        examples: [null],
        default: 'WEEK',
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
      description: 'An integer representing the day of the month within the fiscal quarter.',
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
      description: 'An integer representing the month of the fiscal quarter.',
      examples: [null],
    }),
    referenceType: Type.Optional(
      Type.Literal('FISCAL_QUARTER', {
        description:
          "A string indicating the type of reference, which is 'FISCAL_QUARTER' by default.",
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
    referenceType: Type.Optional(
      Type.Literal('FISCAL_YEAR', {
        description: "A string that specifies the type of reference, defaulting to 'FISCAL_YEAR'.",
        examples: [null],
        default: 'FISCAL_YEAR',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the second component of the time.',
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
        description: "A string that indicates the type of reference, which is 'YEAR' by default.",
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
      description: 'An integer representing the day within the month.',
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
      description: 'An integer representing the month within the quarter.',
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
        description: "A string indicating the type of reference, which is 'MONTH' by default.",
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
        description: 'An integer representing the number of days for the offset.',
        examples: [null],
      }),
    ),
    hours: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of hours for the offset.',
        examples: [null],
      }),
    ),
    milliseconds: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of milliseconds for the offset.',
        examples: [null],
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of minutes for the offset.',
        examples: [null],
      }),
    ),
    months: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of months for the offset.',
        examples: [null],
      }),
    ),
    quarters: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of quarters for the offset.',
        examples: [null],
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of seconds for the offset.',
        examples: [null],
      }),
    ),
    weeks: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of weeks for the offset.',
        examples: [null],
      }),
    ),
    years: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of years for the offset.',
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
          "A reference point for indexing the time, which can be one of several predefined time references such as 'NOW', 'TODAY', 'WEEK', etc.",
        examples: [null],
      },
    ),
    offset: Type.Optional(PublicIndexOffsetSchema),
    timeType: Type.Optional(
      Type.Literal('INDEXED', {
        description: "A string representing the type of time point, which is always 'INDEXED'.",
        examples: [null],
        default: 'INDEXED',
      }),
    ),
    timezoneSource: Type.Optional(
      Type.String({
        description: 'A string indicating the source of the timezone information.',
        examples: [null],
      }),
    ),
    zoneId: Type.String({
      description: 'A string representing the identifier for the timezone.',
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
      description:
        'A string that denotes the property used as the reference for the time operation.',
      examples: [null],
    }),
    referenceType: Type.String({
      description: 'A string indicating the type of reference used for the property.',
      examples: [null],
    }),
    timeType: Type.Optional(
      Type.Literal('PROPERTY_REFERENCED', {
        description:
          "A string indicating the type of time reference, which is 'PROPERTY_REFERENCED' by default.",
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
      description: 'A string specifying the identifier for the timezone.',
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
        'A boolean indicating whether to include objects with no value set in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('TIME_POINT', {
        description: "A string indicating the type of operation, defaulting to 'TIME_POINT'.",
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
        description: 'A string specifying the parser used for the property in the operation.',
        examples: [null],
      }),
    ),
    timePoint: Type.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        description:
          'Defines the specific time point for the operation. It can be one of several types, including PublicDatePoint, PublicIndexedTimePoint, or PublicPropertyReferencedTime.',
        examples: [null],
      },
    ),
    type: Type.String({
      description: 'A string representing the type of the time point operation.',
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
      description: 'A boolean indicating whether to include objects that have no value set.',
      examples: [null],
    }),
    lowerBoundEndpointBehavior: Type.Optional(
      Type.String({
        description:
          'A string that specifies the behavior of the lower bound endpoint in the time range.',
        examples: [null],
      }),
    ),
    lowerBoundTimePoint: Type.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        description:
          'An object that defines the lower bound time point of the range. It can be a date point, indexed time point, or property-referenced time.',
        examples: [null],
      },
    ),
    operationType: Type.String({
      description: 'A string that specifies the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.String({
      description: 'A string that defines the operator used in the time operation.',
      examples: [null],
    }),
    propertyParser: Type.Optional(
      Type.String({
        description: 'A string that indicates the property parser used in the operation.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('TIME_RANGED', {
        description:
          "A string that specifies the type of operation, with a default value of 'TIME_RANGED'.",
        examples: [null],
        default: 'TIME_RANGED',
      }),
    ),
    upperBoundEndpointBehavior: Type.Optional(
      Type.String({
        description:
          'A string that specifies the behavior of the upper bound endpoint in the time range.',
        examples: [null],
      }),
    ),
    upperBoundTimePoint: Type.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        description:
          'An object that defines the upper bound time point of the range. It can be a date point, indexed time point, or property-referenced time.',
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

export const PublicAdsTimeFilterSchema = Type.Object(
  {
    filterType: Type.Optional(
      Type.Literal('ADS_TIME', {
        description:
          "A string that indicates the type of filter being applied. The default value is 'ADS_TIME'.",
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
          'An object that defines the criteria for refining the filter based on time attributes. It can be one of several types, such as PublicNumOccurrencesRefineBy, PublicSetOccurrencesRefineBy, or various timestamp refine types.',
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

export const PublicAllPropertyTypesOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('ALL_PROPERTY', {
        description:
          "A string indicating the type of operation. The default and only valid value is 'ALL_PROPERTY_TYPES'.",
        examples: [null],
        default: 'ALL_PROPERTY',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator to be used in the operation.',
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

export const PublicBoolPropertyOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('BOOL', {
        description: "A string representing the type of operation. The default value is 'BOOLEAN'.",
        examples: [null],
        default: 'BOOL',
      }),
    ),
    operator: Type.String({
      description: 'A string indicating the operator used in the boolean operation.',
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
        'A boolean indicating whether objects with no value set should be included in the operation.',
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
      description: 'A number representing the value used in the operation.',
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
        'A boolean indicating whether objects without a value set for the property should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('STRING', {
        description:
          "A string indicating the type of operation, which is always 'STRING' for this component.",
        examples: [null],
        default: 'STRING',
      }),
    ),
    operator: Type.String({
      description:
        'A string representing the operator to be used in the operation. The specific operators are not detailed in the spec.',
      examples: [null],
    }),
    value: Type.String({
      description: 'A string representing the value to be used in the operation.',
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
        'A boolean indicating whether objects without a set value should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('DATETIME', {
        description:
          "A string indicating the type of operation, which is always 'DATETIME' for this component.",
        examples: [null],
        default: 'DATETIME',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the datetime operation.',
      examples: [null],
    }),
    requiresTimeZoneConversion: Type.Boolean({
      description:
        'A boolean specifying whether the datetime operation requires conversion based on time zones.',
      examples: [null],
    }),
    timestamp: Type.Integer({
      description:
        'An integer representing the timestamp involved in the operation, formatted as an int64.',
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
      description: 'A boolean indicating whether objects with no value set should be included.',
      examples: [null],
    }),
    lowerBound: Type.Integer({
      description: 'An integer representing the lower bound of the date range, in int64 format.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('RANGED_DATE', {
        description:
          "A string that specifies the type of operation, with a default value of 'RANGED_DATE'.",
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
      description: 'An integer representing the upper bound of the date range, in int64 format.',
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
      description: 'A string representing the name of the property to compare against.',
      examples: [null],
    }),
    defaultComparisonValue: Type.Optional(
      Type.String({
        description:
          'An optional value used as a default for comparison if the comparison property is not set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects without a value set for the property should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('COMPARATIVE_PROPERTY_UPDATED', {
        description:
          "A string that specifies the type of operation. The default value is 'COMPARATIVE_PROPERTY_UPDATED'.",
        examples: [null],
        default: 'COMPARATIVE_PROPERTY_UPDATED',
      }),
    ),
    operator: Type.String({
      description: 'A string that defines the operator used in the comparison.',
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
          'A string representing the default value to be used for comparison if no other value is set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('COMPARATIVE_DATE', {
        description:
          "A string indicating the type of operation. The default value is 'COMPARATIVE_DATE'.",
        examples: [null],
        default: 'COMPARATIVE_DATE',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used for comparison.',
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
        'A boolean indicating whether to include objects that do not have a value set for the property being operated on.',
      examples: [null],
    }),
    numberOfDays: Type.Integer({
      description: 'An integer specifying the number of days that define the rolling date range.',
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
      description: 'A string representing the operator used in the operation.',
      examples: [null],
    }),
    requiresTimeZoneConversion: Type.Boolean({
      description:
        'A boolean indicating whether the operation requires conversion based on time zone.',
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
        'A boolean indicating whether to include objects that have no value set for the property.',
      examples: [null],
    }),
    numberOfDays: Type.Integer({
      description:
        'An integer specifying the number of days over which the rolling update operation is applied.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('ROLLING_PROPERTY_UPDATED', {
        description:
          "A string indicating the type of operation. The default value is 'ROLLING_PROPERTY_UPDATED'.",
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
        description: "A string representing the type of operation, defaulting to 'ENUMERATION'.",
        examples: [null],
        default: 'ENUMERATION',
      }),
    ),
    operator: Type.String({
      description: 'A string indicating the operator used in the operation.',
      examples: [null],
    }),
    values: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the values involved in the enumeration operation.',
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

export const PublicRangedNumberPropertyOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description: 'A boolean indicating whether to include objects that do not have a value set.',
      examples: [null],
    }),
    lowerBound: Type.Integer({
      description: 'An integer representing the lower bound of the range.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('NUMBER_RANGED', {
        description:
          "A string that specifies the type of operation. The default value is 'RANGED_NUMBER'.",
        examples: [null],
        default: 'NUMBER_RANGED',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the operation.',
      examples: [null],
    }),
    upperBound: Type.Integer({
      description: 'An integer representing the upper bound of the range.',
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
          "A string indicating the type of operation, which is 'MULTISTRING' by default.",
        examples: [null],
        default: 'MULTISTRING',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used for the operation.',
      examples: [null],
    }),
    values: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings representing the values to be used in the operation.',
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
      description: 'An integer representing the day involved in the date operation.',
      examples: [null],
    }),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects without a set value should be included in the operation.',
      examples: [null],
    }),
    month: Type.String({
      description: 'A string representing the month involved in the date operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('DATE', {
        description: "A string indicating the type of operation, which is always 'DATE'.",
        examples: [null],
        default: 'DATE',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the date operation.',
      examples: [null],
    }),
    year: Type.Integer({
      description: 'An integer representing the year involved in the date operation.',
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
            "A string indicating the start month of the fiscal year. Valid values include 'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', and 'DECEMBER'.",
          examples: [null],
        },
      ),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('CALENDAR_DATE', {
        description: "A string indicating the type of operation, which is always 'CALENDAR_DATE'.",
        examples: [null],
        default: 'CALENDAR_DATE',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the operation.',
      examples: [null],
    }),
    timeUnit: Type.String({
      description: 'A string specifying the unit of time for the operation.',
      examples: [null],
    }),
    timeUnitCount: Type.Optional(
      Type.Integer({
        description: 'An integer specifying the count of the time units for the operation.',
        examples: [null],
      }),
    ),
    useFiscalYear: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether the fiscal year should be used.',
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
          'The default value to be used for comparison if the property value is not set, represented as a string.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether to include objects that have no value set for the property.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('COMPARATIVE_STRING', {
        description:
          "A string indicating the type of operation, which is 'COMPARATIVE_STRING' by default.",
        examples: [null],
        default: 'COMPARATIVE_STRING',
      }),
    ),
    operator: Type.String({
      description: 'The operator used for the comparison operation. It is a string value.',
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
        description: "A string indicating the type of filter. The default value is 'PROPERTY'.",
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
          'Defines the operation to be performed on the property. This can be one of several operation types, such as boolean, number, string, date, and more, each with its own specific behavior.',
        examples: [null],
      },
    ),
    property: Type.String({
      description: 'A string representing the name of the property to be filtered.',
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
      description: 'A string that specifies the category of the association.',
      examples: [null],
    }),
    associationTypeId: Type.Integer({
      description: 'An integer that identifies the type of association.',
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
          'An object that defines the criteria for refining the filter. It can be one of several types, such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
        examples: [null],
      },
    ),
    filterType: Type.Optional(
      Type.Literal('ASSOCIATION', {
        description:
          "A string that specifies the type of filter. The default value is 'ASSOCIATION'.",
        examples: [null],
        default: 'ASSOCIATION',
      }),
    ),
    listId: Type.String({
      description: 'A string that identifies the list to which the filter is applied.',
      examples: [null],
    }),
    operator: Type.String({
      description: 'A string that represents the operator used in the filter.',
      examples: [null],
    }),
    toObjectType: Type.Optional(
      Type.String({
        description:
          'A string that specifies the type of the object to which the association is made.',
        examples: [null],
      }),
    ),
    toObjectTypeId: Type.Optional(
      Type.String({
        description:
          'A string that specifies the type ID of the object to which the association is made.',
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
            'An optional refinement criterion that can be one of several predefined schemas, used to further refine the filter results.',
          examples: [null],
        },
      ),
    ),
    enableTracking: Type.Optional(
      Type.Boolean({
        description: 'A boolean indicating whether tracking is enabled for this filter.',
        examples: [null],
      }),
    ),
    filterType: Type.Optional(
      Type.Literal('PAGE_VIEW', {
        description: "A string representing the type of filter. Default value is 'PAGE_VIEW'.",
        examples: [null],
        default: 'PAGE_VIEW',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the filter.',
      examples: [null],
    }),
    pageUrl: Type.String({
      description: 'A string representing the URL of the page to be filtered.',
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
            'An optional refinement criterion that can be one of several predefined schemas, used to prune the filter results.',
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
            'An optional refinement criterion that can be one of several types, including occurrences and timestamp comparisons.',
          examples: [null],
        },
      ),
    ),
    ctaName: Type.String({
      description: 'A string representing the name of the Call-To-Action being filtered.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('CTA', {
        description: "A string that specifies the type of filter, defaulting to 'CTA'.",
        examples: [null],
        default: 'CTA',
      }),
    ),
    operator: Type.String({
      description: 'A string that defines the operation to be applied in the filter.',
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
            'An optional refinement criterion used to narrow down data, similar to coalescingRefineBy, with options like occurrences and timestamp comparisons.',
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
            'An optional refinement criterion that can be one of several types, such as occurrences or timestamp comparisons, to further refine the filter results.',
          examples: [null],
        },
      ),
    ),
    eventId: Type.String({
      description: 'A string that uniquely identifies the event to be filtered.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('EVENT', {
        description:
          "A string indicating the type of filter, which is always 'EVENT' for this component.",
        examples: [null],
        default: 'EVENT',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operation or condition applied in the filter.',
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
            'An optional refinement criterion similar to coalescingRefineBy, used to prune the filter results based on specific conditions.',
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
            'An object used to refine the filter by coalescing criteria. It can be one of several types, such as occurrences or timestamp-based refinements.',
          examples: [null],
        },
      ),
    ),
    filterType: Type.Optional(
      Type.Literal('FORM_SUBMISSION', {
        description:
          "A string that specifies the type of filter. The default value is 'FORM_SUBMISSION'.",
        examples: [null],
        default: 'FORM_SUBMISSION',
      }),
    ),
    formId: Type.Optional(
      Type.String({
        description: 'A string representing the unique identifier of the form.',
        examples: [null],
      }),
    ),
    operator: Type.Union([Type.Literal('FILLED_OUT'), Type.Literal('NOT_FILLED_OUT')], {
      description:
        "A string that specifies the operation to apply, with valid values being 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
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
            'An object used to refine the filter by pruning criteria. It can be one of several types, such as occurrences or timestamp-based refinements.',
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
            'Criteria used to refine the filter by coalescing, which can include various timestamp operations.',
          examples: [null],
        },
      ),
    ),
    filterType: Type.Optional(
      Type.Literal('FORM_SUBMISSION_ON_PAGE', {
        description: "The type of filter being applied. Defaults to 'FORM_SUBMISSION_ON_PAGE'.",
        examples: [null],
        default: 'FORM_SUBMISSION_ON_PAGE',
      }),
    ),
    formId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the form being filtered.',
        examples: [null],
      }),
    ),
    operator: Type.Union([Type.Literal('FILLED_OUT'), Type.Literal('NOT_FILLED_OUT')], {
      description: "The operation to apply, which can be either 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
      examples: [null],
    }),
    pageId: Type.String({
      description: 'The unique identifier of the page where the form submission is being filtered.',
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
            'Criteria used to refine the filter by pruning, which can include various timestamp operations.',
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
          'An object that defines the operation to be performed on the specified property. This operation can be one of several types, such as boolean, number, string, or date operations, among others.',
        examples: [null],
      },
    ),
    property: Type.String({
      description:
        'A string representing the specific property of the event that the filter is targeting.',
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
        'A string that uniquely identifies the type of event to be filtered. This property is used to specify which event type the filter applies to.',
      examples: [null],
    }),
    filterLines: Type.Array(PublicEventFilterMetadataSchema, {
      description:
        'An array of filter lines that contain the metadata for the event filter. Each item in the array is a detailed specification of the criteria used to filter events.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('INTEGRATION_EVENT', {
        description:
          'A string representing the type of filter. It is a required field and typically has a default value specific to the filter type.',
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
          "A string indicating the type of filter, which is 'EMAIL_SUBSCRIPTION' for this component.",
        examples: [null],
        default: 'EMAIL_SUBSCRIPTION',
      }),
    ),
    subscriptionIds: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings representing the IDs of the subscriptions to be filtered.',
      examples: [null],
    }),
    subscriptionType: Type.Optional(
      Type.String({
        description: 'A string representing the type of subscription.',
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
        'An array of strings representing the accepted opt-in states for the subscription.',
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
      description:
        'A string indicating the communication channel associated with the subscription.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('COMMUNICATION_SUBSCRIPTION', {
        description:
          "A string that indicates the type of filter. The default value is 'COMMUNICATION_SUBSCRIPTION'.",
        examples: [null],
        default: 'COMMUNICATION_SUBSCRIPTION',
      }),
    ),
    subscriptionIds: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings representing the IDs of the subscriptions to be filtered.',
      examples: [null],
    }),
    subscriptionType: Type.String({
      description: 'A string indicating the type of subscription.',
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
          "A string that specifies the type of filter being used. The default value is 'SURVEY_MONKEY', indicating that this filter is for SurveyMonkey data.",
        examples: [null],
        default: 'SURVEY_MONKEY',
      }),
    ),
    operator: Type.String({
      description:
        'A string that defines the operation or condition to apply when filtering the survey data.',
      examples: [null],
    }),
    surveyId: Type.String({
      description:
        'A string representing the unique identifier of the SurveyMonkey survey to be filtered.',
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
        description: "A string indicating the type of filter. Defaults to 'SURVEY_MONKEY_VALUE'.",
        examples: [null],
        default: 'SURVEY_MONKEY_VALUE',
      }),
    ),
    operator: Type.String({
      description:
        'A string that specifies the operator used in the filter, determining how the survey data is evaluated against the filter criteria.',
      examples: [null],
    }),
    surveyAnswerColId: Type.Optional(
      Type.String({
        description:
          'A string representing the column identifier of the survey answer, used for filtering specific responses.',
        examples: [null],
      }),
    ),
    surveyAnswerRowId: Type.Optional(
      Type.String({
        description:
          'A string representing the row identifier of the survey answer, used for filtering specific responses.',
        examples: [null],
      }),
    ),
    surveyId: Type.String({
      description: 'A string representing the unique identifier of the SurveyMonkey survey.',
      examples: [null],
    }),
    surveyQuestion: Type.String({
      description: 'A string specifying the question within the survey to filter responses by.',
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
          'An object that defines the operation for comparing survey answer values. It can be one of several types, such as number, string, or date operations.',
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
        description: "A string that specifies the type of filter. The default value is 'WEBINAR'.",
        examples: [null],
        default: 'WEBINAR',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the filter.',
      examples: [null],
    }),
    webinarId: Type.Optional(
      Type.String({
        description: 'A string that uniquely identifies the webinar to be filtered.',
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
      description: 'A string that identifies the application associated with the email event.',
      examples: [null],
    }),
    clickUrl: Type.Optional(
      Type.String({
        description: 'A string representing the URL that was clicked in the email event.',
        examples: [null],
      }),
    ),
    emailId: Type.String({
      description: 'A string that uniquely identifies the email associated with the event.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('EMAIL_EVENT', {
        description:
          "A string that specifies the type of filter. The default value is 'EMAIL_EVENT'.",
        examples: [null],
        default: 'EMAIL_EVENT',
      }),
    ),
    level: Type.String({
      description: 'A string representing the level of the email event.',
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
        description:
          "A string that defines the operation or event type for filtering. Valid values include 'LINK_CLICKED', 'MARKED_SPAM', 'OPENED', 'OPENED_BUT_LINK_NOT_CLICKED', 'OPENED_BUT_NOT_REPLIED', 'REPLIED', 'UNSUBSCRIBED', 'BOUNCED', 'RECEIVED', 'RECEIVED_BUT_NOT_OPENED', 'SENT', 'SENT_BUT_LINK_NOT_CLICKED', and 'SENT_BUT_NOT_RECEIVED'.",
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
            "An object that specifies additional criteria for refining the filter, which can be one of several types such as 'PublicNumOccurrencesRefineBy', 'PublicSetOccurrencesRefineBy', 'PublicRelativeComparativeTimestampRefineBy', 'PublicRelativeRangedTimestampRefineBy', 'PublicAbsoluteComparativeTimestampRefineBy', 'PublicAbsoluteRangedTimestampRefineBy', 'PublicAllHistoryRefineBy', 'PublicTimePointOperation', or 'PublicRangedTimeOperation'.",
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
          "A string indicating the type of filter, which is 'PRIVACY' for this component.",
        examples: [null],
        default: 'PRIVACY',
      }),
    ),
    operator: Type.String({
      description:
        'A string specifying the operator to be used in conjunction with the privacyName for filtering.',
      examples: [null],
    }),
    privacyName: Type.String({
      description:
        'A string representing the name of the privacy setting to be used in the filter.',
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

export const PublicInListFilterMetadataSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier for the list. It is a string that specifies which list the filter is associated with.',
      examples: [null],
    }),
    inListType: Type.String({
      description:
        'A string representing the type of list used in the filter. This property defines the context or category of the list being referenced.',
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
        description:
          "A string that specifies the type of filter being applied. The default value is 'IN_LIST'.",
        examples: [null],
        default: 'IN_LIST',
      }),
    ),
    listId: Type.String({
      description:
        'A string representing the unique identifier of the list to be used in the filter.',
      examples: [null],
    }),
    metadata: Type.Optional(PublicInListFilterMetadataSchema),
    operator: Type.String({
      description: 'A string that defines the operator used in the filter.',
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
            'An object that specifies refinement criteria for coalescing events. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
          examples: [null],
        },
      ),
    ),
    eventTypeId: Type.Optional(
      Type.String({
        description: 'A string representing the unique identifier for the event type.',
        examples: [null],
      }),
    ),
    filterLines: Type.Array(PublicEventFilterMetadataSchema, {
      description:
        'An array of objects, each conforming to the PublicEventFilterMetadata schema, representing the individual filter lines that make up the unified events filter.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('UNIFIED_EVENTS', {
        description:
          "A string indicating the type of filter. The default value is 'UNIFIED_EVENTS'.",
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
            'An object that specifies refinement criteria for pruning events. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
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
          "A string indicating the type of filter. It defaults to 'CONSTANT' and must be one of the predefined filter types.",
        examples: [null],
        default: 'CONSTANT',
      }),
    ),
    shouldAccept: Type.Boolean({
      description:
        'A boolean indicating whether the filter should accept the criteria it evaluates.',
      examples: [null],
    }),
    source: Type.Optional(
      Type.String({
        description:
          'A string representing the origin or context from which the filter is applied.',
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
                'An optional refinement criterion that allows for additional filtering based on coalescing logic. This can be one of several predefined refinement schemas.',
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description:
            'A string representing the unique identifier for the event type that this filter branch is targeting.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that specifies the operator used to combine multiple filter branches within this component.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch, which is 'UNIFIED_EVENTS' for this component.",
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
              'An array of nested filter branches, each of which can be a complex filter structure involving various logical operators.',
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
              'An array of filters that apply specific conditions to the unified events. Each filter can be one of several types, such as property filters or event analytics filters.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string that specifies the logical operator for the filter branch, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
                'An optional refinement criterion that allows for additional filtering based on pruning logic. This can be one of several predefined refinement schemas.',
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
              "A string indicating the type of the filter branch. Defaults to 'RESTRICTED'.",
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
              "An array of nested filter branches. Each item can be one of several types, including 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', or 'PublicAssociationFilterBranch'.",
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
              "An array of filters applied within this branch. Each filter can be one of several types, such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', or 'PublicConstantFilter'.",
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
          description: 'A string representing the operator used in the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string that specifies the type of filter branch, which is 'OR' by default.",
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
              "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
              "An array of filters that can include different types of filters such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
          description: 'A string representing the logical operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ANY', {
            description:
              "A string indicating the type of filter branch, which is 'NOT_ANY' for this component.",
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
              "An array of nested filter branches, each of which can be of various types including 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION'.",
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
              'An array of filters that can include different types such as property filters, association filters, and various analytics filters.',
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
          description: 'A string representing the operator used to combine the filter branches.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string indicating the type of filter branch, which is 'NOT_ALL' for this component.",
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
              "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', etc.",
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
              'An array of filters that can include various types of filters such as property filters, association filters, and more.',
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
          description: 'A string indicating the category of the association.',
          examples: [null],
        }),
        associationTypeId: Type.Integer({
          description: 'An integer representing the ID of the association type.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used to combine the filter branches.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch, which is 'ASSOCIATION' by default.",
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
              'An array of filter branches that can include various types of branches such as OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, and ASSOCIATION.',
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
              'An array of filters that can include different types of filters such as property filters, association filters, and various analytics filters.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the ID of the object type involved in the association.',
          examples: [null],
        }),
        operator: Type.String({
          description: 'A string representing the operator used in the filter branch.',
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
          description: 'A string representing the logical operator used in the filter branch.',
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
              "An array of nested filter branches, which can include 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION' filter branches.",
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
              'An array of filters that are applied within this branch. These can include various types of filters such as property filters, event filters, and subscription filters.',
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
                'An optional refinement criterion that allows for additional filtering based on coalescing logic. This can be one of several predefined refinement schemas.',
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description:
            'A string representing the unique identifier for the event type that this filter branch is targeting.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that specifies the operator used to combine multiple filter branches within this component.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch, which is 'UNIFIED_EVENTS' for this component.",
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
              'An array of nested filter branches, each of which can be a complex filter structure involving various logical operators.',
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
              'An array of filters that apply specific conditions to the unified events. Each filter can be one of several types, such as property filters or event analytics filters.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string that specifies the logical operator for the filter branch, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
                'An optional refinement criterion that allows for additional filtering based on pruning logic. This can be one of several predefined refinement schemas.',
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
              "A string indicating the type of the filter branch. Defaults to 'RESTRICTED'.",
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
              "An array of nested filter branches. Each item can be one of several types, including 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', or 'PublicAssociationFilterBranch'.",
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
              "An array of filters applied within this branch. Each filter can be one of several types, such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', or 'PublicConstantFilter'.",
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
          description: 'A string representing the logical operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ANY', {
            description:
              "A string indicating the type of filter branch, which is 'NOT_ANY' for this component.",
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
              "An array of nested filter branches, each of which can be of various types including 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION'.",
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
              'An array of filters that can include different types such as property filters, association filters, and various analytics filters.',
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
          description: 'A string representing the operator used to combine the filter branches.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string indicating the type of filter branch, which is 'NOT_ALL' for this component.",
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
              "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', etc.",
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
              'An array of filters that can include various types of filters such as property filters, association filters, and more.',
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
          description: 'A string indicating the category of the association.',
          examples: [null],
        }),
        associationTypeId: Type.Integer({
          description: 'An integer representing the ID of the association type.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used to combine the filter branches.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch, which is 'ASSOCIATION' by default.",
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
              'An array of filter branches that can include various types of branches such as OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, and ASSOCIATION.',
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
              'An array of filters that can include different types of filters such as property filters, association filters, and various analytics filters.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the ID of the object type involved in the association.',
          examples: [null],
        }),
        operator: Type.String({
          description: 'A string representing the operator used in the filter branch.',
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
          description: 'A string representing the logical operator used in the filter branch.',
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
              "An array of nested filter branches, which can include 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION' filter branches.",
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
              'An array of filters that are applied within this branch. These can include various types of filters such as property filters, event filters, and subscription filters.',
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
          description: 'A string representing the operator used in the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string that specifies the type of filter branch, which is 'OR' by default.",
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
              "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
              "An array of filters that can include different types of filters such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
                'An optional refinement criterion that allows for additional filtering based on coalescing logic. This can be one of several predefined refinement schemas.',
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description:
            'A string representing the unique identifier for the event type that this filter branch is targeting.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that specifies the operator used to combine multiple filter branches within this component.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch, which is 'UNIFIED_EVENTS' for this component.",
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
              'An array of nested filter branches, each of which can be a complex filter structure involving various logical operators.',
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
              'An array of filters that apply specific conditions to the unified events. Each filter can be one of several types, such as property filters or event analytics filters.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string that specifies the logical operator for the filter branch, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
                'An optional refinement criterion that allows for additional filtering based on pruning logic. This can be one of several predefined refinement schemas.',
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
              "A string indicating the type of the filter branch. Defaults to 'RESTRICTED'.",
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
              "An array of nested filter branches. Each item can be one of several types, including 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', or 'PublicAssociationFilterBranch'.",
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
              "An array of filters applied within this branch. Each filter can be one of several types, such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', or 'PublicConstantFilter'.",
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
          description: 'A string representing the operator used in the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string that specifies the type of filter branch, which is 'OR' by default.",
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
              "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
              "An array of filters that can include different types of filters such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
          description: 'A string representing the logical operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ANY', {
            description:
              "A string indicating the type of filter branch, which is 'NOT_ANY' for this component.",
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
              "An array of nested filter branches, each of which can be of various types including 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION'.",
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
              'An array of filters that can include different types such as property filters, association filters, and various analytics filters.',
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
          description: 'A string indicating the category of the association.',
          examples: [null],
        }),
        associationTypeId: Type.Integer({
          description: 'An integer representing the ID of the association type.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used to combine the filter branches.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch, which is 'ASSOCIATION' by default.",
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
              'An array of filter branches that can include various types of branches such as OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, and ASSOCIATION.',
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
              'An array of filters that can include different types of filters such as property filters, association filters, and various analytics filters.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the ID of the object type involved in the association.',
          examples: [null],
        }),
        operator: Type.String({
          description: 'A string representing the operator used in the filter branch.',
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
          description: 'A string representing the logical operator used in the filter branch.',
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
              "An array of nested filter branches, which can include 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION' filter branches.",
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
              'An array of filters that are applied within this branch. These can include various types of filters such as property filters, event filters, and subscription filters.',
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
          description: 'A string representing the operator used to combine the filter branches.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string indicating the type of filter branch, which is 'NOT_ALL' for this component.",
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
              "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', etc.",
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
              'An array of filters that can include various types of filters such as property filters, association filters, and more.',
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
                'An optional refinement criterion that allows for additional filtering based on coalescing logic. This can be one of several predefined refinement schemas.',
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description:
            'A string representing the unique identifier for the event type that this filter branch is targeting.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that specifies the operator used to combine multiple filter branches within this component.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch, which is 'UNIFIED_EVENTS' for this component.",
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
              'An array of nested filter branches, each of which can be a complex filter structure involving various logical operators.',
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
              'An array of filters that apply specific conditions to the unified events. Each filter can be one of several types, such as property filters or event analytics filters.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string that specifies the logical operator for the filter branch, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
                'An optional refinement criterion that allows for additional filtering based on pruning logic. This can be one of several predefined refinement schemas.',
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
              "A string indicating the type of the filter branch. Defaults to 'RESTRICTED'.",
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
              "An array of nested filter branches. Each item can be one of several types, including 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', or 'PublicAssociationFilterBranch'.",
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
              "An array of filters applied within this branch. Each filter can be one of several types, such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', or 'PublicConstantFilter'.",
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
          description: 'A string representing the operator used in the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string that specifies the type of filter branch, which is 'OR' by default.",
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
              "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
              "An array of filters that can include different types of filters such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
          description: 'A string representing the operator used to combine the filter branches.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string indicating the type of filter branch, which is 'NOT_ALL' for this component.",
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
              "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', etc.",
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
              'An array of filters that can include various types of filters such as property filters, association filters, and more.',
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
          description: 'A string indicating the category of the association.',
          examples: [null],
        }),
        associationTypeId: Type.Integer({
          description: 'An integer representing the ID of the association type.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used to combine the filter branches.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch, which is 'ASSOCIATION' by default.",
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
              'An array of filter branches that can include various types of branches such as OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, and ASSOCIATION.',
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
              'An array of filters that can include different types of filters such as property filters, association filters, and various analytics filters.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the ID of the object type involved in the association.',
          examples: [null],
        }),
        operator: Type.String({
          description: 'A string representing the operator used in the filter branch.',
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
          description: 'A string representing the logical operator used in the filter branch.',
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
              "An array of nested filter branches, which can include 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION' filter branches.",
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
              'An array of filters that are applied within this branch. These can include various types of filters such as property filters, event filters, and subscription filters.',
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
          description: 'A string representing the logical operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ANY', {
            description:
              "A string indicating the type of filter branch, which is 'NOT_ANY' for this component.",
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
              "An array of nested filter branches, each of which can be of various types including 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION'.",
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
              'An array of filters that can include different types such as property filters, association filters, and various analytics filters.',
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
                'An optional refinement criterion that allows for additional filtering based on coalescing logic. This can be one of several predefined refinement schemas.',
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description:
            'A string representing the unique identifier for the event type that this filter branch is targeting.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that specifies the operator used to combine multiple filter branches within this component.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch, which is 'UNIFIED_EVENTS' for this component.",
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
              'An array of nested filter branches, each of which can be a complex filter structure involving various logical operators.',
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
              'An array of filters that apply specific conditions to the unified events. Each filter can be one of several types, such as property filters or event analytics filters.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string that specifies the logical operator for the filter branch, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
                'An optional refinement criterion that allows for additional filtering based on pruning logic. This can be one of several predefined refinement schemas.',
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
          description: 'A string representing the operator used in the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string that specifies the type of filter branch, which is 'OR' by default.",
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
              "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
              "An array of filters that can include different types of filters such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
          description: 'A string representing the logical operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ANY', {
            description:
              "A string indicating the type of filter branch, which is 'NOT_ANY' for this component.",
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
              "An array of nested filter branches, each of which can be of various types including 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION'.",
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
              'An array of filters that can include different types such as property filters, association filters, and various analytics filters.',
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
          description: 'A string representing the operator used to combine the filter branches.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string indicating the type of filter branch, which is 'NOT_ALL' for this component.",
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
              "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', etc.",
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
              'An array of filters that can include various types of filters such as property filters, association filters, and more.',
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
          description: 'A string indicating the category of the association.',
          examples: [null],
        }),
        associationTypeId: Type.Integer({
          description: 'An integer representing the ID of the association type.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used to combine the filter branches.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch, which is 'ASSOCIATION' by default.",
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
              'An array of filter branches that can include various types of branches such as OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, and ASSOCIATION.',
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
              'An array of filters that can include different types of filters such as property filters, association filters, and various analytics filters.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the ID of the object type involved in the association.',
          examples: [null],
        }),
        operator: Type.String({
          description: 'A string representing the operator used in the filter branch.',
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
          description: 'A string representing the logical operator used in the filter branch.',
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
              "An array of nested filter branches, which can include 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION' filter branches.",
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
              'An array of filters that are applied within this branch. These can include various types of filters such as property filters, event filters, and subscription filters.',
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
              "A string indicating the type of the filter branch. Defaults to 'RESTRICTED'.",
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
              "An array of nested filter branches. Each item can be one of several types, including 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', or 'PublicAssociationFilterBranch'.",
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
              "An array of filters applied within this branch. Each filter can be one of several types, such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', or 'PublicConstantFilter'.",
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
              "A string indicating the type of the filter branch. Defaults to 'RESTRICTED'.",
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
              "An array of nested filter branches. Each item can be one of several types, including 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', or 'PublicAssociationFilterBranch'.",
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
              "An array of filters applied within this branch. Each filter can be one of several types, such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', or 'PublicConstantFilter'.",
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
          description: 'A string representing the operator used in the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string that specifies the type of filter branch, which is 'OR' by default.",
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
              "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
              "An array of filters that can include different types of filters such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
          description: 'A string representing the logical operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ANY', {
            description:
              "A string indicating the type of filter branch, which is 'NOT_ANY' for this component.",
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
              "An array of nested filter branches, each of which can be of various types including 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION'.",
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
              'An array of filters that can include different types such as property filters, association filters, and various analytics filters.',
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
          description: 'A string representing the operator used to combine the filter branches.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string indicating the type of filter branch, which is 'NOT_ALL' for this component.",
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
              "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', etc.",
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
              'An array of filters that can include various types of filters such as property filters, association filters, and more.',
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
          description: 'A string indicating the category of the association.',
          examples: [null],
        }),
        associationTypeId: Type.Integer({
          description: 'An integer representing the ID of the association type.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used to combine the filter branches.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch, which is 'ASSOCIATION' by default.",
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
              'An array of filter branches that can include various types of branches such as OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, and ASSOCIATION.',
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
              'An array of filters that can include different types of filters such as property filters, association filters, and various analytics filters.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the ID of the object type involved in the association.',
          examples: [null],
        }),
        operator: Type.String({
          description: 'A string representing the operator used in the filter branch.',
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
          description: 'A string representing the logical operator used in the filter branch.',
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
              "An array of nested filter branches, which can include 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION' filter branches.",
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
              'An array of filters that are applied within this branch. These can include various types of filters such as property filters, event filters, and subscription filters.',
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
                'An optional refinement criterion that allows for additional filtering based on coalescing logic. This can be one of several predefined refinement schemas.',
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description:
            'A string representing the unique identifier for the event type that this filter branch is targeting.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that specifies the operator used to combine multiple filter branches within this component.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch, which is 'UNIFIED_EVENTS' for this component.",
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
              'An array of nested filter branches, each of which can be a complex filter structure involving various logical operators.',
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
              'An array of filters that apply specific conditions to the unified events. Each filter can be one of several types, such as property filters or event analytics filters.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string that specifies the logical operator for the filter branch, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
                'An optional refinement criterion that allows for additional filtering based on pruning logic. This can be one of several predefined refinement schemas.',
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
                'An optional refinement criterion that allows for additional filtering based on coalescing logic. This can be one of several predefined refinement schemas.',
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description:
            'A string representing the unique identifier for the event type that this filter branch is targeting.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string that specifies the operator used to combine multiple filter branches within this component.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch, which is 'UNIFIED_EVENTS' for this component.",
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
              'An array of nested filter branches, each of which can be a complex filter structure involving various logical operators.',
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
              'An array of filters that apply specific conditions to the unified events. Each filter can be one of several types, such as property filters or event analytics filters.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string that specifies the logical operator for the filter branch, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
                'An optional refinement criterion that allows for additional filtering based on pruning logic. This can be one of several predefined refinement schemas.',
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
              "A string indicating the type of the filter branch. Defaults to 'RESTRICTED'.",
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
              "An array of nested filter branches. Each item can be one of several types, including 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', or 'PublicAssociationFilterBranch'.",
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
              "An array of filters applied within this branch. Each filter can be one of several types, such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', or 'PublicConstantFilter'.",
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
          description: 'A string representing the operator used in the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string that specifies the type of filter branch, which is 'OR' by default.",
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
              "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
              "An array of filters that can include different types of filters such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
          description: 'A string representing the logical operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ANY', {
            description:
              "A string indicating the type of filter branch, which is 'NOT_ANY' for this component.",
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
              "An array of nested filter branches, each of which can be of various types including 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION'.",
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
              'An array of filters that can include different types such as property filters, association filters, and various analytics filters.',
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
          description: 'A string representing the operator used to combine the filter branches.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string indicating the type of filter branch, which is 'NOT_ALL' for this component.",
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
              "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', etc.",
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
              'An array of filters that can include various types of filters such as property filters, association filters, and more.',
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
          description: 'A string representing the logical operator used in the filter branch.',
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
              "An array of nested filter branches, which can include 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION' filter branches.",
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
              'An array of filters that are applied within this branch. These can include various types of filters such as property filters, event filters, and subscription filters.',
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
          description: 'A string indicating the category of the association.',
          examples: [null],
        }),
        associationTypeId: Type.Integer({
          description: 'An integer representing the ID of the association type.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description: 'A string representing the operator used to combine the filter branches.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch, which is 'ASSOCIATION' by default.",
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
              'An array of filter branches that can include various types of branches such as OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, and ASSOCIATION.',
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
              'An array of filters that can include different types of filters such as property filters, association filters, and various analytics filters.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the ID of the object type involved in the association.',
          examples: [null],
        }),
        operator: Type.String({
          description: 'A string representing the operator used in the filter branch.',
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

export const PublicApprovalStageRuleSchema = Type.Object(
  {
    approvalComment: Type.Optional(
      Type.String({
        description:
          'A string that allows for an optional comment or note regarding the approval process.',
        examples: [null],
      }),
    ),
    approvalMode: Type.Union([Type.Literal('ALL'), Type.Literal('ANY')], {
      description:
        "Specifies the mode of approval required. It can be either 'ALL', meaning all approvers must approve, or 'ANY', meaning any one approver can approve. It is a string.",
      examples: [null],
    }),
    approverUserIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of user IDs representing the users who are designated as approvers for this stage. Each user ID is a string.',
      examples: [null],
    }),
    conditionalApprovalFilterBranch: Type.Optional(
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
            'Defines the conditions under which the approval is required. It can be one of several filter branch types, such as PublicOrFilterBranch or PublicAndFilterBranch, which determine the logical conditions for approval.',
          examples: [null],
        },
      ),
    ),
    pipelineStageId: Type.String({
      description:
        'The unique identifier for the pipeline stage that this approval rule applies to. It is a string.',
      examples: [null],
    }),
  },
  { ref: 'PublicApprovalStageRule', examples: [null] },
)

export type PublicApprovalStageRule = Static<typeof PublicApprovalStageRuleSchema>

export const PublicApprovalStageRuleRequestSchema = Type.Object(
  {
    approvalComment: Type.Optional(
      Type.String({
        description: 'A string that allows an optional comment to be added to the approval rule.',
        examples: [null],
      }),
    ),
    approvalMode: Type.Union([Type.Literal('ALL'), Type.Literal('ANY')], {
      description:
        "Specifies the mode of approval required. It can be either 'ALL', meaning all specified users must approve, or 'ANY', meaning any one of the specified users can approve.",
      examples: [null],
    }),
    approverUserIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of user IDs representing the users who are authorized to approve the stage transition. Each ID is a string.',
      examples: [null],
    }),
    conditionalApprovalFilterBranch: Type.Optional(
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
            'Defines conditional logic for the approval process using a filter branch. It can be one of several types, such as PublicOrFilterBranch or PublicAndFilterBranch, to specify complex approval conditions.',
          examples: [null],
        },
      ),
    ),
    pipelineStageId: Type.String({
      description:
        'The unique identifier for the pipeline stage that the approval rule applies to. It is a string.',
      examples: [null],
    }),
  },
  { ref: 'PublicApprovalStageRuleRequest', examples: [null] },
)

export type PublicApprovalStageRuleRequest = Static<typeof PublicApprovalStageRuleRequestSchema>

export const PublicCreateApprovalRequestSchema = Type.Object(
  {
    objectId: Type.Integer({
      description:
        'The unique identifier of the object for which the approval request is being created. It is an integer formatted as int64.',
      examples: [null],
    }),
  },
  { ref: 'PublicCreateApprovalRequest', examples: [null] },
)

export type PublicCreateApprovalRequest = Static<typeof PublicCreateApprovalRequestSchema>

export const PublicSequenceValidationRuleSchema = Type.Object(
  {
    enabledForAllStages: Type.Boolean({
      description:
        'A boolean indicating whether the validation rule is enabled for all stages in the pipeline.',
      examples: [null],
    }),
    pipelineStageIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the specific pipeline stage IDs for which the validation rule is applicable.',
      examples: [null],
    }),
  },
  { ref: 'PublicSequenceValidationRule', examples: [null] },
)

export type PublicSequenceValidationRule = Static<typeof PublicSequenceValidationRuleSchema>

export const PublicObjectCreationRuleSchema = Type.Object(
  {
    pipelineStageIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the IDs of pipeline stages where objects can be created.',
      examples: [null],
    }),
  },
  { ref: 'PublicObjectCreationRule', examples: [null] },
)

export type PublicObjectCreationRule = Static<typeof PublicObjectCreationRuleSchema>

export const PublicGovernanceValidationRulesSchema = Type.Object(
  {
    noBackwardsMovementRule: PublicSequenceValidationRuleSchema,
    noSkippingStagesRule: PublicSequenceValidationRuleSchema,
    objectCreationRule: PublicObjectCreationRuleSchema,
  },
  { ref: 'PublicGovernanceValidationRules', examples: [null] },
)

export type PublicGovernanceValidationRules = Static<typeof PublicGovernanceValidationRulesSchema>

export const PublicObjectApprovalStatusSchema = Type.Object(
  {
    approvalId: Type.Optional(
      Type.String({
        description:
          'The unique identifier for the approval process instance associated with this object.',
        examples: [null],
      }),
    ),
    approvalStatus: Type.Union(
      [
        Type.Literal('APPROVED'),
        Type.Literal('NO_APPROVAL_NEEDED'),
        Type.Literal('NOT_APPLICABLE'),
        Type.Literal('PENDING'),
        Type.Literal('REJECTED'),
      ],
      {
        description:
          'The current approval status of the object. This indicates whether the object is approved, pending approval, or rejected.',
        examples: [null],
      },
    ),
    createdAt: Type.String({
      format: 'date-time',
      description:
        'The date and time when this approval status record was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for this approval status object.',
      examples: [null],
    }),
    objectId: Type.String({
      description: 'The unique identifier of the object whose approval status is being tracked.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description:
        'The type identifier of the object, indicating what kind of object is being approved.',
      examples: [null],
    }),
    pipelineId: Type.String({
      description: 'The unique identifier of the pipeline in which the object is located.',
      examples: [null],
    }),
    pipelineStageId: Type.String({
      description:
        'The unique identifier of the pipeline stage where the object currently resides.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description:
        'The date and time when this approval status record was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicObjectApprovalStatus', examples: [null] },
)

export type PublicObjectApprovalStatus = Static<typeof PublicObjectApprovalStatusSchema>

export const PublicPipelineRulesSchema = Type.Object(
  {
    approvalStage: Type.Optional(PublicApprovalStageRuleSchema),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the pipeline rule was created.',
      examples: [null],
    }),
    governanceValidationRules: PublicGovernanceValidationRulesSchema,
    id: Type.String({
      description: 'The unique identifier for the pipeline rule.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description: 'The identifier for the type of object the pipeline rule is associated with.',
      examples: [null],
    }),
    pipelineId: Type.String({
      description: 'The unique identifier for the pipeline to which the rule applies.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the pipeline rule was last updated.',
      examples: [null],
    }),
  },
  { ref: 'PublicPipelineRules', examples: [null] },
)

export type PublicPipelineRules = Static<typeof PublicPipelineRulesSchema>

export const PublicPipelineRulesPatchRequestSchema = Type.Object(
  {
    approvalStage: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'A rule that defines the approval process for a specific pipeline stage. It is defined using the PublicApprovalStageRuleRequest schema.',
          examples: [null],
        },
      ),
    ),
    noBackwardsMovementRule: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'A rule that prevents moving backwards in the pipeline stages. It is defined using the PublicSequenceValidationRule schema.',
          examples: [null],
        },
      ),
    ),
    noSkippingStagesRule: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'A rule that prevents skipping stages in the pipeline. It is defined using the PublicSequenceValidationRule schema.',
          examples: [null],
        },
      ),
    ),
    objectCreationRule: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'A rule that specifies conditions for object creation within the pipeline. It is defined using the PublicObjectCreationRule schema.',
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'PublicPipelineRulesPatchRequest', examples: [null] },
)

export type PublicPipelineRulesPatchRequest = Static<typeof PublicPipelineRulesPatchRequestSchema>

export const PublicPipelineRulesUpdateRequestSchema = Type.Object(
  {
    approvalStage: Type.Optional(PublicApprovalStageRuleRequestSchema),
    governanceValidationRules: PublicGovernanceValidationRulesSchema,
  },
  { ref: 'PublicPipelineRulesUpdateRequest', examples: [null] },
)

export type PublicPipelineRulesUpdateRequest = Static<typeof PublicPipelineRulesUpdateRequestSchema>

export const PublicStagePermissionSchema = Type.Object(
  {
    label: Type.String({
      description:
        "A descriptive label for the stage, used for display purposes. It is a string that helps identify the stage's purpose or function.",
      examples: [null],
    }),
    permissionMode: Type.Union([Type.Literal('OPEN'), Type.Literal('RESTRICTED')], {
      description:
        "Defines the mode of permission for the stage. It is a string that can be either 'OPEN' or 'RESTRICTED', indicating whether the stage is accessible to all users or restricted to certain users or teams.",
      examples: [null],
    }),
    pipelineStageId: Type.String({
      description:
        'The unique identifier for the pipeline stage. It is a string that distinguishes this stage from others within the pipeline.',
      examples: [null],
    }),
    superAdmin: Type.Boolean({
      description:
        'A boolean value indicating whether super administrators have access to this stage. If true, super admins can access the stage regardless of other permissions.',
      examples: [null],
    }),
    teamIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the IDs of teams that have access to this stage. This property is used to specify which teams are allowed to interact with the stage.',
      examples: [null],
    }),
    userIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the IDs of individual users who have access to this stage. This property allows for specifying user-level access control.',
      examples: [null],
    }),
  },
  { ref: 'PublicStagePermission', examples: [null] },
)

export type PublicStagePermission = Static<typeof PublicStagePermissionSchema>

export const PublicPipelineStagePermissionsSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when these permissions were created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for this set of pipeline stage permissions.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description: 'The identifier for the type of object associated with these permissions.',
      examples: [null],
    }),
    pipelineId: Type.String({
      description: 'The unique identifier for the pipeline to which these stage permissions apply.',
      examples: [null],
    }),
    stages: Type.Array(PublicStagePermissionSchema, {
      description:
        'An array of stage permissions, each defining access rules for a specific stage within the pipeline.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description:
        'The date and time when these permissions were last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicPipelineStagePermissions', examples: [null] },
)

export type PublicPipelineStagePermissions = Static<typeof PublicPipelineStagePermissionsSchema>

export const PublicStagePermissionRequestSchema = Type.Object(
  {
    permissionMode: Type.Union([Type.Literal('OPEN'), Type.Literal('RESTRICTED')], {
      description:
        "The mode of permission for the stage. It is a string that can be either 'OPEN' or 'RESTRICTED', indicating the level of access allowed.",
      examples: [null],
    }),
    pipelineStageId: Type.String({
      description:
        'The unique identifier for the pipeline stage. It is a string that specifies which stage the permissions apply to.',
      examples: [null],
    }),
    superAdmin: Type.Boolean({
      description:
        'A boolean indicating whether super admin users have permission to edit the stage.',
      examples: [null],
    }),
    teamIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the IDs of teams that have permission to edit the stage.',
      examples: [null],
    }),
    userIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the IDs of individual users who have permission to edit the stage.',
      examples: [null],
    }),
  },
  { ref: 'PublicStagePermissionRequest', examples: [null] },
)

export type PublicStagePermissionRequest = Static<typeof PublicStagePermissionRequestSchema>

export const PublicPipelineStagePermissionsUpdateRequestSchema = Type.Object(
  {
    stages: Type.Array(PublicStagePermissionRequestSchema, {
      description:
        'An array of stage permission requests, each defined by the PublicStagePermissionRequest schema. This property specifies the permissions to be updated for each stage in the pipeline.',
      examples: [null],
    }),
  },
  { ref: 'PublicPipelineStagePermissionsUpdateRequest', examples: [null] },
)

export type PublicPipelineStagePermissionsUpdateRequest = Static<
  typeof PublicPipelineStagePermissionsUpdateRequestSchema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.pipelines.approval.read': '',
        'crm.pipelines.governance.read': '',
        'crm.pipelines.governance.write': '',
        'crm.pipelines.stage_permissions.read': '',
        'crm.pipelines.stage_permissions.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'crm.pipelines.approval.read': { portal: ['public', 'private'], developer: false },
    'crm.pipelines.governance.read': { portal: ['public', 'private'], developer: false },
    'crm.pipelines.governance.write': { portal: ['public', 'private'], developer: false },
    'crm.pipelines.stage_permissions.read': { portal: ['public', 'private'], developer: false },
    'crm.pipelines.stage_permissions.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
