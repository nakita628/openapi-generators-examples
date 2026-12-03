import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AbsoluteComparativeTimestampRefineBySchema = Schema.Struct({
  comparison: Schema.Literals(['AFTER', 'BEFORE']).annotate({
    description:
      "A string indicating the type of comparison to be made with the timestamp. Valid values are 'BEFORE' and 'AFTER'.",
    jsonSchemaExamples: [null],
  }),
  timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer representing the specific timestamp to be used in the comparison, formatted as an int64.',
      jsonSchemaExamples: [null],
    }),
  type: Schema.Literal('AbsoluteComparativeTimestampRefineBy')
    .pipe(Schema.withDecodingDefault(Effect.succeed('AbsoluteComparativeTimestampRefineBy')))
    .annotate({
      description:
        "A string that specifies the type of refinement, with a default value of 'AbsoluteComparativeTimestampRefineBy'.",
      jsonSchemaExamples: [null],
    }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'AbsoluteComparativeTimestampRefineBy' })

export type AbsoluteComparativeTimestampRefineBy = Schema.Schema.Type<
  typeof AbsoluteComparativeTimestampRefineBySchema
>

export const AbsoluteRangedTimestampRefineBySchema = Schema.Struct({
  lowerTimestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer representing the lower bound of the timestamp range, in milliseconds since the Unix epoch.',
      jsonSchemaExamples: [null],
    }),
  rangeType: Schema.Literals(['BETWEEN', 'NOT_BETWEEN']).annotate({
    description:
      "A string that indicates the type of range comparison. Valid values are 'BETWEEN' and 'NOT_BETWEEN'.",
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('AbsoluteRangedTimestampRefineBy')
    .pipe(Schema.withDecodingDefault(Effect.succeed('AbsoluteRangedTimestampRefineBy')))
    .annotate({
      description:
        "A string that specifies the type of the component, which is 'AbsoluteRangedTimestampRefineBy'.",
      jsonSchemaExamples: [null],
    }),
  upperTimestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer representing the upper bound of the timestamp range, in milliseconds since the Unix epoch.',
      jsonSchemaExamples: [null],
    }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'AbsoluteRangedTimestampRefineBy' })

export type AbsoluteRangedTimestampRefineBy = Schema.Schema.Type<
  typeof AbsoluteRangedTimestampRefineBySchema
>

export const AllHistoryRefineBySchema = Schema.Struct({
  type: Schema.Literal('AllHistoryRefineBy')
    .pipe(Schema.withDecodingDefault(Effect.succeed('AllHistoryRefineBy')))
    .annotate({
      description:
        "A string that specifies the type of refinement. The default value is 'AllHistoryRefineBy', and it is the only valid value for this property.",
      jsonSchemaExamples: [null],
    }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'AllHistoryRefineBy' })

export type AllHistoryRefineBy = Schema.Schema.Type<typeof AllHistoryRefineBySchema>

export const NumOccurrencesRefineBySchema = Schema.Struct({
  maxOccurrences: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer indicating the maximum number of times an event can occur.',
      jsonSchemaExamples: [null],
    }),
  ),
  minOccurrences: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer indicating the minimum number of times an event must occur.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('NumOccurrencesRefineBy')
    .pipe(Schema.withDecodingDefault(Effect.succeed('NumOccurrencesRefineBy')))
    .annotate({
      description:
        "A string that specifies the type of refinement, which is 'NumOccurrencesRefineBy'.",
      jsonSchemaExamples: [null],
    }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'NumOccurrencesRefineBy' })

export type NumOccurrencesRefineBy = Schema.Schema.Type<typeof NumOccurrencesRefineBySchema>

