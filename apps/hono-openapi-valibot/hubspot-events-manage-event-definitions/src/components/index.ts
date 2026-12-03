import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AbsoluteComparativeTimestampRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      comparison: v.pipe(
        v.picklist(['AFTER', 'BEFORE']),
        v.description(
          "A string indicating the type of comparison to be made with the timestamp. Valid values are 'BEFORE' and 'AFTER'.",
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
          'An integer representing the specific timestamp to be used in the comparison, formatted as an int64.',
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.optional(
          v.literal('AbsoluteComparativeTimestampRefineBy'),
          'AbsoluteComparativeTimestampRefineBy',
        ),
        v.description(
          "A string that specifies the type of refinement, with a default value of 'AbsoluteComparativeTimestampRefineBy'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'AbsoluteComparativeTimestampRefineBy' }),
)

export type AbsoluteComparativeTimestampRefineBy = v.InferOutput<
  typeof AbsoluteComparativeTimestampRefineBySchema
>

export const AbsoluteRangedTimestampRefineBySchema = v.pipe(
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
          'An integer representing the lower bound of the timestamp range, in milliseconds since the Unix epoch.',
        ),
        v.metadata({ examples: [null] }),
      ),
      rangeType: v.pipe(
        v.picklist(['BETWEEN', 'NOT_BETWEEN']),
        v.description(
          "A string that indicates the type of range comparison. Valid values are 'BETWEEN' and 'NOT_BETWEEN'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.optional(v.literal('AbsoluteRangedTimestampRefineBy'), 'AbsoluteRangedTimestampRefineBy'),
        v.description(
          "A string that specifies the type of the component, which is 'AbsoluteRangedTimestampRefineBy'.",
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
          'An integer representing the upper bound of the timestamp range, in milliseconds since the Unix epoch.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'AbsoluteRangedTimestampRefineBy' }),
)

export type AbsoluteRangedTimestampRefineBy = v.InferOutput<
  typeof AbsoluteRangedTimestampRefineBySchema
>

export const AllHistoryRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(
        v.optional(v.literal('AllHistoryRefineBy'), 'AllHistoryRefineBy'),
        v.description(
          "A string that specifies the type of refinement. The default value is 'AllHistoryRefineBy', and it is the only valid value for this property.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'AllHistoryRefineBy' }),
)

export type AllHistoryRefineBy = v.InferOutput<typeof AllHistoryRefineBySchema>

export const NumOccurrencesRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      maxOccurrences: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer indicating the maximum number of times an event can occur.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minOccurrences: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer indicating the minimum number of times an event must occur.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      type: v.pipe(
        v.optional(v.literal('NumOccurrencesRefineBy'), 'NumOccurrencesRefineBy'),
        v.description(
          "A string that specifies the type of refinement, which is 'NumOccurrencesRefineBy'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'NumOccurrencesRefineBy' }),
)

export type NumOccurrencesRefineBy = v.InferOutput<typeof NumOccurrencesRefineBySchema>

export const SetOccurrencesRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      setType: v.pipe(
        v.picklist([
          'ALL',
          'ALL_INCLUDE_EMPTY',
          'ANY',
          'ANY_INCLUDE_EMPTY',
          'NONE',
          'NONE_EXCLUDE_EMPTY',
        ]),
        v.description(
          "A string that indicates the set type for the refinement operation. Valid values include 'ALL', 'ALL_INCLUDE_EMPTY', 'ANY', 'NONE', 'NONE_EXCLUDE_EMPTY', and 'ANY_INCLUDE_EMPTY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.optional(v.literal('SetOccurrencesRefineBy'), 'SetOccurrencesRefineBy'),
        v.description(
          "A string that specifies the type of refinement operation. The default value is 'SetOccurrencesRefineBy'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'SetOccurrencesRefineBy' }),
)

export type SetOccurrencesRefineBy = v.InferOutput<typeof SetOccurrencesRefineBySchema>

export const TimeOffsetSchema = v.pipe(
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
        v.description(
          'An integer specifying the amount of time to offset, measured in the unit defined by the timeUnit property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      offsetDirection: v.pipe(
        v.picklist(['FUTURE', 'PAST']),
        v.description(
          "A string indicating the direction of the time offset. Valid values are 'PAST' and 'FUTURE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      timeUnit: v.pipe(
        v.picklist(['DAYS', 'HOURS', 'MINUTES', 'WEEKS']),
        v.description(
          "A string representing the unit of time for the offset. Valid values include 'WEEKS', 'DAYS', 'HOURS', and 'MINUTES'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'TimeOffset' }),
)

export type TimeOffset = v.InferOutput<typeof TimeOffsetSchema>

export const RelativeComparativeTimestampRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      comparison: v.pipe(
        v.picklist(['AFTER', 'BEFORE']),
        v.description(
          "A string indicating the type of comparison to be made, with valid values being 'BEFORE' or 'AFTER'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      timeOffset: TimeOffsetSchema,
      type: v.pipe(
        v.optional(
          v.literal('RelativeComparativeTimestampRefineBy'),
          'RelativeComparativeTimestampRefineBy',
        ),
        v.description(
          "A string indicating the type of refinement operation, which is 'RelativeComparativeTimestampRefineBy'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'RelativeComparativeTimestampRefineBy' }),
)

export type RelativeComparativeTimestampRefineBy = v.InferOutput<
  typeof RelativeComparativeTimestampRefineBySchema
>

export const RelativeRangedTimestampRefineBySchema = v.pipe(
  v.pipe(
    v.object({
      lowerBoundOffset: TimeOffsetSchema,
      rangeType: v.pipe(
        v.picklist(['BETWEEN', 'NOT_BETWEEN']),
        v.description(
          "A string indicating the type of range operation, with valid values 'BETWEEN' and 'NOT_BETWEEN'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.optional(v.literal('RelativeRangedTimestampRefineBy'), 'RelativeRangedTimestampRefineBy'),
        v.description(
          "A string indicating the type of refinement, with a default value of 'RelativeRangedTimestampRefineBy'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      upperBoundOffset: TimeOffsetSchema,
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'RelativeRangedTimestampRefineBy' }),
)

export type RelativeRangedTimestampRefineBy = v.InferOutput<
  typeof RelativeRangedTimestampRefineBySchema
>

export const DatePointSchema = v.pipe(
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
        v.description(
          "A string indicating the type of time representation, with a default value of 'DATE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      timezoneSource: v.pipe(
        v.picklist(['CUSTOM', 'PORTAL', 'USER']),
        v.description(
          "A string specifying the source of the timezone information. Valid values include 'CUSTOM', 'USER', and 'PORTAL'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the year component of the date.'),
        v.metadata({ examples: [null] }),
      ),
      zoneId: v.pipe(
        v.string(),
        v.description('A string representing the identifier for the timezone.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'DatePoint' }),
)

export type DatePoint = v.InferOutput<typeof DatePointSchema>

export const NowReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      hour: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the hour of the current time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      millisecond: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the millisecond of the current time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      minute: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the minute of the current time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('NOW'), 'NOW'),
        v.description(
          "A string indicating the type of reference, which is always 'NOW' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second of the current time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'NowReference' }),
)

export type NowReference = v.InferOutput<typeof NowReferenceSchema>

export const TodayReferenceSchema = v.pipe(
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
        v.description("A string indicating the type of reference, which is always 'TODAY'."),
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
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'TodayReference' }),
)

export type TodayReference = v.InferOutput<typeof TodayReferenceSchema>

export const WeekReferenceSchema = v.pipe(
  v.pipe(
    v.object({
      dayOfWeek: v.pipe(
        v.picklist(['FRIDAY', 'MONDAY', 'SATURDAY', 'SUNDAY', 'THURSDAY', 'TUESDAY', 'WEDNESDAY']),
        v.description(
          "A string representing the day of the week. Valid values include 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', and 'SUNDAY'.",
        ),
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
        v.optional(v.literal('WEEK'), 'WEEK'),
        v.description("A string indicating the type of reference, which is 'WEEK' by default."),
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
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'WeekReference' }),
)

export type WeekReference = v.InferOutput<typeof WeekReferenceSchema>

export const MonthReferenceSchema = v.pipe(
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
          "A string that specifies the type of reference, which is 'MONTH' for this component.",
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
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'MonthReference' }),
)

export type MonthReference = v.InferOutput<typeof MonthReferenceSchema>

export const QuarterReferenceSchema = v.pipe(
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
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the month of the quarter.'),
        v.metadata({ examples: [null] }),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('QUARTER'), 'QUARTER'),
        v.description(
          "A string that specifies the type of reference. The default value is 'QUARTER'.",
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
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'QuarterReference' }),
)

export type QuarterReference = v.InferOutput<typeof QuarterReferenceSchema>

export const FiscalQuarterSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day of the fiscal quarter.'),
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
        v.description('An integer representing the month of the fiscal quarter.'),
        v.metadata({ examples: [null] }),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('FISCAL_QUARTER'), 'FISCAL_QUARTER'),
        v.description(
          "A string that indicates the type of reference, which is 'FISCAL_QUARTER' for this component.",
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
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'FiscalQuarter' }),
)

export type FiscalQuarter = v.InferOutput<typeof FiscalQuarterSchema>

export const YearReferenceSchema = v.pipe(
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
        v.description("A string indicating the type of reference, which is 'YEAR' by default."),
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
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'YearReference' }),
)

export type YearReference = v.InferOutput<typeof YearReferenceSchema>

export const FiscalYearSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the day of the fiscal year.'),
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
        v.description('An integer representing the month of the fiscal year.'),
        v.metadata({ examples: [null] }),
      ),
      referenceType: v.pipe(
        v.optional(v.literal('FISCAL_YEAR'), 'FISCAL_YEAR'),
        v.description("A string indicating the type of reference, defaulting to 'FISCAL_YEAR'."),
        v.metadata({ examples: [null] }),
      ),
      second: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the second component of the time.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'FiscalYear' }),
)

export type FiscalYear = v.InferOutput<typeof FiscalYearSchema>

export const IndexOffsetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        days: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of days for the time offset.'),
          v.metadata({ examples: [null] }),
        ),
        hours: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of hours for the time offset.'),
          v.metadata({ examples: [null] }),
        ),
        milliseconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of milliseconds for the time offset.'),
          v.metadata({ examples: [null] }),
        ),
        minutes: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of minutes for the time offset.'),
          v.metadata({ examples: [null] }),
        ),
        months: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of months for the time offset.'),
          v.metadata({ examples: [null] }),
        ),
        quarters: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of quarters for the time offset.'),
          v.metadata({ examples: [null] }),
        ),
        seconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of seconds for the time offset.'),
          v.metadata({ examples: [null] }),
        ),
        weeks: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of weeks for the time offset.'),
          v.metadata({ examples: [null] }),
        ),
        years: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the number of years for the time offset.'),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'IndexOffset' }),
)

