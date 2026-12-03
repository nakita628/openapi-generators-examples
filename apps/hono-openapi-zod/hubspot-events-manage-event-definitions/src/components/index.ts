import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AbsoluteComparativeTimestampRefineBySchema = z
  .object({
    comparison: z
      .enum(['AFTER', 'BEFORE'])
      .meta({
        description:
          "A string indicating the type of comparison to be made with the timestamp. Valid values are 'BEFORE' and 'AFTER'.",
        examples: [null],
      }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the specific timestamp to be used in the comparison, formatted as an int64.',
        examples: [null],
      }),
    type: z
      .literal('AbsoluteComparativeTimestampRefineBy')
      .default('AbsoluteComparativeTimestampRefineBy')
      .meta({
        description:
          "A string that specifies the type of refinement, with a default value of 'AbsoluteComparativeTimestampRefineBy'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'AbsoluteComparativeTimestampRefineBy' })

export type AbsoluteComparativeTimestampRefineBy = z.infer<
  typeof AbsoluteComparativeTimestampRefineBySchema
>

export const AbsoluteRangedTimestampRefineBySchema = z
  .object({
    lowerTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the lower bound of the timestamp range, in milliseconds since the Unix epoch.',
        examples: [null],
      }),
    rangeType: z
      .enum(['BETWEEN', 'NOT_BETWEEN'])
      .meta({
        description:
          "A string that indicates the type of range comparison. Valid values are 'BETWEEN' and 'NOT_BETWEEN'.",
        examples: [null],
      }),
    type: z
      .literal('AbsoluteRangedTimestampRefineBy')
      .default('AbsoluteRangedTimestampRefineBy')
      .meta({
        description:
          "A string that specifies the type of the component, which is 'AbsoluteRangedTimestampRefineBy'.",
        examples: [null],
      }),
    upperTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the upper bound of the timestamp range, in milliseconds since the Unix epoch.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'AbsoluteRangedTimestampRefineBy' })

export type AbsoluteRangedTimestampRefineBy = z.infer<typeof AbsoluteRangedTimestampRefineBySchema>

export const AllHistoryRefineBySchema = z
  .object({
    type: z
      .literal('AllHistoryRefineBy')
      .default('AllHistoryRefineBy')
      .meta({
        description:
          "A string that specifies the type of refinement. The default value is 'AllHistoryRefineBy', and it is the only valid value for this property.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'AllHistoryRefineBy' })

export type AllHistoryRefineBy = z.infer<typeof AllHistoryRefineBySchema>

export const NumOccurrencesRefineBySchema = z
  .object({
    maxOccurrences: z
      .int32()
      .meta({
        description: 'An integer indicating the maximum number of times an event can occur.',
        examples: [null],
      })
      .exactOptional(),
    minOccurrences: z
      .int32()
      .meta({
        description: 'An integer indicating the minimum number of times an event must occur.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('NumOccurrencesRefineBy')
      .default('NumOccurrencesRefineBy')
      .meta({
        description:
          "A string that specifies the type of refinement, which is 'NumOccurrencesRefineBy'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'NumOccurrencesRefineBy' })

export type NumOccurrencesRefineBy = z.infer<typeof NumOccurrencesRefineBySchema>

export const SetOccurrencesRefineBySchema = z
  .object({
    setType: z
      .enum(['ALL', 'ALL_INCLUDE_EMPTY', 'ANY', 'ANY_INCLUDE_EMPTY', 'NONE', 'NONE_EXCLUDE_EMPTY'])
      .meta({
        description:
          "A string that indicates the set type for the refinement operation. Valid values include 'ALL', 'ALL_INCLUDE_EMPTY', 'ANY', 'NONE', 'NONE_EXCLUDE_EMPTY', and 'ANY_INCLUDE_EMPTY'.",
        examples: [null],
      }),
    type: z
      .literal('SetOccurrencesRefineBy')
      .default('SetOccurrencesRefineBy')
      .meta({
        description:
          "A string that specifies the type of refinement operation. The default value is 'SetOccurrencesRefineBy'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'SetOccurrencesRefineBy' })

export type SetOccurrencesRefineBy = z.infer<typeof SetOccurrencesRefineBySchema>

export const TimeOffsetSchema = z
  .object({
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer specifying the amount of time to offset, measured in the unit defined by the timeUnit property.',
        examples: [null],
      }),
    offsetDirection: z
      .enum(['FUTURE', 'PAST'])
      .meta({
        description:
          "A string indicating the direction of the time offset. Valid values are 'PAST' and 'FUTURE'.",
        examples: [null],
      }),
    timeUnit: z
      .enum(['DAYS', 'HOURS', 'MINUTES', 'WEEKS'])
      .meta({
        description:
          "A string representing the unit of time for the offset. Valid values include 'WEEKS', 'DAYS', 'HOURS', and 'MINUTES'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'TimeOffset' })

export type TimeOffset = z.infer<typeof TimeOffsetSchema>

export const RelativeComparativeTimestampRefineBySchema = z
  .object({
    comparison: z
      .enum(['AFTER', 'BEFORE'])
      .meta({
        description:
          "A string indicating the type of comparison to be made, with valid values being 'BEFORE' or 'AFTER'.",
        examples: [null],
      }),
    timeOffset: TimeOffsetSchema,
    type: z
      .literal('RelativeComparativeTimestampRefineBy')
      .default('RelativeComparativeTimestampRefineBy')
      .meta({
        description:
          "A string indicating the type of refinement operation, which is 'RelativeComparativeTimestampRefineBy'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'RelativeComparativeTimestampRefineBy' })

export type RelativeComparativeTimestampRefineBy = z.infer<
  typeof RelativeComparativeTimestampRefineBySchema
>

export const RelativeRangedTimestampRefineBySchema = z
  .object({
    lowerBoundOffset: TimeOffsetSchema,
    rangeType: z
      .enum(['BETWEEN', 'NOT_BETWEEN'])
      .meta({
        description:
          "A string indicating the type of range operation, with valid values 'BETWEEN' and 'NOT_BETWEEN'.",
        examples: [null],
      }),
    type: z
      .literal('RelativeRangedTimestampRefineBy')
      .default('RelativeRangedTimestampRefineBy')
      .meta({
        description:
          "A string indicating the type of refinement, with a default value of 'RelativeRangedTimestampRefineBy'.",
        examples: [null],
      }),
    upperBoundOffset: TimeOffsetSchema,
  })
  .meta({ examples: [null] })
  .meta({ ref: 'RelativeRangedTimestampRefineBy' })

export type RelativeRangedTimestampRefineBy = z.infer<typeof RelativeRangedTimestampRefineBySchema>

export const DatePointSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description: 'An integer representing the day component of the date.',
        examples: [null],
      }),
    hour: z
      .int32()
      .meta({
        description: 'An integer representing the hour component of the time.',
        examples: [null],
      })
      .exactOptional(),
    millisecond: z
      .int32()
      .meta({
        description: 'An integer representing the millisecond component of the time.',
        examples: [null],
      })
      .exactOptional(),
    minute: z
      .int32()
      .meta({
        description: 'An integer representing the minute component of the time.',
        examples: [null],
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description: 'An integer representing the month component of the date.',
        examples: [null],
      }),
    second: z
      .int32()
      .meta({
        description: 'An integer representing the second component of the time.',
        examples: [null],
      })
      .exactOptional(),
    timeType: z
      .literal('DATE')
      .default('DATE')
      .meta({
        description:
          "A string indicating the type of time representation, with a default value of 'DATE'.",
        examples: [null],
      }),
    timezoneSource: z
      .enum(['CUSTOM', 'PORTAL', 'USER'])
      .meta({
        description:
          "A string specifying the source of the timezone information. Valid values include 'CUSTOM', 'USER', and 'PORTAL'.",
        examples: [null],
      }),
    year: z
      .int32()
      .meta({
        description: 'An integer representing the year component of the date.',
        examples: [null],
      }),
    zoneId: z
      .string()
      .meta({
        description: 'A string representing the identifier for the timezone.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'DatePoint' })

export type DatePoint = z.infer<typeof DatePointSchema>

export const NowReferenceSchema = z
  .object({
    hour: z
      .int32()
      .meta({
        description: 'An integer representing the hour of the current time.',
        examples: [null],
      })
      .exactOptional(),
    millisecond: z
      .int32()
      .meta({
        description: 'An integer representing the millisecond of the current time.',
        examples: [null],
      })
      .exactOptional(),
    minute: z
      .int32()
      .meta({
        description: 'An integer representing the minute of the current time.',
        examples: [null],
      })
      .exactOptional(),
    referenceType: z
      .literal('NOW')
      .default('NOW')
      .meta({
        description:
          "A string indicating the type of reference, which is always 'NOW' for this component.",
        examples: [null],
      }),
    second: z
      .int32()
      .meta({
        description: 'An integer representing the second of the current time.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'NowReference' })

export type NowReference = z.infer<typeof NowReferenceSchema>

export const TodayReferenceSchema = z
  .object({
    hour: z
      .int32()
      .meta({ description: 'An integer representing the hour of the day.', examples: [null] })
      .exactOptional(),
    millisecond: z
      .int32()
      .meta({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      })
      .exactOptional(),
    minute: z
      .int32()
      .meta({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      })
      .exactOptional(),
    referenceType: z
      .literal('TODAY')
      .default('TODAY')
      .meta({
        description: "A string indicating the type of reference, which is always 'TODAY'.",
        examples: [null],
      }),
    second: z
      .int32()
      .meta({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'TodayReference' })

export type TodayReference = z.infer<typeof TodayReferenceSchema>

export const WeekReferenceSchema = z
  .object({
    dayOfWeek: z
      .enum(['FRIDAY', 'MONDAY', 'SATURDAY', 'SUNDAY', 'THURSDAY', 'TUESDAY', 'WEDNESDAY'])
      .meta({
        description:
          "A string representing the day of the week. Valid values include 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', and 'SUNDAY'.",
        examples: [null],
      }),
    hour: z
      .int32()
      .meta({ description: 'An integer representing the hour of the day.', examples: [null] })
      .exactOptional(),
    millisecond: z
      .int32()
      .meta({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      })
      .exactOptional(),
    minute: z
      .int32()
      .meta({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      })
      .exactOptional(),
    referenceType: z
      .literal('WEEK')
      .default('WEEK')
      .meta({
        description: "A string indicating the type of reference, which is 'WEEK' by default.",
        examples: [null],
      }),
    second: z
      .int32()
      .meta({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'WeekReference' })

export type WeekReference = z.infer<typeof WeekReferenceSchema>

export const MonthReferenceSchema = z
  .object({
    day: z
      .int32()
      .meta({ description: 'An integer representing the day of the month.', examples: [null] }),
    hour: z
      .int32()
      .meta({ description: 'An integer representing the hour of the day.', examples: [null] })
      .exactOptional(),
    millisecond: z
      .int32()
      .meta({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      })
      .exactOptional(),
    minute: z
      .int32()
      .meta({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      })
      .exactOptional(),
    referenceType: z
      .literal('MONTH')
      .default('MONTH')
      .meta({
        description:
          "A string that specifies the type of reference, which is 'MONTH' for this component.",
        examples: [null],
      }),
    second: z
      .int32()
      .meta({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'MonthReference' })

export type MonthReference = z.infer<typeof MonthReferenceSchema>

export const QuarterReferenceSchema = z
  .object({
    day: z
      .int32()
      .meta({ description: 'An integer representing the day of the month.', examples: [null] }),
    hour: z
      .int32()
      .meta({ description: 'An integer representing the hour of the day.', examples: [null] })
      .exactOptional(),
    millisecond: z
      .int32()
      .meta({
        description: 'An integer representing the millisecond of the second.',
        examples: [null],
      })
      .exactOptional(),
    minute: z
      .int32()
      .meta({ description: 'An integer representing the minute of the hour.', examples: [null] })
      .exactOptional(),
    month: z
      .int32()
      .meta({ description: 'An integer representing the month of the quarter.', examples: [null] }),
    referenceType: z
      .literal('QUARTER')
      .default('QUARTER')
      .meta({
        description:
          "A string that specifies the type of reference. The default value is 'QUARTER'.",
        examples: [null],
      }),
    second: z
      .int32()
      .meta({ description: 'An integer representing the second of the minute.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'QuarterReference' })

export type QuarterReference = z.infer<typeof QuarterReferenceSchema>

export const FiscalQuarterSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description: 'An integer representing the day of the fiscal quarter.',
        examples: [null],
      }),
    hour: z
      .int32()
      .meta({ description: 'An integer representing the hour of the day.', examples: [null] })
      .exactOptional(),
    millisecond: z
      .int32()
      .meta({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      })
      .exactOptional(),
    minute: z
      .int32()
      .meta({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description: 'An integer representing the month of the fiscal quarter.',
        examples: [null],
      }),
    referenceType: z
      .literal('FISCAL_QUARTER')
      .default('FISCAL_QUARTER')
      .meta({
        description:
          "A string that indicates the type of reference, which is 'FISCAL_QUARTER' for this component.",
        examples: [null],
      }),
    second: z
      .int32()
      .meta({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'FiscalQuarter' })

export type FiscalQuarter = z.infer<typeof FiscalQuarterSchema>

export const YearReferenceSchema = z
  .object({
    day: z
      .int32()
      .meta({ description: 'An integer representing the day of the month.', examples: [null] }),
    hour: z
      .int32()
      .meta({ description: 'An integer representing the hour of the day.', examples: [null] })
      .exactOptional(),
    millisecond: z
      .int32()
      .meta({
        description: 'An integer representing the millisecond within the second.',
        examples: [null],
      })
      .exactOptional(),
    minute: z
      .int32()
      .meta({
        description: 'An integer representing the minute within the hour.',
        examples: [null],
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({ description: 'An integer representing the month of the year.', examples: [null] }),
    referenceType: z
      .literal('YEAR')
      .default('YEAR')
      .meta({
        description: "A string indicating the type of reference, which is 'YEAR' by default.",
        examples: [null],
      }),
    second: z
      .int32()
      .meta({
        description: 'An integer representing the second within the minute.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'YearReference' })

export type YearReference = z.infer<typeof YearReferenceSchema>

export const FiscalYearSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description: 'An integer representing the day of the fiscal year.',
        examples: [null],
      }),
    hour: z
      .int32()
      .meta({
        description: 'An integer representing the hour component of the time.',
        examples: [null],
      })
      .exactOptional(),
    millisecond: z
      .int32()
      .meta({
        description: 'An integer representing the millisecond component of the time.',
        examples: [null],
      })
      .exactOptional(),
    minute: z
      .int32()
      .meta({
        description: 'An integer representing the minute component of the time.',
        examples: [null],
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description: 'An integer representing the month of the fiscal year.',
        examples: [null],
      }),
    referenceType: z
      .literal('FISCAL_YEAR')
      .default('FISCAL_YEAR')
      .meta({
        description: "A string indicating the type of reference, defaulting to 'FISCAL_YEAR'.",
        examples: [null],
      }),
    second: z
      .int32()
      .meta({
        description: 'An integer representing the second component of the time.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'FiscalYear' })

export type FiscalYear = z.infer<typeof FiscalYearSchema>

export const IndexOffsetSchema = z
  .object({
    days: z
      .int32()
      .meta({
        description: 'An integer representing the number of days for the time offset.',
        examples: [null],
      })
      .exactOptional(),
    hours: z
      .int32()
      .meta({
        description: 'An integer representing the number of hours for the time offset.',
        examples: [null],
      })
      .exactOptional(),
    milliseconds: z
      .int32()
      .meta({
        description: 'An integer representing the number of milliseconds for the time offset.',
        examples: [null],
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({
        description: 'An integer representing the number of minutes for the time offset.',
        examples: [null],
      })
      .exactOptional(),
    months: z
      .int32()
      .meta({
        description: 'An integer representing the number of months for the time offset.',
        examples: [null],
      })
      .exactOptional(),
    quarters: z
      .int32()
      .meta({
        description: 'An integer representing the number of quarters for the time offset.',
        examples: [null],
      })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description: 'An integer representing the number of seconds for the time offset.',
        examples: [null],
      })
      .exactOptional(),
    weeks: z
      .int32()
      .meta({
        description: 'An integer representing the number of weeks for the time offset.',
        examples: [null],
      })
      .exactOptional(),
    years: z
      .int32()
      .meta({
        description: 'An integer representing the number of years for the time offset.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'IndexOffset' })

export type IndexOffset = z.infer<typeof IndexOffsetSchema>

export const IndexedTimePointSchema = z
  .object({
    indexReference: z
      .xor([
        NowReferenceSchema,
        TodayReferenceSchema,
        WeekReferenceSchema,
        MonthReferenceSchema,
        QuarterReferenceSchema,
        FiscalQuarterSchema,
        YearReferenceSchema,
        FiscalYearSchema,
      ])
      .meta({
        description:
          'An object that serves as the reference point for the indexed time, which can be one of several types such as NowReference, TodayReference, WeekReference, MonthReference, QuarterReference, FiscalQuarter, YearReference, or FiscalYear.',
        examples: [null],
      }),
    offset: IndexOffsetSchema.exactOptional(),
    shouldGenerateRefreshTime: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether a refresh time should be generated.',
        examples: [null],
      })
      .exactOptional(),
    timeType: z
      .literal('INDEXED')
      .default('INDEXED')
      .meta({
        description: "A string indicating the type of time point, defaulting to 'INDEXED'.",
        examples: [null],
      }),
    timezoneSource: z
      .enum(['CUSTOM', 'PORTAL', 'USER'])
      .meta({
        description:
          "A string specifying the source of the timezone, with possible values including 'CUSTOM', 'USER', and 'PORTAL'.",
        examples: [null],
      }),
    zoneId: z
      .string()
      .meta({
        description: 'A string representing the identifier of the timezone.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'IndexedTimePoint' })

export type IndexedTimePoint = z.infer<typeof IndexedTimePointSchema>

export const PropertyReferencedTimeSchema = z
  .object({
    property: z
      .string()
      .meta({
        description: 'A string that indicates the property name used for referencing the time.',
        examples: [null],
      }),
    referenceType: z
      .enum([
        'ANNIVERSARY',
        'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION',
        'UPDATED_AT',
        'VALUE',
        'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION',
      ])
      .meta({
        description:
          "A string that defines the type of reference, with valid values including 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
        examples: [null],
      }),
    timeType: z
      .literal('PROPERTY_REFERENCED')
      .default('PROPERTY_REFERENCED')
      .meta({
        description:
          "A string indicating the type of time reference, with a default value of 'PROPERTY_REFERENCED'.",
        examples: [null],
      }),
    timezoneSource: z
      .enum(['CUSTOM', 'PORTAL', 'USER'])
      .meta({
        description:
          "A string specifying the source of the timezone, which can be 'CUSTOM', 'USER', or 'PORTAL'.",
        examples: [null],
      }),
    zoneId: z
      .string()
      .meta({
        description: 'A string representing the identifier of the timezone.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PropertyReferencedTime' })

export type PropertyReferencedTime = z.infer<typeof PropertyReferencedTimeSchema>

export const TimePointOperationSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description: 'A string indicating the default value used in the operation.',
        examples: [null],
      })
      .exactOptional(),
    endpointBehavior: z
      .enum(['EXCLUSIVE', 'INCLUSIVE'])
      .meta({
        description:
          "A string indicating the endpoint behavior, with possible values 'INCLUSIVE' and 'EXCLUSIVE'.",
        examples: [null],
      }),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether to include objects with no value set.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({ description: 'A string indicating the type of operation.', examples: [null] }),
    operator: z
      .enum(['IS_AFTER', 'IS_BEFORE'])
      .meta({
        description:
          "A string specifying the operator used in the operation, with possible values 'IS_BEFORE' and 'IS_AFTER'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({ description: 'A string representing the name of the operator.', examples: [null] }),
    propertyParser: z
      .enum([
        'ANNIVERSARY',
        'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION',
        'UPDATED_AT',
        'VALUE',
        'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION',
      ])
      .meta({
        description:
          "A string specifying the property parser, with possible values 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
        examples: [null],
      }),
    propertyType: z
      .literal('timepoint')
      .default('timepoint')
      .meta({
        description: "A string indicating the type of property, defaulting to 'timepoint'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({ description: 'A string representing the rendering specification.', examples: [null] })
      .exactOptional(),
    timePoint: z
      .xor([DatePointSchema, IndexedTimePointSchema, PropertyReferencedTimeSchema])
      .meta({
        description:
          'A reference to a time point, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
        examples: [null],
      }),
    type: z
      .string()
      .meta({ description: 'A string representing the type of the operation.', examples: [null] }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'TimePointOperation' })

export type TimePointOperation = z.infer<typeof TimePointOperationSchema>

export const RangedTimeOperationSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether to include objects that have no value set.',
        examples: [null],
      }),
    lowerBoundEndpointBehavior: z
      .enum(['EXCLUSIVE', 'INCLUSIVE'])
      .meta({
        description:
          "A string indicating the behavior of the lower bound endpoint, with valid values 'INCLUSIVE' and 'EXCLUSIVE'.",
        examples: [null],
      }),
    lowerBoundTimePoint: z
      .xor([DatePointSchema, IndexedTimePointSchema, PropertyReferencedTimeSchema])
      .meta({
        description:
          'The lower bound time point for the operation, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string indicating the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum(['IS_BETWEEN', 'IS_NOT_BETWEEN'])
      .meta({
        description:
          "A string representing the operator used in the operation. Valid values include 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    propertyParser: z
      .enum([
        'ANNIVERSARY',
        'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION',
        'UPDATED_AT',
        'VALUE',
        'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION',
      ])
      .meta({
        description:
          "A string that specifies the parser for the property. Valid values include 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
        examples: [null],
      }),
    propertyType: z
      .literal('rangedtime')
      .default('rangedtime')
      .meta({
        description:
          "A string that specifies the type of property, with a default value of 'rangedtime'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string that provides specifications for rendering.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: 'A string indicating the type of the operation.', examples: [null] }),
    upperBoundEndpointBehavior: z
      .enum(['EXCLUSIVE', 'INCLUSIVE'])
      .meta({
        description:
          "A string indicating the behavior of the upper bound endpoint, with valid values 'INCLUSIVE' and 'EXCLUSIVE'.",
        examples: [null],
      }),
    upperBoundTimePoint: z
      .xor([DatePointSchema, IndexedTimePointSchema, PropertyReferencedTimeSchema])
      .meta({
        description:
          'The upper bound time point for the operation, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'RangedTimeOperation' })

export type RangedTimeOperation = z.infer<typeof RangedTimeOperationSchema>

export const AllPropertyTypesOperationSchema = z
  .object({
    coalescingRefineBy: z
      .xor([NumOccurrencesRefineBySchema, SetOccurrencesRefineBySchema])
      .meta({
        description:
          'An object used to refine the operation by coalescing, which can be one of several types such as NumOccurrencesRefineBy or SetOccurrencesRefineBy.',
        examples: [null],
      }),
    defaultValue: z
      .string()
      .meta({
        description: 'A string specifying the default value for the operation.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string indicating the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum(['IS_BLANK', 'IS_KNOWN', 'IS_NOT_BLANK', 'IS_UNKNOWN'])
      .meta({
        description:
          "A string representing the operation to be performed, with valid values including 'IS_KNOWN', 'IS_UNKNOWN', 'IS_BLANK', and 'IS_NOT_BLANK'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    propertyType: z
      .literal('alltypes')
      .default('alltypes')
      .meta({
        description:
          "A string indicating the type of property, with a default value of 'alltypes'.",
        examples: [null],
      }),
    pruningRefineBy: z
      .xor([
        RelativeComparativeTimestampRefineBySchema,
        RelativeRangedTimestampRefineBySchema,
        AbsoluteComparativeTimestampRefineBySchema,
        AbsoluteRangedTimestampRefineBySchema,
        AllHistoryRefineBySchema,
        TimePointOperationSchema,
        RangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An object used to refine the operation by pruning, which can be one of several types such as RelativeComparativeTimestampRefineBy or AbsoluteRangedTimestampRefineBy.',
        examples: [null],
      })
      .exactOptional(),
    renderSpec: z
      .string()
      .meta({
        description: 'A string providing specifications for rendering the operation.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'AllPropertyTypesOperation' })

export type AllPropertyTypesOperation = z.infer<typeof AllPropertyTypesOperationSchema>

export const AssociationDefinitionSchema = z
  .object({
    allowsCustomLabels: z
      .boolean()
      .meta({
        description: 'A boolean indicating if custom labels are allowed for this association.',
        examples: [null],
      }),
    cardinality: z
      .enum(['ONE_TO_MANY', 'ONE_TO_ONE'])
      .meta({
        description:
          "The nature of the association in terms of cardinality, which can be 'ONE_TO_ONE' or 'ONE_TO_MANY'.",
        examples: [null],
      }),
    category: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          "The category of the association, indicating whether it is defined by HubSpot, the user, an integrator, or for work purposes. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      }),
    fromObjectType: z
      .enum([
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
      ])
      .meta({
        description:
          "The type of object from which the association originates. Valid values include various HubSpot object types such as 'CONTACT', 'COMPANY', 'DEAL', etc.",
        examples: [null],
      })
      .exactOptional(),
    fromObjectTypeId: z
      .string()
      .meta({
        description: 'The object type ID from which the association originates.',
        examples: [null],
      }),
    hasAllAssociatedObjects: z
      .boolean()
      .meta({
        description:
          'A boolean indicating if all associated objects are included in the association.',
        examples: [null],
      }),
    hasCascadingDeletes: z
      .boolean()
      .meta({
        description: 'A boolean indicating if cascading deletes are enabled for this association.',
        examples: [null],
      }),
    hasUserEnforcedMaxFromObjectIds: z
      .boolean()
      .meta({
        description:
          "A boolean indicating if there is a user-enforced maximum on the number of 'from' object IDs.",
        examples: [null],
      }),
    hasUserEnforcedMaxToObjectIds: z
      .boolean()
      .meta({
        description:
          "A boolean indicating if there is a user-enforced maximum on the number of 'to' object IDs.",
        examples: [null],
      }),
    hidden: z
      .boolean()
      .meta({
        description: 'A boolean indicating if the association is hidden.',
        examples: [null],
      }),
    hiddenReason: z
      .enum(['DEFAULT', 'INTERNAL', 'USER_CONFIGURED'])
      .meta({
        description:
          "The reason why the association is hidden, if applicable. Valid values include 'DEFAULT', 'INTERNAL', and 'USER_CONFIGURED'.",
        examples: [null],
      })
      .exactOptional(),
    id: z
      .int32()
      .meta({
        description: 'The unique identifier for this association definition.',
        examples: [null],
      }),
    inverseAllowsCustomLabels: z
      .boolean()
      .meta({
        description:
          'A boolean indicating if custom labels are allowed for the inverse association.',
        examples: [null],
      }),
    inverseCardinality: z
      .enum(['ONE_TO_MANY', 'ONE_TO_ONE'])
      .meta({
        description:
          "The cardinality of the inverse association, which can also be 'ONE_TO_ONE' or 'ONE_TO_MANY'.",
        examples: [null],
      }),
    inverseHasAllAssociatedObjects: z
      .boolean()
      .meta({
        description:
          'A boolean indicating if all associated objects are included in the inverse association.',
        examples: [null],
      }),
    inverseId: z
      .int32()
      .meta({
        description: 'The unique identifier for the inverse of this association definition.',
        examples: [null],
      }),
    inverseLabel: z
      .string()
      .meta({
        description: 'A human-readable label for the inverse association.',
        examples: [null],
      })
      .exactOptional(),
    inverseName: z
      .string()
      .meta({ description: 'The name of the inverse association.', examples: [null] }),
    isDefault: z
      .boolean()
      .meta({
        description: 'A boolean indicating if this association is the default association.',
        examples: [null],
      }),
    isInversePrimary: z
      .boolean()
      .meta({
        description: 'A boolean indicating if the inverse association is the primary association.',
        examples: [null],
      }),
    isPrimary: z
      .boolean()
      .meta({
        description: 'A boolean indicating if this association is the primary association.',
        examples: [null],
      }),
    label: z
      .string()
      .meta({ description: 'A human-readable label for the association.', examples: [null] })
      .exactOptional(),
    maxFromObjectIds: z
      .int32()
      .meta({
        description:
          "The maximum number of object IDs that can be associated in the 'from' direction.",
        examples: [null],
      }),
    maxToObjectIds: z
      .int32()
      .meta({
        description:
          "The maximum number of object IDs that can be associated in the 'to' direction.",
        examples: [null],
      }),
    name: z.string().meta({ description: 'The name of the association.', examples: [null] }),
    portalUniqueIdentifier: z
      .string()
      .meta({
        description: 'A unique identifier for the association within the portal.',
        examples: [null],
      }),
    readOnly: z
      .boolean()
      .meta({
        description: 'A boolean indicating if the association is read-only.',
        examples: [null],
      }),
    toObjectType: z
      .enum([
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
      ])
      .meta({
        description:
          "The type of object to which the association points. Valid values include various HubSpot object types such as 'CONTACT', 'COMPANY', 'DEAL', etc.",
        examples: [null],
      })
      .exactOptional(),
    toObjectTypeId: z
      .string()
      .meta({
        description: 'The object type ID to which the association points.',
        examples: [null],
      }),
  })
  .meta({ description: 'The definition of an association', examples: [null] })
  .meta({ ref: 'AssociationDefinition' })

export type AssociationDefinition = z.infer<typeof AssociationDefinitionSchema>

export const BehavioralEventHttpCompletionRequestSchema = z
  .object({
    email: z
      .string()
      .meta({
        description: 'A string representing the email address associated with the event.',
        examples: [null],
      })
      .exactOptional(),
    eventName: z
      .string()
      .meta({
        description: 'A string representing the name of the event. This is a required property.',
        examples: [null],
      }),
    objectId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the object associated with the event.',
        examples: [null],
      })
      .exactOptional(),
    occurredAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A string representing the date and time when the event occurred, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing key-value pairs of additional properties related to the event. This is a required property.',
        examples: [null],
      }),
    utk: z
      .string()
      .meta({
        description: 'A string representing the unique tracking key associated with the event.',
        examples: [null],
      })
      .exactOptional(),
    uuid: z
      .string()
      .meta({
        description: 'A string representing the universally unique identifier for the event.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'BehavioralEventHttpCompletionRequest' })

export type BehavioralEventHttpCompletionRequest = z.infer<
  typeof BehavioralEventHttpCompletionRequestSchema
>

export const BatchedBehavioralEventHttpCompletionRequestSchema = z
  .object({
    inputs: z
      .array(BehavioralEventHttpCompletionRequestSchema)
      .meta({
        description:
          'An array of BehavioralEventHttpCompletionRequest objects, each representing an individual behavioral event completion request to be processed in the batch. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'BatchedBehavioralEventHttpCompletionRequest' })

export type BatchedBehavioralEventHttpCompletionRequest = z.infer<
  typeof BatchedBehavioralEventHttpCompletionRequestSchema
>

export const BehavioralEventTypeDefinitionLabelsSchema = z
  .object({
    plural: z
      .string()
      .meta({
        description: 'The plural form of the label for the event type. This is a string.',
        examples: [null],
      })
      .exactOptional(),
    singular: z
      .string()
      .meta({
        description:
          'The singular form of the label for the event type. This is a string and is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'BehavioralEventTypeDefinitionLabels' })

export type BehavioralEventTypeDefinitionLabels = z.infer<
  typeof BehavioralEventTypeDefinitionLabelsSchema
>

export const BoolPropertyOperationSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the property.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string indicating the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum(['HAS_EVER_BEEN_EQUAL_TO', 'HAS_NEVER_BEEN_EQUAL_TO', 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO'])
      .meta({
        description:
          "A string representing the operation to be performed, with valid values including 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'HAS_EVER_BEEN_EQUAL_TO', and 'HAS_NEVER_BEEN_EQUAL_TO'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    propertyType: z
      .literal('bool')
      .default('bool')
      .meta({
        description: "A string indicating the type of property, with a default value of 'bool'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string specifying the rendering specification for the operation.',
        examples: [null],
      })
      .exactOptional(),
    value: z
      .boolean()
      .meta({
        description: 'A boolean indicating the value to be used in the operation.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'BoolPropertyOperation' })

export type BoolPropertyOperation = z.infer<typeof BoolPropertyOperationSchema>

export const CalendarDatePropertyOperationSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      })
      .exactOptional(),
    fiscalYearStart: z
      .enum([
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
      ])
      .meta({
        description:
          "A string that defines the starting month of the fiscal year, with options such as 'JANUARY', 'FEBRUARY', 'MARCH', etc.",
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean that determines whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string that specifies the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum([
        'IN_LAST_TIME_UNIT',
        'IN_LAST_TIME_UNIT_SO_FAR',
        'IN_NEXT_TIME_UNIT',
        'IN_THIS_TIME_UNIT',
        'IN_THIS_TIME_UNIT_SO_FAR',
      ])
      .meta({
        description:
          "A string that indicates the operation to be performed, with possible values including 'IN_THIS_TIME_UNIT', 'IN_THIS_TIME_UNIT_SO_FAR', 'IN_NEXT_TIME_UNIT', 'IN_LAST_TIME_UNIT', and 'IN_LAST_TIME_UNIT_SO_FAR'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    propertyType: z
      .literal('calendar-date')
      .default('calendar-date')
      .meta({
        description:
          "A string that specifies the type of property operation, defaulting to 'calendar-date'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string specifying the rendering specification for the operation.',
        examples: [null],
      })
      .exactOptional(),
    timeUnit: z
      .enum(['DAY', 'MONTH', 'QUARTER', 'WEEK', 'YEAR'])
      .meta({
        description:
          "A string representing the unit of time for the operation, which can be 'DAY', 'WEEK', 'MONTH', 'QUARTER', or 'YEAR'.",
        examples: [null],
      }),
    timeUnitCount: z
      .int32()
      .meta({
        description: 'An integer specifying the number of time units to consider in the operation.',
        examples: [null],
      }),
    useFiscalYear: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the fiscal year should be used in the operation.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'CalendarDatePropertyOperation' })

export type CalendarDatePropertyOperation = z.infer<typeof CalendarDatePropertyOperationSchema>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token used as a cursor to fetch the next page of results. This token is typically returned in the response of a paginated API call.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description:
          'A URL string that points to the next page of results. Clients can use this link to make a request for the subsequent set of data.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })
  .meta({ ref: 'NextPage' })

export type NextPage = z.infer<typeof NextPageSchema>

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description: 'A string token used as a cursor to fetch the previous page of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A URL string that provides the link to access the previous page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })
  .meta({ ref: 'PreviousPage' })

export type PreviousPage = z.infer<typeof PreviousPageSchema>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })
  .meta({ ref: 'Paging' })

export type Paging = z.infer<typeof PagingSchema>

export const PropertyFilterContextSchema = z
  .object({
    objectTypeId: z
      .string()
      .meta({
        description:
          'A string that uniquely identifies the type of object to which the property filter is applied.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PropertyFilterContext' })

export type PropertyFilterContext = z.infer<typeof PropertyFilterContextSchema>

export const NumberPropertyOperationSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string that specifies the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum([
        'HAS_EVER_BEEN_EQUAL_TO',
        'HAS_NEVER_BEEN_EQUAL_TO',
        'IS_EQUAL_TO',
        'IS_GREATER_THAN',
        'IS_GREATER_THAN_OR_EQUAL_TO',
        'IS_LESS_THAN',
        'IS_LESS_THAN_OR_EQUAL_TO',
        'IS_NOT_EQUAL_TO',
      ])
      .meta({
        description:
          "A string representing the operation to be performed on the number property. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'IS_GREATER_THAN', 'IS_GREATER_THAN_OR_EQUAL_TO', 'IS_LESS_THAN', 'IS_LESS_THAN_OR_EQUAL_TO', 'HAS_EVER_BEEN_EQUAL_TO', and 'HAS_NEVER_BEEN_EQUAL_TO'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    propertyType: z
      .literal('number')
      .default('number')
      .meta({
        description:
          "A string that specifies the type of property operation, with a default value of 'number'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string that provides specifications for rendering the operation.',
        examples: [null],
      })
      .exactOptional(),
    value: z
      .number()
      .meta({
        description: 'A number that represents the value to be used in the operation.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'NumberPropertyOperation' })

export type NumberPropertyOperation = z.infer<typeof NumberPropertyOperationSchema>

export const StringPropertyOperationSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description: 'A string representing the default value to be used if no other value is set.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string indicating the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum([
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
      ])
      .meta({
        description:
          "A string representing the operation to be performed, with valid values including 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'DOES_NOT_CONTAIN', 'STARTS_WITH', 'ENDS_WITH', 'HAS_EVER_BEEN_EQUAL_TO', 'HAS_NEVER_BEEN_EQUAL_TO', 'HAS_EVER_CONTAINED', and 'HAS_NEVER_CONTAINED'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({ description: 'A string representing the name of the operator.', examples: [null] }),
    propertyType: z
      .literal('string')
      .default('string')
      .meta({
        description: "A string indicating the type of property, defaulting to 'string'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string that provides specifications for rendering the operation.',
        examples: [null],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'A string that specifies the value to be used in the operation.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'StringPropertyOperation' })

export type StringPropertyOperation = z.infer<typeof StringPropertyOperationSchema>

export const DateTimePropertyOperationSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the property.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string indicating the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum(['IS_AFTER', 'IS_AFTER_DATE', 'IS_BEFORE', 'IS_BEFORE_DATE', 'IS_EQUAL_TO'])
      .meta({
        description:
          "A string representing the operation to be performed, such as 'IS_BEFORE', 'IS_AFTER', 'IS_EQUAL_TO', 'IS_BEFORE_DATE', or 'IS_AFTER_DATE'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    propertyType: z
      .literal('datetime')
      .default('datetime')
      .meta({
        description:
          "A string indicating the type of property, with a default value of 'datetime'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string specifying the rendering specification for the operation.',
        examples: [null],
      })
      .exactOptional(),
    requiresTimeZoneConversion: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the operation requires time zone conversion.',
        examples: [null],
      }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the timestamp for the operation, in int64 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'DateTimePropertyOperation' })

export type DateTimePropertyOperation = z.infer<typeof DateTimePropertyOperationSchema>

export const RangedDatePropertyOperationSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the property.',
        examples: [null],
      }),
    lowerBoundTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the lower bound of the date range as a Unix timestamp in milliseconds.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string representing the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum(['IS_BETWEEN', 'IS_NOT_BETWEEN'])
      .meta({
        description:
          "A string representing the operation to be performed, with valid values including 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    propertyType: z
      .literal('datetime-ranged')
      .default('datetime-ranged')
      .meta({
        description: "A string indicating the type of property, defaulting to 'datetime-ranged'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string specifying the rendering specification for the operation.',
        examples: [null],
      })
      .exactOptional(),
    requiresTimeZoneConversion: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether time zone conversion is required for this operation.',
        examples: [null],
      }),
    upperBoundTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the upper bound of the date range as a Unix timestamp in milliseconds.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'RangedDatePropertyOperation' })

export type RangedDatePropertyOperation = z.infer<typeof RangedDatePropertyOperationSchema>

export const ComparativeDatePropertyOperationSchema = z
  .object({
    comparisonPropertyName: z
      .string()
      .meta({
        description: 'A string specifying the name of the property to be compared against.',
        examples: [null],
      }),
    defaultComparisonValue: z
      .string()
      .meta({
        description:
          'A string representing the default value to compare against if the comparison property is not set.',
        examples: [null],
      })
      .exactOptional(),
    defaultValue: z
      .string()
      .meta({
        description:
          'A string representing the default value to use if no specific comparison value is set.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that do not have a value set for the property being compared.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string indicating the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum(['IS_AFTER', 'IS_BEFORE'])
      .meta({
        description:
          "A string representing the comparison operator used in the operation. Valid values include 'IS_BEFORE' and 'IS_AFTER'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    propertyType: z
      .literal('datetime-comparative')
      .default('datetime-comparative')
      .meta({
        description:
          "A string indicating the type of property operation, which is 'datetime-comparative' for this component.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string providing specifications for rendering the operation.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ComparativeDatePropertyOperation' })

export type ComparativeDatePropertyOperation = z.infer<
  typeof ComparativeDatePropertyOperationSchema
>

export const ComparativeBoolPropertyOperationSchema = z
  .object({
    comparisonPropertyName: z
      .string()
      .meta({
        description: 'A string specifying the name of the property to compare against.',
        examples: [null],
      }),
    defaultValue: z
      .string()
      .meta({
        description: 'A string representing the default value to use if no value is set.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set for the property should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string specifying the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum(['IS_EQUAL_TO', 'IS_NOT_EQUAL_TO'])
      .meta({
        description:
          "A string representing the comparison operator to be used. Valid values are 'IS_EQUAL_TO' and 'IS_NOT_EQUAL_TO'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    propertyType: z
      .literal('bool-comparative')
      .default('bool-comparative')
      .meta({
        description:
          "A string indicating the type of property operation, defaulting to 'bool-comparative'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description:
          'A string that may define how the operation should be rendered, though specifics are not detailed in the spec.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ComparativeBoolPropertyOperation' })

export type ComparativeBoolPropertyOperation = z.infer<
  typeof ComparativeBoolPropertyOperationSchema
>

export const ComparativeNumberPropertyOperationSchema = z
  .object({
    comparisonPropertyName: z
      .string()
      .meta({
        description: 'A string representing the name of the property to compare against.',
        examples: [null],
      }),
    defaultValue: z
      .string()
      .meta({
        description:
          'A string representing the default value to use if no comparison value is set.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the property being compared.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string representing the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum([
        'IS_EQUAL_TO',
        'IS_GREATER_THAN',
        'IS_GREATER_THAN_OR_EQUAL_TO',
        'IS_LESS_THAN',
        'IS_LESS_THAN_OR_EQUAL_TO',
        'IS_NOT_EQUAL_TO',
      ])
      .meta({
        description:
          "A string representing the comparison operator. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'IS_GREATER_THAN', 'IS_GREATER_THAN_OR_EQUAL_TO', 'IS_LESS_THAN', and 'IS_LESS_THAN_OR_EQUAL_TO'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({ description: 'A string representing the name of the operator.', examples: [null] }),
    propertyType: z
      .literal('number-comparative')
      .default('number-comparative')
      .meta({
        description:
          "A string indicating the type of property operation. Defaults to 'number-comparative'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string that specifies how the operation should be rendered.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ComparativeNumberPropertyOperation' })

export type ComparativeNumberPropertyOperation = z.infer<
  typeof ComparativeNumberPropertyOperationSchema
>

export const ComparativeStringPropertyOperationSchema = z
  .object({
    comparisonPropertyName: z
      .string()
      .meta({
        description: 'The name of the property to compare against, represented as a string.',
        examples: [null],
      }),
    defaultValue: z
      .string()
      .meta({
        description:
          'A string representing the default value to use in the operation if no value is set.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that do not have a value set for the property.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string representing the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum([
        'CONTAINS',
        'DOES_NOT_CONTAIN',
        'ENDS_WITH',
        'IS_EQUAL_TO',
        'IS_NOT_EQUAL_TO',
        'STARTS_WITH',
      ])
      .meta({
        description:
          "A string representing the comparison operation to perform. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'DOES_NOT_CONTAIN', 'STARTS_WITH', and 'ENDS_WITH'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    propertyType: z
      .literal('string-comparative')
      .default('string-comparative')
      .meta({
        description:
          "A string indicating the type of property operation, defaulting to 'string-comparative'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string specifying how the operation should be rendered.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ComparativeStringPropertyOperation' })

export type ComparativeStringPropertyOperation = z.infer<
  typeof ComparativeStringPropertyOperationSchema
>

export const ComparativePropertyUpdatedOperationSchema = z
  .object({
    comparisonPropertyName: z
      .string()
      .meta({
        description: 'A string representing the name of the property to compare against.',
        examples: [null],
      }),
    defaultComparisonValue: z
      .string()
      .meta({
        description:
          'A string that specifies the default comparison value to use if no comparison value is set.',
        examples: [null],
      })
      .exactOptional(),
    defaultValue: z
      .string()
      .meta({
        description: 'A string that specifies the default value to use if no value is set.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the property.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string representing the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum(['IS_AFTER', 'IS_BEFORE'])
      .meta({
        description:
          "A string that defines the comparison operator to use, with valid values being 'IS_BEFORE' and 'IS_AFTER'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string that provides a human-readable name for the operator.',
        examples: [null],
      }),
    propertyType: z
      .literal('property-updated-comparative')
      .default('property-updated-comparative')
      .meta({
        description:
          "A string that specifies the type of property operation, with a default value of 'property-updated-comparative'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string that defines the rendering specification for the operation.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ComparativePropertyUpdatedOperation' })

export type ComparativePropertyUpdatedOperation = z.infer<
  typeof ComparativePropertyUpdatedOperationSchema
>

export const RollingDateRangePropertyOperationSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the property.',
        examples: [null],
      }),
    numberOfDays: z
      .int32()
      .meta({
        description:
          'An integer specifying the number of days for the rolling date range operation.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string indicating the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum([
        'IS_LESS_THAN_X_DAYS_AGO',
        'IS_LESS_THAN_X_DAYS_FROM_NOW',
        'IS_MORE_THAN_X_DAYS_AGO',
        'IS_MORE_THAN_X_DAYS_FROM_NOW',
      ])
      .meta({
        description:
          "A string specifying the operation to perform, with valid values including 'IS_LESS_THAN_X_DAYS_AGO', 'IS_MORE_THAN_X_DAYS_AGO', 'IS_LESS_THAN_X_DAYS_FROM_NOW', and 'IS_MORE_THAN_X_DAYS_FROM_NOW'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    propertyType: z
      .literal('datetime-rolling')
      .default('datetime-rolling')
      .meta({
        description:
          "A string indicating the type of property, with a default value of 'datetime-rolling'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string that specifies the rendering specification for the operation.',
        examples: [null],
      })
      .exactOptional(),
    requiresTimeZoneConversion: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the operation requires time zone conversion.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'RollingDateRangePropertyOperation' })

export type RollingDateRangePropertyOperation = z.infer<
  typeof RollingDateRangePropertyOperationSchema
>

export const RollingPropertyUpdatedOperationSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description: 'A string that provides a default value for the operation.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    numberOfDays: z
      .int32()
      .meta({
        description: 'An integer representing the number of days to consider for the operation.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string that specifies the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum(['NOT_UPDATED_IN_LAST_X_DAYS', 'UPDATED_IN_LAST_X_DAYS'])
      .meta({
        description:
          "A string specifying the operation to be performed, with valid values being 'UPDATED_IN_LAST_X_DAYS' and 'NOT_UPDATED_IN_LAST_X_DAYS'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    propertyType: z
      .literal('rolling-property-updated')
      .default('rolling-property-updated')
      .meta({
        description:
          "A string indicating the type of property operation, which is 'rolling-property-updated'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string that specifies the rendering specification for the operation.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'RollingPropertyUpdatedOperation' })

export type RollingPropertyUpdatedOperation = z.infer<typeof RollingPropertyUpdatedOperationSchema>

export const EnumerationPropertyOperationSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the property.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string indicating the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum([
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
      ])
      .meta({
        description:
          "A string specifying the operation to perform, with valid values including 'IS_ANY_OF', 'IS_NONE_OF', 'IS_EXACTLY', 'IS_NOT_EXACTLY', 'CONTAINS_ALL', 'DOES_NOT_CONTAIN_ALL', 'HAS_EVER_BEEN_ANY_OF', 'HAS_NEVER_BEEN_ANY_OF', 'HAS_EVER_BEEN_EXACTLY', 'HAS_NEVER_BEEN_EXACTLY', 'HAS_EVER_CONTAINED_ALL', and 'HAS_NEVER_CONTAINED_ALL'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    propertyType: z
      .literal('enumeration')
      .default('enumeration')
      .meta({
        description:
          "A string indicating the type of property, which is 'enumeration' for this operation.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string that specifies the rendering specifications for the operation.',
        examples: [null],
      })
      .exactOptional(),
    values: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings representing the values to be used in the operation.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'EnumerationPropertyOperation' })

export type EnumerationPropertyOperation = z.infer<typeof EnumerationPropertyOperationSchema>

export const RangedNumberPropertyOperationSchema = z
  .object({
    defaultValue: z
      .string()
      .meta({
        description: 'A string representing the default value for the operation.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    lowerBound: z
      .number()
      .meta({
        description: 'A number that specifies the lower bound of the range.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string that describes the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum(['IS_BETWEEN', 'IS_NOT_BETWEEN'])
      .meta({
        description:
          "A string that defines the operation to be performed, with valid values including 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    propertyType: z
      .literal('number-ranged')
      .default('number-ranged')
      .meta({
        description:
          "A string that specifies the type of property operation, with a default value of 'number-ranged'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string that provides specifications for rendering the operation.',
        examples: [null],
      })
      .exactOptional(),
    upperBound: z
      .number()
      .meta({
        description: 'A number that specifies the upper bound of the range.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'RangedNumberPropertyOperation' })

export type RangedNumberPropertyOperation = z.infer<typeof RangedNumberPropertyOperationSchema>

export const MultiStringPropertyOperationSchema = z
  .object({
    coalescingRefineBy: z
      .xor([NumOccurrencesRefineBySchema, SetOccurrencesRefineBySchema])
      .meta({
        description:
          "A refinement option for coalescing operations, which can be either 'NumOccurrencesRefineBy' or 'SetOccurrencesRefineBy'.",
        examples: [null],
      }),
    defaultValue: z
      .string()
      .meta({
        description: 'A default value to be used if no other value is set.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({ description: 'The type of operation being performed.', examples: [null] }),
    operator: z
      .enum([
        'CONTAINS',
        'CONTAINS_EXACTLY',
        'DOES_NOT_CONTAIN',
        'DOES_NOT_CONTAIN_EXACTLY',
        'ENDS_WITH',
        'IS_EQUAL_TO',
        'IS_NOT_EQUAL_TO',
        'STARTS_WITH',
      ])
      .meta({
        description:
          "The operator used in the operation. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'CONTAINS_EXACTLY', 'DOES_NOT_CONTAIN', 'DOES_NOT_CONTAIN_EXACTLY', 'STARTS_WITH', and 'ENDS_WITH'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({ description: 'The name of the operator used in the operation.', examples: [null] }),
    propertyType: z
      .literal('multistring')
      .default('multistring')
      .meta({
        description:
          "The type of property being operated on, which is 'multistring' for this operation.",
        examples: [null],
      }),
    pruningRefineBy: z
      .xor([
        RelativeComparativeTimestampRefineBySchema,
        RelativeRangedTimestampRefineBySchema,
        AbsoluteComparativeTimestampRefineBySchema,
        AbsoluteRangedTimestampRefineBySchema,
        AllHistoryRefineBySchema,
        TimePointOperationSchema,
        RangedTimeOperationSchema,
      ])
      .meta({
        description:
          "A refinement option that further specifies the operation, which can be one of several types such as 'RelativeComparativeTimestampRefineBy', 'RelativeRangedTimestampRefineBy', 'AbsoluteComparativeTimestampRefineBy', 'AbsoluteRangedTimestampRefineBy', 'AllHistoryRefineBy', 'TimePointOperation', or 'RangedTimeOperation'.",
        examples: [null],
      })
      .exactOptional(),
    renderSpec: z
      .string()
      .meta({
        description: 'A specification for how the operation should be rendered.',
        examples: [null],
      })
      .exactOptional(),
    values: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of string values that are involved in the operation.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'MultiStringPropertyOperation' })

export type MultiStringPropertyOperation = z.infer<typeof MultiStringPropertyOperationSchema>

export const DatePropertyOperationSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description: 'An integer specifying the day component of the date.',
        examples: [null],
      }),
    defaultValue: z
      .string()
      .meta({
        description: 'A string representing the default value to use if no specific value is set.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the property.',
        examples: [null],
      }),
    month: z
      .enum(['APR', 'AUG', 'DEC', 'FEB', 'JAN', 'JUL', 'JUN', 'MAR', 'MAY', 'NOV', 'OCT', 'SEP'])
      .meta({
        description: 'An integer specifying the month component of the date.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string indicating the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum(['AFTER', 'BEFORE', 'EQUAL'])
      .meta({
        description:
          "A string representing the operation to be performed, with valid values including 'IS_BEFORE', 'IS_AFTER', and 'IS_EQUAL_TO'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string that provides a human-readable name for the operator.',
        examples: [null],
      }),
    propertyType: z
      .literal('date')
      .default('date')
      .meta({
        description: "A string indicating the type of property, which defaults to 'date'.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description: 'A string that specifies how the operation should be rendered or displayed.',
        examples: [null],
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description: 'An integer specifying the year component of the date.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'DatePropertyOperation' })

export type DatePropertyOperation = z.infer<typeof DatePropertyOperationSchema>

export const RegexPropertyOperationSchema = z
  .object({
    caseSensitive: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the regex matching should be case-sensitive.',
        examples: [null],
      }),
    defaultValue: z
      .string()
      .meta({
        description: 'A string specifying the default value to be used if no value is set.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean that determines whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string indicating the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .enum(['DOES_NOT_MATCH_REGEX', 'MATCHES_REGEX'])
      .meta({
        description:
          "A string specifying the operation to perform, with valid values being 'MATCHES_REGEX' and 'DOES_NOT_MATCH_REGEX'.",
        examples: [null],
      }),
    operatorName: z
      .string()
      .meta({
        description: 'A string representing the name of the operator used in the operation.',
        examples: [null],
      }),
    pattern: z
      .string()
      .meta({
        description: 'A string representing the regex pattern to be used in the operation.',
        examples: [null],
      }),
    propertyType: z
      .literal('regex')
      .default('regex')
      .meta({
        description:
          "A string indicating the type of property operation, which is 'regex' for this component.",
        examples: [null],
      }),
    renderSpec: z
      .string()
      .meta({
        description:
          'A string that may define how the operation is rendered, though its specific use is not detailed.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'RegexPropertyOperation' })

export type RegexPropertyOperation = z.infer<typeof RegexPropertyOperationSchema>

export const PropertyFilterSchema = z
  .object({
    context: PropertyFilterContextSchema.exactOptional(),
    filterInsightsId: z
      .int32()
      .meta({
        description: 'An integer representing the ID for insights related to the filter.',
        examples: [null],
      })
      .exactOptional(),
    filterType: z
      .literal('PROPERTY')
      .default('PROPERTY')
      .meta({
        description:
          "A string that specifies the type of filter being applied. The default value is 'PROPERTY'.",
        examples: [null],
      }),
    frameworkFilterId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer that uniquely identifies the framework filter.',
        examples: [null],
      })
      .exactOptional(),
    operation: z
      .xor([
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
      ])
      .meta({
        description:
          'Defines the operation to be performed on the property. It can be one of several types, such as BoolPropertyOperation, NumberPropertyOperation, StringPropertyOperation, etc.',
        examples: [null],
      }),
    property: z
      .string()
      .meta({
        description:
          'A string representing the name of the property to which the filter is applied.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PropertyFilter' })

export type PropertyFilter = z.infer<typeof PropertyFilterSchema>

export const ComboEventRuleSchema = z
  .object({
    count: z
      .int32()
      .meta({
        description:
          'An integer specifying the number of times the event must occur for the rule to be satisfied.',
        examples: [null],
      }),
    eventTypeId: z
      .string()
      .meta({
        description: 'The unique identifier for the type of event this rule applies to.',
        examples: [null],
      }),
    lookbackWindowDays: z
      .int32()
      .meta({
        description:
          'An integer representing the number of days to look back when evaluating the rule.',
        examples: [null],
      })
      .exactOptional(),
    propertyFilters: z
      .array(PropertyFilterSchema)
      .meta({
        description:
          'An array of property filters that must be satisfied for the rule to apply. Each filter specifies conditions on event properties.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ComboEventRule' })

export type ComboEventRule = z.infer<typeof ComboEventRuleSchema>

type ComboEventRuleBranchType = {
  composingRules: z.infer<typeof ComboEventRuleSchema>[]
  operationType: 'AND' | 'OR'
  ruleBranches: ComboEventRuleBranchType[]
}

export const ComboEventRuleBranchSchema: z.ZodType<ComboEventRuleBranchType> = z
  .object({
    composingRules: z
      .array(ComboEventRuleSchema)
      .meta({
        description:
          'An array of ComboEventRule objects that define the individual rules composing this branch.',
        examples: [null],
      }),
    operationType: z
      .enum(['AND', 'OR'])
      .meta({
        description:
          "The type of logical operation applied to the rule branches and composing rules. Valid values are 'AND' and 'OR'.",
        examples: [null],
      }),
    ruleBranches: z
      .array(z.lazy(() => ComboEventRuleBranchSchema))
      .meta({
        description:
          'An array of nested ComboEventRuleBranch objects, allowing for hierarchical rule definitions.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ComboEventRuleBranch' })

export type ComboEventRuleBranch = z.infer<typeof ComboEventRuleBranchSchema>

export const ExternalPrimaryObjectResolutionRuleSchema = z
  .object({
    eventPropertyName: z
      .string()
      .meta({
        description:
          'The name of the property on the event that is used for resolution. It is a string.',
        examples: [null],
      }),
    targetObjectPropertyName: z
      .string()
      .meta({
        description:
          'The name of the property on the target object that is used for resolution. It is a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ExternalPrimaryObjectResolutionRule' })

export type ExternalPrimaryObjectResolutionRule = z.infer<
  typeof ExternalPrimaryObjectResolutionRuleSchema
>

export const ExternalObjectResolutionMappingResponseSchema = z
  .object({ primaryObjectRule: ExternalPrimaryObjectResolutionRuleSchema })
  .meta({ examples: [null] })
  .meta({ ref: 'ExternalObjectResolutionMappingResponse' })

export type ExternalObjectResolutionMappingResponse = z.infer<
  typeof ExternalObjectResolutionMappingResponseSchema
>

export const PropertyModificationMetadataSchema = z
  .object({
    archivable: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the property can be archived.',
        examples: [null],
      }),
    readOnlyDefinition: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the definition of the property is read-only.',
        examples: [null],
      }),
    readOnlyOptions: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the options of the property are read-only.',
        examples: [null],
      })
      .exactOptional(),
    readOnlyValue: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the value of the property is read-only.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PropertyModificationMetadata' })

export type PropertyModificationMetadata = z.infer<typeof PropertyModificationMetadataSchema>

export const OptionSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A detailed description of the option, providing additional context.',
        examples: [null],
      })
      .exactOptional(),
    displayOrder: z
      .int32()
      .meta({
        description:
          'An integer that determines the order in which the option appears relative to other options.',
        examples: [null],
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the option is hidden from users.',
        examples: [null],
      }),
    label: z
      .string()
      .meta({ description: 'The display name of the option, shown to users.', examples: [null] }),
    value: z
      .string()
      .meta({
        description: 'The internal value associated with the option, used in data processing.',
        examples: [null],
      }),
  })
  .meta({ description: 'A HubSpot property option', examples: [null] })
  .meta({ ref: 'Option' })

export type Option = z.infer<typeof OptionSchema>

export const PropertySchema = z
  .object({
    archived: z
      .boolean()
      .meta({ description: 'Indicates whether the property is archived.', examples: [null] })
      .exactOptional(),
    archivedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this property was archived, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    calculated: z
      .boolean()
      .meta({ description: 'Indicates whether the property is calculated.', examples: [null] })
      .exactOptional(),
    calculationFormula: z
      .string()
      .meta({
        description: "The formula used to calculate the property's value, if applicable.",
        examples: [null],
      })
      .exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this property was created, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdUserId: z
      .string()
      .meta({ description: 'The ID of the user who created this property.', examples: [null] })
      .exactOptional(),
    currencyPropertyName: z
      .string()
      .meta({
        description: 'The name of the currency property associated with this property.',
        examples: [null],
      })
      .exactOptional(),
    dataSensitivity: z
      .enum(['highly_sensitive', 'non_sensitive', 'sensitive'])
      .meta({
        description:
          "The sensitivity level of the data, with valid values including 'non_sensitive', 'sensitive', and 'highly_sensitive'.",
        examples: [null],
      })
      .exactOptional(),
    dateDisplayHint: z
      .enum(['absolute', 'absolute_with_relative', 'time_since', 'time_until'])
      .meta({
        description:
          "A hint for displaying date properties, with valid values including 'absolute', 'absolute_with_relative', 'time_since', and 'time_until'.",
        examples: [null],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'A description of the property.', examples: [null] }),
    displayOrder: z
      .int32()
      .meta({
        description: 'The order in which this property is displayed relative to other properties.',
        examples: [null],
      })
      .exactOptional(),
    externalOptions: z
      .boolean()
      .meta({
        description: 'Indicates whether the property options are external.',
        examples: [null],
      })
      .exactOptional(),
    fieldType: z
      .string()
      .meta({ description: 'The field type of the property.', examples: [null] }),
    formField: z
      .boolean()
      .meta({ description: 'Indicates whether the property is a form field.', examples: [null] })
      .exactOptional(),
    groupName: z
      .string()
      .meta({
        description: 'The name of the group to which this property belongs.',
        examples: [null],
      }),
    hasUniqueValue: z
      .boolean()
      .meta({ description: 'Indicates whether the property has a unique value.', examples: [null] })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({ description: 'Indicates whether the property is hidden.', examples: [false] })
      .exactOptional(),
    hubspotDefined: z
      .boolean()
      .meta({
        description: 'Indicates whether the property is defined by HubSpot.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'The display label for the property.', examples: [null] }),
    modificationMetadata: PropertyModificationMetadataSchema.exactOptional(),
    name: z.string().meta({ description: 'The unique name of the property.', examples: [null] }),
    numberDisplayHint: z
      .enum(['currency', 'duration', 'formatted', 'percentage', 'probability', 'unformatted'])
      .meta({
        description:
          "A hint for displaying number properties, with valid values including 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
        examples: [null],
      })
      .exactOptional(),
    options: z
      .array(OptionSchema)
      .meta({
        description:
          'An array of options available for this property, applicable if the property supports multiple values.',
        examples: [null],
      }),
    referencedObjectType: z
      .string()
      .meta({ description: 'The type of object that this property references.', examples: [null] })
      .exactOptional(),
    sensitiveDataCategories: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of categories indicating the sensitivity of the data.',
        examples: [null],
      })
      .exactOptional(),
    showCurrencySymbol: z
      .boolean()
      .meta({
        description: 'Indicates whether a currency symbol is shown for the property.',
        examples: [null],
      })
      .exactOptional(),
    textDisplayHint: z
      .enum([
        'domain_name',
        'email',
        'ip_address',
        'multi_line',
        'phone_number',
        'physical_address',
        'postal_code',
        'unformatted_single_line',
      ])
      .meta({
        description:
          "A hint for displaying text properties, with valid values including 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
        examples: [null],
      })
      .exactOptional(),
    type: z.string().meta({ description: 'The data type of the property.', examples: [null] }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when this property was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    updatedUserId: z
      .string()
      .meta({ description: 'The ID of the user who last updated this property.', examples: [null] })
      .exactOptional(),
  })
  .meta({ description: 'A HubSpot property', examples: [null] })
  .meta({ ref: 'Property' })

export type Property = z.infer<typeof PropertySchema>

export const ExternalBehavioralEventTypeDefinitionSchema = z
  .object({
    archived: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the event type is archived.',
        examples: [null],
      }),
    associations: z
      .array(AssociationDefinitionSchema)
      .meta({
        description: 'An array of association definitions related to the event type.',
        examples: [null],
      }),
    comboEventRules: ComboEventRuleBranchSchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A string representing the date and time when the event type was created, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdUserId: z
      .int32()
      .meta({
        description: 'An integer representing the ID of the user who created the event type.',
        examples: [null],
      })
      .exactOptional(),
    customMatchingId: ExternalObjectResolutionMappingResponseSchema.exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A string providing a description of the event type.',
        examples: [null],
      })
      .exactOptional(),
    detailTemplate: z
      .string()
      .meta({
        description: 'A string template used for the details of the event.',
        examples: [null],
      })
      .exactOptional(),
    fullyQualifiedName: z
      .string()
      .meta({
        description: 'A string representing the fully qualified name of the event type.',
        examples: [null],
      }),
    headerTemplate: z
      .string()
      .meta({
        description: 'A string template used for the header of the event.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the event type.',
        examples: [null],
      }),
    labels: BehavioralEventTypeDefinitionLabelsSchema,
    name: z
      .string()
      .meta({ description: 'A string representing the name of the event type.', examples: [null] }),
    objectTypeId: z
      .string()
      .meta({
        description: 'A string representing the object type ID associated with the event type.',
        examples: [null],
      }),
    primaryObject: z
      .string()
      .meta({
        description: 'A string representing the primary object associated with the event type.',
        examples: [null],
      })
      .exactOptional(),
    primaryObjectId: z
      .string()
      .meta({
        description:
          'A string representing the ID of the primary object associated with the event type.',
        examples: [null],
      })
      .exactOptional(),
    properties: z
      .array(PropertySchema)
      .meta({
        description: 'An array of property objects associated with the event type.',
        examples: [null],
      }),
    trackingType: z
      .enum([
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
      ])
      .meta({
        description:
          "A string indicating the tracking type of the event. Valid values include 'VISITED_URL', 'CLICKED_ELEMENT', 'CUSTOM_SCRIPT', 'MANUAL', 'IMPORT', 'PROPERTY_CHANGE', 'COMBO_EVENT', 'WEBHOOK', 'APP_EVENT', 'AUTOCAPTURE_EVENT', 'CUSTOM_SIGNAL', and 'POLLING'.",
        examples: [null],
      })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A string representing the date and time when the event type was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    updatedUserId: z
      .int32()
      .meta({
        description: 'An integer representing the ID of the user who last updated the event type.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ExternalBehavioralEventTypeDefinition' })

export type ExternalBehavioralEventTypeDefinition = z.infer<
  typeof ExternalBehavioralEventTypeDefinitionSchema
>

export const CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(ExternalBehavioralEventTypeDefinitionSchema)
      .meta({
        description:
          'An array containing the external behavioral event type definitions returned in the current page.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'The total number of external behavioral event type definitions available.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'CollectionResponseWithTotalExternalBehavioralEventTypeDefinition' })

export type CollectionResponseWithTotalExternalBehavioralEventTypeDefinition = z.infer<
  typeof CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({
        description: 'The status code associated with the error detail. This is a string property.',
        examples: [null],
      })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'Context about the error condition, represented as an object where each key is a context name and each value is an array of strings providing additional details.',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description:
          'The name of the field or parameter in which the error was found. This is a string property.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate. This is a required string property.',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'A specific category that contains more specific detail about the error. This is a string property.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })
  .meta({ ref: 'ErrorDetail' })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'Context about the error condition, represented as an object with additional properties.',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets.',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'Further information about the error, represented as an array of ErrorDetail objects.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate.',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const OptionInputSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A string providing additional information about the option.',
        examples: [null],
      })
      .exactOptional(),
    displayOrder: z
      .int32()
      .meta({
        description:
          'An integer indicating the order in which the option should be displayed relative to other options.',
        examples: [null],
      }),
    hidden: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the option is hidden from view.',
        examples: [null],
      }),
    label: z
      .string()
      .meta({
        description: 'A string representing the display label for the option.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description: 'A string representing the unique value associated with the option.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'OptionInput' })

export type OptionInput = z.infer<typeof OptionInputSchema>

export const ExternalBehavioralEventPropertyCreateSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A string providing additional information about the property.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description:
          'A string representing the display name of the property. This field is required.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'A string representing the unique name of the property.',
        examples: [null],
      })
      .exactOptional(),
    options: z
      .array(OptionInputSchema)
      .meta({
        description:
          'An array of OptionInput objects that define the possible values for the property.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'A string indicating the data type of the property. This field is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ExternalBehavioralEventPropertyCreate' })

export type ExternalBehavioralEventPropertyCreate = z.infer<
  typeof ExternalBehavioralEventPropertyCreateSchema
>

export const ExternalBehavioralEventPropertyDefinitionPatchSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A string providing additional information about the event property.',
        examples: [null],
      })
      .exactOptional(),
    displayOrder: z
      .int32()
      .meta({ examples: [null] })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({ examples: [null] })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'A string representing the display name of the event property.',
        examples: [null],
      })
      .exactOptional(),
    options: z
      .array(OptionInputSchema)
      .meta({
        description:
          'An array of OptionInput objects, each defining a selectable option for the event property.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ExternalBehavioralEventPropertyDefinitionPatch' })

export type ExternalBehavioralEventPropertyDefinitionPatch = z.infer<
  typeof ExternalBehavioralEventPropertyDefinitionPatchSchema
>

export const ExternalObjectResolutionMappingRequestSchema = z
  .object({ primaryObjectRule: ExternalPrimaryObjectResolutionRuleSchema })
  .meta({ examples: [null] })
  .meta({ ref: 'ExternalObjectResolutionMappingRequest' })

export type ExternalObjectResolutionMappingRequest = z.infer<
  typeof ExternalObjectResolutionMappingRequestSchema
>

export const ExternalBehavioralEventTypeDefinitionEggSchema = z
  .object({
    customMatchingId: ExternalObjectResolutionMappingRequestSchema.exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A string providing a description of the event type.',
        examples: [null],
      })
      .exactOptional(),
    includeDefaultProperties: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether default properties should be included.',
        examples: [null],
      }),
    label: z
      .string()
      .meta({
        description: 'A string representing the label of the event type.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'A string representing the name of the event type.', examples: [null] })
      .exactOptional(),
    primaryObject: z
      .string()
      .meta({
        description: 'A string indicating the primary object associated with the event type.',
        examples: [null],
      })
      .exactOptional(),
    propertyDefinitions: z
      .array(ExternalBehavioralEventPropertyCreateSchema)
      .meta({
        description:
          'An array of property definitions, each represented by an ExternalBehavioralEventPropertyCreate object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ExternalBehavioralEventTypeDefinitionEgg' })

export type ExternalBehavioralEventTypeDefinitionEgg = z.infer<
  typeof ExternalBehavioralEventTypeDefinitionEggSchema
>

export const PropertyPatchSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A string providing a detailed description of the property.',
        examples: [null],
      })
      .exactOptional(),
    displayOrder: z
      .int32()
      .meta({
        description: 'An integer indicating the order in which the property should be displayed.',
        examples: [null],
      })
      .exactOptional(),
    hidden: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the property is hidden from view.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: 'A human-readable label for the property, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The unique name of the property being modified. It is a required string field.',
        examples: [null],
      }),
    options: z
      .array(OptionInputSchema)
      .meta({
        description:
          'An array of OptionInput objects, each representing possible options for the property.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PropertyPatch' })

export type PropertyPatch = z.infer<typeof PropertyPatchSchema>

export const ExternalBehavioralEventTypeDefinitionPatchSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A string providing a description of the event type.',
        examples: [null],
      })
      .exactOptional(),
    detailTemplate: z
      .string()
      .meta({
        description: 'A string specifying the template for the details of the event type.',
        examples: [null],
      })
      .exactOptional(),
    headerTemplate: z
      .string()
      .meta({
        description: 'A string defining the template for the header of the event type.',
        examples: [null],
      })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: 'A string representing the label of the event type.', examples: [null] })
      .exactOptional(),
    propertyOrder: z
      .array(PropertyPatchSchema)
      .meta({
        description:
          'An array of PropertyPatch objects that specifies the order of properties for the event type.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ExternalBehavioralEventTypeDefinitionPatch' })

export type ExternalBehavioralEventTypeDefinitionPatch = z.infer<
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
