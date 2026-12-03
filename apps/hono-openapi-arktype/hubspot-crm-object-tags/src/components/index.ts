import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const PublicNumOccurrencesRefineBySchema = type({
  'maxOccurrences?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the maximum number of occurrences allowed for the refinement.',
  ),
  'minOccurrences?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the minimum number of occurrences required for the refinement.',
  ),
  type: type("'NUM_OCCURRENCES'").describe(
    "A string that specifies the type of refinement. The default value is 'NUM_OCCURRENCES'.",
  ),
})
  .describe(
    'Represents a refinement criterion based on the number of occurrences, used in filtering operations within the ListAppService API. This component is typically used to specify the minimum and maximum number of times an event or condition should occur.',
  )
  .configure({ ref: 'PublicNumOccurrencesRefineBy' })

export type PublicNumOccurrencesRefineBy = typeof PublicNumOccurrencesRefineBySchema.infer

export const PublicSetOccurrencesRefineBySchema = type({
  setType: type('string').describe(
    'A string representing the specific set type used for refining occurrences.',
  ),
  type: type("'SET_OCCURRENCES'").describe(
    "A string that specifies the type of refinement. The default value is 'SET_OCCURRENCES'.",
  ),
})
  .describe(
    'Represents a refinement criterion for filtering based on a set number of occurrences. This component is used within filter operations to specify how occurrences should be refined.',
  )
  .configure({ ref: 'PublicSetOccurrencesRefineBy' })

export type PublicSetOccurrencesRefineBy = typeof PublicSetOccurrencesRefineBySchema.infer

export const PublicTimeOffsetSchema = type({
  amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer specifying the magnitude of the time offset in the specified time unit.'),
  offsetDirection: type('string').describe(
    "A string indicating the direction of the time offset. Valid values are 'BEFORE' and 'AFTER'.",
  ),
  timeUnit: type('string').describe(
    "A string representing the unit of time for the offset, such as 'DAYS', 'HOURS', 'MINUTES', etc.",
  ),
})
  .describe(
    'The PublicTimeOffset component represents a time offset used in various operations within the API. It is used to specify a direction, unit, and amount of time to offset, typically in contexts where relative time calculations are needed.',
  )
  .configure({ ref: 'PublicTimeOffset' })

export type PublicTimeOffset = typeof PublicTimeOffsetSchema.infer

export const PublicRelativeComparativeTimestampRefineBySchema = type({
  comparison: type('string').describe(
    'A string that specifies the type of comparison to be made with the timestamp.',
  ),
  timeOffset: PublicTimeOffsetSchema,
  type: type("'RELATIVE_COMPARATIVE'").describe(
    "A string that indicates the type of refinement, which is 'RELATIVE_COMPARATIVE' by default.",
  ),
})
  .describe(
    'Represents a refinement criterion for timestamp-based filters in a relative comparative manner. This component is used to specify conditions for filtering data based on relative time comparisons.',
  )
  .configure({ ref: 'PublicRelativeComparativeTimestampRefineBy' })

export type PublicRelativeComparativeTimestampRefineBy =
  typeof PublicRelativeComparativeTimestampRefineBySchema.infer

export const PublicRelativeRangedTimestampRefineBySchema = type({
  lowerBoundOffset: PublicTimeOffsetSchema,
  rangeType: type('string').describe(
    'A string that defines the type of range for the timestamp refinement.',
  ),
  type: type("'RELATIVE_RANGED'").describe(
    "A string that specifies the type of refine operation. The default value is 'RELATIVE_RANGED'.",
  ),
  upperBoundOffset: PublicTimeOffsetSchema,
})
  .describe(
    'Represents a refinement filter for timestamp-based criteria within a relative range. It is used in scenarios where filtering by a time range relative to the current time is necessary.',
  )
  .configure({ ref: 'PublicRelativeRangedTimestampRefineBy' })

export type PublicRelativeRangedTimestampRefineBy =
  typeof PublicRelativeRangedTimestampRefineBySchema.infer

export const PublicAbsoluteComparativeTimestampRefineBySchema = type({
  comparison: type('string').describe(
    'A string representing the comparison operation to be performed.',
  ),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the specific timestamp for comparison, formatted as an int64.',
    ),
  type: type("'ABSOLUTE_COMPARATIVE'").describe(
    "A string indicating the type of refinement, which is 'ABSOLUTE_COMPARATIVE' by default.",
  ),
})
  .describe(
    "The PublicAbsoluteComparativeTimestampRefineBy component is used to refine timestamp-based filters in HubSpot's ListAppService API. It specifies an absolute timestamp and a comparison type to filter data based on specific time criteria.",
  )
  .configure({ ref: 'PublicAbsoluteComparativeTimestampRefineBy' })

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
      'An integer representing the lower boundary of the timestamp range, specified in Unix time format.',
    ),
  rangeType: type('string').describe('A string that specifies the type of range being used.'),
  type: type("'ABSOLUTE_RANGED'").describe(
    "A string indicating the type of refine by operation. The default value is 'ABSOLUTE_RANGED'.",
  ),
  upperTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the upper boundary of the timestamp range, specified in Unix time format.',
    ),
})
  .describe(
    'The PublicAbsoluteRangedTimestampRefineBy component is used to define a filter based on an absolute time range. It specifies a fixed lower and upper timestamp to refine results in API requests, particularly for filtering data within a specific time period.',
  )
  .configure({ ref: 'PublicAbsoluteRangedTimestampRefineBy' })

export type PublicAbsoluteRangedTimestampRefineBy =
  typeof PublicAbsoluteRangedTimestampRefineBySchema.infer

export const PublicAllHistoryRefineBySchema = type({
  type: type("'ALL_HISTORY'").describe(
    "A string that specifies the type of refinement. The default and only valid value is 'ALL_HISTORY'.",
  ),
})
  .describe(
    'The PublicAllHistoryRefineBy component is used to specify a refinement criterion that considers all historical data. It is typically used within filter operations to ensure that all past occurrences are taken into account.',
  )
  .configure({ ref: 'PublicAllHistoryRefineBy' })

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
  timeType: type("'DATE'").describe('A string indicating the type of time reference used.'),
  'timezoneSource?': type('string').describe(
    'A string specifying the source of the timezone information.',
  ),
  year: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the year component of the date.',
  ),
  zoneId: type('string').describe('A string representing the identifier of the timezone.'),
})
  .describe(
    'The PublicDatePoint component represents a specific point in time, defined by various time-related properties. It is used within the API to specify or reference exact dates and times, potentially for operations that require precise time points.',
  )
  .configure({ ref: 'PublicDatePoint' })

export type PublicDatePoint = typeof PublicDatePointSchema.infer

export const PublicNowReferenceSchema = type({
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the current hour.',
  ),
  'millisecond?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the current millisecond.',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the current minute.',
  ),
  referenceType: type("'NOW'").describe(
    "A string indicating the type of reference, which is always 'NOW'.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the current second.',
  ),
})
  .describe(
    'The PublicNowReference component represents a reference to the current time, used within the API to specify or manipulate time-related data. It is utilized in scenarios where the current time is needed as a reference point, such as in time-based operations or calculations.',
  )
  .configure({ ref: 'PublicNowReference' })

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
    "A string indicating the type of reference, which is always 'TODAY' for this component.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
})
  .describe(
    "Represents a reference to the current day, used in time-related operations within the API. This component is typically utilized when specifying or manipulating time points relative to today's date.",
  )
  .configure({ ref: 'PublicTodayReference' })

export type PublicTodayReference = typeof PublicTodayReferenceSchema.infer

export const PublicWeekReferenceSchema = type({
  dayOfWeek: type(
    "'FRIDAY' | 'MONDAY' | 'SATURDAY' | 'SUNDAY' | 'THURSDAY' | 'TUESDAY' | 'WEDNESDAY'",
  ).describe(
    "A string indicating the day of the week. Valid values include 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', and 'SUNDAY'.",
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
  referenceType: type("'WEEK'").describe(
    "A string indicating the type of reference, which is 'WEEK' by default.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
})
  .describe(
    'Represents a reference to a specific week, including detailed time components. This component is used to specify a particular week and time within that week in various API operations.',
  )
  .configure({ ref: 'PublicWeekReference' })

export type PublicWeekReference = typeof PublicWeekReferenceSchema.infer

export const PublicFiscalQuarterReferenceSchema = type({
  day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the day of the month.',
  ),
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the hour of the day.',
  ),
  'millisecond?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the millisecond of the second.',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the minute of the hour.',
  ),
  month: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the month of the fiscal quarter.',
  ),
  referenceType: type("'FISCAL_QUARTER'").describe(
    "A string that specifies the type of reference, defaulting to 'FISCAL_QUARTER'.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second of the minute.',
  ),
})
  .describe(
    'Represents a reference to a specific fiscal quarter, including details such as the time and date components. This component is used to specify or interpret a point in time within a fiscal quarter context.',
  )
  .configure({ ref: 'PublicFiscalQuarterReference' })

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
    "A string indicating the type of reference, which is 'FISCAL_YEAR' for this component.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
})
  .describe(
    'Represents a reference to a fiscal year in the context of the ListAppService API. It is used to specify a particular time point within a fiscal year, including details such as the month, day, and time components.',
  )
  .configure({ ref: 'PublicFiscalYearReference' })

