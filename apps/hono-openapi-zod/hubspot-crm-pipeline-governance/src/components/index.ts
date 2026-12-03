import { resolver } from 'hono-openapi'
import * as z from 'zod'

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
          'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further details.',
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
          'An object containing additional context about the error condition, with properties as arrays of strings.',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A string that uniquely identifies the request for tracking and debugging purposes.',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects that provide detailed information about each error encountered.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing related links, where each key is a string and the value is a string representing a URL.',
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
        description: 'A string providing more specific details about the error category.',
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

export const PublicAbsoluteComparativeTimestampRefineBySchema = z
  .object({
    comparison: z
      .string()
      .meta({
        description: 'A string representing the type of comparison to be made with the timestamp.',
        examples: [null],
      }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the specific point in time to be used for the comparison, formatted as a Unix timestamp in milliseconds.',
        examples: [null],
      }),
    type: z
      .literal('ABSOLUTE_COMPARATIVE')
      .default('ABSOLUTE_COMPARATIVE')
      .meta({
        description: "A string indicating the type of refinement, which is 'ABSOLUTE_COMPARATIVE'.",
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
          'An integer representing the lower bound of the timestamp range, specified as a Unix timestamp in milliseconds.',
        examples: [null],
      }),
    rangeType: z
      .string()
      .meta({
        description: 'A string representing the type of range being defined.',
        examples: [null],
      }),
    type: z
      .literal('ABSOLUTE_RANGED')
      .default('ABSOLUTE_RANGED')
      .meta({
        description:
          "A string that specifies the type of refine by operation. The default value is 'ABSOLUTE_RANGED'.",
        examples: [null],
      }),
    upperTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the upper bound of the timestamp range, specified as a Unix timestamp in milliseconds.',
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

export const PublicAdsSearchFilterSchema = z
  .object({
    adNetwork: z
      .string()
      .meta({
        description: 'A string identifying the ad network where the search is performed.',
        examples: [null],
      }),
    entityType: z
      .string()
      .meta({
        description: 'A string representing the type of entity being filtered.',
        examples: [null],
      }),
    filterType: z
      .literal('ADS_SEARCH')
      .default('ADS_SEARCH')
      .meta({
        description:
          "A string indicating the type of filter being applied. Default value is 'ADS_SEARCH'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string that specifies the operation or condition applied to the filter.',
        examples: [null],
      }),
    searchTermType: z
      .string()
      .meta({
        description: 'A string specifying the type of search term used in the filter.',
        examples: [null],
      }),
    searchTerms: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings containing the terms used to search within the ad network.',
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

export const PublicNumOccurrencesRefineBySchema = z
  .object({
    maxOccurrences: z
      .int32()
      .meta({
        description: 'An integer specifying the maximum number of occurrences allowed.',
        examples: [null],
      })
      .exactOptional(),
    minOccurrences: z
      .int32()
      .meta({
        description: 'An integer specifying the minimum number of occurrences required.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('NUM_OCCURRENCES')
      .default('NUM_OCCURRENCES')
      .meta({
        description: "A string indicating the type of refinement, which is 'NUM_OCCURRENCES'.",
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
        description: 'A string that specifies the set type for the occurrences refinement.',
        examples: [null],
      }),
    type: z
      .literal('SET_OCCURRENCES')
      .default('SET_OCCURRENCES')
      .meta({
        description:
          "A string representing the type of refinement. The default value is 'SET_OCCURRENCES'.",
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
        description: 'An integer specifying the amount of time units for the offset.',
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
        description: 'A string representing the comparison operation to be performed.',
        examples: [null],
      }),
    timeOffset: PublicTimeOffsetSchema,
    type: z
      .literal('RELATIVE_COMPARATIVE')
      .default('RELATIVE_COMPARATIVE')
      .meta({
        description: "A string indicating the type of refinement, which is 'RELATIVE_COMPARATIVE'.",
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
        description:
          'A string indicating the type of range being used for the timestamp refinement.',
        examples: [null],
      }),
    type: z
      .literal('RELATIVE_RANGED')
      .default('RELATIVE_RANGED')
      .meta({
        description:
          "A string that specifies the type of the refine by operation, which is 'RELATIVE_RANGED'.",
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

export const PublicAllHistoryRefineBySchema = z
  .object({
    type: z
      .literal('ALL_HISTORY')
      .default('ALL_HISTORY')
      .meta({
        description:
          "A string representing the type of refinement. The default and only valid value is 'ALL_HISTORY'.",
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
        description: 'A string indicating the type of time representation.',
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
        description: 'A string representing the identifier for the timezone.',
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
          "A string that indicates the type of reference, which is always 'NOW' for this component.",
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
        description: "A string indicating the type of reference, which is 'TODAY' by default.",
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
          "A string representing the day of the week. Valid values include 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'.",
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
      .meta({
        description: 'An integer representing the day of the month within the fiscal quarter.',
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
          "A string indicating the type of reference, which is 'FISCAL_QUARTER' by default.",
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
      'Represents a reference to a specific fiscal quarter, including details such as the time and date components. This component is used to specify or interpret a point in time within a fiscal quarter context.',
    examples: [null],
  })
  .meta({ ref: 'PublicFiscalQuarterReference' })

export type PublicFiscalQuarterReference = z.infer<typeof PublicFiscalQuarterReferenceSchema>

export const PublicFiscalYearReferenceSchema = z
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
      .literal('FISCAL_YEAR')
      .default('FISCAL_YEAR')
      .meta({
        description: "A string that specifies the type of reference, defaulting to 'FISCAL_YEAR'.",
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
      'Represents a reference to a fiscal year in the context of the ListAppService API. It is used to specify a particular time point within a fiscal year, including details such as the month, day, and time components.',
    examples: [null],
  })
  .meta({ ref: 'PublicFiscalYearReference' })

export type PublicFiscalYearReference = z.infer<typeof PublicFiscalYearReferenceSchema>

export const PublicYearReferenceSchema = z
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
        description: "A string that indicates the type of reference, which is 'YEAR' by default.",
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
        description:
          "A string indicating the type of reference, which is 'QUARTER' for this component.",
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
        description: "A string indicating the type of reference, which is 'MONTH' by default.",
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
        description: 'An integer representing the number of days for the offset.',
        examples: [null],
      })
      .exactOptional(),
    hours: z
      .int32()
      .meta({
        description: 'An integer representing the number of hours for the offset.',
        examples: [null],
      })
      .exactOptional(),
    milliseconds: z
      .int32()
      .meta({
        description: 'An integer representing the number of milliseconds for the offset.',
        examples: [null],
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({
        description: 'An integer representing the number of minutes for the offset.',
        examples: [null],
      })
      .exactOptional(),
    months: z
      .int32()
      .meta({
        description: 'An integer representing the number of months for the offset.',
        examples: [null],
      })
      .exactOptional(),
    quarters: z
      .int32()
      .meta({
        description: 'An integer representing the number of quarters for the offset.',
        examples: [null],
      })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description: 'An integer representing the number of seconds for the offset.',
        examples: [null],
      })
      .exactOptional(),
    weeks: z
      .int32()
      .meta({
        description: 'An integer representing the number of weeks for the offset.',
        examples: [null],
      })
      .exactOptional(),
    years: z
      .int32()
      .meta({
        description: 'An integer representing the number of years for the offset.',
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
          "A reference point for indexing the time, which can be one of several predefined time references such as 'NOW', 'TODAY', 'WEEK', etc.",
        examples: [null],
      }),
    offset: PublicIndexOffsetSchema.exactOptional(),
    timeType: z
      .literal('INDEXED')
      .default('INDEXED')
      .meta({
        description: "A string representing the type of time point, which is always 'INDEXED'.",
        examples: [null],
      }),
    timezoneSource: z
      .string()
      .meta({
        description: 'A string indicating the source of the timezone information.',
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
          'A string that denotes the property used as the reference for the time operation.',
        examples: [null],
      }),
    referenceType: z
      .string()
      .meta({
        description: 'A string indicating the type of reference used for the property.',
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
        description: 'A string representing the source of the timezone information.',
        examples: [null],
      })
      .exactOptional(),
    zoneId: z
      .string()
      .meta({
        description: 'A string specifying the identifier for the timezone.',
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
      .meta({
        description:
          'A string describing the behavior of the endpoint in the context of the time point operation.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects with no value set in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('TIME_POINT')
      .default('TIME_POINT')
      .meta({
        description: "A string indicating the type of operation, defaulting to 'TIME_POINT'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the time point operation.',
        examples: [null],
      }),
    propertyParser: z
      .string()
      .meta({
        description: 'A string specifying the parser used for the property in the operation.',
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
          'Defines the specific time point for the operation. It can be one of several types, including PublicDatePoint, PublicIndexedTimePoint, or PublicPropertyReferencedTime.',
        examples: [null],
      }),
    type: z
      .string()
      .meta({
        description: 'A string representing the type of the time point operation.',
        examples: [null],
      }),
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
        description: 'A boolean indicating whether to include objects that have no value set.',
        examples: [null],
      }),
    lowerBoundEndpointBehavior: z
      .string()
      .meta({
        description:
          'A string that specifies the behavior of the lower bound endpoint in the time range.',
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
          'An object that defines the lower bound time point of the range. It can be a date point, indexed time point, or property-referenced time.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description: 'A string that specifies the type of operation being performed.',
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string that defines the operator used in the time operation.',
        examples: [null],
      }),
    propertyParser: z
      .string()
      .meta({
        description: 'A string that indicates the property parser used in the operation.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('TIME_RANGED')
      .default('TIME_RANGED')
      .meta({
        description:
          "A string that specifies the type of operation, with a default value of 'TIME_RANGED'.",
        examples: [null],
      }),
    upperBoundEndpointBehavior: z
      .string()
      .meta({
        description:
          'A string that specifies the behavior of the upper bound endpoint in the time range.',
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
          'An object that defines the upper bound time point of the range. It can be a date point, indexed time point, or property-referenced time.',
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

export const PublicAdsTimeFilterSchema = z
  .object({
    filterType: z
      .literal('ADS_TIME')
      .default('ADS_TIME')
      .meta({
        description:
          "A string that indicates the type of filter being applied. The default value is 'ADS_TIME'.",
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
          'An object that defines the criteria for refining the filter based on time attributes. It can be one of several types, such as PublicNumOccurrencesRefineBy, PublicSetOccurrencesRefineBy, or various timestamp refine types.',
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

export const PublicAllPropertyTypesOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the property.',
        examples: [null],
      }),
    operationType: z
      .literal('ALL_PROPERTY')
      .default('ALL_PROPERTY')
      .meta({
        description:
          "A string indicating the type of operation. The default and only valid value is 'ALL_PROPERTY_TYPES'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator to be used in the operation.',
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

export const PublicBoolPropertyOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('BOOL')
      .default('BOOL')
      .meta({
        description: "A string representing the type of operation. The default value is 'BOOLEAN'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string indicating the operator used in the boolean operation.',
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
          'A boolean indicating whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('NUMBER')
      .default('NUMBER')
      .meta({
        description: "A string indicating the type of operation. The default value is 'NUMBER'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the operation.',
        examples: [null],
      }),
    value: z
      .number()
      .meta({
        description: 'A number representing the value used in the operation.',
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
          'A boolean indicating whether objects without a value set for the property should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('STRING')
      .default('STRING')
      .meta({
        description:
          "A string indicating the type of operation, which is always 'STRING' for this component.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string representing the operator to be used in the operation. The specific operators are not detailed in the spec.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description: 'A string representing the value to be used in the operation.',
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
          "A string indicating the type of operation, which is always 'DATETIME' for this component.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the datetime operation.',
        examples: [null],
      }),
    requiresTimeZoneConversion: z
      .boolean()
      .meta({
        description:
          'A boolean specifying whether the datetime operation requires conversion based on time zones.',
        examples: [null],
      }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the timestamp involved in the operation, formatted as an int64.',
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
        description: 'A boolean indicating whether objects with no value set should be included.',
        examples: [null],
      }),
    lowerBound: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the lower bound of the date range, in int64 format.',
        examples: [null],
      }),
    operationType: z
      .literal('RANGED_DATE')
      .default('RANGED_DATE')
      .meta({
        description:
          "A string that specifies the type of operation, with a default value of 'RANGED_DATE'.",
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
        description: 'An integer representing the upper bound of the date range, in int64 format.',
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
        description: 'A string representing the name of the property to compare against.',
        examples: [null],
      }),
    defaultComparisonValue: z
      .string()
      .meta({
        description:
          'An optional value used as a default for comparison if the comparison property is not set.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects without a value set for the property should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('COMPARATIVE_PROPERTY_UPDATED')
      .default('COMPARATIVE_PROPERTY_UPDATED')
      .meta({
        description:
          "A string that specifies the type of operation. The default value is 'COMPARATIVE_PROPERTY_UPDATED'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string that defines the operator used in the comparison.',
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
        description: 'A string specifying the name of the property to be used for comparison.',
        examples: [null],
      }),
    defaultComparisonValue: z
      .string()
      .meta({
        description:
          'A string representing the default value to be used for comparison if no other value is set.',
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
      .literal('COMPARATIVE_DATE')
      .default('COMPARATIVE_DATE')
      .meta({
        description:
          "A string indicating the type of operation. The default value is 'COMPARATIVE_DATE'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used for comparison.',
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
          'A boolean indicating whether to include objects that do not have a value set for the property being operated on.',
        examples: [null],
      }),
    numberOfDays: z
      .int32()
      .meta({
        description: 'An integer specifying the number of days that define the rolling date range.',
        examples: [null],
      }),
    operationType: z
      .literal('ROLLING_DATE_RANGE')
      .default('ROLLING_DATE_RANGE')
      .meta({
        description:
          "A string indicating the type of operation, which is 'ROLLING_DATE_RANGE' by default.",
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
        description:
          'A boolean indicating whether the operation requires conversion based on time zone.',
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
          'A boolean indicating whether to include objects that have no value set for the property.',
        examples: [null],
      }),
    numberOfDays: z
      .int32()
      .meta({
        description:
          'An integer specifying the number of days over which the rolling update operation is applied.',
        examples: [null],
      }),
    operationType: z
      .literal('ROLLING_PROPERTY_UPDATED')
      .default('ROLLING_PROPERTY_UPDATED')
      .meta({
        description:
          "A string indicating the type of operation. The default value is 'ROLLING_PROPERTY_UPDATED'.",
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
          'A boolean indicating whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('ENUMERATION')
      .default('ENUMERATION')
      .meta({
        description: "A string representing the type of operation, defaulting to 'ENUMERATION'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string indicating the operator used in the operation.',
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

export const PublicRangedNumberPropertyOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that do not have a value set.',
        examples: [null],
      }),
    lowerBound: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the lower bound of the range.',
        examples: [null],
      }),
    operationType: z
      .literal('NUMBER_RANGED')
      .default('NUMBER_RANGED')
      .meta({
        description:
          "A string that specifies the type of operation. The default value is 'RANGED_NUMBER'.",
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
        description: 'An integer representing the upper bound of the range.',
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
          'A boolean indicating whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('MULTISTRING')
      .default('MULTISTRING')
      .meta({
        description:
          "A string indicating the type of operation, which is 'MULTISTRING' by default.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used for the operation.',
        examples: [null],
      }),
    values: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings representing the values to be used in the operation.',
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
        description: 'An integer representing the day involved in the date operation.',
        examples: [null],
      }),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects without a set value should be included in the operation.',
        examples: [null],
      }),
    month: z
      .string()
      .meta({
        description: 'A string representing the month involved in the date operation.',
        examples: [null],
      }),
    operationType: z
      .literal('DATE')
      .default('DATE')
      .meta({
        description: "A string indicating the type of operation, which is always 'DATE'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the date operation.',
        examples: [null],
      }),
    year: z
      .int32()
      .meta({
        description: 'An integer representing the year involved in the date operation.',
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
          "A string indicating the start month of the fiscal year. Valid values include 'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', and 'DECEMBER'.",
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
      .literal('CALENDAR_DATE')
      .default('CALENDAR_DATE')
      .meta({
        description: "A string indicating the type of operation, which is always 'CALENDAR_DATE'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the operation.',
        examples: [null],
      }),
    timeUnit: z
      .string()
      .meta({
        description: 'A string specifying the unit of time for the operation.',
        examples: [null],
      }),
    timeUnitCount: z
      .int32()
      .meta({
        description: 'An integer specifying the count of the time units for the operation.',
        examples: [null],
      })
      .exactOptional(),
    useFiscalYear: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the fiscal year should be used.',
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
          'The default value to be used for comparison if the property value is not set, represented as a string.',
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
      .literal('COMPARATIVE_STRING')
      .default('COMPARATIVE_STRING')
      .meta({
        description:
          "A string indicating the type of operation, which is 'COMPARATIVE_STRING' by default.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'The operator used for the comparison operation. It is a string value.',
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
        description: "A string indicating the type of filter. The default value is 'PROPERTY'.",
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
          'Defines the operation to be performed on the property. This can be one of several operation types, such as boolean, number, string, date, and more, each with its own specific behavior.',
        examples: [null],
      }),
    property: z
      .string()
      .meta({
        description: 'A string representing the name of the property to be filtered.',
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
        description: 'A string that specifies the category of the association.',
        examples: [null],
      }),
    associationTypeId: z
      .int32()
      .meta({
        description: 'An integer that identifies the type of association.',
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
          'An object that defines the criteria for refining the filter. It can be one of several types, such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
        examples: [null],
      }),
    filterType: z
      .literal('ASSOCIATION')
      .default('ASSOCIATION')
      .meta({
        description:
          "A string that specifies the type of filter. The default value is 'ASSOCIATION'.",
        examples: [null],
      }),
    listId: z
      .string()
      .meta({
        description: 'A string that identifies the list to which the filter is applied.',
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string that represents the operator used in the filter.',
        examples: [null],
      }),
    toObjectType: z
      .string()
      .meta({
        description:
          'A string that specifies the type of the object to which the association is made.',
        examples: [null],
      })
      .exactOptional(),
    toObjectTypeId: z
      .string()
      .meta({
        description:
          'A string that specifies the type ID of the object to which the association is made.',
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
          'An optional refinement criterion that can be one of several predefined schemas, used to further refine the filter results.',
        examples: [null],
      })
      .exactOptional(),
    enableTracking: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether tracking is enabled for this filter.',
        examples: [null],
      })
      .exactOptional(),
    filterType: z
      .literal('PAGE_VIEW')
      .default('PAGE_VIEW')
      .meta({
        description: "A string representing the type of filter. Default value is 'PAGE_VIEW'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the filter.',
        examples: [null],
      }),
    pageUrl: z
      .string()
      .meta({
        description: 'A string representing the URL of the page to be filtered.',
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
          'An optional refinement criterion that can be one of several predefined schemas, used to prune the filter results.',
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
          'An optional refinement criterion that can be one of several types, including occurrences and timestamp comparisons.',
        examples: [null],
      })
      .exactOptional(),
    ctaName: z
      .string()
      .meta({
        description: 'A string representing the name of the Call-To-Action being filtered.',
        examples: [null],
      }),
    filterType: z
      .literal('CTA')
      .default('CTA')
      .meta({
        description: "A string that specifies the type of filter, defaulting to 'CTA'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string that defines the operation to be applied in the filter.',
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
          'An optional refinement criterion used to narrow down data, similar to coalescingRefineBy, with options like occurrences and timestamp comparisons.',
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
          'An optional refinement criterion that can be one of several types, such as occurrences or timestamp comparisons, to further refine the filter results.',
        examples: [null],
      })
      .exactOptional(),
    eventId: z
      .string()
      .meta({
        description: 'A string that uniquely identifies the event to be filtered.',
        examples: [null],
      }),
    filterType: z
      .literal('EVENT')
      .default('EVENT')
      .meta({
        description:
          "A string indicating the type of filter, which is always 'EVENT' for this component.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operation or condition applied in the filter.',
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
          'An optional refinement criterion similar to coalescingRefineBy, used to prune the filter results based on specific conditions.',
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
          'An object used to refine the filter by coalescing criteria. It can be one of several types, such as occurrences or timestamp-based refinements.',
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
          "A string that specifies the operation to apply, with valid values being 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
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
          'An object used to refine the filter by pruning criteria. It can be one of several types, such as occurrences or timestamp-based refinements.',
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
          'Criteria used to refine the filter by coalescing, which can include various timestamp operations.',
        examples: [null],
      })
      .exactOptional(),
    filterType: z
      .literal('FORM_SUBMISSION_ON_PAGE')
      .default('FORM_SUBMISSION_ON_PAGE')
      .meta({
        description: "The type of filter being applied. Defaults to 'FORM_SUBMISSION_ON_PAGE'.",
        examples: [null],
      }),
    formId: z
      .string()
      .meta({ description: 'The unique identifier of the form being filtered.', examples: [null] })
      .exactOptional(),
    operator: z
      .enum(['FILLED_OUT', 'NOT_FILLED_OUT'])
      .meta({
        description:
          "The operation to apply, which can be either 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
        examples: [null],
      }),
    pageId: z
      .string()
      .meta({
        description:
          'The unique identifier of the page where the form submission is being filtered.',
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
          'Criteria used to refine the filter by pruning, which can include various timestamp operations.',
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
          'An object that defines the operation to be performed on the specified property. This operation can be one of several types, such as boolean, number, string, or date operations, among others.',
        examples: [null],
      }),
    property: z
      .string()
      .meta({
        description:
          'A string representing the specific property of the event that the filter is targeting.',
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
          'A string that uniquely identifies the type of event to be filtered. This property is used to specify which event type the filter applies to.',
        examples: [null],
      }),
    filterLines: z
      .array(PublicEventFilterMetadataSchema)
      .meta({
        description:
          'An array of filter lines that contain the metadata for the event filter. Each item in the array is a detailed specification of the criteria used to filter events.',
        examples: [null],
      }),
    filterType: z
      .literal('INTEGRATION_EVENT')
      .default('INTEGRATION_EVENT')
      .meta({
        description:
          'A string representing the type of filter. It is a required field and typically has a default value specific to the filter type.',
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
          'An array of strings indicating the statuses that are accepted for the filter.',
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
      .meta({ description: 'A string representing the type of subscription.', examples: [null] })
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
          'An array of strings representing the accepted opt-in states for the subscription.',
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
          "A string that indicates the type of filter. The default value is 'COMMUNICATION_SUBSCRIPTION'.",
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
      .meta({ description: 'A string indicating the type of subscription.', examples: [null] }),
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
          "A string that specifies the type of filter being used. The default value is 'SURVEY_MONKEY', indicating that this filter is for SurveyMonkey data.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string that defines the operation or condition to apply when filtering the survey data.',
        examples: [null],
      }),
    surveyId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the SurveyMonkey survey to be filtered.',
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
        description: "A string indicating the type of filter. Defaults to 'SURVEY_MONKEY_VALUE'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string that specifies the operator used in the filter, determining how the survey data is evaluated against the filter criteria.',
        examples: [null],
      }),
    surveyAnswerColId: z
      .string()
      .meta({
        description:
          'A string representing the column identifier of the survey answer, used for filtering specific responses.',
        examples: [null],
      })
      .exactOptional(),
    surveyAnswerRowId: z
      .string()
      .meta({
        description:
          'A string representing the row identifier of the survey answer, used for filtering specific responses.',
        examples: [null],
      })
      .exactOptional(),
    surveyId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the SurveyMonkey survey.',
        examples: [null],
      }),
    surveyQuestion: z
      .string()
      .meta({
        description: 'A string specifying the question within the survey to filter responses by.',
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
          'An object that defines the operation for comparing survey answer values. It can be one of several types, such as number, string, or date operations.',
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
        description: "A string that specifies the type of filter. The default value is 'WEBINAR'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the filter.',
        examples: [null],
      }),
    webinarId: z
      .string()
      .meta({
        description: 'A string that uniquely identifies the webinar to be filtered.',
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
        description: 'A string that identifies the application associated with the email event.',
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
        description:
          "A string that specifies the type of filter. The default value is 'EMAIL_EVENT'.",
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
          "A string that defines the operation or event type for filtering. Valid values include 'LINK_CLICKED', 'MARKED_SPAM', 'OPENED', 'OPENED_BUT_LINK_NOT_CLICKED', 'OPENED_BUT_NOT_REPLIED', 'REPLIED', 'UNSUBSCRIBED', 'BOUNCED', 'RECEIVED', 'RECEIVED_BUT_NOT_OPENED', 'SENT', 'SENT_BUT_LINK_NOT_CLICKED', and 'SENT_BUT_NOT_RECEIVED'.",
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
          "An object that specifies additional criteria for refining the filter, which can be one of several types such as 'PublicNumOccurrencesRefineBy', 'PublicSetOccurrencesRefineBy', 'PublicRelativeComparativeTimestampRefineBy', 'PublicRelativeRangedTimestampRefineBy', 'PublicAbsoluteComparativeTimestampRefineBy', 'PublicAbsoluteRangedTimestampRefineBy', 'PublicAllHistoryRefineBy', 'PublicTimePointOperation', or 'PublicRangedTimeOperation'.",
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
          "A string indicating the type of filter, which is 'PRIVACY' for this component.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string specifying the operator to be used in conjunction with the privacyName for filtering.',
        examples: [null],
      }),
    privacyName: z
      .string()
      .meta({
        description:
          'A string representing the name of the privacy setting to be used in the filter.',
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

export const PublicInListFilterMetadataSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for the list. It is a string that specifies which list the filter is associated with.',
        examples: [null],
      }),
    inListType: z
      .string()
      .meta({
        description:
          'A string representing the type of list used in the filter. This property defines the context or category of the list being referenced.',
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
        description:
          "A string that specifies the type of filter being applied. The default value is 'IN_LIST'.",
        examples: [null],
      }),
    listId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the list to be used in the filter.',
        examples: [null],
      }),
    metadata: PublicInListFilterMetadataSchema.exactOptional(),
    operator: z
      .string()
      .meta({
        description: 'A string that defines the operator used in the filter.',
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
          'An object that specifies refinement criteria for coalescing events. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
        examples: [null],
      })
      .exactOptional(),
    eventTypeId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier for the event type.',
        examples: [null],
      })
      .exactOptional(),
    filterLines: z
      .array(PublicEventFilterMetadataSchema)
      .meta({
        description:
          'An array of objects, each conforming to the PublicEventFilterMetadata schema, representing the individual filter lines that make up the unified events filter.',
        examples: [null],
      }),
    filterType: z
      .literal('UNIFIED_EVENTS')
      .default('UNIFIED_EVENTS')
      .meta({
        description:
          "A string indicating the type of filter. The default value is 'UNIFIED_EVENTS'.",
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
          'An object that specifies refinement criteria for pruning events. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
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
        description:
          "A string indicating the type of filter. It defaults to 'CONSTANT' and must be one of the predefined filter types.",
        examples: [null],
      }),
    shouldAccept: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the filter should accept the criteria it evaluates.',
        examples: [null],
      }),
    source: z
      .string()
      .meta({
        description:
          'A string representing the origin or context from which the filter is applied.',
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
        description: 'A string representing the logical operator used in the filter branch.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('AND')
      .default('AND')
      .meta({
        description: "A string indicating the type of filter branch. Defaults to 'AND'.",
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
          "An array of nested filter branches, which can include 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION' filter branches.",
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
          'An array of filters that are applied within this branch. These can include various types of filters such as property filters, event filters, and subscription filters.',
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
        description: 'A string representing the operator used in the filter branch.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('OR')
      .default('OR')
      .meta({
        description: "A string that specifies the type of filter branch, which is 'OR' by default.",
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
          "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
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
          "An array of filters that can include different types of filters such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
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
        description: 'A string representing the operator used to combine the filter branches.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('NOT_ALL')
      .default('NOT_ALL')
      .meta({
        description:
          "A string indicating the type of filter branch, which is 'NOT_ALL' for this component.",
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
          "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', etc.",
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
          'An array of filters that can include various types of filters such as property filters, association filters, and more.',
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
        description: 'A string representing the logical operator used within the filter branch.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('NOT_ANY')
      .default('NOT_ANY')
      .meta({
        description:
          "A string indicating the type of filter branch, which is 'NOT_ANY' for this component.",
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
          "An array of nested filter branches, each of which can be of various types including 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION'.",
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
          'An array of filters that can include different types such as property filters, association filters, and various analytics filters.',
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
        description: 'A string representing the operator used within the filter branch.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('RESTRICTED')
      .default('RESTRICTED')
      .meta({
        description: "A string indicating the type of the filter branch. Defaults to 'RESTRICTED'.",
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
          "An array of nested filter branches. Each item can be one of several types, including 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', or 'PublicAssociationFilterBranch'.",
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
          "An array of filters applied within this branch. Each filter can be one of several types, such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', or 'PublicConstantFilter'.",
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
            'An optional refinement criterion that allows for additional filtering based on coalescing logic. This can be one of several predefined refinement schemas.',
          examples: [null],
        })
        .exactOptional(),
      eventTypeId: z
        .string()
        .meta({
          description:
            'A string representing the unique identifier for the event type that this filter branch is targeting.',
          examples: [null],
        }),
      filterBranchOperator: z
        .string()
        .meta({
          description:
            'A string that specifies the operator used to combine multiple filter branches within this component.',
          examples: [null],
        }),
      filterBranchType: z
        .literal('UNIFIED_EVENTS')
        .default('UNIFIED_EVENTS')
        .meta({
          description:
            "A string indicating the type of filter branch, which is 'UNIFIED_EVENTS' for this component.",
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
            'An array of nested filter branches, each of which can be a complex filter structure involving various logical operators.',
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
            'An array of filters that apply specific conditions to the unified events. Each filter can be one of several types, such as property filters or event analytics filters.',
          examples: [null],
        }),
      operator: z
        .enum(['HAS_COMPLETED', 'HAS_NOT_COMPLETED'])
        .meta({
          description:
            "A string that specifies the logical operator for the filter branch, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
            'An optional refinement criterion that allows for additional filtering based on pruning logic. This can be one of several predefined refinement schemas.',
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
        description: 'An integer representing the ID of the association type.',
        examples: [null],
      }),
    filterBranchOperator: z
      .string()
      .meta({
        description: 'A string representing the operator used to combine the filter branches.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('ASSOCIATION')
      .default('ASSOCIATION')
      .meta({
        description:
          "A string indicating the type of filter branch, which is 'ASSOCIATION' by default.",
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
          'An array of filter branches that can include various types of branches such as OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, and ASSOCIATION.',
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
          'An array of filters that can include different types of filters such as property filters, association filters, and various analytics filters.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description: 'A string representing the ID of the object type involved in the association.',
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

export const PublicApprovalStageRuleSchema = z
  .object({
    approvalComment: z
      .string()
      .meta({
        description:
          'A string that allows for an optional comment or note regarding the approval process.',
        examples: [null],
      })
      .exactOptional(),
    approvalMode: z
      .enum(['ALL', 'ANY'])
      .meta({
        description:
          "Specifies the mode of approval required. It can be either 'ALL', meaning all approvers must approve, or 'ANY', meaning any one approver can approve. It is a string.",
        examples: [null],
      }),
    approverUserIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of user IDs representing the users who are designated as approvers for this stage. Each user ID is a string.',
        examples: [null],
      }),
    conditionalApprovalFilterBranch: z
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
          'Defines the conditions under which the approval is required. It can be one of several filter branch types, such as PublicOrFilterBranch or PublicAndFilterBranch, which determine the logical conditions for approval.',
        examples: [null],
      })
      .exactOptional(),
    pipelineStageId: z
      .string()
      .meta({
        description:
          'The unique identifier for the pipeline stage that this approval rule applies to. It is a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicApprovalStageRule' })

export type PublicApprovalStageRule = z.infer<typeof PublicApprovalStageRuleSchema>

export const PublicApprovalStageRuleRequestSchema = z
  .object({
    approvalComment: z
      .string()
      .meta({
        description: 'A string that allows an optional comment to be added to the approval rule.',
        examples: [null],
      })
      .exactOptional(),
    approvalMode: z
      .enum(['ALL', 'ANY'])
      .meta({
        description:
          "Specifies the mode of approval required. It can be either 'ALL', meaning all specified users must approve, or 'ANY', meaning any one of the specified users can approve.",
        examples: [null],
      }),
    approverUserIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of user IDs representing the users who are authorized to approve the stage transition. Each ID is a string.',
        examples: [null],
      }),
    conditionalApprovalFilterBranch: z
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
          'Defines conditional logic for the approval process using a filter branch. It can be one of several types, such as PublicOrFilterBranch or PublicAndFilterBranch, to specify complex approval conditions.',
        examples: [null],
      })
      .exactOptional(),
    pipelineStageId: z
      .string()
      .meta({
        description:
          'The unique identifier for the pipeline stage that the approval rule applies to. It is a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicApprovalStageRuleRequest' })

export type PublicApprovalStageRuleRequest = z.infer<typeof PublicApprovalStageRuleRequestSchema>

export const PublicCreateApprovalRequestSchema = z
  .object({
    objectId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier of the object for which the approval request is being created. It is an integer formatted as int64.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicCreateApprovalRequest' })

export type PublicCreateApprovalRequest = z.infer<typeof PublicCreateApprovalRequestSchema>

export const PublicSequenceValidationRuleSchema = z
  .object({
    enabledForAllStages: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the validation rule is enabled for all stages in the pipeline.',
        examples: [null],
      }),
    pipelineStageIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the specific pipeline stage IDs for which the validation rule is applicable.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicSequenceValidationRule' })

export type PublicSequenceValidationRule = z.infer<typeof PublicSequenceValidationRuleSchema>

export const PublicObjectCreationRuleSchema = z
  .object({
    pipelineStageIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of pipeline stages where objects can be created.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicObjectCreationRule' })

export type PublicObjectCreationRule = z.infer<typeof PublicObjectCreationRuleSchema>

export const PublicGovernanceValidationRulesSchema = z
  .object({
    noBackwardsMovementRule: PublicSequenceValidationRuleSchema,
    noSkippingStagesRule: PublicSequenceValidationRuleSchema,
    objectCreationRule: PublicObjectCreationRuleSchema,
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicGovernanceValidationRules' })

export type PublicGovernanceValidationRules = z.infer<typeof PublicGovernanceValidationRulesSchema>

export const PublicObjectApprovalStatusSchema = z
  .object({
    approvalId: z
      .string()
      .meta({
        description:
          'The unique identifier for the approval process instance associated with this object.',
        examples: [null],
      })
      .exactOptional(),
    approvalStatus: z
      .enum(['APPROVED', 'NO_APPROVAL_NEEDED', 'NOT_APPLICABLE', 'PENDING', 'REJECTED'])
      .meta({
        description:
          'The current approval status of the object. This indicates whether the object is approved, pending approval, or rejected.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when this approval status record was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this approval status object.',
        examples: [null],
      }),
    objectId: z
      .string()
      .meta({
        description: 'The unique identifier of the object whose approval status is being tracked.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'The type identifier of the object, indicating what kind of object is being approved.',
        examples: [null],
      }),
    pipelineId: z
      .string()
      .meta({
        description: 'The unique identifier of the pipeline in which the object is located.',
        examples: [null],
      }),
    pipelineStageId: z
      .string()
      .meta({
        description:
          'The unique identifier of the pipeline stage where the object currently resides.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when this approval status record was last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicObjectApprovalStatus' })

export type PublicObjectApprovalStatus = z.infer<typeof PublicObjectApprovalStatusSchema>

export const PublicPipelineRulesSchema = z
  .object({
    approvalStage: PublicApprovalStageRuleSchema.exactOptional(),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the pipeline rule was created.',
        examples: [null],
      }),
    governanceValidationRules: PublicGovernanceValidationRulesSchema,
    id: z
      .string()
      .meta({ description: 'The unique identifier for the pipeline rule.', examples: [null] }),
    objectTypeId: z
      .string()
      .meta({
        description: 'The identifier for the type of object the pipeline rule is associated with.',
        examples: [null],
      }),
    pipelineId: z
      .string()
      .meta({
        description: 'The unique identifier for the pipeline to which the rule applies.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the pipeline rule was last updated.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicPipelineRules' })

export type PublicPipelineRules = z.infer<typeof PublicPipelineRulesSchema>

export const PublicPipelineRulesPatchRequestSchema = z
  .object({
    approvalStage: z
      .object({})
      .meta({
        description:
          'A rule that defines the approval process for a specific pipeline stage. It is defined using the PublicApprovalStageRuleRequest schema.',
        examples: [null],
      })
      .exactOptional(),
    noBackwardsMovementRule: z
      .object({})
      .meta({
        description:
          'A rule that prevents moving backwards in the pipeline stages. It is defined using the PublicSequenceValidationRule schema.',
        examples: [null],
      })
      .exactOptional(),
    noSkippingStagesRule: z
      .object({})
      .meta({
        description:
          'A rule that prevents skipping stages in the pipeline. It is defined using the PublicSequenceValidationRule schema.',
        examples: [null],
      })
      .exactOptional(),
    objectCreationRule: z
      .object({})
      .meta({
        description:
          'A rule that specifies conditions for object creation within the pipeline. It is defined using the PublicObjectCreationRule schema.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicPipelineRulesPatchRequest' })

export type PublicPipelineRulesPatchRequest = z.infer<typeof PublicPipelineRulesPatchRequestSchema>

export const PublicPipelineRulesUpdateRequestSchema = z
  .object({
    approvalStage: PublicApprovalStageRuleRequestSchema.exactOptional(),
    governanceValidationRules: PublicGovernanceValidationRulesSchema,
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicPipelineRulesUpdateRequest' })

export type PublicPipelineRulesUpdateRequest = z.infer<
  typeof PublicPipelineRulesUpdateRequestSchema
>

export const PublicStagePermissionSchema = z
  .object({
    label: z
      .string()
      .meta({
        description:
          "A descriptive label for the stage, used for display purposes. It is a string that helps identify the stage's purpose or function.",
        examples: [null],
      }),
    permissionMode: z
      .enum(['OPEN', 'RESTRICTED'])
      .meta({
        description:
          "Defines the mode of permission for the stage. It is a string that can be either 'OPEN' or 'RESTRICTED', indicating whether the stage is accessible to all users or restricted to certain users or teams.",
        examples: [null],
      }),
    pipelineStageId: z
      .string()
      .meta({
        description:
          'The unique identifier for the pipeline stage. It is a string that distinguishes this stage from others within the pipeline.',
        examples: [null],
      }),
    superAdmin: z
      .boolean()
      .meta({
        description:
          'A boolean value indicating whether super administrators have access to this stage. If true, super admins can access the stage regardless of other permissions.',
        examples: [null],
      }),
    teamIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of teams that have access to this stage. This property is used to specify which teams are allowed to interact with the stage.',
        examples: [null],
      }),
    userIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of individual users who have access to this stage. This property allows for specifying user-level access control.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicStagePermission' })

export type PublicStagePermission = z.infer<typeof PublicStagePermissionSchema>

export const PublicPipelineStagePermissionsSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when these permissions were created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for this set of pipeline stage permissions.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description: 'The identifier for the type of object associated with these permissions.',
        examples: [null],
      }),
    pipelineId: z
      .string()
      .meta({
        description:
          'The unique identifier for the pipeline to which these stage permissions apply.',
        examples: [null],
      }),
    stages: z
      .array(PublicStagePermissionSchema)
      .meta({
        description:
          'An array of stage permissions, each defining access rules for a specific stage within the pipeline.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when these permissions were last updated, in ISO 8601 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicPipelineStagePermissions' })

export type PublicPipelineStagePermissions = z.infer<typeof PublicPipelineStagePermissionsSchema>

export const PublicStagePermissionRequestSchema = z
  .object({
    permissionMode: z
      .enum(['OPEN', 'RESTRICTED'])
      .meta({
        description:
          "The mode of permission for the stage. It is a string that can be either 'OPEN' or 'RESTRICTED', indicating the level of access allowed.",
        examples: [null],
      }),
    pipelineStageId: z
      .string()
      .meta({
        description:
          'The unique identifier for the pipeline stage. It is a string that specifies which stage the permissions apply to.',
        examples: [null],
      }),
    superAdmin: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether super admin users have permission to edit the stage.',
        examples: [null],
      }),
    teamIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of teams that have permission to edit the stage.',
        examples: [null],
      }),
    userIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of individual users who have permission to edit the stage.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicStagePermissionRequest' })

export type PublicStagePermissionRequest = z.infer<typeof PublicStagePermissionRequestSchema>

export const PublicPipelineStagePermissionsUpdateRequestSchema = z
  .object({
    stages: z
      .array(PublicStagePermissionRequestSchema)
      .meta({
        description:
          'An array of stage permission requests, each defined by the PublicStagePermissionRequest schema. This property specifies the permissions to be updated for each stage in the pipeline.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })
  .meta({ ref: 'PublicPipelineStagePermissionsUpdateRequest' })

export type PublicPipelineStagePermissionsUpdateRequest = z.infer<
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
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