export const SetOccurrencesRefineBySchema = Schema.Struct({
  setType: Schema.Literals([
    'ALL',
    'ALL_INCLUDE_EMPTY',
    'ANY',
    'ANY_INCLUDE_EMPTY',
    'NONE',
    'NONE_EXCLUDE_EMPTY',
  ]).annotate({
    description:
      "A string that indicates the set type for the refinement operation. Valid values include 'ALL', 'ALL_INCLUDE_EMPTY', 'ANY', 'NONE', 'NONE_EXCLUDE_EMPTY', and 'ANY_INCLUDE_EMPTY'.",
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('SetOccurrencesRefineBy')
    .pipe(Schema.withDecodingDefault(Effect.succeed('SetOccurrencesRefineBy')))
    .annotate({
      description:
        "A string that specifies the type of refinement operation. The default value is 'SetOccurrencesRefineBy'.",
      jsonSchemaExamples: [null],
    }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'SetOccurrencesRefineBy' })

export type SetOccurrencesRefineBy = Schema.Schema.Type<typeof SetOccurrencesRefineBySchema>

export const TimeOffsetSchema = Schema.Struct({
  amount: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer specifying the amount of time to offset, measured in the unit defined by the timeUnit property.',
      jsonSchemaExamples: [null],
    }),
  offsetDirection: Schema.Literals(['FUTURE', 'PAST']).annotate({
    description:
      "A string indicating the direction of the time offset. Valid values are 'PAST' and 'FUTURE'.",
    jsonSchemaExamples: [null],
  }),
  timeUnit: Schema.Literals(['DAYS', 'HOURS', 'MINUTES', 'WEEKS']).annotate({
    description:
      "A string representing the unit of time for the offset. Valid values include 'WEEKS', 'DAYS', 'HOURS', and 'MINUTES'.",
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'TimeOffset' })

export type TimeOffset = Schema.Schema.Type<typeof TimeOffsetSchema>

export const RelativeComparativeTimestampRefineBySchema = Schema.Struct({
  comparison: Schema.Literals(['AFTER', 'BEFORE']).annotate({
    description:
      "A string indicating the type of comparison to be made, with valid values being 'BEFORE' or 'AFTER'.",
    jsonSchemaExamples: [null],
  }),
  timeOffset: TimeOffsetSchema,
  type: Schema.Literal('RelativeComparativeTimestampRefineBy')
    .pipe(Schema.withDecodingDefault(Effect.succeed('RelativeComparativeTimestampRefineBy')))
    .annotate({
      description:
        "A string indicating the type of refinement operation, which is 'RelativeComparativeTimestampRefineBy'.",
      jsonSchemaExamples: [null],
    }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'RelativeComparativeTimestampRefineBy' })

export type RelativeComparativeTimestampRefineBy = Schema.Schema.Type<
  typeof RelativeComparativeTimestampRefineBySchema
>

export const RelativeRangedTimestampRefineBySchema = Schema.Struct({
  lowerBoundOffset: TimeOffsetSchema,
  rangeType: Schema.Literals(['BETWEEN', 'NOT_BETWEEN']).annotate({
    description:
      "A string indicating the type of range operation, with valid values 'BETWEEN' and 'NOT_BETWEEN'.",
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('RelativeRangedTimestampRefineBy')
    .pipe(Schema.withDecodingDefault(Effect.succeed('RelativeRangedTimestampRefineBy')))
    .annotate({
      description:
        "A string indicating the type of refinement, with a default value of 'RelativeRangedTimestampRefineBy'.",
      jsonSchemaExamples: [null],
    }),
  upperBoundOffset: TimeOffsetSchema,
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'RelativeRangedTimestampRefineBy' })

export type RelativeRangedTimestampRefineBy = Schema.Schema.Type<
  typeof RelativeRangedTimestampRefineBySchema
>

export const DatePointSchema = Schema.Struct({
  day: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the day component of the date.',
    jsonSchemaExamples: [null],
  }),
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the hour component of the time.',
      jsonSchemaExamples: [null],
    }),
  ),
  millisecond: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the millisecond component of the time.',
      jsonSchemaExamples: [null],
    }),
  ),
  minute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the minute component of the time.',
      jsonSchemaExamples: [null],
    }),
  ),
  month: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the month component of the date.',
    jsonSchemaExamples: [null],
  }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second component of the time.',
      jsonSchemaExamples: [null],
    }),
  ),
  timeType: Schema.Literal('DATE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('DATE')))
    .annotate({
      description:
        "A string indicating the type of time representation, with a default value of 'DATE'.",
      jsonSchemaExamples: [null],
    }),
  timezoneSource: Schema.Literals(['CUSTOM', 'PORTAL', 'USER']).annotate({
    description:
      "A string specifying the source of the timezone information. Valid values include 'CUSTOM', 'USER', and 'PORTAL'.",
    jsonSchemaExamples: [null],
  }),
  year: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the year component of the date.',
    jsonSchemaExamples: [null],
  }),
  zoneId: Schema.String.annotate({
    description: 'A string representing the identifier for the timezone.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'DatePoint' })

export type DatePoint = Schema.Schema.Type<typeof DatePointSchema>

export const NowReferenceSchema = Schema.Struct({
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the hour of the current time.',
      jsonSchemaExamples: [null],
    }),
  ),
  millisecond: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the millisecond of the current time.',
      jsonSchemaExamples: [null],
    }),
  ),
  minute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the minute of the current time.',
      jsonSchemaExamples: [null],
    }),
  ),
  referenceType: Schema.Literal('NOW')
    .pipe(Schema.withDecodingDefault(Effect.succeed('NOW')))
    .annotate({
      description:
        "A string indicating the type of reference, which is always 'NOW' for this component.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second of the current time.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'NowReference' })

export type NowReference = Schema.Schema.Type<typeof NowReferenceSchema>

export const TodayReferenceSchema = Schema.Struct({
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the hour of the day.',
      jsonSchemaExamples: [null],
    }),
  ),
  millisecond: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the millisecond within the second.',
      jsonSchemaExamples: [null],
    }),
  ),
  minute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the minute within the hour.',
      jsonSchemaExamples: [null],
    }),
  ),
  referenceType: Schema.Literal('TODAY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('TODAY')))
    .annotate({
      description: "A string indicating the type of reference, which is always 'TODAY'.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second within the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'TodayReference' })

export type TodayReference = Schema.Schema.Type<typeof TodayReferenceSchema>

export const WeekReferenceSchema = Schema.Struct({
  dayOfWeek: Schema.Literals([
    'FRIDAY',
    'MONDAY',
    'SATURDAY',
    'SUNDAY',
    'THURSDAY',
    'TUESDAY',
    'WEDNESDAY',
  ]).annotate({
    description:
      "A string representing the day of the week. Valid values include 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', and 'SUNDAY'.",
    jsonSchemaExamples: [null],
  }),
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the hour of the day.',
      jsonSchemaExamples: [null],
    }),
  ),
  millisecond: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the millisecond within the second.',
      jsonSchemaExamples: [null],
    }),
  ),
  minute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the minute within the hour.',
      jsonSchemaExamples: [null],
    }),
  ),
  referenceType: Schema.Literal('WEEK')
    .pipe(Schema.withDecodingDefault(Effect.succeed('WEEK')))
    .annotate({
      description: "A string indicating the type of reference, which is 'WEEK' by default.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second within the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'WeekReference' })

export type WeekReference = Schema.Schema.Type<typeof WeekReferenceSchema>

export const MonthReferenceSchema = Schema.Struct({
  day: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the day of the month.',
    jsonSchemaExamples: [null],
  }),
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the hour of the day.',
      jsonSchemaExamples: [null],
    }),
  ),
  millisecond: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the millisecond within the second.',
      jsonSchemaExamples: [null],
    }),
  ),
  minute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the minute within the hour.',
      jsonSchemaExamples: [null],
    }),
  ),
  referenceType: Schema.Literal('MONTH')
    .pipe(Schema.withDecodingDefault(Effect.succeed('MONTH')))
    .annotate({
      description:
        "A string that specifies the type of reference, which is 'MONTH' for this component.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second within the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'MonthReference' })

export type MonthReference = Schema.Schema.Type<typeof MonthReferenceSchema>

export const QuarterReferenceSchema = Schema.Struct({
  day: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the day of the month.',
    jsonSchemaExamples: [null],
  }),
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the hour of the day.',
      jsonSchemaExamples: [null],
    }),
  ),
  millisecond: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the millisecond of the second.',
      jsonSchemaExamples: [null],
    }),
  ),
  minute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the minute of the hour.',
      jsonSchemaExamples: [null],
    }),
  ),
  month: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the month of the quarter.',
    jsonSchemaExamples: [null],
  }),
  referenceType: Schema.Literal('QUARTER')
    .pipe(Schema.withDecodingDefault(Effect.succeed('QUARTER')))
    .annotate({
      description: "A string that specifies the type of reference. The default value is 'QUARTER'.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second of the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'QuarterReference' })

export type QuarterReference = Schema.Schema.Type<typeof QuarterReferenceSchema>

export const FiscalQuarterSchema = Schema.Struct({
  day: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the day of the fiscal quarter.',
    jsonSchemaExamples: [null],
  }),
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the hour of the day.',
      jsonSchemaExamples: [null],
    }),
  ),
  millisecond: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the millisecond within the second.',
      jsonSchemaExamples: [null],
    }),
  ),
  minute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the minute within the hour.',
      jsonSchemaExamples: [null],
    }),
  ),
  month: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the month of the fiscal quarter.',
    jsonSchemaExamples: [null],
  }),
  referenceType: Schema.Literal('FISCAL_QUARTER')
    .pipe(Schema.withDecodingDefault(Effect.succeed('FISCAL_QUARTER')))
    .annotate({
      description:
        "A string that indicates the type of reference, which is 'FISCAL_QUARTER' for this component.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second within the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'FiscalQuarter' })

export type FiscalQuarter = Schema.Schema.Type<typeof FiscalQuarterSchema>

export const YearReferenceSchema = Schema.Struct({
  day: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the day of the month.',
    jsonSchemaExamples: [null],
  }),
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the hour of the day.',
      jsonSchemaExamples: [null],
    }),
  ),
  millisecond: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the millisecond within the second.',
      jsonSchemaExamples: [null],
    }),
  ),
  minute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the minute within the hour.',
      jsonSchemaExamples: [null],
    }),
  ),
  month: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the month of the year.',
    jsonSchemaExamples: [null],
  }),
  referenceType: Schema.Literal('YEAR')
    .pipe(Schema.withDecodingDefault(Effect.succeed('YEAR')))
    .annotate({
      description: "A string indicating the type of reference, which is 'YEAR' by default.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second within the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'YearReference' })

export type YearReference = Schema.Schema.Type<typeof YearReferenceSchema>

export const FiscalYearSchema = Schema.Struct({
  day: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the day of the fiscal year.',
    jsonSchemaExamples: [null],
  }),
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the hour component of the time.',
      jsonSchemaExamples: [null],
    }),
  ),
  millisecond: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the millisecond component of the time.',
      jsonSchemaExamples: [null],
    }),
  ),
  minute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the minute component of the time.',
      jsonSchemaExamples: [null],
    }),
  ),
  month: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the month of the fiscal year.',
    jsonSchemaExamples: [null],
  }),
  referenceType: Schema.Literal('FISCAL_YEAR')
    .pipe(Schema.withDecodingDefault(Effect.succeed('FISCAL_YEAR')))
    .annotate({
      description: "A string indicating the type of reference, defaulting to 'FISCAL_YEAR'.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second component of the time.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'FiscalYear' })

export type FiscalYear = Schema.Schema.Type<typeof FiscalYearSchema>

export const IndexOffsetSchema = Schema.Struct({
  days: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of days for the time offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of hours for the time offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  milliseconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of milliseconds for the time offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of minutes for the time offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  months: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of months for the time offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  quarters: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of quarters for the time offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of seconds for the time offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  weeks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of weeks for the time offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  years: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of years for the time offset.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'IndexOffset' })

export type IndexOffset = Schema.Schema.Type<typeof IndexOffsetSchema>

export const IndexedTimePointSchema = Schema.Struct({
  indexReference: Schema.Union([
    NowReferenceSchema,
    TodayReferenceSchema,
    WeekReferenceSchema,
    MonthReferenceSchema,
    QuarterReferenceSchema,
    FiscalQuarterSchema,
    YearReferenceSchema,
    FiscalYearSchema,
  ]).annotate({
    description:
      'An object that serves as the reference point for the indexed time, which can be one of several types such as NowReference, TodayReference, WeekReference, MonthReference, QuarterReference, FiscalQuarter, YearReference, or FiscalYear.',
    jsonSchemaExamples: [null],
  }),
  offset: Schema.optionalKey(IndexOffsetSchema),
  shouldGenerateRefreshTime: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether a refresh time should be generated.',
      jsonSchemaExamples: [null],
    }),
  ),
  timeType: Schema.Literal('INDEXED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('INDEXED')))
    .annotate({
      description: "A string indicating the type of time point, defaulting to 'INDEXED'.",
      jsonSchemaExamples: [null],
    }),
  timezoneSource: Schema.Literals(['CUSTOM', 'PORTAL', 'USER']).annotate({
    description:
      "A string specifying the source of the timezone, with possible values including 'CUSTOM', 'USER', and 'PORTAL'.",
    jsonSchemaExamples: [null],
  }),
  zoneId: Schema.String.annotate({
    description: 'A string representing the identifier of the timezone.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'IndexedTimePoint' })

export type IndexedTimePoint = Schema.Schema.Type<typeof IndexedTimePointSchema>

export const PropertyReferencedTimeSchema = Schema.Struct({
  property: Schema.String.annotate({
    description: 'A string that indicates the property name used for referencing the time.',
    jsonSchemaExamples: [null],
  }),
  referenceType: Schema.Literals([
    'ANNIVERSARY',
    'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION',
    'UPDATED_AT',
    'VALUE',
    'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION',
  ]).annotate({
    description:
      "A string that defines the type of reference, with valid values including 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
    jsonSchemaExamples: [null],
  }),
  timeType: Schema.Literal('PROPERTY_REFERENCED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('PROPERTY_REFERENCED')))
    .annotate({
      description:
        "A string indicating the type of time reference, with a default value of 'PROPERTY_REFERENCED'.",
      jsonSchemaExamples: [null],
    }),
  timezoneSource: Schema.Literals(['CUSTOM', 'PORTAL', 'USER']).annotate({
    description:
      "A string specifying the source of the timezone, which can be 'CUSTOM', 'USER', or 'PORTAL'.",
    jsonSchemaExamples: [null],
  }),
  zoneId: Schema.String.annotate({
    description: 'A string representing the identifier of the timezone.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PropertyReferencedTime' })

export type PropertyReferencedTime = Schema.Schema.Type<typeof PropertyReferencedTimeSchema>

export const TimePointOperationSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string indicating the default value used in the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  endpointBehavior: Schema.Literals(['EXCLUSIVE', 'INCLUSIVE']).annotate({
    description:
      "A string indicating the endpoint behavior, with possible values 'INCLUSIVE' and 'EXCLUSIVE'.",
    jsonSchemaExamples: [null],
  }),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description: 'A boolean indicating whether to include objects with no value set.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string indicating the type of operation.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals(['IS_AFTER', 'IS_BEFORE']).annotate({
    description:
      "A string specifying the operator used in the operation, with possible values 'IS_BEFORE' and 'IS_AFTER'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator.',
    jsonSchemaExamples: [null],
  }),
  propertyParser: Schema.Literals([
    'ANNIVERSARY',
    'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION',
    'UPDATED_AT',
    'VALUE',
    'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION',
  ]).annotate({
    description:
      "A string specifying the property parser, with possible values 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('timepoint')
    .pipe(Schema.withDecodingDefault(Effect.succeed('timepoint')))
    .annotate({
      description: "A string indicating the type of property, defaulting to 'timepoint'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the rendering specification.',
      jsonSchemaExamples: [null],
    }),
  ),
  timePoint: Schema.Union([
    DatePointSchema,
    IndexedTimePointSchema,
    PropertyReferencedTimeSchema,
  ]).annotate({
    description:
      'A reference to a time point, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.String.annotate({
    description: 'A string representing the type of the operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'TimePointOperation' })

export type TimePointOperation = Schema.Schema.Type<typeof TimePointOperationSchema>

export const RangedTimeOperationSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the default value for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description: 'A boolean indicating whether to include objects that have no value set.',
    jsonSchemaExamples: [null],
  }),
  lowerBoundEndpointBehavior: Schema.Literals(['EXCLUSIVE', 'INCLUSIVE']).annotate({
    description:
      "A string indicating the behavior of the lower bound endpoint, with valid values 'INCLUSIVE' and 'EXCLUSIVE'.",
    jsonSchemaExamples: [null],
  }),
  lowerBoundTimePoint: Schema.Union([
    DatePointSchema,
    IndexedTimePointSchema,
    PropertyReferencedTimeSchema,
  ]).annotate({
    description:
      'The lower bound time point for the operation, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string indicating the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals(['IS_BETWEEN', 'IS_NOT_BETWEEN']).annotate({
    description:
      "A string representing the operator used in the operation. Valid values include 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyParser: Schema.Literals([
    'ANNIVERSARY',
    'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION',
    'UPDATED_AT',
    'VALUE',
    'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION',
  ]).annotate({
    description:
      "A string that specifies the parser for the property. Valid values include 'VALUE', 'UPDATED_AT', 'ANNIVERSARY', 'VALUE_WITH_ZONE_SAME_LOCAL_CONVERSION', and 'ANNIVERSARY_WITH_ZONE_SAME_LOCAL_CONVERSION'.",
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('rangedtime')
    .pipe(Schema.withDecodingDefault(Effect.succeed('rangedtime')))
    .annotate({
      description:
        "A string that specifies the type of property, with a default value of 'rangedtime'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that provides specifications for rendering.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.String.annotate({
    description: 'A string indicating the type of the operation.',
    jsonSchemaExamples: [null],
  }),
  upperBoundEndpointBehavior: Schema.Literals(['EXCLUSIVE', 'INCLUSIVE']).annotate({
    description:
      "A string indicating the behavior of the upper bound endpoint, with valid values 'INCLUSIVE' and 'EXCLUSIVE'.",
    jsonSchemaExamples: [null],
  }),
  upperBoundTimePoint: Schema.Union([
    DatePointSchema,
    IndexedTimePointSchema,
    PropertyReferencedTimeSchema,
  ]).annotate({
    description:
      'The upper bound time point for the operation, which can be a DatePoint, IndexedTimePoint, or PropertyReferencedTime.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'RangedTimeOperation' })

export type RangedTimeOperation = Schema.Schema.Type<typeof RangedTimeOperationSchema>

export const AllPropertyTypesOperationSchema = Schema.Struct({
  coalescingRefineBy: Schema.Union([
    NumOccurrencesRefineBySchema,
    SetOccurrencesRefineBySchema,
  ]).annotate({
    description:
      'An object used to refine the operation by coalescing, which can be one of several types such as NumOccurrencesRefineBy or SetOccurrencesRefineBy.',
    jsonSchemaExamples: [null],
  }),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string specifying the default value for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string indicating the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals(['IS_BLANK', 'IS_KNOWN', 'IS_NOT_BLANK', 'IS_UNKNOWN']).annotate({
    description:
      "A string representing the operation to be performed, with valid values including 'IS_KNOWN', 'IS_UNKNOWN', 'IS_BLANK', and 'IS_NOT_BLANK'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('alltypes')
    .pipe(Schema.withDecodingDefault(Effect.succeed('alltypes')))
    .annotate({
      description: "A string indicating the type of property, with a default value of 'alltypes'.",
      jsonSchemaExamples: [null],
    }),
  pruningRefineBy: Schema.optionalKey(
    Schema.Union([
      RelativeComparativeTimestampRefineBySchema,
      RelativeRangedTimestampRefineBySchema,
      AbsoluteComparativeTimestampRefineBySchema,
      AbsoluteRangedTimestampRefineBySchema,
      AllHistoryRefineBySchema,
      TimePointOperationSchema,
      RangedTimeOperationSchema,
    ]).annotate({
      description:
        'An object used to refine the operation by pruning, which can be one of several types such as RelativeComparativeTimestampRefineBy or AbsoluteRangedTimestampRefineBy.',
      jsonSchemaExamples: [null],
    }),
  ),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing specifications for rendering the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'AllPropertyTypesOperation' })

export type AllPropertyTypesOperation = Schema.Schema.Type<typeof AllPropertyTypesOperationSchema>

export const AssociationDefinitionSchema = Schema.Struct({
  allowsCustomLabels: Schema.Boolean.annotate({
    description: 'A boolean indicating if custom labels are allowed for this association.',
    jsonSchemaExamples: [null],
  }),
  cardinality: Schema.Literals(['ONE_TO_MANY', 'ONE_TO_ONE']).annotate({
    description:
      "The nature of the association in terms of cardinality, which can be 'ONE_TO_ONE' or 'ONE_TO_MANY'.",
    jsonSchemaExamples: [null],
  }),
  category: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      "The category of the association, indicating whether it is defined by HubSpot, the user, an integrator, or for work purposes. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
    jsonSchemaExamples: [null],
  }),
  fromObjectType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "The type of object from which the association originates. Valid values include various HubSpot object types such as 'CONTACT', 'COMPANY', 'DEAL', etc.",
      jsonSchemaExamples: [null],
    }),
  ),
  fromObjectTypeId: Schema.String.annotate({
    description: 'The object type ID from which the association originates.',
    jsonSchemaExamples: [null],
  }),
  hasAllAssociatedObjects: Schema.Boolean.annotate({
    description: 'A boolean indicating if all associated objects are included in the association.',
    jsonSchemaExamples: [null],
  }),
  hasCascadingDeletes: Schema.Boolean.annotate({
    description: 'A boolean indicating if cascading deletes are enabled for this association.',
    jsonSchemaExamples: [null],
  }),
  hasUserEnforcedMaxFromObjectIds: Schema.Boolean.annotate({
    description:
      "A boolean indicating if there is a user-enforced maximum on the number of 'from' object IDs.",
    jsonSchemaExamples: [null],
  }),
  hasUserEnforcedMaxToObjectIds: Schema.Boolean.annotate({
    description:
      "A boolean indicating if there is a user-enforced maximum on the number of 'to' object IDs.",
    jsonSchemaExamples: [null],
  }),
  hidden: Schema.Boolean.annotate({
    description: 'A boolean indicating if the association is hidden.',
    jsonSchemaExamples: [null],
  }),
  hiddenReason: Schema.optionalKey(
    Schema.Literals(['DEFAULT', 'INTERNAL', 'USER_CONFIGURED']).annotate({
      description:
        "The reason why the association is hidden, if applicable. Valid values include 'DEFAULT', 'INTERNAL', and 'USER_CONFIGURED'.",
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The unique identifier for this association definition.',
    jsonSchemaExamples: [null],
  }),
  inverseAllowsCustomLabels: Schema.Boolean.annotate({
    description: 'A boolean indicating if custom labels are allowed for the inverse association.',
    jsonSchemaExamples: [null],
  }),
  inverseCardinality: Schema.Literals(['ONE_TO_MANY', 'ONE_TO_ONE']).annotate({
    description:
      "The cardinality of the inverse association, which can also be 'ONE_TO_ONE' or 'ONE_TO_MANY'.",
    jsonSchemaExamples: [null],
  }),
  inverseHasAllAssociatedObjects: Schema.Boolean.annotate({
    description:
      'A boolean indicating if all associated objects are included in the inverse association.',
    jsonSchemaExamples: [null],
  }),
  inverseId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The unique identifier for the inverse of this association definition.',
    jsonSchemaExamples: [null],
  }),
  inverseLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable label for the inverse association.',
      jsonSchemaExamples: [null],
    }),
  ),
  inverseName: Schema.String.annotate({
    description: 'The name of the inverse association.',
    jsonSchemaExamples: [null],
  }),
  isDefault: Schema.Boolean.annotate({
    description: 'A boolean indicating if this association is the default association.',
    jsonSchemaExamples: [null],
  }),
  isInversePrimary: Schema.Boolean.annotate({
    description: 'A boolean indicating if the inverse association is the primary association.',
    jsonSchemaExamples: [null],
  }),
  isPrimary: Schema.Boolean.annotate({
    description: 'A boolean indicating if this association is the primary association.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable label for the association.',
      jsonSchemaExamples: [null],
    }),
  ),
  maxFromObjectIds: Schema.Number.check(Schema.isInt32()).annotate({
    description: "The maximum number of object IDs that can be associated in the 'from' direction.",
    jsonSchemaExamples: [null],
  }),
  maxToObjectIds: Schema.Number.check(Schema.isInt32()).annotate({
    description: "The maximum number of object IDs that can be associated in the 'to' direction.",
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the association.',
    jsonSchemaExamples: [null],
  }),
  portalUniqueIdentifier: Schema.String.annotate({
    description: 'A unique identifier for the association within the portal.',
    jsonSchemaExamples: [null],
  }),
  readOnly: Schema.Boolean.annotate({
    description: 'A boolean indicating if the association is read-only.',
    jsonSchemaExamples: [null],
  }),
  toObjectType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "The type of object to which the association points. Valid values include various HubSpot object types such as 'CONTACT', 'COMPANY', 'DEAL', etc.",
      jsonSchemaExamples: [null],
    }),
  ),
  toObjectTypeId: Schema.String.annotate({
    description: 'The object type ID to which the association points.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ description: 'The definition of an association', jsonSchemaExamples: [null] })
  .annotate({ identifier: 'AssociationDefinition' })

export type AssociationDefinition = Schema.Schema.Type<typeof AssociationDefinitionSchema>

export const BehavioralEventHttpCompletionRequestSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the email address associated with the event.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventName: Schema.String.annotate({
    description: 'A string representing the name of the event. This is a required property.',
    jsonSchemaExamples: [null],
  }),
  objectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the unique identifier of the object associated with the event.',
      jsonSchemaExamples: [null],
    }),
  ),
  occurredAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'A string representing the date and time when the event occurred, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing key-value pairs of additional properties related to the event. This is a required property.',
    jsonSchemaExamples: [null],
  }),
  utk: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the unique tracking key associated with the event.',
      jsonSchemaExamples: [null],
    }),
  ),
  uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the universally unique identifier for the event.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'BehavioralEventHttpCompletionRequest' })

