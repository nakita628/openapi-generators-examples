import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const PublicNumOccurrencesRefineBySchema = z
  .object({
    maxOccurrences: z
      .int32()
      .meta({
        description:
          'An integer representing the maximum number of occurrences allowed for the refinement.',
        examples: [null],
      })
      .exactOptional(),
    minOccurrences: z
      .int32()
      .meta({
        description:
          'An integer representing the minimum number of occurrences required for the refinement.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('NUM_OCCURRENCES')
      .default('NUM_OCCURRENCES')
      .meta({
        description:
          "A string that specifies the type of refinement. The default value is 'NUM_OCCURRENCES'.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a refinement criterion based on the number of occurrences, used in filtering operations within the ListAppService API. This component is typically used to specify the minimum and maximum number of times an event or condition should occur.',
    examples: [null],
  })
  .meta({ ref: 'PublicNumOccurrencesRefineBy' })

export type PublicNumOccurrencesRefineBy = z.infer<typeof PublicNumOccurrencesRefineBySchema>

export const PublicSetOccurrencesRefineBySchema = z
  .object({
    setType: z
      .string()
      .meta({
        description: 'A string representing the specific set type used for refining occurrences.',
        examples: [null],
      }),
    type: z
      .literal('SET_OCCURRENCES')
      .default('SET_OCCURRENCES')
      .meta({
        description:
          "A string that specifies the type of refinement. The default value is 'SET_OCCURRENCES'.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a refinement criterion for filtering based on a set number of occurrences. This component is used within filter operations to specify how occurrences should be refined.',
    examples: [null],
  })
  .meta({ ref: 'PublicSetOccurrencesRefineBy' })

export type PublicSetOccurrencesRefineBy = z.infer<typeof PublicSetOccurrencesRefineBySchema>

export const PublicTimeOffsetSchema = z
  .object({
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer specifying the magnitude of the time offset in the specified time unit.',
        examples: [null],
      }),
    offsetDirection: z
      .string()
      .meta({
        description:
          "A string indicating the direction of the time offset. Valid values are 'BEFORE' and 'AFTER'.",
        examples: [null],
      }),
    timeUnit: z
      .string()
      .meta({
        description:
          "A string representing the unit of time for the offset, such as 'DAYS', 'HOURS', 'MINUTES', etc.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicTimeOffset component represents a time offset used in various operations within the API. It is used to specify a direction, unit, and amount of time to offset, typically in contexts where relative time calculations are needed.',
    examples: [null],
  })
  .meta({ ref: 'PublicTimeOffset' })

export type PublicTimeOffset = z.infer<typeof PublicTimeOffsetSchema>

export const PublicRelativeComparativeTimestampRefineBySchema = z
  .object({
    comparison: z
      .string()
      .meta({
        description:
          'A string that specifies the type of comparison to be made with the timestamp.',
        examples: [null],
      }),
    timeOffset: PublicTimeOffsetSchema,
    type: z
      .literal('RELATIVE_COMPARATIVE')
      .default('RELATIVE_COMPARATIVE')
      .meta({
        description:
          "A string that indicates the type of refinement, which is 'RELATIVE_COMPARATIVE' by default.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a refinement criterion for timestamp-based filters in a relative comparative manner. This component is used to specify conditions for filtering data based on relative time comparisons.',
    examples: [null],
  })
  .meta({ ref: 'PublicRelativeComparativeTimestampRefineBy' })

export type PublicRelativeComparativeTimestampRefineBy = z.infer<
  typeof PublicRelativeComparativeTimestampRefineBySchema
>

export const PublicRelativeRangedTimestampRefineBySchema = z
  .object({
    lowerBoundOffset: PublicTimeOffsetSchema,
    rangeType: z
      .string()
      .meta({
        description: 'A string that defines the type of range for the timestamp refinement.',
        examples: [null],
      }),
    type: z
      .literal('RELATIVE_RANGED')
      .default('RELATIVE_RANGED')
      .meta({
        description:
          "A string that specifies the type of refine operation. The default value is 'RELATIVE_RANGED'.",
        examples: [null],
      }),
    upperBoundOffset: PublicTimeOffsetSchema,
  })
  .meta({
    description:
      'Represents a refinement filter for timestamp-based criteria within a relative range. It is used in scenarios where filtering by a time range relative to the current time is necessary.',
    examples: [null],
  })
  .meta({ ref: 'PublicRelativeRangedTimestampRefineBy' })

export type PublicRelativeRangedTimestampRefineBy = z.infer<
  typeof PublicRelativeRangedTimestampRefineBySchema
>

export const PublicAbsoluteComparativeTimestampRefineBySchema = z
  .object({
    comparison: z
      .string()
      .meta({
        description: 'A string representing the comparison operation to be performed.',
        examples: [null],
      }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the specific timestamp for comparison, formatted as an int64.',
        examples: [null],
      }),
    type: z
      .literal('ABSOLUTE_COMPARATIVE')
      .default('ABSOLUTE_COMPARATIVE')
      .meta({
        description:
          "A string indicating the type of refinement, which is 'ABSOLUTE_COMPARATIVE' by default.",
        examples: [null],
      }),
  })
  .meta({
    description:
      "The PublicAbsoluteComparativeTimestampRefineBy component is used to refine timestamp-based filters in HubSpot's ListAppService API. It specifies an absolute timestamp and a comparison type to filter data based on specific time criteria.",
    examples: [null],
  })
  .meta({ ref: 'PublicAbsoluteComparativeTimestampRefineBy' })

export type PublicAbsoluteComparativeTimestampRefineBy = z.infer<
  typeof PublicAbsoluteComparativeTimestampRefineBySchema
>

export const PublicAbsoluteRangedTimestampRefineBySchema = z
  .object({
    lowerTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the lower boundary of the timestamp range, specified in Unix time format.',
        examples: [null],
      }),
    rangeType: z
      .string()
      .meta({
        description: 'A string that specifies the type of range being used.',
        examples: [null],
      }),
    type: z
      .literal('ABSOLUTE_RANGED')
      .default('ABSOLUTE_RANGED')
      .meta({
        description:
          "A string indicating the type of refine by operation. The default value is 'ABSOLUTE_RANGED'.",
        examples: [null],
      }),
    upperTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the upper boundary of the timestamp range, specified in Unix time format.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicAbsoluteRangedTimestampRefineBy component is used to define a filter based on an absolute time range. It specifies a fixed lower and upper timestamp to refine results in API requests, particularly for filtering data within a specific time period.',
    examples: [null],
  })
  .meta({ ref: 'PublicAbsoluteRangedTimestampRefineBy' })

export type PublicAbsoluteRangedTimestampRefineBy = z.infer<
  typeof PublicAbsoluteRangedTimestampRefineBySchema
>

export const PublicAllHistoryRefineBySchema = z
  .object({
    type: z
      .literal('ALL_HISTORY')
      .default('ALL_HISTORY')
      .meta({
        description:
          "A string that specifies the type of refinement. The default and only valid value is 'ALL_HISTORY'.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicAllHistoryRefineBy component is used to specify a refinement criterion that considers all historical data. It is typically used within filter operations to ensure that all past occurrences are taken into account.',
    examples: [null],
  })
  .meta({ ref: 'PublicAllHistoryRefineBy' })

export type PublicAllHistoryRefineBy = z.infer<typeof PublicAllHistoryRefineBySchema>

export const PublicDatePointSchema = z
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
        description: 'A string indicating the type of time reference used.',
        examples: [null],
      }),
    timezoneSource: z
      .string()
      .meta({
        description: 'A string specifying the source of the timezone information.',
        examples: [null],
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description: 'An integer representing the year component of the date.',
        examples: [null],
      }),
    zoneId: z
      .string()
      .meta({
        description: 'A string representing the identifier of the timezone.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicDatePoint component represents a specific point in time, defined by various time-related properties. It is used within the API to specify or reference exact dates and times, potentially for operations that require precise time points.',
    examples: [null],
  })
  .meta({ ref: 'PublicDatePoint' })

export type PublicDatePoint = z.infer<typeof PublicDatePointSchema>

export const PublicNowReferenceSchema = z
  .object({
    hour: z
      .int32()
      .meta({ description: 'An integer representing the current hour.', examples: [null] })
      .exactOptional(),
    millisecond: z
      .int32()
      .meta({ description: 'An integer representing the current millisecond.', examples: [null] })
      .exactOptional(),
    minute: z
      .int32()
      .meta({ description: 'An integer representing the current minute.', examples: [null] })
      .exactOptional(),
    referenceType: z
      .literal('NOW')
      .default('NOW')
      .meta({
        description: "A string indicating the type of reference, which is always 'NOW'.",
        examples: [null],
      }),
    second: z
      .int32()
      .meta({ description: 'An integer representing the current second.', examples: [null] })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicNowReference component represents a reference to the current time, used within the API to specify or manipulate time-related data. It is utilized in scenarios where the current time is needed as a reference point, such as in time-based operations or calculations.',
    examples: [null],
  })
  .meta({ ref: 'PublicNowReference' })

export type PublicNowReference = z.infer<typeof PublicNowReferenceSchema>

export const PublicTodayReferenceSchema = z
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
        description:
          "A string indicating the type of reference, which is always 'TODAY' for this component.",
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
  .meta({
    description:
      "Represents a reference to the current day, used in time-related operations within the API. This component is typically utilized when specifying or manipulating time points relative to today's date.",
    examples: [null],
  })
  .meta({ ref: 'PublicTodayReference' })

export type PublicTodayReference = z.infer<typeof PublicTodayReferenceSchema>

export const PublicWeekReferenceSchema = z
  .object({
    dayOfWeek: z
      .enum(['FRIDAY', 'MONDAY', 'SATURDAY', 'SUNDAY', 'THURSDAY', 'TUESDAY', 'WEDNESDAY'])
      .meta({
        description:
          "A string indicating the day of the week. Valid values include 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', and 'SUNDAY'.",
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
  .meta({
    description:
      'Represents a reference to a specific week, including detailed time components. This component is used to specify a particular week and time within that week in various API operations.',
    examples: [null],
  })
  .meta({ ref: 'PublicWeekReference' })

export type PublicWeekReference = z.infer<typeof PublicWeekReferenceSchema>

export const PublicFiscalQuarterReferenceSchema = z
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
      .meta({
        description: 'An integer representing the month of the fiscal quarter.',
        examples: [null],
      }),
    referenceType: z
      .literal('FISCAL_QUARTER')
      .default('FISCAL_QUARTER')
      .meta({
        description:
          "A string that specifies the type of reference, defaulting to 'FISCAL_QUARTER'.",
        examples: [null],
      }),
    second: z
      .int32()
      .meta({ description: 'An integer representing the second of the minute.', examples: [null] })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a reference to a specific fiscal quarter, including details such as the time and date components. This component is used to specify or interpret a point in time within a fiscal quarter context.',
    examples: [null],
  })
  .meta({ ref: 'PublicFiscalQuarterReference' })

export type PublicFiscalQuarterReference = z.infer<typeof PublicFiscalQuarterReferenceSchema>

export const PublicFiscalYearReferenceSchema = z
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
      .meta({
        description: 'An integer representing the month of the fiscal year.',
        examples: [null],
      }),
    referenceType: z
      .literal('FISCAL_YEAR')
      .default('FISCAL_YEAR')
      .meta({
        description:
          "A string indicating the type of reference, which is 'FISCAL_YEAR' for this component.",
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
  .meta({
    description:
      'Represents a reference to a fiscal year in the context of the ListAppService API. It is used to specify a particular time point within a fiscal year, including details such as the month, day, and time components.',
    examples: [null],
  })
  .meta({ ref: 'PublicFiscalYearReference' })

export type PublicFiscalYearReference = z.infer<typeof PublicFiscalYearReferenceSchema>

export const PublicYearReferenceSchema = z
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
    referenceType: z
      .literal('YEAR')
      .default('YEAR')
      .meta({
        description: "A string that specifies the type of reference, which is 'YEAR' by default.",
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
  .meta({
    description:
      'The PublicYearReference component represents a reference to a specific year within the API. It is used to define a point in time with detailed granularity, including the year, month, day, and optional time components such as hour, minute, second, and millisecond.',
    examples: [null],
  })
  .meta({ ref: 'PublicYearReference' })

export type PublicYearReference = z.infer<typeof PublicYearReferenceSchema>

export const PublicQuarterReferenceSchema = z
  .object({
    day: z
      .int32()
      .meta({ description: 'An integer representing the day within the month.', examples: [null] }),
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
        description: 'An integer representing the month within the quarter.',
        examples: [null],
      }),
    referenceType: z
      .literal('QUARTER')
      .default('QUARTER')
      .meta({
        description: "A string indicating the type of reference, which is 'QUARTER' by default.",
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
  .meta({
    description:
      'Represents a reference to a specific quarter, including details such as the day, month, and time components. This component is used in the API to specify or retrieve information related to a particular quarter.',
    examples: [null],
  })
  .meta({ ref: 'PublicQuarterReference' })

export type PublicQuarterReference = z.infer<typeof PublicQuarterReferenceSchema>

export const PublicMonthReferenceSchema = z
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
        description: "A string indicating the type of reference, which defaults to 'MONTH'.",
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
  .meta({
    description:
      'Represents a reference to a specific month, including detailed time components. This component is used within the API to specify or manipulate date and time information at the month level.',
    examples: [null],
  })
  .meta({ ref: 'PublicMonthReference' })

export type PublicMonthReference = z.infer<typeof PublicMonthReferenceSchema>

export const PublicIndexOffsetSchema = z
  .object({
    days: z
      .int32()
      .meta({
        description: 'An integer representing the number of days in the time offset.',
        examples: [null],
      })
      .exactOptional(),
    hours: z
      .int32()
      .meta({
        description: 'An integer representing the number of hours in the time offset.',
        examples: [null],
      })
      .exactOptional(),
    milliseconds: z
      .int32()
      .meta({
        description: 'An integer representing the number of milliseconds in the time offset.',
        examples: [null],
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({
        description: 'An integer representing the number of minutes in the time offset.',
        examples: [null],
      })
      .exactOptional(),
    months: z
      .int32()
      .meta({
        description: 'An integer representing the number of months in the time offset.',
        examples: [null],
      })
      .exactOptional(),
    quarters: z
      .int32()
      .meta({
        description: 'An integer representing the number of quarters in the time offset.',
        examples: [null],
      })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description: 'An integer representing the number of seconds in the time offset.',
        examples: [null],
      })
      .exactOptional(),
    weeks: z
      .int32()
      .meta({
        description: 'An integer representing the number of weeks in the time offset.',
        examples: [null],
      })
      .exactOptional(),
    years: z
      .int32()
      .meta({
        description: 'An integer representing the number of years in the time offset.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicIndexOffset component represents a set of time offsets used in various time-related operations within the API. It is utilized to specify adjustments in time units such as years, months, days, etc., and can be used in contexts where time manipulation is required.',
    examples: [null],
  })
  .meta({ ref: 'PublicIndexOffset' })

export type PublicIndexOffset = z.infer<typeof PublicIndexOffsetSchema>

export const PublicIndexedTimePointSchema = z
  .object({
    indexReference: z
      .xor([
        PublicNowReferenceSchema,
        PublicTodayReferenceSchema,
        PublicWeekReferenceSchema,
        PublicFiscalQuarterReferenceSchema,
        PublicFiscalYearReferenceSchema,
        PublicYearReferenceSchema,
        PublicQuarterReferenceSchema,
        PublicMonthReferenceSchema,
      ])
      .meta({
        description:
          "An object that defines the reference point for the indexed time. It can be one of several types such as 'NOW', 'TODAY', 'WEEK', 'FISCAL_QUARTER', 'FISCAL_YEAR', 'YEAR', 'QUARTER', or 'MONTH'.",
        examples: [null],
      }),
    offset: PublicIndexOffsetSchema.exactOptional(),
    timeType: z
      .literal('INDEXED')
      .default('INDEXED')
      .meta({
        description:
          "A string indicating the type of time point, which is 'INDEXED' for this component.",
        examples: [null],
      }),
    timezoneSource: z
      .string()
      .meta({
        description: 'A string specifying the source of the timezone information.',
        examples: [null],
      })
      .exactOptional(),
    zoneId: z
      .string()
      .meta({
        description: 'A string representing the identifier for the time zone.',
        examples: [null],
      }),
  })
  .meta({
    description:
      "Represents a specific point in time indexed by a reference, used within the API to define time-related operations or filters. It is utilized in contexts where a time point needs to be specified relative to a known index, such as 'now' or 'today'.",
    examples: [null],
  })
  .meta({ ref: 'PublicIndexedTimePoint' })

export type PublicIndexedTimePoint = z.infer<typeof PublicIndexedTimePointSchema>

export const PublicPropertyReferencedTimeSchema = z
  .object({
    property: z
      .string()
      .meta({
        description:
          'A string indicating the property within the CRM object that is being referenced for time operations.',
        examples: [null],
      }),
    referenceType: z
      .string()
      .meta({
        description: 'A string defining the type of reference being used.',
        examples: [null],
      }),
    timeType: z
      .literal('PROPERTY_REFERENCED')
      .default('PROPERTY_REFERENCED')
      .meta({
        description:
          "A string indicating the type of time reference, which is 'PROPERTY_REFERENCED' by default.",
        examples: [null],
      }),
    timezoneSource: z
      .string()
      .meta({
        description: 'A string specifying the source of the timezone information.',
        examples: [null],
      })
      .exactOptional(),
    zoneId: z
      .string()
      .meta({
        description: 'A string representing the identifier for the timezone.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicPropertyReferencedTime component represents a specific point in time that is determined by a property value. It is used within the API to specify time-related operations or filters that are based on property values.',
    examples: [null],
  })
  .meta({ ref: 'PublicPropertyReferencedTime' })

export type PublicPropertyReferencedTime = z.infer<typeof PublicPropertyReferencedTimeSchema>

export const PublicTimePointOperationSchema = z
  .object({
    endpointBehavior: z
      .string()
      .meta({ description: 'A string describing the behavior of the endpoint.', examples: [null] })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether to include objects that have no value set.',
        examples: [null],
      }),
    operationType: z
      .literal('TIME_POINT')
      .default('TIME_POINT')
      .meta({
        description: "A string indicating the type of operation, which is 'TIME_POINT' by default.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the operation.',
        examples: [null],
      }),
    propertyParser: z
      .string()
      .meta({
        description: 'A string indicating the parser used for the property.',
        examples: [null],
      })
      .exactOptional(),
    timePoint: z
      .xor([
        PublicDatePointSchema,
        PublicIndexedTimePointSchema,
        PublicPropertyReferencedTimeSchema,
      ])
      .meta({
        description:
          'An object representing the specific time point, which can be a date point, indexed time point, or property-referenced time.',
        examples: [null],
      }),
    type: z
      .string()
      .meta({ description: 'A string indicating the type of the operation.', examples: [null] }),
  })
  .meta({
    description:
      'Represents a time point operation used in filtering or querying data based on specific time-related criteria. This component is typically used in scenarios where time-based operations are required, such as filtering records by a specific date or time point.',
    examples: [null],
  })
  .meta({ ref: 'PublicTimePointOperation' })

export type PublicTimePointOperation = z.infer<typeof PublicTimePointOperationSchema>

export const PublicRangedTimeOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the specified property.',
        examples: [null],
      }),
    lowerBoundEndpointBehavior: z
      .string()
      .meta({
        description: 'A string specifying the behavior at the lower endpoint of the time range.',
        examples: [null],
      })
      .exactOptional(),
    lowerBoundTimePoint: z
      .xor([
        PublicDatePointSchema,
        PublicIndexedTimePointSchema,
        PublicPropertyReferencedTimeSchema,
      ])
      .meta({
        description:
          'Defines the lower bound of the time range, which can be a date point, indexed time point, or property-referenced time.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string representing the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the time-ranged operation.',
        examples: [null],
      }),
    propertyParser: z
      .string()
      .meta({
        description: 'A string indicating the parser used for the property in the operation.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('TIME_RANGED')
      .default('TIME_RANGED')
      .meta({
        description: "A string indicating the type of operation, defaulting to 'TIME_RANGED'.",
        examples: [null],
      }),
    upperBoundEndpointBehavior: z
      .string()
      .meta({
        description: 'A string specifying the behavior at the upper endpoint of the time range.',
        examples: [null],
      })
      .exactOptional(),
    upperBoundTimePoint: z
      .xor([
        PublicDatePointSchema,
        PublicIndexedTimePointSchema,
        PublicPropertyReferencedTimeSchema,
      ])
      .meta({
        description:
          'Defines the upper bound of the time range, which can be a date point, indexed time point, or property-referenced time.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a time-based range operation used within the ListAppService API to filter or manipulate data based on time constraints. This component is utilized in scenarios where operations need to consider a range of time points, such as filtering records within a specific time frame.',
    examples: [null],
  })
  .meta({ ref: 'PublicRangedTimeOperation' })

export type PublicRangedTimeOperation = z.infer<typeof PublicRangedTimeOperationSchema>

export const PublicBoolPropertyOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set for the property should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('BOOL')
      .default('BOOL')
      .meta({
        description: "A string indicating the type of operation. The default value is 'BOOLEAN'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the boolean operation.',
        examples: [null],
      }),
    value: z
      .boolean()
      .meta({
        description: 'A boolean representing the value to be used in the operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an operation for boolean properties in a HubSpot account. This component is used to define how boolean properties should be evaluated in various operations, such as filtering or searching.',
    examples: [null],
  })
  .meta({ ref: 'PublicBoolPropertyOperation' })

export type PublicBoolPropertyOperation = z.infer<typeof PublicBoolPropertyOperationSchema>

export const PublicNumberPropertyOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set for the property should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('NUMBER')
      .default('NUMBER')
      .meta({
        description:
          "A string that specifies the type of operation. The default value is 'NUMBER'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the numeric operation.',
        examples: [null],
      }),
    value: z
      .number()
      .meta({
        description: 'A number representing the value involved in the operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an operation for handling number properties in a list within the HubSpot ListAppService API. This component is used to define operations that involve number-based criteria, such as filtering or evaluating list items based on numerical values.',
    examples: [null],
  })
  .meta({ ref: 'PublicNumberPropertyOperation' })

export type PublicNumberPropertyOperation = z.infer<typeof PublicNumberPropertyOperationSchema>

export const PublicStringPropertyOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the property.',
        examples: [null],
      }),
    operationType: z
      .literal('STRING')
      .default('STRING')
      .meta({
        description: "A string indicating the type of operation, defaulting to 'STRING'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string specifying the operator used in the operation.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description: 'A string representing the value associated with the operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      "Represents an operation for handling string properties in the context of HubSpot's ListAppService API. This component is used to define operations on string properties, including specifying the type of operation, the operator to use, and any values involved.",
    examples: [null],
  })
  .meta({ ref: 'PublicStringPropertyOperation' })

export type PublicStringPropertyOperation = z.infer<typeof PublicStringPropertyOperationSchema>

export const PublicDateTimePropertyOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects without a set value should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('DATETIME')
      .default('DATETIME')
      .meta({
        description:
          "A string representing the type of operation. The default and only valid value is 'DATETIME'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string indicating the operator used in the operation. The specific operators are not detailed in the spec.',
        examples: [null],
      }),
    requiresTimeZoneConversion: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the operation requires conversion based on time zones.',
        examples: [null],
      }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the timestamp for the operation, formatted as an int64.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an operation on a date-time property within the HubSpot ListAppService API. This component is used to define operations involving date-time properties, such as filtering or querying data based on specific date-time criteria.',
    examples: [null],
  })
  .meta({ ref: 'PublicDateTimePropertyOperation' })

export type PublicDateTimePropertyOperation = z.infer<typeof PublicDateTimePropertyOperationSchema>

export const PublicRangedDatePropertyOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the date property.',
        examples: [null],
      }),
    lowerBound: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the lower bound of the date range, in Unix timestamp format (int64).',
        examples: [null],
      }),
    operationType: z
      .literal('RANGED_DATE')
      .default('RANGED_DATE')
      .meta({
        description:
          "A string indicating the type of operation, which is 'RANGED_DATE' by default.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the operation.',
        examples: [null],
      }),
    requiresTimeZoneConversion: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the operation requires time zone conversion.',
        examples: [null],
      }),
    upperBound: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the upper bound of the date range, in Unix timestamp format (int64).',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an operation for filtering objects based on a date range property, used in contexts where date-based filtering is required. This component is typically used in request bodies to specify criteria for ranged date operations.',
    examples: [null],
  })
  .meta({ ref: 'PublicRangedDatePropertyOperation' })

export type PublicRangedDatePropertyOperation = z.infer<
  typeof PublicRangedDatePropertyOperationSchema
>

export const PublicComparativePropertyUpdatedOperationSchema = z
  .object({
    comparisonPropertyName: z
      .string()
      .meta({
        description: 'A string specifying the name of the property to be compared.',
        examples: [null],
      }),
    defaultComparisonValue: z
      .string()
      .meta({
        description:
          'A string that provides a default value for comparison if the property value is not set.',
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
      .literal('COMPARATIVE_PROPERTY_UPDATED')
      .default('COMPARATIVE_PROPERTY_UPDATED')
      .meta({
        description:
          "A string that indicates the type of operation being performed. It defaults to 'COMPARATIVE_STRING'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the comparison.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an operation for updating comparative properties in a list within the HubSpot ListAppService API. This component is used to define the criteria for comparing and updating properties based on specified conditions.',
    examples: [null],
  })
  .meta({ ref: 'PublicComparativePropertyUpdatedOperation' })

export type PublicComparativePropertyUpdatedOperation = z.infer<
  typeof PublicComparativePropertyUpdatedOperationSchema
>

export const PublicComparativeDatePropertyOperationSchema = z
  .object({
    comparisonPropertyName: z
      .string()
      .meta({
        description: 'A string representing the name of the property to be compared.',
        examples: [null],
      }),
    defaultComparisonValue: z
      .string()
      .meta({
        description:
          'A string specifying the default value to use for comparison if the comparison property is not set.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects without a set value for the property should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('COMPARATIVE_DATE')
      .default('COMPARATIVE_DATE')
      .meta({
        description:
          "A string indicating the type of operation, which is always 'COMPARATIVE_DATE'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string that specifies the comparison operator used in the operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicComparativeDatePropertyOperation component represents an operation used to compare date properties within a HubSpot account. It is typically used in contexts where date-based comparisons are necessary, such as filtering or querying records based on specific date criteria.',
    examples: [null],
  })
  .meta({ ref: 'PublicComparativeDatePropertyOperation' })

export type PublicComparativeDatePropertyOperation = z.infer<
  typeof PublicComparativeDatePropertyOperationSchema
>

export const PublicRollingDateRangePropertyOperationSchema = z
  .object({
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
        description: 'An integer specifying the number of days for the rolling date range.',
        examples: [null],
      }),
    operationType: z
      .literal('ROLLING_DATE_RANGE')
      .default('ROLLING_DATE_RANGE')
      .meta({
        description:
          "A string indicating the type of operation, which is 'ROLLING_DATE_RANGE' for this component.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the date range operation.',
        examples: [null],
      }),
    requiresTimeZoneConversion: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the operation requires time zone conversion.',
        examples: [null],
      }),
  })
  .meta({
    description:
      "The PublicRollingDateRangePropertyOperation component represents a filter operation for properties that involve a rolling date range. It is used in scenarios where you need to filter data based on a dynamic date range, such as the last 'n' days. This component is typically used in request bodies for filtering operations within the API.",
    examples: [null],
  })
  .meta({ ref: 'PublicRollingDateRangePropertyOperation' })

export type PublicRollingDateRangePropertyOperation = z.infer<
  typeof PublicRollingDateRangePropertyOperationSchema
>

export const PublicRollingPropertyUpdatedOperationSchema = z
  .object({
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
        description:
          'An integer specifying the number of days over which the rolling update operation applies.',
        examples: [null],
      }),
    operationType: z
      .literal('ROLLING_PROPERTY_UPDATED')
      .default('ROLLING_PROPERTY_UPDATED')
      .meta({
        description:
          "A string indicating the type of operation, which is 'ROLLING_PROPERTY_UPDATED' for this component.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an operation that updates a property based on a rolling time window. It is used in scenarios where properties need to be updated dynamically over a specified number of days.',
    examples: [null],
  })
  .meta({ ref: 'PublicRollingPropertyUpdatedOperation' })

export type PublicRollingPropertyUpdatedOperation = z.infer<
  typeof PublicRollingPropertyUpdatedOperationSchema
>

export const PublicEnumerationPropertyOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the enumeration property.',
        examples: [null],
      }),
    operationType: z
      .literal('ENUMERATION')
      .default('ENUMERATION')
      .meta({
        description:
          "A string indicating the type of operation, which is 'ENUMERATION' by default.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator to be used in the enumeration operation.',
        examples: [null],
      }),
    values: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the values involved in the enumeration operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an operation for handling enumeration properties within the API. This component is used to define operations that involve enumeration types, specifying how they should be processed or filtered.',
    examples: [null],
  })
  .meta({ ref: 'PublicEnumerationPropertyOperation' })

export type PublicEnumerationPropertyOperation = z.infer<
  typeof PublicEnumerationPropertyOperationSchema
>

export const PublicAllPropertyTypesOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('ALL_PROPERTY')
      .default('ALL_PROPERTY')
      .meta({
        description:
          "A string indicating the type of operation. It is expected to be 'ALL_PROPERTY_TYPES'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicAllPropertyTypesOperation component represents a filter operation that can handle various property types within the HubSpot API. It is used to specify conditions for filtering objects based on their properties, and it is typically utilized in search or filter operations.',
    examples: [null],
  })
  .meta({ ref: 'PublicAllPropertyTypesOperation' })

export type PublicAllPropertyTypesOperation = z.infer<typeof PublicAllPropertyTypesOperationSchema>

export const PublicRangedNumberPropertyOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that do not have a value set for the property.',
        examples: [null],
      }),
    lowerBound: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer specifying the lower bound of the range, in int64 format.',
        examples: [null],
      }),
    operationType: z
      .literal('NUMBER_RANGED')
      .default('NUMBER_RANGED')
      .meta({
        description:
          "A string that indicates the type of operation. The default value is 'RANGED_NUMBER'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the operation.',
        examples: [null],
      }),
    upperBound: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer specifying the upper bound of the range, in int64 format.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a ranged number property operation used in the ListAppService API. This component is utilized to define operations that involve numerical properties with specified upper and lower bounds.',
    examples: [null],
  })
  .meta({ ref: 'PublicRangedNumberPropertyOperation' })

