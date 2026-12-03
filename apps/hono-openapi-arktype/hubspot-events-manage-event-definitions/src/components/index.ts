import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AbsoluteComparativeTimestampRefineBySchema = type({
  comparison: type("'AFTER' | 'BEFORE'").describe(
    "A string indicating the type of comparison to be made with the timestamp. Valid values are 'BEFORE' and 'AFTER'.",
  ),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the specific timestamp to be used in the comparison, formatted as an int64.',
    ),
  type: type("'AbsoluteComparativeTimestampRefineBy'").describe(
    "A string that specifies the type of refinement, with a default value of 'AbsoluteComparativeTimestampRefineBy'.",
  ),
}).configure({ ref: 'AbsoluteComparativeTimestampRefineBy' })

export type AbsoluteComparativeTimestampRefineBy =
  typeof AbsoluteComparativeTimestampRefineBySchema.infer

export const AbsoluteRangedTimestampRefineBySchema = type({
  lowerTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the lower bound of the timestamp range, in milliseconds since the Unix epoch.',
    ),
  rangeType: type("'BETWEEN' | 'NOT_BETWEEN'").describe(
    "A string that indicates the type of range comparison. Valid values are 'BETWEEN' and 'NOT_BETWEEN'.",
  ),
  type: type("'AbsoluteRangedTimestampRefineBy'").describe(
    "A string that specifies the type of the component, which is 'AbsoluteRangedTimestampRefineBy'.",
  ),
  upperTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the upper bound of the timestamp range, in milliseconds since the Unix epoch.',
    ),
}).configure({ ref: 'AbsoluteRangedTimestampRefineBy' })

export type AbsoluteRangedTimestampRefineBy = typeof AbsoluteRangedTimestampRefineBySchema.infer

export const AllHistoryRefineBySchema = type({
  type: type("'AllHistoryRefineBy'").describe(
    "A string that specifies the type of refinement. The default value is 'AllHistoryRefineBy', and it is the only valid value for this property.",
  ),
}).configure({ ref: 'AllHistoryRefineBy' })

export type AllHistoryRefineBy = typeof AllHistoryRefineBySchema.infer

export const NumOccurrencesRefineBySchema = type({
  'maxOccurrences?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the maximum number of times an event can occur.',
  ),
  'minOccurrences?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the minimum number of times an event must occur.',
  ),
  type: type("'NumOccurrencesRefineBy'").describe(
    "A string that specifies the type of refinement, which is 'NumOccurrencesRefineBy'.",
  ),
}).configure({ ref: 'NumOccurrencesRefineBy' })

export type NumOccurrencesRefineBy = typeof NumOccurrencesRefineBySchema.infer

export const SetOccurrencesRefineBySchema = type({
  setType: type(
    "'ALL' | 'ALL_INCLUDE_EMPTY' | 'ANY' | 'ANY_INCLUDE_EMPTY' | 'NONE' | 'NONE_EXCLUDE_EMPTY'",
  ).describe(
    "A string that indicates the set type for the refinement operation. Valid values include 'ALL', 'ALL_INCLUDE_EMPTY', 'ANY', 'NONE', 'NONE_EXCLUDE_EMPTY', and 'ANY_INCLUDE_EMPTY'.",
  ),
  type: type("'SetOccurrencesRefineBy'").describe(
    "A string that specifies the type of refinement operation. The default value is 'SetOccurrencesRefineBy'.",
  ),
}).configure({ ref: 'SetOccurrencesRefineBy' })

export type SetOccurrencesRefineBy = typeof SetOccurrencesRefineBySchema.infer

export const TimeOffsetSchema = type({
  amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer specifying the amount of time to offset, measured in the unit defined by the timeUnit property.',
    ),
  offsetDirection: type("'FUTURE' | 'PAST'").describe(
    "A string indicating the direction of the time offset. Valid values are 'PAST' and 'FUTURE'.",
  ),
  timeUnit: type("'DAYS' | 'HOURS' | 'MINUTES' | 'WEEKS'").describe(
    "A string representing the unit of time for the offset. Valid values include 'WEEKS', 'DAYS', 'HOURS', and 'MINUTES'.",
  ),
}).configure({ ref: 'TimeOffset' })

export type TimeOffset = typeof TimeOffsetSchema.infer

export const RelativeComparativeTimestampRefineBySchema = type({
  comparison: type("'AFTER' | 'BEFORE'").describe(
    "A string indicating the type of comparison to be made, with valid values being 'BEFORE' or 'AFTER'.",
  ),
  timeOffset: TimeOffsetSchema,
  type: type("'RelativeComparativeTimestampRefineBy'").describe(
    "A string indicating the type of refinement operation, which is 'RelativeComparativeTimestampRefineBy'.",
  ),
}).configure({ ref: 'RelativeComparativeTimestampRefineBy' })

export type RelativeComparativeTimestampRefineBy =
  typeof RelativeComparativeTimestampRefineBySchema.infer

export const RelativeRangedTimestampRefineBySchema = type({
  lowerBoundOffset: TimeOffsetSchema,
  rangeType: type("'BETWEEN' | 'NOT_BETWEEN'").describe(
    "A string indicating the type of range operation, with valid values 'BETWEEN' and 'NOT_BETWEEN'.",
  ),
  type: type("'RelativeRangedTimestampRefineBy'").describe(
    "A string indicating the type of refinement, with a default value of 'RelativeRangedTimestampRefineBy'.",
  ),
  upperBoundOffset: TimeOffsetSchema,
}).configure({ ref: 'RelativeRangedTimestampRefineBy' })

export type RelativeRangedTimestampRefineBy = typeof RelativeRangedTimestampRefineBySchema.infer

export const DatePointSchema = type({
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
    "A string indicating the type of time representation, with a default value of 'DATE'.",
  ),
  timezoneSource: type("'CUSTOM' | 'PORTAL' | 'USER'").describe(
    "A string specifying the source of the timezone information. Valid values include 'CUSTOM', 'USER', and 'PORTAL'.",
  ),
  year: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the year component of the date.',
  ),
  zoneId: type('string').describe('A string representing the identifier for the timezone.'),
}).configure({ ref: 'DatePoint' })

export type DatePoint = typeof DatePointSchema.infer

export const NowReferenceSchema = type({
  'hour?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the hour of the current time.',
  ),
  'millisecond?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the millisecond of the current time.',
  ),
  'minute?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the minute of the current time.',
  ),
  referenceType: type("'NOW'").describe(
    "A string indicating the type of reference, which is always 'NOW' for this component.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second of the current time.',
  ),
}).configure({ ref: 'NowReference' })

export type NowReference = typeof NowReferenceSchema.infer

export const TodayReferenceSchema = type({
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
    "A string indicating the type of reference, which is always 'TODAY'.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
}).configure({ ref: 'TodayReference' })

export type TodayReference = typeof TodayReferenceSchema.infer

export const WeekReferenceSchema = type({
  dayOfWeek: type(
    "'FRIDAY' | 'MONDAY' | 'SATURDAY' | 'SUNDAY' | 'THURSDAY' | 'TUESDAY' | 'WEDNESDAY'",
  ).describe(
    "A string representing the day of the week. Valid values include 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', and 'SUNDAY'.",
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
}).configure({ ref: 'WeekReference' })

export type WeekReference = typeof WeekReferenceSchema.infer

export const MonthReferenceSchema = type({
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
    "A string that specifies the type of reference, which is 'MONTH' for this component.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
}).configure({ ref: 'MonthReference' })

export type MonthReference = typeof MonthReferenceSchema.infer

export const QuarterReferenceSchema = type({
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
    'An integer representing the month of the quarter.',
  ),
  referenceType: type("'QUARTER'").describe(
    "A string that specifies the type of reference. The default value is 'QUARTER'.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second of the minute.',
  ),
}).configure({ ref: 'QuarterReference' })

export type QuarterReference = typeof QuarterReferenceSchema.infer

export const FiscalQuarterSchema = type({
  day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the day of the fiscal quarter.',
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
    'An integer representing the month of the fiscal quarter.',
  ),
  referenceType: type("'FISCAL_QUARTER'").describe(
    "A string that indicates the type of reference, which is 'FISCAL_QUARTER' for this component.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
}).configure({ ref: 'FiscalQuarter' })

export type FiscalQuarter = typeof FiscalQuarterSchema.infer

export const YearReferenceSchema = type({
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
    "A string indicating the type of reference, which is 'YEAR' by default.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second within the minute.',
  ),
}).configure({ ref: 'YearReference' })

export type YearReference = typeof YearReferenceSchema.infer

export const FiscalYearSchema = type({
  day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the day of the fiscal year.',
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
    'An integer representing the month of the fiscal year.',
  ),
  referenceType: type("'FISCAL_YEAR'").describe(
    "A string indicating the type of reference, defaulting to 'FISCAL_YEAR'.",
  ),
  'second?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the second component of the time.',
  ),
}).configure({ ref: 'FiscalYear' })

export type FiscalYear = typeof FiscalYearSchema.infer

export const IndexOffsetSchema = type({
  'days?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of days for the time offset.',
  ),
  'hours?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of hours for the time offset.',
  ),
  'milliseconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of milliseconds for the time offset.',
  ),
  'minutes?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of minutes for the time offset.',
  ),
  'months?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of months for the time offset.',
  ),
  'quarters?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of quarters for the time offset.',
  ),
  'seconds?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of seconds for the time offset.',
  ),
  'weeks?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of weeks for the time offset.',
  ),
  'years?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of years for the time offset.',
  ),
}).configure({ ref: 'IndexOffset' })

export type IndexOffset = typeof IndexOffsetSchema.infer