export type BehavioralEventHttpCompletionRequest = Schema.Schema.Type<
  typeof BehavioralEventHttpCompletionRequestSchema
>

export const BatchedBehavioralEventHttpCompletionRequestSchema = Schema.Struct({
  inputs: Schema.Array(BehavioralEventHttpCompletionRequestSchema).annotate({
    description:
      'An array of BehavioralEventHttpCompletionRequest objects, each representing an individual behavioral event completion request to be processed in the batch. This property is required.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'BatchedBehavioralEventHttpCompletionRequest' })

export type BatchedBehavioralEventHttpCompletionRequest = Schema.Schema.Type<
  typeof BatchedBehavioralEventHttpCompletionRequestSchema
>

export const BehavioralEventTypeDefinitionLabelsSchema = Schema.Struct({
  plural: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The plural form of the label for the event type. This is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  singular: Schema.String.annotate({
    description:
      'The singular form of the label for the event type. This is a string and is required.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'BehavioralEventTypeDefinitionLabels' })

export type BehavioralEventTypeDefinitionLabels = Schema.Schema.Type<
  typeof BehavioralEventTypeDefinitionLabelsSchema
>

export const BoolPropertyOperationSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the default value for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string indicating the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals([
    'HAS_EVER_BEEN_EQUAL_TO',
    'HAS_NEVER_BEEN_EQUAL_TO',
    'IS_EQUAL_TO',
    'IS_NOT_EQUAL_TO',
  ]).annotate({
    description:
      "A string representing the operation to be performed, with valid values including 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'HAS_EVER_BEEN_EQUAL_TO', and 'HAS_NEVER_BEEN_EQUAL_TO'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('bool')
    .pipe(Schema.withDecodingDefault(Effect.succeed('bool')))
    .annotate({
      description: "A string indicating the type of property, with a default value of 'bool'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string specifying the rendering specification for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  value: Schema.Boolean.annotate({
    description: 'A boolean indicating the value to be used in the operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'BoolPropertyOperation' })

export type BoolPropertyOperation = Schema.Schema.Type<typeof BoolPropertyOperationSchema>

export const CalendarDatePropertyOperationSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the default value for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  fiscalYearStart: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "A string that defines the starting month of the fiscal year, with options such as 'JANUARY', 'FEBRUARY', 'MARCH', etc.",
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean that determines whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string that specifies the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals([
    'IN_LAST_TIME_UNIT',
    'IN_LAST_TIME_UNIT_SO_FAR',
    'IN_NEXT_TIME_UNIT',
    'IN_THIS_TIME_UNIT',
    'IN_THIS_TIME_UNIT_SO_FAR',
  ]).annotate({
    description:
      "A string that indicates the operation to be performed, with possible values including 'IN_THIS_TIME_UNIT', 'IN_THIS_TIME_UNIT_SO_FAR', 'IN_NEXT_TIME_UNIT', 'IN_LAST_TIME_UNIT', and 'IN_LAST_TIME_UNIT_SO_FAR'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('calendar-date')
    .pipe(Schema.withDecodingDefault(Effect.succeed('calendar-date')))
    .annotate({
      description:
        "A string that specifies the type of property operation, defaulting to 'calendar-date'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string specifying the rendering specification for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  timeUnit: Schema.Literals(['DAY', 'MONTH', 'QUARTER', 'WEEK', 'YEAR']).annotate({
    description:
      "A string representing the unit of time for the operation, which can be 'DAY', 'WEEK', 'MONTH', 'QUARTER', or 'YEAR'.",
    jsonSchemaExamples: [null],
  }),
  timeUnitCount: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer specifying the number of time units to consider in the operation.',
    jsonSchemaExamples: [null],
  }),
  useFiscalYear: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the fiscal year should be used in the operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'CalendarDatePropertyOperation' })

export type CalendarDatePropertyOperation = Schema.Schema.Type<
  typeof CalendarDatePropertyOperationSchema
>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'A string token used as a cursor to fetch the next page of results. This token is typically returned in the response of a paginated API call.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URL string that points to the next page of results. Clients can use this link to make a request for the subsequent set of data.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'NextPage' })

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const PreviousPageSchema = Schema.Struct({
  before: Schema.String.annotate({
    description: 'A string token used as a cursor to fetch the previous page of results.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL string that provides the link to access the previous page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PreviousPage' })

export type PreviousPage = Schema.Schema.Type<typeof PreviousPageSchema>

export const PagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
  prev: Schema.optionalKey(PreviousPageSchema),
})
  .annotate({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'Paging' })

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const PropertyFilterContextSchema = Schema.Struct({
  objectTypeId: Schema.String.annotate({
    description:
      'A string that uniquely identifies the type of object to which the property filter is applied.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PropertyFilterContext' })

export type PropertyFilterContext = Schema.Schema.Type<typeof PropertyFilterContextSchema>

export const NumberPropertyOperationSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the default value for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string that specifies the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals([
    'HAS_EVER_BEEN_EQUAL_TO',
    'HAS_NEVER_BEEN_EQUAL_TO',
    'IS_EQUAL_TO',
    'IS_GREATER_THAN',
    'IS_GREATER_THAN_OR_EQUAL_TO',
    'IS_LESS_THAN',
    'IS_LESS_THAN_OR_EQUAL_TO',
    'IS_NOT_EQUAL_TO',
  ]).annotate({
    description:
      "A string representing the operation to be performed on the number property. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'IS_GREATER_THAN', 'IS_GREATER_THAN_OR_EQUAL_TO', 'IS_LESS_THAN', 'IS_LESS_THAN_OR_EQUAL_TO', 'HAS_EVER_BEEN_EQUAL_TO', and 'HAS_NEVER_BEEN_EQUAL_TO'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('number')
    .pipe(Schema.withDecodingDefault(Effect.succeed('number')))
    .annotate({
      description:
        "A string that specifies the type of property operation, with a default value of 'number'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that provides specifications for rendering the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  value: Schema.Number.annotate({
    description: 'A number that represents the value to be used in the operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'NumberPropertyOperation' })

export type NumberPropertyOperation = Schema.Schema.Type<typeof NumberPropertyOperationSchema>

export const StringPropertyOperationSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the default value to be used if no other value is set.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string indicating the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals([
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
  ]).annotate({
    description:
      "A string representing the operation to be performed, with valid values including 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'DOES_NOT_CONTAIN', 'STARTS_WITH', 'ENDS_WITH', 'HAS_EVER_BEEN_EQUAL_TO', 'HAS_NEVER_BEEN_EQUAL_TO', 'HAS_EVER_CONTAINED', and 'HAS_NEVER_CONTAINED'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('string')
    .pipe(Schema.withDecodingDefault(Effect.succeed('string')))
    .annotate({
      description: "A string indicating the type of property, defaulting to 'string'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that provides specifications for rendering the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  value: Schema.String.annotate({
    description: 'A string that specifies the value to be used in the operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'StringPropertyOperation' })

export type StringPropertyOperation = Schema.Schema.Type<typeof StringPropertyOperationSchema>

export const DateTimePropertyOperationSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the default value for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string indicating the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals([
    'IS_AFTER',
    'IS_AFTER_DATE',
    'IS_BEFORE',
    'IS_BEFORE_DATE',
    'IS_EQUAL_TO',
  ]).annotate({
    description:
      "A string representing the operation to be performed, such as 'IS_BEFORE', 'IS_AFTER', 'IS_EQUAL_TO', 'IS_BEFORE_DATE', or 'IS_AFTER_DATE'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('datetime')
    .pipe(Schema.withDecodingDefault(Effect.succeed('datetime')))
    .annotate({
      description: "A string indicating the type of property, with a default value of 'datetime'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string specifying the rendering specification for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requiresTimeZoneConversion: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the operation requires time zone conversion.',
    jsonSchemaExamples: [null],
  }),
  timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'An integer representing the timestamp for the operation, in int64 format.',
      jsonSchemaExamples: [null],
    }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'DateTimePropertyOperation' })

export type DateTimePropertyOperation = Schema.Schema.Type<typeof DateTimePropertyOperationSchema>

export const RangedDatePropertyOperationSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the default value for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property.',
    jsonSchemaExamples: [null],
  }),
  lowerBoundTimestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer representing the lower bound of the date range as a Unix timestamp in milliseconds.',
      jsonSchemaExamples: [null],
    }),
  operationType: Schema.String.annotate({
    description: 'A string representing the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals(['IS_BETWEEN', 'IS_NOT_BETWEEN']).annotate({
    description:
      "A string representing the operation to be performed, with valid values including 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('datetime-ranged')
    .pipe(Schema.withDecodingDefault(Effect.succeed('datetime-ranged')))
    .annotate({
      description: "A string indicating the type of property, defaulting to 'datetime-ranged'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string specifying the rendering specification for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requiresTimeZoneConversion: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether time zone conversion is required for this operation.',
    jsonSchemaExamples: [null],
  }),
  upperBoundTimestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'An integer representing the upper bound of the date range as a Unix timestamp in milliseconds.',
      jsonSchemaExamples: [null],
    }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'RangedDatePropertyOperation' })

export type RangedDatePropertyOperation = Schema.Schema.Type<
  typeof RangedDatePropertyOperationSchema
>

export const ComparativeDatePropertyOperationSchema = Schema.Struct({
  comparisonPropertyName: Schema.String.annotate({
    description: 'A string specifying the name of the property to be compared against.',
    jsonSchemaExamples: [null],
  }),
  defaultComparisonValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the default value to compare against if the comparison property is not set.',
      jsonSchemaExamples: [null],
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the default value to use if no specific comparison value is set.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that do not have a value set for the property being compared.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string indicating the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals(['IS_AFTER', 'IS_BEFORE']).annotate({
    description:
      "A string representing the comparison operator used in the operation. Valid values include 'IS_BEFORE' and 'IS_AFTER'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('datetime-comparative')
    .pipe(Schema.withDecodingDefault(Effect.succeed('datetime-comparative')))
    .annotate({
      description:
        "A string indicating the type of property operation, which is 'datetime-comparative' for this component.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing specifications for rendering the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ComparativeDatePropertyOperation' })

export type ComparativeDatePropertyOperation = Schema.Schema.Type<
  typeof ComparativeDatePropertyOperationSchema
>

export const ComparativeBoolPropertyOperationSchema = Schema.Struct({
  comparisonPropertyName: Schema.String.annotate({
    description: 'A string specifying the name of the property to compare against.',
    jsonSchemaExamples: [null],
  }),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the default value to use if no value is set.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set for the property should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string specifying the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals(['IS_EQUAL_TO', 'IS_NOT_EQUAL_TO']).annotate({
    description:
      "A string representing the comparison operator to be used. Valid values are 'IS_EQUAL_TO' and 'IS_NOT_EQUAL_TO'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('bool-comparative')
    .pipe(Schema.withDecodingDefault(Effect.succeed('bool-comparative')))
    .annotate({
      description:
        "A string indicating the type of property operation, defaulting to 'bool-comparative'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that may define how the operation should be rendered, though specifics are not detailed in the spec.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ComparativeBoolPropertyOperation' })

export type ComparativeBoolPropertyOperation = Schema.Schema.Type<
  typeof ComparativeBoolPropertyOperationSchema
>

export const ComparativeNumberPropertyOperationSchema = Schema.Struct({
  comparisonPropertyName: Schema.String.annotate({
    description: 'A string representing the name of the property to compare against.',
    jsonSchemaExamples: [null],
  }),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the default value to use if no comparison value is set.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property being compared.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string representing the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals([
    'IS_EQUAL_TO',
    'IS_GREATER_THAN',
    'IS_GREATER_THAN_OR_EQUAL_TO',
    'IS_LESS_THAN',
    'IS_LESS_THAN_OR_EQUAL_TO',
    'IS_NOT_EQUAL_TO',
  ]).annotate({
    description:
      "A string representing the comparison operator. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'IS_GREATER_THAN', 'IS_GREATER_THAN_OR_EQUAL_TO', 'IS_LESS_THAN', and 'IS_LESS_THAN_OR_EQUAL_TO'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('number-comparative')
    .pipe(Schema.withDecodingDefault(Effect.succeed('number-comparative')))
    .annotate({
      description:
        "A string indicating the type of property operation. Defaults to 'number-comparative'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that specifies how the operation should be rendered.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ComparativeNumberPropertyOperation' })

export type ComparativeNumberPropertyOperation = Schema.Schema.Type<
  typeof ComparativeNumberPropertyOperationSchema
>

export const ComparativeStringPropertyOperationSchema = Schema.Struct({
  comparisonPropertyName: Schema.String.annotate({
    description: 'The name of the property to compare against, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the default value to use in the operation if no value is set.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that do not have a value set for the property.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string representing the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals([
    'CONTAINS',
    'DOES_NOT_CONTAIN',
    'ENDS_WITH',
    'IS_EQUAL_TO',
    'IS_NOT_EQUAL_TO',
    'STARTS_WITH',
  ]).annotate({
    description:
      "A string representing the comparison operation to perform. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'DOES_NOT_CONTAIN', 'STARTS_WITH', and 'ENDS_WITH'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('string-comparative')
    .pipe(Schema.withDecodingDefault(Effect.succeed('string-comparative')))
    .annotate({
      description:
        "A string indicating the type of property operation, defaulting to 'string-comparative'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string specifying how the operation should be rendered.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ComparativeStringPropertyOperation' })

export type ComparativeStringPropertyOperation = Schema.Schema.Type<
  typeof ComparativeStringPropertyOperationSchema
>

export const ComparativePropertyUpdatedOperationSchema = Schema.Struct({
  comparisonPropertyName: Schema.String.annotate({
    description: 'A string representing the name of the property to compare against.',
    jsonSchemaExamples: [null],
  }),
  defaultComparisonValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that specifies the default comparison value to use if no comparison value is set.',
      jsonSchemaExamples: [null],
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that specifies the default value to use if no value is set.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string representing the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals(['IS_AFTER', 'IS_BEFORE']).annotate({
    description:
      "A string that defines the comparison operator to use, with valid values being 'IS_BEFORE' and 'IS_AFTER'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string that provides a human-readable name for the operator.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('property-updated-comparative')
    .pipe(Schema.withDecodingDefault(Effect.succeed('property-updated-comparative')))
    .annotate({
      description:
        "A string that specifies the type of property operation, with a default value of 'property-updated-comparative'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that defines the rendering specification for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ComparativePropertyUpdatedOperation' })

export type ComparativePropertyUpdatedOperation = Schema.Schema.Type<
  typeof ComparativePropertyUpdatedOperationSchema
>

export const RollingDateRangePropertyOperationSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the default value for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property.',
    jsonSchemaExamples: [null],
  }),
  numberOfDays: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer specifying the number of days for the rolling date range operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string indicating the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals([
    'IS_LESS_THAN_X_DAYS_AGO',
    'IS_LESS_THAN_X_DAYS_FROM_NOW',
    'IS_MORE_THAN_X_DAYS_AGO',
    'IS_MORE_THAN_X_DAYS_FROM_NOW',
  ]).annotate({
    description:
      "A string specifying the operation to perform, with valid values including 'IS_LESS_THAN_X_DAYS_AGO', 'IS_MORE_THAN_X_DAYS_AGO', 'IS_LESS_THAN_X_DAYS_FROM_NOW', and 'IS_MORE_THAN_X_DAYS_FROM_NOW'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('datetime-rolling')
    .pipe(Schema.withDecodingDefault(Effect.succeed('datetime-rolling')))
    .annotate({
      description:
        "A string indicating the type of property, with a default value of 'datetime-rolling'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that specifies the rendering specification for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requiresTimeZoneConversion: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the operation requires time zone conversion.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'RollingDateRangePropertyOperation' })

export type RollingDateRangePropertyOperation = Schema.Schema.Type<
  typeof RollingDateRangePropertyOperationSchema
>

export const RollingPropertyUpdatedOperationSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that provides a default value for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  numberOfDays: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the number of days to consider for the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string that specifies the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals(['NOT_UPDATED_IN_LAST_X_DAYS', 'UPDATED_IN_LAST_X_DAYS']).annotate({
    description:
      "A string specifying the operation to be performed, with valid values being 'UPDATED_IN_LAST_X_DAYS' and 'NOT_UPDATED_IN_LAST_X_DAYS'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('rolling-property-updated')
    .pipe(Schema.withDecodingDefault(Effect.succeed('rolling-property-updated')))
    .annotate({
      description:
        "A string indicating the type of property operation, which is 'rolling-property-updated'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that specifies the rendering specification for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'RollingPropertyUpdatedOperation' })

export type RollingPropertyUpdatedOperation = Schema.Schema.Type<
  typeof RollingPropertyUpdatedOperationSchema
>

export const EnumerationPropertyOperationSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the default value for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string indicating the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals([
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
  ]).annotate({
    description:
      "A string specifying the operation to perform, with valid values including 'IS_ANY_OF', 'IS_NONE_OF', 'IS_EXACTLY', 'IS_NOT_EXACTLY', 'CONTAINS_ALL', 'DOES_NOT_CONTAIN_ALL', 'HAS_EVER_BEEN_ANY_OF', 'HAS_NEVER_BEEN_ANY_OF', 'HAS_EVER_BEEN_EXACTLY', 'HAS_NEVER_BEEN_EXACTLY', 'HAS_EVER_CONTAINED_ALL', and 'HAS_NEVER_CONTAINED_ALL'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('enumeration')
    .pipe(Schema.withDecodingDefault(Effect.succeed('enumeration')))
    .annotate({
      description:
        "A string indicating the type of property, which is 'enumeration' for this operation.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that specifies the rendering specifications for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  values: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings representing the values to be used in the operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'EnumerationPropertyOperation' })

export type EnumerationPropertyOperation = Schema.Schema.Type<
  typeof EnumerationPropertyOperationSchema
>

export const RangedNumberPropertyOperationSchema = Schema.Struct({
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the default value for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  lowerBound: Schema.Number.annotate({
    description: 'A number that specifies the lower bound of the range.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string that describes the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals(['IS_BETWEEN', 'IS_NOT_BETWEEN']).annotate({
    description:
      "A string that defines the operation to be performed, with valid values including 'IS_BETWEEN' and 'IS_NOT_BETWEEN'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('number-ranged')
    .pipe(Schema.withDecodingDefault(Effect.succeed('number-ranged')))
    .annotate({
      description:
        "A string that specifies the type of property operation, with a default value of 'number-ranged'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that provides specifications for rendering the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  upperBound: Schema.Number.annotate({
    description: 'A number that specifies the upper bound of the range.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'RangedNumberPropertyOperation' })

export type RangedNumberPropertyOperation = Schema.Schema.Type<
  typeof RangedNumberPropertyOperationSchema
>

export const MultiStringPropertyOperationSchema = Schema.Struct({
  coalescingRefineBy: Schema.Union([
    NumOccurrencesRefineBySchema,
    SetOccurrencesRefineBySchema,
  ]).annotate({
    description:
      "A refinement option for coalescing operations, which can be either 'NumOccurrencesRefineBy' or 'SetOccurrencesRefineBy'.",
    jsonSchemaExamples: [null],
  }),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A default value to be used if no other value is set.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'The type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals([
    'CONTAINS',
    'CONTAINS_EXACTLY',
    'DOES_NOT_CONTAIN',
    'DOES_NOT_CONTAIN_EXACTLY',
    'ENDS_WITH',
    'IS_EQUAL_TO',
    'IS_NOT_EQUAL_TO',
    'STARTS_WITH',
  ]).annotate({
    description:
      "The operator used in the operation. Valid values include 'IS_EQUAL_TO', 'IS_NOT_EQUAL_TO', 'CONTAINS', 'CONTAINS_EXACTLY', 'DOES_NOT_CONTAIN', 'DOES_NOT_CONTAIN_EXACTLY', 'STARTS_WITH', and 'ENDS_WITH'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'The name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('multistring')
    .pipe(Schema.withDecodingDefault(Effect.succeed('multistring')))
    .annotate({
      description:
        "The type of property being operated on, which is 'multistring' for this operation.",
      jsonSchemaExamples: [null],
    }),
  pruningRefineBy: Schema.optionalKey(
    Schema.Union([
      RelativeComparativeTimestampRefineBySchema,
      RelativeRangedTimestampRefineBySchema,
      AbsoluteComparativeTimestampRefineBySchema,
      AbsoluteRangedTimestampRefineBySchema,
      AllHistoryRefineBySchema,
      TimePointOperationSchema,
      RangedTimeOperationSchema,
    ]).annotate({
      description:
        "A refinement option that further specifies the operation, which can be one of several types such as 'RelativeComparativeTimestampRefineBy', 'RelativeRangedTimestampRefineBy', 'AbsoluteComparativeTimestampRefineBy', 'AbsoluteRangedTimestampRefineBy', 'AllHistoryRefineBy', 'TimePointOperation', or 'RangedTimeOperation'.",
      jsonSchemaExamples: [null],
    }),
  ),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specification for how the operation should be rendered.',
      jsonSchemaExamples: [null],
    }),
  ),
  values: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of string values that are involved in the operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'MultiStringPropertyOperation' })

export type MultiStringPropertyOperation = Schema.Schema.Type<
  typeof MultiStringPropertyOperationSchema
>

export const DatePropertyOperationSchema = Schema.Struct({
  day: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer specifying the day component of the date.',
    jsonSchemaExamples: [null],
  }),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the default value to use if no specific value is set.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property.',
    jsonSchemaExamples: [null],
  }),
  month: Schema.Literals([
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
  ]).annotate({
    description: 'An integer specifying the month component of the date.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string indicating the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals(['AFTER', 'BEFORE', 'EQUAL']).annotate({
    description:
      "A string representing the operation to be performed, with valid values including 'IS_BEFORE', 'IS_AFTER', and 'IS_EQUAL_TO'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string that provides a human-readable name for the operator.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('date')
    .pipe(Schema.withDecodingDefault(Effect.succeed('date')))
    .annotate({
      description: "A string indicating the type of property, which defaults to 'date'.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that specifies how the operation should be rendered or displayed.',
      jsonSchemaExamples: [null],
    }),
  ),
  year: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer specifying the year component of the date.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'DatePropertyOperation' })

export type DatePropertyOperation = Schema.Schema.Type<typeof DatePropertyOperationSchema>

export const RegexPropertyOperationSchema = Schema.Struct({
  caseSensitive: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the regex matching should be case-sensitive.',
    jsonSchemaExamples: [null],
  }),
  defaultValue: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string specifying the default value to be used if no value is set.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean that determines whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string indicating the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals(['DOES_NOT_MATCH_REGEX', 'MATCHES_REGEX']).annotate({
    description:
      "A string specifying the operation to perform, with valid values being 'MATCHES_REGEX' and 'DOES_NOT_MATCH_REGEX'.",
    jsonSchemaExamples: [null],
  }),
  operatorName: Schema.String.annotate({
    description: 'A string representing the name of the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  pattern: Schema.String.annotate({
    description: 'A string representing the regex pattern to be used in the operation.',
    jsonSchemaExamples: [null],
  }),
  propertyType: Schema.Literal('regex')
    .pipe(Schema.withDecodingDefault(Effect.succeed('regex')))
    .annotate({
      description:
        "A string indicating the type of property operation, which is 'regex' for this component.",
      jsonSchemaExamples: [null],
    }),
  renderSpec: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that may define how the operation is rendered, though its specific use is not detailed.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'RegexPropertyOperation' })

export type RegexPropertyOperation = Schema.Schema.Type<typeof RegexPropertyOperationSchema>

export const PropertyFilterSchema = Schema.Struct({
  context: Schema.optionalKey(PropertyFilterContextSchema),
  filterInsightsId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the ID for insights related to the filter.',
      jsonSchemaExamples: [null],
    }),
  ),
  filterType: Schema.Literal('PROPERTY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('PROPERTY')))
    .annotate({
      description:
        "A string that specifies the type of filter being applied. The default value is 'PROPERTY'.",
      jsonSchemaExamples: [null],
    }),
  frameworkFilterId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'An integer that uniquely identifies the framework filter.',
        jsonSchemaExamples: [null],
      }),
  ),
  operation: Schema.Union([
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
  ]).annotate({
    description:
      'Defines the operation to be performed on the property. It can be one of several types, such as BoolPropertyOperation, NumberPropertyOperation, StringPropertyOperation, etc.',
    jsonSchemaExamples: [null],
  }),
  property: Schema.String.annotate({
    description: 'A string representing the name of the property to which the filter is applied.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PropertyFilter' })

export type PropertyFilter = Schema.Schema.Type<typeof PropertyFilterSchema>

export const ComboEventRuleSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer specifying the number of times the event must occur for the rule to be satisfied.',
    jsonSchemaExamples: [null],
  }),
  eventTypeId: Schema.String.annotate({
    description: 'The unique identifier for the type of event this rule applies to.',
    jsonSchemaExamples: [null],
  }),
  lookbackWindowDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An integer representing the number of days to look back when evaluating the rule.',
      jsonSchemaExamples: [null],
    }),
  ),
  propertyFilters: Schema.Array(PropertyFilterSchema).annotate({
    description:
      'An array of property filters that must be satisfied for the rule to apply. Each filter specifies conditions on event properties.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ComboEventRule' })

export type ComboEventRule = Schema.Schema.Type<typeof ComboEventRuleSchema>

type ComboEventRuleBranchType = {
  composingRules: readonly Schema.Schema.Type<typeof ComboEventRuleSchema>[]
  operationType: 'AND' | 'OR'
  ruleBranches: readonly ComboEventRuleBranchType[]
}

export const ComboEventRuleBranchSchema: Schema.Codec<ComboEventRuleBranchType, unknown> =
  Schema.Struct({
    composingRules: Schema.Array(ComboEventRuleSchema).annotate({
      description:
        'An array of ComboEventRule objects that define the individual rules composing this branch.',
      jsonSchemaExamples: [null],
    }),
    operationType: Schema.Literals(['AND', 'OR']).annotate({
      description:
        "The type of logical operation applied to the rule branches and composing rules. Valid values are 'AND' and 'OR'.",
      jsonSchemaExamples: [null],
    }),
    ruleBranches: Schema.Array(Schema.suspend(() => ComboEventRuleBranchSchema)).annotate({
      description:
        'An array of nested ComboEventRuleBranch objects, allowing for hierarchical rule definitions.',
      jsonSchemaExamples: [null],
    }),
  })
    .annotate({ jsonSchemaExamples: [null] })
    .annotate({ identifier: 'ComboEventRuleBranch' })

export type ComboEventRuleBranch = Schema.Schema.Type<typeof ComboEventRuleBranchSchema>

export const ExternalPrimaryObjectResolutionRuleSchema = Schema.Struct({
  eventPropertyName: Schema.String.annotate({
    description:
      'The name of the property on the event that is used for resolution. It is a string.',
    jsonSchemaExamples: [null],
  }),
  targetObjectPropertyName: Schema.String.annotate({
    description:
      'The name of the property on the target object that is used for resolution. It is a string.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ExternalPrimaryObjectResolutionRule' })

export type ExternalPrimaryObjectResolutionRule = Schema.Schema.Type<
  typeof ExternalPrimaryObjectResolutionRuleSchema
>

export const ExternalObjectResolutionMappingResponseSchema = Schema.Struct({
  primaryObjectRule: ExternalPrimaryObjectResolutionRuleSchema,
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ExternalObjectResolutionMappingResponse' })

export type ExternalObjectResolutionMappingResponse = Schema.Schema.Type<
  typeof ExternalObjectResolutionMappingResponseSchema
>

export const PropertyModificationMetadataSchema = Schema.Struct({
  archivable: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the property can be archived.',
    jsonSchemaExamples: [null],
  }),
  readOnlyDefinition: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the definition of the property is read-only.',
    jsonSchemaExamples: [null],
  }),
  readOnlyOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether the options of the property are read-only.',
      jsonSchemaExamples: [null],
    }),
  ),
  readOnlyValue: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the value of the property is read-only.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PropertyModificationMetadata' })

export type PropertyModificationMetadata = Schema.Schema.Type<
  typeof PropertyModificationMetadataSchema
>

export const OptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A detailed description of the option, providing additional context.',
      jsonSchemaExamples: [null],
    }),
  ),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An integer that determines the order in which the option appears relative to other options.',
      jsonSchemaExamples: [null],
    }),
  ),
  hidden: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the option is hidden from users.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description: 'The display name of the option, shown to users.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description: 'The internal value associated with the option, used in data processing.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ description: 'A HubSpot property option', jsonSchemaExamples: [null] })
  .annotate({ identifier: 'Option' })

export type Option = Schema.Schema.Type<typeof OptionSchema>

export const PropertySchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the property is archived.',
      jsonSchemaExamples: [null],
    }),
  ),
  archivedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this property was archived, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  calculated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the property is calculated.',
      jsonSchemaExamples: [null],
    }),
  ),
  calculationFormula: Schema.optionalKey(
    Schema.String.annotate({
      description: "The formula used to calculate the property's value, if applicable.",
      jsonSchemaExamples: [null],
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this property was created, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdUserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user who created this property.',
      jsonSchemaExamples: [null],
    }),
  ),
  currencyPropertyName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the currency property associated with this property.',
      jsonSchemaExamples: [null],
    }),
  ),
  dataSensitivity: Schema.optionalKey(
    Schema.Literals(['highly_sensitive', 'non_sensitive', 'sensitive']).annotate({
      description:
        "The sensitivity level of the data, with valid values including 'non_sensitive', 'sensitive', and 'highly_sensitive'.",
      jsonSchemaExamples: [null],
    }),
  ),
  dateDisplayHint: Schema.optionalKey(
    Schema.Literals(['absolute', 'absolute_with_relative', 'time_since', 'time_until']).annotate({
      description:
        "A hint for displaying date properties, with valid values including 'absolute', 'absolute_with_relative', 'time_since', and 'time_until'.",
      jsonSchemaExamples: [null],
    }),
  ),
  description: Schema.String.annotate({
    description: 'A description of the property.',
    jsonSchemaExamples: [null],
  }),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The order in which this property is displayed relative to other properties.',
      jsonSchemaExamples: [null],
    }),
  ),
  externalOptions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the property options are external.',
      jsonSchemaExamples: [null],
    }),
  ),
  fieldType: Schema.String.annotate({
    description: 'The field type of the property.',
    jsonSchemaExamples: [null],
  }),
  formField: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the property is a form field.',
      jsonSchemaExamples: [null],
    }),
  ),
  groupName: Schema.String.annotate({
    description: 'The name of the group to which this property belongs.',
    jsonSchemaExamples: [null],
  }),
  hasUniqueValue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the property has a unique value.',
      jsonSchemaExamples: [null],
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the property is hidden.',
      jsonSchemaExamples: [false],
    }),
  ),
  hubspotDefined: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the property is defined by HubSpot.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description: 'The display label for the property.',
    jsonSchemaExamples: [null],
  }),
  modificationMetadata: Schema.optionalKey(PropertyModificationMetadataSchema),
  name: Schema.String.annotate({
    description: 'The unique name of the property.',
    jsonSchemaExamples: [null],
  }),
  numberDisplayHint: Schema.optionalKey(
    Schema.Literals([
      'currency',
      'duration',
      'formatted',
      'percentage',
      'probability',
      'unformatted',
    ]).annotate({
      description:
        "A hint for displaying number properties, with valid values including 'unformatted', 'formatted', 'currency', 'percentage', 'duration', and 'probability'.",
      jsonSchemaExamples: [null],
    }),
  ),
  options: Schema.Array(OptionSchema).annotate({
    description:
      'An array of options available for this property, applicable if the property supports multiple values.',
    jsonSchemaExamples: [null],
  }),
  referencedObjectType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of object that this property references.',
      jsonSchemaExamples: [null],
    }),
  ),
  sensitiveDataCategories: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An array of categories indicating the sensitivity of the data.',
      jsonSchemaExamples: [null],
    }),
  ),
  showCurrencySymbol: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether a currency symbol is shown for the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  textDisplayHint: Schema.optionalKey(
    Schema.Literals([
      'domain_name',
      'email',
      'ip_address',
      'multi_line',
      'phone_number',
      'physical_address',
      'postal_code',
      'unformatted_single_line',
    ]).annotate({
      description:
        "A hint for displaying text properties, with valid values including 'unformatted_single_line', 'multi_line', 'email', 'phone_number', 'domain_name', 'ip_address', 'physical_address', and 'postal_code'.",
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.String.annotate({
    description: 'The data type of the property.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when this property was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedUserId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user who last updated this property.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ description: 'A HubSpot property', jsonSchemaExamples: [null] })
  .annotate({ identifier: 'Property' })

export type Property = Schema.Schema.Type<typeof PropertySchema>

export const ExternalBehavioralEventTypeDefinitionSchema = Schema.Struct({
  archived: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the event type is archived.',
    jsonSchemaExamples: [null],
  }),
  associations: Schema.Array(AssociationDefinitionSchema).annotate({
    description: 'An array of association definitions related to the event type.',
    jsonSchemaExamples: [null],
  }),
  comboEventRules: Schema.optionalKey(ComboEventRuleBranchSchema),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'A string representing the date and time when the event type was created, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the ID of the user who created the event type.',
      jsonSchemaExamples: [null],
    }),
  ),
  customMatchingId: Schema.optionalKey(ExternalObjectResolutionMappingResponseSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing a description of the event type.',
      jsonSchemaExamples: [null],
    }),
  ),
  detailTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string template used for the details of the event.',
      jsonSchemaExamples: [null],
    }),
  ),
  fullyQualifiedName: Schema.String.annotate({
    description: 'A string representing the fully qualified name of the event type.',
    jsonSchemaExamples: [null],
  }),
  headerTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string template used for the header of the event.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'A string representing the unique identifier of the event type.',
    jsonSchemaExamples: [null],
  }),
  labels: BehavioralEventTypeDefinitionLabelsSchema,
  name: Schema.String.annotate({
    description: 'A string representing the name of the event type.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description: 'A string representing the object type ID associated with the event type.',
    jsonSchemaExamples: [null],
  }),
  primaryObject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the primary object associated with the event type.',
      jsonSchemaExamples: [null],
    }),
  ),
  primaryObjectId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the ID of the primary object associated with the event type.',
      jsonSchemaExamples: [null],
    }),
  ),
  properties: Schema.Array(PropertySchema).annotate({
    description: 'An array of property objects associated with the event type.',
    jsonSchemaExamples: [null],
  }),
  trackingType: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        "A string indicating the tracking type of the event. Valid values include 'VISITED_URL', 'CLICKED_ELEMENT', 'CUSTOM_SCRIPT', 'MANUAL', 'IMPORT', 'PROPERTY_CHANGE', 'COMBO_EVENT', 'WEBHOOK', 'APP_EVENT', 'AUTOCAPTURE_EVENT', 'CUSTOM_SIGNAL', and 'POLLING'.",
      jsonSchemaExamples: [null],
    }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'A string representing the date and time when the event type was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the ID of the user who last updated the event type.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ExternalBehavioralEventTypeDefinition' })