export type PublicFiscalYearReference = typeof PublicFiscalYearReferenceSchema.infer

export const PublicYearReferenceSchema = type({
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
  referenceType: type("'YEAR'").describe(
    "A string that specifies the type of reference, which is 'YEAR' by default.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second component of the time.',
  ),
})
  .describe(
    'The PublicYearReference component represents a reference to a specific year within the API. It is used to define a point in time with detailed granularity, including the year, month, day, and optional time components such as hour, minute, second, and millisecond.',
  )
  .configure({ ref: 'PublicYearReference' })

export type PublicYearReference = typeof PublicYearReferenceSchema.infer

export const PublicQuarterReferenceSchema = type({
  day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the day within the month.',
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
    'An integer representing the month within the quarter.',
  ),
  referenceType: type("'QUARTER'").describe(
    "A string indicating the type of reference, which is 'QUARTER' by default.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
})
  .describe(
    'Represents a reference to a specific quarter, including details such as the day, month, and time components. This component is used in the API to specify or retrieve information related to a particular quarter.',
  )
  .configure({ ref: 'PublicQuarterReference' })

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
    "A string indicating the type of reference, which defaults to 'MONTH'.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
})
  .describe(
    'Represents a reference to a specific month, including detailed time components. This component is used within the API to specify or manipulate date and time information at the month level.',
  )
  .configure({ ref: 'PublicMonthReference' })

export type PublicMonthReference = typeof PublicMonthReferenceSchema.infer

export const PublicIndexOffsetSchema = type({
  'days?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of days in the time offset.',
  ),
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of hours in the time offset.',
  ),
  'milliseconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of milliseconds in the time offset.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of minutes in the time offset.',
  ),
  'months?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of months in the time offset.',
  ),
  'quarters?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of quarters in the time offset.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of seconds in the time offset.',
  ),
  'weeks?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of weeks in the time offset.',
  ),
  'years?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of years in the time offset.',
  ),
})
  .describe(
    'The PublicIndexOffset component represents a set of time offsets used in various time-related operations within the API. It is utilized to specify adjustments in time units such as years, months, days, etc., and can be used in contexts where time manipulation is required.',
  )
  .configure({ ref: 'PublicIndexOffset' })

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
      "An object that defines the reference point for the indexed time. It can be one of several types such as 'NOW', 'TODAY', 'WEEK', 'FISCAL_QUARTER', 'FISCAL_YEAR', 'YEAR', 'QUARTER', or 'MONTH'.",
    ),
  'offset?': PublicIndexOffsetSchema,
  timeType: type("'INDEXED'").describe(
    "A string indicating the type of time point, which is 'INDEXED' for this component.",
  ),
  'timezoneSource?': type('string').describe(
    'A string specifying the source of the timezone information.',
  ),
  zoneId: type('string').describe('A string representing the identifier for the time zone.'),
})
  .describe(
    "Represents a specific point in time indexed by a reference, used within the API to define time-related operations or filters. It is utilized in contexts where a time point needs to be specified relative to a known index, such as 'now' or 'today'.",
  )
  .configure({ ref: 'PublicIndexedTimePoint' })

export type PublicIndexedTimePoint = typeof PublicIndexedTimePointSchema.infer

export const PublicPropertyReferencedTimeSchema = type({
  property: type('string').describe(
    'A string indicating the property within the CRM object that is being referenced for time operations.',
  ),
  referenceType: type('string').describe('A string defining the type of reference being used.'),
  timeType: type("'PROPERTY_REFERENCED'").describe(
    "A string indicating the type of time reference, which is 'PROPERTY_REFERENCED' by default.",
  ),
  'timezoneSource?': type('string').describe(
    'A string specifying the source of the timezone information.',
  ),
  zoneId: type('string').describe('A string representing the identifier for the timezone.'),
})
  .describe(
    'The PublicPropertyReferencedTime component represents a specific point in time that is determined by a property value. It is used within the API to specify time-related operations or filters that are based on property values.',
  )
  .configure({ ref: 'PublicPropertyReferencedTime' })

export type PublicPropertyReferencedTime = typeof PublicPropertyReferencedTimeSchema.infer

export const PublicTimePointOperationSchema = type({
  'endpointBehavior?': type('string').describe('A string describing the behavior of the endpoint.'),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set.',
  ),
  operationType: type("'TIME_POINT'").describe(
    "A string indicating the type of operation, which is 'TIME_POINT' by default.",
  ),
  operator: type('string').describe('A string representing the operator used in the operation.'),
  'propertyParser?': type('string').describe(
    'A string indicating the parser used for the property.',
  ),
  timePoint: type(type(PublicDatePointSchema).or(PublicIndexedTimePointSchema))
    .or(PublicPropertyReferencedTimeSchema)
    .describe(
      'An object representing the specific time point, which can be a date point, indexed time point, or property-referenced time.',
    ),
  type: type('string').describe('A string indicating the type of the operation.'),
})
  .describe(
    'Represents a time point operation used in filtering or querying data based on specific time-related criteria. This component is typically used in scenarios where time-based operations are required, such as filtering records by a specific date or time point.',
  )
  .configure({ ref: 'PublicTimePointOperation' })

export type PublicTimePointOperation = typeof PublicTimePointOperationSchema.infer

export const PublicRangedTimeOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the specified property.',
  ),
  'lowerBoundEndpointBehavior?': type('string').describe(
    'A string specifying the behavior at the lower endpoint of the time range.',
  ),
  lowerBoundTimePoint: type(type(PublicDatePointSchema).or(PublicIndexedTimePointSchema))
    .or(PublicPropertyReferencedTimeSchema)
    .describe(
      'Defines the lower bound of the time range, which can be a date point, indexed time point, or property-referenced time.',
    ),
  operationType: type('string').describe(
    'A string representing the type of operation being performed.',
  ),
  operator: type('string').describe(
    'A string representing the operator used in the time-ranged operation.',
  ),
  'propertyParser?': type('string').describe(
    'A string indicating the parser used for the property in the operation.',
  ),
  type: type("'TIME_RANGED'").describe(
    "A string indicating the type of operation, defaulting to 'TIME_RANGED'.",
  ),
  'upperBoundEndpointBehavior?': type('string').describe(
    'A string specifying the behavior at the upper endpoint of the time range.',
  ),
  upperBoundTimePoint: type(type(PublicDatePointSchema).or(PublicIndexedTimePointSchema))
    .or(PublicPropertyReferencedTimeSchema)
    .describe(
      'Defines the upper bound of the time range, which can be a date point, indexed time point, or property-referenced time.',
    ),
})
  .describe(
    'Represents a time-based range operation used within the ListAppService API to filter or manipulate data based on time constraints. This component is utilized in scenarios where operations need to consider a range of time points, such as filtering records within a specific time frame.',
  )
  .configure({ ref: 'PublicRangedTimeOperation' })

export type PublicRangedTimeOperation = typeof PublicRangedTimeOperationSchema.infer

export const PublicBoolPropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set for the property should be included in the operation.',
  ),
  operationType: type("'BOOL'").describe(
    "A string indicating the type of operation. The default value is 'BOOLEAN'.",
  ),
  operator: type('string').describe(
    'A string representing the operator used in the boolean operation.',
  ),
  value: type('boolean').describe('A boolean representing the value to be used in the operation.'),
})
  .describe(
    'Represents an operation for boolean properties in a HubSpot account. This component is used to define how boolean properties should be evaluated in various operations, such as filtering or searching.',
  )
  .configure({ ref: 'PublicBoolPropertyOperation' })

export type PublicBoolPropertyOperation = typeof PublicBoolPropertyOperationSchema.infer