export const IndexedTimePointSchema = type({
  indexReference: type(
    type(
      type(
        type(
          type(type(type(NowReferenceSchema).or(TodayReferenceSchema)).or(WeekReferenceSchema)).or(
            MonthReferenceSchema,
          ),
        ).or(QuarterReferenceSchema),
      ).or(FiscalQuarterSchema),
    ).or(YearReferenceSchema),
  )
    .or(FiscalYearSchema)
    .describe(
      'An object that serves as the reference point for the indexed time, which can be one of several types such as NowReference, TodayReference, WeekReference, MonthReference, QuarterReference, FiscalQuarter, YearReference, or FiscalYear.',
    ),
  'offset?': IndexOffsetSchema,
  'shouldGenerateRefreshTime?': type('boolean').describe(
    'A boolean indicating whether a refresh time should be generated.',
  ),
  timeType: type("'INDEXED'").describe(
    "A string indicating the type of time point, defaulting to 'INDEXED'.",
  ),
  timezoneSource: type("'CUSTOM' | 'PORTAL' | 'USER'").describe(
    "A string specifying the source of the timezone, with possible values including 'CUSTOM', 'USER', and 'PORTAL'.",
  ),
  zoneId: type('string').describe('A string representing the identifier of the timezone.'),
}).configure({ ref: 'IndexedTimePoint' })

export type IndexedTimePoint = typeof IndexedTimePointSchema.infer

export const PropertyReferencedTimeSchema = type({
  property: type('string').describe(
    'A string that indicates the property name used for referencing the time.',
  ),
  referenceType: type(
    "'ANNIVERSARY' | 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION' | 'UPDATED_AT' | 'VALUE' | 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION'",
  ).describe(
    "A string that defines the type of reference, with valid values including 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
  ),
  timeType: type("'PROPERTY_REFERENCED'").describe(
    "A string indicating the type of time reference, with a default value of 'PROPERTY_REFERENCED'.",
  ),
  timezoneSource: type("'CUSTOM' | 'PORTAL' | 'USER'").describe(
    "A string specifying the source of the timezone, which can be 'CUSTOM', 'USER', or 'PORTAL'.",
  ),
  zoneId: type('string').describe('A string representing the identifier of the timezone.'),
}).configure({ ref: 'PropertyReferencedTime' })

export type PropertyReferencedTime = typeof PropertyReferencedTimeSchema.infer

export const TimePointOperationSchema = type({
  'defaultValue?': type('string').describe(
    'A string indicating the default value used in the operation.',
  ),
  endpointBehavior: type("'EXCLUSIVE' | 'INCLUSIVE'").describe(
    "A string indicating the endpoint behavior, with possible values 'INCLUSIVE' and 'EXCLUSIVE'.",
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects with no value set.',
  ),
  operationType: type('string').describe('A string indicating the type of operation.'),
  operator: type("'IS_AFTER' | 'IS_BEFORE'").describe(
    "A string specifying the operator used in the operation, with possible values 'IS_BEFORE' and 'IS_AFTER'.",
  ),
  operatorName: type('string').describe('A string representing the name of the operator.'),
  propertyParser: type(
    "'ANNIVERSARY' | 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION' | 'UPDATED_AT' | 'VALUE' | 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION'",
  ).describe(
    "A string specifying the property parser, with possible values 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
  ),
  propertyType: type("'timepoint'").describe(
    "A string indicating the type of property, defaulting to 'timepoint'.",
  ),
  'renderSpec?': type('string').describe('A string representing the rendering specification.'),
  timePoint: type(type(DatePointSchema).or(IndexedTimePointSchema))
    .or(PropertyReferencedTimeSchema)
    .describe(
      'A reference to a time point, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
    ),
  type: type('string').describe('A string representing the type of the operation.'),
}).configure({ ref: 'TimePointOperation' })

export type TimePointOperation = typeof TimePointOperationSchema.infer

export const RangedTimeOperationSchema = type({
  'defaultValue?': type('string').describe(
    'A string representing the default value for the operation.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set.',
  ),
  lowerBoundEndpointBehavior: type("'EXCLUSIVE' | 'INCLUSIVE'").describe(
    "A string indicating the behavior of the lower bound endpoint, with valid values 'INCLUSIVE' and 'EXCLUSIVE'.",
  ),
  lowerBoundTimePoint: type(type(DatePointSchema).or(IndexedTimePointSchema))
    .or(PropertyReferencedTimeSchema)
    .describe(
      'The lower bound time point for the operation, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
    ),
  operationType: type('string').describe(
    'A string indicating the type of operation being performed.',
  ),
  operator: type("'IS_BETWEEN' | 'IS_NOT_BETWEEN'").describe(
    "A string representing the operator used in the operation. Valid values include 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  propertyParser: type(
    "'ANNIVERSARY' | 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION' | 'UPDATED_AT' | 'VALUE' | 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION'",
  ).describe(
    "A string that specifies the parser for the property. Valid values include 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
  ),
  propertyType: type("'rangedtime'").describe(
    "A string that specifies the type of property, with a default value of 'rangedtime'.",
  ),
  'renderSpec?': type('string').describe('A string that provides specifications for rendering.'),
  type: type('string').describe('A string indicating the type of the operation.'),
  upperBoundEndpointBehavior: type("'EXCLUSIVE' | 'INCLUSIVE'").describe(
    "A string indicating the behavior of the upper bound endpoint, with valid values 'INCLUSIVE' and 'EXCLUSIVE'.",
  ),
  upperBoundTimePoint: type(type(DatePointSchema).or(IndexedTimePointSchema))
    .or(PropertyReferencedTimeSchema)
    .describe(
      'The upper bound time point for the operation, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
    ),
}).configure({ ref: 'RangedTimeOperation' })

export type RangedTimeOperation = typeof RangedTimeOperationSchema.infer

export const AllPropertyTypesOperationSchema = type({
  coalescingRefineBy: type(NumOccurrencesRefineBySchema)
    .or(SetOccurrencesRefineBySchema)
    .describe(
      'An object used to refine the operation by coalescing, which can be one of several types such as NumOccurrencesRefineBy or SetOccurrencesRefineBy.',
    ),
  'defaultValue?': type('string').describe(
    'A string specifying the default value for the operation.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  operationType: type('string').describe(
    'A string indicating the type of operation being performed.',
  ),
  operator: type("'IS_BLANK' | 'IS_KNOWN' | 'IS_NOT_BLANK' | 'IS_UNKNOWN'").describe(
    "A string representing the operation to be performed, with valid values including 'IS_KNOWN', 'IS_UNKNOWN', 'IS_BLANK', and 'IS_NOT_BLANK'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  propertyType: type("'alltypes'").describe(
    "A string indicating the type of property, with a default value of 'alltypes'.",
  ),
  'pruningRefineBy?': type(
    type(
      type(
        type(
          type(
            type(RelativeComparativeTimestampRefineBySchema).or(
              RelativeRangedTimestampRefineBySchema,
            ),
          ).or(AbsoluteComparativeTimestampRefineBySchema),
        ).or(AbsoluteRangedTimestampRefineBySchema),
      ).or(AllHistoryRefineBySchema),
    ).or(TimePointOperationSchema),
  )
    .or(RangedTimeOperationSchema)
    .describe(
      'An object used to refine the operation by pruning, which can be one of several types such as RelativeComparativeTimestampRefineBy or AbsoluteRangedTimestampRefineBy.',
    ),
  'renderSpec?': type('string').describe(
    'A string providing specifications for rendering the operation.',
  ),
}).configure({ ref: 'AllPropertyTypesOperation' })

export type AllPropertyTypesOperation = typeof AllPropertyTypesOperationSchema.infer