export type ExternalBehavioralEventTypeDefinition = Schema.Schema.Type<
  typeof ExternalBehavioralEventTypeDefinitionSchema
>

export const CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema = Schema.Struct(
  {
    paging: Schema.optionalKey(PagingSchema),
    results: Schema.Array(ExternalBehavioralEventTypeDefinitionSchema).annotate({
      description:
        'An array containing the external behavioral event type definitions returned in the current page.',
      jsonSchemaExamples: [null],
    }),
    total: Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of external behavioral event type definitions available.',
      jsonSchemaExamples: [null],
    }),
  },
)
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'CollectionResponseWithTotalExternalBehavioralEventTypeDefinition' })

export type CollectionResponseWithTotalExternalBehavioralEventTypeDefinition = Schema.Schema.Type<
  typeof CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail. This is a string property.',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description:
        'Context about the error condition, represented as an object where each key is a context name and each value is an array of strings providing additional details.',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the field or parameter in which the error was found. This is a string property.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate. This is a required string property.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A specific category that contains more specific detail about the error. This is a string property.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'ErrorDetail' })

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description:
        'Context about the error condition, represented as an object with additional properties.',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets.',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description:
        'Further information about the error, represented as an array of ErrorDetail objects.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate.',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    jsonSchemaExamples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })
  .annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const OptionInputSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing additional information about the option.',
      jsonSchemaExamples: [null],
    }),
  ),
  displayOrder: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer indicating the order in which the option should be displayed relative to other options.',
    jsonSchemaExamples: [null],
  }),
  hidden: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the option is hidden from view.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description: 'A string representing the display label for the option.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description: 'A string representing the unique value associated with the option.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'OptionInput' })