export const PublicNumberPropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set for the property should be included in the operation.',
  ),
  operationType: type("'NUMBER'").describe(
    "A string that specifies the type of operation. The default value is 'NUMBER'.",
  ),
  operator: type('string').describe(
    'A string representing the operator used in the numeric operation.',
  ),
  value: type('number').describe('A number representing the value involved in the operation.'),
})
  .describe(
    'Represents an operation for handling number properties in a list within the HubSpot ListAppService API. This component is used to define operations that involve number-based criteria, such as filtering or evaluating list items based on numerical values.',
  )
  .configure({ ref: 'PublicNumberPropertyOperation' })

export type PublicNumberPropertyOperation = typeof PublicNumberPropertyOperationSchema.infer

export const PublicStringPropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the property.',
  ),
  operationType: type("'STRING'").describe(
    "A string indicating the type of operation, defaulting to 'STRING'.",
  ),
  operator: type('string').describe('A string specifying the operator used in the operation.'),
  value: type('string').describe('A string representing the value associated with the operation.'),
})
  .describe(
    "Represents an operation for handling string properties in the context of HubSpot's ListAppService API. This component is used to define operations on string properties, including specifying the type of operation, the operator to use, and any values involved.",
  )
  .configure({ ref: 'PublicStringPropertyOperation' })

export type PublicStringPropertyOperation = typeof PublicStringPropertyOperationSchema.infer

export const PublicDateTimePropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects without a set value should be included in the operation.',
  ),
  operationType: type("'DATETIME'").describe(
    "A string representing the type of operation. The default and only valid value is 'DATETIME'.",
  ),
  operator: type('string').describe(
    'A string indicating the operator used in the operation. The specific operators are not detailed in the spec.',
  ),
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
    .describe('An integer representing the timestamp for the operation, formatted as an int64.'),
})
  .describe(
    'Represents an operation on a date-time property within the HubSpot ListAppService API. This component is used to define operations involving date-time properties, such as filtering or querying data based on specific date-time criteria.',
  )
  .configure({ ref: 'PublicDateTimePropertyOperation' })

export type PublicDateTimePropertyOperation = typeof PublicDateTimePropertyOperationSchema.infer

export const PublicRangedDatePropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the date property.',
  ),
  lowerBound: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the lower bound of the date range, in Unix timestamp format (int64).',
    ),
  operationType: type("'RANGED_DATE'").describe(
    "A string indicating the type of operation, which is 'RANGED_DATE' by default.",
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
    .describe(
      'An integer representing the upper bound of the date range, in Unix timestamp format (int64).',
    ),
})
  .describe(
    'Represents an operation for filtering objects based on a date range property, used in contexts where date-based filtering is required. This component is typically used in request bodies to specify criteria for ranged date operations.',
  )
  .configure({ ref: 'PublicRangedDatePropertyOperation' })

export type PublicRangedDatePropertyOperation = typeof PublicRangedDatePropertyOperationSchema.infer

export const PublicComparativePropertyUpdatedOperationSchema = type({
  comparisonPropertyName: type('string').describe(
    'A string specifying the name of the property to be compared.',
  ),
  'defaultComparisonValue?': type('string').describe(
    'A string that provides a default value for comparison if the property value is not set.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set for the property should be included in the operation.',
  ),
  operationType: type("'COMPARATIVE_PROPERTY_UPDATED'").describe(
    "A string that indicates the type of operation being performed. It defaults to 'COMPARATIVE_STRING'.",
  ),
  operator: type('string').describe('A string representing the operator used in the comparison.'),
})
  .describe(
    'Represents an operation for updating comparative properties in a list within the HubSpot ListAppService API. This component is used to define the criteria for comparing and updating properties based on specified conditions.',
  )
  .configure({ ref: 'PublicComparativePropertyUpdatedOperation' })

export type PublicComparativePropertyUpdatedOperation =
  typeof PublicComparativePropertyUpdatedOperationSchema.infer

export const PublicComparativeDatePropertyOperationSchema = type({
  comparisonPropertyName: type('string').describe(
    'A string representing the name of the property to be compared.',
  ),
  'defaultComparisonValue?': type('string').describe(
    'A string specifying the default value to use for comparison if the comparison property is not set.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects without a set value for the property should be included in the operation.',
  ),
  operationType: type("'COMPARATIVE_DATE'").describe(
    "A string indicating the type of operation, which is always 'COMPARATIVE_DATE'.",
  ),
  operator: type('string').describe(
    'A string that specifies the comparison operator used in the operation.',
  ),
})
  .describe(
    'The PublicComparativeDatePropertyOperation component represents an operation used to compare date properties within a HubSpot account. It is typically used in contexts where date-based comparisons are necessary, such as filtering or querying records based on specific date criteria.',
  )
  .configure({ ref: 'PublicComparativeDatePropertyOperation' })

export type PublicComparativeDatePropertyOperation =
  typeof PublicComparativeDatePropertyOperationSchema.infer

export const PublicRollingDateRangePropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  numberOfDays: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the number of days for the rolling date range.',
  ),
  operationType: type("'ROLLING_DATE_RANGE'").describe(
    "A string indicating the type of operation, which is 'ROLLING_DATE_RANGE' for this component.",
  ),
  operator: type('string').describe(
    'A string representing the operator used in the date range operation.',
  ),
  requiresTimeZoneConversion: type('boolean').describe(
    'A boolean indicating whether the operation requires time zone conversion.',
  ),
})
  .describe(
    "The PublicRollingDateRangePropertyOperation component represents a filter operation for properties that involve a rolling date range. It is used in scenarios where you need to filter data based on a dynamic date range, such as the last 'n' days. This component is typically used in request bodies for filtering operations within the API.",
  )
  .configure({ ref: 'PublicRollingDateRangePropertyOperation' })

export type PublicRollingDateRangePropertyOperation =
  typeof PublicRollingDateRangePropertyOperationSchema.infer

export const PublicRollingPropertyUpdatedOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  numberOfDays: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the number of days over which the rolling update operation applies.',
  ),
  operationType: type("'ROLLING_PROPERTY_UPDATED'").describe(
    "A string indicating the type of operation, which is 'ROLLING_PROPERTY_UPDATED' for this component.",
  ),
  operator: type('string').describe('A string representing the operator used in the operation.'),
})
  .describe(
    'Represents an operation that updates a property based on a rolling time window. It is used in scenarios where properties need to be updated dynamically over a specified number of days.',
  )
  .configure({ ref: 'PublicRollingPropertyUpdatedOperation' })

export type PublicRollingPropertyUpdatedOperation =
  typeof PublicRollingPropertyUpdatedOperationSchema.infer

export const PublicEnumerationPropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the enumeration property.',
  ),
  operationType: type("'ENUMERATION'").describe(
    "A string indicating the type of operation, which is 'ENUMERATION' by default.",
  ),
  operator: type('string').describe(
    'A string representing the operator to be used in the enumeration operation.',
  ),
  values: type('string[]').describe(
    'An array of strings representing the values involved in the enumeration operation.',
  ),
})
  .describe(
    'Represents an operation for handling enumeration properties within the API. This component is used to define operations that involve enumeration types, specifying how they should be processed or filtered.',
  )
  .configure({ ref: 'PublicEnumerationPropertyOperation' })

export type PublicEnumerationPropertyOperation =
  typeof PublicEnumerationPropertyOperationSchema.infer

export const PublicAllPropertyTypesOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  operationType: type("'ALL_PROPERTY'").describe(
    "A string indicating the type of operation. It is expected to be 'ALL_PROPERTY_TYPES'.",
  ),
  operator: type('string').describe('A string representing the operator used in the operation.'),
})
  .describe(
    'The PublicAllPropertyTypesOperation component represents a filter operation that can handle various property types within the HubSpot API. It is used to specify conditions for filtering objects based on their properties, and it is typically utilized in search or filter operations.',
  )
  .configure({ ref: 'PublicAllPropertyTypesOperation' })

export type PublicAllPropertyTypesOperation = typeof PublicAllPropertyTypesOperationSchema.infer

export const PublicRangedNumberPropertyOperationSchema = type({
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
    .describe('An integer specifying the lower bound of the range, in int64 format.'),
  operationType: type("'NUMBER_RANGED'").describe(
    "A string that indicates the type of operation. The default value is 'RANGED_NUMBER'.",
  ),
  operator: type('string').describe('A string representing the operator used in the operation.'),
  upperBound: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer specifying the upper bound of the range, in int64 format.'),
})
  .describe(
    'Represents a ranged number property operation used in the ListAppService API. This component is utilized to define operations that involve numerical properties with specified upper and lower bounds.',
  )
  .configure({ ref: 'PublicRangedNumberPropertyOperation' })