export type IndexOffset = v.InferOutput<typeof IndexOffsetSchema>

export const IndexedTimePointSchema = v.pipe(
  v.pipe(
    v.object({
      indexReference: v.pipe(
        v.union([
          NowReferenceSchema,
          TodayReferenceSchema,
          WeekReferenceSchema,
          MonthReferenceSchema,
          QuarterReferenceSchema,
          FiscalQuarterSchema,
          YearReferenceSchema,
          FiscalYearSchema,
        ]),
        v.description(
          'An object that serves as the reference point for the indexed time, which can be one of several types such as NowReference, TodayReference, WeekReference, MonthReference, QuarterReference, FiscalQuarter, YearReference, or FiscalYear.',
        ),
        v.metadata({ examples: [null] }),
      ),
      offset: v.optional(IndexOffsetSchema),
      shouldGenerateRefreshTime: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether a refresh time should be generated.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      timeType: v.pipe(
        v.optional(v.literal('INDEXED'), 'INDEXED'),
        v.description("A string indicating the type of time point, defaulting to 'INDEXED'."),
        v.metadata({ examples: [null] }),
      ),
      timezoneSource: v.pipe(
        v.picklist(['CUSTOM', 'PORTAL', 'USER']),
        v.description(
          "A string specifying the source of the timezone, with possible values including 'CUSTOM', 'USER', and 'PORTAL'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      zoneId: v.pipe(
        v.string(),
        v.description('A string representing the identifier of the timezone.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'IndexedTimePoint' }),
)

export type IndexedTimePoint = v.InferOutput<typeof IndexedTimePointSchema>

export const PropertyReferencedTimeSchema = v.pipe(
  v.pipe(
    v.object({
      property: v.pipe(
        v.string(),
        v.description('A string that indicates the property name used for referencing the time.'),
        v.metadata({ examples: [null] }),
      ),
      referenceType: v.pipe(
        v.picklist([
          'ANNIVERSARY',
          'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION',
          'UPDATED_AT',
          'VALUE',
          'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION',
        ]),
        v.description(
          "A string that defines the type of reference, with valid values including 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      timeType: v.pipe(
        v.optional(v.literal('PROPERTY_REFERENCED'), 'PROPERTY_REFERENCED'),
        v.description(
          "A string indicating the type of time reference, with a default value of 'PROPERTY_REFERENCED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      timezoneSource: v.pipe(
        v.picklist(['CUSTOM', 'PORTAL', 'USER']),
        v.description(
          "A string specifying the source of the timezone, which can be 'CUSTOM', 'USER', or 'PORTAL'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      zoneId: v.pipe(
        v.string(),
        v.description('A string representing the identifier of the timezone.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PropertyReferencedTime' }),
)

export type PropertyReferencedTime = v.InferOutput<typeof PropertyReferencedTimeSchema>

export const TimePointOperationSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string indicating the default value used in the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      endpointBehavior: v.pipe(
        v.picklist(['EXCLUSIVE', 'INCLUSIVE']),
        v.description(
          "A string indicating the endpoint behavior, with possible values 'INCLUSIVE' and 'EXCLUSIVE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether to include objects with no value set.'),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string indicating the type of operation.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist(['IS_AFTER', 'IS_BEFORE']),
        v.description(
          "A string specifying the operator used in the operation, with possible values 'IS_BEFORE' and 'IS_AFTER'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator.'),
        v.metadata({ examples: [null] }),
      ),
      propertyParser: v.pipe(
        v.picklist([
          'ANNIVERSARY',
          'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION',
          'UPDATED_AT',
          'VALUE',
          'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION',
        ]),
        v.description(
          "A string specifying the property parser, with possible values 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('timepoint'), 'timepoint'),
        v.description("A string indicating the type of property, defaulting to 'timepoint'."),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the rendering specification.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      timePoint: v.pipe(
        v.union([DatePointSchema, IndexedTimePointSchema, PropertyReferencedTimeSchema]),
        v.description(
          'A reference to a time point, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('A string representing the type of the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'TimePointOperation' }),
)

export type TimePointOperation = v.InferOutput<typeof TimePointOperationSchema>

export const RangedTimeOperationSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the default value for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether to include objects that have no value set.'),
        v.metadata({ examples: [null] }),
      ),
      lowerBoundEndpointBehavior: v.pipe(
        v.picklist(['EXCLUSIVE', 'INCLUSIVE']),
        v.description(
          "A string indicating the behavior of the lower bound endpoint, with valid values 'INCLUSIVE' and 'EXCLUSIVE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      lowerBoundTimePoint: v.pipe(
        v.union([DatePointSchema, IndexedTimePointSchema, PropertyReferencedTimeSchema]),
        v.description(
          'The lower bound time point for the operation, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string indicating the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist(['IS_BETWEEN', 'IS_NOT_BETWEEN']),
        v.description(
          "A string representing the operator used in the operation. Valid values include 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyParser: v.pipe(
        v.picklist([
          'ANNIVERSARY',
          'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION',
          'UPDATED_AT',
          'VALUE',
          'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION',
        ]),
        v.description(
          "A string that specifies the parser for the property. Valid values include 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('rangedtime'), 'rangedtime'),
        v.description(
          "A string that specifies the type of property, with a default value of 'rangedtime'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that provides specifications for rendering.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('A string indicating the type of the operation.'),
        v.metadata({ examples: [null] }),
      ),
      upperBoundEndpointBehavior: v.pipe(
        v.picklist(['EXCLUSIVE', 'INCLUSIVE']),
        v.description(
          "A string indicating the behavior of the upper bound endpoint, with valid values 'INCLUSIVE' and 'EXCLUSIVE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      upperBoundTimePoint: v.pipe(
        v.union([DatePointSchema, IndexedTimePointSchema, PropertyReferencedTimeSchema]),
        v.description(
          'The upper bound time point for the operation, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'RangedTimeOperation' }),
)

export type RangedTimeOperation = v.InferOutput<typeof RangedTimeOperationSchema>

export const AllPropertyTypesOperationSchema = v.pipe(
  v.pipe(
    v.object({
      coalescingRefineBy: v.pipe(
        v.union([NumOccurrencesRefineBySchema, SetOccurrencesRefineBySchema]),
        v.description(
          'An object used to refine the operation by coalescing, which can be one of several types such as NumOccurrencesRefineBy or SetOccurrencesRefineBy.',
        ),
        v.metadata({ examples: [null] }),
      ),
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string specifying the default value for the operation.'),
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
        v.string(),
        v.description('A string indicating the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist(['IS_BLANK', 'IS_KNOWN', 'IS_NOT_BLANK', 'IS_UNKNOWN']),
        v.description(
          "A string representing the operation to be performed, with valid values including 'IS_KNOWN', 'IS_UNKNOWN', 'IS_BLANK', and 'IS_NOT_BLANK'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('alltypes'), 'alltypes'),
        v.description(
          "A string indicating the type of property, with a default value of 'alltypes'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            RelativeComparativeTimestampRefineBySchema,
            RelativeRangedTimestampRefineBySchema,
            AbsoluteComparativeTimestampRefineBySchema,
            AbsoluteRangedTimestampRefineBySchema,
            AllHistoryRefineBySchema,
            TimePointOperationSchema,
            RangedTimeOperationSchema,
          ]),
          v.description(
            'An object used to refine the operation by pruning, which can be one of several types such as RelativeComparativeTimestampRefineBy or AbsoluteRangedTimestampRefineBy.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing specifications for rendering the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'AllPropertyTypesOperation' }),
)

export type AllPropertyTypesOperation = v.InferOutput<typeof AllPropertyTypesOperationSchema>

export const AssociationDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      allowsCustomLabels: v.pipe(
        v.boolean(),
        v.description('A boolean indicating if custom labels are allowed for this association.'),
        v.metadata({ examples: [null] }),
      ),
      cardinality: v.pipe(
        v.picklist(['ONE_TO_MANY', 'ONE_TO_ONE']),
        v.description(
          "The nature of the association in terms of cardinality, which can be 'ONE_TO_ONE' or 'ONE_TO_MANY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      category: v.pipe(
        v.picklist(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK']),
        v.description(
          "The category of the association, indicating whether it is defined by HubSpot, the user, an integrator, or for work purposes. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      fromObjectType: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            "The type of object from which the association originates. Valid values include various HubSpot object types such as 'CONTACT', 'COMPANY', 'DEAL', etc.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      fromObjectTypeId: v.pipe(
        v.string(),
        v.description('The object type ID from which the association originates.'),
        v.metadata({ examples: [null] }),
      ),
      hasAllAssociatedObjects: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating if all associated objects are included in the association.',
        ),
        v.metadata({ examples: [null] }),
      ),
      hasCascadingDeletes: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating if cascading deletes are enabled for this association.',
        ),
        v.metadata({ examples: [null] }),
      ),
      hasUserEnforcedMaxFromObjectIds: v.pipe(
        v.boolean(),
        v.description(
          "A boolean indicating if there is a user-enforced maximum on the number of 'from' object IDs.",
        ),
        v.metadata({ examples: [null] }),
      ),
      hasUserEnforcedMaxToObjectIds: v.pipe(
        v.boolean(),
        v.description(
          "A boolean indicating if there is a user-enforced maximum on the number of 'to' object IDs.",
        ),
        v.metadata({ examples: [null] }),
      ),
      hidden: v.pipe(
        v.boolean(),
        v.description('A boolean indicating if the association is hidden.'),
        v.metadata({ examples: [null] }),
      ),
      hiddenReason: v.optional(
        v.pipe(
          v.picklist(['DEFAULT', 'INTERNAL', 'USER_CONFIGURED']),
          v.description(
            "The reason why the association is hidden, if applicable. Valid values include 'DEFAULT', 'INTERNAL', and 'USER_CONFIGURED'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The unique identifier for this association definition.'),
        v.metadata({ examples: [null] }),
      ),
      inverseAllowsCustomLabels: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating if custom labels are allowed for the inverse association.',
        ),
        v.metadata({ examples: [null] }),
      ),
      inverseCardinality: v.pipe(
        v.picklist(['ONE_TO_MANY', 'ONE_TO_ONE']),
        v.description(
          "The cardinality of the inverse association, which can also be 'ONE_TO_ONE' or 'ONE_TO_MANY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      inverseHasAllAssociatedObjects: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating if all associated objects are included in the inverse association.',
        ),
        v.metadata({ examples: [null] }),
      ),
      inverseId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The unique identifier for the inverse of this association definition.'),
        v.metadata({ examples: [null] }),
      ),
      inverseLabel: v.optional(
        v.pipe(
          v.string(),
          v.description('A human-readable label for the inverse association.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      inverseName: v.pipe(
        v.string(),
        v.description('The name of the inverse association.'),
        v.metadata({ examples: [null] }),
      ),
      isDefault: v.pipe(
        v.boolean(),
        v.description('A boolean indicating if this association is the default association.'),
        v.metadata({ examples: [null] }),
      ),
      isInversePrimary: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating if the inverse association is the primary association.',
        ),
        v.metadata({ examples: [null] }),
      ),
      isPrimary: v.pipe(
        v.boolean(),
        v.description('A boolean indicating if this association is the primary association.'),
        v.metadata({ examples: [null] }),
      ),
      label: v.optional(
        v.pipe(
          v.string(),
          v.description('A human-readable label for the association.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      maxFromObjectIds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The maximum number of object IDs that can be associated in the 'from' direction.",
        ),
        v.metadata({ examples: [null] }),
      ),
      maxToObjectIds: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The maximum number of object IDs that can be associated in the 'to' direction.",
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the association.'),
        v.metadata({ examples: [null] }),
      ),
      portalUniqueIdentifier: v.pipe(
        v.string(),
        v.description('A unique identifier for the association within the portal.'),
        v.metadata({ examples: [null] }),
      ),
      readOnly: v.pipe(
        v.boolean(),
        v.description('A boolean indicating if the association is read-only.'),
        v.metadata({ examples: [null] }),
      ),
      toObjectType: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description(
            "The type of object to which the association points. Valid values include various HubSpot object types such as 'CONTACT', 'COMPANY', 'DEAL', etc.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      toObjectTypeId: v.pipe(
        v.string(),
        v.description('The object type ID to which the association points.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description('The definition of an association'),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'AssociationDefinition' }),
)

export type AssociationDefinition = v.InferOutput<typeof AssociationDefinitionSchema>

export const BehavioralEventHttpCompletionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      email: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the email address associated with the event.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      eventName: v.pipe(
        v.string(),
        v.description('A string representing the name of the event. This is a required property.'),
        v.metadata({ examples: [null] }),
      ),
      objectId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the unique identifier of the object associated with the event.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      occurredAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'A string representing the date and time when the event occurred, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      properties: v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An object containing key-value pairs of additional properties related to the event. This is a required property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      utk: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the unique tracking key associated with the event.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      uuid: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the universally unique identifier for the event.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'BehavioralEventHttpCompletionRequest' }),
)

export type BehavioralEventHttpCompletionRequest = v.InferOutput<
  typeof BehavioralEventHttpCompletionRequestSchema
>

export const BatchedBehavioralEventHttpCompletionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      inputs: v.pipe(
        v.array(BehavioralEventHttpCompletionRequestSchema),
        v.description(
          'An array of BehavioralEventHttpCompletionRequest objects, each representing an individual behavioral event completion request to be processed in the batch. This property is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'BatchedBehavioralEventHttpCompletionRequest' }),
)

export type BatchedBehavioralEventHttpCompletionRequest = v.InferOutput<
  typeof BatchedBehavioralEventHttpCompletionRequestSchema
>

export const BehavioralEventTypeDefinitionLabelsSchema = v.pipe(
  v.pipe(
    v.object({
      plural: v.optional(
        v.pipe(
          v.string(),
          v.description('The plural form of the label for the event type. This is a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      singular: v.pipe(
        v.string(),
        v.description(
          'The singular form of the label for the event type. This is a string and is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'BehavioralEventTypeDefinitionLabels' }),
)

export type BehavioralEventTypeDefinitionLabels = v.InferOutput<
  typeof BehavioralEventTypeDefinitionLabelsSchema
>

export const BoolPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the default value for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string indicating the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist([
          'HAS_EVER_BEEN_EQUAL_TO',
          'HAS_NEVER_BEEN_EQUAL_TO',
          'IS_EQUAL_TO',
          'IS_NOT_EQUAL_TO',
        ]),
        v.description(
          "A string representing the operation to be performed, with valid values including 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'HAS_EVER_BEEN_EQUAL_TO', and 'HAS_NEVER_BEEN_EQUAL_TO'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('bool'), 'bool'),
        v.description("A string indicating the type of property, with a default value of 'bool'."),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string specifying the rendering specification for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      value: v.pipe(
        v.boolean(),
        v.description('A boolean indicating the value to be used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'BoolPropertyOperation' }),
)

export type BoolPropertyOperation = v.InferOutput<typeof BoolPropertyOperationSchema>

export const CalendarDatePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the default value for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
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
            "A string that defines the starting month of the fiscal year, with options such as 'JANUARY', 'FEBRUARY', 'MARCH', etc.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean that determines whether objects with no value set should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string that specifies the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist([
          'IN_LAST_TIME_UNIT',
          'IN_LAST_TIME_UNIT_SO_FAR',
          'IN_NEXT_TIME_UNIT',
          'IN_THIS_TIME_UNIT',
          'IN_THIS_TIME_UNIT_SO_FAR',
        ]),
        v.description(
          "A string that indicates the operation to be performed, with possible values including 'IN_THIS_TIME_UNIT', 'IN_THIS_TIME_UNIT_SO_FAR', 'IN_NEXT_TIME_UNIT', 'IN_LAST_TIME_UNIT', and 'IN_LAST_TIME_UNIT_SO_FAR'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('calendar-date'), 'calendar-date'),
        v.description(
          "A string that specifies the type of property operation, defaulting to 'calendar-date'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string specifying the rendering specification for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      timeUnit: v.pipe(
        v.picklist(['DAY', 'MONTH', 'QUARTER', 'WEEK', 'YEAR']),
        v.description(
          "A string representing the unit of time for the operation, which can be 'DAY', 'WEEK', 'MONTH', 'QUARTER', or 'YEAR'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      timeUnitCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer specifying the number of time units to consider in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      useFiscalYear: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the fiscal year should be used in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CalendarDatePropertyOperation' }),
)

export type CalendarDatePropertyOperation = v.InferOutput<
  typeof CalendarDatePropertyOperationSchema
>

export const NextPageSchema = v.pipe(
  v.pipe(
    v.object({
      after: v.pipe(
        v.string(),
        v.description(
          'A string token used as a cursor to fetch the next page of results. This token is typically returned in the response of a paginated API call.',
        ),
        v.metadata({ examples: [null] }),
      ),
      link: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A URL string that points to the next page of results. Clients can use this link to make a request for the subsequent set of data.',
          ),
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
        v.description('A string token used as a cursor to fetch the previous page of results.'),
        v.metadata({ examples: [null] }),
      ),
      link: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A URL string that provides the link to access the previous page of results.',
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

export const PropertyFilterContextSchema = v.pipe(
  v.pipe(
    v.object({
      objectTypeId: v.pipe(
        v.string(),
        v.description(
          'A string that uniquely identifies the type of object to which the property filter is applied.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PropertyFilterContext' }),
)

export type PropertyFilterContext = v.InferOutput<typeof PropertyFilterContextSchema>

export const NumberPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the default value for the operation.'),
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
        v.string(),
        v.description('A string that specifies the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist([
          'HAS_EVER_BEEN_EQUAL_TO',
          'HAS_NEVER_BEEN_EQUAL_TO',
          'IS_EQUAL_TO',
          'IS_GREATER_THAN',
          'IS_GREATER_THAN_OR_EQUAL_TO',
          'IS_LESS_THAN',
          'IS_LESS_THAN_OR_EQUAL_TO',
          'IS_NOT_EQUAL_TO',
        ]),
        v.description(
          "A string representing the operation to be performed on the number property. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'IS_GREATER_THAN', 'IS_GREATER_THAN_OR_EQUAL_TO', 'IS_LESS_THAN', 'IS_LESS_THAN_OR_EQUAL_TO', 'HAS_EVER_BEEN_EQUAL_TO', and 'HAS_NEVER_BEEN_EQUAL_TO'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('number'), 'number'),
        v.description(
          "A string that specifies the type of property operation, with a default value of 'number'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that provides specifications for rendering the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      value: v.pipe(
        v.number(),
        v.description('A number that represents the value to be used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'NumberPropertyOperation' }),
)

export type NumberPropertyOperation = v.InferOutput<typeof NumberPropertyOperationSchema>

export const StringPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the default value to be used if no other value is set.',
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
        v.string(),
        v.description('A string indicating the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist([
          'CONTAINS',
          'DOES_NOT_CONTAIN',
          'ENDS_WITH',
          'HAS_EVER_BEEN_EQUAL_TO',
          'HAS_EVER_CONTAINED',
          'HAS_NEVER_BEEN_EQUAL_TO',
          'HAS_NEVER_CONTAINED',
          'IS_EQUAL_TO',
          'IS_NOT_EQUAL_TO',
          'STARTS_WITH',
        ]),
        v.description(
          "A string representing the operation to be performed, with valid values including 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'DOES_NOT_CONTAIN', 'STARTS_WITH', 'ENDS_WITH', 'HAS_EVER_BEEN_EQUAL_TO', 'HAS_NEVER_BEEN_EQUAL_TO', 'HAS_EVER_CONTAINED', and 'HAS_NEVER_CONTAINED'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('string'), 'string'),
        v.description("A string indicating the type of property, defaulting to 'string'."),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that provides specifications for rendering the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description('A string that specifies the value to be used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'StringPropertyOperation' }),
)

export type StringPropertyOperation = v.InferOutput<typeof StringPropertyOperationSchema>

export const DateTimePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the default value for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string indicating the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist(['IS_AFTER', 'IS_AFTER_DATE', 'IS_BEFORE', 'IS_BEFORE_DATE', 'IS_EQUAL_TO']),
        v.description(
          "A string representing the operation to be performed, such as 'IS_BEFORE', 'IS_AFTER', 'IS_EQUAL_TO', 'IS_BEFORE_DATE', or 'IS_AFTER_DATE'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('datetime'), 'datetime'),
        v.description(
          "A string indicating the type of property, with a default value of 'datetime'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string specifying the rendering specification for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      requiresTimeZoneConversion: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the operation requires time zone conversion.'),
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
        v.description('An integer representing the timestamp for the operation, in int64 format.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'DateTimePropertyOperation' }),
)

export type DateTimePropertyOperation = v.InferOutput<typeof DateTimePropertyOperationSchema>

export const RangedDatePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the default value for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      lowerBoundTimestamp: v.pipe(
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
          'An integer representing the lower bound of the date range as a Unix timestamp in milliseconds.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string representing the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist(['IS_BETWEEN', 'IS_NOT_BETWEEN']),
        v.description(
          "A string representing the operation to be performed, with valid values including 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('datetime-ranged'), 'datetime-ranged'),
        v.description("A string indicating the type of property, defaulting to 'datetime-ranged'."),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string specifying the rendering specification for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      requiresTimeZoneConversion: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether time zone conversion is required for this operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      upperBoundTimestamp: v.pipe(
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
          'An integer representing the upper bound of the date range as a Unix timestamp in milliseconds.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'RangedDatePropertyOperation' }),
)

export type RangedDatePropertyOperation = v.InferOutput<typeof RangedDatePropertyOperationSchema>

export const ComparativeDatePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      comparisonPropertyName: v.pipe(
        v.string(),
        v.description('A string specifying the name of the property to be compared against.'),
        v.metadata({ examples: [null] }),
      ),
      defaultComparisonValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the default value to compare against if the comparison property is not set.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the default value to use if no specific comparison value is set.',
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
        v.string(),
        v.description('A string indicating the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist(['IS_AFTER', 'IS_BEFORE']),
        v.description(
          "A string representing the comparison operator used in the operation. Valid values include 'IS_BEFORE' and 'IS_AFTER'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('datetime-comparative'), 'datetime-comparative'),
        v.description(
          "A string indicating the type of property operation, which is 'datetime-comparative' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing specifications for rendering the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ComparativeDatePropertyOperation' }),
)

export type ComparativeDatePropertyOperation = v.InferOutput<
  typeof ComparativeDatePropertyOperationSchema
>

export const ComparativeBoolPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      comparisonPropertyName: v.pipe(
        v.string(),
        v.description('A string specifying the name of the property to compare against.'),
        v.metadata({ examples: [null] }),
      ),
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the default value to use if no value is set.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether objects with no value set for the property should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string specifying the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist(['IS_EQUAL_TO', 'IS_NOT_EQUAL_TO']),
        v.description(
          "A string representing the comparison operator to be used. Valid values are 'IS_EQUAL_TO' and 'IS_NOT_EQUAL_TO'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('bool-comparative'), 'bool-comparative'),
        v.description(
          "A string indicating the type of property operation, defaulting to 'bool-comparative'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string that may define how the operation should be rendered, though specifics are not detailed in the spec.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ComparativeBoolPropertyOperation' }),
)

export type ComparativeBoolPropertyOperation = v.InferOutput<
  typeof ComparativeBoolPropertyOperationSchema
>

export const ComparativeNumberPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      comparisonPropertyName: v.pipe(
        v.string(),
        v.description('A string representing the name of the property to compare against.'),
        v.metadata({ examples: [null] }),
      ),
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the default value to use if no comparison value is set.',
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
        v.string(),
        v.description('A string representing the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist([
          'IS_EQUAL_TO',
          'IS_GREATER_THAN',
          'IS_GREATER_THAN_OR_EQUAL_TO',
          'IS_LESS_THAN',
          'IS_LESS_THAN_OR_EQUAL_TO',
          'IS_NOT_EQUAL_TO',
        ]),
        v.description(
          "A string representing the comparison operator. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'IS_GREATER_THAN', 'IS_GREATER_THAN_OR_EQUAL_TO', 'IS_LESS_THAN', and 'IS_LESS_THAN_OR_EQUAL_TO'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('number-comparative'), 'number-comparative'),
        v.description(
          "A string indicating the type of property operation. Defaults to 'number-comparative'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that specifies how the operation should be rendered.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ComparativeNumberPropertyOperation' }),
)

export type ComparativeNumberPropertyOperation = v.InferOutput<
  typeof ComparativeNumberPropertyOperationSchema
>

export const ComparativeStringPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      comparisonPropertyName: v.pipe(
        v.string(),
        v.description('The name of the property to compare against, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the default value to use in the operation if no value is set.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that do not have a value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string representing the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist([
          'CONTAINS',
          'DOES_NOT_CONTAIN',
          'ENDS_WITH',
          'IS_EQUAL_TO',
          'IS_NOT_EQUAL_TO',
          'STARTS_WITH',
        ]),
        v.description(
          "A string representing the comparison operation to perform. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'DOES_NOT_CONTAIN', 'STARTS_WITH', and 'ENDS_WITH'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('string-comparative'), 'string-comparative'),
        v.description(
          "A string indicating the type of property operation, defaulting to 'string-comparative'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string specifying how the operation should be rendered.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ComparativeStringPropertyOperation' }),
)

export type ComparativeStringPropertyOperation = v.InferOutput<
  typeof ComparativeStringPropertyOperationSchema
>

export const ComparativePropertyUpdatedOperationSchema = v.pipe(
  v.pipe(
    v.object({
      comparisonPropertyName: v.pipe(
        v.string(),
        v.description('A string representing the name of the property to compare against.'),
        v.metadata({ examples: [null] }),
      ),
      defaultComparisonValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string that specifies the default comparison value to use if no comparison value is set.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that specifies the default value to use if no value is set.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string representing the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist(['IS_AFTER', 'IS_BEFORE']),
        v.description(
          "A string that defines the comparison operator to use, with valid values being 'IS_BEFORE' and 'IS_AFTER'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string that provides a human-readable name for the operator.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('property-updated-comparative'), 'property-updated-comparative'),
        v.description(
          "A string that specifies the type of property operation, with a default value of 'property-updated-comparative'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that defines the rendering specification for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ComparativePropertyUpdatedOperation' }),
)

export type ComparativePropertyUpdatedOperation = v.InferOutput<
  typeof ComparativePropertyUpdatedOperationSchema
>

export const RollingDateRangePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the default value for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      numberOfDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer specifying the number of days for the rolling date range operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string indicating the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist([
          'IS_LESS_THAN_X_DAYS_AGO',
          'IS_LESS_THAN_X_DAYS_FROM_NOW',
          'IS_MORE_THAN_X_DAYS_AGO',
          'IS_MORE_THAN_X_DAYS_FROM_NOW',
        ]),
        v.description(
          "A string specifying the operation to perform, with valid values including 'IS_LESS_THAN_X_DAYS_AGO', 'IS_MORE_THAN_X_DAYS_AGO', 'IS_LESS_THAN_X_DAYS_FROM_NOW', and 'IS_MORE_THAN_X_DAYS_FROM_NOW'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('datetime-rolling'), 'datetime-rolling'),
        v.description(
          "A string indicating the type of property, with a default value of 'datetime-rolling'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that specifies the rendering specification for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      requiresTimeZoneConversion: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the operation requires time zone conversion.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'RollingDateRangePropertyOperation' }),
)

export type RollingDateRangePropertyOperation = v.InferOutput<
  typeof RollingDateRangePropertyOperationSchema
>

export const RollingPropertyUpdatedOperationSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that provides a default value for the operation.'),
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
      numberOfDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the number of days to consider for the operation.'),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string that specifies the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist(['NOT_UPDATED_IN_LAST_X_DAYS', 'UPDATED_IN_LAST_X_DAYS']),
        v.description(
          "A string specifying the operation to be performed, with valid values being 'UPDATED_IN_LAST_X_DAYS' and 'NOT_UPDATED_IN_LAST_X_DAYS'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('rolling-property-updated'), 'rolling-property-updated'),
        v.description(
          "A string indicating the type of property operation, which is 'rolling-property-updated'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that specifies the rendering specification for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'RollingPropertyUpdatedOperation' }),
)

export type RollingPropertyUpdatedOperation = v.InferOutput<
  typeof RollingPropertyUpdatedOperationSchema
>

export const EnumerationPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the default value for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string indicating the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist([
          'CONTAINS_ALL',
          'DOES_NOT_CONTAIN_ALL',
          'HAS_EVER_BEEN_ANY_OF',
          'HAS_EVER_BEEN_EXACTLY',
          'HAS_EVER_CONTAINED_ALL',
          'HAS_NEVER_BEEN_ANY_OF',
          'HAS_NEVER_BEEN_EXACTLY',
          'HAS_NEVER_CONTAINED_ALL',
          'IS_ANY_OF',
          'IS_EXACTLY',
          'IS_NONE_OF',
          'IS_NOT_EXACTLY',
        ]),
        v.description(
          "A string specifying the operation to perform, with valid values including 'IS_ANY_OF', 'IS_NONE_OF', 'IS_EXACTLY', 'IS_NOT_EXACTLY', 'CONTAINS_ALL', 'DOES_NOT_CONTAIN_ALL', 'HAS_EVER_BEEN_ANY_OF', 'HAS_NEVER_BEEN_ANY_OF', 'HAS_EVER_BEEN_EXACTLY', 'HAS_NEVER_BEEN_EXACTLY', 'HAS_EVER_CONTAINED_ALL', and 'HAS_NEVER_CONTAINED_ALL'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('enumeration'), 'enumeration'),
        v.description(
          "A string indicating the type of property, which is 'enumeration' for this operation.",
        ),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that specifies the rendering specifications for the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      values: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An array of strings representing the values to be used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'EnumerationPropertyOperation' }),
)

export type EnumerationPropertyOperation = v.InferOutput<typeof EnumerationPropertyOperationSchema>

export const RangedNumberPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the default value for the operation.'),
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
      lowerBound: v.pipe(
        v.number(),
        v.description('A number that specifies the lower bound of the range.'),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string that describes the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist(['IS_BETWEEN', 'IS_NOT_BETWEEN']),
        v.description(
          "A string that defines the operation to be performed, with valid values including 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('number-ranged'), 'number-ranged'),
        v.description(
          "A string that specifies the type of property operation, with a default value of 'number-ranged'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A string that provides specifications for rendering the operation.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      upperBound: v.pipe(
        v.number(),
        v.description('A number that specifies the upper bound of the range.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'RangedNumberPropertyOperation' }),
)

export type RangedNumberPropertyOperation = v.InferOutput<
  typeof RangedNumberPropertyOperationSchema
>

export const MultiStringPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      coalescingRefineBy: v.pipe(
        v.union([NumOccurrencesRefineBySchema, SetOccurrencesRefineBySchema]),
        v.description(
          "A refinement option for coalescing operations, which can be either 'NumOccurrencesRefineBy' or 'SetOccurrencesRefineBy'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A default value to be used if no other value is set.'),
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
        v.string(),
        v.description('The type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist([
          'CONTAINS',
          'CONTAINS_EXACTLY',
          'DOES_NOT_CONTAIN',
          'DOES_NOT_CONTAIN_EXACTLY',
          'ENDS_WITH',
          'IS_EQUAL_TO',
          'IS_NOT_EQUAL_TO',
          'STARTS_WITH',
        ]),
        v.description(
          "The operator used in the operation. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'CONTAINS_EXACTLY', 'DOES_NOT_CONTAIN', 'DOES_NOT_CONTAIN_EXACTLY', 'STARTS_WITH', and 'ENDS_WITH'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('The name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('multistring'), 'multistring'),
        v.description(
          "The type of property being operated on, which is 'multistring' for this operation.",
        ),
        v.metadata({ examples: [null] }),
      ),
      pruningRefineBy: v.optional(
        v.pipe(
          v.union([
            RelativeComparativeTimestampRefineBySchema,
            RelativeRangedTimestampRefineBySchema,
            AbsoluteComparativeTimestampRefineBySchema,
            AbsoluteRangedTimestampRefineBySchema,
            AllHistoryRefineBySchema,
            TimePointOperationSchema,
            RangedTimeOperationSchema,
          ]),
          v.description(
            "A refinement option that further specifies the operation, which can be one of several types such as 'RelativeComparativeTimestampRefineBy', 'RelativeRangedTimestampRefineBy', 'AbsoluteComparativeTimestampRefineBy', 'AbsoluteRangedTimestampRefineBy', 'AllHistoryRefineBy', 'TimePointOperation', or 'RangedTimeOperation'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description('A specification for how the operation should be rendered.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      values: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An array of string values that are involved in the operation.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'MultiStringPropertyOperation' }),
)

export type MultiStringPropertyOperation = v.InferOutput<typeof MultiStringPropertyOperationSchema>

export const DatePropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer specifying the day component of the date.'),
        v.metadata({ examples: [null] }),
      ),
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the default value to use if no specific value is set.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether to include objects that have no value set for the property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      month: v.pipe(
        v.picklist([
          'APR',
          'AUG',
          'DEC',
          'FEB',
          'JAN',
          'JUL',
          'JUN',
          'MAR',
          'MAY',
          'NOV',
          'OCT',
          'SEP',
        ]),
        v.description('An integer specifying the month component of the date.'),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string indicating the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist(['AFTER', 'BEFORE', 'EQUAL']),
        v.description(
          "A string representing the operation to be performed, with valid values including 'IS_BEFORE', 'IS_AFTER', and 'IS_EQUAL_TO'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string that provides a human-readable name for the operator.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('date'), 'date'),
        v.description("A string indicating the type of property, which defaults to 'date'."),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string that specifies how the operation should be rendered or displayed.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer specifying the year component of the date.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'DatePropertyOperation' }),
)

export type DatePropertyOperation = v.InferOutput<typeof DatePropertyOperationSchema>

export const RegexPropertyOperationSchema = v.pipe(
  v.pipe(
    v.object({
      caseSensitive: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the regex matching should be case-sensitive.'),
        v.metadata({ examples: [null] }),
      ),
      defaultValue: v.optional(
        v.pipe(
          v.string(),
          v.description('A string specifying the default value to be used if no value is set.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeObjectsWithNoValueSet: v.pipe(
        v.boolean(),
        v.description(
          'A boolean that determines whether objects with no value set should be included in the operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.string(),
        v.description('A string indicating the type of operation being performed.'),
        v.metadata({ examples: [null] }),
      ),
      operator: v.pipe(
        v.picklist(['DOES_NOT_MATCH_REGEX', 'MATCHES_REGEX']),
        v.description(
          "A string specifying the operation to perform, with valid values being 'MATCHES_REGEX' and 'DOES_NOT_MATCH_REGEX'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      operatorName: v.pipe(
        v.string(),
        v.description('A string representing the name of the operator used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      pattern: v.pipe(
        v.string(),
        v.description('A string representing the regex pattern to be used in the operation.'),
        v.metadata({ examples: [null] }),
      ),
      propertyType: v.pipe(
        v.optional(v.literal('regex'), 'regex'),
        v.description(
          "A string indicating the type of property operation, which is 'regex' for this component.",
        ),
        v.metadata({ examples: [null] }),
      ),
      renderSpec: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string that may define how the operation is rendered, though its specific use is not detailed.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'RegexPropertyOperation' }),
)

export type RegexPropertyOperation = v.InferOutput<typeof RegexPropertyOperationSchema>

export const PropertyFilterSchema = v.pipe(
  v.pipe(
    v.object({
      context: v.optional(PropertyFilterContextSchema),
      filterInsightsId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the ID for insights related to the filter.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      filterType: v.pipe(
        v.optional(v.literal('PROPERTY'), 'PROPERTY'),
        v.description(
          "A string that specifies the type of filter being applied. The default value is 'PROPERTY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      frameworkFilterId: v.optional(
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
          v.description('An integer that uniquely identifies the framework filter.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      operation: v.pipe(
        v.union([
          BoolPropertyOperationSchema,
          NumberPropertyOperationSchema,
          StringPropertyOperationSchema,
          DateTimePropertyOperationSchema,
          RangedDatePropertyOperationSchema,
          ComparativeDatePropertyOperationSchema,
          ComparativeBoolPropertyOperationSchema,
          ComparativeNumberPropertyOperationSchema,
          ComparativeStringPropertyOperationSchema,
          ComparativePropertyUpdatedOperationSchema,
          RollingDateRangePropertyOperationSchema,
          RollingPropertyUpdatedOperationSchema,
          EnumerationPropertyOperationSchema,
          AllPropertyTypesOperationSchema,
          RangedNumberPropertyOperationSchema,
          MultiStringPropertyOperationSchema,
          DatePropertyOperationSchema,
          CalendarDatePropertyOperationSchema,
          TimePointOperationSchema,
          RangedTimeOperationSchema,
          RegexPropertyOperationSchema,
        ]),
        v.description(
          'Defines the operation to be performed on the property. It can be one of several types, such as BoolPropertyOperation, NumberPropertyOperation, StringPropertyOperation, etc.',
        ),
        v.metadata({ examples: [null] }),
      ),
      property: v.pipe(
        v.string(),
        v.description(
          'A string representing the name of the property to which the filter is applied.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PropertyFilter' }),
)

export type PropertyFilter = v.InferOutput<typeof PropertyFilterSchema>

export const ComboEventRuleSchema = v.pipe(
  v.pipe(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer specifying the number of times the event must occur for the rule to be satisfied.',
        ),
        v.metadata({ examples: [null] }),
      ),
      eventTypeId: v.pipe(
        v.string(),
        v.description('The unique identifier for the type of event this rule applies to.'),
        v.metadata({ examples: [null] }),
      ),
      lookbackWindowDays: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer representing the number of days to look back when evaluating the rule.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      propertyFilters: v.pipe(
        v.array(PropertyFilterSchema),
        v.description(
          'An array of property filters that must be satisfied for the rule to apply. Each filter specifies conditions on event properties.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ComboEventRule' }),
)

export type ComboEventRule = v.InferOutput<typeof ComboEventRuleSchema>

type ComboEventRuleBranchType = {
  composingRules: v.InferOutput<typeof ComboEventRuleSchema>[]
  operationType: 'AND' | 'OR'
  ruleBranches: ComboEventRuleBranchType[]
}

export const ComboEventRuleBranchSchema: v.GenericSchema<ComboEventRuleBranchType> = v.pipe(
  v.pipe(
    v.object({
      composingRules: v.pipe(
        v.array(ComboEventRuleSchema),
        v.description(
          'An array of ComboEventRule objects that define the individual rules composing this branch.',
        ),
        v.metadata({ examples: [null] }),
      ),
      operationType: v.pipe(
        v.picklist(['AND', 'OR']),
        v.description(
          "The type of logical operation applied to the rule branches and composing rules. Valid values are 'AND' and 'OR'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      ruleBranches: v.pipe(
        v.array(v.lazy(() => ComboEventRuleBranchSchema)),
        v.description(
          'An array of nested ComboEventRuleBranch objects, allowing for hierarchical rule definitions.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ComboEventRuleBranch' }),
)

export type ComboEventRuleBranch = v.InferOutput<typeof ComboEventRuleBranchSchema>

export const ExternalPrimaryObjectResolutionRuleSchema = v.pipe(
  v.pipe(
    v.object({
      eventPropertyName: v.pipe(
        v.string(),
        v.description(
          'The name of the property on the event that is used for resolution. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      targetObjectPropertyName: v.pipe(
        v.string(),
        v.description(
          'The name of the property on the target object that is used for resolution. It is a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalPrimaryObjectResolutionRule' }),
)

export type ExternalPrimaryObjectResolutionRule = v.InferOutput<
  typeof ExternalPrimaryObjectResolutionRuleSchema
>

export const ExternalObjectResolutionMappingResponseSchema = v.pipe(
  v.pipe(
    v.object({ primaryObjectRule: ExternalPrimaryObjectResolutionRuleSchema }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalObjectResolutionMappingResponse' }),
)

export type ExternalObjectResolutionMappingResponse = v.InferOutput<
  typeof ExternalObjectResolutionMappingResponseSchema
>

export const PropertyModificationMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      archivable: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the property can be archived.'),
        v.metadata({ examples: [null] }),
      ),
      readOnlyDefinition: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the definition of the property is read-only.'),
        v.metadata({ examples: [null] }),
      ),
      readOnlyOptions: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether the options of the property are read-only.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      readOnlyValue: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the value of the property is read-only.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PropertyModificationMetadata' }),
)

export type PropertyModificationMetadata = v.InferOutput<typeof PropertyModificationMetadataSchema>

export const OptionSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A detailed description of the option, providing additional context.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      displayOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer that determines the order in which the option appears relative to other options.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      hidden: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the option is hidden from users.'),
        v.metadata({ examples: [null] }),
      ),
      label: v.pipe(
        v.string(),
        v.description('The display name of the option, shown to users.'),
        v.metadata({ examples: [null] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The internal value associated with the option, used in data processing.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description('A HubSpot property option'),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'Option' }),
)

export type Option = v.InferOutput<typeof OptionSchema>

export const PropertySchema = v.pipe(
  v.pipe(
    v.object({
      archived: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether the property is archived.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      archivedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when this property was archived, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      calculated: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether the property is calculated.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      calculationFormula: v.optional(
        v.pipe(
          v.string(),
          v.description("The formula used to calculate the property's value, if applicable."),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date and time when this property was created, in ISO 8601 format.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdUserId: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the user who created this property.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      currencyPropertyName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the currency property associated with this property.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      dataSensitivity: v.optional(
        v.pipe(
          v.picklist(['highly_sensitive', 'non_sensitive', 'sensitive']),
          v.description(
            "The sensitivity level of the data, with valid values including 'non_sensitive', 'sensitive', and 'highly_sensitive'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      dateDisplayHint: v.optional(
        v.pipe(
          v.picklist(['absolute', 'absolute_with_relative', 'time_since', 'time_until']),
          v.description(
            "A hint for displaying date properties, with valid values including 'absolute', 'absolute_with_relative', 'time_since', and 'time_until'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      description: v.pipe(
        v.string(),
        v.description('A description of the property.'),
        v.metadata({ examples: [null] }),
      ),
      displayOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'The order in which this property is displayed relative to other properties.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      externalOptions: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether the property options are external.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      fieldType: v.pipe(
        v.string(),
        v.description('The field type of the property.'),
        v.metadata({ examples: [null] }),
      ),
      formField: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether the property is a form field.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      groupName: v.pipe(
        v.string(),
        v.description('The name of the group to which this property belongs.'),
        v.metadata({ examples: [null] }),
      ),
      hasUniqueValue: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether the property has a unique value.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      hidden: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether the property is hidden.'),
          v.metadata({ examples: [false] }),
        ),
      ),
      hubspotDefined: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether the property is defined by HubSpot.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description('The display label for the property.'),
        v.metadata({ examples: [null] }),
      ),
      modificationMetadata: v.optional(PropertyModificationMetadataSchema),
      name: v.pipe(
        v.string(),
        v.description('The unique name of the property.'),
        v.metadata({ examples: [null] }),
      ),
      numberDisplayHint: v.optional(
        v.pipe(
          v.picklist([
            'currency',
            'duration',
            'formatted',
            'percentage',
            'probability',
            'unformatted',
          ]),
          v.description(
            "A hint for displaying number properties, with valid values including 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      options: v.pipe(
        v.array(OptionSchema),
        v.description(
          'An array of options available for this property, applicable if the property supports multiple values.',
        ),
        v.metadata({ examples: [null] }),
      ),
      referencedObjectType: v.optional(
        v.pipe(
          v.string(),
          v.description('The type of object that this property references.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      sensitiveDataCategories: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('An array of categories indicating the sensitivity of the data.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      showCurrencySymbol: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether a currency symbol is shown for the property.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      textDisplayHint: v.optional(
        v.pipe(
          v.picklist([
            'domain_name',
            'email',
            'ip_address',
            'multi_line',
            'phone_number',
            'physical_address',
            'postal_code',
            'unformatted_single_line',
          ]),
          v.description(
            "A hint for displaying text properties, with valid values including 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('The data type of the property.'),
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
          v.description(
            'The date and time when this property was last updated, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedUserId: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the user who last updated this property.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description('A HubSpot property'),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'Property' }),
)

export type Property = v.InferOutput<typeof PropertySchema>

export const ExternalBehavioralEventTypeDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      archived: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the event type is archived.'),
        v.metadata({ examples: [null] }),
      ),
      associations: v.pipe(
        v.array(AssociationDefinitionSchema),
        v.description('An array of association definitions related to the event type.'),
        v.metadata({ examples: [null] }),
      ),
      comboEventRules: v.optional(ComboEventRuleBranchSchema),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'A string representing the date and time when the event type was created, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      createdUserId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('An integer representing the ID of the user who created the event type.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      customMatchingId: v.optional(ExternalObjectResolutionMappingResponseSchema),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing a description of the event type.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      detailTemplate: v.optional(
        v.pipe(
          v.string(),
          v.description('A string template used for the details of the event.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      fullyQualifiedName: v.pipe(
        v.string(),
        v.description('A string representing the fully qualified name of the event type.'),
        v.metadata({ examples: [null] }),
      ),
      headerTemplate: v.optional(
        v.pipe(
          v.string(),
          v.description('A string template used for the header of the event.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('A string representing the unique identifier of the event type.'),
        v.metadata({ examples: [null] }),
      ),
      labels: BehavioralEventTypeDefinitionLabelsSchema,
      name: v.pipe(
        v.string(),
        v.description('A string representing the name of the event type.'),
        v.metadata({ examples: [null] }),
      ),
      objectTypeId: v.pipe(
        v.string(),
        v.description('A string representing the object type ID associated with the event type.'),
        v.metadata({ examples: [null] }),
      ),
      primaryObject: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the primary object associated with the event type.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      primaryObjectId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the ID of the primary object associated with the event type.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      properties: v.pipe(
        v.array(PropertySchema),
        v.description('An array of property objects associated with the event type.'),
        v.metadata({ examples: [null] }),
      ),
      trackingType: v.optional(
        v.pipe(
          v.picklist([
            'APP_EVENT',
            'AUTOCAPTURE_EVENT',
            'CLICKED_ELEMENT',
            'COMBO_EVENT',
            'CUSTOM_SCRIPT',
            'CUSTOM_SIGNAL',
            'IMPORT',
            'MANUAL',
            'POLLING',
            'PROPERTY_CHANGE',
            'VISITED_URL',
            'WEBHOOK',
          ]),
          v.description(
            "A string indicating the tracking type of the event. Valid values include 'VISITED_URL', 'CLICKED_ELEMENT', 'CUSTOM_SCRIPT', 'MANUAL', 'IMPORT', 'PROPERTY_CHANGE', 'COMBO_EVENT', 'WEBHOOK', 'APP_EVENT', 'AUTOCAPTURE_EVENT', 'CUSTOM_SIGNAL', and 'POLLING'.",
          ),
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
          v.description(
            'A string representing the date and time when the event type was last updated, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      updatedUserId: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer representing the ID of the user who last updated the event type.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalBehavioralEventTypeDefinition' }),
)

export type ExternalBehavioralEventTypeDefinition = v.InferOutput<
  typeof ExternalBehavioralEventTypeDefinitionSchema
>

export const CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema = v.pipe(
  v.pipe(
    v.object({
      paging: v.optional(PagingSchema),
      results: v.pipe(
        v.array(ExternalBehavioralEventTypeDefinitionSchema),
        v.description(
          'An array containing the external behavioral event type definitions returned in the current page.',
        ),
        v.metadata({ examples: [null] }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of external behavioral event type definitions available.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CollectionResponseWithTotalExternalBehavioralEventTypeDefinition' }),
)

export type CollectionResponseWithTotalExternalBehavioralEventTypeDefinition = v.InferOutput<
  typeof CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema
>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The status code associated with the error detail. This is a string property.',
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
            'Context about the error condition, represented as an object where each key is a context name and each value is an array of strings providing additional details.',
          ),
          v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
        ),
      ),
      in: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The name of the field or parameter in which the error was found. This is a string property.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate. This is a required string property.',
        ),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A specific category that contains more specific detail about the error. This is a string property.',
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

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('The error category.'),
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
            'Context about the error condition, represented as an object with additional properties.',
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
          'A unique identifier for the request. Include this value with any error reports or support tickets.',
        ),
        v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(ErrorDetailSchema),
          v.description(
            'Further information about the error, represented as an array of ErrorDetail objects.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate.',
        ),
        v.metadata({ examples: ['An error occurred'] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('A specific category that contains more specific detail about the error.'),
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

export const OptionInputSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing additional information about the option.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      displayOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer indicating the order in which the option should be displayed relative to other options.',
        ),
        v.metadata({ examples: [null] }),
      ),
      hidden: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the option is hidden from view.'),
        v.metadata({ examples: [null] }),
      ),
      label: v.pipe(
        v.string(),
        v.description('A string representing the display label for the option.'),
        v.metadata({ examples: [null] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('A string representing the unique value associated with the option.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'OptionInput' }),
)

export type OptionInput = v.InferOutput<typeof OptionInputSchema>

export const ExternalBehavioralEventPropertyCreateSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing additional information about the property.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          'A string representing the display name of the property. This field is required.',
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the unique name of the property.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      options: v.optional(
        v.pipe(
          v.array(OptionInputSchema),
          v.description(
            'An array of OptionInput objects that define the possible values for the property.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('A string indicating the data type of the property. This field is required.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalBehavioralEventPropertyCreate' }),
)

export type ExternalBehavioralEventPropertyCreate = v.InferOutput<
  typeof ExternalBehavioralEventPropertyCreateSchema
>

export const ExternalBehavioralEventPropertyDefinitionPatchSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('A string providing additional information about the event property.'),
          v.metadata({ examples: [null] }),
        ),
        displayOrder: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
        hidden: v.pipe(v.boolean(), v.metadata({ examples: [null] })),
        label: v.pipe(
          v.string(),
          v.description('A string representing the display name of the event property.'),
          v.metadata({ examples: [null] }),
        ),
        options: v.pipe(
          v.array(OptionInputSchema),
          v.description(
            'An array of OptionInput objects, each defining a selectable option for the event property.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalBehavioralEventPropertyDefinitionPatch' }),
)

export type ExternalBehavioralEventPropertyDefinitionPatch = v.InferOutput<
  typeof ExternalBehavioralEventPropertyDefinitionPatchSchema
>

export const ExternalObjectResolutionMappingRequestSchema = v.pipe(
  v.pipe(
    v.object({ primaryObjectRule: ExternalPrimaryObjectResolutionRuleSchema }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalObjectResolutionMappingRequest' }),
)

export type ExternalObjectResolutionMappingRequest = v.InferOutput<
  typeof ExternalObjectResolutionMappingRequestSchema
>

export const ExternalBehavioralEventTypeDefinitionEggSchema = v.pipe(
  v.pipe(
    v.object({
      customMatchingId: v.optional(ExternalObjectResolutionMappingRequestSchema),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing a description of the event type.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      includeDefaultProperties: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether default properties should be included.'),
        v.metadata({ examples: [null] }),
      ),
      label: v.pipe(
        v.string(),
        v.description('A string representing the label of the event type.'),
        v.metadata({ examples: [null] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the name of the event type.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      primaryObject: v.optional(
        v.pipe(
          v.string(),
          v.description('A string indicating the primary object associated with the event type.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      propertyDefinitions: v.pipe(
        v.array(ExternalBehavioralEventPropertyCreateSchema),
        v.description(
          'An array of property definitions, each represented by an ExternalBehavioralEventPropertyCreate object.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalBehavioralEventTypeDefinitionEgg' }),
)

export type ExternalBehavioralEventTypeDefinitionEgg = v.InferOutput<
  typeof ExternalBehavioralEventTypeDefinitionEggSchema
>

export const PropertyPatchSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing a detailed description of the property.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      displayOrder: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'An integer indicating the order in which the property should be displayed.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      hidden: v.optional(
        v.pipe(
          v.boolean(),
          v.description('A boolean indicating whether the property is hidden from view.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.string(),
          v.description('A human-readable label for the property, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The unique name of the property being modified. It is a required string field.',
        ),
        v.metadata({ examples: [null] }),
      ),
      options: v.optional(
        v.pipe(
          v.array(OptionInputSchema),
          v.description(
            'An array of OptionInput objects, each representing possible options for the property.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PropertyPatch' }),
)

export type PropertyPatch = v.InferOutput<typeof PropertyPatchSchema>

export const ExternalBehavioralEventTypeDefinitionPatchSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('A string providing a description of the event type.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      detailTemplate: v.optional(
        v.pipe(
          v.string(),
          v.description('A string specifying the template for the details of the event type.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      headerTemplate: v.optional(
        v.pipe(
          v.string(),
          v.description('A string defining the template for the header of the event type.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      label: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the label of the event type.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      propertyOrder: v.pipe(
        v.array(PropertyPatchSchema),
        v.description(
          'An array of PropertyPatch objects that specifies the order of properties for the event type.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalBehavioralEventTypeDefinitionPatch' }),
)

export type ExternalBehavioralEventTypeDefinitionPatch = v.InferOutput<
  typeof ExternalBehavioralEventTypeDefinitionPatchSchema
>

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