export type PublicRangedNumberPropertyOperation = z.infer<
  typeof PublicRangedNumberPropertyOperationSchema
>

export const PublicMultiStringPropertyOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects without a value set should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('MULTISTRING')
      .default('MULTISTRING')
      .meta({
        description:
          "A string that specifies the type of operation. The default value is 'MULTISTRING'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string that defines the operator used in the operation.',
        examples: [null],
      }),
    values: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings representing the values involved in the operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicMultiStringPropertyOperation component represents an operation that involves multiple string properties. It is used in the context of filtering or processing data where multiple string values need to be considered. This component is typically used as part of a request or response in APIs that handle complex data operations.',
    examples: [null],
  })
  .meta({ ref: 'PublicMultiStringPropertyOperation' })

export type PublicMultiStringPropertyOperation = z.infer<
  typeof PublicMultiStringPropertyOperationSchema
>

export const PublicDatePropertyOperationSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description: 'An integer representing the day component of the date.',
        examples: [null],
      }),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    month: z
      .string()
      .meta({
        description: 'A string representing the month component of the date.',
        examples: [null],
      }),
    operationType: z
      .literal('DATE')
      .default('DATE')
      .meta({
        description:
          "A string that specifies the type of operation. The default and only valid value is 'DATE'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string representing the operator used in the date operation. The specific operators are not detailed in the spec.',
        examples: [null],
      }),
    year: z
      .int32()
      .meta({
        description: 'An integer representing the year component of the date.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicDatePropertyOperation component represents a date-based operation used within the ListAppService API. It is utilized to specify date-related criteria for filtering or processing data, often as part of a request or response object.',
    examples: [null],
  })
  .meta({ ref: 'PublicDatePropertyOperation' })