export type PublicRangedNumberPropertyOperation =
  typeof PublicRangedNumberPropertyOperationSchema.infer

export const PublicMultiStringPropertyOperationSchema = type({
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects without a value set should be included in the operation.',
  ),
  operationType: type("'MULTISTRING'").describe(
    "A string that specifies the type of operation. The default value is 'MULTISTRING'.",
  ),
  operator: type('string').describe('A string that defines the operator used in the operation.'),
  values: type('string[]').describe(
    'An array of strings representing the values involved in the operation.',
  ),
})
  .describe(
    'The PublicMultiStringPropertyOperation component represents an operation that involves multiple string properties. It is used in the context of filtering or processing data where multiple string values need to be considered. This component is typically used as part of a request or response in APIs that handle complex data operations.',
  )
  .configure({ ref: 'PublicMultiStringPropertyOperation' })

export type PublicMultiStringPropertyOperation =
  typeof PublicMultiStringPropertyOperationSchema.infer

export const PublicDatePropertyOperationSchema = type({
  day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the day component of the date.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  month: type('string').describe('A string representing the month component of the date.'),
  operationType: type("'DATE'").describe(
    "A string that specifies the type of operation. The default and only valid value is 'DATE'.",
  ),
  operator: type('string').describe(
    'A string representing the operator used in the date operation. The specific operators are not detailed in the spec.',
  ),
  year: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the year component of the date.',
  ),
})
  .describe(
    'The PublicDatePropertyOperation component represents a date-based operation used within the ListAppService API. It is utilized to specify date-related criteria for filtering or processing data, often as part of a request or response object.',
  )
  .configure({ ref: 'PublicDatePropertyOperation' })

export type PublicDatePropertyOperation = typeof PublicDatePropertyOperationSchema.infer

export const PublicCalendarDatePropertyOperationSchema = type({
  'fiscalYearStart?': type(
    "'APRIL' | 'AUGUST' | 'DECEMBER' | 'FEBRUARY' | 'JANUARY' | 'JULY' | 'JUNE' | 'MARCH' | 'MAY' | 'NOVEMBER' | 'OCTOBER' | 'SEPTEMBER'",
  ).describe(
    "A string specifying the start month of the fiscal year. Valid values include 'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', and 'DECEMBER'.",
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects without a set value should be included in the operation.',
  ),
  operationType: type("'CALENDAR_DATE'").describe(
    "A string that specifies the type of operation. The default and only valid value is 'CALENDAR_DATE'.",
  ),
  operator: type('string').describe(
    'A string representing the operator used in the operation. The specific operators available are not detailed in the specification.',
  ),
  timeUnit: type('string').describe(
    'A string representing the unit of time involved in the operation. The specific time units available are not detailed in the specification.',
  ),
  'timeUnitCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the count of the time units involved in the operation.',
  ),
  'useFiscalYear?': type('boolean').describe(
    'A boolean indicating whether the fiscal year should be used in the operation.',
  ),
})
  .describe(
    'The PublicCalendarDatePropertyOperation component represents an operation that can be performed on calendar date properties within the HubSpot API. It is used to define operations that involve calendar dates, such as filtering or manipulating date-based data.',
  )
  .configure({ ref: 'PublicCalendarDatePropertyOperation' })

export type PublicCalendarDatePropertyOperation =
  typeof PublicCalendarDatePropertyOperationSchema.infer

export const PublicComparativeStringPropertyOperationSchema = type({
  comparisonPropertyName: type('string').describe(
    'A string specifying the name of the property to be compared.',
  ),
  'defaultComparisonValue?': type('string').describe(
    'A string providing a default value for comparison if the property being compared has no value.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the property being compared.',
  ),
  operationType: type("'COMPARATIVE_STRING'").describe(
    "A string indicating the type of operation, which is 'COMPARATIVE_STRING' for this component.",
  ),
  operator: type('string').describe('A string representing the operator used in the comparison.'),
})
  .describe(
    'Represents a comparative string property operation used in filtering or querying within the HubSpot API. This component is typically used to compare string properties of objects, allowing for operations based on the comparison results.',
  )
  .configure({ ref: 'PublicComparativeStringPropertyOperation' })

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
})
  .describe(
    'The PublicComparativeNumberPropertyOperation component is used to define operations that compare numerical properties within HubSpot. It is typically used in scenarios where numerical comparisons are needed to filter or evaluate data.',
  )
  .configure({ ref: 'PublicComparativeNumberPropertyOperation' })

export type PublicComparativeNumberPropertyOperation =
  typeof PublicComparativeNumberPropertyOperationSchema.infer

export const PublicPropertyFilterSchema = type({
  filterType: type("'PROPERTY'").describe(
    "A string indicating the type of filter, which is 'PROPERTY' by default.",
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
      'Defines the operation to be performed on the property for filtering. This can be one of several operation types, such as boolean, number, string, date, and more, depending on the schema referenced.',
    ),
  property: type('string').describe(
    'The name of the property to filter by, represented as a string.',
  ),
})
  .describe(
    'Represents a filter applied to a property within a list in the HubSpot ListAppService API. This component is used to define criteria for filtering list items based on property values.',
  )
  .configure({ ref: 'PublicPropertyFilter' })

export type PublicPropertyFilter = typeof PublicPropertyFilterSchema.infer

export const PublicAssociationInListFilterSchema = type({
  associationCategory: type('string').describe(
    'A string indicating the category of the association.',
  ),
  associationTypeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier for the type of association.',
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
      'An object used to refine the filter by combining multiple criteria. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
    ),
  filterType: type("'ASSOCIATION'").describe(
    "A string indicating the type of filter. Defaults to 'ASSOCIATION'.",
  ),
  listId: type('string').describe(
    'A string representing the unique identifier of the list to filter.',
  ),
  operator: type('string').describe('A string representing the operator used in the filter.'),
  'toObjectType?': type('string').describe(
    'A string representing the type of object that the association points to.',
  ),
  'toObjectTypeId?': type('string').describe(
    'A string representing the type ID of the object that the association points to.',
  ),
})
  .describe(
    'The PublicAssociationInListFilter component is used to define a filter that applies to associations within a list. It specifies the criteria for filtering associations based on their type, category, and related object types. This component is typically used as part of a request to filter results in list-related operations.',
  )
  .configure({ ref: 'PublicAssociationInListFilter' })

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
      'An optional refinement criterion used to coalesce data. It can be one of several predefined schemas, such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
    ),
  'enableTracking?': type('boolean').describe(
    'A boolean indicating whether tracking is enabled for the page view analytics.',
  ),
  filterType: type("'PAGE_VIEW'").describe(
    "A string that specifies the type of filter being applied. For this component, it defaults to 'PAGE_VIEW'.",
  ),
  operator: type('string').describe(
    'A string representing the operator used in the filter. This determines how the filter criteria are applied.',
  ),
  pageUrl: type('string').describe(
    'A string representing the URL of the page for which analytics data is being filtered.',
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
      'An optional refinement criterion used to prune data. Similar to coalescingRefineBy, it can be one of several predefined schemas.',
    ),
})
  .describe(
    'The PublicPageViewAnalyticsFilter component is used to define filters for page view analytics within the HubSpot API. It specifies the criteria for tracking and analyzing page views, including the type of filter, operator, and specific page URL. This component is typically used in contexts where page view data needs to be filtered or refined for analytics purposes.',
  )
  .configure({ ref: 'PublicPageViewAnalyticsFilter' })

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
      'An optional parameter that allows further refinement of the filter by combining multiple conditions. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
    ),
  ctaName: type('string').describe(
    'A string representing the name of the Call-to-Action (CTA) to be filtered.',
  ),
  filterType: type("'CTA'").describe(
    "A string that specifies the type of filter being used. The default value is 'CTA'.",
  ),
  operator: type('string').describe(
    'A string that defines the operation to be performed by the filter.',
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
      'An optional parameter that allows further refinement of the filter by excluding certain conditions. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
    ),
})
  .describe(
    'Represents a filter for analyzing Call-To-Action (CTA) interactions in HubSpot. This component is used to specify criteria for filtering CTA analytics data, such as the type of filter, operator, and specific CTA name.',
  )
  .configure({ ref: 'PublicCtaAnalyticsFilter' })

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
      'An optional refinement criterion that can be one of several types, such as occurrences or timestamp-based refinements.',
    ),
  eventId: type('string').describe(
    'A string representing the unique identifier for the event being filtered.',
  ),
  filterType: type("'EVENT'").describe(
    "A string indicating the type of filter. The default value is 'EVENT'.",
  ),
  operator: type('string').describe('A string representing the operator used in the filter.'),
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
      'An optional refinement criterion used to narrow down the filter results, similar to coalescingRefineBy, with options like occurrences or timestamp-based refinements.',
    ),
})
  .describe(
    'The PublicEventAnalyticsFilter is a schema used to define filters for event analytics within the HubSpot API. It is used to specify criteria for filtering event data based on various parameters and is typically utilized in analytics and reporting contexts.',
  )
  .configure({ ref: 'PublicEventAnalyticsFilter' })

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
      'An object used to refine the filter by combining multiple criteria, such as occurrences or timestamps.',
    ),
  filterType: type("'FORM_SUBMISSION'").describe(
    "A string that specifies the type of filter. The default value is 'FORM_SUBMISSION'.",
  ),
  'formId?': type('string').describe('A string representing the unique identifier of the form.'),
  operator: type("'FILLED_OUT' | 'NOT_FILLED_OUT'").describe(
    "A string that determines the operation to be performed. Valid values include 'FILLED_OUT' and 'NOT_FILLED_OUT'.",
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
      'An object used to refine the filter by specific criteria, such as occurrences or timestamps.',
    ),
})
  .describe(
    'The PublicFormSubmissionFilter component is used to define criteria for filtering form submissions in HubSpot. It specifies the conditions under which a form submission is considered relevant, such as whether a form was filled out or not. This component is typically used in list filtering operations within the API.',
  )
  .configure({ ref: 'PublicFormSubmissionFilter' })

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
      'An optional refinement criterion that can be one of several types, such as occurrences or timestamp-based refinements.',
    ),
  filterType: type("'FORM_SUBMISSION_ON_PAGE'").describe(
    "A string that specifies the type of filter. The default value is 'FORM_SUBMISSION_ON_PAGE'.",
  ),
  'formId?': type('string').describe('A string representing the unique identifier of the form.'),
  operator: type("'FILLED_OUT' | 'NOT_FILLED_OUT'").describe(
    "A string that determines the operation to be applied. Valid values include 'FILLED_OUT' and 'NOT_FILLED_OUT'.",
  ),
  pageId: type('string').describe('A string representing the unique identifier of the page.'),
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
      'An optional refinement criterion that can be one of several types, such as occurrences or timestamp-based refinements.',
    ),
})
  .describe(
    'Represents a filter used to determine form submissions on specific pages in the HubSpot ListAppService API. This component is utilized to filter form submissions based on specific criteria such as form ID and page ID, and is typically used in search or filtering operations.',
  )
  .configure({ ref: 'PublicFormSubmissionOnPageFilter' })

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
      'An object that defines the operation to be performed on the property. The specific structure of this object can vary based on the type of operation being applied.',
    ),
  property: type('string').describe(
    'A string representing the property name associated with the event filter.',
  ),
})
  .describe(
    'PublicEventFilterMetadata is a schema used within the ListAppService API to define metadata for event filters. It is utilized to specify the criteria for filtering events based on certain properties and operations.',
  )
  .configure({ ref: 'PublicEventFilterMetadata' })