export const AssociationDefinitionSchema = type({
  allowsCustomLabels: type('boolean').describe(
    'A boolean indicating if custom labels are allowed for this association.',
  ),
  cardinality: type("'ONE_TO_MANY' | 'ONE_TO_ONE'").describe(
    "The nature of the association in terms of cardinality, which can be 'ONE_TO_ONE' or 'ONE_TO_MANY'.",
  ),
  category: type("'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'").describe(
    "The category of the association, indicating whether it is defined by HubSpot, the user, an integrator, or for work purposes. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
  ),
  'fromObjectType?': type
    .enumerated(
      'ABANDONED_CART',
      'ACCEPTANCE_TEST',
      'AD',
      'AD_ACCOUNT',
      'AD_CAMPAIGN',
      'AD_GROUP',
      'AI_FORECAST',
      'ALL_PAGES',
      'APPROVAL',
      'APPROVAL_STEP',
      'ATTRIBUTION',
      'AUDIENCE',
      'AUTOMATION_JOURNEY',
      'AUTOMATION_PLATFORM_FLOW',
      'AUTOMATION_PLATFORM_FLOW_ACTION',
      'BET_ALERT',
      'BET_DELIVERABLE_SERVICE',
      'BLOG_LISTING_PAGE',
      'BLOG_POST',
      'CALL',
      'CAMPAIGN',
      'CAMPAIGN_BUDGET_ITEM',
      'CAMPAIGN_SPEND_ITEM',
      'CAMPAIGN_STEP',
      'CAMPAIGN_TEMPLATE',
      'CAMPAIGN_TEMPLATE_STEP',
      'CART',
      'CASE_STUDY',
      'CHATFLOW',
      'CLIP',
      'CMS_URL',
      'COMBO_EVENT_CONFIGURATION',
      'COMMERCE_PAYMENT',
      'COMMUNICATION',
      'COMPANY',
      'CONTACT',
      'CONTACT_CREATE_ATTRIBUTION',
      'CONTENT',
      'CONTENT_AUDIT',
      'CONTENT_AUDIT_PAGE',
      'CONVERSATION',
      'CONVERSATION_INBOX',
      'CONVERSATION_SESSION',
      'CRM_OBJECTS_DUMMY_TYPE',
      'CRM_PIPELINES_DUMMY_TYPE',
      'CTA',
      'CTA_VARIANT',
      'DATA_PRIVACY_CONSENT',
      'DATA_SYNC_STATE',
      'DEAL',
      'DEAL_CREATE_ATTRIBUTION',
      'DEAL_REGISTRATION',
      'DEAL_SPLIT',
      'DISCOUNT',
      'DISCOUNT_CODE',
      'DISCOUNT_TEMPLATE',
      'EMAIL',
      'ENGAGEMENT',
      'EXPORT',
      'EXTERNAL_WEB_URL',
      'FEE',
      'FEEDBACK_SUBMISSION',
      'FEEDBACK_SURVEY',
      'FILE_MANAGER_FILE',
      'FILE_MANAGER_FOLDER',
      'FOLDER',
      'FORECAST',
      'FORM',
      'FORM_SUBMISSION_INBOUNDDB',
      'GOAL_TARGET',
      'GOAL_TARGET_GROUP',
      'GOAL_TEMPLATE',
      'GSC_PROPERTY',
      'HUB',
      'IMPORT',
      'INVOICE',
      'KEYWORD',
      'KNOWLEDGE_ARTICLE',
      'LANDING_PAGE',
      'LEAD',
      'LINE_ITEM',
      'MARKETING_CALENDAR',
      'MARKETING_CAMPAIGN_UTM',
      'MARKETING_EMAIL',
      'MARKETING_EVENT',
      'MARKETING_EVENT_ATTENDANCE',
      'MARKETING_SMS',
      'MEDIA_BRIDGE',
      'MEETING_EVENT',
      'MIC',
      'NOTE',
      'OBJECT_LIST',
      'ORDER',
      'OWNER',
      'PARTNER_ACCOUNT',
      'PARTNER_CLIENT',
      'PARTNER_CLIENT_REVENUE',
      'PARTNER_SERVICE',
      'PAYMENT_LINK',
      'PAYMENT_SCHEDULE',
      'PAYMENT_SCHEDULE_INSTALLMENT',
      'PERMISSIONS_TESTING',
      'PLAYBOOK',
      'PLAYBOOK_QUESTION',
      'PLAYBOOK_SUBMISSION',
      'PLAYBOOK_SUBMISSION_ANSWER',
      'PLAYLIST',
      'PLAYLIST_FOLDER',
      'PODCAST_EPISODE',
      'PORTAL',
      'PORTAL_OBJECT_SYNC_MESSAGE',
      'POSTAL_MAIL',
      'PRIVACY_SCANNER_COOKIE',
      'PRODUCT',
      'PRODUCT_OR_FOLDER',
      'PROPERTY_INFO',
      'PROSPECTING_AGENT_CONTACT_ASSIGNMENT',
      'PUBLISHING_TASK',
      'QUARANTINED_SUBMISSION',
      'QUOTA',
      'QUOTE',
      'QUOTE_FIELD',
      'QUOTE_MODULE',
      'QUOTE_MODULE_FIELD',
      'QUOTE_TEMPLATE',
      'RESTORABLE_CRM_OBJECT',
      'ROSTER',
      'ROSTER_MEMBER',
      'SALES_DOCUMENT',
      'SALES_TASK',
      'SALES_WORKLOAD',
      'SALESFORCE_SYNC_ERROR',
      'SCHEDULING_PAGE',
      'SCHEMAS_BACKEND_TEST',
      'SCORE_CONFIGURATION',
      'SEQUENCE',
      'SEQUENCE_ENROLLMENT',
      'SEQUENCE_STEP',
      'SEQUENCE_STEP_ENROLLMENT',
      'SERVICE',
      'SITE_PAGE',
      'SNIPPET',
      'SOCIAL_BROADCAST',
      'SOCIAL_CHANNEL',
      'SOCIAL_POST',
      'SOCIAL_PROFILE',
      'SOX_PROTECTED_DUMMY_TYPE',
      'SOX_PROTECTED_TEST_TYPE',
      'SUBMISSION_TAG',
      'SUBSCRIPTION',
      'TASK',
      'TASK_TEMPLATE',
      'TAX',
      'TEMPLATE',
      'TICKET',
      'UNKNOWN',
      'UNSUBSCRIBE',
      'USER',
      'VIEW',
      'VIEW_BLOCK',
      'WEB_INTERACTIVE',
    )
    .describe(
      "The type of object from which the association originates. Valid values include various HubSpot object types such as 'CONTACT', 'COMPANY', 'DEAL', etc.",
    ),
  fromObjectTypeId: type('string').describe(
    'The object type ID from which the association originates.',
  ),
  hasAllAssociatedObjects: type('boolean').describe(
    'A boolean indicating if all associated objects are included in the association.',
  ),
  hasCascadingDeletes: type('boolean').describe(
    'A boolean indicating if cascading deletes are enabled for this association.',
  ),
  hasUserEnforcedMaxFromObjectIds: type('boolean').describe(
    "A boolean indicating if there is a user-enforced maximum on the number of 'from' object IDs.",
  ),
  hasUserEnforcedMaxToObjectIds: type('boolean').describe(
    "A boolean indicating if there is a user-enforced maximum on the number of 'to' object IDs.",
  ),
  hidden: type('boolean').describe('A boolean indicating if the association is hidden.'),
  'hiddenReason?': type("'DEFAULT' | 'INTERNAL' | 'USER_CONFIGURED'").describe(
    "The reason why the association is hidden, if applicable. Valid values include 'DEFAULT', 'INTERNAL', and 'USER_CONFIGURED'.",
  ),
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier for this association definition.',
  ),
  inverseAllowsCustomLabels: type('boolean').describe(
    'A boolean indicating if custom labels are allowed for the inverse association.',
  ),
  inverseCardinality: type("'ONE_TO_MANY' | 'ONE_TO_ONE'").describe(
    "The cardinality of the inverse association, which can also be 'ONE_TO_ONE' or 'ONE_TO_MANY'.",
  ),
  inverseHasAllAssociatedObjects: type('boolean').describe(
    'A boolean indicating if all associated objects are included in the inverse association.',
  ),
  inverseId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The unique identifier for the inverse of this association definition.',
  ),
  'inverseLabel?': type('string').describe('A human-readable label for the inverse association.'),
  inverseName: type('string').describe('The name of the inverse association.'),
  isDefault: type('boolean').describe(
    'A boolean indicating if this association is the default association.',
  ),
  isInversePrimary: type('boolean').describe(
    'A boolean indicating if the inverse association is the primary association.',
  ),
  isPrimary: type('boolean').describe(
    'A boolean indicating if this association is the primary association.',
  ),
  'label?': type('string').describe('A human-readable label for the association.'),
  maxFromObjectIds: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The maximum number of object IDs that can be associated in the 'from' direction.",
  ),
  maxToObjectIds: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The maximum number of object IDs that can be associated in the 'to' direction.",
  ),
  name: type('string').describe('The name of the association.'),
  portalUniqueIdentifier: type('string').describe(
    'A unique identifier for the association within the portal.',
  ),
  readOnly: type('boolean').describe('A boolean indicating if the association is read-only.'),
  'toObjectType?': type
    .enumerated(
      'ABANDONED_CART',
      'ACCEPTANCE_TEST',
      'AD',
      'AD_ACCOUNT',
      'AD_CAMPAIGN',
      'AD_GROUP',
      'AI_FORECAST',
      'ALL_PAGES',
      'APPROVAL',
      'APPROVAL_STEP',
      'ATTRIBUTION',
      'AUDIENCE',
      'AUTOMATION_JOURNEY',
      'AUTOMATION_PLATFORM_FLOW',
      'AUTOMATION_PLATFORM_FLOW_ACTION',
      'BET_ALERT',
      'BET_DELIVERABLE_SERVICE',
      'BLOG_LISTING_PAGE',
      'BLOG_POST',
      'CALL',
      'CAMPAIGN',
      'CAMPAIGN_BUDGET_ITEM',
      'CAMPAIGN_SPEND_ITEM',
      'CAMPAIGN_STEP',
      'CAMPAIGN_TEMPLATE',
      'CAMPAIGN_TEMPLATE_STEP',
      'CART',
      'CASE_STUDY',
      'CHATFLOW',
      'CLIP',
      'CMS_URL',
      'COMBO_EVENT_CONFIGURATION',
      'COMMERCE_PAYMENT',
      'COMMUNICATION',
      'COMPANY',
      'CONTACT',
      'CONTACT_CREATE_ATTRIBUTION',
      'CONTENT',
      'CONTENT_AUDIT',
      'CONTENT_AUDIT_PAGE',
      'CONVERSATION',
      'CONVERSATION_INBOX',
      'CONVERSATION_SESSION',
      'CRM_OBJECTS_DUMMY_TYPE',
      'CRM_PIPELINES_DUMMY_TYPE',
      'CTA',
      'CTA_VARIANT',
      'DATA_PRIVACY_CONSENT',
      'DATA_SYNC_STATE',
      'DEAL',
      'DEAL_CREATE_ATTRIBUTION',
      'DEAL_REGISTRATION',
      'DEAL_SPLIT',
      'DISCOUNT',
      'DISCOUNT_CODE',
      'DISCOUNT_TEMPLATE',
      'EMAIL',
      'ENGAGEMENT',
      'EXPORT',
      'EXTERNAL_WEB_URL',
      'FEE',
      'FEEDBACK_SUBMISSION',
      'FEEDBACK_SURVEY',
      'FILE_MANAGER_FILE',
      'FILE_MANAGER_FOLDER',
      'FOLDER',
      'FORECAST',
      'FORM',
      'FORM_SUBMISSION_INBOUNDDB',
      'GOAL_TARGET',
      'GOAL_TARGET_GROUP',
      'GOAL_TEMPLATE',
      'GSC_PROPERTY',
      'HUB',
      'IMPORT',
      'INVOICE',
      'KEYWORD',
      'KNOWLEDGE_ARTICLE',
      'LANDING_PAGE',
      'LEAD',
      'LINE_ITEM',
      'MARKETING_CALENDAR',
      'MARKETING_CAMPAIGN_UTM',
      'MARKETING_EMAIL',
      'MARKETING_EVENT',
      'MARKETING_EVENT_ATTENDANCE',
      'MARKETING_SMS',
      'MEDIA_BRIDGE',
      'MEETING_EVENT',
      'MIC',
      'NOTE',
      'OBJECT_LIST',
      'ORDER',
      'OWNER',
      'PARTNER_ACCOUNT',
      'PARTNER_CLIENT',
      'PARTNER_CLIENT_REVENUE',
      'PARTNER_SERVICE',
      'PAYMENT_LINK',
      'PAYMENT_SCHEDULE',
      'PAYMENT_SCHEDULE_INSTALLMENT',
      'PERMISSIONS_TESTING',
      'PLAYBOOK',
      'PLAYBOOK_QUESTION',
      'PLAYBOOK_SUBMISSION',
      'PLAYBOOK_SUBMISSION_ANSWER',
      'PLAYLIST',
      'PLAYLIST_FOLDER',
      'PODCAST_EPISODE',
      'PORTAL',
      'PORTAL_OBJECT_SYNC_MESSAGE',
      'POSTAL_MAIL',
      'PRIVACY_SCANNER_COOKIE',
      'PRODUCT',
      'PRODUCT_OR_FOLDER',
      'PROPERTY_INFO',
      'PROSPECTING_AGENT_CONTACT_ASSIGNMENT',
      'PUBLISHING_TASK',
      'QUARANTINED_SUBMISSION',
      'QUOTA',
      'QUOTE',
      'QUOTE_FIELD',
      'QUOTE_MODULE',
      'QUOTE_MODULE_FIELD',
      'QUOTE_TEMPLATE',
      'RESTORABLE_CRM_OBJECT',
      'ROSTER',
      'ROSTER_MEMBER',
      'SALES_DOCUMENT',
      'SALES_TASK',
      'SALES_WORKLOAD',
      'SALESFORCE_SYNC_ERROR',
      'SCHEDULING_PAGE',
      'SCHEMAS_BACKEND_TEST',
      'SCORE_CONFIGURATION',
      'SEQUENCE',
      'SEQUENCE_ENROLLMENT',
      'SEQUENCE_STEP',
      'SEQUENCE_STEP_ENROLLMENT',
      'SERVICE',
      'SITE_PAGE',
      'SNIPPET',
      'SOCIAL_BROADCAST',
      'SOCIAL_CHANNEL',
      'SOCIAL_POST',
      'SOCIAL_PROFILE',
      'SOX_PROTECTED_DUMMY_TYPE',
      'SOX_PROTECTED_TEST_TYPE',
      'SUBMISSION_TAG',
      'SUBSCRIPTION',
      'TASK',
      'TASK_TEMPLATE',
      'TAX',
      'TEMPLATE',
      'TICKET',
      'UNKNOWN',
      'UNSUBSCRIBE',
      'USER',
      'VIEW',
      'VIEW_BLOCK',
      'WEB_INTERACTIVE',
    )
    .describe(
      "The type of object to which the association points. Valid values include various HubSpot object types such as 'CONTACT', 'COMPANY', 'DEAL', etc.",
    ),
  toObjectTypeId: type('string').describe('The object type ID to which the association points.'),
})
  .describe('The definition of an association')
  .configure({ ref: 'AssociationDefinition' })

