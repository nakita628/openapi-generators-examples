import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
        'Context about the error condition, represented as an object with additional properties. Each property is an array of strings providing further details.',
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
      'A human readable message describing the error along with remediation steps where appropriate. It is a required string property.',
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
    description: 'A string representing the general category of the error.',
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
        'An object containing additional context about the error condition, with properties as arrays of strings.',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A string that uniquely identifies the request for tracking and debugging purposes.',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description:
        'An array of ErrorDetail objects that provide detailed information about each error encountered.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An object containing related links, where each key is a string and the value is a string representing a URL.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description: 'A string containing a human-readable message describing the error.',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string providing more specific details about the error category.',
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

export const PublicAbsoluteComparativeTimestampRefineBySchema = Schema.Struct({
  comparison: Schema.String.annotate({
    description: 'A string representing the type of comparison to be made with the timestamp.',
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
        'An integer representing the specific point in time to be used for the comparison, formatted as a Unix timestamp in milliseconds.',
      jsonSchemaExamples: [null],
    }),
  type: Schema.Literal('ABSOLUTE_COMPARATIVE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ABSOLUTE_COMPARATIVE')))
    .annotate({
      description: "A string indicating the type of refinement, which is 'ABSOLUTE_COMPARATIVE'.",
      jsonSchemaExamples: [null],
    }),
})
  .annotate({
    description:
      "The PublicAbsoluteComparativeTimestampRefineBy component is used to refine timestamp-based filters in HubSpot's ListAppService API. It specifies an absolute timestamp and a comparison type to filter data based on specific time criteria.",
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicAbsoluteComparativeTimestampRefineBy' })

export type PublicAbsoluteComparativeTimestampRefineBy = Schema.Schema.Type<
  typeof PublicAbsoluteComparativeTimestampRefineBySchema
>

export const PublicAbsoluteRangedTimestampRefineBySchema = Schema.Struct({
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
        'An integer representing the lower bound of the timestamp range, specified as a Unix timestamp in milliseconds.',
      jsonSchemaExamples: [null],
    }),
  rangeType: Schema.String.annotate({
    description: 'A string representing the type of range being defined.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('ABSOLUTE_RANGED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ABSOLUTE_RANGED')))
    .annotate({
      description:
        "A string that specifies the type of refine by operation. The default value is 'ABSOLUTE_RANGED'.",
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
        'An integer representing the upper bound of the timestamp range, specified as a Unix timestamp in milliseconds.',
      jsonSchemaExamples: [null],
    }),
})
  .annotate({
    description:
      'The PublicAbsoluteRangedTimestampRefineBy component is used to define a filter based on an absolute time range. It specifies a fixed lower and upper timestamp to refine results in API requests, particularly for filtering data within a specific time period.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicAbsoluteRangedTimestampRefineBy' })

export type PublicAbsoluteRangedTimestampRefineBy = Schema.Schema.Type<
  typeof PublicAbsoluteRangedTimestampRefineBySchema
>

export const PublicAdsSearchFilterSchema = Schema.Struct({
  adNetwork: Schema.String.annotate({
    description: 'A string identifying the ad network where the search is performed.',
    jsonSchemaExamples: [null],
  }),
  entityType: Schema.String.annotate({
    description: 'A string representing the type of entity being filtered.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('ADS_SEARCH')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ADS_SEARCH')))
    .annotate({
      description:
        "A string indicating the type of filter being applied. Default value is 'ADS_SEARCH'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string that specifies the operation or condition applied to the filter.',
    jsonSchemaExamples: [null],
  }),
  searchTermType: Schema.String.annotate({
    description: 'A string specifying the type of search term used in the filter.',
    jsonSchemaExamples: [null],
  }),
  searchTerms: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings containing the terms used to search within the ad network.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'The PublicAdsSearchFilter component is used to define filters for searching advertisements within the HubSpot API. It specifies the criteria for filtering ads based on various parameters such as filter type, entity type, search term type, and more.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicAdsSearchFilter' })

export type PublicAdsSearchFilter = Schema.Schema.Type<typeof PublicAdsSearchFilterSchema>

export const PublicNumOccurrencesRefineBySchema = Schema.Struct({
  maxOccurrences: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer specifying the maximum number of occurrences allowed.',
      jsonSchemaExamples: [null],
    }),
  ),
  minOccurrences: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer specifying the minimum number of occurrences required.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('NUM_OCCURRENCES')
    .pipe(Schema.withDecodingDefault(Effect.succeed('NUM_OCCURRENCES')))
    .annotate({
      description: "A string indicating the type of refinement, which is 'NUM_OCCURRENCES'.",
      jsonSchemaExamples: [null],
    }),
})
  .annotate({
    description:
      'Represents a refinement criterion based on the number of occurrences, used in filtering operations within the ListAppService API. This component is typically used to specify the minimum and maximum number of times an event or condition should occur.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicNumOccurrencesRefineBy' })

export type PublicNumOccurrencesRefineBy = Schema.Schema.Type<
  typeof PublicNumOccurrencesRefineBySchema
>