export type PublicDatePropertyOperation = z.infer<typeof PublicDatePropertyOperationSchema>

export const PublicCalendarDatePropertyOperationSchema = z
  .object({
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
          "A string specifying the start month of the fiscal year. Valid values include 'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', and 'DECEMBER'.",
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects without a set value should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('CALENDAR_DATE')
      .default('CALENDAR_DATE')
      .meta({
        description:
          "A string that specifies the type of operation. The default and only valid value is 'CALENDAR_DATE'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string representing the operator used in the operation. The specific operators available are not detailed in the specification.',
        examples: [null],
      }),
    timeUnit: z
      .string()
      .meta({
        description:
          'A string representing the unit of time involved in the operation. The specific time units available are not detailed in the specification.',
        examples: [null],
      }),
    timeUnitCount: z
      .int32()
      .meta({
        description:
          'An integer representing the count of the time units involved in the operation.',
        examples: [null],
      })
      .exactOptional(),
    useFiscalYear: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the fiscal year should be used in the operation.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicCalendarDatePropertyOperation component represents an operation that can be performed on calendar date properties within the HubSpot API. It is used to define operations that involve calendar dates, such as filtering or manipulating date-based data.',
    examples: [null],
  })
  .meta({ ref: 'PublicCalendarDatePropertyOperation' })

export type PublicCalendarDatePropertyOperation = z.infer<
  typeof PublicCalendarDatePropertyOperationSchema
>