export type AssociationDefinition = typeof AssociationDefinitionSchema.infer

export const BehavioralEventHttpCompletionRequestSchema = type({
  'email?': type('string').describe(
    'A string representing the email address associated with the event.',
  ),
  eventName: type('string').describe(
    'A string representing the name of the event. This is a required property.',
  ),
  'objectId?': type('string').describe(
    'A string representing the unique identifier of the object associated with the event.',
  ),
  'occurredAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'A string representing the date and time when the event occurred, in ISO 8601 format.',
  ),
  properties: type({ '[string]': 'string' }).describe(
    'An object containing key-value pairs of additional properties related to the event. This is a required property.',
  ),
  'utk?': type('string').describe(
    'A string representing the unique tracking key associated with the event.',
  ),
  'uuid?': type('string').describe(
    'A string representing the universally unique identifier for the event.',
  ),
}).configure({ ref: 'BehavioralEventHttpCompletionRequest' })

export type BehavioralEventHttpCompletionRequest =
  typeof BehavioralEventHttpCompletionRequestSchema.infer

export const BatchedBehavioralEventHttpCompletionRequestSchema = type({
  inputs: type(BehavioralEventHttpCompletionRequestSchema)
    .array()
    .describe(
      'An array of BehavioralEventHttpCompletionRequest objects, each representing an individual behavioral event completion request to be processed in the batch. This property is required.',
    ),
}).configure({ ref: 'BatchedBehavioralEventHttpCompletionRequest' })

export type BatchedBehavioralEventHttpCompletionRequest =
  typeof BatchedBehavioralEventHttpCompletionRequestSchema.infer

export const BehavioralEventTypeDefinitionLabelsSchema = type({
  'plural?': type('string').describe(
    'The plural form of the label for the event type. This is a string.',
  ),
  singular: type('string').describe(
    'The singular form of the label for the event type. This is a string and is required.',
  ),
}).configure({ ref: 'BehavioralEventTypeDefinitionLabels' })

export type BehavioralEventTypeDefinitionLabels =
  typeof BehavioralEventTypeDefinitionLabelsSchema.infer

export const BoolPropertyOperationSchema = type({
  'defaultValue?': type('string').describe(
    'A string representing the default value for the operation.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the property.',
  ),
  operationType: type('string').describe(
    'A string indicating the type of operation being performed.',
  ),
  operator: type(
    "'HAS_EVER_BEEN_EQUAL_TO' | 'HAS_NEVER_BEEN_EQUAL_TO' | 'IS_EQUAL_TO' | 'IS_NOT_EQUAL_TO'",
  ).describe(
    "A string representing the operation to be performed, with valid values including 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'HAS_EVER_BEEN_EQUAL_TO', and 'HAS_NEVER_BEEN_EQUAL_TO'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  propertyType: type("'bool'").describe(
    "A string indicating the type of property, with a default value of 'bool'.",
  ),
  'renderSpec?': type('string').describe(
    'A string specifying the rendering specification for the operation.',
  ),
  value: type('boolean').describe('A boolean indicating the value to be used in the operation.'),
}).configure({ ref: 'BoolPropertyOperation' })

export type BoolPropertyOperation = typeof BoolPropertyOperationSchema.infer

export const CalendarDatePropertyOperationSchema = type({
  'defaultValue?': type('string').describe(
    'A string representing the default value for the operation.',
  ),
  'fiscalYearStart?': type(
    "'APRIL' | 'AUGUST' | 'DECEMBER' | 'FEBRUARY' | 'JANUARY' | 'JULY' | 'JUNE' | 'MARCH' | 'MAY' | 'NOVEMBER' | 'OCTOBER' | 'SEPTEMBER'",
  ).describe(
    "A string that defines the starting month of the fiscal year, with options such as 'JANUARY', 'FEBRUARY', 'MARCH', etc.",
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean that determines whether objects with no value set should be included in the operation.',
  ),
  operationType: type('string').describe(
    'A string that specifies the type of operation being performed.',
  ),
  operator: type(
    "'IN_LAST_TIME_UNIT' | 'IN_LAST_TIME_UNIT_SO_FAR' | 'IN_NEXT_TIME_UNIT' | 'IN_THIS_TIME_UNIT' | 'IN_THIS_TIME_UNIT_SO_FAR'",
  ).describe(
    "A string that indicates the operation to be performed, with possible values including 'IN_THIS_TIME_UNIT', 'IN_THIS_TIME_UNIT_SO_FAR', 'IN_NEXT_TIME_UNIT', 'IN_LAST_TIME_UNIT', and 'IN_LAST_TIME_UNIT_SO_FAR'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  propertyType: type("'calendar-date'").describe(
    "A string that specifies the type of property operation, defaulting to 'calendar-date'.",
  ),
  'renderSpec?': type('string').describe(
    'A string specifying the rendering specification for the operation.',
  ),
  timeUnit: type("'DAY' | 'MONTH' | 'QUARTER' | 'WEEK' | 'YEAR'").describe(
    "A string representing the unit of time for the operation, which can be 'DAY', 'WEEK', 'MONTH', 'QUARTER', or 'YEAR'.",
  ),
  timeUnitCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the number of time units to consider in the operation.',
  ),
  useFiscalYear: type('boolean').describe(
    'A boolean indicating whether the fiscal year should be used in the operation.',
  ),
}).configure({ ref: 'CalendarDatePropertyOperation' })

export type CalendarDatePropertyOperation = typeof CalendarDatePropertyOperationSchema.infer

export const NextPageSchema = type({
  after: type('string').describe(
    'A string token used as a cursor to fetch the next page of results. This token is typically returned in the response of a paginated API call.',
  ),
  'link?': type('string').describe(
    'A URL string that points to the next page of results. Clients can use this link to make a request for the subsequent set of data.',
  ),
})
  .describe(
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  )
  .configure({ ref: 'NextPage' })

export type NextPage = typeof NextPageSchema.infer

export const PreviousPageSchema = type({
  before: type('string').describe(
    'A string token used as a cursor to fetch the previous page of results.',
  ),
  'link?': type('string').describe(
    'A URL string that provides the link to access the previous page of results.',
  ),
})
  .describe(
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  )
  .configure({ ref: 'PreviousPage' })

export type PreviousPage = typeof PreviousPageSchema.infer

export const PagingSchema = type({ 'next?': NextPageSchema, 'prev?': PreviousPageSchema })
  .describe(
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  )
  .configure({ ref: 'Paging' })

export type Paging = typeof PagingSchema.infer

export const PropertyFilterContextSchema = type({
  objectTypeId: type('string').describe(
    'A string that uniquely identifies the type of object to which the property filter is applied.',
  ),
}).configure({ ref: 'PropertyFilterContext' })

export type PropertyFilterContext = typeof PropertyFilterContextSchema.infer