export type PublicEventFilterMetadata = typeof PublicEventFilterMetadataSchema.infer

export const PublicIntegrationEventFilterSchema = type({
  eventTypeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'A string representing the unique identifier of the event type being filtered.',
  ),
  filterLines: type(PublicEventFilterMetadataSchema)
    .array()
    .describe(
      'An array of filter metadata objects that define the specific conditions or criteria for the event filter. Each item in the array is a reference to a PublicEventFilterMetadata schema.',
    ),
  filterType: type("'INTEGRATION_EVENT'").describe(
    "A string that indicates the type of filter being applied. This property has a default value of 'INTEGRATION_EVENT'.",
  ),
})
  .describe(
    'The PublicIntegrationEventFilter component is used to define filters for integration events within the HubSpot API. It specifies the criteria for filtering events based on their type and associated filter lines. This component is typically used in contexts where integration event filtering is required, such as in list operations or event processing.',
  )
  .configure({ ref: 'PublicIntegrationEventFilter' })

export type PublicIntegrationEventFilter = typeof PublicIntegrationEventFilterSchema.infer

export const PublicEmailSubscriptionFilterSchema = type({
  acceptedStatuses: type('string[]').describe(
    'An array of strings indicating the subscription statuses that are accepted in the filter.',
  ),
  filterType: type("'EMAIL_SUBSCRIPTION'").describe(
    "A string indicating the type of filter, which is 'EMAIL_SUBSCRIPTION' for this component.",
  ),
  subscriptionIds: type('string[]').describe(
    'An array of strings representing the IDs of the subscriptions to be filtered.',
  ),
  'subscriptionType?': type('string').describe(
    'A string representing the type of subscription, which may be used to further refine the filter.',
  ),
})
  .describe(
    'Represents a filter for email subscriptions in a HubSpot account, used to specify criteria for filtering email subscription data. This component is typically used within filter branches to refine search or list operations based on email subscription status and type.',
  )
  .configure({ ref: 'PublicEmailSubscriptionFilter' })

export type PublicEmailSubscriptionFilter = typeof PublicEmailSubscriptionFilterSchema.infer

export const PublicCommunicationSubscriptionFilterSchema = type({
  acceptedOptStates: type('string[]').describe(
    'An array of strings representing the opt-in states that are accepted for the filter.',
  ),
  'businessUnitId?': type('string').describe(
    'A string representing the ID of the business unit associated with the subscription.',
  ),
  channel: type('string').describe(
    'A string indicating the communication channel associated with the subscription.',
  ),
  filterType: type("'COMMUNICATION_SUBSCRIPTION'").describe(
    "A string that specifies the type of filter. Default value is 'COMMUNICATION_SUBSCRIPTION'.",
  ),
  subscriptionIds: type('string[]').describe(
    'An array of strings representing the IDs of the subscriptions to be filtered.',
  ),
  subscriptionType: type('string').describe(
    'A string indicating the type of subscription being filtered.',
  ),
})
  .describe(
    'Represents a filter for communication subscriptions in the HubSpot API, used to specify criteria for filtering communication subscriptions based on various parameters.',
  )
  .configure({ ref: 'PublicCommunicationSubscriptionFilter' })

export type PublicCommunicationSubscriptionFilter =
  typeof PublicCommunicationSubscriptionFilterSchema.infer

export const PublicSurveyMonkeyFilterSchema = type({
  filterType: type("'SURVEY_MONKEY'").describe(
    "A string representing the type of filter. The default value is 'SURVEY_MONKEY', and it must be 'SURVEY_MONKEY'.",
  ),
  operator: type('string').describe(
    'A string representing the operation to be applied in the filter. The specific operations available are not detailed in the spec.',
  ),
  surveyId: type('string').describe(
    'A string that specifies the unique identifier of the SurveyMonkey survey to be filtered.',
  ),
})
  .describe(
    'Represents a filter used in the ListAppService API to apply conditions based on SurveyMonkey data. This component is utilized when filtering lists by specific survey responses.',
  )
  .configure({ ref: 'PublicSurveyMonkeyFilter' })

export type PublicSurveyMonkeyFilter = typeof PublicSurveyMonkeyFilterSchema.infer

export const PublicSurveyMonkeyValueFilterSchema = type({
  filterType: type("'SURVEY_MONKEY_VALUE'").describe(
    "A string representing the type of filter, which is 'SURVEY_MONKEY_VALUE' for this component.",
  ),
  operator: type('string').describe(
    'A string representing the operator used in the filter to compare survey response values.',
  ),
  'surveyAnswerColId?': type('string').describe(
    'A string identifying the column of the survey answer that the filter evaluates.',
  ),
  'surveyAnswerRowId?': type('string').describe(
    'A string identifying the row of the survey answer that the filter evaluates.',
  ),
  surveyId: type('string').describe(
    'A string that uniquely identifies the SurveyMonkey survey to which the filter is applied.',
  ),
  surveyQuestion: type('string').describe(
    'A string representing the specific question within the survey that the filter targets.',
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
      'An object that defines the criteria for comparing survey response values. It can be one of several types, such as boolean, number, string, or date operations.',
    ),
})
  .describe(
    'Represents a filter used to evaluate SurveyMonkey responses within the HubSpot ListAppService API. This component is used to specify criteria for filtering SurveyMonkey survey data based on specific questions and answers.',
  )
  .configure({ ref: 'PublicSurveyMonkeyValueFilter' })