export const PublicComparativeStringPropertyOperationSchema = z
  .object({
    comparisonPropertyName: z
      .string()
      .meta({
        description: 'A string specifying the name of the property to be compared.',
        examples: [null],
      }),
    defaultComparisonValue: z
      .string()
      .meta({
        description:
          'A string providing a default value for comparison if the property being compared has no value.',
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
      .literal('COMPARATIVE_STRING')
      .default('COMPARATIVE_STRING')
      .meta({
        description:
          "A string indicating the type of operation, which is 'COMPARATIVE_STRING' for this component.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the comparison.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a comparative string property operation used in filtering or querying within the HubSpot API. This component is typically used to compare string properties of objects, allowing for operations based on the comparison results.',
    examples: [null],
  })
  .meta({ ref: 'PublicComparativeStringPropertyOperation' })

export type PublicComparativeStringPropertyOperation = z.infer<
  typeof PublicComparativeStringPropertyOperationSchema
>

export const PublicComparativeNumberPropertyOperationSchema = z
  .object({
    comparisonPropertyName: z
      .string()
      .meta({
        description:
          'The name of the property to be compared, represented as a string. This property is required.',
        examples: [null],
      }),
    defaultComparisonValue: z
      .string()
      .meta({
        description:
          'The default value used for comparison if no specific value is provided. This is an optional string value.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A required boolean that determines whether objects without a set value for the comparison property should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('COMPARATIVE_NUMBER')
      .default('COMPARATIVE_NUMBER')
      .meta({
        description: 'A required string that defines the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          "A required string that specifies the comparison operator to be used, such as 'greater than' or 'less than'.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicComparativeNumberPropertyOperation component is used to define operations that compare numerical properties within HubSpot. It is typically used in scenarios where numerical comparisons are needed to filter or evaluate data.',
    examples: [null],
  })
  .meta({ ref: 'PublicComparativeNumberPropertyOperation' })

export type PublicComparativeNumberPropertyOperation = z.infer<
  typeof PublicComparativeNumberPropertyOperationSchema
>

export const PublicPropertyFilterSchema = z
  .object({
    filterType: z
      .literal('PROPERTY')
      .default('PROPERTY')
      .meta({
        description: "A string indicating the type of filter, which is 'PROPERTY' by default.",
        examples: [null],
      }),
    operation: z
      .xor([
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
      ])
      .meta({
        description:
          'Defines the operation to be performed on the property for filtering. This can be one of several operation types, such as boolean, number, string, date, and more, depending on the schema referenced.',
        examples: [null],
      }),
    property: z
      .string()
      .meta({
        description: 'The name of the property to filter by, represented as a string.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a filter applied to a property within a list in the HubSpot ListAppService API. This component is used to define criteria for filtering list items based on property values.',
    examples: [null],
  })
  .meta({ ref: 'PublicPropertyFilter' })

export type PublicPropertyFilter = z.infer<typeof PublicPropertyFilterSchema>

export const PublicAssociationInListFilterSchema = z
  .object({
    associationCategory: z
      .string()
      .meta({
        description: 'A string indicating the category of the association.',
        examples: [null],
      }),
    associationTypeId: z
      .int32()
      .meta({
        description: 'An integer representing the unique identifier for the type of association.',
        examples: [null],
      }),
    coalescingRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An object used to refine the filter by combining multiple criteria. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
        examples: [null],
      }),
    filterType: z
      .literal('ASSOCIATION')
      .default('ASSOCIATION')
      .meta({
        description: "A string indicating the type of filter. Defaults to 'ASSOCIATION'.",
        examples: [null],
      }),
    listId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the list to filter.',
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the filter.',
        examples: [null],
      }),
    toObjectType: z
      .string()
      .meta({
        description: 'A string representing the type of object that the association points to.',
        examples: [null],
      })
      .exactOptional(),
    toObjectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the type ID of the object that the association points to.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicAssociationInListFilter component is used to define a filter that applies to associations within a list. It specifies the criteria for filtering associations based on their type, category, and related object types. This component is typically used as part of a request to filter results in list-related operations.',
    examples: [null],
  })
  .meta({ ref: 'PublicAssociationInListFilter' })

export type PublicAssociationInListFilter = z.infer<typeof PublicAssociationInListFilterSchema>

export const PublicPageViewAnalyticsFilterSchema = z
  .object({
    coalescingRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An optional refinement criterion used to coalesce data. It can be one of several predefined schemas, such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
        examples: [null],
      })
      .exactOptional(),
    enableTracking: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether tracking is enabled for the page view analytics.',
        examples: [null],
      })
      .exactOptional(),
    filterType: z
      .literal('PAGE_VIEW')
      .default('PAGE_VIEW')
      .meta({
        description:
          "A string that specifies the type of filter being applied. For this component, it defaults to 'PAGE_VIEW'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string representing the operator used in the filter. This determines how the filter criteria are applied.',
        examples: [null],
      }),
    pageUrl: z
      .string()
      .meta({
        description:
          'A string representing the URL of the page for which analytics data is being filtered.',
        examples: [null],
      }),
    pruningRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An optional refinement criterion used to prune data. Similar to coalescingRefineBy, it can be one of several predefined schemas.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicPageViewAnalyticsFilter component is used to define filters for page view analytics within the HubSpot API. It specifies the criteria for tracking and analyzing page views, including the type of filter, operator, and specific page URL. This component is typically used in contexts where page view data needs to be filtered or refined for analytics purposes.',
    examples: [null],
  })
  .meta({ ref: 'PublicPageViewAnalyticsFilter' })

export type PublicPageViewAnalyticsFilter = z.infer<typeof PublicPageViewAnalyticsFilterSchema>

export const PublicCtaAnalyticsFilterSchema = z
  .object({
    coalescingRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An optional parameter that allows further refinement of the filter by combining multiple conditions. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
        examples: [null],
      })
      .exactOptional(),
    ctaName: z
      .string()
      .meta({
        description: 'A string representing the name of the Call-to-Action (CTA) to be filtered.',
        examples: [null],
      }),
    filterType: z
      .literal('CTA')
      .default('CTA')
      .meta({
        description:
          "A string that specifies the type of filter being used. The default value is 'CTA'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string that defines the operation to be performed by the filter.',
        examples: [null],
      }),
    pruningRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An optional parameter that allows further refinement of the filter by excluding certain conditions. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a filter for analyzing Call-To-Action (CTA) interactions in HubSpot. This component is used to specify criteria for filtering CTA analytics data, such as the type of filter, operator, and specific CTA name.',
    examples: [null],
  })
  .meta({ ref: 'PublicCtaAnalyticsFilter' })

export type PublicCtaAnalyticsFilter = z.infer<typeof PublicCtaAnalyticsFilterSchema>

export const PublicEventAnalyticsFilterSchema = z
  .object({
    coalescingRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An optional refinement criterion that can be one of several types, such as occurrences or timestamp-based refinements.',
        examples: [null],
      })
      .exactOptional(),
    eventId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier for the event being filtered.',
        examples: [null],
      }),
    filterType: z
      .literal('EVENT')
      .default('EVENT')
      .meta({
        description: "A string indicating the type of filter. The default value is 'EVENT'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the filter.',
        examples: [null],
      }),
    pruningRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An optional refinement criterion used to narrow down the filter results, similar to coalescingRefineBy, with options like occurrences or timestamp-based refinements.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicEventAnalyticsFilter is a schema used to define filters for event analytics within the HubSpot API. It is used to specify criteria for filtering event data based on various parameters and is typically utilized in analytics and reporting contexts.',
    examples: [null],
  })
  .meta({ ref: 'PublicEventAnalyticsFilter' })

export type PublicEventAnalyticsFilter = z.infer<typeof PublicEventAnalyticsFilterSchema>

export const PublicFormSubmissionFilterSchema = z
  .object({
    coalescingRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An object used to refine the filter by combining multiple criteria, such as occurrences or timestamps.',
        examples: [null],
      })
      .exactOptional(),
    filterType: z
      .literal('FORM_SUBMISSION')
      .default('FORM_SUBMISSION')
      .meta({
        description:
          "A string that specifies the type of filter. The default value is 'FORM_SUBMISSION'.",
        examples: [null],
      }),
    formId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the form.',
        examples: [null],
      })
      .exactOptional(),
    operator: z
      .enum(['FILLED_OUT', 'NOT_FILLED_OUT'])
      .meta({
        description:
          "A string that determines the operation to be performed. Valid values include 'FILLED_OUT' and 'NOT_FILLED_OUT'.",
        examples: [null],
      }),
    pruningRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An object used to refine the filter by specific criteria, such as occurrences or timestamps.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicFormSubmissionFilter component is used to define criteria for filtering form submissions in HubSpot. It specifies the conditions under which a form submission is considered relevant, such as whether a form was filled out or not. This component is typically used in list filtering operations within the API.',
    examples: [null],
  })
  .meta({ ref: 'PublicFormSubmissionFilter' })

export type PublicFormSubmissionFilter = z.infer<typeof PublicFormSubmissionFilterSchema>

export const PublicFormSubmissionOnPageFilterSchema = z
  .object({
    coalescingRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An optional refinement criterion that can be one of several types, such as occurrences or timestamp-based refinements.',
        examples: [null],
      })
      .exactOptional(),
    filterType: z
      .literal('FORM_SUBMISSION_ON_PAGE')
      .default('FORM_SUBMISSION_ON_PAGE')
      .meta({
        description:
          "A string that specifies the type of filter. The default value is 'FORM_SUBMISSION_ON_PAGE'.",
        examples: [null],
      }),
    formId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the form.',
        examples: [null],
      })
      .exactOptional(),
    operator: z
      .enum(['FILLED_OUT', 'NOT_FILLED_OUT'])
      .meta({
        description:
          "A string that determines the operation to be applied. Valid values include 'FILLED_OUT' and 'NOT_FILLED_OUT'.",
        examples: [null],
      }),
    pageId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the page.',
        examples: [null],
      }),
    pruningRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An optional refinement criterion that can be one of several types, such as occurrences or timestamp-based refinements.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a filter used to determine form submissions on specific pages in the HubSpot ListAppService API. This component is utilized to filter form submissions based on specific criteria such as form ID and page ID, and is typically used in search or filtering operations.',
    examples: [null],
  })
  .meta({ ref: 'PublicFormSubmissionOnPageFilter' })

export type PublicFormSubmissionOnPageFilter = z.infer<
  typeof PublicFormSubmissionOnPageFilterSchema
>

export const PublicEventFilterMetadataSchema = z
  .object({
    operation: z
      .xor([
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
      ])
      .meta({
        description:
          'An object that defines the operation to be performed on the property. The specific structure of this object can vary based on the type of operation being applied.',
        examples: [null],
      }),
    property: z
      .string()
      .meta({
        description: 'A string representing the property name associated with the event filter.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'PublicEventFilterMetadata is a schema used within the ListAppService API to define metadata for event filters. It is utilized to specify the criteria for filtering events based on certain properties and operations.',
    examples: [null],
  })
  .meta({ ref: 'PublicEventFilterMetadata' })

export type PublicEventFilterMetadata = z.infer<typeof PublicEventFilterMetadataSchema>

export const PublicIntegrationEventFilterSchema = z
  .object({
    eventTypeId: z
      .int32()
      .meta({
        description:
          'A string representing the unique identifier of the event type being filtered.',
        examples: [null],
      }),
    filterLines: z
      .array(PublicEventFilterMetadataSchema)
      .meta({
        description:
          'An array of filter metadata objects that define the specific conditions or criteria for the event filter. Each item in the array is a reference to a PublicEventFilterMetadata schema.',
        examples: [null],
      }),
    filterType: z
      .literal('INTEGRATION_EVENT')
      .default('INTEGRATION_EVENT')
      .meta({
        description:
          "A string that indicates the type of filter being applied. This property has a default value of 'INTEGRATION_EVENT'.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicIntegrationEventFilter component is used to define filters for integration events within the HubSpot API. It specifies the criteria for filtering events based on their type and associated filter lines. This component is typically used in contexts where integration event filtering is required, such as in list operations or event processing.',
    examples: [null],
  })
  .meta({ ref: 'PublicIntegrationEventFilter' })

export type PublicIntegrationEventFilter = z.infer<typeof PublicIntegrationEventFilterSchema>

export const PublicEmailSubscriptionFilterSchema = z
  .object({
    acceptedStatuses: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings indicating the subscription statuses that are accepted in the filter.',
        examples: [null],
      }),
    filterType: z
      .literal('EMAIL_SUBSCRIPTION')
      .default('EMAIL_SUBSCRIPTION')
      .meta({
        description:
          "A string indicating the type of filter, which is 'EMAIL_SUBSCRIPTION' for this component.",
        examples: [null],
      }),
    subscriptionIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of the subscriptions to be filtered.',
        examples: [null],
      }),
    subscriptionType: z
      .string()
      .meta({
        description:
          'A string representing the type of subscription, which may be used to further refine the filter.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a filter for email subscriptions in a HubSpot account, used to specify criteria for filtering email subscription data. This component is typically used within filter branches to refine search or list operations based on email subscription status and type.',
    examples: [null],
  })
  .meta({ ref: 'PublicEmailSubscriptionFilter' })

export type PublicEmailSubscriptionFilter = z.infer<typeof PublicEmailSubscriptionFilterSchema>

export const PublicCommunicationSubscriptionFilterSchema = z
  .object({
    acceptedOptStates: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the opt-in states that are accepted for the filter.',
        examples: [null],
      }),
    businessUnitId: z
      .string()
      .meta({
        description:
          'A string representing the ID of the business unit associated with the subscription.',
        examples: [null],
      })
      .exactOptional(),
    channel: z
      .string()
      .meta({
        description:
          'A string indicating the communication channel associated with the subscription.',
        examples: [null],
      }),
    filterType: z
      .literal('COMMUNICATION_SUBSCRIPTION')
      .default('COMMUNICATION_SUBSCRIPTION')
      .meta({
        description:
          "A string that specifies the type of filter. Default value is 'COMMUNICATION_SUBSCRIPTION'.",
        examples: [null],
      }),
    subscriptionIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of the subscriptions to be filtered.',
        examples: [null],
      }),
    subscriptionType: z
      .string()
      .meta({
        description: 'A string indicating the type of subscription being filtered.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a filter for communication subscriptions in the HubSpot API, used to specify criteria for filtering communication subscriptions based on various parameters.',
    examples: [null],
  })
  .meta({ ref: 'PublicCommunicationSubscriptionFilter' })