export const NumberPropertyOperationSchema = type({
  'defaultValue?': type('string').describe(
    'A string representing the default value for the operation.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  operationType: type('string').describe(
    'A string that specifies the type of operation being performed.',
  ),
  operator: type(
    "'HAS_EVER_BEEN_EQUAL_TO' | 'HAS_NEVER_BEEN_EQUAL_TO' | 'IS_EQUAL_TO' | 'IS_GREATER_THAN' | 'IS_GREATER_THAN_OR_EQUAL_TO' | 'IS_LESS_THAN' | 'IS_LESS_THAN_OR_EQUAL_TO' | 'IS_NOT_EQUAL_TO'",
  ).describe(
    "A string representing the operation to be performed on the number property. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'IS_GREATER_THAN', 'IS_GREATER_THAN_OR_EQUAL_TO', 'IS_LESS_THAN', 'IS_LESS_THAN_OR_EQUAL_TO', 'HAS_EVER_BEEN_EQUAL_TO', and 'HAS_NEVER_BEEN_EQUAL_TO'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  propertyType: type("'number'").describe(
    "A string that specifies the type of property operation, with a default value of 'number'.",
  ),
  'renderSpec?': type('string').describe(
    'A string that provides specifications for rendering the operation.',
  ),
  value: type('number').describe('A number that represents the value to be used in the operation.'),
}).configure({ ref: 'NumberPropertyOperation' })

export type NumberPropertyOperation = typeof NumberPropertyOperationSchema.infer

export const StringPropertyOperationSchema = type({
  'defaultValue?': type('string').describe(
    'A string representing the default value to be used if no other value is set.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  operationType: type('string').describe(
    'A string indicating the type of operation being performed.',
  ),
  operator: type(
    "'CONTAINS' | 'DOES_NOT_CONTAIN' | 'ENDS_WITH' | 'HAS_EVER_BEEN_EQUAL_TO' | 'HAS_EVER_CONTAINED' | 'HAS_NEVER_BEEN_EQUAL_TO' | 'HAS_NEVER_CONTAINED' | 'IS_EQUAL_TO' | 'IS_NOT_EQUAL_TO' | 'STARTS_WITH'",
  ).describe(
    "A string representing the operation to be performed, with valid values including 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'DOES_NOT_CONTAIN', 'STARTS_WITH', 'ENDS_WITH', 'HAS_EVER_BEEN_EQUAL_TO', 'HAS_NEVER_BEEN_EQUAL_TO', 'HAS_EVER_CONTAINED', and 'HAS_NEVER_CONTAINED'.",
  ),
  operatorName: type('string').describe('A string representing the name of the operator.'),
  propertyType: type("'string'").describe(
    "A string indicating the type of property, defaulting to 'string'.",
  ),
  'renderSpec?': type('string').describe(
    'A string that provides specifications for rendering the operation.',
  ),
  value: type('string').describe('A string that specifies the value to be used in the operation.'),
}).configure({ ref: 'StringPropertyOperation' })

export type StringPropertyOperation = typeof StringPropertyOperationSchema.infer

export const DateTimePropertyOperationSchema = type({
  'defaultValue?': type('string').describe(
    'A string representing the default value for the operation.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the property.',
  ),
  operationType: type('string').describe(
    'A string indicating the type of operation being performed.',
  ),
  operator: type(
    "'IS_AFTER' | 'IS_AFTER_DATE' | 'IS_BEFORE' | 'IS_BEFORE_DATE' | 'IS_EQUAL_TO'",
  ).describe(
    "A string representing the operation to be performed, such as 'IS_BEFORE', 'IS_AFTER', 'IS_EQUAL_TO', 'IS_BEFORE_DATE', or 'IS_AFTER_DATE'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  propertyType: type("'datetime'").describe(
    "A string indicating the type of property, with a default value of 'datetime'.",
  ),
  'renderSpec?': type('string').describe(
    'A string specifying the rendering specification for the operation.',
  ),
  requiresTimeZoneConversion: type('boolean').describe(
    'A boolean indicating whether the operation requires time zone conversion.',
  ),
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the timestamp for the operation, in int64 format.'),
}).configure({ ref: 'DateTimePropertyOperation' })

export type DateTimePropertyOperation = typeof DateTimePropertyOperationSchema.infer

export const RangedDatePropertyOperationSchema = type({
  'defaultValue?': type('string').describe(
    'A string representing the default value for the operation.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the property.',
  ),
  lowerBoundTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the lower bound of the date range as a Unix timestamp in milliseconds.',
    ),
  operationType: type('string').describe(
    'A string representing the type of operation being performed.',
  ),
  operator: type("'IS_BETWEEN' | 'IS_NOT_BETWEEN'").describe(
    "A string representing the operation to be performed, with valid values including 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  propertyType: type("'datetime-ranged'").describe(
    "A string indicating the type of property, defaulting to 'datetime-ranged'.",
  ),
  'renderSpec?': type('string').describe(
    'A string specifying the rendering specification for the operation.',
  ),
  requiresTimeZoneConversion: type('boolean').describe(
    'A boolean indicating whether time zone conversion is required for this operation.',
  ),
  upperBoundTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the upper bound of the date range as a Unix timestamp in milliseconds.',
    ),
}).configure({ ref: 'RangedDatePropertyOperation' })

export type RangedDatePropertyOperation = typeof RangedDatePropertyOperationSchema.infer

export const ComparativeDatePropertyOperationSchema = type({
  comparisonPropertyName: type('string').describe(
    'A string specifying the name of the property to be compared against.',
  ),
  'defaultComparisonValue?': type('string').describe(
    'A string representing the default value to compare against if the comparison property is not set.',
  ),
  'defaultValue?': type('string').describe(
    'A string representing the default value to use if no specific comparison value is set.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that do not have a value set for the property being compared.',
  ),
  operationType: type('string').describe(
    'A string indicating the type of operation being performed.',
  ),
  operator: type("'IS_AFTER' | 'IS_BEFORE'").describe(
    "A string representing the comparison operator used in the operation. Valid values include 'IS_BEFORE' and 'IS_AFTER'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  propertyType: type("'datetime-comparative'").describe(
    "A string indicating the type of property operation, which is 'datetime-comparative' for this component.",
  ),
  'renderSpec?': type('string').describe(
    'A string providing specifications for rendering the operation.',
  ),
}).configure({ ref: 'ComparativeDatePropertyOperation' })

export type ComparativeDatePropertyOperation = typeof ComparativeDatePropertyOperationSchema.infer

export const ComparativeBoolPropertyOperationSchema = type({
  comparisonPropertyName: type('string').describe(
    'A string specifying the name of the property to compare against.',
  ),
  'defaultValue?': type('string').describe(
    'A string representing the default value to use if no value is set.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set for the property should be included in the operation.',
  ),
  operationType: type('string').describe(
    'A string specifying the type of operation being performed.',
  ),
  operator: type("'IS_EQUAL_TO' | 'IS_NOT_EQUAL_TO'").describe(
    "A string representing the comparison operator to be used. Valid values are 'IS_EQUAL_TO' and 'IS_NOT_EQUAL_TO'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  propertyType: type("'bool-comparative'").describe(
    "A string indicating the type of property operation, defaulting to 'bool-comparative'.",
  ),
  'renderSpec?': type('string').describe(
    'A string that may define how the operation should be rendered, though specifics are not detailed in the spec.',
  ),
}).configure({ ref: 'ComparativeBoolPropertyOperation' })

export type ComparativeBoolPropertyOperation = typeof ComparativeBoolPropertyOperationSchema.infer

export const ComparativeNumberPropertyOperationSchema = type({
  comparisonPropertyName: type('string').describe(
    'A string representing the name of the property to compare against.',
  ),
  'defaultValue?': type('string').describe(
    'A string representing the default value to use if no comparison value is set.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the property being compared.',
  ),
  operationType: type('string').describe(
    'A string representing the type of operation being performed.',
  ),
  operator: type(
    "'IS_EQUAL_TO' | 'IS_GREATER_THAN' | 'IS_GREATER_THAN_OR_EQUAL_TO' | 'IS_LESS_THAN' | 'IS_LESS_THAN_OR_EQUAL_TO' | 'IS_NOT_EQUAL_TO'",
  ).describe(
    "A string representing the comparison operator. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'IS_GREATER_THAN', 'IS_GREATER_THAN_OR_EQUAL_TO', 'IS_LESS_THAN', and 'IS_LESS_THAN_OR_EQUAL_TO'.",
  ),
  operatorName: type('string').describe('A string representing the name of the operator.'),
  propertyType: type("'number-comparative'").describe(
    "A string indicating the type of property operation. Defaults to 'number-comparative'.",
  ),
  'renderSpec?': type('string').describe(
    'A string that specifies how the operation should be rendered.',
  ),
}).configure({ ref: 'ComparativeNumberPropertyOperation' })

export type ComparativeNumberPropertyOperation =
  typeof ComparativeNumberPropertyOperationSchema.infer

export const ComparativeStringPropertyOperationSchema = type({
  comparisonPropertyName: type('string').describe(
    'The name of the property to compare against, represented as a string.',
  ),
  'defaultValue?': type('string').describe(
    'A string representing the default value to use in the operation if no value is set.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that do not have a value set for the property.',
  ),
  operationType: type('string').describe(
    'A string representing the type of operation being performed.',
  ),
  operator: type(
    "'CONTAINS' | 'DOES_NOT_CONTAIN' | 'ENDS_WITH' | 'IS_EQUAL_TO' | 'IS_NOT_EQUAL_TO' | 'STARTS_WITH'",
  ).describe(
    "A string representing the comparison operation to perform. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'DOES_NOT_CONTAIN', 'STARTS_WITH', and 'ENDS_WITH'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  propertyType: type("'string-comparative'").describe(
    "A string indicating the type of property operation, defaulting to 'string-comparative'.",
  ),
  'renderSpec?': type('string').describe(
    'A string specifying how the operation should be rendered.',
  ),
}).configure({ ref: 'ComparativeStringPropertyOperation' })