export const PublicSetOccurrencesRefineBySchema = Schema.Struct({
  setType: Schema.String.annotate({
    description: 'A string that specifies the set type for the occurrences refinement.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('SET_OCCURRENCES')
    .pipe(Schema.withDecodingDefault(Effect.succeed('SET_OCCURRENCES')))
    .annotate({
      description:
        "A string representing the type of refinement. The default value is 'SET_OCCURRENCES'.",
      jsonSchemaExamples: [null],
    }),
})
  .annotate({
    description:
      'Represents a refinement criterion for filtering based on a set number of occurrences. This component is used within filter operations to specify how occurrences should be refined.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicSetOccurrencesRefineBy' })

export type PublicSetOccurrencesRefineBy = Schema.Schema.Type<
  typeof PublicSetOccurrencesRefineBySchema
>

export const PublicTimeOffsetSchema = Schema.Struct({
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
      description: 'An integer specifying the amount of time units for the offset.',
      jsonSchemaExamples: [null],
    }),
  offsetDirection: Schema.String.annotate({
    description:
      "A string indicating the direction of the time offset. Valid values are 'BEFORE' and 'AFTER'.",
    jsonSchemaExamples: [null],
  }),
  timeUnit: Schema.String.annotate({
    description:
      "A string representing the unit of time for the offset, such as 'DAYS', 'HOURS', 'MINUTES', etc.",
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'The PublicTimeOffset component represents a time offset used in various operations within the API. It is used to specify a direction, unit, and amount of time to offset, typically in contexts where relative time calculations are needed.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicTimeOffset' })

export type PublicTimeOffset = Schema.Schema.Type<typeof PublicTimeOffsetSchema>

export const PublicRelativeComparativeTimestampRefineBySchema = Schema.Struct({
  comparison: Schema.String.annotate({
    description: 'A string representing the comparison operation to be performed.',
    jsonSchemaExamples: [null],
  }),
  timeOffset: PublicTimeOffsetSchema,
  type: Schema.Literal('RELATIVE_COMPARATIVE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('RELATIVE_COMPARATIVE')))
    .annotate({
      description: "A string indicating the type of refinement, which is 'RELATIVE_COMPARATIVE'.",
      jsonSchemaExamples: [null],
    }),
})
  .annotate({
    description:
      'Represents a refinement criterion for timestamp-based filters in a relative comparative manner. This component is used to specify conditions for filtering data based on relative time comparisons.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicRelativeComparativeTimestampRefineBy' })

export type PublicRelativeComparativeTimestampRefineBy = Schema.Schema.Type<
  typeof PublicRelativeComparativeTimestampRefineBySchema
>

export const PublicRelativeRangedTimestampRefineBySchema = Schema.Struct({
  lowerBoundOffset: PublicTimeOffsetSchema,
  rangeType: Schema.String.annotate({
    description: 'A string indicating the type of range being used for the timestamp refinement.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('RELATIVE_RANGED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('RELATIVE_RANGED')))
    .annotate({
      description:
        "A string that specifies the type of the refine by operation, which is 'RELATIVE_RANGED'.",
      jsonSchemaExamples: [null],
    }),
  upperBoundOffset: PublicTimeOffsetSchema,
})
  .annotate({
    description:
      'Represents a refinement filter for timestamp-based criteria within a relative range. It is used in scenarios where filtering by a time range relative to the current time is necessary.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicRelativeRangedTimestampRefineBy' })

export type PublicRelativeRangedTimestampRefineBy = Schema.Schema.Type<
  typeof PublicRelativeRangedTimestampRefineBySchema
>

export const PublicAllHistoryRefineBySchema = Schema.Struct({
  type: Schema.Literal('ALL_HISTORY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ALL_HISTORY')))
    .annotate({
      description:
        "A string representing the type of refinement. The default and only valid value is 'ALL_HISTORY'.",
      jsonSchemaExamples: [null],
    }),
})
  .annotate({
    description:
      'The PublicAllHistoryRefineBy component is used to specify a refinement criterion that considers all historical data. It is typically used within filter operations to ensure that all past occurrences are taken into account.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicAllHistoryRefineBy' })

export type PublicAllHistoryRefineBy = Schema.Schema.Type<typeof PublicAllHistoryRefineBySchema>

export const PublicDatePointSchema = Schema.Struct({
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
      description: 'A string indicating the type of time representation.',
      jsonSchemaExamples: [null],
    }),
  timezoneSource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string specifying the source of the timezone information.',
      jsonSchemaExamples: [null],
    }),
  ),
  year: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the year component of the date.',
    jsonSchemaExamples: [null],
  }),
  zoneId: Schema.String.annotate({
    description: 'A string representing the identifier for the timezone.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'The PublicDatePoint component represents a specific point in time, defined by various time-related properties. It is used within the API to specify or reference exact dates and times, potentially for operations that require precise time points.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicDatePoint' })

export type PublicDatePoint = Schema.Schema.Type<typeof PublicDatePointSchema>

export const PublicNowReferenceSchema = Schema.Struct({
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
        "A string that indicates the type of reference, which is always 'NOW' for this component.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second of the current time.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'The PublicNowReference component represents a reference to the current time, used within the API to specify or manipulate time-related data. It is utilized in scenarios where the current time is needed as a reference point, such as in time-based operations or calculations.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicNowReference' })

export type PublicNowReference = Schema.Schema.Type<typeof PublicNowReferenceSchema>

export const PublicTodayReferenceSchema = Schema.Struct({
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
      description: "A string indicating the type of reference, which is 'TODAY' by default.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second within the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      "Represents a reference to the current day, used in time-related operations within the API. This component is typically utilized when specifying or manipulating time points relative to today's date.",
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicTodayReference' })

export type PublicTodayReference = Schema.Schema.Type<typeof PublicTodayReferenceSchema>

export const PublicWeekReferenceSchema = Schema.Struct({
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
      "A string representing the day of the week. Valid values include 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'.",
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
  .annotate({
    description:
      'Represents a reference to a specific week, including detailed time components. This component is used to specify a particular week and time within that week in various API operations.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicWeekReference' })

export type PublicWeekReference = Schema.Schema.Type<typeof PublicWeekReferenceSchema>

export const PublicFiscalQuarterReferenceSchema = Schema.Struct({
  day: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the day of the month within the fiscal quarter.',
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
        "A string indicating the type of reference, which is 'FISCAL_QUARTER' by default.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second within the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Represents a reference to a specific fiscal quarter, including details such as the time and date components. This component is used to specify or interpret a point in time within a fiscal quarter context.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicFiscalQuarterReference' })

export type PublicFiscalQuarterReference = Schema.Schema.Type<
  typeof PublicFiscalQuarterReferenceSchema
>

export const PublicFiscalYearReferenceSchema = Schema.Struct({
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
  referenceType: Schema.Literal('FISCAL_YEAR')
    .pipe(Schema.withDecodingDefault(Effect.succeed('FISCAL_YEAR')))
    .annotate({
      description: "A string that specifies the type of reference, defaulting to 'FISCAL_YEAR'.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second component of the time.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Represents a reference to a fiscal year in the context of the ListAppService API. It is used to specify a particular time point within a fiscal year, including details such as the month, day, and time components.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicFiscalYearReference' })

export type PublicFiscalYearReference = Schema.Schema.Type<typeof PublicFiscalYearReferenceSchema>

export const PublicYearReferenceSchema = Schema.Struct({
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
      description: "A string that indicates the type of reference, which is 'YEAR' by default.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second within the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'The PublicYearReference component represents a reference to a specific year within the API. It is used to define a point in time with detailed granularity, including the year, month, day, and optional time components such as hour, minute, second, and millisecond.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicYearReference' })

export type PublicYearReference = Schema.Schema.Type<typeof PublicYearReferenceSchema>

export const PublicQuarterReferenceSchema = Schema.Struct({
  day: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the day within the month.',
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
    description: 'An integer representing the month within the quarter.',
    jsonSchemaExamples: [null],
  }),
  referenceType: Schema.Literal('QUARTER')
    .pipe(Schema.withDecodingDefault(Effect.succeed('QUARTER')))
    .annotate({
      description:
        "A string indicating the type of reference, which is 'QUARTER' for this component.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second within the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Represents a reference to a specific quarter, including details such as the day, month, and time components. This component is used in the API to specify or retrieve information related to a particular quarter.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicQuarterReference' })

export type PublicQuarterReference = Schema.Schema.Type<typeof PublicQuarterReferenceSchema>

export const PublicMonthReferenceSchema = Schema.Struct({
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
      description: "A string indicating the type of reference, which is 'MONTH' by default.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second within the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Represents a reference to a specific month, including detailed time components. This component is used within the API to specify or manipulate date and time information at the month level.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicMonthReference' })

export type PublicMonthReference = Schema.Schema.Type<typeof PublicMonthReferenceSchema>

export const PublicIndexOffsetSchema = Schema.Struct({
  days: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of days for the offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of hours for the offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  milliseconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of milliseconds for the offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of minutes for the offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  months: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of months for the offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  quarters: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of quarters for the offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of seconds for the offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  weeks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of weeks for the offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  years: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of years for the offset.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'The PublicIndexOffset component represents a set of time offsets used in various time-related operations within the API. It is utilized to specify adjustments in time units such as years, months, days, etc., and can be used in contexts where time manipulation is required.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicIndexOffset' })

export type PublicIndexOffset = Schema.Schema.Type<typeof PublicIndexOffsetSchema>

export const PublicIndexedTimePointSchema = Schema.Struct({
  indexReference: Schema.Union([
    PublicNowReferenceSchema,
    PublicTodayReferenceSchema,
    PublicWeekReferenceSchema,
    PublicFiscalQuarterReferenceSchema,
    PublicFiscalYearReferenceSchema,
    PublicYearReferenceSchema,
    PublicQuarterReferenceSchema,
    PublicMonthReferenceSchema,
  ]).annotate({
    description:
      "A reference point for indexing the time, which can be one of several predefined time references such as 'NOW', 'TODAY', 'WEEK', etc.",
    jsonSchemaExamples: [null],
  }),
  offset: Schema.optionalKey(PublicIndexOffsetSchema),
  timeType: Schema.Literal('INDEXED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('INDEXED')))
    .annotate({
      description: "A string representing the type of time point, which is always 'INDEXED'.",
      jsonSchemaExamples: [null],
    }),
  timezoneSource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string indicating the source of the timezone information.',
      jsonSchemaExamples: [null],
    }),
  ),
  zoneId: Schema.String.annotate({
    description: 'A string representing the identifier for the timezone.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      "Represents a specific point in time indexed by a reference, used within the API to define time-related operations or filters. It is utilized in contexts where a time point needs to be specified relative to a known index, such as 'now' or 'today'.",
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicIndexedTimePoint' })

export type PublicIndexedTimePoint = Schema.Schema.Type<typeof PublicIndexedTimePointSchema>

export const PublicPropertyReferencedTimeSchema = Schema.Struct({
  property: Schema.String.annotate({
    description: 'A string that denotes the property used as the reference for the time operation.',
    jsonSchemaExamples: [null],
  }),
  referenceType: Schema.String.annotate({
    description: 'A string indicating the type of reference used for the property.',
    jsonSchemaExamples: [null],
  }),
  timeType: Schema.Literal('PROPERTY_REFERENCED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('PROPERTY_REFERENCED')))
    .annotate({
      description:
        "A string indicating the type of time reference, which is 'PROPERTY_REFERENCED' by default.",
      jsonSchemaExamples: [null],
    }),
  timezoneSource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the source of the timezone information.',
      jsonSchemaExamples: [null],
    }),
  ),
  zoneId: Schema.String.annotate({
    description: 'A string specifying the identifier for the timezone.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'The PublicPropertyReferencedTime component represents a specific point in time that is determined by a property value. It is used within the API to specify time-related operations or filters that are based on property values.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicPropertyReferencedTime' })

export type PublicPropertyReferencedTime = Schema.Schema.Type<
  typeof PublicPropertyReferencedTimeSchema
>

export const PublicTimePointOperationSchema = Schema.Struct({
  endpointBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string describing the behavior of the endpoint in the context of the time point operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects with no value set in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('TIME_POINT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('TIME_POINT')))
    .annotate({
      description: "A string indicating the type of operation, defaulting to 'TIME_POINT'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the time point operation.',
    jsonSchemaExamples: [null],
  }),
  propertyParser: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string specifying the parser used for the property in the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  timePoint: Schema.Union([
    PublicDatePointSchema,
    PublicIndexedTimePointSchema,
    PublicPropertyReferencedTimeSchema,
  ]).annotate({
    description:
      'Defines the specific time point for the operation. It can be one of several types, including PublicDatePoint, PublicIndexedTimePoint, or PublicPropertyReferencedTime.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.String.annotate({
    description: 'A string representing the type of the time point operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'Represents a time point operation used in filtering or querying data based on specific time-related criteria. This component is typically used in scenarios where time-based operations are required, such as filtering records by a specific date or time point.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicTimePointOperation' })

export type PublicTimePointOperation = Schema.Schema.Type<typeof PublicTimePointOperationSchema>

export const PublicRangedTimeOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description: 'A boolean indicating whether to include objects that have no value set.',
    jsonSchemaExamples: [null],
  }),
  lowerBoundEndpointBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that specifies the behavior of the lower bound endpoint in the time range.',
      jsonSchemaExamples: [null],
    }),
  ),
  lowerBoundTimePoint: Schema.Union([
    PublicDatePointSchema,
    PublicIndexedTimePointSchema,
    PublicPropertyReferencedTimeSchema,
  ]).annotate({
    description:
      'An object that defines the lower bound time point of the range. It can be a date point, indexed time point, or property-referenced time.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description: 'A string that specifies the type of operation being performed.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.String.annotate({
    description: 'A string that defines the operator used in the time operation.',
    jsonSchemaExamples: [null],
  }),
  propertyParser: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that indicates the property parser used in the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('TIME_RANGED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('TIME_RANGED')))
    .annotate({
      description:
        "A string that specifies the type of operation, with a default value of 'TIME_RANGED'.",
      jsonSchemaExamples: [null],
    }),
  upperBoundEndpointBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that specifies the behavior of the upper bound endpoint in the time range.',
      jsonSchemaExamples: [null],
    }),
  ),
  upperBoundTimePoint: Schema.Union([
    PublicDatePointSchema,
    PublicIndexedTimePointSchema,
    PublicPropertyReferencedTimeSchema,
  ]).annotate({
    description:
      'An object that defines the upper bound time point of the range. It can be a date point, indexed time point, or property-referenced time.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'Represents a time-based range operation used within the ListAppService API to filter or manipulate data based on time constraints. This component is utilized in scenarios where operations need to consider a range of time points, such as filtering records within a specific time frame.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicRangedTimeOperation' })

export type PublicRangedTimeOperation = Schema.Schema.Type<typeof PublicRangedTimeOperationSchema>

export const PublicAdsTimeFilterSchema = Schema.Struct({
  filterType: Schema.Literal('ADS_TIME')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ADS_TIME')))
    .annotate({
      description:
        "A string that indicates the type of filter being applied. The default value is 'ADS_TIME'.",
      jsonSchemaExamples: [null],
    }),
  pruningRefineBy: Schema.Union([
    PublicNumOccurrencesRefineBySchema,
    PublicSetOccurrencesRefineBySchema,
    PublicRelativeComparativeTimestampRefineBySchema,
    PublicRelativeRangedTimestampRefineBySchema,
    PublicAbsoluteComparativeTimestampRefineBySchema,
    PublicAbsoluteRangedTimestampRefineBySchema,
    PublicAllHistoryRefineBySchema,
    PublicTimePointOperationSchema,
    PublicRangedTimeOperationSchema,
  ]).annotate({
    description:
      'An object that defines the criteria for refining the filter based on time attributes. It can be one of several types, such as PublicNumOccurrencesRefineBy, PublicSetOccurrencesRefineBy, or various timestamp refine types.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'The PublicAdsTimeFilter component is used to define a filter for advertisements based on time-related criteria. It is typically utilized in scenarios where time-based filtering of ad data is required.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicAdsTimeFilter' })

export type PublicAdsTimeFilter = Schema.Schema.Type<typeof PublicAdsTimeFilterSchema>

export const PublicAllPropertyTypesOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('ALL_PROPERTY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ALL_PROPERTY')))
    .annotate({
      description:
        "A string indicating the type of operation. The default and only valid value is 'ALL_PROPERTY_TYPES'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator to be used in the operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'The PublicAllPropertyTypesOperation component represents a filter operation that can handle various property types within the HubSpot API. It is used to specify conditions for filtering objects based on their properties, and it is typically utilized in search or filter operations.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicAllPropertyTypesOperation' })

export type PublicAllPropertyTypesOperation = Schema.Schema.Type<
  typeof PublicAllPropertyTypesOperationSchema
>

export const PublicBoolPropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('BOOL')
    .pipe(Schema.withDecodingDefault(Effect.succeed('BOOL')))
    .annotate({
      description: "A string representing the type of operation. The default value is 'BOOLEAN'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string indicating the operator used in the boolean operation.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.Boolean.annotate({
    description: 'A boolean representing the value to be used in the operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'Represents an operation for boolean properties in a HubSpot account. This component is used to define how boolean properties should be evaluated in various operations, such as filtering or searching.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicBoolPropertyOperation' })

export type PublicBoolPropertyOperation = Schema.Schema.Type<
  typeof PublicBoolPropertyOperationSchema
>

export const PublicNumberPropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('NUMBER')
    .pipe(Schema.withDecodingDefault(Effect.succeed('NUMBER')))
    .annotate({
      description: "A string indicating the type of operation. The default value is 'NUMBER'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.Number.annotate({
    description: 'A number representing the value used in the operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'Represents an operation for handling number properties in a list within the HubSpot ListAppService API. This component is used to define operations that involve number-based criteria, such as filtering or evaluating list items based on numerical values.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicNumberPropertyOperation' })

export type PublicNumberPropertyOperation = Schema.Schema.Type<
  typeof PublicNumberPropertyOperationSchema
>

export const PublicStringPropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects without a value set for the property should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('STRING')
    .pipe(Schema.withDecodingDefault(Effect.succeed('STRING')))
    .annotate({
      description:
        "A string indicating the type of operation, which is always 'STRING' for this component.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description:
      'A string representing the operator to be used in the operation. The specific operators are not detailed in the spec.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description: 'A string representing the value to be used in the operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      "Represents an operation for handling string properties in the context of HubSpot's ListAppService API. This component is used to define operations on string properties, including specifying the type of operation, the operator to use, and any values involved.",
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicStringPropertyOperation' })

export type PublicStringPropertyOperation = Schema.Schema.Type<
  typeof PublicStringPropertyOperationSchema
>

export const PublicDateTimePropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects without a set value should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('DATETIME')
    .pipe(Schema.withDecodingDefault(Effect.succeed('DATETIME')))
    .annotate({
      description:
        "A string indicating the type of operation, which is always 'DATETIME' for this component.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the datetime operation.',
    jsonSchemaExamples: [null],
  }),
  requiresTimeZoneConversion: Schema.Boolean.annotate({
    description:
      'A boolean specifying whether the datetime operation requires conversion based on time zones.',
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
        'An integer representing the timestamp involved in the operation, formatted as an int64.',
      jsonSchemaExamples: [null],
    }),
})
  .annotate({
    description:
      'Represents an operation on a date-time property within the HubSpot ListAppService API. This component is used to define operations involving date-time properties, such as filtering or querying data based on specific date-time criteria.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicDateTimePropertyOperation' })

export type PublicDateTimePropertyOperation = Schema.Schema.Type<
  typeof PublicDateTimePropertyOperationSchema
>

export const PublicRangedDatePropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description: 'A boolean indicating whether objects with no value set should be included.',
    jsonSchemaExamples: [null],
  }),
  lowerBound: Schema.Union([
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
      description: 'An integer representing the lower bound of the date range, in int64 format.',
      jsonSchemaExamples: [null],
    }),
  operationType: Schema.Literal('RANGED_DATE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('RANGED_DATE')))
    .annotate({
      description:
        "A string that specifies the type of operation, with a default value of 'RANGED_DATE'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  requiresTimeZoneConversion: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the operation requires time zone conversion.',
    jsonSchemaExamples: [null],
  }),
  upperBound: Schema.Union([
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
      description: 'An integer representing the upper bound of the date range, in int64 format.',
      jsonSchemaExamples: [null],
    }),
})
  .annotate({
    description:
      'Represents an operation for filtering objects based on a date range property, used in contexts where date-based filtering is required. This component is typically used in request bodies to specify criteria for ranged date operations.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicRangedDatePropertyOperation' })

export type PublicRangedDatePropertyOperation = Schema.Schema.Type<
  typeof PublicRangedDatePropertyOperationSchema
>

export const PublicComparativePropertyUpdatedOperationSchema = Schema.Struct({
  comparisonPropertyName: Schema.String.annotate({
    description: 'A string representing the name of the property to compare against.',
    jsonSchemaExamples: [null],
  }),
  defaultComparisonValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional value used as a default for comparison if the comparison property is not set.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects without a value set for the property should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('COMPARATIVE_PROPERTY_UPDATED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('COMPARATIVE_PROPERTY_UPDATED')))
    .annotate({
      description:
        "A string that specifies the type of operation. The default value is 'COMPARATIVE_PROPERTY_UPDATED'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string that defines the operator used in the comparison.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'Represents an operation for updating comparative properties in a list within the HubSpot ListAppService API. This component is used to define the criteria for comparing and updating properties based on specified conditions.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicComparativePropertyUpdatedOperation' })

export type PublicComparativePropertyUpdatedOperation = Schema.Schema.Type<
  typeof PublicComparativePropertyUpdatedOperationSchema
>

export const PublicComparativeDatePropertyOperationSchema = Schema.Struct({
  comparisonPropertyName: Schema.String.annotate({
    description: 'A string specifying the name of the property to be used for comparison.',
    jsonSchemaExamples: [null],
  }),
  defaultComparisonValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the default value to be used for comparison if no other value is set.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('COMPARATIVE_DATE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('COMPARATIVE_DATE')))
    .annotate({
      description:
        "A string indicating the type of operation. The default value is 'COMPARATIVE_DATE'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used for comparison.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'The PublicComparativeDatePropertyOperation component represents an operation used to compare date properties within a HubSpot account. It is typically used in contexts where date-based comparisons are necessary, such as filtering or querying records based on specific date criteria.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicComparativeDatePropertyOperation' })

export type PublicComparativeDatePropertyOperation = Schema.Schema.Type<
  typeof PublicComparativeDatePropertyOperationSchema
>

export const PublicRollingDateRangePropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that do not have a value set for the property being operated on.',
    jsonSchemaExamples: [null],
  }),
  numberOfDays: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer specifying the number of days that define the rolling date range.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('ROLLING_DATE_RANGE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ROLLING_DATE_RANGE')))
    .annotate({
      description:
        "A string indicating the type of operation, which is 'ROLLING_DATE_RANGE' by default.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  requiresTimeZoneConversion: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the operation requires conversion based on time zone.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      "The PublicRollingDateRangePropertyOperation component represents a filter operation for properties that involve a rolling date range. It is used in scenarios where you need to filter data based on a dynamic date range, such as the last 'n' days. This component is typically used in request bodies for filtering operations within the API.",
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicRollingDateRangePropertyOperation' })

export type PublicRollingDateRangePropertyOperation = Schema.Schema.Type<
  typeof PublicRollingDateRangePropertyOperationSchema
>

export const PublicRollingPropertyUpdatedOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property.',
    jsonSchemaExamples: [null],
  }),
  numberOfDays: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer specifying the number of days over which the rolling update operation is applied.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('ROLLING_PROPERTY_UPDATED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ROLLING_PROPERTY_UPDATED')))
    .annotate({
      description:
        "A string indicating the type of operation. The default value is 'ROLLING_PROPERTY_UPDATED'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'Represents an operation that updates a property based on a rolling time window. It is used in scenarios where properties need to be updated dynamically over a specified number of days.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicRollingPropertyUpdatedOperation' })

export type PublicRollingPropertyUpdatedOperation = Schema.Schema.Type<
  typeof PublicRollingPropertyUpdatedOperationSchema
>

export const PublicEnumerationPropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('ENUMERATION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ENUMERATION')))
    .annotate({
      description: "A string representing the type of operation, defaulting to 'ENUMERATION'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string indicating the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  values: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the values involved in the enumeration operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'Represents an operation for handling enumeration properties within the API. This component is used to define operations that involve enumeration types, specifying how they should be processed or filtered.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicEnumerationPropertyOperation' })

export type PublicEnumerationPropertyOperation = Schema.Schema.Type<
  typeof PublicEnumerationPropertyOperationSchema
>

export const PublicRangedNumberPropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description: 'A boolean indicating whether to include objects that do not have a value set.',
    jsonSchemaExamples: [null],
  }),
  lowerBound: Schema.Union([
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
      description: 'An integer representing the lower bound of the range.',
      jsonSchemaExamples: [null],
    }),
  operationType: Schema.Literal('NUMBER_RANGED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('NUMBER_RANGED')))
    .annotate({
      description:
        "A string that specifies the type of operation. The default value is 'RANGED_NUMBER'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  upperBound: Schema.Union([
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
      description: 'An integer representing the upper bound of the range.',
      jsonSchemaExamples: [null],
    }),
})
  .annotate({
    description:
      'Represents a ranged number property operation used in the ListAppService API. This component is utilized to define operations that involve numerical properties with specified upper and lower bounds.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicRangedNumberPropertyOperation' })

export type PublicRangedNumberPropertyOperation = Schema.Schema.Type<
  typeof PublicRangedNumberPropertyOperationSchema
>

export const PublicMultiStringPropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('MULTISTRING')
    .pipe(Schema.withDecodingDefault(Effect.succeed('MULTISTRING')))
    .annotate({
      description: "A string indicating the type of operation, which is 'MULTISTRING' by default.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used for the operation.',
    jsonSchemaExamples: [null],
  }),
  values: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings representing the values to be used in the operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'The PublicMultiStringPropertyOperation component represents an operation that involves multiple string properties. It is used in the context of filtering or processing data where multiple string values need to be considered. This component is typically used as part of a request or response in APIs that handle complex data operations.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicMultiStringPropertyOperation' })

export type PublicMultiStringPropertyOperation = Schema.Schema.Type<
  typeof PublicMultiStringPropertyOperationSchema
>

export const PublicDatePropertyOperationSchema = Schema.Struct({
  day: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the day involved in the date operation.',
    jsonSchemaExamples: [null],
  }),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects without a set value should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  month: Schema.String.annotate({
    description: 'A string representing the month involved in the date operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('DATE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('DATE')))
    .annotate({
      description: "A string indicating the type of operation, which is always 'DATE'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the date operation.',
    jsonSchemaExamples: [null],
  }),
  year: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the year involved in the date operation.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'The PublicDatePropertyOperation component represents a date-based operation used within the ListAppService API. It is utilized to specify date-related criteria for filtering or processing data, often as part of a request or response object.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicDatePropertyOperation' })

export type PublicDatePropertyOperation = Schema.Schema.Type<
  typeof PublicDatePropertyOperationSchema
>

export const PublicCalendarDatePropertyOperationSchema = Schema.Struct({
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
        "A string indicating the start month of the fiscal year. Valid values include 'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', and 'DECEMBER'.",
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('CALENDAR_DATE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('CALENDAR_DATE')))
    .annotate({
      description: "A string indicating the type of operation, which is always 'CALENDAR_DATE'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  timeUnit: Schema.String.annotate({
    description: 'A string specifying the unit of time for the operation.',
    jsonSchemaExamples: [null],
  }),
  timeUnitCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer specifying the count of the time units for the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  useFiscalYear: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether the fiscal year should be used.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'The PublicCalendarDatePropertyOperation component represents an operation that can be performed on calendar date properties within the HubSpot API. It is used to define operations that involve calendar dates, such as filtering or manipulating date-based data.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicCalendarDatePropertyOperation' })

export type PublicCalendarDatePropertyOperation = Schema.Schema.Type<
  typeof PublicCalendarDatePropertyOperationSchema
>

export const PublicComparativeStringPropertyOperationSchema = Schema.Struct({
  comparisonPropertyName: Schema.String.annotate({
    description: 'A string specifying the name of the property to be compared.',
    jsonSchemaExamples: [null],
  }),
  defaultComparisonValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value to be used for comparison if the property value is not set, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('COMPARATIVE_STRING')
    .pipe(Schema.withDecodingDefault(Effect.succeed('COMPARATIVE_STRING')))
    .annotate({
      description:
        "A string indicating the type of operation, which is 'COMPARATIVE_STRING' by default.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'The operator used for the comparison operation. It is a string value.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'Represents a comparative string property operation used in filtering or querying within the HubSpot API. This component is typically used to compare string properties of objects, allowing for operations based on the comparison results.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicComparativeStringPropertyOperation' })

export type PublicComparativeStringPropertyOperation = Schema.Schema.Type<
  typeof PublicComparativeStringPropertyOperationSchema
>

export const PublicComparativeNumberPropertyOperationSchema = Schema.Struct({
  comparisonPropertyName: Schema.String.annotate({
    description:
      'The name of the property to be compared, represented as a string. This property is required.',
    jsonSchemaExamples: [null],
  }),
  defaultComparisonValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The default value used for comparison if no specific value is provided. This is an optional string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A required boolean that determines whether objects without a set value for the comparison property should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('COMPARATIVE_NUMBER')
    .pipe(Schema.withDecodingDefault(Effect.succeed('COMPARATIVE_NUMBER')))
    .annotate({
      description: 'A required string that defines the type of operation being performed.',
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description:
      "A required string that specifies the comparison operator to be used, such as 'greater than' or 'less than'.",
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'The PublicComparativeNumberPropertyOperation component is used to define operations that compare numerical properties within HubSpot. It is typically used in scenarios where numerical comparisons are needed to filter or evaluate data.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicComparativeNumberPropertyOperation' })

export type PublicComparativeNumberPropertyOperation = Schema.Schema.Type<
  typeof PublicComparativeNumberPropertyOperationSchema
>

export const PublicPropertyFilterSchema = Schema.Struct({
  filterType: Schema.Literal('PROPERTY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('PROPERTY')))
    .annotate({
      description: "A string indicating the type of filter. The default value is 'PROPERTY'.",
      jsonSchemaExamples: [null],
    }),
  operation: Schema.Union([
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
  ]).annotate({
    description:
      'Defines the operation to be performed on the property. This can be one of several operation types, such as boolean, number, string, date, and more, each with its own specific behavior.',
    jsonSchemaExamples: [null],
  }),
  property: Schema.String.annotate({
    description: 'A string representing the name of the property to be filtered.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'Represents a filter applied to a property within a list in the HubSpot ListAppService API. This component is used to define criteria for filtering list items based on property values.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicPropertyFilter' })

export type PublicPropertyFilter = Schema.Schema.Type<typeof PublicPropertyFilterSchema>

export const PublicAssociationInListFilterSchema = Schema.Struct({
  associationCategory: Schema.String.annotate({
    description: 'A string that specifies the category of the association.',
    jsonSchemaExamples: [null],
  }),
  associationTypeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer that identifies the type of association.',
    jsonSchemaExamples: [null],
  }),
  coalescingRefineBy: Schema.Union([
    PublicNumOccurrencesRefineBySchema,
    PublicSetOccurrencesRefineBySchema,
    PublicRelativeComparativeTimestampRefineBySchema,
    PublicRelativeRangedTimestampRefineBySchema,
    PublicAbsoluteComparativeTimestampRefineBySchema,
    PublicAbsoluteRangedTimestampRefineBySchema,
    PublicAllHistoryRefineBySchema,
    PublicTimePointOperationSchema,
    PublicRangedTimeOperationSchema,
  ]).annotate({
    description:
      'An object that defines the criteria for refining the filter. It can be one of several types, such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('ASSOCIATION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ASSOCIATION')))
    .annotate({
      description:
        "A string that specifies the type of filter. The default value is 'ASSOCIATION'.",
      jsonSchemaExamples: [null],
    }),
  listId: Schema.String.annotate({
    description: 'A string that identifies the list to which the filter is applied.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.String.annotate({
    description: 'A string that represents the operator used in the filter.',
    jsonSchemaExamples: [null],
  }),
  toObjectType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that specifies the type of the object to which the association is made.',
      jsonSchemaExamples: [null],
    }),
  ),
  toObjectTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that specifies the type ID of the object to which the association is made.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'The PublicAssociationInListFilter component is used to define a filter that applies to associations within a list. It specifies the criteria for filtering associations based on their type, category, and related object types. This component is typically used as part of a request to filter results in list-related operations.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicAssociationInListFilter' })

export type PublicAssociationInListFilter = Schema.Schema.Type<
  typeof PublicAssociationInListFilterSchema
>

export const PublicPageViewAnalyticsFilterSchema = Schema.Struct({
  coalescingRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        'An optional refinement criterion that can be one of several predefined schemas, used to further refine the filter results.',
      jsonSchemaExamples: [null],
    }),
  ),
  enableTracking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether tracking is enabled for this filter.',
      jsonSchemaExamples: [null],
    }),
  ),
  filterType: Schema.Literal('PAGE_VIEW')
    .pipe(Schema.withDecodingDefault(Effect.succeed('PAGE_VIEW')))
    .annotate({
      description: "A string representing the type of filter. Default value is 'PAGE_VIEW'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the filter.',
    jsonSchemaExamples: [null],
  }),
  pageUrl: Schema.String.annotate({
    description: 'A string representing the URL of the page to be filtered.',
    jsonSchemaExamples: [null],
  }),
  pruningRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        'An optional refinement criterion that can be one of several predefined schemas, used to prune the filter results.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'The PublicPageViewAnalyticsFilter component is used to define filters for page view analytics within the HubSpot API. It specifies the criteria for tracking and analyzing page views, including the type of filter, operator, and specific page URL. This component is typically used in contexts where page view data needs to be filtered or refined for analytics purposes.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicPageViewAnalyticsFilter' })

export type PublicPageViewAnalyticsFilter = Schema.Schema.Type<
  typeof PublicPageViewAnalyticsFilterSchema
>

export const PublicCtaAnalyticsFilterSchema = Schema.Struct({
  coalescingRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        'An optional refinement criterion that can be one of several types, including occurrences and timestamp comparisons.',
      jsonSchemaExamples: [null],
    }),
  ),
  ctaName: Schema.String.annotate({
    description: 'A string representing the name of the Call-To-Action being filtered.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('CTA')
    .pipe(Schema.withDecodingDefault(Effect.succeed('CTA')))
    .annotate({
      description: "A string that specifies the type of filter, defaulting to 'CTA'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string that defines the operation to be applied in the filter.',
    jsonSchemaExamples: [null],
  }),
  pruningRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        'An optional refinement criterion used to narrow down data, similar to coalescingRefineBy, with options like occurrences and timestamp comparisons.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Represents a filter for analyzing Call-To-Action (CTA) interactions in HubSpot. This component is used to specify criteria for filtering CTA analytics data, such as the type of filter, operator, and specific CTA name.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicCtaAnalyticsFilter' })

export type PublicCtaAnalyticsFilter = Schema.Schema.Type<typeof PublicCtaAnalyticsFilterSchema>

export const PublicEventAnalyticsFilterSchema = Schema.Struct({
  coalescingRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        'An optional refinement criterion that can be one of several types, such as occurrences or timestamp comparisons, to further refine the filter results.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventId: Schema.String.annotate({
    description: 'A string that uniquely identifies the event to be filtered.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('EVENT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('EVENT')))
    .annotate({
      description:
        "A string indicating the type of filter, which is always 'EVENT' for this component.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operation or condition applied in the filter.',
    jsonSchemaExamples: [null],
  }),
  pruningRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        'An optional refinement criterion similar to coalescingRefineBy, used to prune the filter results based on specific conditions.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'The PublicEventAnalyticsFilter is a schema used to define filters for event analytics within the HubSpot API. It is used to specify criteria for filtering event data based on various parameters and is typically utilized in analytics and reporting contexts.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicEventAnalyticsFilter' })

export type PublicEventAnalyticsFilter = Schema.Schema.Type<typeof PublicEventAnalyticsFilterSchema>

export const PublicFormSubmissionFilterSchema = Schema.Struct({
  coalescingRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        'An object used to refine the filter by coalescing criteria. It can be one of several types, such as occurrences or timestamp-based refinements.',
      jsonSchemaExamples: [null],
    }),
  ),
  filterType: Schema.Literal('FORM_SUBMISSION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('FORM_SUBMISSION')))
    .annotate({
      description:
        "A string that specifies the type of filter. The default value is 'FORM_SUBMISSION'.",
      jsonSchemaExamples: [null],
    }),
  formId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the unique identifier of the form.',
      jsonSchemaExamples: [null],
    }),
  ),
  operator: Schema.Literals(['FILLED_OUT', 'NOT_FILLED_OUT']).annotate({
    description:
      "A string that specifies the operation to apply, with valid values being 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
    jsonSchemaExamples: [null],
  }),
  pruningRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        'An object used to refine the filter by pruning criteria. It can be one of several types, such as occurrences or timestamp-based refinements.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'The PublicFormSubmissionFilter component is used to define criteria for filtering form submissions in HubSpot. It specifies the conditions under which a form submission is considered relevant, such as whether a form was filled out or not. This component is typically used in list filtering operations within the API.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicFormSubmissionFilter' })

export type PublicFormSubmissionFilter = Schema.Schema.Type<typeof PublicFormSubmissionFilterSchema>

export const PublicFormSubmissionOnPageFilterSchema = Schema.Struct({
  coalescingRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        'Criteria used to refine the filter by coalescing, which can include various timestamp operations.',
      jsonSchemaExamples: [null],
    }),
  ),
  filterType: Schema.Literal('FORM_SUBMISSION_ON_PAGE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('FORM_SUBMISSION_ON_PAGE')))
    .annotate({
      description: "The type of filter being applied. Defaults to 'FORM_SUBMISSION_ON_PAGE'.",
      jsonSchemaExamples: [null],
    }),
  formId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the form being filtered.',
      jsonSchemaExamples: [null],
    }),
  ),
  operator: Schema.Literals(['FILLED_OUT', 'NOT_FILLED_OUT']).annotate({
    description: "The operation to apply, which can be either 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
    jsonSchemaExamples: [null],
  }),
  pageId: Schema.String.annotate({
    description: 'The unique identifier of the page where the form submission is being filtered.',
    jsonSchemaExamples: [null],
  }),
  pruningRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        'Criteria used to refine the filter by pruning, which can include various timestamp operations.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Represents a filter used to determine form submissions on specific pages in the HubSpot ListAppService API. This component is utilized to filter form submissions based on specific criteria such as form ID and page ID, and is typically used in search or filtering operations.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicFormSubmissionOnPageFilter' })

export type PublicFormSubmissionOnPageFilter = Schema.Schema.Type<
  typeof PublicFormSubmissionOnPageFilterSchema
>

export const PublicEventFilterMetadataSchema = Schema.Struct({
  operation: Schema.Union([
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
  ]).annotate({
    description:
      'An object that defines the operation to be performed on the specified property. This operation can be one of several types, such as boolean, number, string, or date operations, among others.',
    jsonSchemaExamples: [null],
  }),
  property: Schema.String.annotate({
    description:
      'A string representing the specific property of the event that the filter is targeting.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'PublicEventFilterMetadata is a schema used within the ListAppService API to define metadata for event filters. It is utilized to specify the criteria for filtering events based on certain properties and operations.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicEventFilterMetadata' })

export type PublicEventFilterMetadata = Schema.Schema.Type<typeof PublicEventFilterMetadataSchema>

export const PublicIntegrationEventFilterSchema = Schema.Struct({
  eventTypeId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'A string that uniquely identifies the type of event to be filtered. This property is used to specify which event type the filter applies to.',
    jsonSchemaExamples: [null],
  }),
  filterLines: Schema.Array(PublicEventFilterMetadataSchema).annotate({
    description:
      'An array of filter lines that contain the metadata for the event filter. Each item in the array is a detailed specification of the criteria used to filter events.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('INTEGRATION_EVENT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('INTEGRATION_EVENT')))
    .annotate({
      description:
        'A string representing the type of filter. It is a required field and typically has a default value specific to the filter type.',
      jsonSchemaExamples: [null],
    }),
})
  .annotate({
    description:
      'The PublicIntegrationEventFilter component is used to define filters for integration events within the HubSpot API. It specifies the criteria for filtering events based on their type and associated filter lines. This component is typically used in contexts where integration event filtering is required, such as in list operations or event processing.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicIntegrationEventFilter' })

export type PublicIntegrationEventFilter = Schema.Schema.Type<
  typeof PublicIntegrationEventFilterSchema
>

export const PublicEmailSubscriptionFilterSchema = Schema.Struct({
  acceptedStatuses: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings indicating the statuses that are accepted for the filter.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('EMAIL_SUBSCRIPTION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('EMAIL_SUBSCRIPTION')))
    .annotate({
      description:
        "A string indicating the type of filter, which is 'EMAIL_SUBSCRIPTION' for this component.",
      jsonSchemaExamples: [null],
    }),
  subscriptionIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings representing the IDs of the subscriptions to be filtered.',
    jsonSchemaExamples: [null],
  }),
  subscriptionType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the type of subscription.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Represents a filter for email subscriptions in a HubSpot account, used to specify criteria for filtering email subscription data. This component is typically used within filter branches to refine search or list operations based on email subscription status and type.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicEmailSubscriptionFilter' })

export type PublicEmailSubscriptionFilter = Schema.Schema.Type<
  typeof PublicEmailSubscriptionFilterSchema
>

export const PublicCommunicationSubscriptionFilterSchema = Schema.Struct({
  acceptedOptStates: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the accepted opt-in states for the subscription.',
    jsonSchemaExamples: [null],
  }),
  businessUnitId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the ID of the business unit associated with the subscription.',
      jsonSchemaExamples: [null],
    }),
  ),
  channel: Schema.String.annotate({
    description: 'A string indicating the communication channel associated with the subscription.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('COMMUNICATION_SUBSCRIPTION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('COMMUNICATION_SUBSCRIPTION')))
    .annotate({
      description:
        "A string that indicates the type of filter. The default value is 'COMMUNICATION_SUBSCRIPTION'.",
      jsonSchemaExamples: [null],
    }),
  subscriptionIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings representing the IDs of the subscriptions to be filtered.',
    jsonSchemaExamples: [null],
  }),
  subscriptionType: Schema.String.annotate({
    description: 'A string indicating the type of subscription.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'Represents a filter for communication subscriptions in the HubSpot API, used to specify criteria for filtering communication subscriptions based on various parameters.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicCommunicationSubscriptionFilter' })

export type PublicCommunicationSubscriptionFilter = Schema.Schema.Type<
  typeof PublicCommunicationSubscriptionFilterSchema
>

export const PublicSurveyMonkeyFilterSchema = Schema.Struct({
  filterType: Schema.Literal('SURVEY_MONKEY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('SURVEY_MONKEY')))
    .annotate({
      description:
        "A string that specifies the type of filter being used. The default value is 'SURVEY_MONKEY', indicating that this filter is for SurveyMonkey data.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description:
      'A string that defines the operation or condition to apply when filtering the survey data.',
    jsonSchemaExamples: [null],
  }),
  surveyId: Schema.String.annotate({
    description:
      'A string representing the unique identifier of the SurveyMonkey survey to be filtered.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'Represents a filter used in the ListAppService API to apply conditions based on SurveyMonkey data. This component is utilized when filtering lists by specific survey responses.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicSurveyMonkeyFilter' })

export type PublicSurveyMonkeyFilter = Schema.Schema.Type<typeof PublicSurveyMonkeyFilterSchema>

export const PublicSurveyMonkeyValueFilterSchema = Schema.Struct({
  filterType: Schema.Literal('SURVEY_MONKEY_VALUE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('SURVEY_MONKEY_VALUE')))
    .annotate({
      description: "A string indicating the type of filter. Defaults to 'SURVEY_MONKEY_VALUE'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description:
      'A string that specifies the operator used in the filter, determining how the survey data is evaluated against the filter criteria.',
    jsonSchemaExamples: [null],
  }),
  surveyAnswerColId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the column identifier of the survey answer, used for filtering specific responses.',
      jsonSchemaExamples: [null],
    }),
  ),
  surveyAnswerRowId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the row identifier of the survey answer, used for filtering specific responses.',
      jsonSchemaExamples: [null],
    }),
  ),
  surveyId: Schema.String.annotate({
    description: 'A string representing the unique identifier of the SurveyMonkey survey.',
    jsonSchemaExamples: [null],
  }),
  surveyQuestion: Schema.String.annotate({
    description: 'A string specifying the question within the survey to filter responses by.',
    jsonSchemaExamples: [null],
  }),
  valueComparison: Schema.Union([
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
  ]).annotate({
    description:
      'An object that defines the operation for comparing survey answer values. It can be one of several types, such as number, string, or date operations.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'Represents a filter used to evaluate SurveyMonkey responses within the HubSpot ListAppService API. This component is used to specify criteria for filtering SurveyMonkey survey data based on specific questions and answers.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicSurveyMonkeyValueFilter' })

export type PublicSurveyMonkeyValueFilter = Schema.Schema.Type<
  typeof PublicSurveyMonkeyValueFilterSchema
>

export const PublicWebinarFilterSchema = Schema.Struct({
  filterType: Schema.Literal('WEBINAR')
    .pipe(Schema.withDecodingDefault(Effect.succeed('WEBINAR')))
    .annotate({
      description: "A string that specifies the type of filter. The default value is 'WEBINAR'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the filter.',
    jsonSchemaExamples: [null],
  }),
  webinarId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that uniquely identifies the webinar to be filtered.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'Represents a filter used in the context of webinars, specifying the type of filter and its criteria. This component is used to filter webinar-related data based on specific conditions.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicWebinarFilter' })

export type PublicWebinarFilter = Schema.Schema.Type<typeof PublicWebinarFilterSchema>

export const PublicEmailEventFilterSchema = Schema.Struct({
  appId: Schema.String.annotate({
    description: 'A string that identifies the application associated with the email event.',
    jsonSchemaExamples: [null],
  }),
  clickUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the URL that was clicked in the email event.',
      jsonSchemaExamples: [null],
    }),
  ),
  emailId: Schema.String.annotate({
    description: 'A string that uniquely identifies the email associated with the event.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('EMAIL_EVENT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('EMAIL_EVENT')))
    .annotate({
      description:
        "A string that specifies the type of filter. The default value is 'EMAIL_EVENT'.",
      jsonSchemaExamples: [null],
    }),
  level: Schema.String.annotate({
    description: 'A string representing the level of the email event.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals([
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
  ]).annotate({
    description:
      "A string that defines the operation or event type for filtering. Valid values include 'LINK_CLICKED', 'MARKED_SPAM', 'OPENED', 'OPENED_BUT_LINK_NOT_CLICKED', 'OPENED_BUT_NOT_REPLIED', 'REPLIED', 'UNSUBSCRIBED', 'BOUNCED', 'RECEIVED', 'RECEIVED_BUT_NOT_OPENED', 'SENT', 'SENT_BUT_LINK_NOT_CLICKED', and 'SENT_BUT_NOT_RECEIVED'.",
    jsonSchemaExamples: [null],
  }),
  pruningRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        "An object that specifies additional criteria for refining the filter, which can be one of several types such as 'PublicNumOccurrencesRefineBy', 'PublicSetOccurrencesRefineBy', 'PublicRelativeComparativeTimestampRefineBy', 'PublicRelativeRangedTimestampRefineBy', 'PublicAbsoluteComparativeTimestampRefineBy', 'PublicAbsoluteRangedTimestampRefineBy', 'PublicAllHistoryRefineBy', 'PublicTimePointOperation', or 'PublicRangedTimeOperation'.",
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'The PublicEmailEventFilter component is used to define filters for email events within the HubSpot API. It specifies criteria for filtering email events based on various properties such as filter type, level, email ID, and more. This component is typically used in scenarios where email event data needs to be filtered or refined according to specific conditions.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicEmailEventFilter' })

export type PublicEmailEventFilter = Schema.Schema.Type<typeof PublicEmailEventFilterSchema>

export const PublicPrivacyAnalyticsFilterSchema = Schema.Struct({
  filterType: Schema.Literal('PRIVACY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('PRIVACY')))
    .annotate({
      description: "A string indicating the type of filter, which is 'PRIVACY' for this component.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description:
      'A string specifying the operator to be used in conjunction with the privacyName for filtering.',
    jsonSchemaExamples: [null],
  }),
  privacyName: Schema.String.annotate({
    description: 'A string representing the name of the privacy setting to be used in the filter.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'The PublicPrivacyAnalyticsFilter is a schema used to define filters related to privacy analytics in the HubSpot API. It is typically used within filter branches to specify conditions based on privacy-related data.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicPrivacyAnalyticsFilter' })

export type PublicPrivacyAnalyticsFilter = Schema.Schema.Type<
  typeof PublicPrivacyAnalyticsFilterSchema
>

export const PublicInListFilterMetadataSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The unique identifier for the list. It is a string that specifies which list the filter is associated with.',
    jsonSchemaExamples: [null],
  }),
  inListType: Schema.String.annotate({
    description:
      'A string representing the type of list used in the filter. This property defines the context or category of the list being referenced.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'The PublicInListFilterMetadata component represents metadata information for a filter that checks if an item is part of a list. This component is used within the context of filtering operations in the ListAppService API.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicInListFilterMetadata' })

export type PublicInListFilterMetadata = Schema.Schema.Type<typeof PublicInListFilterMetadataSchema>

export const PublicInListFilterSchema = Schema.Struct({
  filterType: Schema.Literal('IN_LIST')
    .pipe(Schema.withDecodingDefault(Effect.succeed('IN_LIST')))
    .annotate({
      description:
        "A string that specifies the type of filter being applied. The default value is 'IN_LIST'.",
      jsonSchemaExamples: [null],
    }),
  listId: Schema.String.annotate({
    description:
      'A string representing the unique identifier of the list to be used in the filter.',
    jsonSchemaExamples: [null],
  }),
  metadata: Schema.optionalKey(PublicInListFilterMetadataSchema),
  operator: Schema.String.annotate({
    description: 'A string that defines the operator used in the filter.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'Represents a filter used to determine if an item is part of a specified list in HubSpot. This component is used in filtering operations where inclusion in a list is a criterion.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicInListFilter' })

export type PublicInListFilter = Schema.Schema.Type<typeof PublicInListFilterSchema>

export const PublicUnifiedEventsFilterSchema = Schema.Struct({
  coalescingRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        'An object that specifies refinement criteria for coalescing events. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the unique identifier for the event type.',
      jsonSchemaExamples: [null],
    }),
  ),
  filterLines: Schema.Array(PublicEventFilterMetadataSchema).annotate({
    description:
      'An array of objects, each conforming to the PublicEventFilterMetadata schema, representing the individual filter lines that make up the unified events filter.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('UNIFIED_EVENTS')
    .pipe(Schema.withDecodingDefault(Effect.succeed('UNIFIED_EVENTS')))
    .annotate({
      description: "A string indicating the type of filter. The default value is 'UNIFIED_EVENTS'.",
      jsonSchemaExamples: [null],
    }),
  pruningRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        'An object that specifies refinement criteria for pruning events. It can be one of several predefined schemas such as PublicNumOccurrencesRefineBy or PublicTimePointOperation.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'The PublicUnifiedEventsFilter component is used to define a filter for unified events in the HubSpot API. It specifies the criteria for filtering events based on their type and other refining conditions. This component is typically used within filter branches to refine event data based on specific conditions.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicUnifiedEventsFilter' })

export type PublicUnifiedEventsFilter = Schema.Schema.Type<typeof PublicUnifiedEventsFilterSchema>

export const PublicConstantFilterSchema = Schema.Struct({
  filterType: Schema.Literal('CONSTANT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('CONSTANT')))
    .annotate({
      description:
        "A string indicating the type of filter. It defaults to 'CONSTANT' and must be one of the predefined filter types.",
      jsonSchemaExamples: [null],
    }),
  shouldAccept: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the filter should accept the criteria it evaluates.',
    jsonSchemaExamples: [null],
  }),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the origin or context from which the filter is applied.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      'The PublicConstantFilter component represents a filter used in the HubSpot ListAppService API to apply constant conditions to lists. It is typically used as part of filter branches to define static criteria that do not change over time.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicConstantFilter' })

export type PublicConstantFilter = Schema.Schema.Type<typeof PublicConstantFilterSchema>

type PublicAndFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'AND'
  filterBranches: readonly (
    | Schema.Schema.Type<typeof PublicOrFilterBranchSchema>
    | PublicAndFilterBranchType
    | Schema.Schema.Type<typeof PublicNotAllFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicNotAnyFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicRestrictedFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicUnifiedEventsFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: readonly (
    | Schema.Schema.Type<typeof PublicPropertyFilterSchema>
    | Schema.Schema.Type<typeof PublicAssociationInListFilterSchema>
    | Schema.Schema.Type<typeof PublicPageViewAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicCtaAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicEventAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicFormSubmissionFilterSchema>
    | Schema.Schema.Type<typeof PublicFormSubmissionOnPageFilterSchema>
    | Schema.Schema.Type<typeof PublicIntegrationEventFilterSchema>
    | Schema.Schema.Type<typeof PublicEmailSubscriptionFilterSchema>
    | Schema.Schema.Type<typeof PublicCommunicationSubscriptionFilterSchema>
    | Schema.Schema.Type<typeof PublicSurveyMonkeyFilterSchema>
    | Schema.Schema.Type<typeof PublicSurveyMonkeyValueFilterSchema>
    | Schema.Schema.Type<typeof PublicWebinarFilterSchema>
    | Schema.Schema.Type<typeof PublicEmailEventFilterSchema>
    | Schema.Schema.Type<typeof PublicPrivacyAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicAdsSearchFilterSchema>
    | Schema.Schema.Type<typeof PublicAdsTimeFilterSchema>
    | Schema.Schema.Type<typeof PublicInListFilterSchema>
    | Schema.Schema.Type<typeof PublicUnifiedEventsFilterSchema>
    | Schema.Schema.Type<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicAndFilterBranchSchema: Schema.Codec<PublicAndFilterBranchType, unknown> =
  Schema.Struct({
    filterBranchOperator: Schema.String.annotate({
      description: 'A string representing the logical operator used in the filter branch.',
      jsonSchemaExamples: [null],
    }),
    filterBranchType: Schema.Literal('AND')
      .pipe(Schema.withDecodingDefault(Effect.succeed('AND')))
      .annotate({
        description: "A string indicating the type of filter branch. Defaults to 'AND'.",
        jsonSchemaExamples: [null],
      }),
    filterBranches: Schema.Array(
      Schema.Union([
        Schema.suspend(() => PublicOrFilterBranchSchema),
        Schema.suspend(() => PublicAndFilterBranchSchema),
        Schema.suspend(() => PublicNotAllFilterBranchSchema),
        Schema.suspend(() => PublicNotAnyFilterBranchSchema),
        Schema.suspend(() => PublicRestrictedFilterBranchSchema),
        Schema.suspend(() => PublicUnifiedEventsFilterBranchSchema),
        Schema.suspend(() => PublicAssociationFilterBranchSchema),
      ]).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        "An array of nested filter branches, which can include 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION' filter branches.",
      jsonSchemaExamples: [null],
    }),
    filters: Schema.Array(
      Schema.Union([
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
      ]).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'An array of filters that are applied within this branch. These can include various types of filters such as property filters, event filters, and subscription filters.',
      jsonSchemaExamples: [null],
    }),
  })
    .annotate({
      description:
        "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
      jsonSchemaExamples: [null],
    })
    .annotate({ identifier: 'PublicAndFilterBranch' })

export type PublicAndFilterBranch = Schema.Schema.Type<typeof PublicAndFilterBranchSchema>

type PublicOrFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'OR'
  filterBranches: readonly (
    | PublicOrFilterBranchType
    | Schema.Schema.Type<typeof PublicAndFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicNotAllFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicNotAnyFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicRestrictedFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicUnifiedEventsFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: readonly (
    | Schema.Schema.Type<typeof PublicPropertyFilterSchema>
    | Schema.Schema.Type<typeof PublicAssociationInListFilterSchema>
    | Schema.Schema.Type<typeof PublicPageViewAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicCtaAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicEventAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicFormSubmissionFilterSchema>
    | Schema.Schema.Type<typeof PublicFormSubmissionOnPageFilterSchema>
    | Schema.Schema.Type<typeof PublicIntegrationEventFilterSchema>
    | Schema.Schema.Type<typeof PublicEmailSubscriptionFilterSchema>
    | Schema.Schema.Type<typeof PublicCommunicationSubscriptionFilterSchema>
    | Schema.Schema.Type<typeof PublicSurveyMonkeyFilterSchema>
    | Schema.Schema.Type<typeof PublicSurveyMonkeyValueFilterSchema>
    | Schema.Schema.Type<typeof PublicWebinarFilterSchema>
    | Schema.Schema.Type<typeof PublicEmailEventFilterSchema>
    | Schema.Schema.Type<typeof PublicPrivacyAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicAdsSearchFilterSchema>
    | Schema.Schema.Type<typeof PublicAdsTimeFilterSchema>
    | Schema.Schema.Type<typeof PublicInListFilterSchema>
    | Schema.Schema.Type<typeof PublicUnifiedEventsFilterSchema>
    | Schema.Schema.Type<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicOrFilterBranchSchema: Schema.Codec<PublicOrFilterBranchType, unknown> =
  Schema.Struct({
    filterBranchOperator: Schema.String.annotate({
      description: 'A string representing the operator used in the filter branch.',
      jsonSchemaExamples: [null],
    }),
    filterBranchType: Schema.Literal('OR')
      .pipe(Schema.withDecodingDefault(Effect.succeed('OR')))
      .annotate({
        description: "A string that specifies the type of filter branch, which is 'OR' by default.",
        jsonSchemaExamples: [null],
      }),
    filterBranches: Schema.Array(
      Schema.Union([
        Schema.suspend(() => PublicOrFilterBranchSchema),
        Schema.suspend(() => PublicAndFilterBranchSchema),
        Schema.suspend(() => PublicNotAllFilterBranchSchema),
        Schema.suspend(() => PublicNotAnyFilterBranchSchema),
        Schema.suspend(() => PublicRestrictedFilterBranchSchema),
        Schema.suspend(() => PublicUnifiedEventsFilterBranchSchema),
        Schema.suspend(() => PublicAssociationFilterBranchSchema),
      ]).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', or 'ASSOCIATION'.",
      jsonSchemaExamples: [null],
    }),
    filters: Schema.Array(
      Schema.Union([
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
      ]).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        "An array of filters that can include different types of filters such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', and others.",
      jsonSchemaExamples: [null],
    }),
  })
    .annotate({
      description:
        "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
      jsonSchemaExamples: [null],
    })
    .annotate({ identifier: 'PublicOrFilterBranch' })

export type PublicOrFilterBranch = Schema.Schema.Type<typeof PublicOrFilterBranchSchema>

type PublicNotAllFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'NOT_ALL'
  filterBranches: readonly (
    | Schema.Schema.Type<typeof PublicOrFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicAndFilterBranchSchema>
    | PublicNotAllFilterBranchType
    | Schema.Schema.Type<typeof PublicNotAnyFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicRestrictedFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicUnifiedEventsFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: readonly (
    | Schema.Schema.Type<typeof PublicPropertyFilterSchema>
    | Schema.Schema.Type<typeof PublicAssociationInListFilterSchema>
    | Schema.Schema.Type<typeof PublicPageViewAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicCtaAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicEventAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicFormSubmissionFilterSchema>
    | Schema.Schema.Type<typeof PublicFormSubmissionOnPageFilterSchema>
    | Schema.Schema.Type<typeof PublicIntegrationEventFilterSchema>
    | Schema.Schema.Type<typeof PublicEmailSubscriptionFilterSchema>
    | Schema.Schema.Type<typeof PublicCommunicationSubscriptionFilterSchema>
    | Schema.Schema.Type<typeof PublicSurveyMonkeyFilterSchema>
    | Schema.Schema.Type<typeof PublicSurveyMonkeyValueFilterSchema>
    | Schema.Schema.Type<typeof PublicWebinarFilterSchema>
    | Schema.Schema.Type<typeof PublicEmailEventFilterSchema>
    | Schema.Schema.Type<typeof PublicPrivacyAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicAdsSearchFilterSchema>
    | Schema.Schema.Type<typeof PublicAdsTimeFilterSchema>
    | Schema.Schema.Type<typeof PublicInListFilterSchema>
    | Schema.Schema.Type<typeof PublicUnifiedEventsFilterSchema>
    | Schema.Schema.Type<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicNotAllFilterBranchSchema: Schema.Codec<PublicNotAllFilterBranchType, unknown> =
  Schema.Struct({
    filterBranchOperator: Schema.String.annotate({
      description: 'A string representing the operator used to combine the filter branches.',
      jsonSchemaExamples: [null],
    }),
    filterBranchType: Schema.Literal('NOT_ALL')
      .pipe(Schema.withDecodingDefault(Effect.succeed('NOT_ALL')))
      .annotate({
        description:
          "A string indicating the type of filter branch, which is 'NOT_ALL' for this component.",
        jsonSchemaExamples: [null],
      }),
    filterBranches: Schema.Array(
      Schema.Union([
        Schema.suspend(() => PublicOrFilterBranchSchema),
        Schema.suspend(() => PublicAndFilterBranchSchema),
        Schema.suspend(() => PublicNotAllFilterBranchSchema),
        Schema.suspend(() => PublicNotAnyFilterBranchSchema),
        Schema.suspend(() => PublicRestrictedFilterBranchSchema),
        Schema.suspend(() => PublicUnifiedEventsFilterBranchSchema),
        Schema.suspend(() => PublicAssociationFilterBranchSchema),
      ]).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        "An array of filter branches that can include various types of filter branches such as 'OR', 'AND', 'NOT_ALL', etc.",
      jsonSchemaExamples: [null],
    }),
    filters: Schema.Array(
      Schema.Union([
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
      ]).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'An array of filters that can include various types of filters such as property filters, association filters, and more.',
      jsonSchemaExamples: [null],
    }),
  })
    .annotate({
      description:
        "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
      jsonSchemaExamples: [null],
    })
    .annotate({ identifier: 'PublicNotAllFilterBranch' })

export type PublicNotAllFilterBranch = Schema.Schema.Type<typeof PublicNotAllFilterBranchSchema>

type PublicNotAnyFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'NOT_ANY'
  filterBranches: readonly (
    | Schema.Schema.Type<typeof PublicOrFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicAndFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicNotAllFilterBranchSchema>
    | PublicNotAnyFilterBranchType
    | Schema.Schema.Type<typeof PublicRestrictedFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicUnifiedEventsFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: readonly (
    | Schema.Schema.Type<typeof PublicPropertyFilterSchema>
    | Schema.Schema.Type<typeof PublicAssociationInListFilterSchema>
    | Schema.Schema.Type<typeof PublicPageViewAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicCtaAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicEventAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicFormSubmissionFilterSchema>
    | Schema.Schema.Type<typeof PublicFormSubmissionOnPageFilterSchema>
    | Schema.Schema.Type<typeof PublicIntegrationEventFilterSchema>
    | Schema.Schema.Type<typeof PublicEmailSubscriptionFilterSchema>
    | Schema.Schema.Type<typeof PublicCommunicationSubscriptionFilterSchema>
    | Schema.Schema.Type<typeof PublicSurveyMonkeyFilterSchema>
    | Schema.Schema.Type<typeof PublicSurveyMonkeyValueFilterSchema>
    | Schema.Schema.Type<typeof PublicWebinarFilterSchema>
    | Schema.Schema.Type<typeof PublicEmailEventFilterSchema>
    | Schema.Schema.Type<typeof PublicPrivacyAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicAdsSearchFilterSchema>
    | Schema.Schema.Type<typeof PublicAdsTimeFilterSchema>
    | Schema.Schema.Type<typeof PublicInListFilterSchema>
    | Schema.Schema.Type<typeof PublicUnifiedEventsFilterSchema>
    | Schema.Schema.Type<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicNotAnyFilterBranchSchema: Schema.Codec<PublicNotAnyFilterBranchType, unknown> =
  Schema.Struct({
    filterBranchOperator: Schema.String.annotate({
      description: 'A string representing the logical operator used within the filter branch.',
      jsonSchemaExamples: [null],
    }),
    filterBranchType: Schema.Literal('NOT_ANY')
      .pipe(Schema.withDecodingDefault(Effect.succeed('NOT_ANY')))
      .annotate({
        description:
          "A string indicating the type of filter branch, which is 'NOT_ANY' for this component.",
        jsonSchemaExamples: [null],
      }),
    filterBranches: Schema.Array(
      Schema.Union([
        Schema.suspend(() => PublicOrFilterBranchSchema),
        Schema.suspend(() => PublicAndFilterBranchSchema),
        Schema.suspend(() => PublicNotAllFilterBranchSchema),
        Schema.suspend(() => PublicNotAnyFilterBranchSchema),
        Schema.suspend(() => PublicRestrictedFilterBranchSchema),
        Schema.suspend(() => PublicUnifiedEventsFilterBranchSchema),
        Schema.suspend(() => PublicAssociationFilterBranchSchema),
      ]).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        "An array of nested filter branches, each of which can be of various types including 'OR', 'AND', 'NOT_ALL', 'NOT_ANY', 'RESTRICTED', 'UNIFIED_EVENTS', and 'ASSOCIATION'.",
      jsonSchemaExamples: [null],
    }),
    filters: Schema.Array(
      Schema.Union([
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
      ]).annotate({ jsonSchemaExamples: [null] }),
    ).annotate({
      description:
        'An array of filters that can include different types such as property filters, association filters, and various analytics filters.',
      jsonSchemaExamples: [null],
    }),
  })
    .annotate({
      description:
        'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
      jsonSchemaExamples: [null],
    })
    .annotate({ identifier: 'PublicNotAnyFilterBranch' })

export type PublicNotAnyFilterBranch = Schema.Schema.Type<typeof PublicNotAnyFilterBranchSchema>

type PublicRestrictedFilterBranchType = {
  filterBranchOperator: string
  filterBranchType: 'RESTRICTED'
  filterBranches: readonly (
    | Schema.Schema.Type<typeof PublicOrFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicAndFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicNotAllFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicNotAnyFilterBranchSchema>
    | PublicRestrictedFilterBranchType
    | Schema.Schema.Type<typeof PublicUnifiedEventsFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: readonly (
    | Schema.Schema.Type<typeof PublicPropertyFilterSchema>
    | Schema.Schema.Type<typeof PublicAssociationInListFilterSchema>
    | Schema.Schema.Type<typeof PublicPageViewAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicCtaAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicEventAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicFormSubmissionFilterSchema>
    | Schema.Schema.Type<typeof PublicFormSubmissionOnPageFilterSchema>
    | Schema.Schema.Type<typeof PublicIntegrationEventFilterSchema>
    | Schema.Schema.Type<typeof PublicEmailSubscriptionFilterSchema>
    | Schema.Schema.Type<typeof PublicCommunicationSubscriptionFilterSchema>
    | Schema.Schema.Type<typeof PublicSurveyMonkeyFilterSchema>
    | Schema.Schema.Type<typeof PublicSurveyMonkeyValueFilterSchema>
    | Schema.Schema.Type<typeof PublicWebinarFilterSchema>
    | Schema.Schema.Type<typeof PublicEmailEventFilterSchema>
    | Schema.Schema.Type<typeof PublicPrivacyAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicAdsSearchFilterSchema>
    | Schema.Schema.Type<typeof PublicAdsTimeFilterSchema>
    | Schema.Schema.Type<typeof PublicInListFilterSchema>
    | Schema.Schema.Type<typeof PublicUnifiedEventsFilterSchema>
    | Schema.Schema.Type<typeof PublicConstantFilterSchema>
  )[]
}

export const PublicRestrictedFilterBranchSchema: Schema.Codec<
  PublicRestrictedFilterBranchType,
  unknown
> = Schema.Struct({
  filterBranchOperator: Schema.String.annotate({
    description: 'A string representing the operator used within the filter branch.',
    jsonSchemaExamples: [null],
  }),
  filterBranchType: Schema.Literal('RESTRICTED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('RESTRICTED')))
    .annotate({
      description: "A string indicating the type of the filter branch. Defaults to 'RESTRICTED'.",
      jsonSchemaExamples: [null],
    }),
  filterBranches: Schema.Array(
    Schema.Union([
      Schema.suspend(() => PublicOrFilterBranchSchema),
      Schema.suspend(() => PublicAndFilterBranchSchema),
      Schema.suspend(() => PublicNotAllFilterBranchSchema),
      Schema.suspend(() => PublicNotAnyFilterBranchSchema),
      Schema.suspend(() => PublicRestrictedFilterBranchSchema),
      Schema.suspend(() => PublicUnifiedEventsFilterBranchSchema),
      Schema.suspend(() => PublicAssociationFilterBranchSchema),
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      "An array of nested filter branches. Each item can be one of several types, including 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', or 'PublicAssociationFilterBranch'.",
    jsonSchemaExamples: [null],
  }),
  filters: Schema.Array(
    Schema.Union([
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
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      "An array of filters applied within this branch. Each filter can be one of several types, such as 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', or 'PublicConstantFilter'.",
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicRestrictedFilterBranch' })

export type PublicRestrictedFilterBranch = Schema.Schema.Type<
  typeof PublicRestrictedFilterBranchSchema
>

type PublicUnifiedEventsFilterBranchType = {
  coalescingRefineBy?:
    | Schema.Schema.Type<typeof PublicNumOccurrencesRefineBySchema>
    | Schema.Schema.Type<typeof PublicSetOccurrencesRefineBySchema>
    | Schema.Schema.Type<typeof PublicRelativeComparativeTimestampRefineBySchema>
    | Schema.Schema.Type<typeof PublicRelativeRangedTimestampRefineBySchema>
    | Schema.Schema.Type<typeof PublicAbsoluteComparativeTimestampRefineBySchema>
    | Schema.Schema.Type<typeof PublicAbsoluteRangedTimestampRefineBySchema>
    | Schema.Schema.Type<typeof PublicAllHistoryRefineBySchema>
    | Schema.Schema.Type<typeof PublicTimePointOperationSchema>
    | Schema.Schema.Type<typeof PublicRangedTimeOperationSchema>
  eventTypeId: string
  filterBranchOperator: string
  filterBranchType: 'UNIFIED_EVENTS'
  filterBranches: readonly (
    | Schema.Schema.Type<typeof PublicOrFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicAndFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicNotAllFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicNotAnyFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicRestrictedFilterBranchSchema>
    | PublicUnifiedEventsFilterBranchType
    | Schema.Schema.Type<typeof PublicAssociationFilterBranchSchema>
  )[]
  filters: readonly (
    | Schema.Schema.Type<typeof PublicPropertyFilterSchema>
    | Schema.Schema.Type<typeof PublicAssociationInListFilterSchema>
    | Schema.Schema.Type<typeof PublicPageViewAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicCtaAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicEventAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicFormSubmissionFilterSchema>
    | Schema.Schema.Type<typeof PublicFormSubmissionOnPageFilterSchema>
    | Schema.Schema.Type<typeof PublicIntegrationEventFilterSchema>
    | Schema.Schema.Type<typeof PublicEmailSubscriptionFilterSchema>
    | Schema.Schema.Type<typeof PublicCommunicationSubscriptionFilterSchema>
    | Schema.Schema.Type<typeof PublicSurveyMonkeyFilterSchema>
    | Schema.Schema.Type<typeof PublicSurveyMonkeyValueFilterSchema>
    | Schema.Schema.Type<typeof PublicWebinarFilterSchema>
    | Schema.Schema.Type<typeof PublicEmailEventFilterSchema>
    | Schema.Schema.Type<typeof PublicPrivacyAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicAdsSearchFilterSchema>
    | Schema.Schema.Type<typeof PublicAdsTimeFilterSchema>
    | Schema.Schema.Type<typeof PublicInListFilterSchema>
    | Schema.Schema.Type<typeof PublicUnifiedEventsFilterSchema>
    | Schema.Schema.Type<typeof PublicConstantFilterSchema>
  )[]
  operator: 'HAS_COMPLETED' | 'HAS_NOT_COMPLETED'
  pruningRefineBy?:
    | Schema.Schema.Type<typeof PublicNumOccurrencesRefineBySchema>
    | Schema.Schema.Type<typeof PublicSetOccurrencesRefineBySchema>
    | Schema.Schema.Type<typeof PublicRelativeComparativeTimestampRefineBySchema>
    | Schema.Schema.Type<typeof PublicRelativeRangedTimestampRefineBySchema>
    | Schema.Schema.Type<typeof PublicAbsoluteComparativeTimestampRefineBySchema>
    | Schema.Schema.Type<typeof PublicAbsoluteRangedTimestampRefineBySchema>
    | Schema.Schema.Type<typeof PublicAllHistoryRefineBySchema>
    | Schema.Schema.Type<typeof PublicTimePointOperationSchema>
    | Schema.Schema.Type<typeof PublicRangedTimeOperationSchema>
}

export const PublicUnifiedEventsFilterBranchSchema: Schema.Codec<
  PublicUnifiedEventsFilterBranchType,
  unknown
> = Schema.Struct({
  coalescingRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        'An optional refinement criterion that allows for additional filtering based on coalescing logic. This can be one of several predefined refinement schemas.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventTypeId: Schema.String.annotate({
    description:
      'A string representing the unique identifier for the event type that this filter branch is targeting.',
    jsonSchemaExamples: [null],
  }),
  filterBranchOperator: Schema.String.annotate({
    description:
      'A string that specifies the operator used to combine multiple filter branches within this component.',
    jsonSchemaExamples: [null],
  }),
  filterBranchType: Schema.Literal('UNIFIED_EVENTS')
    .pipe(Schema.withDecodingDefault(Effect.succeed('UNIFIED_EVENTS')))
    .annotate({
      description:
        "A string indicating the type of filter branch, which is 'UNIFIED_EVENTS' for this component.",
      jsonSchemaExamples: [null],
    }),
  filterBranches: Schema.Array(
    Schema.Union([
      Schema.suspend(() => PublicOrFilterBranchSchema),
      Schema.suspend(() => PublicAndFilterBranchSchema),
      Schema.suspend(() => PublicNotAllFilterBranchSchema),
      Schema.suspend(() => PublicNotAnyFilterBranchSchema),
      Schema.suspend(() => PublicRestrictedFilterBranchSchema),
      Schema.suspend(() => PublicUnifiedEventsFilterBranchSchema),
      Schema.suspend(() => PublicAssociationFilterBranchSchema),
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of nested filter branches, each of which can be a complex filter structure involving various logical operators.',
    jsonSchemaExamples: [null],
  }),
  filters: Schema.Array(
    Schema.Union([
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
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of filters that apply specific conditions to the unified events. Each filter can be one of several types, such as property filters or event analytics filters.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals(['HAS_COMPLETED', 'HAS_NOT_COMPLETED']).annotate({
    description:
      "A string that specifies the logical operator for the filter branch, with valid values including 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
    jsonSchemaExamples: [null],
  }),
  pruningRefineBy: Schema.optionalKey(
    Schema.Union([
      PublicNumOccurrencesRefineBySchema,
      PublicSetOccurrencesRefineBySchema,
      PublicRelativeComparativeTimestampRefineBySchema,
      PublicRelativeRangedTimestampRefineBySchema,
      PublicAbsoluteComparativeTimestampRefineBySchema,
      PublicAbsoluteRangedTimestampRefineBySchema,
      PublicAllHistoryRefineBySchema,
      PublicTimePointOperationSchema,
      PublicRangedTimeOperationSchema,
    ]).annotate({
      description:
        'An optional refinement criterion that allows for additional filtering based on pruning logic. This can be one of several predefined refinement schemas.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({
    description:
      "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicUnifiedEventsFilterBranch' })

export type PublicUnifiedEventsFilterBranch = Schema.Schema.Type<
  typeof PublicUnifiedEventsFilterBranchSchema
>

type PublicAssociationFilterBranchType = {
  associationCategory: string
  associationTypeId: number
  filterBranchOperator: string
  filterBranchType: 'ASSOCIATION'
  filterBranches: readonly (
    | Schema.Schema.Type<typeof PublicOrFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicAndFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicNotAllFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicNotAnyFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicRestrictedFilterBranchSchema>
    | Schema.Schema.Type<typeof PublicUnifiedEventsFilterBranchSchema>
    | PublicAssociationFilterBranchType
  )[]
  filters: readonly (
    | Schema.Schema.Type<typeof PublicPropertyFilterSchema>
    | Schema.Schema.Type<typeof PublicAssociationInListFilterSchema>
    | Schema.Schema.Type<typeof PublicPageViewAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicCtaAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicEventAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicFormSubmissionFilterSchema>
    | Schema.Schema.Type<typeof PublicFormSubmissionOnPageFilterSchema>
    | Schema.Schema.Type<typeof PublicIntegrationEventFilterSchema>
    | Schema.Schema.Type<typeof PublicEmailSubscriptionFilterSchema>
    | Schema.Schema.Type<typeof PublicCommunicationSubscriptionFilterSchema>
    | Schema.Schema.Type<typeof PublicSurveyMonkeyFilterSchema>
    | Schema.Schema.Type<typeof PublicSurveyMonkeyValueFilterSchema>
    | Schema.Schema.Type<typeof PublicWebinarFilterSchema>
    | Schema.Schema.Type<typeof PublicEmailEventFilterSchema>
    | Schema.Schema.Type<typeof PublicPrivacyAnalyticsFilterSchema>
    | Schema.Schema.Type<typeof PublicAdsSearchFilterSchema>
    | Schema.Schema.Type<typeof PublicAdsTimeFilterSchema>
    | Schema.Schema.Type<typeof PublicInListFilterSchema>
    | Schema.Schema.Type<typeof PublicUnifiedEventsFilterSchema>
    | Schema.Schema.Type<typeof PublicConstantFilterSchema>
  )[]
  objectTypeId: string
  operator: string
}

export const PublicAssociationFilterBranchSchema: Schema.Codec<
  PublicAssociationFilterBranchType,
  unknown
> = Schema.Struct({
  associationCategory: Schema.String.annotate({
    description: 'A string indicating the category of the association.',
    jsonSchemaExamples: [null],
  }),
  associationTypeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the ID of the association type.',
    jsonSchemaExamples: [null],
  }),
  filterBranchOperator: Schema.String.annotate({
    description: 'A string representing the operator used to combine the filter branches.',
    jsonSchemaExamples: [null],
  }),
  filterBranchType: Schema.Literal('ASSOCIATION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ASSOCIATION')))
    .annotate({
      description:
        "A string indicating the type of filter branch, which is 'ASSOCIATION' by default.",
      jsonSchemaExamples: [null],
    }),
  filterBranches: Schema.Array(
    Schema.Union([
      Schema.suspend(() => PublicOrFilterBranchSchema),
      Schema.suspend(() => PublicAndFilterBranchSchema),
      Schema.suspend(() => PublicNotAllFilterBranchSchema),
      Schema.suspend(() => PublicNotAnyFilterBranchSchema),
      Schema.suspend(() => PublicRestrictedFilterBranchSchema),
      Schema.suspend(() => PublicUnifiedEventsFilterBranchSchema),
      Schema.suspend(() => PublicAssociationFilterBranchSchema),
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of filter branches that can include various types of branches such as OR, AND, NOT_ALL, NOT_ANY, RESTRICTED, UNIFIED_EVENTS, and ASSOCIATION.',
    jsonSchemaExamples: [null],
  }),
  filters: Schema.Array(
    Schema.Union([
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
    ]).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of filters that can include different types of filters such as property filters, association filters, and various analytics filters.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description: 'A string representing the ID of the object type involved in the association.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the filter branch.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({
    description:
      'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
    jsonSchemaExamples: [null],
  })
  .annotate({ identifier: 'PublicAssociationFilterBranch' })

export type PublicAssociationFilterBranch = Schema.Schema.Type<
  typeof PublicAssociationFilterBranchSchema
>

export const PublicApprovalStageRuleSchema = Schema.Struct({
  approvalComment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that allows for an optional comment or note regarding the approval process.',
      jsonSchemaExamples: [null],
    }),
  ),
  approvalMode: Schema.Literals(['ALL', 'ANY']).annotate({
    description:
      "Specifies the mode of approval required. It can be either 'ALL', meaning all approvers must approve, or 'ANY', meaning any one approver can approve. It is a string.",
    jsonSchemaExamples: [null],
  }),
  approverUserIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of user IDs representing the users who are designated as approvers for this stage. Each user ID is a string.',
    jsonSchemaExamples: [null],
  }),
  conditionalApprovalFilterBranch: Schema.optionalKey(
    Schema.Union([
      PublicOrFilterBranchSchema,
      PublicAndFilterBranchSchema,
      PublicNotAllFilterBranchSchema,
      PublicNotAnyFilterBranchSchema,
      PublicRestrictedFilterBranchSchema,
      PublicUnifiedEventsFilterBranchSchema,
      PublicAssociationFilterBranchSchema,
    ]).annotate({
      description:
        'Defines the conditions under which the approval is required. It can be one of several filter branch types, such as PublicOrFilterBranch or PublicAndFilterBranch, which determine the logical conditions for approval.',
      jsonSchemaExamples: [null],
    }),
  ),
  pipelineStageId: Schema.String.annotate({
    description:
      'The unique identifier for the pipeline stage that this approval rule applies to. It is a string.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PublicApprovalStageRule' })

export type PublicApprovalStageRule = Schema.Schema.Type<typeof PublicApprovalStageRuleSchema>

export const PublicApprovalStageRuleRequestSchema = Schema.Struct({
  approvalComment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that allows an optional comment to be added to the approval rule.',
      jsonSchemaExamples: [null],
    }),
  ),
  approvalMode: Schema.Literals(['ALL', 'ANY']).annotate({
    description:
      "Specifies the mode of approval required. It can be either 'ALL', meaning all specified users must approve, or 'ANY', meaning any one of the specified users can approve.",
    jsonSchemaExamples: [null],
  }),
  approverUserIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of user IDs representing the users who are authorized to approve the stage transition. Each ID is a string.',
    jsonSchemaExamples: [null],
  }),
  conditionalApprovalFilterBranch: Schema.optionalKey(
    Schema.Union([
      PublicOrFilterBranchSchema,
      PublicAndFilterBranchSchema,
      PublicNotAllFilterBranchSchema,
      PublicNotAnyFilterBranchSchema,
      PublicRestrictedFilterBranchSchema,
      PublicUnifiedEventsFilterBranchSchema,
      PublicAssociationFilterBranchSchema,
    ]).annotate({
      description:
        'Defines conditional logic for the approval process using a filter branch. It can be one of several types, such as PublicOrFilterBranch or PublicAndFilterBranch, to specify complex approval conditions.',
      jsonSchemaExamples: [null],
    }),
  ),
  pipelineStageId: Schema.String.annotate({
    description:
      'The unique identifier for the pipeline stage that the approval rule applies to. It is a string.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PublicApprovalStageRuleRequest' })

export type PublicApprovalStageRuleRequest = Schema.Schema.Type<
  typeof PublicApprovalStageRuleRequestSchema
>

export const PublicCreateApprovalRequestSchema = Schema.Struct({
  objectId: Schema.Union([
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
        'The unique identifier of the object for which the approval request is being created. It is an integer formatted as int64.',
      jsonSchemaExamples: [null],
    }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PublicCreateApprovalRequest' })

export type PublicCreateApprovalRequest = Schema.Schema.Type<
  typeof PublicCreateApprovalRequestSchema
>

export const PublicSequenceValidationRuleSchema = Schema.Struct({
  enabledForAllStages: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the validation rule is enabled for all stages in the pipeline.',
    jsonSchemaExamples: [null],
  }),
  pipelineStageIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the specific pipeline stage IDs for which the validation rule is applicable.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PublicSequenceValidationRule' })

export type PublicSequenceValidationRule = Schema.Schema.Type<
  typeof PublicSequenceValidationRuleSchema
>

export const PublicObjectCreationRuleSchema = Schema.Struct({
  pipelineStageIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the IDs of pipeline stages where objects can be created.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PublicObjectCreationRule' })

export type PublicObjectCreationRule = Schema.Schema.Type<typeof PublicObjectCreationRuleSchema>

export const PublicGovernanceValidationRulesSchema = Schema.Struct({
  noBackwardsMovementRule: PublicSequenceValidationRuleSchema,
  noSkippingStagesRule: PublicSequenceValidationRuleSchema,
  objectCreationRule: PublicObjectCreationRuleSchema,
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PublicGovernanceValidationRules' })

export type PublicGovernanceValidationRules = Schema.Schema.Type<
  typeof PublicGovernanceValidationRulesSchema
>

export const PublicObjectApprovalStatusSchema = Schema.Struct({
  approvalId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier for the approval process instance associated with this object.',
      jsonSchemaExamples: [null],
    }),
  ),
  approvalStatus: Schema.Literals([
    'APPROVED',
    'NO_APPROVAL_NEEDED',
    'NOT_APPLICABLE',
    'PENDING',
    'REJECTED',
  ]).annotate({
    description:
      'The current approval status of the object. This indicates whether the object is approved, pending approval, or rejected.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when this approval status record was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this approval status object.',
    jsonSchemaExamples: [null],
  }),
  objectId: Schema.String.annotate({
    description: 'The unique identifier of the object whose approval status is being tracked.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description:
      'The type identifier of the object, indicating what kind of object is being approved.',
    jsonSchemaExamples: [null],
  }),
  pipelineId: Schema.String.annotate({
    description: 'The unique identifier of the pipeline in which the object is located.',
    jsonSchemaExamples: [null],
  }),
  pipelineStageId: Schema.String.annotate({
    description: 'The unique identifier of the pipeline stage where the object currently resides.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when this approval status record was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PublicObjectApprovalStatus' })

export type PublicObjectApprovalStatus = Schema.Schema.Type<typeof PublicObjectApprovalStatusSchema>

export const PublicPipelineRulesSchema = Schema.Struct({
  approvalStage: Schema.optionalKey(PublicApprovalStageRuleSchema),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the pipeline rule was created.',
    jsonSchemaExamples: [null],
  }),
  governanceValidationRules: PublicGovernanceValidationRulesSchema,
  id: Schema.String.annotate({
    description: 'The unique identifier for the pipeline rule.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description: 'The identifier for the type of object the pipeline rule is associated with.',
    jsonSchemaExamples: [null],
  }),
  pipelineId: Schema.String.annotate({
    description: 'The unique identifier for the pipeline to which the rule applies.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the pipeline rule was last updated.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PublicPipelineRules' })

export type PublicPipelineRules = Schema.Schema.Type<typeof PublicPipelineRulesSchema>

export const PublicPipelineRulesPatchRequestSchema = Schema.Struct({
  approvalStage: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'A rule that defines the approval process for a specific pipeline stage. It is defined using the PublicApprovalStageRuleRequest schema.',
      jsonSchemaExamples: [null],
    }),
  ),
  noBackwardsMovementRule: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'A rule that prevents moving backwards in the pipeline stages. It is defined using the PublicSequenceValidationRule schema.',
      jsonSchemaExamples: [null],
    }),
  ),
  noSkippingStagesRule: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'A rule that prevents skipping stages in the pipeline. It is defined using the PublicSequenceValidationRule schema.',
      jsonSchemaExamples: [null],
    }),
  ),
  objectCreationRule: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'A rule that specifies conditions for object creation within the pipeline. It is defined using the PublicObjectCreationRule schema.',
      jsonSchemaExamples: [null],
    }),
  ),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PublicPipelineRulesPatchRequest' })

export type PublicPipelineRulesPatchRequest = Schema.Schema.Type<
  typeof PublicPipelineRulesPatchRequestSchema
>

export const PublicPipelineRulesUpdateRequestSchema = Schema.Struct({
  approvalStage: Schema.optionalKey(PublicApprovalStageRuleRequestSchema),
  governanceValidationRules: PublicGovernanceValidationRulesSchema,
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PublicPipelineRulesUpdateRequest' })

export type PublicPipelineRulesUpdateRequest = Schema.Schema.Type<
  typeof PublicPipelineRulesUpdateRequestSchema
>

export const PublicStagePermissionSchema = Schema.Struct({
  label: Schema.String.annotate({
    description:
      "A descriptive label for the stage, used for display purposes. It is a string that helps identify the stage's purpose or function.",
    jsonSchemaExamples: [null],
  }),
  permissionMode: Schema.Literals(['OPEN', 'RESTRICTED']).annotate({
    description:
      "Defines the mode of permission for the stage. It is a string that can be either 'OPEN' or 'RESTRICTED', indicating whether the stage is accessible to all users or restricted to certain users or teams.",
    jsonSchemaExamples: [null],
  }),
  pipelineStageId: Schema.String.annotate({
    description:
      'The unique identifier for the pipeline stage. It is a string that distinguishes this stage from others within the pipeline.',
    jsonSchemaExamples: [null],
  }),
  superAdmin: Schema.Boolean.annotate({
    description:
      'A boolean value indicating whether super administrators have access to this stage. If true, super admins can access the stage regardless of other permissions.',
    jsonSchemaExamples: [null],
  }),
  teamIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the IDs of teams that have access to this stage. This property is used to specify which teams are allowed to interact with the stage.',
    jsonSchemaExamples: [null],
  }),
  userIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the IDs of individual users who have access to this stage. This property allows for specifying user-level access control.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PublicStagePermission' })

export type PublicStagePermission = Schema.Schema.Type<typeof PublicStagePermissionSchema>

export const PublicPipelineStagePermissionsSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when these permissions were created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for this set of pipeline stage permissions.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description: 'The identifier for the type of object associated with these permissions.',
    jsonSchemaExamples: [null],
  }),
  pipelineId: Schema.String.annotate({
    description: 'The unique identifier for the pipeline to which these stage permissions apply.',
    jsonSchemaExamples: [null],
  }),
  stages: Schema.Array(PublicStagePermissionSchema).annotate({
    description:
      'An array of stage permissions, each defining access rules for a specific stage within the pipeline.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when these permissions were last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PublicPipelineStagePermissions' })

export type PublicPipelineStagePermissions = Schema.Schema.Type<
  typeof PublicPipelineStagePermissionsSchema
>

export const PublicStagePermissionRequestSchema = Schema.Struct({
  permissionMode: Schema.Literals(['OPEN', 'RESTRICTED']).annotate({
    description:
      "The mode of permission for the stage. It is a string that can be either 'OPEN' or 'RESTRICTED', indicating the level of access allowed.",
    jsonSchemaExamples: [null],
  }),
  pipelineStageId: Schema.String.annotate({
    description:
      'The unique identifier for the pipeline stage. It is a string that specifies which stage the permissions apply to.',
    jsonSchemaExamples: [null],
  }),
  superAdmin: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether super admin users have permission to edit the stage.',
    jsonSchemaExamples: [null],
  }),
  teamIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the IDs of teams that have permission to edit the stage.',
    jsonSchemaExamples: [null],
  }),
  userIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the IDs of individual users who have permission to edit the stage.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PublicStagePermissionRequest' })

export type PublicStagePermissionRequest = Schema.Schema.Type<
  typeof PublicStagePermissionRequestSchema
>

export const PublicPipelineStagePermissionsUpdateRequestSchema = Schema.Struct({
  stages: Schema.Array(PublicStagePermissionRequestSchema).annotate({
    description:
      'An array of stage permission requests, each defined by the PublicStagePermissionRequest schema. This property specifies the permissions to be updated for each stage in the pipeline.',
    jsonSchemaExamples: [null],
  }),
})
  .annotate({ jsonSchemaExamples: [null] })
  .annotate({ identifier: 'PublicPipelineStagePermissionsUpdateRequest' })

export type PublicPipelineStagePermissionsUpdateRequest = Schema.Schema.Type<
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
  content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)), example: null } },
}