export type PublicCommunicationSubscriptionFilter = z.infer<
  typeof PublicCommunicationSubscriptionFilterSchema
>

export const PublicSurveyMonkeyFilterSchema = z
  .object({
    filterType: z
      .literal('SURVEY_MONKEY')
      .default('SURVEY_MONKEY')
      .meta({
        description:
          "A string representing the type of filter. The default value is 'SURVEY_MONKEY', and it must be 'SURVEY_MONKEY'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string representing the operation to be applied in the filter. The specific operations available are not detailed in the spec.',
        examples: [null],
      }),
    surveyId: z
      .string()
      .meta({
        description:
          'A string that specifies the unique identifier of the SurveyMonkey survey to be filtered.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a filter used in the ListAppService API to apply conditions based on SurveyMonkey data. This component is utilized when filtering lists by specific survey responses.',
    examples: [null],
  })
  .meta({ ref: 'PublicSurveyMonkeyFilter' })

export type PublicSurveyMonkeyFilter = z.infer<typeof PublicSurveyMonkeyFilterSchema>

export const PublicSurveyMonkeyValueFilterSchema = z
  .object({
    filterType: z
      .literal('SURVEY_MONKEY_VALUE')
      .default('SURVEY_MONKEY_VALUE')
      .meta({
        description:
          "A string representing the type of filter, which is 'SURVEY_MONKEY_VALUE' for this component.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string representing the operator used in the filter to compare survey response values.',
        examples: [null],
      }),
    surveyAnswerColId: z
      .string()
      .meta({
        description:
          'A string identifying the column of the survey answer that the filter evaluates.',
        examples: [null],
      })
      .exactOptional(),
    surveyAnswerRowId: z
      .string()
      .meta({
        description: 'A string identifying the row of the survey answer that the filter evaluates.',
        examples: [null],
      })
      .exactOptional(),
    surveyId: z
      .string()
      .meta({
        description:
          'A string that uniquely identifies the SurveyMonkey survey to which the filter is applied.',
        examples: [null],
      }),
    surveyQuestion: z
      .string()
      .meta({
        description:
          'A string representing the specific question within the survey that the filter targets.',
        examples: [null],
      }),
    valueComparison: z
      .xor([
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
      ])
      .meta({
        description:
          'An object that defines the criteria for comparing survey response values. It can be one of several types, such as boolean, number, string, or date operations.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a filter used to evaluate SurveyMonkey responses within the HubSpot ListAppService API. This component is used to specify criteria for filtering SurveyMonkey survey data based on specific questions and answers.',
    examples: [null],
  })
  .meta({ ref: 'PublicSurveyMonkeyValueFilter' })

export type PublicSurveyMonkeyValueFilter = z.infer<typeof PublicSurveyMonkeyValueFilterSchema>

export const PublicWebinarFilterSchema = z
  .object({
    filterType: z
      .literal('WEBINAR')
      .default('WEBINAR')
      .meta({
        description:
          "A string that specifies the type of filter being applied. The default value is 'WEBINAR'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the filter condition.',
        examples: [null],
      }),
    webinarId: z
      .string()
      .meta({
        description: 'A string that uniquely identifies the webinar being filtered.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a filter used in the context of webinars, specifying the type of filter and its criteria. This component is used to filter webinar-related data based on specific conditions.',
    examples: [null],
  })
  .meta({ ref: 'PublicWebinarFilter' })

export type PublicWebinarFilter = z.infer<typeof PublicWebinarFilterSchema>

export const PublicEmailEventFilterSchema = z
  .object({
    appId: z
      .string()
      .meta({
        description:
          'A string that uniquely identifies the application associated with the email event.',
        examples: [null],
      }),
    clickUrl: z
      .string()
      .meta({
        description: 'A string representing the URL that was clicked in the email event.',
        examples: [null],
      })
      .exactOptional(),
    emailId: z
      .string()
      .meta({
        description: 'A string that uniquely identifies the email associated with the event.',
        examples: [null],
      }),
    filterType: z
      .literal('EMAIL_EVENT')
      .default('EMAIL_EVENT')
      .meta({
        description: "A string indicating the type of filter. The default value is 'EMAIL_EVENT'.",
        examples: [null],
      }),
    level: z
      .string()
      .meta({
        description: 'A string representing the level of the email event.',
        examples: [null],
      }),
    operator: z
      .enum([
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
      ])
      .meta({
        description:
          "A string representing the operation type for the filter. Valid values include 'LINK_CLICKED', 'MARKED_SPAM', 'OPENED', 'OPENED_BUT_LINK_NOT_CLICKED', 'OPENED_BUT_NOT_REPLIED', 'REPLIED', 'UNSUBSCRIBED', 'BOUNCED', 'RECEIVED', 'RECEIVED_BUT_NOT_OPENED', 'SENT', 'SENT_BUT_LINK_NOT_CLICKED', and 'SENT_BUT_NOT_RECEIVED'.",
        examples: [null],
      }),
    pruningRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An object that allows further refinement of the filter based on various criteria such as occurrences or time points.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicEmailEventFilter component is used to define filters for email events within the HubSpot API. It specifies criteria for filtering email events based on various properties such as filter type, level, email ID, and more. This component is typically used in scenarios where email event data needs to be filtered or refined according to specific conditions.',
    examples: [null],
  })
  .meta({ ref: 'PublicEmailEventFilter' })

export type PublicEmailEventFilter = z.infer<typeof PublicEmailEventFilterSchema>

export const PublicPrivacyAnalyticsFilterSchema = z
  .object({
    filterType: z
      .literal('PRIVACY')
      .default('PRIVACY')
      .meta({
        description:
          "A string indicating the type of filter, which is 'PRIVACY' for this component. It is a constant value used to identify the filter type.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string specifying the operation or condition to be applied in the filter. The exact operations are not detailed in the specification.',
        examples: [null],
      }),
    privacyName: z
      .string()
      .meta({
        description:
          'A string representing the name of the privacy setting or preference that the filter will apply to.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicPrivacyAnalyticsFilter is a schema used to define filters related to privacy analytics in the HubSpot API. It is typically used within filter branches to specify conditions based on privacy-related data.',
    examples: [null],
  })
  .meta({ ref: 'PublicPrivacyAnalyticsFilter' })

export type PublicPrivacyAnalyticsFilter = z.infer<typeof PublicPrivacyAnalyticsFilterSchema>

export const PublicAdsSearchFilterSchema = z
  .object({
    adNetwork: z
      .string()
      .meta({
        description: 'A string that specifies the ad network where the search is being conducted.',
        examples: [null],
      }),
    entityType: z
      .string()
      .meta({
        description: 'A string that represents the type of entity being searched for in the ads.',
        examples: [null],
      }),
    filterType: z
      .literal('ADS_SEARCH')
      .default('ADS_SEARCH')
      .meta({
        description:
          "A string that specifies the type of filter being applied. The default value is 'ADS_SEARCH'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string that defines the operation or condition applied to the search terms.',
        examples: [null],
      }),
    searchTermType: z
      .string()
      .meta({
        description: 'A string that indicates the type of search term being used in the filter.',
        examples: [null],
      }),
    searchTerms: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings containing the search terms used to filter the ads.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicAdsSearchFilter component is used to define filters for searching advertisements within the HubSpot API. It specifies the criteria for filtering ads based on various parameters such as filter type, entity type, search term type, and more.',
    examples: [null],
  })
  .meta({ ref: 'PublicAdsSearchFilter' })

export type PublicAdsSearchFilter = z.infer<typeof PublicAdsSearchFilterSchema>

export const PublicAdsTimeFilterSchema = z
  .object({
    filterType: z
      .literal('ADS_TIME')
      .default('ADS_TIME')
      .meta({
        description:
          "A string that specifies the type of filter being applied. The default value is 'ADS_TIME'.",
        examples: [null],
      }),
    pruningRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An object that defines the criteria for refining the pruning of the filter. It can be one of several types, such as PublicNumOccurrencesRefineBy, PublicSetOccurrencesRefineBy, or various timestamp refine types.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicAdsTimeFilter component is used to define a filter for advertisements based on time-related criteria. It is typically utilized in scenarios where time-based filtering of ad data is required.',
    examples: [null],
  })
  .meta({ ref: 'PublicAdsTimeFilter' })

export type PublicAdsTimeFilter = z.infer<typeof PublicAdsTimeFilterSchema>

export const PublicInListFilterMetadataSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the list filter. It is a string value.',
        examples: [null],
      }),
    inListType: z
      .string()
      .meta({
        description: 'The type of the list filter, represented as a string.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicInListFilterMetadata component represents metadata information for a filter that checks if an item is part of a list. This component is used within the context of filtering operations in the ListAppService API.',
    examples: [null],
  })
  .meta({ ref: 'PublicInListFilterMetadata' })

export type PublicInListFilterMetadata = z.infer<typeof PublicInListFilterMetadataSchema>

export const PublicInListFilterSchema = z
  .object({
    filterType: z
      .literal('IN_LIST')
      .default('IN_LIST')
      .meta({
        description: "A string that specifies the type of filter. The default value is 'IN_LIST'.",
        examples: [null],
      }),
    listId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the list to filter against.',
        examples: [null],
      }),
    metadata: PublicInListFilterMetadataSchema.exactOptional(),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the filter.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a filter used to determine if an item is part of a specified list in HubSpot. This component is used in filtering operations where inclusion in a list is a criterion.',
    examples: [null],
  })
  .meta({ ref: 'PublicInListFilter' })

export type PublicInListFilter = z.infer<typeof PublicInListFilterSchema>

export const PublicUnifiedEventsFilterSchema = z
  .object({
    coalescingRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An optional refinement criterion that can be one of several predefined schemas, used to combine multiple conditions for event filtering.',
        examples: [null],
      })
      .exactOptional(),
    eventTypeId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier for the type of event being filtered.',
        examples: [null],
      })
      .exactOptional(),
    filterLines: z
      .array(PublicEventFilterMetadataSchema)
      .meta({
        description:
          'An array of filter metadata objects, each defining a specific condition or set of conditions to apply to the event data.',
        examples: [null],
      }),
    filterType: z
      .literal('UNIFIED_EVENTS')
      .default('UNIFIED_EVENTS')
      .meta({
        description:
          "A string that specifies the type of filter being applied. The default value is 'UNIFIED_EVENTS'.",
        examples: [null],
      }),
    pruningRefineBy: z
      .xor([
        PublicNumOccurrencesRefineBySchema,
        PublicSetOccurrencesRefineBySchema,
        PublicRelativeComparativeTimestampRefineBySchema,
        PublicRelativeRangedTimestampRefineBySchema,
        PublicAbsoluteComparativeTimestampRefineBySchema,
        PublicAbsoluteRangedTimestampRefineBySchema,
        PublicAllHistoryRefineBySchema,
        PublicTimePointOperationSchema,
        PublicRangedTimeOperationSchema,
      ])
      .meta({
        description:
          'An optional refinement criterion that can be one of several predefined schemas, used to narrow down the events based on specific conditions.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicUnifiedEventsFilter component is used to define a filter for unified events in the HubSpot API. It specifies the criteria for filtering events based on their type and other refining conditions. This component is typically used within filter branches to refine event data based on specific conditions.',
    examples: [null],
  })
  .meta({ ref: 'PublicUnifiedEventsFilter' })

export type PublicUnifiedEventsFilter = z.infer<typeof PublicUnifiedEventsFilterSchema>

export const PublicConstantFilterSchema = z
  .object({
    filterType: z
      .literal('CONSTANT')
      .default('CONSTANT')
      .meta({
        description: "A string representing the type of filter. The default value is 'CONSTANT'.",
        examples: [null],
      }),
    shouldAccept: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the filter should accept the criteria. If true, the criteria are accepted; if false, they are rejected.',
        examples: [null],
      }),
    source: z
      .string()
      .meta({
        description: 'A string providing the source of the filter. This property is optional.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicConstantFilter component represents a filter used in the HubSpot ListAppService API to apply constant conditions to lists. It is typically used as part of filter branches to define static criteria that do not change over time.',
    examples: [null],
  })
  .meta({ ref: 'PublicConstantFilter' })

export type PublicConstantFilter = z.infer<typeof PublicConstantFilterSchema>

type PublicOrFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'OR'
  filterBranches: (
    | PublicOrFilterBranchType
    | z.infer<typeof PublicAndFilterBranchSchema>
    | z.infer<typeof PublicNotAllFilterBranchSchema>
    | z.infer<typeof PublicNotAnyFilterBranchSchema>
    | z.infer<typeof PublicRestrictedFilterBranchSchema>
    | z.infer<typeof PublicUnifiedEventsFilterBranchSchema>
    | z.infer<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | z.infer<typeof PublicPropertyFilterSchema>
    | z.infer<typeof PublicAssociationInListFilterSchema>
    | z.infer<typeof PublicPageViewAnalyticsFilterSchema>
    | z.infer<typeof PublicCtaAnalyticsFilterSchema>
    | z.infer<typeof PublicEventAnalyticsFilterSchema>
    | z.infer<typeof PublicFormSubmissionFilterSchema>
    | z.infer<typeof PublicFormSubmissionOnPageFilterSchema>
    | z.infer<typeof PublicIntegrationEventFilterSchema>
    | z.infer<typeof PublicEmailSubscriptionFilterSchema>
    | z.infer<typeof PublicCommunicationSubscriptionFilterSchema>
    | z.infer<typeof PublicSurveyMonkeyFilterSchema>
    | z.infer<typeof PublicSurveyMonkeyValueFilterSchema>
    | z.infer<typeof PublicWebinarFilterSchema>
    | z.infer<typeof PublicEmailEventFilterSchema>
    | z.infer<typeof PublicPrivacyAnalyticsFilterSchema>
    | z.infer<typeof PublicAdsSearchFilterSchema>
    | z.infer<typeof PublicAdsTimeFilterSchema>
    | z.infer<typeof PublicInListFilterSchema>
    | z.infer<typeof PublicUnifiedEventsFilterSchema>
    | z.infer<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicOrFilterBranchSchema: z.ZodType<PublicOrFilterBranchType> = z
  .object({
    filterBranchOperator: z
      .string()
      .meta({
        description: 'A string that represents the operator used within the filter branch.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('OR')
      .default('OR')
      .meta({
        description:
          "A string that specifies the type of filter branch. The default value is 'OR'.",
        examples: [null],
      }),
    filterBranches: z
      .array(
        z
          .xor([
            z.lazy(() => PublicOrFilterBranchSchema),
            z.lazy(() => PublicAndFilterBranchSchema),
            z.lazy(() => PublicNotAllFilterBranchSchema),
            z.lazy(() => PublicNotAnyFilterBranchSchema),
            z.lazy(() => PublicRestrictedFilterBranchSchema),
            z.lazy(() => PublicUnifiedEventsFilterBranchSchema),
            z.lazy(() => PublicAssociationFilterBranchSchema),
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', and others.",
        examples: [null],
      }),
    filters: z
      .array(
        z
          .xor([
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
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          "An array of filters that can include different types such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
        examples: [null],
      }),
  })
  .meta({
    description:
      "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
    examples: [null],
  })
  .meta({ ref: 'PublicOrFilterBranch' })

export type PublicOrFilterBranch = z.infer<typeof PublicOrFilterBranchSchema>

type PublicAndFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'AND'
  filterBranches: (
    | z.infer<typeof PublicOrFilterBranchSchema>
    | PublicAndFilterBranchType
    | z.infer<typeof PublicNotAllFilterBranchSchema>
    | z.infer<typeof PublicNotAnyFilterBranchSchema>
    | z.infer<typeof PublicRestrictedFilterBranchSchema>
    | z.infer<typeof PublicUnifiedEventsFilterBranchSchema>
    | z.infer<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | z.infer<typeof PublicPropertyFilterSchema>
    | z.infer<typeof PublicAssociationInListFilterSchema>
    | z.infer<typeof PublicPageViewAnalyticsFilterSchema>
    | z.infer<typeof PublicCtaAnalyticsFilterSchema>
    | z.infer<typeof PublicEventAnalyticsFilterSchema>
    | z.infer<typeof PublicFormSubmissionFilterSchema>
    | z.infer<typeof PublicFormSubmissionOnPageFilterSchema>
    | z.infer<typeof PublicIntegrationEventFilterSchema>
    | z.infer<typeof PublicEmailSubscriptionFilterSchema>
    | z.infer<typeof PublicCommunicationSubscriptionFilterSchema>
    | z.infer<typeof PublicSurveyMonkeyFilterSchema>
    | z.infer<typeof PublicSurveyMonkeyValueFilterSchema>
    | z.infer<typeof PublicWebinarFilterSchema>
    | z.infer<typeof PublicEmailEventFilterSchema>
    | z.infer<typeof PublicPrivacyAnalyticsFilterSchema>
    | z.infer<typeof PublicAdsSearchFilterSchema>
    | z.infer<typeof PublicAdsTimeFilterSchema>
    | z.infer<typeof PublicInListFilterSchema>
    | z.infer<typeof PublicUnifiedEventsFilterSchema>
    | z.infer<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicAndFilterBranchSchema: z.ZodType<PublicAndFilterBranchType> = z
  .object({
    filterBranchOperator: z
      .string()
      .meta({
        description: 'A string representing the operator used within this filter branch.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('AND')
      .default('AND')
      .meta({
        description: "A string indicating the type of filter branch. The default value is 'AND'.",
        examples: [null],
      }),
    filterBranches: z
      .array(
        z
          .xor([
            z.lazy(() => PublicOrFilterBranchSchema),
            z.lazy(() => PublicAndFilterBranchSchema),
            z.lazy(() => PublicNotAllFilterBranchSchema),
            z.lazy(() => PublicNotAnyFilterBranchSchema),
            z.lazy(() => PublicRestrictedFilterBranchSchema),
            z.lazy(() => PublicUnifiedEventsFilterBranchSchema),
            z.lazy(() => PublicAssociationFilterBranchSchema),
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of nested filter branches, each of which can be another AND, OR, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION filter branch.',
        examples: [null],
      }),
    filters: z
      .array(
        z
          .xor([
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
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of filters that must all be satisfied for this branch to evaluate as true. Each filter can be a property filter, association filter, or other types of analytics and event filters.',
        examples: [null],
      }),
  })
  .meta({
    description:
      "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
    examples: [null],
  })
  .meta({ ref: 'PublicAndFilterBranch' })

export type PublicAndFilterBranch = z.infer<typeof PublicAndFilterBranchSchema>

type PublicNotAllFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'NOT_ALL'
  filterBranches: (
    | z.infer<typeof PublicOrFilterBranchSchema>
    | z.infer<typeof PublicAndFilterBranchSchema>
    | PublicNotAllFilterBranchType
    | z.infer<typeof PublicNotAnyFilterBranchSchema>
    | z.infer<typeof PublicRestrictedFilterBranchSchema>
    | z.infer<typeof PublicUnifiedEventsFilterBranchSchema>
    | z.infer<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | z.infer<typeof PublicPropertyFilterSchema>
    | z.infer<typeof PublicAssociationInListFilterSchema>
    | z.infer<typeof PublicPageViewAnalyticsFilterSchema>
    | z.infer<typeof PublicCtaAnalyticsFilterSchema>
    | z.infer<typeof PublicEventAnalyticsFilterSchema>
    | z.infer<typeof PublicFormSubmissionFilterSchema>
    | z.infer<typeof PublicFormSubmissionOnPageFilterSchema>
    | z.infer<typeof PublicIntegrationEventFilterSchema>
    | z.infer<typeof PublicEmailSubscriptionFilterSchema>
    | z.infer<typeof PublicCommunicationSubscriptionFilterSchema>
    | z.infer<typeof PublicSurveyMonkeyFilterSchema>
    | z.infer<typeof PublicSurveyMonkeyValueFilterSchema>
    | z.infer<typeof PublicWebinarFilterSchema>
    | z.infer<typeof PublicEmailEventFilterSchema>
    | z.infer<typeof PublicPrivacyAnalyticsFilterSchema>
    | z.infer<typeof PublicAdsSearchFilterSchema>
    | z.infer<typeof PublicAdsTimeFilterSchema>
    | z.infer<typeof PublicInListFilterSchema>
    | z.infer<typeof PublicUnifiedEventsFilterSchema>
    | z.infer<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicNotAllFilterBranchSchema: z.ZodType<PublicNotAllFilterBranchType> = z
  .object({
    filterBranchOperator: z
      .string()
      .meta({
        description: 'A string representing the operator used within this filter branch.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('NOT_ALL')
      .default('NOT_ALL')
      .meta({
        description:
          "A string indicating the type of filter branch. The default value is 'NOT_ALL'.",
        examples: [null],
      }),
    filterBranches: z
      .array(
        z
          .xor([
            z.lazy(() => PublicOrFilterBranchSchema),
            z.lazy(() => PublicAndFilterBranchSchema),
            z.lazy(() => PublicNotAllFilterBranchSchema),
            z.lazy(() => PublicNotAnyFilterBranchSchema),
            z.lazy(() => PublicRestrictedFilterBranchSchema),
            z.lazy(() => PublicUnifiedEventsFilterBranchSchema),
            z.lazy(() => PublicAssociationFilterBranchSchema),
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of nested filter branches, allowing for complex filter structures. Each item can be one of several filter branch types.',
        examples: [null],
      }),
    filters: z
      .array(
        z
          .xor([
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
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of filters applied within this branch. Each filter can be one of several types, such as property filters or event analytics filters.',
        examples: [null],
      }),
  })
  .meta({
    description:
      "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
    examples: [null],
  })
  .meta({ ref: 'PublicNotAllFilterBranch' })

export type PublicNotAllFilterBranch = z.infer<typeof PublicNotAllFilterBranchSchema>

type PublicNotAnyFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'NOT_ANY'
  filterBranches: (
    | z.infer<typeof PublicOrFilterBranchSchema>
    | z.infer<typeof PublicAndFilterBranchSchema>
    | z.infer<typeof PublicNotAllFilterBranchSchema>
    | PublicNotAnyFilterBranchType
    | z.infer<typeof PublicRestrictedFilterBranchSchema>
    | z.infer<typeof PublicUnifiedEventsFilterBranchSchema>
    | z.infer<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | z.infer<typeof PublicPropertyFilterSchema>
    | z.infer<typeof PublicAssociationInListFilterSchema>
    | z.infer<typeof PublicPageViewAnalyticsFilterSchema>
    | z.infer<typeof PublicCtaAnalyticsFilterSchema>
    | z.infer<typeof PublicEventAnalyticsFilterSchema>
    | z.infer<typeof PublicFormSubmissionFilterSchema>
    | z.infer<typeof PublicFormSubmissionOnPageFilterSchema>
    | z.infer<typeof PublicIntegrationEventFilterSchema>
    | z.infer<typeof PublicEmailSubscriptionFilterSchema>
    | z.infer<typeof PublicCommunicationSubscriptionFilterSchema>
    | z.infer<typeof PublicSurveyMonkeyFilterSchema>
    | z.infer<typeof PublicSurveyMonkeyValueFilterSchema>
    | z.infer<typeof PublicWebinarFilterSchema>
    | z.infer<typeof PublicEmailEventFilterSchema>
    | z.infer<typeof PublicPrivacyAnalyticsFilterSchema>
    | z.infer<typeof PublicAdsSearchFilterSchema>
    | z.infer<typeof PublicAdsTimeFilterSchema>
    | z.infer<typeof PublicInListFilterSchema>
    | z.infer<typeof PublicUnifiedEventsFilterSchema>
    | z.infer<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicNotAnyFilterBranchSchema: z.ZodType<PublicNotAnyFilterBranchType> = z
  .object({
    filterBranchOperator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the filter branch.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('NOT_ANY')
      .default('NOT_ANY')
      .meta({
        description:
          "A string indicating the type of filter branch. The default value is 'NOT_ANY'.",
        examples: [null],
      }),
    filterBranches: z
      .array(
        z
          .xor([
            z.lazy(() => PublicOrFilterBranchSchema),
            z.lazy(() => PublicAndFilterBranchSchema),
            z.lazy(() => PublicNotAllFilterBranchSchema),
            z.lazy(() => PublicNotAnyFilterBranchSchema),
            z.lazy(() => PublicRestrictedFilterBranchSchema),
            z.lazy(() => PublicUnifiedEventsFilterBranchSchema),
            z.lazy(() => PublicAssociationFilterBranchSchema),
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          "An array of nested filter branches. Each item can be one of several types of filter branches, such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', or 'PublicNotAnyFilterBranch'.",
        examples: [null],
      }),
    filters: z
      .array(
        z
          .xor([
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
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          "An array of filters applied within this branch. Each filter can be one of various types, such as 'PublicPropertyFilter', 'PublicEventAnalyticsFilter', or 'PublicEmailEventFilter'.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
    examples: [null],
  })
  .meta({ ref: 'PublicNotAnyFilterBranch' })

export type PublicNotAnyFilterBranch = z.infer<typeof PublicNotAnyFilterBranchSchema>

type PublicRestrictedFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'RESTRICTED'
  filterBranches: (
    | z.infer<typeof PublicOrFilterBranchSchema>
    | z.infer<typeof PublicAndFilterBranchSchema>
    | z.infer<typeof PublicNotAllFilterBranchSchema>
    | z.infer<typeof PublicNotAnyFilterBranchSchema>
    | PublicRestrictedFilterBranchType
    | z.infer<typeof PublicUnifiedEventsFilterBranchSchema>
    | z.infer<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | z.infer<typeof PublicPropertyFilterSchema>
    | z.infer<typeof PublicAssociationInListFilterSchema>
    | z.infer<typeof PublicPageViewAnalyticsFilterSchema>
    | z.infer<typeof PublicCtaAnalyticsFilterSchema>
    | z.infer<typeof PublicEventAnalyticsFilterSchema>
    | z.infer<typeof PublicFormSubmissionFilterSchema>
    | z.infer<typeof PublicFormSubmissionOnPageFilterSchema>
    | z.infer<typeof PublicIntegrationEventFilterSchema>
    | z.infer<typeof PublicEmailSubscriptionFilterSchema>
    | z.infer<typeof PublicCommunicationSubscriptionFilterSchema>
    | z.infer<typeof PublicSurveyMonkeyFilterSchema>
    | z.infer<typeof PublicSurveyMonkeyValueFilterSchema>
    | z.infer<typeof PublicWebinarFilterSchema>
    | z.infer<typeof PublicEmailEventFilterSchema>
    | z.infer<typeof PublicPrivacyAnalyticsFilterSchema>
    | z.infer<typeof PublicAdsSearchFilterSchema>
    | z.infer<typeof PublicAdsTimeFilterSchema>
    | z.infer<typeof PublicInListFilterSchema>
    | z.infer<typeof PublicUnifiedEventsFilterSchema>
    | z.infer<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicRestrictedFilterBranchSchema: z.ZodType<PublicRestrictedFilterBranchType> = z
  .object({
    filterBranchOperator: z
      .string()
      .meta({
        description: 'A string representing the operator used within this filter branch.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('RESTRICTED')
      .default('RESTRICTED')
      .meta({
        description:
          "A string indicating the type of filter branch, which defaults to 'RESTRICTED'.",
        examples: [null],
      }),
    filterBranches: z
      .array(
        z
          .xor([
            z.lazy(() => PublicOrFilterBranchSchema),
            z.lazy(() => PublicAndFilterBranchSchema),
            z.lazy(() => PublicNotAllFilterBranchSchema),
            z.lazy(() => PublicNotAnyFilterBranchSchema),
            z.lazy(() => PublicRestrictedFilterBranchSchema),
            z.lazy(() => PublicUnifiedEventsFilterBranchSchema),
            z.lazy(() => PublicAssociationFilterBranchSchema),
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          "An array of nested filter branches, each of which can be of various types such as 'OR', 'AND', 'NOT_ALL', etc.",
        examples: [null],
      }),
    filters: z
      .array(
        z
          .xor([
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
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of filters applied within this branch, which can include various filter types like property filters, event filters, and more.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
    examples: [null],
  })
  .meta({ ref: 'PublicRestrictedFilterBranch' })

export type PublicRestrictedFilterBranch = z.infer<typeof PublicRestrictedFilterBranchSchema>

type PublicUnifiedEventsFilterBranchType = {
  coalescingRefineBy?:
    | z.infer<typeof PublicNumOccurrencesRefineBySchema>
    | z.infer<typeof PublicSetOccurrencesRefineBySchema>
    | z.infer<typeof PublicRelativeComparativeTimestampRefineBySchema>
    | z.infer<typeof PublicRelativeRangedTimestampRefineBySchema>
    | z.infer<typeof PublicAbsoluteComparativeTimestampRefineBySchema>
    | z.infer<typeof PublicAbsoluteRangedTimestampRefineBySchema>
    | z.infer<typeof PublicAllHistoryRefineBySchema>
    | z.infer<typeof PublicTimePointOperationSchema>
    | z.infer<typeof PublicRangedTimeOperationSchema>
  eventTypeId: string
  filterBranchOperator: string
  filterBranchType: 'UNIFIED_EVENTS'
  filterBranches: (
    | z.infer<typeof PublicOrFilterBranchSchema>
    | z.infer<typeof PublicAndFilterBranchSchema>
    | z.infer<typeof PublicNotAllFilterBranchSchema>
    | z.infer<typeof PublicNotAnyFilterBranchSchema>
    | z.infer<typeof PublicRestrictedFilterBranchSchema>
    | PublicUnifiedEventsFilterBranchType
    | z.infer<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: (
    | z.infer<typeof PublicPropertyFilterSchema>
    | z.infer<typeof PublicAssociationInListFilterSchema>
    | z.infer<typeof PublicPageViewAnalyticsFilterSchema>
    | z.infer<typeof PublicCtaAnalyticsFilterSchema>
    | z.infer<typeof PublicEventAnalyticsFilterSchema>
    | z.infer<typeof PublicFormSubmissionFilterSchema>
    | z.infer<typeof PublicFormSubmissionOnPageFilterSchema>
    | z.infer<typeof PublicIntegrationEventFilterSchema>
    | z.infer<typeof PublicEmailSubscriptionFilterSchema>
    | z.infer<typeof PublicCommunicationSubscriptionFilterSchema>
    | z.infer<typeof PublicSurveyMonkeyFilterSchema>
    | z.infer<typeof PublicSurveyMonkeyValueFilterSchema>
    | z.infer<typeof PublicWebinarFilterSchema>
    | z.infer<typeof PublicEmailEventFilterSchema>
    | z.infer<typeof PublicPrivacyAnalyticsFilterSchema>
    | z.infer<typeof PublicAdsSearchFilterSchema>
    | z.infer<typeof PublicAdsTimeFilterSchema>
    | z.infer<typeof PublicInListFilterSchema>
    | z.infer<typeof PublicUnifiedEventsFilterSchema>
    | z.infer<typeof PublicConstantFilterSchema>
  )[]
  operator: 'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'
  pruningRefineBy?:
    | z.infer<typeof PublicNumOccurrencesRefineBySchema>
    | z.infer<typeof PublicSetOccurrencesRefineBySchema>
    | z.infer<typeof PublicRelativeComparativeTimestampRefineBySchema>
    | z.infer<typeof PublicRelativeRangedTimestampRefineBySchema>
    | z.infer<typeof PublicAbsoluteComparativeTimestampRefineBySchema>
    | z.infer<typeof PublicAbsoluteRangedTimestampRefineBySchema>
    | z.infer<typeof PublicAllHistoryRefineBySchema>
    | z.infer<typeof PublicTimePointOperationSchema>
    | z.infer<typeof PublicRangedTimeOperationSchema>
}

export const PublicUnifiedEventsFilterBranchSchema: z.ZodType<PublicUnifiedEventsFilterBranchType> =
  z
    .object({
      coalescingRefineBy: z
        .xor([
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ])
        .meta({
          description:
            "An optional refinement criterion that can be one of several types, such as 'NUM_OCCURRENCES', 'SET_OCCURRENCES', 'RELATIVE_COMPARATIVE', and others, used to further refine the filter logic.",
          examples: [null],
        })
        .exactOptional(),
      eventTypeId: z
        .string()
        .meta({
          description:
            'A string representing the unique identifier of the event type to which the filters apply.',
          examples: [null],
        }),
      filterBranchOperator: z
        .string()
        .meta({
          description:
            'A string representing the operator used within the filter branch, allowing for logical operations between filters.',
          examples: [null],
        }),
      filterBranchType: z
        .literal('UNIFIED_EVENTS')
        .default('UNIFIED_EVENTS')
        .meta({
          description:
            "A string indicating the type of filter branch, defaulting to 'UNIFIED_EVENTS'.",
          examples: [null],
        }),
      filterBranches: z
        .array(
          z
            .xor([
              z.lazy(() => PublicOrFilterBranchSchema),
              z.lazy(() => PublicAndFilterBranchSchema),
              z.lazy(() => PublicNotAllFilterBranchSchema),
              z.lazy(() => PublicNotAnyFilterBranchSchema),
              z.lazy(() => PublicRestrictedFilterBranchSchema),
              z.lazy(() => PublicUnifiedEventsFilterBranchSchema),
              z.lazy(() => PublicAssociationFilterBranchSchema),
            ])
            .meta({ examples: [null] }),
        )
        .meta({
          description:
            "An array of nested filter branches, each of which can be one of several types, such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
          examples: [null],
        }),
      filters: z
        .array(
          z
            .xor([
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
            ])
            .meta({ examples: [null] }),
        )
        .meta({
          description:
            'An array of filters that can include various types such as property filters, association filters, and others, allowing for detailed and specific filtering criteria.',
          examples: [null],
        }),
      operator: z
        .enum(['HAS_COMPLETED', 'HAS_NOT_COMPLETED'])
        .meta({
          description:
            "A string specifying the operation to be performed, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
          examples: [null],
        }),
      pruningRefineBy: z
        .xor([
          PublicNumOccurrencesRefineBySchema,
          PublicSetOccurrencesRefineBySchema,
          PublicRelativeComparativeTimestampRefineBySchema,
          PublicRelativeRangedTimestampRefineBySchema,
          PublicAbsoluteComparativeTimestampRefineBySchema,
          PublicAbsoluteRangedTimestampRefineBySchema,
          PublicAllHistoryRefineBySchema,
          PublicTimePointOperationSchema,
          PublicRangedTimeOperationSchema,
        ])
        .meta({
          description:
            'An optional refinement criterion similar to coalescingRefineBy, used to prune or limit the filter results based on additional criteria.',
          examples: [null],
        })
        .exactOptional(),
    })
    .meta({
      description:
        "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
      examples: [null],
    })
    .meta({ ref: 'PublicUnifiedEventsFilterBranch' })

export type PublicUnifiedEventsFilterBranch = z.infer<typeof PublicUnifiedEventsFilterBranchSchema>

type PublicAssociationFilterBranchType = {
  associationCategory: string
  associationTypeId: number
  filterBranchOperator: string
  filterBranchType: 'ASSOCIATION'
  filterBranches: (
    | z.infer<typeof PublicOrFilterBranchSchema>
    | z.infer<typeof PublicAndFilterBranchSchema>
    | z.infer<typeof PublicNotAllFilterBranchSchema>
    | z.infer<typeof PublicNotAnyFilterBranchSchema>
    | z.infer<typeof PublicRestrictedFilterBranchSchema>
    | z.infer<typeof PublicUnifiedEventsFilterBranchSchema>
    | PublicAssociationFilterBranchType
  )[]
  filters: (
    | z.infer<typeof PublicPropertyFilterSchema>
    | z.infer<typeof PublicAssociationInListFilterSchema>
    | z.infer<typeof PublicPageViewAnalyticsFilterSchema>
    | z.infer<typeof PublicCtaAnalyticsFilterSchema>
    | z.infer<typeof PublicEventAnalyticsFilterSchema>
    | z.infer<typeof PublicFormSubmissionFilterSchema>
    | z.infer<typeof PublicFormSubmissionOnPageFilterSchema>
    | z.infer<typeof PublicIntegrationEventFilterSchema>
    | z.infer<typeof PublicEmailSubscriptionFilterSchema>
    | z.infer<typeof PublicCommunicationSubscriptionFilterSchema>
    | z.infer<typeof PublicSurveyMonkeyFilterSchema>
    | z.infer<typeof PublicSurveyMonkeyValueFilterSchema>
    | z.infer<typeof PublicWebinarFilterSchema>
    | z.infer<typeof PublicEmailEventFilterSchema>
    | z.infer<typeof PublicPrivacyAnalyticsFilterSchema>
    | z.infer<typeof PublicAdsSearchFilterSchema>
    | z.infer<typeof PublicAdsTimeFilterSchema>
    | z.infer<typeof PublicInListFilterSchema>
    | z.infer<typeof PublicUnifiedEventsFilterSchema>
    | z.infer<typeof PublicConstantFilterSchema>
  )[]
  objectTypeId: string
  operator: string
}

export const PublicAssociationFilterBranchSchema: z.ZodType<PublicAssociationFilterBranchType> = z
  .object({
    associationCategory: z
      .string()
      .meta({
        description: 'A string indicating the category of the association.',
        examples: [null],
      }),
    associationTypeId: z
      .int32()
      .meta({
        description: 'An integer representing the unique identifier for the type of association.',
        examples: [null],
      }),
    filterBranchOperator: z
      .string()
      .meta({
        description: 'A string representing the operator applied to the filter branch.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('ASSOCIATION')
      .default('ASSOCIATION')
      .meta({
        description: "A string indicating the type of filter branch. Defaults to 'ASSOCIATION'.",
        examples: [null],
      }),
    filterBranches: z
      .array(
        z
          .xor([
            z.lazy(() => PublicOrFilterBranchSchema),
            z.lazy(() => PublicAndFilterBranchSchema),
            z.lazy(() => PublicNotAllFilterBranchSchema),
            z.lazy(() => PublicNotAnyFilterBranchSchema),
            z.lazy(() => PublicRestrictedFilterBranchSchema),
            z.lazy(() => PublicUnifiedEventsFilterBranchSchema),
            z.lazy(() => PublicAssociationFilterBranchSchema),
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of filter branches, each of which can be one of several types, including OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, or ASSOCIATION.',
        examples: [null],
      }),
    filters: z
      .array(
        z
          .xor([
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
          ])
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of filters that can include various types such as property filters, association filters, and analytics filters.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier for the object type being filtered.',
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the filter branch.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
    examples: [null],
  })
  .meta({ ref: 'PublicAssociationFilterBranch' })

export type PublicAssociationFilterBranch = z.infer<typeof PublicAssociationFilterBranchSchema>

export const PublicCrmObjectTagSchema = z
  .object({
    color: z
      .string()
      .meta({
        description: 'The color associated with the CRM object tag, represented as a string.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the tag was created, in ISO 8601 format.',
        examples: [null],
      }),
    createdBy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the ID of the user who created the tag.',
        examples: [null],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A string providing a description of the CRM object tag.',
        examples: [null],
      })
      .exactOptional(),
    displayOrder: z
      .int32()
      .meta({
        description: 'An integer indicating the display order of the tag.',
        examples: [null],
      }),
    filterBranch: z
      .xor([
        PublicOrFilterBranchSchema,
        PublicAndFilterBranchSchema,
        PublicNotAllFilterBranchSchema,
        PublicNotAnyFilterBranchSchema,
        PublicRestrictedFilterBranchSchema,
        PublicUnifiedEventsFilterBranchSchema,
        PublicAssociationFilterBranchSchema,
      ])
      .meta({
        description:
          'A complex object defining the filter branch associated with the tag, which can include various filter types and branches.',
        examples: [null],
      }),
    filterPipelineIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the pipeline IDs that this tag is associated with.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the CRM object tag, represented as a string.',
        examples: [null],
      }),
    lastModifiedBy: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the ID of the user who last modified the tag.',
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The name of the CRM object tag, represented as a string.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'The identifier for the type of object this tag is associated with, represented as a string.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the tag was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicCrmObjectTag' })

export type PublicCrmObjectTag = z.infer<typeof PublicCrmObjectTagSchema>

export const CollectionResponsePublicCrmObjectTagNoPagingSchema = z
  .object({
    results: z
      .array(PublicCrmObjectTagSchema)
      .meta({
        description:
          'An array of CRM object tags. Each item in the array is a PublicCrmObjectTag object.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'CollectionResponsePublicCrmObjectTagNoPaging' })

export type CollectionResponsePublicCrmObjectTagNoPaging = z.infer<
  typeof CollectionResponsePublicCrmObjectTagNoPagingSchema
>

export const CreatePublicCrmObjectTagRequestSchema = z
  .object({
    color: z
      .string()
      .meta({
        description: 'The color associated with the CRM object tag. It is a string value.',
        examples: [null],
      }),
    description: z
      .string()
      .meta({
        description: 'A string providing additional information about the CRM object tag.',
        examples: [null],
      })
      .exactOptional(),
    displayOrder: z
      .int32()
      .meta({
        description: 'An integer indicating the order in which the tag should be displayed.',
        examples: [null],
      }),
    filterBranch: z
      .xor([
        PublicOrFilterBranchSchema,
        PublicAndFilterBranchSchema,
        PublicNotAllFilterBranchSchema,
        PublicNotAnyFilterBranchSchema,
        PublicRestrictedFilterBranchSchema,
        PublicUnifiedEventsFilterBranchSchema,
        PublicAssociationFilterBranchSchema,
      ])
      .meta({
        description:
          'Defines the filter criteria for the CRM object tag. It can be one of several filter branch types.',
        examples: [null],
      }),
    filterPipelineIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of the pipelines to which the tag applies.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'The name of the CRM object tag. It is a string value.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'CreatePublicCrmObjectTagRequest' })

export type CreatePublicCrmObjectTagRequest = z.infer<typeof CreatePublicCrmObjectTagRequestSchema>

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
          'Context about the error condition. It is an object where each key is a string and each value is an array of strings, providing additional information about the error.',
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
          'A human readable message describing the error along with remediation steps where appropriate. It is a required string property.',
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
    category: z
      .string()
      .meta({
        description: 'A string representing the general category of the error.',
        examples: [null],
      }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional context about the error, with properties that are arrays of strings.',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A string that acts as a unique identifier for the error instance, useful for tracking and debugging.',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects, each providing additional information about specific issues related to the error.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing URLs that provide further information or actions related to the error.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A string containing a human-readable message describing the error.',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'A string providing a more specific classification of the error within its category.',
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

export const PatchPublicCrmObjectTagRequestSchema = z
  .object({
    color: z
      .object({})
      .meta({
        description: 'An object representing the new color for the CRM object tag.',
        examples: [null],
      }),
    description: z
      .object({})
      .meta({
        description: 'An object representing the new description for the CRM object tag.',
        examples: [null],
      }),
    filterBranch: z
      .object({})
      .meta({
        description: 'An object representing the new filter branch for the CRM object tag.',
        examples: [null],
      }),
    filterPipelineIds: z
      .object({})
      .meta({
        description:
          'An object representing the new set of pipeline IDs associated with the CRM object tag.',
        examples: [null],
      }),
    name: z
      .object({})
      .meta({
        description: 'An object representing the new name for the CRM object tag.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PatchPublicCrmObjectTagRequest' })

export type PatchPublicCrmObjectTagRequest = z.infer<typeof PatchPublicCrmObjectTagRequestSchema>

export const ReplacePublicCrmObjectTagRequestSchema = z
  .object({
    color: z
      .string()
      .meta({
        description: 'A string specifying the color associated with the CRM object tag.',
        examples: [null],
      }),
    description: z
      .string()
      .meta({
        description: 'A string providing a description of the CRM object tag.',
        examples: [null],
      })
      .exactOptional(),
    filterBranch: z
      .xor([
        PublicOrFilterBranchSchema,
        PublicAndFilterBranchSchema,
        PublicNotAllFilterBranchSchema,
        PublicNotAnyFilterBranchSchema,
        PublicRestrictedFilterBranchSchema,
        PublicUnifiedEventsFilterBranchSchema,
        PublicAssociationFilterBranchSchema,
      ])
      .meta({
        description:
          'An object that defines the filter branch for the CRM object tag. It can be one of several filter branch types, such as PublicOrFilterBranch or PublicAndFilterBranch.',
        examples: [null],
      }),
    filterPipelineIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of the pipelines to which the CRM object tag is applicable.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'A string representing the name of the CRM object tag.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'ReplacePublicCrmObjectTagRequest' })

export type ReplacePublicCrmObjectTagRequest = z.infer<
  typeof ReplacePublicCrmObjectTagRequestSchema
>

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