export type ComparativeStringPropertyOperation =
  typeof ComparativeStringPropertyOperationSchema.infer

export const ComparativePropertyUpdatedOperationSchema = type({
  comparisonPropertyName: type('string').describe(
    'A string representing the name of the property to compare against.',
  ),
  'defaultComparisonValue?': type('string').describe(
    'A string that specifies the default comparison value to use if no comparison value is set.',
  ),
  'defaultValue?': type('string').describe(
    'A string that specifies the default value to use if no value is set.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the property.',
  ),
  operationType: type('string').describe(
    'A string representing the type of operation being performed.',
  ),
  operator: type("'IS_AFTER' | 'IS_BEFORE'").describe(
    "A string that defines the comparison operator to use, with valid values being 'IS_BEFORE' and 'IS_AFTER'.",
  ),
  operatorName: type('string').describe(
    'A string that provides a human-readable name for the operator.',
  ),
  propertyType: type("'property-updated-comparative'").describe(
    "A string that specifies the type of property operation, with a default value of 'property-updated-comparative'.",
  ),
  'renderSpec?': type('string').describe(
    'A string that defines the rendering specification for the operation.',
  ),
}).configure({ ref: 'ComparativePropertyUpdatedOperation' })

export type ComparativePropertyUpdatedOperation =
  typeof ComparativePropertyUpdatedOperationSchema.infer

export const RollingDateRangePropertyOperationSchema = type({
  'defaultValue?': type('string').describe(
    'A string representing the default value for the operation.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the property.',
  ),
  numberOfDays: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the number of days for the rolling date range operation.',
  ),
  operationType: type('string').describe(
    'A string indicating the type of operation being performed.',
  ),
  operator: type(
    "'IS_LESS_THAN_X_DAYS_AGO' | 'IS_LESS_THAN_X_DAYS_FROM_NOW' | 'IS_MORE_THAN_X_DAYS_AGO' | 'IS_MORE_THAN_X_DAYS_FROM_NOW'",
  ).describe(
    "A string specifying the operation to perform, with valid values including 'IS_LESS_THAN_X_DAYS_AGO', 'IS_MORE_THAN_X_DAYS_AGO', 'IS_LESS_THAN_X_DAYS_FROM_NOW', and 'IS_MORE_THAN_X_DAYS_FROM_NOW'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  propertyType: type("'datetime-rolling'").describe(
    "A string indicating the type of property, with a default value of 'datetime-rolling'.",
  ),
  'renderSpec?': type('string').describe(
    'A string that specifies the rendering specification for the operation.',
  ),
  requiresTimeZoneConversion: type('boolean').describe(
    'A boolean indicating whether the operation requires time zone conversion.',
  ),
}).configure({ ref: 'RollingDateRangePropertyOperation' })

export type RollingDateRangePropertyOperation = typeof RollingDateRangePropertyOperationSchema.infer

export const RollingPropertyUpdatedOperationSchema = type({
  'defaultValue?': type('string').describe(
    'A string that provides a default value for the operation.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  numberOfDays: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of days to consider for the operation.',
  ),
  operationType: type('string').describe(
    'A string that specifies the type of operation being performed.',
  ),
  operator: type("'NOT_UPDATED_IN_LAST_X_DAYS' | 'UPDATED_IN_LAST_X_DAYS'").describe(
    "A string specifying the operation to be performed, with valid values being 'UPDATED_IN_LAST_X_DAYS' and 'NOT_UPDATED_IN_LAST_X_DAYS'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  propertyType: type("'rolling-property-updated'").describe(
    "A string indicating the type of property operation, which is 'rolling-property-updated'.",
  ),
  'renderSpec?': type('string').describe(
    'A string that specifies the rendering specification for the operation.',
  ),
}).configure({ ref: 'RollingPropertyUpdatedOperation' })

export type RollingPropertyUpdatedOperation = typeof RollingPropertyUpdatedOperationSchema.infer

export const EnumerationPropertyOperationSchema = type({
  'defaultValue?': type('string').describe(
    'A string representing the default value for the operation.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the property.',
  ),
  operationType: type('string').describe(
    'A string indicating the type of operation being performed.',
  ),
  operator: type(
    "'CONTAINS_ALL' | 'DOES_NOT_CONTAIN_ALL' | 'HAS_EVER_BEEN_ANY_OF' | 'HAS_EVER_BEEN_EXACTLY' | 'HAS_EVER_CONTAINED_ALL' | 'HAS_NEVER_BEEN_ANY_OF' | 'HAS_NEVER_BEEN_EXACTLY' | 'HAS_NEVER_CONTAINED_ALL' | 'IS_ANY_OF' | 'IS_EXACTLY' | 'IS_NONE_OF' | 'IS_NOT_EXACTLY'",
  ).describe(
    "A string specifying the operation to perform, with valid values including 'IS_ANY_OF', 'IS_NONE_OF', 'IS_EXACTLY', 'IS_NOT_EXACTLY', 'CONTAINS_ALL', 'DOES_NOT_CONTAIN_ALL', 'HAS_EVER_BEEN_ANY_OF', 'HAS_NEVER_BEEN_ANY_OF', 'HAS_EVER_BEEN_EXACTLY', 'HAS_NEVER_BEEN_EXACTLY', 'HAS_EVER_CONTAINED_ALL', and 'HAS_NEVER_CONTAINED_ALL'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  propertyType: type("'enumeration'").describe(
    "A string indicating the type of property, which is 'enumeration' for this operation.",
  ),
  'renderSpec?': type('string').describe(
    'A string that specifies the rendering specifications for the operation.',
  ),
  values: type('string[]').describe(
    'An array of strings representing the values to be used in the operation.',
  ),
}).configure({ ref: 'EnumerationPropertyOperation' })

export type EnumerationPropertyOperation = typeof EnumerationPropertyOperationSchema.infer

export const RangedNumberPropertyOperationSchema = type({
  'defaultValue?': type('string').describe(
    'A string representing the default value for the operation.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  lowerBound: type('number').describe('A number that specifies the lower bound of the range.'),
  operationType: type('string').describe(
    'A string that describes the type of operation being performed.',
  ),
  operator: type("'IS_BETWEEN' | 'IS_NOT_BETWEEN'").describe(
    "A string that defines the operation to be performed, with valid values including 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  propertyType: type("'number-ranged'").describe(
    "A string that specifies the type of property operation, with a default value of 'number-ranged'.",
  ),
  'renderSpec?': type('string').describe(
    'A string that provides specifications for rendering the operation.',
  ),
  upperBound: type('number').describe('A number that specifies the upper bound of the range.'),
}).configure({ ref: 'RangedNumberPropertyOperation' })

export type RangedNumberPropertyOperation = typeof RangedNumberPropertyOperationSchema.infer

export const MultiStringPropertyOperationSchema = type({
  coalescingRefineBy: type(NumOccurrencesRefineBySchema)
    .or(SetOccurrencesRefineBySchema)
    .describe(
      "A refinement option for coalescing operations, which can be either 'NumOccurrencesRefineBy' or 'SetOccurrencesRefineBy'.",
    ),
  'defaultValue?': type('string').describe('A default value to be used if no other value is set.'),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether objects with no value set should be included in the operation.',
  ),
  operationType: type('string').describe('The type of operation being performed.'),
  operator: type(
    "'CONTAINS' | 'CONTAINS_EXACTLY' | 'DOES_NOT_CONTAIN' | 'DOES_NOT_CONTAIN_EXACTLY' | 'ENDS_WITH' | 'IS_EQUAL_TO' | 'IS_NOT_EQUAL_TO' | 'STARTS_WITH'",
  ).describe(
    "The operator used in the operation. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'CONTAINS_EXACTLY', 'DOES_NOT_CONTAIN', 'DOES_NOT_CONTAIN_EXACTLY', 'STARTS_WITH', and 'ENDS_WITH'.",
  ),
  operatorName: type('string').describe('The name of the operator used in the operation.'),
  propertyType: type("'multistring'").describe(
    "The type of property being operated on, which is 'multistring' for this operation.",
  ),
  'pruningRefineBy?': type(
    type(
      type(
        type(
          type(
            type(RelativeComparativeTimestampRefineBySchema).or(
              RelativeRangedTimestampRefineBySchema,
            ),
          ).or(AbsoluteComparativeTimestampRefineBySchema),
        ).or(AbsoluteRangedTimestampRefineBySchema),
      ).or(AllHistoryRefineBySchema),
    ).or(TimePointOperationSchema),
  )
    .or(RangedTimeOperationSchema)
    .describe(
      "A refinement option that further specifies the operation, which can be one of several types such as 'RelativeComparativeTimestampRefineBy', 'RelativeRangedTimestampRefineBy', 'AbsoluteComparativeTimestampRefineBy', 'AbsoluteRangedTimestampRefineBy', 'AllHistoryRefineBy', 'TimePointOperation', or 'RangedTimeOperation'.",
    ),
  'renderSpec?': type('string').describe(
    'A specification for how the operation should be rendered.',
  ),
  values: type('string[]').describe(
    'An array of string values that are involved in the operation.',
  ),
}).configure({ ref: 'MultiStringPropertyOperation' })

export type MultiStringPropertyOperation = typeof MultiStringPropertyOperationSchema.infer