export type PublicSurveyMonkeyValueFilter = typeof PublicSurveyMonkeyValueFilterSchema.infer

export const PublicWebinarFilterSchema = type({
  filterType: type("'WEBINAR'").describe(
    "A string that specifies the type of filter being applied. The default value is 'WEBINAR'.",
  ),
  operator: type('string').describe(
    'A string representing the operator used in the filter condition.',
  ),
  'webinarId?': type('string').describe(
    'A string that uniquely identifies the webinar being filtered.',
  ),
})
  .describe(
    'Represents a filter used in the context of webinars, specifying the type of filter and its criteria. This component is used to filter webinar-related data based on specific conditions.',
  )
  .configure({ ref: 'PublicWebinarFilter' })

export type PublicWebinarFilter = typeof PublicWebinarFilterSchema.infer

export const PublicEmailEventFilterSchema = type({
  appId: type('string').describe(
    'A string that uniquely identifies the application associated with the email event.',
  ),
  'clickUrl?': type('string').describe(
    'A string representing the URL that was clicked in the email event.',
  ),
  emailId: type('string').describe(
    'A string that uniquely identifies the email associated with the event.',
  ),
  filterType: type("'EMAIL_EVENT'").describe(
    "A string indicating the type of filter. The default value is 'EMAIL_EVENT'.",
  ),
  level: type('string').describe('A string representing the level of the email event.'),
  operator: type(
    "'BOUNCED' | 'LINK_CLICKED' | 'MARKED_SPAM' | 'OPENED' | 'OPENED_BUT_LINK_NOT_CLICKED' | 'OPENED_BUT_NOT_REPLIED' | 'RECEIVED' | 'RECEIVED_BUT_NOT_OPENED' | 'REPLIED' | 'SENT' | 'SENT_BUT_LINK_NOT_CLICKED' | 'SENT_BUT_NOT_RECEIVED' | 'UNSUBSCRIBED'",
  ).describe(
    "A string representing the operation type for the filter. Valid values include 'LINK_CLICKED', 'MARKED_SPAM', 'OPENED', 'OPENED_BUT_LINK_NOT_CLICKED', 'OPENED_BUT_NOT_REPLIED', 'REPLIED', 'UNSUBSCRIBED', 'BOUNCED', 'RECEIVED', 'RECEIVED_BUT_NOT_OPENED', 'SENT', 'SENT_BUT_LINK_NOT_CLICKED', and 'SENT_BUT_NOT_RECEIVED'.",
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
      'An object that allows further refinement of the filter based on various criteria such as occurrences or time points.',
    ),
})
  .describe(
    'The PublicEmailEventFilter component is used to define filters for email events within the HubSpot API. It specifies criteria for filtering email events based on various properties such as filter type, level, email ID, and more. This component is typically used in scenarios where email event data needs to be filtered or refined according to specific conditions.',
  )
  .configure({ ref: 'PublicEmailEventFilter' })

export type PublicEmailEventFilter = typeof PublicEmailEventFilterSchema.infer

export const PublicPrivacyAnalyticsFilterSchema = type({
  filterType: type("'PRIVACY'").describe(
    "A string indicating the type of filter, which is 'PRIVACY' for this component. It is a constant value used to identify the filter type.",
  ),
  operator: type('string').describe(
    'A string specifying the operation or condition to be applied in the filter. The exact operations are not detailed in the specification.',
  ),
  privacyName: type('string').describe(
    'A string representing the name of the privacy setting or preference that the filter will apply to.',
  ),
})
  .describe(
    'The PublicPrivacyAnalyticsFilter is a schema used to define filters related to privacy analytics in the HubSpot API. It is typically used within filter branches to specify conditions based on privacy-related data.',
  )
  .configure({ ref: 'PublicPrivacyAnalyticsFilter' })

export type PublicPrivacyAnalyticsFilter = typeof PublicPrivacyAnalyticsFilterSchema.infer

export const PublicAdsSearchFilterSchema = type({
  adNetwork: type('string').describe(
    'A string that specifies the ad network where the search is being conducted.',
  ),
  entityType: type('string').describe(
    'A string that represents the type of entity being searched for in the ads.',
  ),
  filterType: type("'ADS_SEARCH'").describe(
    "A string that specifies the type of filter being applied. The default value is 'ADS_SEARCH'.",
  ),
  operator: type('string').describe(
    'A string that defines the operation or condition applied to the search terms.',
  ),
  searchTermType: type('string').describe(
    'A string that indicates the type of search term being used in the filter.',
  ),
  searchTerms: type('string[]').describe(
    'An array of strings containing the search terms used to filter the ads.',
  ),
})
  .describe(
    'The PublicAdsSearchFilter component is used to define filters for searching advertisements within the HubSpot API. It specifies the criteria for filtering ads based on various parameters such as filter type, entity type, search term type, and more.',
  )
  .configure({ ref: 'PublicAdsSearchFilter' })

export type PublicAdsSearchFilter = typeof PublicAdsSearchFilterSchema.infer

export const PublicAdsTimeFilterSchema = type({
  filterType: type("'ADS_TIME'").describe(
    "A string that specifies the type of filter being applied. The default value is 'ADS_TIME'.",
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
      'An object that defines the criteria for refining the pruning of the filter. It can be one of several types, such as PublicNumOccurrencesRefineBy, PublicSetOccurrencesRefineBy, or various timestamp refine types.',
    ),
})
  .describe(
    'The PublicAdsTimeFilter component is used to define a filter for advertisements based on time-related criteria. It is typically utilized in scenarios where time-based filtering of ad data is required.',
  )
  .configure({ ref: 'PublicAdsTimeFilter' })

export type PublicAdsTimeFilter = typeof PublicAdsTimeFilterSchema.infer

export const PublicInListFilterMetadataSchema = type({
  id: type('string').describe('The unique identifier for the list filter. It is a string value.'),
  inListType: type('string').describe('The type of the list filter, represented as a string.'),
})
  .describe(
    'The PublicInListFilterMetadata component represents metadata information for a filter that checks if an item is part of a list. This component is used within the context of filtering operations in the ListAppService API.',
  )
  .configure({ ref: 'PublicInListFilterMetadata' })

export type PublicInListFilterMetadata = typeof PublicInListFilterMetadataSchema.infer

export const PublicInListFilterSchema = type({
  filterType: type("'IN_LIST'").describe(
    "A string that specifies the type of filter. The default value is 'IN_LIST'.",
  ),
  listId: type('string').describe(
    'A string representing the unique identifier of the list to filter against.',
  ),
  'metadata?': PublicInListFilterMetadataSchema,
  operator: type('string').describe('A string representing the operator used in the filter.'),
})
  .describe(
    'Represents a filter used to determine if an item is part of a specified list in HubSpot. This component is used in filtering operations where inclusion in a list is a criterion.',
  )
  .configure({ ref: 'PublicInListFilter' })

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
      'An optional refinement criterion that can be one of several predefined schemas, used to combine multiple conditions for event filtering.',
    ),
  'eventTypeId?': type('string').describe(
    'A string representing the unique identifier for the type of event being filtered.',
  ),
  filterLines: type(PublicEventFilterMetadataSchema)
    .array()
    .describe(
      'An array of filter metadata objects, each defining a specific condition or set of conditions to apply to the event data.',
    ),
  filterType: type("'UNIFIED_EVENTS'").describe(
    "A string that specifies the type of filter being applied. The default value is 'UNIFIED_EVENTS'.",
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
      'An optional refinement criterion that can be one of several predefined schemas, used to narrow down the events based on specific conditions.',
    ),
})
  .describe(
    'The PublicUnifiedEventsFilter component is used to define a filter for unified events in the HubSpot API. It specifies the criteria for filtering events based on their type and other refining conditions. This component is typically used within filter branches to refine event data based on specific conditions.',
  )
  .configure({ ref: 'PublicUnifiedEventsFilter' })

export type PublicUnifiedEventsFilter = typeof PublicUnifiedEventsFilterSchema.infer