export type OptionInput = Schema.Schema.Type<typeof OptionInputSchema>

export const ExternalBehavioralEventPropertyCreateSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing additional information about the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({
    description: 'A string representing the display name of the property. This field is required.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the unique name of the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(OptionInputSchema).annotate({
      description:
        'An array of OptionInput objects that define the possible values for the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.String.annotate({
    description: 'A string indicating the data type of the property. This field is required.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ExternalBehavioralEventPropertyCreate' })

export type ExternalBehavioralEventPropertyCreate = Schema.Schema.Type<
  typeof ExternalBehavioralEventPropertyCreateSchema
>

export const ExternalBehavioralEventPropertyDefinitionPatchSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing additional information about the event property.',
      jsonSchemaExamples: [null],
    }),
  ),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
  ),
  hidden: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [null] })),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the display name of the event property.',
      jsonSchemaExamples: [null],
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(OptionInputSchema).annotate({
      description:
        'An array of OptionInput objects, each defining a selectable option for the event property.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ExternalBehavioralEventPropertyDefinitionPatch' })

export type ExternalBehavioralEventPropertyDefinitionPatch = Schema.Schema.Type<
  typeof ExternalBehavioralEventPropertyDefinitionPatchSchema
>

export const ExternalObjectResolutionMappingRequestSchema = Schema.Struct({
  primaryObjectRule: ExternalPrimaryObjectResolutionRuleSchema,
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ExternalObjectResolutionMappingRequest' })

export type ExternalObjectResolutionMappingRequest = Schema.Schema.Type<
  typeof ExternalObjectResolutionMappingRequestSchema
>

export const ExternalBehavioralEventTypeDefinitionEggSchema = Schema.Struct({
  customMatchingId: Schema.optionalKey(ExternalObjectResolutionMappingRequestSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing a description of the event type.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeDefaultProperties: Schema.Boolean.annotate({
    description: 'A boolean indicating whether default properties should be included.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description: 'A string representing the label of the event type.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the name of the event type.',
      jsonSchemaExamples: [null],
    }),
  ),
  primaryObject: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string indicating the primary object associated with the event type.',
      jsonSchemaExamples: [null],
    }),
  ),
  propertyDefinitions: Schema.Array(ExternalBehavioralEventPropertyCreateSchema).annotate({
    description:
      'An array of property definitions, each represented by an ExternalBehavioralEventPropertyCreate object.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ExternalBehavioralEventTypeDefinitionEgg' })

export type ExternalBehavioralEventTypeDefinitionEgg = Schema.Schema.Type<
  typeof ExternalBehavioralEventTypeDefinitionEggSchema
>

export const PropertyPatchSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing a detailed description of the property.',
      jsonSchemaExamples: [null],
    }),
  ),
  displayOrder: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer indicating the order in which the property should be displayed.',
      jsonSchemaExamples: [null],
    }),
  ),
  hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether the property is hidden from view.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable label for the property, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The unique name of the property being modified. It is a required string field.',
    jsonSchemaExamples: [null],
  }),
  options: Schema.optionalKey(
    Schema.Array(OptionInputSchema).annotate({
      description:
        'An array of OptionInput objects, each representing possible options for the property.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PropertyPatch' })

export type PropertyPatch = Schema.Schema.Type<typeof PropertyPatchSchema>

export const ExternalBehavioralEventTypeDefinitionPatchSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing a description of the event type.',
      jsonSchemaExamples: [null],
    }),
  ),
  detailTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string specifying the template for the details of the event type.',
      jsonSchemaExamples: [null],
    }),
  ),
  headerTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string defining the template for the header of the event type.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the label of the event type.',
      jsonSchemaExamples: [null],
    }),
  ),
  propertyOrder: Schema.Array(PropertyPatchSchema).annotate({
    description:
      'An array of PropertyPatch objects that specifies the order of properties for the event type.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'ExternalBehavioralEventTypeDefinitionPatch' })

export type ExternalBehavioralEventTypeDefinitionPatch = Schema.Schema.Type<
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
  content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)), example: null } },
}