export const DatePropertyOperationSchema = type({
  day: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the day component of the date.',
  ),
  'defaultValue?': type('string').describe(
    'A string representing the default value to use if no specific value is set.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean indicating whether to include objects that have no value set for the property.',
  ),
  month: type(
    "'APR' | 'AUG' | 'DEC' | 'FEB' | 'JAN' | 'JUL' | 'JUN' | 'MAR' | 'MAY' | 'NOV' | 'OCT' | 'SEP'",
  ).describe('An integer specifying the month component of the date.'),
  operationType: type('string').describe(
    'A string indicating the type of operation being performed.',
  ),
  operator: type("'AFTER' | 'BEFORE' | 'EQUAL'").describe(
    "A string representing the operation to be performed, with valid values including 'IS_BEFORE', 'IS_AFTER', and 'IS_EQUAL_TO'.",
  ),
  operatorName: type('string').describe(
    'A string that provides a human-readable name for the operator.',
  ),
  propertyType: type("'date'").describe(
    "A string indicating the type of property, which defaults to 'date'.",
  ),
  'renderSpec?': type('string').describe(
    'A string that specifies how the operation should be rendered or displayed.',
  ),
  year: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the year component of the date.',
  ),
}).configure({ ref: 'DatePropertyOperation' })

export type DatePropertyOperation = typeof DatePropertyOperationSchema.infer

export const RegexPropertyOperationSchema = type({
  caseSensitive: type('boolean').describe(
    'A boolean indicating whether the regex matching should be case-sensitive.',
  ),
  'defaultValue?': type('string').describe(
    'A string specifying the default value to be used if no value is set.',
  ),
  includeObjectsWithNoValueSet: type('boolean').describe(
    'A boolean that determines whether objects with no value set should be included in the operation.',
  ),
  operationType: type('string').describe(
    'A string indicating the type of operation being performed.',
  ),
  operator: type("'DOES_NOT_MATCH_REGEX' | 'MATCHES_REGEX'").describe(
    "A string specifying the operation to perform, with valid values being 'MATCHES_REGEX' and 'DOES_NOT_MATCH_REGEX'.",
  ),
  operatorName: type('string').describe(
    'A string representing the name of the operator used in the operation.',
  ),
  pattern: type('string').describe(
    'A string representing the regex pattern to be used in the operation.',
  ),
  propertyType: type("'regex'").describe(
    "A string indicating the type of property operation, which is 'regex' for this component.",
  ),
  'renderSpec?': type('string').describe(
    'A string that may define how the operation is rendered, though its specific use is not detailed.',
  ),
}).configure({ ref: 'RegexPropertyOperation' })

export type RegexPropertyOperation = typeof RegexPropertyOperationSchema.infer

export const PropertyFilterSchema = type({
  'context?': PropertyFilterContextSchema,
  'filterInsightsId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('An integer representing the ID for insights related to the filter.'),
  filterType: type("'PROPERTY'").describe(
    "A string that specifies the type of filter being applied. The default value is 'PROPERTY'.",
  ),
  'frameworkFilterId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer that uniquely identifies the framework filter.'),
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
                                    type(
                                      type(
                                        type(BoolPropertyOperationSchema).or(
                                          NumberPropertyOperationSchema,
                                        ),
                                      ).or(StringPropertyOperationSchema),
                                    ).or(DateTimePropertyOperationSchema),
                                  ).or(RangedDatePropertyOperationSchema),
                                ).or(ComparativeDatePropertyOperationSchema),
                              ).or(ComparativeBoolPropertyOperationSchema),
                            ).or(ComparativeNumberPropertyOperationSchema),
                          ).or(ComparativeStringPropertyOperationSchema),
                        ).or(ComparativePropertyUpdatedOperationSchema),
                      ).or(RollingDateRangePropertyOperationSchema),
                    ).or(RollingPropertyUpdatedOperationSchema),
                  ).or(EnumerationPropertyOperationSchema),
                ).or(AllPropertyTypesOperationSchema),
              ).or(RangedNumberPropertyOperationSchema),
            ).or(MultiStringPropertyOperationSchema),
          ).or(DatePropertyOperationSchema),
        ).or(CalendarDatePropertyOperationSchema),
      ).or(TimePointOperationSchema),
    ).or(RangedTimeOperationSchema),
  )
    .or(RegexPropertyOperationSchema)
    .describe(
      'Defines the operation to be performed on the property. It can be one of several types, such as BoolPropertyOperation, NumberPropertyOperation, StringPropertyOperation, etc.',
    ),
  property: type('string').describe(
    'A string representing the name of the property to which the filter is applied.',
  ),
}).configure({ ref: 'PropertyFilter' })

export type PropertyFilter = typeof PropertyFilterSchema.infer

export const ComboEventRuleSchema = type({
  count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the number of times the event must occur for the rule to be satisfied.',
  ),
  eventTypeId: type('string').describe(
    'The unique identifier for the type of event this rule applies to.',
  ),
  'lookbackWindowDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('An integer representing the number of days to look back when evaluating the rule.'),
  propertyFilters: type(PropertyFilterSchema)
    .array()
    .describe(
      'An array of property filters that must be satisfied for the rule to apply. Each filter specifies conditions on event properties.',
    ),
}).configure({ ref: 'ComboEventRule' })

export type ComboEventRule = typeof ComboEventRuleSchema.infer

export const ComboEventRuleBranchSchema = scope({
  ComboEventRuleSchema: ComboEventRuleSchema,
  ComboEventRuleBranchSchema: {
    composingRules: [
      'ComboEventRuleSchema[]',
      '@',
      'An array of ComboEventRule objects that define the individual rules composing this branch.',
    ],
    operationType: [
      "'AND' | 'OR'",
      '@',
      "The type of logical operation applied to the rule branches and composing rules. Valid values are 'AND' and 'OR'.",
    ],
    ruleBranches: [
      'ComboEventRuleBranchSchema[]',
      '@',
      'An array of nested ComboEventRuleBranch objects, allowing for hierarchical rule definitions.',
    ],
  },
})
  .export()
  .ComboEventRuleBranchSchema.configure({ ref: 'ComboEventRuleBranch' })

export type ComboEventRuleBranch = typeof ComboEventRuleBranchSchema.infer

export const ExternalPrimaryObjectResolutionRuleSchema = type({
  eventPropertyName: type('string').describe(
    'The name of the property on the event that is used for resolution. It is a string.',
  ),
  targetObjectPropertyName: type('string').describe(
    'The name of the property on the target object that is used for resolution. It is a string.',
  ),
}).configure({ ref: 'ExternalPrimaryObjectResolutionRule' })

export type ExternalPrimaryObjectResolutionRule =
  typeof ExternalPrimaryObjectResolutionRuleSchema.infer

export const ExternalObjectResolutionMappingResponseSchema = type({
  primaryObjectRule: ExternalPrimaryObjectResolutionRuleSchema,
}).configure({ ref: 'ExternalObjectResolutionMappingResponse' })

export type ExternalObjectResolutionMappingResponse =
  typeof ExternalObjectResolutionMappingResponseSchema.infer

export const PropertyModificationMetadataSchema = type({
  archivable: type('boolean').describe(
    'A boolean indicating whether the property can be archived.',
  ),
  readOnlyDefinition: type('boolean').describe(
    'A boolean indicating whether the definition of the property is read-only.',
  ),
  'readOnlyOptions?': type('boolean').describe(
    'A boolean indicating whether the options of the property are read-only.',
  ),
  readOnlyValue: type('boolean').describe(
    'A boolean indicating whether the value of the property is read-only.',
  ),
}).configure({ ref: 'PropertyModificationMetadata' })

export type PropertyModificationMetadata = typeof PropertyModificationMetadataSchema.infer

export const OptionSchema = type({
  'description?': type('string').describe(
    'A detailed description of the option, providing additional context.',
  ),
  'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer that determines the order in which the option appears relative to other options.',
  ),
  hidden: type('boolean').describe('A boolean indicating whether the option is hidden from users.'),
  label: type('string').describe('The display name of the option, shown to users.'),
  value: type('string').describe(
    'The internal value associated with the option, used in data processing.',
  ),
})
  .describe('A HubSpot property option')
  .configure({ ref: 'Option' })

export type Option = typeof OptionSchema.infer

export const PropertySchema = type({
  'archived?': type('boolean').describe('Indicates whether the property is archived.'),
  'archivedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this property was archived, in ISO 8601 format.'),
  'calculated?': type('boolean').describe('Indicates whether the property is calculated.'),
  'calculationFormula?': type('string').describe(
    "The formula used to calculate the property's value, if applicable.",
  ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this property was created, in ISO 8601 format.'),
  'createdUserId?': type('string').describe('The ID of the user who created this property.'),
  'currencyPropertyName?': type('string').describe(
    'The name of the currency property associated with this property.',
  ),
  'dataSensitivity?': type("'highly_sensitive' | 'non_sensitive' | 'sensitive'").describe(
    "The sensitivity level of the data, with valid values including 'non_sensitive', 'sensitive', and 'highly_sensitive'.",
  ),
  'dateDisplayHint?': type(
    "'absolute' | 'absolute_with_relative' | 'time_since' | 'time_until'",
  ).describe(
    "A hint for displaying date properties, with valid values including 'absolute', 'absolute_with_relative', 'time_since', and 'time_until'.",
  ),
  description: type('string').describe('A description of the property.'),
  'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The order in which this property is displayed relative to other properties.',
  ),
  'externalOptions?': type('boolean').describe(
    'Indicates whether the property options are external.',
  ),
  fieldType: type('string').describe('The field type of the property.'),
  'formField?': type('boolean').describe('Indicates whether the property is a form field.'),
  groupName: type('string').describe('The name of the group to which this property belongs.'),
  'hasUniqueValue?': type('boolean').describe('Indicates whether the property has a unique value.'),
  'hidden?': type('boolean').describe('Indicates whether the property is hidden.'),
  'hubspotDefined?': type('boolean').describe(
    'Indicates whether the property is defined by HubSpot.',
  ),
  label: type('string').describe('The display label for the property.'),
  'modificationMetadata?': PropertyModificationMetadataSchema,
  name: type('string').describe('The unique name of the property.'),
  'numberDisplayHint?': type(
    "'currency' | 'duration' | 'formatted' | 'percentage' | 'probability' | 'unformatted'",
  ).describe(
    "A hint for displaying number properties, with valid values including 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
  ),
  options: type(OptionSchema)
    .array()
    .describe(
      'An array of options available for this property, applicable if the property supports multiple values.',
    ),
  'referencedObjectType?': type('string').describe(
    'The type of object that this property references.',
  ),
  'sensitiveDataCategories?': type('string[]').describe(
    'An array of categories indicating the sensitivity of the data.',
  ),
  'showCurrencySymbol?': type('boolean').describe(
    'Indicates whether a currency symbol is shown for the property.',
  ),
  'textDisplayHint?': type(
    "'domain_name' | 'email' | 'ip_address' | 'multi_line' | 'phone_number' | 'physical_address' | 'postal_code' | 'unformatted_single_line'",
  ).describe(
    "A hint for displaying text properties, with valid values including 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
  ),
  type: type('string').describe('The data type of the property.'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when this property was last updated, in ISO 8601 format.'),
  'updatedUserId?': type('string').describe('The ID of the user who last updated this property.'),
})
  .describe('A HubSpot property')
  .configure({ ref: 'Property' })