export const PublicConstantFilterSchema = type({
  filterType: type("'CONSTANT'").describe(
    "A string representing the type of filter. The default value is 'CONSTANT'.",
  ),
  shouldAccept: type('boolean').describe(
    'A boolean indicating whether the filter should accept the criteria. If true, the criteria are accepted; if false, they are rejected.',
  ),
  'source?': type('string').describe(
    'A string providing the source of the filter. This property is optional.',
  ),
})
  .describe(
    'The PublicConstantFilter component represents a filter used in the HubSpot ListAppService API to apply constant conditions to lists. It is typically used as part of filter branches to define static criteria that do not change over time.',
  )
  .configure({ ref: 'PublicConstantFilter' })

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
        "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
      ],
      eventTypeId: [
        'string',
        '@',
        'A string representing the unique identifier of the event type to which the filters apply.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
      ],
      filterBranchType: [
        "'UNIFIED_EVENTS'",
        '@',
        "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
        'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
      ],
      operator: [
        "'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'",
        '@',
        "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
      ],
      'pruningRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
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
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'RESTRICTED'",
        '@',
        "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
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
        'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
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
        'A string that represents the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'OR'",
        '@',
        "A string that specifies the type of filter branch. The default value is 'OR'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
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
        "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
        "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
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
        "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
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
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'NOT_ALL'",
        '@',
        "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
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
        'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
      ],
    },
    '@',
    "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
  ],
  PublicAssociationFilterBranchSchema: [
    {
      associationCategory: ['string', '@', 'A string indicating the category of the association.'],
      associationTypeId: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'An integer representing the unique identifier for the type of association.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator applied to the filter branch.',
      ],
      filterBranchType: [
        "'ASSOCIATION'",
        '@',
        "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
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
        'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
      ],
      objectTypeId: [
        'string',
        '@',
        'A string representing the unique identifier for the object type being filtered.',
      ],
      operator: ['string', '@', 'A string representing the operator used in the filter branch.'],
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
        "A string indicating the type of filter branch. The default value is 'AND'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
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
        'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
      ],
    },
    '@',
    "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
  ],
})
  .export()
  .PublicOrFilterBranchSchema.configure({ ref: 'PublicOrFilterBranch' })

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
        "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
      ],
      eventTypeId: [
        'string',
        '@',
        'A string representing the unique identifier of the event type to which the filters apply.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
      ],
      filterBranchType: [
        "'UNIFIED_EVENTS'",
        '@',
        "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
        'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
      ],
      operator: [
        "'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'",
        '@',
        "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
      ],
      'pruningRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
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
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'RESTRICTED'",
        '@',
        "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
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
        'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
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
        'A string that represents the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'OR'",
        '@',
        "A string that specifies the type of filter branch. The default value is 'OR'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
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
        "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
        "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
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
        "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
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
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'NOT_ALL'",
        '@',
        "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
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
        'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
      ],
    },
    '@',
    "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
  ],
  PublicAssociationFilterBranchSchema: [
    {
      associationCategory: ['string', '@', 'A string indicating the category of the association.'],
      associationTypeId: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'An integer representing the unique identifier for the type of association.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator applied to the filter branch.',
      ],
      filterBranchType: [
        "'ASSOCIATION'",
        '@',
        "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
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
        'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
      ],
      objectTypeId: [
        'string',
        '@',
        'A string representing the unique identifier for the object type being filtered.',
      ],
      operator: ['string', '@', 'A string representing the operator used in the filter branch.'],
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
        "A string indicating the type of filter branch. The default value is 'AND'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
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
        'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
      ],
    },
    '@',
    "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
  ],
})
  .export()
  .PublicAndFilterBranchSchema.configure({ ref: 'PublicAndFilterBranch' })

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
        "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
      ],
      eventTypeId: [
        'string',
        '@',
        'A string representing the unique identifier of the event type to which the filters apply.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
      ],
      filterBranchType: [
        "'UNIFIED_EVENTS'",
        '@',
        "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
        'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
      ],
      operator: [
        "'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'",
        '@',
        "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
      ],
      'pruningRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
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
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'RESTRICTED'",
        '@',
        "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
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
        'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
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
        'A string that represents the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'OR'",
        '@',
        "A string that specifies the type of filter branch. The default value is 'OR'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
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
        "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
        "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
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
        "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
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
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'NOT_ALL'",
        '@',
        "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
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
        'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
      ],
    },
    '@',
    "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
  ],
  PublicAssociationFilterBranchSchema: [
    {
      associationCategory: ['string', '@', 'A string indicating the category of the association.'],
      associationTypeId: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'An integer representing the unique identifier for the type of association.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator applied to the filter branch.',
      ],
      filterBranchType: [
        "'ASSOCIATION'",
        '@',
        "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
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
        'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
      ],
      objectTypeId: [
        'string',
        '@',
        'A string representing the unique identifier for the object type being filtered.',
      ],
      operator: ['string', '@', 'A string representing the operator used in the filter branch.'],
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
        "A string indicating the type of filter branch. The default value is 'AND'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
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
        'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
      ],
    },
    '@',
    "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
  ],
})
  .export()
  .PublicNotAllFilterBranchSchema.configure({ ref: 'PublicNotAllFilterBranch' })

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
        "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
      ],
      eventTypeId: [
        'string',
        '@',
        'A string representing the unique identifier of the event type to which the filters apply.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
      ],
      filterBranchType: [
        "'UNIFIED_EVENTS'",
        '@',
        "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
        'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
      ],
      operator: [
        "'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'",
        '@',
        "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
      ],
      'pruningRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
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
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'RESTRICTED'",
        '@',
        "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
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
        'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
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
        'A string that represents the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'OR'",
        '@',
        "A string that specifies the type of filter branch. The default value is 'OR'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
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
        "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
        "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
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
        "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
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
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'NOT_ALL'",
        '@',
        "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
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
        'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
      ],
    },
    '@',
    "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
  ],
  PublicAssociationFilterBranchSchema: [
    {
      associationCategory: ['string', '@', 'A string indicating the category of the association.'],
      associationTypeId: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'An integer representing the unique identifier for the type of association.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator applied to the filter branch.',
      ],
      filterBranchType: [
        "'ASSOCIATION'",
        '@',
        "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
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
        'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
      ],
      objectTypeId: [
        'string',
        '@',
        'A string representing the unique identifier for the object type being filtered.',
      ],
      operator: ['string', '@', 'A string representing the operator used in the filter branch.'],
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
        "A string indicating the type of filter branch. The default value is 'AND'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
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
        'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
      ],
    },
    '@',
    "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
  ],
})
  .export()
  .PublicNotAnyFilterBranchSchema.configure({ ref: 'PublicNotAnyFilterBranch' })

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
        "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
      ],
      eventTypeId: [
        'string',
        '@',
        'A string representing the unique identifier of the event type to which the filters apply.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
      ],
      filterBranchType: [
        "'UNIFIED_EVENTS'",
        '@',
        "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
        'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
      ],
      operator: [
        "'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'",
        '@',
        "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
      ],
      'pruningRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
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
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'RESTRICTED'",
        '@',
        "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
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
        'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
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
        'A string that represents the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'OR'",
        '@',
        "A string that specifies the type of filter branch. The default value is 'OR'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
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
        "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
        "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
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
        "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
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
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'NOT_ALL'",
        '@',
        "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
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
        'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
      ],
    },
    '@',
    "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
  ],
  PublicAssociationFilterBranchSchema: [
    {
      associationCategory: ['string', '@', 'A string indicating the category of the association.'],
      associationTypeId: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'An integer representing the unique identifier for the type of association.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator applied to the filter branch.',
      ],
      filterBranchType: [
        "'ASSOCIATION'",
        '@',
        "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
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
        'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
      ],
      objectTypeId: [
        'string',
        '@',
        'A string representing the unique identifier for the object type being filtered.',
      ],
      operator: ['string', '@', 'A string representing the operator used in the filter branch.'],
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
        "A string indicating the type of filter branch. The default value is 'AND'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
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
        'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
      ],
    },
    '@',
    "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
  ],
})
  .export()
  .PublicRestrictedFilterBranchSchema.configure({ ref: 'PublicRestrictedFilterBranch' })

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
        "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
      ],
      eventTypeId: [
        'string',
        '@',
        'A string representing the unique identifier of the event type to which the filters apply.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
      ],
      filterBranchType: [
        "'UNIFIED_EVENTS'",
        '@',
        "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
        'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
      ],
      operator: [
        "'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'",
        '@',
        "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
      ],
      'pruningRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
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
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'RESTRICTED'",
        '@',
        "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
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
        'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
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
        'A string that represents the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'OR'",
        '@',
        "A string that specifies the type of filter branch. The default value is 'OR'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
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
        "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
        "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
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
        "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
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
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'NOT_ALL'",
        '@',
        "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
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
        'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
      ],
    },
    '@',
    "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
  ],
  PublicAssociationFilterBranchSchema: [
    {
      associationCategory: ['string', '@', 'A string indicating the category of the association.'],
      associationTypeId: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'An integer representing the unique identifier for the type of association.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator applied to the filter branch.',
      ],
      filterBranchType: [
        "'ASSOCIATION'",
        '@',
        "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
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
        'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
      ],
      objectTypeId: [
        'string',
        '@',
        'A string representing the unique identifier for the object type being filtered.',
      ],
      operator: ['string', '@', 'A string representing the operator used in the filter branch.'],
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
        "A string indicating the type of filter branch. The default value is 'AND'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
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
        'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
      ],
    },
    '@',
    "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
  ],
})
  .export()
  .PublicUnifiedEventsFilterBranchSchema.configure({ ref: 'PublicUnifiedEventsFilterBranch' })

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
        "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
      ],
      eventTypeId: [
        'string',
        '@',
        'A string representing the unique identifier of the event type to which the filters apply.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
      ],
      filterBranchType: [
        "'UNIFIED_EVENTS'",
        '@',
        "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
        'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
      ],
      operator: [
        "'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'",
        '@',
        "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
      ],
      'pruningRefineBy?': [
        'PublicNumOccurrencesRefineBySchema | PublicSetOccurrencesRefineBySchema | PublicRelativeComparativeTimestampRefineBySchema | PublicRelativeRangedTimestampRefineBySchema | PublicAbsoluteComparativeTimestampRefineBySchema | PublicAbsoluteRangedTimestampRefineBySchema | PublicAllHistoryRefineBySchema | PublicTimePointOperationSchema | PublicRangedTimeOperationSchema',
        '@',
        'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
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
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'RESTRICTED'",
        '@',
        "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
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
        'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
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
        'A string that represents the operator used within the filter branch.',
      ],
      filterBranchType: [
        "'OR'",
        '@',
        "A string that specifies the type of filter branch. The default value is 'OR'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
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
        "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
        "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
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
        "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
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
        'A string representing the operator used within this filter branch.',
      ],
      filterBranchType: [
        "'NOT_ALL'",
        '@',
        "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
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
        'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
      ],
    },
    '@',
    "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
  ],
  PublicAssociationFilterBranchSchema: [
    {
      associationCategory: ['string', '@', 'A string indicating the category of the association.'],
      associationTypeId: [
        'number.integer >= -2147483648 & number.integer <= 2147483647',
        '@',
        'An integer representing the unique identifier for the type of association.',
      ],
      filterBranchOperator: [
        'string',
        '@',
        'A string representing the operator applied to the filter branch.',
      ],
      filterBranchType: [
        "'ASSOCIATION'",
        '@',
        "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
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
        'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
      ],
      objectTypeId: [
        'string',
        '@',
        'A string representing the unique identifier for the object type being filtered.',
      ],
      operator: ['string', '@', 'A string representing the operator used in the filter branch.'],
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
        "A string indicating the type of filter branch. The default value is 'AND'.",
      ],
      filterBranches: [
        [
          'PublicOrFilterBranchSchema | PublicAndFilterBranchSchema | PublicNotAllFilterBranchSchema | PublicNotAnyFilterBranchSchema | PublicRestrictedFilterBranchSchema | PublicUnifiedEventsFilterBranchSchema | PublicAssociationFilterBranchSchema',
          '[]',
        ],
        '@',
        'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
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
        'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
      ],
    },
    '@',
    "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
  ],
})
  .export()
  .PublicAssociationFilterBranchSchema.configure({ ref: 'PublicAssociationFilterBranch' })

