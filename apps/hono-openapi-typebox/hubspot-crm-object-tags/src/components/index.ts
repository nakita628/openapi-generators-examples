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

export const PublicNumOccurrencesRefineBySchema = Type.Object(
  {
    maxOccurrences: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the maximum number of occurrences allowed for the refinement.',
        examples: [null],
      }),
    ),
    minOccurrences: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the minimum number of occurrences required for the refinement.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('NUM_OCCURRENCES', {
        description:
          "A string that specifies the type of refinement. The default value is 'NUM_OCCURRENCES'.",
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
      description: 'A string representing the specific set type used for refining occurrences.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('SET_OCCURRENCES', {
        description:
          "A string that specifies the type of refinement. The default value is 'SET_OCCURRENCES'.",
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
      description:
        'An integer specifying the magnitude of the time offset in the specified time unit.',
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
      description: 'A string that specifies the type of comparison to be made with the timestamp.',
      examples: [null],
    }),
    timeOffset: PublicTimeOffsetSchema,
    type: Type.Optional(
      Type.Literal('RELATIVE_COMPARATIVE', {
        description:
          "A string that indicates the type of refinement, which is 'RELATIVE_COMPARATIVE' by default.",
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
      description: 'A string that defines the type of range for the timestamp refinement.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('RELATIVE_RANGED', {
        description:
          "A string that specifies the type of refine operation. The default value is 'RELATIVE_RANGED'.",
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
      description: 'A string representing the comparison operation to be performed.',
      examples: [null],
    }),
    timestamp: Type.Integer({
      description:
        'An integer representing the specific timestamp for comparison, formatted as an int64.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('ABSOLUTE_COMPARATIVE', {
        description:
          "A string indicating the type of refinement, which is 'ABSOLUTE_COMPARATIVE' by default.",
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
        'An integer representing the lower boundary of the timestamp range, specified in Unix time format.',
      examples: [null],
    }),
    rangeType: Type.String({
      description: 'A string that specifies the type of range being used.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('ABSOLUTE_RANGED', {
        description:
          "A string indicating the type of refine by operation. The default value is 'ABSOLUTE_RANGED'.",
        examples: [null],
        default: 'ABSOLUTE_RANGED',
      }),
    ),
    upperTimestamp: Type.Integer({
      description:
        'An integer representing the upper boundary of the timestamp range, specified in Unix time format.',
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
          "A string that specifies the type of refinement. The default and only valid value is 'ALL_HISTORY'.",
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
        description: 'A string indicating the type of time reference used.',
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
      description: 'A string representing the identifier of the timezone.',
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
      Type.Integer({ description: 'An integer representing the current hour.', examples: [null] }),
    ),
    millisecond: Type.Optional(
      Type.Integer({
        description: 'An integer representing the current millisecond.',
        examples: [null],
      }),
    ),
    minute: Type.Optional(
      Type.Integer({
        description: 'An integer representing the current minute.',
        examples: [null],
      }),
    ),
    referenceType: Type.Optional(
      Type.Literal('NOW', {
        description: "A string indicating the type of reference, which is always 'NOW'.",
        examples: [null],
        default: 'NOW',
      }),
    ),
    second: Type.Optional(
      Type.Integer({
        description: 'An integer representing the current second.',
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
        description:
          "A string indicating the type of reference, which is always 'TODAY' for this component.",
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
          "A string indicating the day of the week. Valid values include 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', and 'SUNDAY'.",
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
    month: Type.Integer({
      description: 'An integer representing the month of the fiscal quarter.',
      examples: [null],
    }),
    referenceType: Type.Optional(
      Type.Literal('FISCAL_QUARTER', {
        description:
          "A string that specifies the type of reference, defaulting to 'FISCAL_QUARTER'.",
        examples: [null],
        default: 'FISCAL_QUARTER',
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
        description:
          "A string indicating the type of reference, which is 'FISCAL_YEAR' for this component.",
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
      Type.Literal('YEAR', {
        description: "A string that specifies the type of reference, which is 'YEAR' by default.",
        examples: [null],
        default: 'YEAR',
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
        description: "A string indicating the type of reference, which is 'QUARTER' by default.",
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
        description: "A string indicating the type of reference, which defaults to 'MONTH'.",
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
        description: 'An integer representing the number of days in the time offset.',
        examples: [null],
      }),
    ),
    hours: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of hours in the time offset.',
        examples: [null],
      }),
    ),
    milliseconds: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of milliseconds in the time offset.',
        examples: [null],
      }),
    ),
    minutes: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of minutes in the time offset.',
        examples: [null],
      }),
    ),
    months: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of months in the time offset.',
        examples: [null],
      }),
    ),
    quarters: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of quarters in the time offset.',
        examples: [null],
      }),
    ),
    seconds: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of seconds in the time offset.',
        examples: [null],
      }),
    ),
    weeks: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of weeks in the time offset.',
        examples: [null],
      }),
    ),
    years: Type.Optional(
      Type.Integer({
        description: 'An integer representing the number of years in the time offset.',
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
          "An object that defines the reference point for the indexed time. It can be one of several types such as 'NOW', 'TODAY', 'WEEK', 'FISCAL_QUARTER', 'FISCAL_YEAR', 'YEAR', 'QUARTER', or 'MONTH'.",
        examples: [null],
      },
    ),
    offset: Type.Optional(PublicIndexOffsetSchema),
    timeType: Type.Optional(
      Type.Literal('INDEXED', {
        description:
          "A string indicating the type of time point, which is 'INDEXED' for this component.",
        examples: [null],
        default: 'INDEXED',
      }),
    ),
    timezoneSource: Type.Optional(
      Type.String({
        description: 'A string specifying the source of the timezone information.',
        examples: [null],
      }),
    ),
    zoneId: Type.String({
      description: 'A string representing the identifier for the time zone.',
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
        'A string indicating the property within the CRM object that is being referenced for time operations.',
      examples: [null],
    }),
    referenceType: Type.String({
      description: 'A string defining the type of reference being used.',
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
        description: 'A string specifying the source of the timezone information.',
        examples: [null],
      }),
    ),
    zoneId: Type.String({
      description: 'A string representing the identifier for the timezone.',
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
        description: 'A string describing the behavior of the endpoint.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description: 'A boolean indicating whether to include objects that have no value set.',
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
      description: 'A string representing the operator used in the operation.',
      examples: [null],
    }),
    propertyParser: Type.Optional(
      Type.String({
        description: 'A string indicating the parser used for the property.',
        examples: [null],
      }),
    ),
    timePoint: Type.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        description:
          'An object representing the specific time point, which can be a date point, indexed time point, or property-referenced time.',
        examples: [null],
      },
    ),
    type: Type.String({
      description: 'A string indicating the type of the operation.',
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
        'A boolean indicating whether to include objects that have no value set for the specified property.',
      examples: [null],
    }),
    lowerBoundEndpointBehavior: Type.Optional(
      Type.String({
        description: 'A string specifying the behavior at the lower endpoint of the time range.',
        examples: [null],
      }),
    ),
    lowerBoundTimePoint: Type.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        description:
          'Defines the lower bound of the time range, which can be a date point, indexed time point, or property-referenced time.',
        examples: [null],
      },
    ),
    operationType: Type.String({
      description: 'A string representing the type of operation being performed.',
      examples: [null],
    }),
    operator: Type.String({
      description: 'A string representing the operator used in the time-ranged operation.',
      examples: [null],
    }),
    propertyParser: Type.Optional(
      Type.String({
        description: 'A string indicating the parser used for the property in the operation.',
        examples: [null],
      }),
    ),
    type: Type.Optional(
      Type.Literal('TIME_RANGED', {
        description: "A string indicating the type of operation, defaulting to 'TIME_RANGED'.",
        examples: [null],
        default: 'TIME_RANGED',
      }),
    ),
    upperBoundEndpointBehavior: Type.Optional(
      Type.String({
        description: 'A string specifying the behavior at the upper endpoint of the time range.',
        examples: [null],
      }),
    ),
    upperBoundTimePoint: Type.Union(
      [PublicDatePointSchema, PublicIndexedTimePointSchema, PublicPropertyReferencedTimeSchema],
      {
        description:
          'Defines the upper bound of the time range, which can be a date point, indexed time point, or property-referenced time.',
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
        'A boolean indicating whether objects with no value set for the property should be included in the operation.',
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
      description: 'A string representing the operator used in the boolean operation.',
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
        'A boolean indicating whether objects with no value set for the property should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('NUMBER', {
        description:
          "A string that specifies the type of operation. The default value is 'NUMBER'.",
        examples: [null],
        default: 'NUMBER',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the numeric operation.',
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
        description: "A string indicating the type of operation, defaulting to 'STRING'.",
        examples: [null],
        default: 'STRING',
      }),
    ),
    operator: Type.String({
      description: 'A string specifying the operator used in the operation.',
      examples: [null],
    }),
    value: Type.String({
      description: 'A string representing the value associated with the operation.',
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
          "A string representing the type of operation. The default and only valid value is 'DATETIME'.",
        examples: [null],
        default: 'DATETIME',
      }),
    ),
    operator: Type.String({
      description:
        'A string indicating the operator used in the operation. The specific operators are not detailed in the spec.',
      examples: [null],
    }),
    requiresTimeZoneConversion: Type.Boolean({
      description:
        'A boolean indicating whether the operation requires conversion based on time zones.',
      examples: [null],
    }),
    timestamp: Type.Integer({
      description:
        'An integer representing the timestamp for the operation, formatted as an int64.',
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
        'A boolean indicating whether to include objects that have no value set for the date property.',
      examples: [null],
    }),
    lowerBound: Type.Integer({
      description:
        'An integer representing the lower bound of the date range, in Unix timestamp format (int64).',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('RANGED_DATE', {
        description:
          "A string indicating the type of operation, which is 'RANGED_DATE' by default.",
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
        'An integer representing the upper bound of the date range, in Unix timestamp format (int64).',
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
          'A string that provides a default value for comparison if the property value is not set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set for the property should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('COMPARATIVE_PROPERTY_UPDATED', {
        description:
          "A string that indicates the type of operation being performed. It defaults to 'COMPARATIVE_STRING'.",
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
      description: 'A string representing the name of the property to be compared.',
      examples: [null],
    }),
    defaultComparisonValue: Type.Optional(
      Type.String({
        description:
          'A string specifying the default value to use for comparison if the comparison property is not set.',
        examples: [null],
      }),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects without a set value for the property should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('COMPARATIVE_DATE', {
        description:
          "A string indicating the type of operation, which is always 'COMPARATIVE_DATE'.",
        examples: [null],
        default: 'COMPARATIVE_DATE',
      }),
    ),
    operator: Type.String({
      description: 'A string that specifies the comparison operator used in the operation.',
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
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    numberOfDays: Type.Integer({
      description: 'An integer specifying the number of days for the rolling date range.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('ROLLING_DATE_RANGE', {
        description:
          "A string indicating the type of operation, which is 'ROLLING_DATE_RANGE' for this component.",
        examples: [null],
        default: 'ROLLING_DATE_RANGE',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the date range operation.',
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
        'An integer specifying the number of days over which the rolling update operation applies.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('ROLLING_PROPERTY_UPDATED', {
        description:
          "A string indicating the type of operation, which is 'ROLLING_PROPERTY_UPDATED' for this component.",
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
        'A boolean indicating whether to include objects that have no value set for the enumeration property.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('ENUMERATION', {
        description:
          "A string indicating the type of operation, which is 'ENUMERATION' by default.",
        examples: [null],
        default: 'ENUMERATION',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator to be used in the enumeration operation.',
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

export const PublicAllPropertyTypesOperationSchema = Type.Object(
  {
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('ALL_PROPERTY', {
        description:
          "A string indicating the type of operation. It is expected to be 'ALL_PROPERTY_TYPES'.",
        examples: [null],
        default: 'ALL_PROPERTY',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the operation.',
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
        'A boolean indicating whether to include objects that do not have a value set for the property.',
      examples: [null],
    }),
    lowerBound: Type.Integer({
      description: 'An integer specifying the lower bound of the range, in int64 format.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('NUMBER_RANGED', {
        description:
          "A string that indicates the type of operation. The default value is 'RANGED_NUMBER'.",
        examples: [null],
        default: 'NUMBER_RANGED',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the operation.',
      examples: [null],
    }),
    upperBound: Type.Integer({
      description: 'An integer specifying the upper bound of the range, in int64 format.',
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
        'A boolean indicating whether objects without a value set should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('MULTISTRING', {
        description:
          "A string that specifies the type of operation. The default value is 'MULTISTRING'.",
        examples: [null],
        default: 'MULTISTRING',
      }),
    ),
    operator: Type.String({
      description: 'A string that defines the operator used in the operation.',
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
        'A boolean indicating whether objects with no value set should be included in the operation.',
      examples: [null],
    }),
    month: Type.String({
      description: 'A string representing the month component of the date.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('DATE', {
        description:
          "A string that specifies the type of operation. The default and only valid value is 'DATE'.",
        examples: [null],
        default: 'DATE',
      }),
    ),
    operator: Type.String({
      description:
        'A string representing the operator used in the date operation. The specific operators are not detailed in the spec.',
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
            "A string specifying the start month of the fiscal year. Valid values include 'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', and 'DECEMBER'.",
          examples: [null],
        },
      ),
    ),
    includeObjectsWithNoValueSet: Type.Boolean({
      description:
        'A boolean indicating whether objects without a set value should be included in the operation.',
      examples: [null],
    }),
    operationType: Type.Optional(
      Type.Literal('CALENDAR_DATE', {
        description:
          "A string that specifies the type of operation. The default and only valid value is 'CALENDAR_DATE'.",
        examples: [null],
        default: 'CALENDAR_DATE',
      }),
    ),
    operator: Type.String({
      description:
        'A string representing the operator used in the operation. The specific operators available are not detailed in the specification.',
      examples: [null],
    }),
    timeUnit: Type.String({
      description:
        'A string representing the unit of time involved in the operation. The specific time units available are not detailed in the specification.',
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
        description:
          'A boolean indicating whether the fiscal year should be used in the operation.',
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
          'A string providing a default value for comparison if the property being compared has no value.',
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
        description:
          "A string indicating the type of operation, which is 'COMPARATIVE_STRING' for this component.",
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
        description: "A string indicating the type of filter, which is 'PROPERTY' by default.",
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
          'Defines the operation to be performed on the property for filtering. This can be one of several operation types, such as boolean, number, string, date, and more, depending on the schema referenced.',
        examples: [null],
      },
    ),
    property: Type.String({
      description: 'The name of the property to filter by, represented as a string.',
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
      description: 'A string indicating the category of the association.',
      examples: [null],
    }),
    associationTypeId: Type.Integer({
      description: 'An integer representing the unique identifier for the type of association.',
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
          'An object used to refine the filter by combining multiple criteria. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
        examples: [null],
      },
    ),
    filterType: Type.Optional(
      Type.Literal('ASSOCIATION', {
        description: "A string indicating the type of filter. Defaults to 'ASSOCIATION'.",
        examples: [null],
        default: 'ASSOCIATION',
      }),
    ),
    listId: Type.String({
      description: 'A string representing the unique identifier of the list to filter.',
      examples: [null],
    }),
    operator: Type.String({
      description: 'A string representing the operator used in the filter.',
      examples: [null],
    }),
    toObjectType: Type.Optional(
      Type.String({
        description: 'A string representing the type of object that the association points to.',
        examples: [null],
      }),
    ),
    toObjectTypeId: Type.Optional(
      Type.String({
        description:
          'A string representing the type ID of the object that the association points to.',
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
            'An optional refinement criterion used to coalesce data. It can be one of several predefined schemas, such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
          examples: [null],
        },
      ),
    ),
    enableTracking: Type.Optional(
      Type.Boolean({
        description:
          'A boolean indicating whether tracking is enabled for the page view analytics.',
        examples: [null],
      }),
    ),
    filterType: Type.Optional(
      Type.Literal('PAGE_VIEW', {
        description:
          "A string that specifies the type of filter being applied. For this component, it defaults to 'PAGE_VIEW'.",
        examples: [null],
        default: 'PAGE_VIEW',
      }),
    ),
    operator: Type.String({
      description:
        'A string representing the operator used in the filter. This determines how the filter criteria are applied.',
      examples: [null],
    }),
    pageUrl: Type.String({
      description:
        'A string representing the URL of the page for which analytics data is being filtered.',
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
            'An optional refinement criterion used to prune data. Similar to coalescingRefineBy, it can be one of several predefined schemas.',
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
            'An optional parameter that allows further refinement of the filter by combining multiple conditions. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
          examples: [null],
        },
      ),
    ),
    ctaName: Type.String({
      description: 'A string representing the name of the Call-to-Action (CTA) to be filtered.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('CTA', {
        description:
          "A string that specifies the type of filter being used. The default value is 'CTA'.",
        examples: [null],
        default: 'CTA',
      }),
    ),
    operator: Type.String({
      description: 'A string that defines the operation to be performed by the filter.',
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
            'An optional parameter that allows further refinement of the filter by excluding certain conditions. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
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
            'An optional refinement criterion that can be one of several types, such as occurrences or timestamp-based refinements.',
          examples: [null],
        },
      ),
    ),
    eventId: Type.String({
      description: 'A string representing the unique identifier for the event being filtered.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('EVENT', {
        description: "A string indicating the type of filter. The default value is 'EVENT'.",
        examples: [null],
        default: 'EVENT',
      }),
    ),
    operator: Type.String({
      description: 'A string representing the operator used in the filter.',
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
            'An optional refinement criterion used to narrow down the filter results, similar to coalescingRefineBy, with options like occurrences or timestamp-based refinements.',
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
            'An object used to refine the filter by combining multiple criteria, such as occurrences or timestamps.',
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
        "A string that determines the operation to be performed. Valid values include 'FILLED_OUT' and 'NOT_FILLED_OUT'.",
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
            'An object used to refine the filter by specific criteria, such as occurrences or timestamps.',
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
            'An optional refinement criterion that can be one of several types, such as occurrences or timestamp-based refinements.',
          examples: [null],
        },
      ),
    ),
    filterType: Type.Optional(
      Type.Literal('FORM_SUBMISSION_ON_PAGE', {
        description:
          "A string that specifies the type of filter. The default value is 'FORM_SUBMISSION_ON_PAGE'.",
        examples: [null],
        default: 'FORM_SUBMISSION_ON_PAGE',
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
        "A string that determines the operation to be applied. Valid values include 'FILLED_OUT' and 'NOT_FILLED_OUT'.",
      examples: [null],
    }),
    pageId: Type.String({
      description: 'A string representing the unique identifier of the page.',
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
            'An optional refinement criterion that can be one of several types, such as occurrences or timestamp-based refinements.',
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
          'An object that defines the operation to be performed on the property. The specific structure of this object can vary based on the type of operation being applied.',
        examples: [null],
      },
    ),
    property: Type.String({
      description: 'A string representing the property name associated with the event filter.',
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
      description: 'A string representing the unique identifier of the event type being filtered.',
      examples: [null],
    }),
    filterLines: Type.Array(PublicEventFilterMetadataSchema, {
      description:
        'An array of filter metadata objects that define the specific conditions or criteria for the event filter. Each item in the array is a reference to a PublicEventFilterMetadata schema.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('INTEGRATION_EVENT', {
        description:
          "A string that indicates the type of filter being applied. This property has a default value of 'INTEGRATION_EVENT'.",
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
      description:
        'An array of strings indicating the subscription statuses that are accepted in the filter.',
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
        description:
          'A string representing the type of subscription, which may be used to further refine the filter.',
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
        'An array of strings representing the opt-in states that are accepted for the filter.',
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
          "A string that specifies the type of filter. Default value is 'COMMUNICATION_SUBSCRIPTION'.",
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
          "A string representing the type of filter. The default value is 'SURVEY_MONKEY', and it must be 'SURVEY_MONKEY'.",
        examples: [null],
        default: 'SURVEY_MONKEY',
      }),
    ),
    operator: Type.String({
      description:
        'A string representing the operation to be applied in the filter. The specific operations available are not detailed in the spec.',
      examples: [null],
    }),
    surveyId: Type.String({
      description:
        'A string that specifies the unique identifier of the SurveyMonkey survey to be filtered.',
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
          "A string representing the type of filter, which is 'SURVEY_MONKEY_VALUE' for this component.",
        examples: [null],
        default: 'SURVEY_MONKEY_VALUE',
      }),
    ),
    operator: Type.String({
      description:
        'A string representing the operator used in the filter to compare survey response values.',
      examples: [null],
    }),
    surveyAnswerColId: Type.Optional(
      Type.String({
        description:
          'A string identifying the column of the survey answer that the filter evaluates.',
        examples: [null],
      }),
    ),
    surveyAnswerRowId: Type.Optional(
      Type.String({
        description: 'A string identifying the row of the survey answer that the filter evaluates.',
        examples: [null],
      }),
    ),
    surveyId: Type.String({
      description:
        'A string that uniquely identifies the SurveyMonkey survey to which the filter is applied.',
      examples: [null],
    }),
    surveyQuestion: Type.String({
      description:
        'A string representing the specific question within the survey that the filter targets.',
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
          'An object that defines the criteria for comparing survey response values. It can be one of several types, such as boolean, number, string, or date operations.',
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
      description: 'A string representing the operator used in the filter condition.',
      examples: [null],
    }),
    webinarId: Type.Optional(
      Type.String({
        description: 'A string that uniquely identifies the webinar being filtered.',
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
      description:
        'A string that uniquely identifies the application associated with the email event.',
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
        description: "A string indicating the type of filter. The default value is 'EMAIL_EVENT'.",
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
          "A string representing the operation type for the filter. Valid values include 'LINK_CLICKED', 'MARKED_SPAM', 'OPENED', 'OPENED_BUT_LINK_NOT_CLICKED', 'OPENED_BUT_NOT_REPLIED', 'REPLIED', 'UNSUBSCRIBED', 'BOUNCED', 'RECEIVED', 'RECEIVED_BUT_NOT_OPENED', 'SENT', 'SENT_BUT_LINK_NOT_CLICKED', and 'SENT_BUT_NOT_RECEIVED'.",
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
            'An object that allows further refinement of the filter based on various criteria such as occurrences or time points.',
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
          "A string indicating the type of filter, which is 'PRIVACY' for this component. It is a constant value used to identify the filter type.",
        examples: [null],
        default: 'PRIVACY',
      }),
    ),
    operator: Type.String({
      description:
        'A string specifying the operation or condition to be applied in the filter. The exact operations are not detailed in the specification.',
      examples: [null],
    }),
    privacyName: Type.String({
      description:
        'A string representing the name of the privacy setting or preference that the filter will apply to.',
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
      description: 'A string that specifies the ad network where the search is being conducted.',
      examples: [null],
    }),
    entityType: Type.String({
      description: 'A string that represents the type of entity being searched for in the ads.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('ADS_SEARCH', {
        description:
          "A string that specifies the type of filter being applied. The default value is 'ADS_SEARCH'.",
        examples: [null],
        default: 'ADS_SEARCH',
      }),
    ),
    operator: Type.String({
      description: 'A string that defines the operation or condition applied to the search terms.',
      examples: [null],
    }),
    searchTermType: Type.String({
      description: 'A string that indicates the type of search term being used in the filter.',
      examples: [null],
    }),
    searchTerms: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of strings containing the search terms used to filter the ads.',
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
          "A string that specifies the type of filter being applied. The default value is 'ADS_TIME'.",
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
          'An object that defines the criteria for refining the pruning of the filter. It can be one of several types, such as PublicNumOccurrencesRefineBy, PublicSetOccurrencesRefineBy, or various timestamp refine types.',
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
      description: 'The unique identifier for the list filter. It is a string value.',
      examples: [null],
    }),
    inListType: Type.String({
      description: 'The type of the list filter, represented as a string.',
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
        description: "A string that specifies the type of filter. The default value is 'IN_LIST'.",
        examples: [null],
        default: 'IN_LIST',
      }),
    ),
    listId: Type.String({
      description: 'A string representing the unique identifier of the list to filter against.',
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
            'An optional refinement criterion that can be one of several predefined schemas, used to combine multiple conditions for event filtering.',
          examples: [null],
        },
      ),
    ),
    eventTypeId: Type.Optional(
      Type.String({
        description:
          'A string representing the unique identifier for the type of event being filtered.',
        examples: [null],
      }),
    ),
    filterLines: Type.Array(PublicEventFilterMetadataSchema, {
      description:
        'An array of filter metadata objects, each defining a specific condition or set of conditions to apply to the event data.',
      examples: [null],
    }),
    filterType: Type.Optional(
      Type.Literal('UNIFIED_EVENTS', {
        description:
          "A string that specifies the type of filter being applied. The default value is 'UNIFIED_EVENTS'.",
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
            'An optional refinement criterion that can be one of several predefined schemas, used to narrow down the events based on specific conditions.',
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
        description: "A string representing the type of filter. The default value is 'CONSTANT'.",
        examples: [null],
        default: 'CONSTANT',
      }),
    ),
    shouldAccept: Type.Boolean({
      description:
        'A boolean indicating whether the filter should accept the criteria. If true, the criteria are accepted; if false, they are rejected.',
      examples: [null],
    }),
    source: Type.Optional(
      Type.String({
        description: 'A string providing the source of the filter. This property is optional.',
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
                "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description:
            'A string representing the unique identifier of the event type to which the filters apply.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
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
              "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
              'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
                'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('RESTRICTED', {
            description:
              "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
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
              "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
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
              'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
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
              "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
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
              "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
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
              "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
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
              'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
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
              'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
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
          description: 'An integer representing the unique identifier for the type of association.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description: 'A string representing the operator applied to the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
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
              'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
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
              'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the unique identifier for the object type being filtered.',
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('AND', {
            description:
              "A string indicating the type of filter branch. The default value is 'AND'.",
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
              'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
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
              'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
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
          description: 'A string that represents the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string that specifies the type of filter branch. The default value is 'OR'.",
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
              "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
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
              "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
                "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description:
            'A string representing the unique identifier of the event type to which the filters apply.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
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
              "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
              'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
                'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('RESTRICTED', {
            description:
              "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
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
              "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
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
              'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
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
          description: 'A string that represents the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string that specifies the type of filter branch. The default value is 'OR'.",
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
              "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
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
              "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
              "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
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
              "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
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
              "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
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
              'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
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
              'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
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
          description: 'An integer representing the unique identifier for the type of association.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description: 'A string representing the operator applied to the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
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
              'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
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
              'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the unique identifier for the object type being filtered.',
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('AND', {
            description:
              "A string indicating the type of filter branch. The default value is 'AND'.",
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
              'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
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
              'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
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
                "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description:
            'A string representing the unique identifier of the event type to which the filters apply.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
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
              "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
              'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
                'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('RESTRICTED', {
            description:
              "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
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
              "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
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
              'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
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
          description: 'A string that represents the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string that specifies the type of filter branch. The default value is 'OR'.",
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
              "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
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
              "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
              "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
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
              "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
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
              "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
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
          description: 'An integer representing the unique identifier for the type of association.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description: 'A string representing the operator applied to the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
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
              'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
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
              'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the unique identifier for the object type being filtered.',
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('AND', {
            description:
              "A string indicating the type of filter branch. The default value is 'AND'.",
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
              'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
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
              'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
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
              'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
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
              'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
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
                "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description:
            'A string representing the unique identifier of the event type to which the filters apply.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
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
              "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
              'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
                'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('RESTRICTED', {
            description:
              "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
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
              "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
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
              'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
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
          description: 'A string that represents the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string that specifies the type of filter branch. The default value is 'OR'.",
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
              "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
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
              "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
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
              'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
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
              'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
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
          description: 'An integer representing the unique identifier for the type of association.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description: 'A string representing the operator applied to the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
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
              'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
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
              'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the unique identifier for the object type being filtered.',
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('AND', {
            description:
              "A string indicating the type of filter branch. The default value is 'AND'.",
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
              'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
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
              'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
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
              "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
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
              "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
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
              "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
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
                "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description:
            'A string representing the unique identifier of the event type to which the filters apply.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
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
              "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
              'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
                'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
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
          description: 'A string that represents the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string that specifies the type of filter branch. The default value is 'OR'.",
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
              "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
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
              "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
              "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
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
              "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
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
              "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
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
              'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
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
              'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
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
          description: 'An integer representing the unique identifier for the type of association.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description: 'A string representing the operator applied to the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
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
              'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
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
              'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the unique identifier for the object type being filtered.',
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('AND', {
            description:
              "A string indicating the type of filter branch. The default value is 'AND'.",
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
              'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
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
              'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('RESTRICTED', {
            description:
              "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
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
              "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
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
              'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('RESTRICTED', {
            description:
              "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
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
              "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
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
              'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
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
          description: 'A string that represents the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string that specifies the type of filter branch. The default value is 'OR'.",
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
              "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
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
              "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
              "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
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
              "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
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
              "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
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
              'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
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
              'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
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
          description: 'An integer representing the unique identifier for the type of association.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description: 'A string representing the operator applied to the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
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
              'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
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
              'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the unique identifier for the object type being filtered.',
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('AND', {
            description:
              "A string indicating the type of filter branch. The default value is 'AND'.",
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
              'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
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
              'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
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
                "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description:
            'A string representing the unique identifier of the event type to which the filters apply.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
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
              "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
              'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
                'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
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
                "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
              examples: [null],
            },
          ),
        ),
        eventTypeId: Type.String({
          description:
            'A string representing the unique identifier of the event type to which the filters apply.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description:
            'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('UNIFIED_EVENTS', {
            description:
              "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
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
              "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
              'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
            examples: [null],
          },
        ),
        operator: Type.Union([Type.Literal('HAS_COMPLETED'), Type.Literal('HAS_NOT_COMPLETED')], {
          description:
            "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
                'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('RESTRICTED', {
            description:
              "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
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
              "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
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
              'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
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
          description: 'A string that represents the operator used within the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('OR', {
            description:
              "A string that specifies the type of filter branch. The default value is 'OR'.",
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
              "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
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
              "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
              "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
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
              "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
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
              "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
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
          description: 'A string representing the operator used within this filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('NOT_ALL', {
            description:
              "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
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
              'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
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
              'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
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
            description:
              "A string indicating the type of filter branch. The default value is 'AND'.",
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
              'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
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
              'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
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
          description: 'An integer representing the unique identifier for the type of association.',
          examples: [null],
        }),
        filterBranchOperator: Type.String({
          description: 'A string representing the operator applied to the filter branch.',
          examples: [null],
        }),
        filterBranchType: Type.Optional(
          Type.Literal('ASSOCIATION', {
            description:
              "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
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
              'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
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
              'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
            examples: [null],
          },
        ),
        objectTypeId: Type.String({
          description:
            'A string representing the unique identifier for the object type being filtered.',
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

export const PublicCrmObjectTagSchema = Type.Object(
  {
    color: Type.String({
      description: 'The color associated with the CRM object tag, represented as a string.',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the tag was created, in ISO 8601 format.',
      examples: [null],
    }),
    createdBy: Type.Optional(
      Type.Integer({
        description: 'An integer representing the ID of the user who created the tag.',
        examples: [null],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A string providing a description of the CRM object tag.',
        examples: [null],
      }),
    ),
    displayOrder: Type.Integer({
      description: 'An integer indicating the display order of the tag.',
      examples: [null],
    }),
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
          'A complex object defining the filter branch associated with the tag, which can include various filter types and branches.',
        examples: [null],
      },
    ),
    filterPipelineIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the pipeline IDs that this tag is associated with.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for the CRM object tag, represented as a string.',
      examples: [null],
    }),
    lastModifiedBy: Type.Optional(
      Type.Integer({
        description: 'An integer representing the ID of the user who last modified the tag.',
        examples: [null],
      }),
    ),
    name: Type.String({
      description: 'The name of the CRM object tag, represented as a string.',
      examples: [null],
    }),
    objectTypeId: Type.String({
      description:
        'The identifier for the type of object this tag is associated with, represented as a string.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the tag was last updated, in ISO 8601 format.',
      examples: [null],
    }),
  },
  { ref: 'PublicCrmObjectTag', examples: [null] },
)

export type PublicCrmObjectTag = Static<typeof PublicCrmObjectTagSchema>

export const CollectionResponsePublicCrmObjectTagNoPagingSchema = Type.Object(
  {
    results: Type.Array(PublicCrmObjectTagSchema, {
      description:
        'An array of CRM object tags. Each item in the array is a PublicCrmObjectTag object.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicCrmObjectTagNoPaging', examples: [null] },
)

export type CollectionResponsePublicCrmObjectTagNoPaging = Static<
  typeof CollectionResponsePublicCrmObjectTagNoPagingSchema
>

export const CreatePublicCrmObjectTagRequestSchema = Type.Object(
  {
    color: Type.String({
      description: 'The color associated with the CRM object tag. It is a string value.',
      examples: [null],
    }),
    description: Type.Optional(
      Type.String({
        description: 'A string providing additional information about the CRM object tag.',
        examples: [null],
      }),
    ),
    displayOrder: Type.Integer({
      description: 'An integer indicating the order in which the tag should be displayed.',
      examples: [null],
    }),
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
          'Defines the filter criteria for the CRM object tag. It can be one of several filter branch types.',
        examples: [null],
      },
    ),
    filterPipelineIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the IDs of the pipelines to which the tag applies.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the CRM object tag. It is a string value.',
      examples: [null],
    }),
  },
  { ref: 'CreatePublicCrmObjectTagRequest', examples: [null] },
)

export type CreatePublicCrmObjectTagRequest = Static<typeof CreatePublicCrmObjectTagRequestSchema>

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
            'Context about the error condition. It is an object where each key is a string and each value is an array of strings, providing additional information about the error.',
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
            'An object containing additional context about the error, with properties that are arrays of strings.',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A string that acts as a unique identifier for the error instance, useful for tracking and debugging.',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description:
          'An array of ErrorDetail objects, each providing additional information about specific issues related to the error.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'An object containing URLs that provide further information or actions related to the error.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description: 'A string containing a human-readable message describing the error.',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A string providing a more specific classification of the error within its category.',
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

export const PatchPublicCrmObjectTagRequestSchema = Type.Object(
  {
    color: Type.Object(
      {},
      {
        description: 'An object representing the new color for the CRM object tag.',
        examples: [null],
      },
    ),
    description: Type.Object(
      {},
      {
        description: 'An object representing the new description for the CRM object tag.',
        examples: [null],
      },
    ),
    filterBranch: Type.Object(
      {},
      {
        description: 'An object representing the new filter branch for the CRM object tag.',
        examples: [null],
      },
    ),
    filterPipelineIds: Type.Object(
      {},
      {
        description:
          'An object representing the new set of pipeline IDs associated with the CRM object tag.',
        examples: [null],
      },
    ),
    name: Type.Object(
      {},
      {
        description: 'An object representing the new name for the CRM object tag.',
        examples: [null],
      },
    ),
  },
  { ref: 'PatchPublicCrmObjectTagRequest', examples: [null] },
)

export type PatchPublicCrmObjectTagRequest = Static<typeof PatchPublicCrmObjectTagRequestSchema>

export const ReplacePublicCrmObjectTagRequestSchema = Type.Object(
  {
    color: Type.String({
      description: 'A string specifying the color associated with the CRM object tag.',
      examples: [null],
    }),
    description: Type.Optional(
      Type.String({
        description: 'A string providing a description of the CRM object tag.',
        examples: [null],
      }),
    ),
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
          'An object that defines the filter branch for the CRM object tag. It can be one of several filter branch types, such as PublicOrFilterBranch or PublicAndFilterBranch.',
        examples: [null],
      },
    ),
    filterPipelineIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the IDs of the pipelines to which the CRM object tag is applicable.',
      examples: [null],
    }),
    name: Type.String({
      description: 'A string representing the name of the CRM object tag.',
      examples: [null],
    }),
  },
  { ref: 'ReplacePublicCrmObjectTagRequest', examples: [null] },
)

export type ReplacePublicCrmObjectTagRequest = Static<typeof ReplacePublicCrmObjectTagRequestSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'crm.object_tags.read': '' },
    },
  },
  'x-hubspot-app-availability': {
    'crm.object_tags.read': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