export type Property = typeof PropertySchema.infer

export const ExternalBehavioralEventTypeDefinitionSchema = type({
  archived: type('boolean').describe('A boolean indicating whether the event type is archived.'),
  associations: type(AssociationDefinitionSchema)
    .array()
    .describe('An array of association definitions related to the event type.'),
  'comboEventRules?': ComboEventRuleBranchSchema,
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'A string representing the date and time when the event type was created, in ISO 8601 format.',
  ),
  'createdUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the ID of the user who created the event type.',
  ),
  'customMatchingId?': ExternalObjectResolutionMappingResponseSchema,
  'description?': type('string').describe('A string providing a description of the event type.'),
  'detailTemplate?': type('string').describe(
    'A string template used for the details of the event.',
  ),
  fullyQualifiedName: type('string').describe(
    'A string representing the fully qualified name of the event type.',
  ),
  'headerTemplate?': type('string').describe('A string template used for the header of the event.'),
  id: type('string').describe('A string representing the unique identifier of the event type.'),
  labels: BehavioralEventTypeDefinitionLabelsSchema,
  name: type('string').describe('A string representing the name of the event type.'),
  objectTypeId: type('string').describe(
    'A string representing the object type ID associated with the event type.',
  ),
  'primaryObject?': type('string').describe(
    'A string representing the primary object associated with the event type.',
  ),
  'primaryObjectId?': type('string').describe(
    'A string representing the ID of the primary object associated with the event type.',
  ),
  properties: type(PropertySchema)
    .array()
    .describe('An array of property objects associated with the event type.'),
  'trackingType?': type(
    "'APP_EVENT' | 'AUTOCAPTURE_EVENT' | 'CLICKED_ELEMENT' | 'COMBO_EVENT' | 'CUSTOM_SCRIPT' | 'CUSTOM_SIGNAL' | 'IMPORT' | 'MANUAL' | 'POLLING' | 'PROPERTY_CHANGE' | 'VISITED_URL' | 'WEBHOOK'",
  ).describe(
    "A string indicating the tracking type of the event. Valid values include 'VISITED_URL', 'CLICKED_ELEMENT', 'CUSTOM_SCRIPT', 'MANUAL', 'IMPORT', 'PROPERTY_CHANGE', 'COMBO_EVENT', 'WEBHOOK', 'APP_EVENT', 'AUTOCAPTURE_EVENT', 'CUSTOM_SIGNAL', and 'POLLING'.",
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'A string representing the date and time when the event type was last updated, in ISO 8601 format.',
  ),
  'updatedUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the ID of the user who last updated the event type.',
  ),
}).configure({ ref: 'ExternalBehavioralEventTypeDefinition' })

export type ExternalBehavioralEventTypeDefinition =
  typeof ExternalBehavioralEventTypeDefinitionSchema.infer

export const CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema = type({
  'paging?': PagingSchema,
  results: type(ExternalBehavioralEventTypeDefinitionSchema)
    .array()
    .describe(
      'An array containing the external behavioral event type definitions returned in the current page.',
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of external behavioral event type definitions available.',
  ),
}).configure({ ref: 'CollectionResponseWithTotalExternalBehavioralEventTypeDefinition' })

export type CollectionResponseWithTotalExternalBehavioralEventTypeDefinition =
  typeof CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe(
    'The status code associated with the error detail. This is a string property.',
  ),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition, represented as an object where each key is a context name and each value is an array of strings providing additional details.',
  ),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found. This is a string property.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. This is a required string property.',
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
  category: type('string').describe('The error category.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition, represented as an object with additional properties.',
  ),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets.',
  ),
  'errors?': type(ErrorDetailSchema)
    .array()
    .describe(
      'Further information about the error, represented as an array of ErrorDetail objects.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error.',
  ),
})
  .describe(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  )
  .configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const OptionInputSchema = type({
  'description?': type('string').describe(
    'A string providing additional information about the option.',
  ),
  displayOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the order in which the option should be displayed relative to other options.',
  ),
  hidden: type('boolean').describe('A boolean indicating whether the option is hidden from view.'),
  label: type('string').describe('A string representing the display label for the option.'),
  value: type('string').describe(
    'A string representing the unique value associated with the option.',
  ),
}).configure({ ref: 'OptionInput' })

export type OptionInput = typeof OptionInputSchema.infer

export const ExternalBehavioralEventPropertyCreateSchema = type({
  'description?': type('string').describe(
    'A string providing additional information about the property.',
  ),
  label: type('string').describe(
    'A string representing the display name of the property. This field is required.',
  ),
  'name?': type('string').describe('A string representing the unique name of the property.'),
  'options?': type(OptionInputSchema)
    .array()
    .describe('An array of OptionInput objects that define the possible values for the property.'),
  type: type('string').describe(
    'A string indicating the data type of the property. This field is required.',
  ),
}).configure({ ref: 'ExternalBehavioralEventPropertyCreate' })

export type ExternalBehavioralEventPropertyCreate =
  typeof ExternalBehavioralEventPropertyCreateSchema.infer

export const ExternalBehavioralEventPropertyDefinitionPatchSchema = type({
  'description?': type('string').describe(
    'A string providing additional information about the event property.',
  ),
  'displayOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'hidden?': 'boolean',
  'label?': type('string').describe(
    'A string representing the display name of the event property.',
  ),
  'options?': type(OptionInputSchema)
    .array()
    .describe(
      'An array of OptionInput objects, each defining a selectable option for the event property.',
    ),
}).configure({ ref: 'ExternalBehavioralEventPropertyDefinitionPatch' })

export type ExternalBehavioralEventPropertyDefinitionPatch =
  typeof ExternalBehavioralEventPropertyDefinitionPatchSchema.infer

export const ExternalObjectResolutionMappingRequestSchema = type({
  primaryObjectRule: ExternalPrimaryObjectResolutionRuleSchema,
}).configure({ ref: 'ExternalObjectResolutionMappingRequest' })

export type ExternalObjectResolutionMappingRequest =
  typeof ExternalObjectResolutionMappingRequestSchema.infer

export const ExternalBehavioralEventTypeDefinitionEggSchema = type({
  'customMatchingId?': ExternalObjectResolutionMappingRequestSchema,
  'description?': type('string').describe('A string providing a description of the event type.'),
  includeDefaultProperties: type('boolean').describe(
    'A boolean indicating whether default properties should be included.',
  ),
  label: type('string').describe('A string representing the label of the event type.'),
  'name?': type('string').describe('A string representing the name of the event type.'),
  'primaryObject?': type('string').describe(
    'A string indicating the primary object associated with the event type.',
  ),
  propertyDefinitions: type(ExternalBehavioralEventPropertyCreateSchema)
    .array()
    .describe(
      'An array of property definitions, each represented by an ExternalBehavioralEventPropertyCreate object.',
    ),
}).configure({ ref: 'ExternalBehavioralEventTypeDefinitionEgg' })

export type ExternalBehavioralEventTypeDefinitionEgg =
  typeof ExternalBehavioralEventTypeDefinitionEggSchema.infer

export const PropertyPatchSchema = type({
  'description?': type('string').describe(
    'A string providing a detailed description of the property.',
  ),
  'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the order in which the property should be displayed.',
  ),
  'hidden?': type('boolean').describe(
    'A boolean indicating whether the property is hidden from view.',
  ),
  'label?': type('string').describe(
    'A human-readable label for the property, represented as a string.',
  ),
  name: type('string').describe(
    'The unique name of the property being modified. It is a required string field.',
  ),
  'options?': type(OptionInputSchema)
    .array()
    .describe(
      'An array of OptionInput objects, each representing possible options for the property.',
    ),
}).configure({ ref: 'PropertyPatch' })

export type PropertyPatch = typeof PropertyPatchSchema.infer

export const ExternalBehavioralEventTypeDefinitionPatchSchema = type({
  'description?': type('string').describe('A string providing a description of the event type.'),
  'detailTemplate?': type('string').describe(
    'A string specifying the template for the details of the event type.',
  ),
  'headerTemplate?': type('string').describe(
    'A string defining the template for the header of the event type.',
  ),
  'label?': type('string').describe('A string representing the label of the event type.'),
  propertyOrder: type(PropertyPatchSchema)
    .array()
    .describe(
      'An array of PropertyPatch objects that specifies the order of properties for the event type.',
    ),
}).configure({ ref: 'ExternalBehavioralEventTypeDefinitionPatch' })

export type ExternalBehavioralEventTypeDefinitionPatch =
  typeof ExternalBehavioralEventTypeDefinitionPatchSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'analytics.behavioral_events.send': '',
        'behavioral_events.event_definitions.read_write': '',
      },
    },
  },
}
export const PrivateAppsSecurityScheme = { type: 'apiKey', name: 'private-app', in: 'header' }
export const PrivateAppsLegacySecurityScheme = {
  type: 'apiKey',
  name: 'private-app-legacy',
  in: 'header',
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