export type PublicAssociationFilterBranch = typeof PublicAssociationFilterBranchSchema.infer

export const PublicCrmObjectTagSchema = type({
  color: type('string').describe(
    'The color associated with the CRM object tag, represented as a string.',
  ),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the tag was created, in ISO 8601 format.'),
  'createdBy?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the ID of the user who created the tag.'),
  'description?': type('string').describe(
    'A string providing a description of the CRM object tag.',
  ),
  displayOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the display order of the tag.',
  ),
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
      'A complex object defining the filter branch associated with the tag, which can include various filter types and branches.',
    ),
  filterPipelineIds: type('string[]').describe(
    'An array of strings representing the pipeline IDs that this tag is associated with.',
  ),
  id: type('string').describe(
    'The unique identifier for the CRM object tag, represented as a string.',
  ),
  'lastModifiedBy?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the ID of the user who last modified the tag.'),
  name: type('string').describe('The name of the CRM object tag, represented as a string.'),
  objectTypeId: type('string').describe(
    'The identifier for the type of object this tag is associated with, represented as a string.',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the tag was last updated, in ISO 8601 format.'),
}).configure({ ref: 'PublicCrmObjectTag' })

export type PublicCrmObjectTag = typeof PublicCrmObjectTagSchema.infer

export const CollectionResponsePublicCrmObjectTagNoPagingSchema = type({
  results: type(PublicCrmObjectTagSchema)
    .array()
    .describe(
      'An array of CRM object tags. Each item in the array is a PublicCrmObjectTag object.',
    ),
}).configure({ ref: 'CollectionResponsePublicCrmObjectTagNoPaging' })

export type CollectionResponsePublicCrmObjectTagNoPaging =
  typeof CollectionResponsePublicCrmObjectTagNoPagingSchema.infer

export const CreatePublicCrmObjectTagRequestSchema = type({
  color: type('string').describe(
    'The color associated with the CRM object tag. It is a string value.',
  ),
  'description?': type('string').describe(
    'A string providing additional information about the CRM object tag.',
  ),
  displayOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the order in which the tag should be displayed.',
  ),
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
      'Defines the filter criteria for the CRM object tag. It can be one of several filter branch types.',
    ),
  filterPipelineIds: type('string[]').describe(
    'An array of strings representing the IDs of the pipelines to which the tag applies.',
  ),
  name: type('string').describe('The name of the CRM object tag. It is a string value.'),
}).configure({ ref: 'CreatePublicCrmObjectTagRequest' })

export type CreatePublicCrmObjectTagRequest = typeof CreatePublicCrmObjectTagRequestSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe(
    'The status code associated with the error detail. This is a string property.',
  ),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition. It is an object where each key is a string and each value is an array of strings, providing additional information about the error.',
  ),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found. This is a string property.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. It is a required string property.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error. This is a string property.',
  ),
})
  .describe(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  )
  .configure({ ref: 'ErrorDetail' })

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('A string representing the general category of the error.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'An object containing additional context about the error, with properties that are arrays of strings.',
  ),
  correlationId: type('string.uuid').describe(
    'A string that acts as a unique identifier for the error instance, useful for tracking and debugging.',
  ),
  'errors?': type(ErrorDetailSchema)
    .array()
    .describe(
      'An array of ErrorDetail objects, each providing additional information about specific issues related to the error.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'An object containing URLs that provide further information or actions related to the error.',
  ),
  message: type('string').describe(
    'A string containing a human-readable message describing the error.',
  ),
  'subCategory?': type('string').describe(
    'A string providing a more specific classification of the error within its category.',
  ),
})
  .describe(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  )
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const PatchPublicCrmObjectTagRequestSchema = type({
  color: type({}).describe('An object representing the new color for the CRM object tag.'),
  description: type({}).describe(
    'An object representing the new description for the CRM object tag.',
  ),
  filterBranch: type({}).describe(
    'An object representing the new filter branch for the CRM object tag.',
  ),
  filterPipelineIds: type({}).describe(
    'An object representing the new set of pipeline IDs associated with the CRM object tag.',
  ),
  name: type({}).describe('An object representing the new name for the CRM object tag.'),
}).configure({ ref: 'PatchPublicCrmObjectTagRequest' })

export type PatchPublicCrmObjectTagRequest = typeof PatchPublicCrmObjectTagRequestSchema.infer

export const ReplacePublicCrmObjectTagRequestSchema = type({
  color: type('string').describe(
    'A string specifying the color associated with the CRM object tag.',
  ),
  'description?': type('string').describe(
    'A string providing a description of the CRM object tag.',
  ),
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
      'An object that defines the filter branch for the CRM object tag. It can be one of several filter branch types, such as PublicOrFilterBranch or PublicAndFilterBranch.',
    ),
  filterPipelineIds: type('string[]').describe(
    'An array of strings representing the IDs of the pipelines to which the CRM object tag is applicable.',
  ),
  name: type('string').describe('A string representing the name of the CRM object tag.'),
}).configure({ ref: 'ReplacePublicCrmObjectTagRequest' })

export type ReplacePublicCrmObjectTagRequest = typeof ReplacePublicCrmObjectTagRequestSchema.infer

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
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
