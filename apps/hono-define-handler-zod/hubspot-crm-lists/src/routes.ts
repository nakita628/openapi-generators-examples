import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description:
          'A string token used as a cursor to retrieve the next page of results. It is returned as the `paging.next.after` JSON property in a paged response.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A URL string that provides a direct link to the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description:
          'A string token used to identify the position in the list before the current page, enabling navigation to the previous page.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A URL string that provides a direct link to the previous page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })

export type PreviousPage = z.infer<typeof PreviousPageSchema>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging = z.infer<typeof PagingSchema>

export const JoinTimeAndRecordIdSchema = z
  .object({
    membershipTimestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The timestamp indicating when the record was added to the list. It is represented as a string in date-time format.',
        examples: [null],
      }),
    recordId: z
      .string()
      .meta({
        description:
          'The unique identifier for the record within the list. It is represented as a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type JoinTimeAndRecordId = z.infer<typeof JoinTimeAndRecordIdSchema>

export const ApiCollectionResponseJoinTimeAndRecordIdSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(JoinTimeAndRecordIdSchema)
      .meta({
        description: 'An array of objects, each containing join time and record ID information.',
        examples: [null],
      }),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the total number of results available.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ApiCollectionResponseJoinTimeAndRecordId = z.infer<
  typeof ApiCollectionResponseJoinTimeAndRecordIdSchema
>

export const RecordListMembershipSchema = z
  .object({
    firstAddedTimestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the record was first added to the list, in ISO 8601 format.',
        examples: [null],
      }),
    isPublicList: z
      .boolean()
      .meta({ description: 'A boolean indicating whether the list is public.', examples: [null] })
      .exactOptional(),
    lastAddedTimestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the record was last added to the list, in ISO 8601 format.',
        examples: [null],
      }),
    listId: z
      .string()
      .meta({
        description: 'The unique identifier of the list. It is a string value.',
        examples: [null],
      }),
    listVersion: z
      .int32()
      .meta({
        description: 'The version number of the list, represented as an integer.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type RecordListMembership = z.infer<typeof RecordListMembershipSchema>

export const ApiCollectionResponseRecordListMembershipSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(RecordListMembershipSchema)
      .meta({
        description:
          'An array of record list memberships, each detailing the membership of a record in a list.',
        examples: [null],
      }),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the total number of record list memberships available.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ApiCollectionResponseRecordListMembership = z.infer<
  typeof ApiCollectionResponseRecordListMembershipSchema
>

export const RecordIdInputSchema = z
  .object({
    objectTypeId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the object type associated with the record.',
        examples: [null],
      }),
    recordId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the record.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type RecordIdInput = z.infer<typeof RecordIdInputSchema>

export const BatchInputRecordIdInputSchema = z
  .object({
    inputs: z
      .array(RecordIdInputSchema)
      .meta({
        description:
          'An array of record ID inputs. Each element is a string representing a unique record ID to be processed in the batch operation.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchInputRecordIdInput = z.infer<typeof BatchInputRecordIdInputSchema>

export const RecordIdWithMembershipsSchema = z
  .object({
    objectTypeId: z
      .string()
      .meta({
        description:
          'The identifier for the type of object the record belongs to, represented as a string.',
        examples: [null],
      }),
    recordId: z
      .string()
      .meta({
        description: 'The unique identifier for the record, represented as a string.',
        examples: [null],
      }),
    recordListMemberships: z
      .array(RecordListMembershipSchema)
      .meta({
        description:
          'An array of memberships indicating the lists the record is part of, each containing details like list ID, version, and timestamps of when the record was added.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type RecordIdWithMemberships = z.infer<typeof RecordIdWithMembershipsSchema>

export const BatchResponseRecordIdWithMembershipsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was completed, in ISO 8601 format.',
        examples: [null],
      }),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description: 'An object containing additional links related to the batch operation.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(RecordIdWithMembershipsSchema)
      .meta({
        description:
          'An array of results from the batch operation, each containing record IDs and their associated memberships.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch operation started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseRecordIdWithMemberships = z.infer<
  typeof BatchResponseRecordIdWithMembershipsSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'A string representing a specific error code that identifies the type of error.',
        examples: [null],
      })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional context about the error, represented as a map of strings to arrays of strings, which can include specific parameters or values related to the error.',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description:
          "A string indicating the location where the error occurred, such as 'query', 'header', or 'body'.",
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A string containing a human-readable description of the error.',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'An object providing additional categorization of the error, which may contain further details.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const StandardErrorSchema = z
  .object({
    category: z
      .string()
      .meta({
        description: 'A string indicating the general category of the error.',
        examples: [null],
      }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional context about the error, represented as a map of strings to arrays of strings.',
        examples: [null],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects that provide more specific details about individual errors.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'A string that uniquely identifies the error instance.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing related links, represented as a map of strings to strings.',
        examples: [null],
      }),
    message: z
      .string()
      .meta({
        description: 'A string containing a human-readable explanation of the error.',
        examples: [null],
      }),
    status: z
      .string()
      .meta({
        description: 'A string representing the HTTP status code associated with the error.',
        examples: [null],
      }),
    subCategory: z
      .object({})
      .meta({
        description: 'An object providing additional categorization of the error.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ description: 'Ye olde error', examples: [null] })

export type StandardError = z.infer<typeof StandardErrorSchema>

export const BatchResponseRecordIdWithMembershipsWithErrorsSchema = z
  .object({
    completedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch process was completed, in ISO 8601 format.',
        examples: [null],
      }),
    errors: z
      .array(StandardErrorSchema)
      .meta({
        description:
          'An array of errors that occurred during the batch process. Each item in the array is a reference to a StandardError schema.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional links related to the batch process. Each key-value pair represents a link name and its URL.',
        examples: [null],
      })
      .exactOptional(),
    numErrors: z
      .int32()
      .meta({
        description: 'The total number of errors encountered during the batch process.',
        examples: [null],
      })
      .exactOptional(),
    requestedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch process was requested, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    results: z
      .array(RecordIdWithMembershipsSchema)
      .meta({
        description:
          'An array of results containing record IDs with their memberships. Each item in the array is a reference to a RecordIdWithMemberships schema.',
        examples: [null],
      }),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the batch process started, in ISO 8601 format.',
        examples: [null],
      }),
    status: z
      .enum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'])
      .meta({
        description:
          "The current status of the batch process. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BatchResponseRecordIdWithMembershipsWithErrors = z.infer<
  typeof BatchResponseRecordIdWithMembershipsWithErrorsSchema
>

export const ErrorSchema = z
  .object({
    category: z
      .string()
      .meta({ description: 'A string indicating the category of the error.', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional context about the error, represented as a map of key-value pairs.',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the error instance, used for tracking and debugging purposes.',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({
        description:
          'An array of ErrorDetail objects, each providing additional information about specific errors that occurred.',
        examples: [null],
      })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing related links, represented as a map of link names to URLs.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A string that provides a human-readable description of the error.',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description:
          'An object representing a more specific classification of the error within its category.',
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

export type Error = z.infer<typeof ErrorSchema>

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
        description:
          "A string indicating the type of refinement, which is 'NUM_OCCURRENCES' by default.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a refinement criterion based on the number of occurrences, used in filtering operations within the ListAppService API. This component is typically used to specify the minimum and maximum number of times an event or condition should occur.',
    examples: [null],
  })

export type PublicNumOccurrencesRefineBy = z.infer<typeof PublicNumOccurrencesRefineBySchema>

export const PublicSetOccurrencesRefineBySchema = z
  .object({
    setType: z
      .string()
      .meta({
        description: 'A string specifying the set type used for the refinement.',
        examples: [null],
      }),
    type: z
      .literal('SET_OCCURRENCES')
      .default('SET_OCCURRENCES')
      .meta({
        description: "A string indicating the type of refinement, which is 'SET_OCCURRENCES'.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a refinement criterion for filtering based on a set number of occurrences. This component is used within filter operations to specify how occurrences should be refined.',
    examples: [null],
  })

export type PublicSetOccurrencesRefineBy = z.infer<typeof PublicSetOccurrencesRefineBySchema>

export const PublicTimeOffsetSchema = z
  .object({
    amount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer specifying the amount of time units to offset.',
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
          "A string representing the unit of time for the offset. Valid values include 'MINUTE', 'HOUR', 'DAY', 'WEEK', 'MONTH', 'QUARTER', and 'YEAR'.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicTimeOffset component represents a time offset used in various operations within the API. It is used to specify a direction, unit, and amount of time to offset, typically in contexts where relative time calculations are needed.',
    examples: [null],
  })

export type PublicTimeOffset = z.infer<typeof PublicTimeOffsetSchema>

export const PublicRelativeComparativeTimestampRefineBySchema = z
  .object({
    comparison: z
      .string()
      .meta({
        description: 'A string that defines the comparison operation to be used in the refinement.',
        examples: [null],
      }),
    timeOffset: PublicTimeOffsetSchema,
    type: z
      .literal('RELATIVE_COMPARATIVE')
      .default('RELATIVE_COMPARATIVE')
      .meta({
        description:
          "A string that specifies the type of refinement, with the default value 'RELATIVE_COMPARATIVE'.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a refinement criterion for timestamp-based filters in a relative comparative manner. This component is used to specify conditions for filtering data based on relative time comparisons.',
    examples: [null],
  })

export type PublicRelativeComparativeTimestampRefineBy = z.infer<
  typeof PublicRelativeComparativeTimestampRefineBySchema
>

export const PublicRelativeRangedTimestampRefineBySchema = z
  .object({
    lowerBoundOffset: PublicTimeOffsetSchema,
    rangeType: z
      .string()
      .meta({
        description: 'A string that specifies the type of range being applied.',
        examples: [null],
      }),
    type: z
      .literal('RELATIVE_RANGED')
      .default('RELATIVE_RANGED')
      .meta({
        description:
          "A string indicating the type of refinement, with a default value of 'RELATIVE_RANGED'.",
        examples: [null],
      }),
    upperBoundOffset: PublicTimeOffsetSchema,
  })
  .meta({
    description:
      'Represents a refinement filter for timestamp-based criteria within a relative range. It is used in scenarios where filtering by a time range relative to the current time is necessary.',
    examples: [null],
  })

export type PublicRelativeRangedTimestampRefineBy = z.infer<
  typeof PublicRelativeRangedTimestampRefineBySchema
>

export const PublicAbsoluteComparativeTimestampRefineBySchema = z
  .object({
    comparison: z
      .string()
      .meta({
        description:
          'A string representing the comparison operation to be performed with the timestamp.',
        examples: [null],
      }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the specific timestamp to be used in the comparison, typically expressed as a Unix timestamp in milliseconds.',
        examples: [null],
      }),
    type: z
      .literal('ABSOLUTE_COMPARATIVE')
      .default('ABSOLUTE_COMPARATIVE')
      .meta({
        description:
          "A string representing the type of refinement, which is 'ABSOLUTE_COMPARATIVE' by default.",
        examples: [null],
      }),
  })
  .meta({
    description:
      "The PublicAbsoluteComparativeTimestampRefineBy component is used to refine timestamp-based filters in HubSpot's ListAppService API. It specifies an absolute timestamp and a comparison type to filter data based on specific time criteria.",
    examples: [null],
  })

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
          'An integer representing the lower bound of the timestamp range, in Unix time format (milliseconds).',
        examples: [null],
      }),
    rangeType: z
      .string()
      .meta({
        description: 'A string that specifies the type of range being used in the filter.',
        examples: [null],
      }),
    type: z
      .literal('ABSOLUTE_RANGED')
      .default('ABSOLUTE_RANGED')
      .meta({
        description:
          "A string that indicates the type of refine by operation, which is 'ABSOLUTE_RANGED'.",
        examples: [null],
      }),
    upperTimestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the upper bound of the timestamp range, in Unix time format (milliseconds).',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicAbsoluteRangedTimestampRefineBy component is used to define a filter based on an absolute time range. It specifies a fixed lower and upper timestamp to refine results in API requests, particularly for filtering data within a specific time period.',
    examples: [null],
  })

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
          "A string that specifies the type of refinement, with a default value of 'ALL_HISTORY'.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicAllHistoryRefineBy component is used to specify a refinement criterion that considers all historical data. It is typically used within filter operations to ensure that all past occurrences are taken into account.',
    examples: [null],
  })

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
        description: "A string indicating the type of time reference, typically set to 'DATE'.",
        examples: [null],
      }),
    timezoneSource: z
      .string()
      .meta({
        description: 'A string representing the source of the timezone information.',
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
        description: 'A string specifying the identifier for the timezone.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicDatePoint component represents a specific point in time, defined by various time-related properties. It is used within the API to specify or reference exact dates and times, potentially for operations that require precise time points.',
    examples: [null],
  })

export type PublicDatePoint = z.infer<typeof PublicDatePointSchema>

export const PublicNowReferenceSchema = z
  .object({
    hour: z
      .int32()
      .meta({
        description: 'An integer representing the hour part of the current time.',
        examples: [null],
      })
      .exactOptional(),
    millisecond: z
      .int32()
      .meta({
        description: 'An integer representing the millisecond part of the current time.',
        examples: [null],
      })
      .exactOptional(),
    minute: z
      .int32()
      .meta({
        description: 'An integer representing the minute part of the current time.',
        examples: [null],
      })
      .exactOptional(),
    referenceType: z
      .literal('NOW')
      .default('NOW')
      .meta({
        description:
          "A string that indicates the type of reference. The default value is 'NOW', and it is used to specify that the reference is to the current time.",
        examples: [null],
      }),
    second: z
      .int32()
      .meta({
        description: 'An integer representing the second part of the current time.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicNowReference component represents a reference to the current time, used within the API to specify or manipulate time-related data. It is utilized in scenarios where the current time is needed as a reference point, such as in time-based operations or calculations.',
    examples: [null],
  })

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

export type PublicTodayReference = z.infer<typeof PublicTodayReferenceSchema>

export const PublicWeekReferenceSchema = z
  .object({
    dayOfWeek: z
      .enum(['FRIDAY', 'MONDAY', 'SATURDAY', 'SUNDAY', 'THURSDAY', 'TUESDAY', 'WEDNESDAY'])
      .meta({ description: 'An integer representing the day of the week.', examples: [null] }),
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
    referenceType: z
      .literal('WEEK')
      .default('WEEK')
      .meta({
        description:
          "A string indicating the type of reference, which is 'WEEK' for this component.",
        examples: [null],
      }),
    second: z
      .int32()
      .meta({ description: 'An integer representing the second of the minute.', examples: [null] })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a reference to a specific week, including detailed time components. This component is used to specify a particular week and time within that week in various API operations.',
    examples: [null],
  })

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
      .literal('FISCAL_QUARTER')
      .default('FISCAL_QUARTER')
      .meta({
        description: "A string indicating the type of reference, which is 'FISCAL_QUARTER'.",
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
        description: "A string that indicates the type of reference, which is 'FISCAL_YEAR'.",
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
        description: "A string that specifies the type of reference, which is 'YEAR' by default.",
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

export type PublicYearReference = z.infer<typeof PublicYearReferenceSchema>

export const PublicQuarterReferenceSchema = z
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
        description: "A string indicating the type of reference, with a default value of 'MONTH'.",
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

export type PublicMonthReference = z.infer<typeof PublicMonthReferenceSchema>

export const PublicIndexOffsetSchema = z
  .object({
    days: z
      .int32()
      .meta({
        description: 'An integer representing the number of days to offset.',
        examples: [null],
      })
      .exactOptional(),
    hours: z
      .int32()
      .meta({
        description: 'An integer representing the number of hours to offset.',
        examples: [null],
      })
      .exactOptional(),
    milliseconds: z
      .int32()
      .meta({
        description: 'An integer representing the number of milliseconds to offset.',
        examples: [null],
      })
      .exactOptional(),
    minutes: z
      .int32()
      .meta({
        description: 'An integer representing the number of minutes to offset.',
        examples: [null],
      })
      .exactOptional(),
    months: z
      .int32()
      .meta({
        description: 'An integer representing the number of months to offset.',
        examples: [null],
      })
      .exactOptional(),
    quarters: z
      .int32()
      .meta({
        description: 'An integer representing the number of quarters to offset.',
        examples: [null],
      })
      .exactOptional(),
    seconds: z
      .int32()
      .meta({
        description: 'An integer representing the number of seconds to offset.',
        examples: [null],
      })
      .exactOptional(),
    weeks: z
      .int32()
      .meta({
        description: 'An integer representing the number of weeks to offset.',
        examples: [null],
      })
      .exactOptional(),
    years: z
      .int32()
      .meta({
        description: 'An integer representing the number of years to offset.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicIndexOffset component represents a set of time offsets used in various time-related operations within the API. It is utilized to specify adjustments in time units such as years, months, days, etc., and can be used in contexts where time manipulation is required.',
    examples: [null],
  })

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
          "An object that defines the reference point for the indexed time, which can be one of several predefined references like 'now', 'today', or a specific fiscal period.",
        examples: [null],
      }),
    offset: PublicIndexOffsetSchema.exactOptional(),
    timeType: z
      .literal('INDEXED')
      .default('INDEXED')
      .meta({
        description:
          "A string indicating the type of time point, with a default value of 'INDEXED'.",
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
      .meta({ description: 'A string specifying the ID of the timezone.', examples: [null] }),
  })
  .meta({
    description:
      "Represents a specific point in time indexed by a reference, used within the API to define time-related operations or filters. It is utilized in contexts where a time point needs to be specified relative to a known index, such as 'now' or 'today'.",
    examples: [null],
  })

export type PublicIndexedTimePoint = z.infer<typeof PublicIndexedTimePointSchema>

export const PublicPropertyReferencedTimeSchema = z
  .object({
    property: z
      .string()
      .meta({
        description: 'A string representing the property that is used to reference the time.',
        examples: [null],
      }),
    referenceType: z
      .string()
      .meta({
        description:
          "A string indicating the type of reference, with a default value of 'PROPERTY_REFERENCE'.",
        examples: [null],
      }),
    timeType: z
      .literal('PROPERTY_REFERENCED')
      .default('PROPERTY_REFERENCED')
      .meta({
        description:
          "A string indicating the type of time reference. It defaults to 'PROPERTY_REFERENCE'.",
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
      .meta({ description: 'A string specifying the ID of the timezone.', examples: [null] }),
  })
  .meta({
    description:
      'The PublicPropertyReferencedTime component represents a specific point in time that is determined by a property value. It is used within the API to specify time-related operations or filters that are based on property values.',
    examples: [null],
  })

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
          'A boolean indicating whether to include objects that have no value set for the time point.',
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
        description: 'A string representing the operator used in the time point operation.',
        examples: [null],
      }),
    propertyParser: z
      .string()
      .meta({
        description:
          'A string representing the parser used for the property in the time point operation.',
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
          'An object representing the specific time point used in the operation. It can be one of several types, such as a date point, indexed time point, or property-referenced time.',
        examples: [null],
      }),
    type: z
      .string()
      .meta({
        description: 'A string indicating the specific type of the time point operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a time point operation used in filtering or querying data based on specific time-related criteria. This component is typically used in scenarios where time-based operations are required, such as filtering records by a specific date or time point.',
    examples: [null],
  })

export type PublicTimePointOperation = z.infer<typeof PublicTimePointOperationSchema>

export const PublicRangedTimeOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set should be included in the operation.',
        examples: [null],
      }),
    lowerBoundEndpointBehavior: z
      .string()
      .meta({
        description:
          'A string specifying the behavior of the lower bound endpoint in the time range.',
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
          'An object representing the lower bound time point of the range, which can be a date point, indexed time point, or property-referenced time.',
        examples: [null],
      }),
    operationType: z
      .string()
      .meta({
        description:
          'A string indicating the operation type, which is related to time range operations.',
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the time range operation.',
        examples: [null],
      }),
    propertyParser: z
      .string()
      .meta({
        description: 'A string that defines the property parser used in the operation.',
        examples: [null],
      })
      .exactOptional(),
    type: z
      .literal('TIME_RANGED')
      .default('TIME_RANGED')
      .meta({
        description: "A string indicating the type of operation, which is 'TIME_RANGED'.",
        examples: [null],
      }),
    upperBoundEndpointBehavior: z
      .string()
      .meta({
        description:
          'A string specifying the behavior of the upper bound endpoint in the time range.',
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
          'An object representing the upper bound time point of the range, which can be a date point, indexed time point, or property-referenced time.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a time-based range operation used within the ListAppService API to filter or manipulate data based on time constraints. This component is utilized in scenarios where operations need to consider a range of time points, such as filtering records within a specific time frame.',
    examples: [null],
  })

export type PublicRangedTimeOperation = z.infer<typeof PublicRangedTimeOperationSchema>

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
        description: "A string indicating the type of operation. The default value is 'BOOLEAN'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the operation.',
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

export type PublicBoolPropertyOperation = z.infer<typeof PublicBoolPropertyOperationSchema>

export const PublicNumberPropertyOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that do not have a value set for the property.',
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
        description: 'A number representing the value involved in the operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an operation for handling number properties in a list within the HubSpot ListAppService API. This component is used to define operations that involve number-based criteria, such as filtering or evaluating list items based on numerical values.',
    examples: [null],
  })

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
        description: "A string indicating the type of operation. The default value is 'STRING'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the operation.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description: 'A string representing the value involved in the operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      "Represents an operation for handling string properties in the context of HubSpot's ListAppService API. This component is used to define operations on string properties, including specifying the type of operation, the operator to use, and any values involved.",
    examples: [null],
  })

export type PublicStringPropertyOperation = z.infer<typeof PublicStringPropertyOperationSchema>

export const PublicDateTimePropertyOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set for the property should be included in the operation.',
        examples: [null],
      }),
    operationType: z
      .literal('DATETIME')
      .default('DATETIME')
      .meta({
        description:
          "A string representing the type of operation being performed. The default value is 'DATE_TIME'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string specifying the operator used in the operation.',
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
          'An integer representing a Unix timestamp in milliseconds, used as a reference point for the operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an operation on a date-time property within the HubSpot ListAppService API. This component is used to define operations involving date-time properties, such as filtering or querying data based on specific date-time criteria.',
    examples: [null],
  })

export type PublicDateTimePropertyOperation = z.infer<typeof PublicDateTimePropertyOperationSchema>

export const PublicRangedDatePropertyOperationSchema = z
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
        description:
          'An integer representing the lower bound of the date range, formatted as an int64.',
        examples: [null],
      }),
    operationType: z
      .literal('RANGED_DATE')
      .default('RANGED_DATE')
      .meta({
        description:
          "A string that indicates the type of operation, which is 'RANGED_DATE' by default.",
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
          'An integer representing the upper bound of the date range, formatted as an int64.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an operation for filtering objects based on a date range property, used in contexts where date-based filtering is required. This component is typically used in request bodies to specify criteria for ranged date operations.',
    examples: [null],
  })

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
          'A string representing the default value to use in the comparison if no other value is set.',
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
      .literal('COMPARATIVE_PROPERTY_UPDATED')
      .default('COMPARATIVE_PROPERTY_UPDATED')
      .meta({
        description: "A string indicating the type of operation. Defaults to 'COMPARATIVE_STRING'.",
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
          'A string representing the default value to be used in the comparison if no specific value is set.',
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
      .literal('COMPARATIVE_DATE')
      .default('COMPARATIVE_DATE')
      .meta({
        description:
          "A string indicating the type of operation, with a default value of 'COMPARATIVE_DATE'.",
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
      'The PublicComparativeDatePropertyOperation component represents an operation used to compare date properties within a HubSpot account. It is typically used in contexts where date-based comparisons are necessary, such as filtering or querying records based on specific date criteria.',
    examples: [null],
  })

export type PublicComparativeDatePropertyOperation = z.infer<
  typeof PublicComparativeDatePropertyOperationSchema
>

export const PublicRollingDateRangePropertyOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that do not have a value set for the property being filtered.',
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
          "A string indicating the type of operation, which is 'ROLLING_DATE_RANGE' by default.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the filter operation.',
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
          'An integer specifying the number of days over which the rolling operation is applied.',
        examples: [null],
      }),
    operationType: z
      .literal('ROLLING_PROPERTY_UPDATED')
      .default('ROLLING_PROPERTY_UPDATED')
      .meta({
        description:
          "A string indicating the type of operation, defaulting to 'ROLLING_PROPERTY_UPDATED'.",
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
        description:
          "A string indicating the type of operation, with a default value of 'ENUMERATION'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the enumeration operation.',
        examples: [null],
      }),
    values: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the enumeration values involved in the operation.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents an operation for handling enumeration properties within the API. This component is used to define operations that involve enumeration types, specifying how they should be processed or filtered.',
    examples: [null],
  })

export type PublicEnumerationPropertyOperation = z.infer<
  typeof PublicEnumerationPropertyOperationSchema
>

export const PublicAllPropertyTypesOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether objects with no value set for the property should be included in the operation. This property is required.',
        examples: [null],
      }),
    operationType: z
      .literal('ALL_PROPERTY')
      .default('ALL_PROPERTY')
      .meta({
        description:
          'A string indicating the type of operation being performed. This property is required.',
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string representing the operator used in the filter operation. This property is required.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicAllPropertyTypesOperation component represents a filter operation that can handle various property types within the HubSpot API. It is used to specify conditions for filtering objects based on their properties, and it is typically utilized in search or filter operations.',
    examples: [null],
  })

export type PublicAllPropertyTypesOperation = z.infer<typeof PublicAllPropertyTypesOperationSchema>

export const PublicRangedNumberPropertyOperationSchema = z
  .object({
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the property.',
        examples: [null],
      }),
    lowerBound: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer specifying the lower bound of the range.',
        examples: [null],
      }),
    operationType: z
      .literal('NUMBER_RANGED')
      .default('NUMBER_RANGED')
      .meta({
        description:
          "A string indicating the type of operation, which is 'RANGED_NUMBER' by default.",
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
        description: 'An integer specifying the upper bound of the range.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a ranged number property operation used in the ListAppService API. This component is utilized to define operations that involve numerical properties with specified upper and lower bounds.',
    examples: [null],
  })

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
          "A string indicating the type of operation. The default value is 'MULTI_STRING'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operator used in the operation.',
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
          'A boolean indicating whether to include objects that do not have a value set for the date property.',
        examples: [null],
      }),
    month: z
      .string()
      .meta({
        description: 'An integer representing the month component of the date.',
        examples: [null],
      }),
    operationType: z
      .literal('DATE')
      .default('DATE')
      .meta({
        description: 'A string indicating the type of operation, specifically for date properties.',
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
        description: 'An integer representing the year component of the date.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicDatePropertyOperation component represents a date-based operation used within the ListAppService API. It is utilized to specify date-related criteria for filtering or processing data, often as part of a request or response object.',
    examples: [null],
  })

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
          'A string indicating the start of the fiscal year, used if the operation involves fiscal year calculations.',
        examples: [null],
      })
      .exactOptional(),
    includeObjectsWithNoValueSet: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include objects that have no value set for the calendar date property.',
        examples: [null],
      }),
    operationType: z
      .literal('CALENDAR_DATE')
      .default('CALENDAR_DATE')
      .meta({
        description:
          "A string indicating the type of operation. The default value is 'CALENDAR_DATE'.",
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
        description:
          "A string representing the unit of time used in the operation, such as 'DAY', 'WEEK', 'MONTH', or 'YEAR'.",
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
        description: 'A boolean indicating whether to use the fiscal year in the operation.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicCalendarDatePropertyOperation component represents an operation that can be performed on calendar date properties within the HubSpot API. It is used to define operations that involve calendar dates, such as filtering or manipulating date-based data.',
    examples: [null],
  })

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
          'A string representing the default value to use in the comparison if the property value is not set.',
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
        description: "A string indicating the type of operation. Defaults to 'COMPARATIVE_STRING'.",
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

export type PublicComparativeNumberPropertyOperation = z.infer<
  typeof PublicComparativeNumberPropertyOperationSchema
>

export const PublicPropertyFilterSchema = z
  .object({
    filterType: z
      .literal('PROPERTY')
      .default('PROPERTY')
      .meta({
        description:
          'The type of filter being applied. This is a string value that specifies the kind of filter operation.',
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
          'The specific operation or condition used in the filter. This is a string value that defines how the filter should be applied to the property.',
        examples: [null],
      }),
    property: z
      .string()
      .meta({
        description:
          'The name of the property to which the filter is applied. This is a string value representing the property name.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a filter applied to a property within a list in the HubSpot ListAppService API. This component is used to define criteria for filtering list items based on property values.',
    examples: [null],
  })

export type PublicPropertyFilter = z.infer<typeof PublicPropertyFilterSchema>

export const PublicAssociationInListFilterSchema = z
  .object({
    associationCategory: z
      .string()
      .meta({
        description:
          'A string that categorizes the type of association, providing additional context for the filter.',
        examples: [null],
      }),
    associationTypeId: z
      .int32()
      .meta({
        description:
          'An integer that identifies the specific type of association that is being filtered.',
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
          'An optional refinement criterion that can be applied to the filter. It can be one of several types, such as PublicNumOccurrencesRefineBy or PublicRelativeComparativeTimestampRefineBy.',
        examples: [null],
      }),
    filterType: z
      .literal('ASSOCIATION')
      .default('ASSOCIATION')
      .meta({
        description:
          "A string that specifies the type of filter being applied. The default value is 'IN_LIST'.",
        examples: [null],
      }),
    listId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the list to which the filter is applied.',
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string that defines the operator used in the filter. This determines how the filter criteria are applied.',
        examples: [null],
      }),
    toObjectType: z
      .string()
      .meta({
        description:
          'A string that describes the type of object to which the association is related.',
        examples: [null],
      })
      .exactOptional(),
    toObjectTypeId: z
      .string()
      .meta({
        description:
          'A string that specifies the type ID of the object to which the association is related.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicAssociationInListFilter component is used to define a filter that applies to associations within a list. It specifies the criteria for filtering associations based on their type, category, and related object types. This component is typically used as part of a request to filter results in list-related operations.',
    examples: [null],
  })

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
          'An optional property that defines the method for refining the filter by coalescing multiple conditions. It can be one of several predefined refine types.',
        examples: [null],
      })
      .exactOptional(),
    enableTracking: z
      .boolean()
      .meta({
        description:
          'A boolean value that indicates whether tracking is enabled for the page view analytics filter.',
        examples: [null],
      })
      .exactOptional(),
    filterType: z
      .literal('PAGE_VIEW')
      .default('PAGE_VIEW')
      .meta({
        description:
          'A string representing the type of filter being applied. This property determines the category of the filter used in the analytics.',
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string indicating the operator used in the filter, which defines how the filter criteria are applied.',
        examples: [null],
      }),
    pageUrl: z
      .string()
      .meta({
        description:
          'A string representing the specific URL of the page to be tracked or analyzed. This property is used to filter analytics data based on page URL.',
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
          'An optional property that specifies the method for refining the filter by pruning conditions. It can be one of several predefined refine types.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicPageViewAnalyticsFilter component is used to define filters for page view analytics within the HubSpot API. It specifies the criteria for tracking and analyzing page views, including the type of filter, operator, and specific page URL. This component is typically used in contexts where page view data needs to be filtered or refined for analytics purposes.',
    examples: [null],
  })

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
          'An optional refinement criterion that can be one of several types, such as number of occurrences or time-based refinements.',
        examples: [null],
      })
      .exactOptional(),
    ctaName: z
      .string()
      .meta({
        description: 'The name of the Call-To-Action being filtered for in the analytics data.',
        examples: [null],
      }),
    filterType: z
      .literal('CTA')
      .default('CTA')
      .meta({
        description: "A string indicating the type of filter being applied. Defaults to 'CTA'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string representing the operation to be performed by the filter.',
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
          'An optional refinement criterion used to further narrow down the filter results, similar to coalescingRefineBy.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a filter for analyzing Call-To-Action (CTA) interactions in HubSpot. This component is used to specify criteria for filtering CTA analytics data, such as the type of filter, operator, and specific CTA name.',
    examples: [null],
  })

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
          'An optional property that allows for additional refinement of the filter criteria using a coalescing method. It can be one of several predefined refinement types.',
        examples: [null],
      })
      .exactOptional(),
    eventId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the event to be filtered. This property is required.',
        examples: [null],
      }),
    filterType: z
      .literal('EVENT')
      .default('EVENT')
      .meta({
        description:
          'A string representing the type of filter being applied. This property is required.',
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string that specifies the operator used in the filter. This property is required.',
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
          'An optional property that allows for additional refinement of the filter criteria using a pruning method. It can be one of several predefined refinement types.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicEventAnalyticsFilter is a schema used to define filters for event analytics within the HubSpot API. It is used to specify criteria for filtering event data based on various parameters and is typically utilized in analytics and reporting contexts.',
    examples: [null],
  })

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
          'An optional refinement criterion used to coalesce form submissions based on specific conditions. It can be one of several types, similar to pruningRefineBy.',
        examples: [null],
      })
      .exactOptional(),
    filterType: z
      .literal('FORM_SUBMISSION')
      .default('FORM_SUBMISSION')
      .meta({
        description:
          "A string that specifies the type of filter being applied. The default value is 'FORM_SUBMISSION'.",
        examples: [null],
      }),
    formId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the form to which the filter applies.',
        examples: [null],
      })
      .exactOptional(),
    operator: z
      .enum(['FILLED_OUT', 'NOT_FILLED_OUT'])
      .meta({
        description:
          "A string that defines the operation to be performed by the filter. Valid values include 'FILLED_OUT' and 'NOT_FILLED_OUT'.",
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
          'An optional refinement criterion that further specifies the conditions for pruning form submissions. It can be one of several types, such as number of occurrences or timestamp comparisons.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicFormSubmissionFilter component is used to define criteria for filtering form submissions in HubSpot. It specifies the conditions under which a form submission is considered relevant, such as whether a form was filled out or not. This component is typically used in list filtering operations within the API.',
    examples: [null],
  })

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
          'An optional refinement criterion used to coalesce results based on specific conditions, similar to pruningRefineBy.',
        examples: [null],
      })
      .exactOptional(),
    filterType: z
      .literal('FORM_SUBMISSION_ON_PAGE')
      .default('FORM_SUBMISSION_ON_PAGE')
      .meta({
        description: "The type of filter applied, which is fixed as 'FORM_SUBMISSION'.",
        examples: [null],
      }),
    formId: z
      .string()
      .meta({
        description: 'A string representing the unique identifier of the form to be filtered.',
        examples: [null],
      })
      .exactOptional(),
    operator: z
      .enum(['FILLED_OUT', 'NOT_FILLED_OUT'])
      .meta({
        description:
          "The operation to be performed by the filter. It is a string and can have values such as 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
        examples: [null],
      }),
    pageId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the page where the form submission occurred.',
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
          'An optional property that allows further refinement of the filter using various criteria such as occurrences or time ranges.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a filter used to determine form submissions on specific pages in the HubSpot ListAppService API. This component is utilized to filter form submissions based on specific criteria such as form ID and page ID, and is typically used in search or filtering operations.',
    examples: [null],
  })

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
          'Defines the operation to be applied to the property for filtering. It is a string value.',
        examples: [null],
      }),
    property: z
      .string()
      .meta({
        description:
          'Represents the specific property of the event that the filter is targeting. It is a string value.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'PublicEventFilterMetadata is a schema used within the ListAppService API to define metadata for event filters. It is utilized to specify the criteria for filtering events based on certain properties and operations.',
    examples: [null],
  })

export type PublicEventFilterMetadata = z.infer<typeof PublicEventFilterMetadataSchema>

export const PublicIntegrationEventFilterSchema = z
  .object({
    eventTypeId: z
      .int32()
      .meta({
        description:
          'A string that uniquely identifies the type of event to be filtered. This property is required.',
        examples: [null],
      }),
    filterLines: z
      .array(PublicEventFilterMetadataSchema)
      .meta({
        description:
          'An array of filter lines that define additional filtering criteria. Each filter line is an object that specifies conditions for filtering events.',
        examples: [null],
      }),
    filterType: z
      .literal('INTEGRATION_EVENT')
      .default('INTEGRATION_EVENT')
      .meta({
        description:
          'A string representing the type of filter being applied. This property is required.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicIntegrationEventFilter component is used to define filters for integration events within the HubSpot API. It specifies the criteria for filtering events based on their type and associated filter lines. This component is typically used in contexts where integration event filtering is required, such as in list operations or event processing.',
    examples: [null],
  })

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
          "A string indicating the type of filter. The default value is 'EMAIL_SUBSCRIPTION'.",
        examples: [null],
      }),
    subscriptionIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings representing the IDs of the subscriptions to filter by.',
        examples: [null],
      }),
    subscriptionType: z
      .string()
      .meta({
        description: 'A string representing the type of subscription to filter by.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a filter for email subscriptions in a HubSpot account, used to specify criteria for filtering email subscription data. This component is typically used within filter branches to refine search or list operations based on email subscription status and type.',
    examples: [null],
  })

export type PublicEmailSubscriptionFilter = z.infer<typeof PublicEmailSubscriptionFilterSchema>

export const PublicCommunicationSubscriptionFilterSchema = z
  .object({
    acceptedOptStates: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the opt-in states that are accepted for the subscription.',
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
        description: 'A string indicating the communication channel for the subscription.',
        examples: [null],
      }),
    filterType: z
      .literal('COMMUNICATION_SUBSCRIPTION')
      .default('COMMUNICATION_SUBSCRIPTION')
      .meta({
        description:
          "A string representing the type of filter. Defaults to 'COMMUNICATION_SUBSCRIPTION'.",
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
          "A string representing the type of filter. The default value is 'SURVEY_MONKEY_VALUE'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string that specifies the operation to be performed for the filter.',
        examples: [null],
      }),
    surveyId: z
      .string()
      .meta({
        description:
          'A string that uniquely identifies the survey from which the data is being filtered.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a filter used in the ListAppService API to apply conditions based on SurveyMonkey data. This component is utilized when filtering lists by specific survey responses.',
    examples: [null],
  })

export type PublicSurveyMonkeyFilter = z.infer<typeof PublicSurveyMonkeyFilterSchema>

export const PublicSurveyMonkeyValueFilterSchema = z
  .object({
    filterType: z
      .literal('SURVEY_MONKEY_VALUE')
      .default('SURVEY_MONKEY_VALUE')
      .meta({
        description:
          "A string that specifies the type of filter being applied. Default value is 'SURVEY_MONKEY_VALUE'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'A string that specifies the operator used in the filter, determining how the survey data should be evaluated against the specified criteria.',
        examples: [null],
      }),
    surveyAnswerColId: z
      .string()
      .meta({
        description:
          'A string representing the column identifier for the survey answer being filtered.',
        examples: [null],
      })
      .exactOptional(),
    surveyAnswerRowId: z
      .string()
      .meta({
        description:
          'A string representing the row identifier for the survey answer being filtered.',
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
        description:
          'A string indicating the specific question within the survey that the filter is targeting.',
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
          'An object that defines the operation for comparing values, which can be one of several types such as boolean, number, string, date, or enumeration operations.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a filter used to evaluate SurveyMonkey responses within the HubSpot ListAppService API. This component is used to specify criteria for filtering SurveyMonkey survey data based on specific questions and answers.',
    examples: [null],
  })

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
        description: 'A string that defines the operation or condition applied by the filter.',
        examples: [null],
      }),
    webinarId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the webinar to which the filter is applied.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a filter used in the context of webinars, specifying the type of filter and its criteria. This component is used to filter webinar-related data based on specific conditions.',
    examples: [null],
  })

export type PublicWebinarFilter = z.infer<typeof PublicWebinarFilterSchema>

export const PublicEmailEventFilterSchema = z
  .object({
    appId: z
      .string()
      .meta({
        description: 'A string representing the application ID associated with the email event.',
        examples: [null],
      }),
    clickUrl: z
      .string()
      .meta({
        description: 'A string representing the URL that is clicked in the email event.',
        examples: [null],
      })
      .exactOptional(),
    emailId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the email associated with the event.',
        examples: [null],
      }),
    filterType: z
      .literal('EMAIL_EVENT')
      .default('EMAIL_EVENT')
      .meta({
        description:
          'A string representing the type of filter being applied. This property is required.',
        examples: [null],
      }),
    level: z
      .string()
      .meta({
        description: 'A string indicating the level of the email event filter.',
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
        description: 'A string that specifies the operator used in the filter condition.',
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
          'An object that provides additional criteria for refining the filter. It can be one of several types such as PublicNumOccurrencesRefineBy, PublicSetOccurrencesRefineBy, etc.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicEmailEventFilter component is used to define filters for email events within the HubSpot API. It specifies criteria for filtering email events based on various properties such as filter type, level, email ID, and more. This component is typically used in scenarios where email event data needs to be filtered or refined according to specific conditions.',
    examples: [null],
  })

export type PublicEmailEventFilter = z.infer<typeof PublicEmailEventFilterSchema>

export const PublicPrivacyAnalyticsFilterSchema = z
  .object({
    filterType: z
      .literal('PRIVACY')
      .default('PRIVACY')
      .meta({
        description:
          "A string representing the type of filter. The default value is 'PRIVACY_ANALYTICS'.",
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string that defines the operator used in the filter condition.',
        examples: [null],
      }),
    privacyName: z
      .string()
      .meta({
        description: 'A string that specifies the name of the privacy setting being filtered.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicPrivacyAnalyticsFilter is a schema used to define filters related to privacy analytics in the HubSpot API. It is typically used within filter branches to specify conditions based on privacy-related data.',
    examples: [null],
  })

export type PublicPrivacyAnalyticsFilter = z.infer<typeof PublicPrivacyAnalyticsFilterSchema>

export const PublicAdsSearchFilterSchema = z
  .object({
    adNetwork: z
      .string()
      .meta({
        description:
          'The advertising network being targeted by the filter. This is a string value indicating the ad network.',
        examples: [null],
      }),
    entityType: z
      .string()
      .meta({
        description:
          'The type of entity to which the filter is applied. This is a string value representing the entity type.',
        examples: [null],
      }),
    filterType: z
      .literal('ADS_SEARCH')
      .default('ADS_SEARCH')
      .meta({
        description:
          'The type of filter being applied. This is a string value that defines the category or nature of the filter.',
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description:
          'The operator used to apply the filter. This is a string value that specifies the logical operation for the filter.',
        examples: [null],
      }),
    searchTermType: z
      .string()
      .meta({
        description:
          'The type of search term used in the filter. This is a string value that specifies how the search term is interpreted.',
        examples: [null],
      }),
    searchTerms: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings representing the search terms used in the filter.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicAdsSearchFilter component is used to define filters for searching advertisements within the HubSpot API. It specifies the criteria for filtering ads based on various parameters such as filter type, entity type, search term type, and more.',
    examples: [null],
  })

export type PublicAdsSearchFilter = z.infer<typeof PublicAdsSearchFilterSchema>

export const PublicAdsTimeFilterSchema = z
  .object({
    filterType: z
      .literal('ADS_TIME')
      .default('ADS_TIME')
      .meta({
        description:
          "A string representing the type of filter being applied. The default value is 'ADS_TIME'.",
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
          'An optional property that allows further refinement of the filter criteria based on time. It can be one of several types, such as relative or absolute time comparisons.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicAdsTimeFilter component is used to define a filter for advertisements based on time-related criteria. It is typically utilized in scenarios where time-based filtering of ad data is required.',
    examples: [null],
  })

export type PublicAdsTimeFilter = z.infer<typeof PublicAdsTimeFilterSchema>

export const PublicInListFilterMetadataSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'A string representing the unique identifier for the filter metadata.',
        examples: [null],
      }),
    inListType: z
      .string()
      .meta({
        description: 'A string indicating the type of list that the filter applies to.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicInListFilterMetadata component represents metadata information for a filter that checks if an item is part of a list. This component is used within the context of filtering operations in the ListAppService API.',
    examples: [null],
  })

export type PublicInListFilterMetadata = z.infer<typeof PublicInListFilterMetadataSchema>

export const PublicInListFilterSchema = z
  .object({
    filterType: z
      .literal('IN_LIST')
      .default('IN_LIST')
      .meta({
        description: "A string indicating the type of filter. Defaults to 'IN_LIST'.",
        examples: [null],
      }),
    listId: z
      .string()
      .meta({
        description:
          'The unique identifier of the list to check for membership, represented as a string.',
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
          'An optional refinement condition used to coalesce events based on specific criteria, such as number of occurrences or time range.',
        examples: [null],
      })
      .exactOptional(),
    eventTypeId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier for the event type being filtered.',
        examples: [null],
      })
      .exactOptional(),
    filterLines: z
      .array(PublicEventFilterMetadataSchema)
      .meta({
        description:
          'An array of filters that are applied to the events. Each filter specifies additional criteria for refining the event data.',
        examples: [null],
      }),
    filterType: z
      .literal('UNIFIED_EVENTS')
      .default('UNIFIED_EVENTS')
      .meta({
        description: "A string that specifies the type of filter, defaulting to 'UNIFIED_EVENTS'.",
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
          'An optional refinement condition used to prune the events based on specific criteria, such as number of occurrences or time range.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicUnifiedEventsFilter component is used to define a filter for unified events in the HubSpot API. It specifies the criteria for filtering events based on their type and other refining conditions. This component is typically used within filter branches to refine event data based on specific conditions.',
    examples: [null],
  })

export type PublicUnifiedEventsFilter = z.infer<typeof PublicUnifiedEventsFilterSchema>

export const PublicConstantFilterSchema = z
  .object({
    filterType: z
      .literal('CONSTANT')
      .default('CONSTANT')
      .meta({
        description:
          "A string that specifies the type of filter. For this component, it is a constant value indicating the filter's nature.",
        examples: [null],
      }),
    shouldAccept: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the filter condition should be accepted or not.',
        examples: [null],
      }),
    source: z
      .string()
      .meta({
        description:
          'A string that represents the origin or context of the filter, providing additional information about where or how the filter is applied.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The PublicConstantFilter component represents a filter used in the HubSpot ListAppService API to apply constant conditions to lists. It is typically used as part of filter branches to define static criteria that do not change over time.',
    examples: [null],
  })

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
        description:
          'A string representing the operator used to combine the filters within the branch.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('OR')
      .default('OR')
      .meta({
        description:
          "A string indicating the type of filter branch, which is 'OR' for this component.",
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
          "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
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
          "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
        examples: [null],
      }),
  })
  .meta({
    description:
      "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
    examples: [null],
  })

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
          "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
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
          'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
        examples: [null],
      }),
  })
  .meta({
    description:
      "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
    examples: [null],
  })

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
        description: 'A string representing the operator used within the filter branch.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('NOT_ALL')
      .default('NOT_ALL')
      .meta({
        description:
          "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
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
          'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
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
          'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
        examples: [null],
      }),
  })
  .meta({
    description:
      "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
    examples: [null],
  })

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
          "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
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
          "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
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
          "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
    examples: [null],
  })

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
        description:
          "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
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
          "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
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
          "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
        examples: [null],
      }),
  })
  .meta({
    description:
      'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
    examples: [null],
  })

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
            'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
          examples: [null],
        })
        .exactOptional(),
      eventTypeId: z
        .string()
        .meta({
          description: 'A string that specifies the ID of the event type being filtered.',
          examples: [null],
        }),
      filterBranchOperator: z
        .string()
        .meta({
          description:
            'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
          examples: [null],
        }),
      filterBranchType: z
        .literal('UNIFIED_EVENTS')
        .default('UNIFIED_EVENTS')
        .meta({
          description:
            "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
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
            'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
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
            'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
          examples: [null],
        }),
      operator: z
        .enum(['HAS_COMPLETED', 'HAS_NOT_COMPLETED'])
        .meta({
          description:
            "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
            'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
          examples: [null],
        })
        .exactOptional(),
    })
    .meta({
      description:
        "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
      examples: [null],
    })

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
        description: 'A string that categorizes the type of association being filtered.',
        examples: [null],
      }),
    associationTypeId: z
      .int32()
      .meta({
        description: 'An integer representing the type ID of the association.',
        examples: [null],
      }),
    filterBranchOperator: z
      .string()
      .meta({
        description:
          'A string that defines the logical operator for combining filters within this branch.',
        examples: [null],
      }),
    filterBranchType: z
      .literal('ASSOCIATION')
      .default('ASSOCIATION')
      .meta({
        description:
          "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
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
          'An array of nested filter branches, allowing for complex logical groupings of filters.',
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
          'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description: 'A string representing the type ID of the object involved in the association.',
        examples: [null],
      }),
    operator: z
      .string()
      .meta({
        description: 'A string that specifies the operator used in the filter logic.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
    examples: [null],
  })

export type PublicAssociationFilterBranch = z.infer<typeof PublicAssociationFilterBranchSchema>

export const PublicListPermissionsSchema = z
  .object({
    teamsWithEditAccess: z
      .array(z.int32().meta({ examples: [null] }))
      .meta({
        description:
          'An array of integers representing the IDs of teams that have edit access to the list.',
        examples: [null],
      }),
    usersWithEditAccess: z
      .array(z.int32().meta({ examples: [null] }))
      .meta({
        description:
          'An array of integers representing the IDs of users that have edit access to the list.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicListPermissions = z.infer<typeof PublicListPermissionsSchema>

export const PublicMembershipSettingsSchema = z
  .object({
    includeUnassigned: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether to include unassigned records in the membership settings.',
        examples: [null],
      })
      .exactOptional(),
    membershipTeamId: z
      .int32()
      .meta({
        description:
          'A string representing the unique identifier of the team associated with the membership settings.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicMembershipSettings = z.infer<typeof PublicMembershipSettingsSchema>

export const ListCreateRequestSchema = z
  .object({
    customProperties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing custom properties for the list. These properties allow for additional customization of the list.',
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
          'An object that defines the filter criteria for the list. It determines which records are included in the list based on specified conditions.',
        examples: [null],
      })
      .exactOptional(),
    listFolderId: z
      .int32()
      .meta({
        description:
          'A string representing the ID of the folder where the list will be stored. This helps in organizing lists into folders.',
        examples: [null],
      })
      .exactOptional(),
    listPermissions: PublicListPermissionsSchema.exactOptional(),
    membershipSettings: PublicMembershipSettingsSchema.exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'A string representing the name of the list. This is used to identify the list within the system.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'A string indicating the type of objects that the list will contain. This helps in categorizing the list based on the object type.',
        examples: [null],
      }),
    processingType: z
      .string()
      .meta({
        description:
          'A string that specifies the processing type of the list. It defines how the list is processed within the system.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ListCreateRequest = z.infer<typeof ListCreateRequestSchema>

export const PublicObjectListSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the list was created, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdById: z
      .string()
      .meta({
        description:
          'The unique identifier of the user who created the list, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the list was deleted, in ISO 8601 format.',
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
          'An object representing the filter branch applied to the list, which can be one of several types of filter branches.',
        examples: [null],
      })
      .exactOptional(),
    filtersUpdatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The date and time when the list's filters were last updated, in ISO 8601 format.",
        examples: [null],
      })
      .exactOptional(),
    listId: z
      .string()
      .meta({
        description: 'The unique identifier for the list, represented as a string.',
        examples: [null],
      }),
    listPermissions: PublicListPermissionsSchema.exactOptional(),
    listVersion: z
      .int32()
      .meta({ description: 'An integer indicating the version of the list.', examples: [null] }),
    membershipSettings: PublicMembershipSettingsSchema.exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the list, represented as a string.', examples: [null] }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'The unique identifier for the type of object associated with the list, represented as a string.',
        examples: [null],
      }),
    processingStatus: z
      .string()
      .meta({
        description: 'A string representing the current processing status of the list.',
        examples: [null],
      }),
    processingType: z
      .string()
      .meta({
        description: 'A string indicating the type of processing applied to the list.',
        examples: [null],
      }),
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'An integer representing the size of the list.', examples: [null] })
      .exactOptional(),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the list was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    updatedById: z
      .string()
      .meta({
        description:
          'The unique identifier of the user who last updated the list, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicObjectList = z.infer<typeof PublicObjectListSchema>

export const ListCreateResponseSchema = z
  .object({ list: PublicObjectListSchema })
  .meta({ examples: [null] })

export type ListCreateResponse = z.infer<typeof ListCreateResponseSchema>

export const ListFetchResponseSchema = z
  .object({ list: PublicObjectListSchema })
  .meta({ examples: [null] })

export type ListFetchResponse = z.infer<typeof ListFetchResponseSchema>

export const ListFilterUpdateRequestSchema = z
  .object({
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
          'A complex object that defines the structure and logic of the filters to be applied to the list. It can include various types of filter branches and filters, allowing for detailed and specific filtering criteria.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ListFilterUpdateRequest = z.infer<typeof ListFilterUpdateRequestSchema>

export const ListFolderCreateRequestSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'A string representing the name of the folder to be created.',
        examples: [null],
      }),
    parentFolderId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the parent folder under which the new folder will be created.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ListFolderCreateRequest = z.infer<typeof ListFolderCreateRequestSchema>

type PublicListFolderType = {
  childLists: number[]
  childNodes: PublicListFolderType[]
  createdAt?: string
  id: string
  name?: string
  parentFolderId: string
  updatedAt?: string
  updatedContentsAt?: string
  userId?: number
}

export const PublicListFolderSchema: z.ZodType<PublicListFolderType> = z
  .object({
    childLists: z
      .array(z.int32().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings, each representing the unique identifier of a list that is a direct child of this folder.',
        examples: [null],
      }),
    childNodes: z
      .array(z.lazy(() => PublicListFolderSchema))
      .meta({
        description:
          'An array of strings, each representing the unique identifier of a child node, which could be either a folder or a list.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the folder was created, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the folder, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'The name of the folder, represented as a string.', examples: [null] })
      .exactOptional(),
    parentFolderId: z
      .string()
      .meta({
        description:
          'The unique identifier of the parent folder, represented as a string. This indicates the hierarchical structure of folders.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the folder was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    updatedContentsAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the contents of the folder were last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    userId: z
      .int32()
      .meta({
        description:
          'The unique identifier of the user who created or last updated the folder, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicListFolder = z.infer<typeof PublicListFolderSchema>

export const ListFolderCreateResponseSchema = z
  .object({ folder: PublicListFolderSchema })
  .meta({ examples: [null] })

export type ListFolderCreateResponse = z.infer<typeof ListFolderCreateResponseSchema>

export const ListFolderFetchResponseSchema = z
  .object({ folder: PublicListFolderSchema })
  .meta({ examples: [null] })

export type ListFolderFetchResponse = z.infer<typeof ListFolderFetchResponseSchema>

export const ListMoveRequestSchema = z
  .object({
    listId: z
      .string()
      .meta({
        description: 'The unique identifier of the list to be moved. It is a string.',
        examples: [null],
      }),
    newFolderId: z
      .string()
      .meta({
        description:
          'The unique identifier of the folder where the list will be moved to. It is a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ListMoveRequest = z.infer<typeof ListMoveRequestSchema>

export const ListSearchRequestSchema = z
  .object({
    additionalProperties: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing additional properties to include in the search.',
        examples: [null],
      }),
    count: z
      .int32()
      .meta({
        description: 'An integer specifying the number of results to return.',
        examples: [null],
      })
      .exactOptional(),
    listIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of strings specifying the IDs of the lists to search.',
        examples: [null],
      }),
    objectTypeId: z
      .string()
      .meta({
        description: 'A string representing the object type ID to filter the lists.',
        examples: [null],
      })
      .exactOptional(),
    offset: z
      .int32()
      .meta({
        description:
          'An integer used for pagination, indicating the starting point for the search results.',
        examples: [null],
      }),
    processingTypes: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings indicating the types of processing to apply to the search results.',
        examples: [null],
      }),
    query: z
      .string()
      .meta({
        description: 'A string representing the search query to filter the lists.',
        examples: [null],
      })
      .exactOptional(),
    sort: z
      .string()
      .meta({
        description: 'A string specifying the sorting criteria for the search results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ListSearchRequest = z.infer<typeof ListSearchRequestSchema>

export const PublicObjectListSearchResultSchema = z
  .object({
    additionalProperties: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional properties of the list, with each property represented as a string.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the list was created, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    createdById: z
      .string()
      .meta({
        description:
          'The unique identifier of the user who created the list, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    deletedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the list was deleted, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    filtersUpdatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "The date and time when the list's filters were last updated, in ISO 8601 format.",
        examples: [null],
      })
      .exactOptional(),
    listId: z
      .string()
      .meta({
        description: 'The unique identifier for the list, represented as a string.',
        examples: [null],
      }),
    listVersion: z
      .int32()
      .meta({ description: 'An integer indicating the version of the list.', examples: [null] }),
    name: z
      .string()
      .meta({ description: 'The name of the list, represented as a string.', examples: [null] }),
    objectTypeId: z
      .string()
      .meta({
        description:
          'The unique identifier for the type of object associated with the list, represented as a string.',
        examples: [null],
      }),
    processingStatus: z
      .string()
      .meta({
        description: 'A string representing the current processing status of the list.',
        examples: [null],
      }),
    processingType: z
      .string()
      .meta({
        description: 'A string indicating the type of processing applied to the list.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the list was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    updatedById: z
      .string()
      .meta({
        description:
          'The unique identifier of the user who last updated the list, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicObjectListSearchResult = z.infer<typeof PublicObjectListSearchResultSchema>

export const ListSearchResponseSchema = z
  .object({
    hasMore: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether there are more results available beyond the current page.',
        examples: [null],
      }),
    lists: z
      .array(PublicObjectListSearchResultSchema)
      .meta({
        description:
          'An array of objects representing the lists found in the search, each conforming to the PublicObjectListSearchResult schema.',
        examples: [null],
      }),
    offset: z
      .int32()
      .meta({
        description:
          'An integer indicating the position in the list of results where the current page starts.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description: 'An integer indicating the total number of lists found by the search.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ListSearchResponse = z.infer<typeof ListSearchResponseSchema>

export const ListSizeDataPointSchema = z
  .object({
    size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the size of the list at the given timestamp.',
        examples: [null],
      }),
    timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A Unix timestamp in milliseconds indicating the specific point in time when the list size was recorded.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ListSizeDataPoint = z.infer<typeof ListSizeDataPointSchema>

export const ListSizeAndEditHistoryResponseSchema = z
  .object({
    editHistory: z
      .array(z.iso.datetime({ offset: true }).meta({ examples: [null] }))
      .meta({
        description:
          'An array of date-time strings indicating the timestamps of edits made to the list.',
        examples: [null],
      }),
    sizeHistory: z
      .array(ListSizeDataPointSchema)
      .meta({
        description:
          'An array of ListSizeDataPoint objects representing the historical size data of the list.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ListSizeAndEditHistoryResponse = z.infer<typeof ListSizeAndEditHistoryResponseSchema>

export const ListUpdateResponseSchema = z
  .object({ updatedList: PublicObjectListSchema.exactOptional() })
  .meta({ examples: [null] })

export type ListUpdateResponse = z.infer<typeof ListUpdateResponseSchema>

export const ListsByIdResponseSchema = z
  .object({
    lists: z
      .array(PublicObjectListSchema)
      .meta({
        description:
          'An array of PublicObjectList objects, each representing a list retrieved by its ID. This property is required.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ListsByIdResponse = z.infer<typeof ListsByIdResponseSchema>

export const MembershipChangeRequestSchema = z
  .object({
    recordIdsToAdd: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the unique identifiers of records to be added to the list.',
        examples: [null],
      }),
    recordIdsToRemove: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the unique identifiers of records to be removed from the list.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MembershipChangeRequest = z.infer<typeof MembershipChangeRequestSchema>

export const MembershipsUpdateResponseSchema = z
  .object({
    recordIdsMissing: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of records that were not found or could not be processed during the update.',
        examples: [null],
      }),
    recordIdsRemoved: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of records that were successfully removed from the list.',
        examples: [null],
      }),
    recordsIdsAdded: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of records that were successfully added to the list.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MembershipsUpdateResponse = z.infer<typeof MembershipsUpdateResponseSchema>

export const PublicMigrationMappingSchema = z
  .object({
    legacyListId: z
      .string()
      .meta({
        description:
          'The legacy list ID from the previous system. This is a string that represents the list ID in the legacy system.',
        examples: [null],
      }),
    listId: z
      .string()
      .meta({
        description:
          'The new list ID in the HubSpot system. This is a string that uniquely identifies the list in the current system.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicMigrationMapping = z.infer<typeof PublicMigrationMappingSchema>

export const PublicBatchMigrationMappingSchema = z
  .object({
    legacyListIdsToIdsMapping: z
      .array(PublicMigrationMappingSchema)
      .meta({
        description:
          'An array of PublicMigrationMapping objects that map legacy list IDs to their corresponding new IDs.',
        examples: [null],
      }),
    missingLegacyListIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing legacy list IDs that could not be found or migrated.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicBatchMigrationMapping = z.infer<typeof PublicBatchMigrationMappingSchema>

export const PublicListConversionDateSchema = z
  .object({
    conversionType: z
      .literal('CONVERSION_DATE')
      .default('CONVERSION_DATE')
      .meta({
        description:
          'A string that indicates the type of conversion event. It specifies what kind of conversion has taken place.',
        examples: [null],
      }),
    day: z
      .int32()
      .meta({
        description:
          'An integer representing the day of the month when the conversion event occurred.',
        examples: [null],
      }),
    month: z
      .int32()
      .meta({
        description:
          'An integer representing the month of the year when the conversion event occurred.',
        examples: [null],
      }),
    year: z
      .int32()
      .meta({
        description: 'An integer representing the year when the conversion event occurred.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicListConversionDate = z.infer<typeof PublicListConversionDateSchema>

export const PublicListConversionInactivitySchema = z
  .object({
    conversionType: z
      .literal('INACTIVITY')
      .default('INACTIVITY')
      .meta({
        description:
          "A string that specifies the type of conversion, with a default value of 'INACTIVITY'.",
        examples: [null],
      }),
    offset: z
      .int32()
      .meta({
        description:
          'An integer indicating the offset value used in conjunction with the time unit to determine inactivity.',
        examples: [null],
      }),
    timeUnit: z
      .enum(['DAY', 'MONTH', 'WEEK'])
      .meta({
        description:
          "A string representing the unit of time for measuring inactivity. Valid values include 'DAY', 'WEEK', and 'MONTH'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicListConversionInactivity = z.infer<typeof PublicListConversionInactivitySchema>

export const PublicListConversionResponseSchema = z
  .object({
    convertedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'A string in date-time format indicating when the conversion was completed.',
        examples: [null],
      })
      .exactOptional(),
    listId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier of the list that is being converted.',
        examples: [null],
      }),
    requestedConversionTime: z
      .xor([PublicListConversionDateSchema, PublicListConversionInactivitySchema])
      .meta({
        description: 'A string in date-time format indicating when the conversion was requested.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicListConversionResponse = z.infer<typeof PublicListConversionResponseSchema>

export const PublicListConversionTimeSchema = z
  .xor([PublicListConversionDateSchema, PublicListConversionInactivitySchema])
  .meta({ examples: [null] })

export type PublicListConversionTime = z.infer<typeof PublicListConversionTimeSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'cms.membership.access_groups.write': '',
        'crm.lists.read': '',
        'crm.lists.write': '',
        'crm.segments.read': '',
        'crm.segments.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cms.membership.access_groups.write': { portal: ['public', 'private'], developer: false },
    'crm.lists.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.lists.write': { portal: ['public', 'private'], developer: false },
    'crm.segments.read': { user: ['public', 'private'], developer: false },
    'crm.segments.write': { user: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCrmLists202609Handler = defineHandler({
  query: z.object({
    includeFilters: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
    listIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: [null] })),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: ListsByIdResponseSchema,
})

export const postCrmLists202609Handler = defineHandler({
  json: ListCreateRequestSchema,
  response: ListCreateResponseSchema,
})

export const getCrmLists202609FoldersHandler = defineHandler({
  query: z.object({
    folderId: z
      .string()
      .default('0')
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: ListFolderFetchResponseSchema,
})

export const postCrmLists202609FoldersHandler = defineHandler({
  json: ListFolderCreateRequestSchema,
  response: ListFolderCreateResponseSchema,
})

export const putCrmLists202609FoldersMoveListHandler = defineHandler({
  json: ListMoveRequestSchema,
})

export const deleteCrmLists202609FoldersFolderIdHandler = defineHandler({
  param: z.object({ folderId: z.string().meta({ examples: [null] }) }),
})

export const putCrmLists202609FoldersFolderIdMoveNewParentFolderIdHandler = defineHandler({
  param: z.object({
    folderId: z.string().meta({ examples: [null] }),
    newParentFolderId: z.string().meta({ examples: [null] }),
  }),
  response: ListFolderFetchResponseSchema,
})

export const putCrmLists202609FoldersFolderIdRenameHandler = defineHandler({
  param: z.object({ folderId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    newFolderName: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: ListFolderFetchResponseSchema,
})

export const getCrmLists202609IdmappingHandler = defineHandler({
  query: z.object({
    legacyListId: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: PublicMigrationMappingSchema,
})

export const postCrmLists202609IdmappingHandler = defineHandler({
  json: z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }),
  response: PublicBatchMigrationMappingSchema,
})

export const getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameHandler = defineHandler({
  param: z.object({
    listName: z.string().meta({ examples: [null] }),
    objectTypeId: z.string().meta({ examples: [null] }),
  }),
  query: z.object({
    includeFilters: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: ListFetchResponseSchema,
})

export const postCrmLists202609RecordsMembershipsBatchReadHandler = defineHandler({
  json: BatchInputRecordIdInputSchema,
  response: z.union([
    BatchResponseRecordIdWithMembershipsSchema,
    BatchResponseRecordIdWithMembershipsWithErrorsSchema,
  ]),
})

export const getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsHandler = defineHandler({
  param: z.object({
    objectTypeId: z.string().meta({ examples: [null] }),
    recordId: z.string().meta({ examples: [null] }),
  }),
  response: ApiCollectionResponseRecordListMembershipSchema,
})

export const postCrmLists202609SearchHandler = defineHandler({
  json: ListSearchRequestSchema,
  response: ListSearchResponseSchema,
})

export const getCrmLists202609ListIdHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    includeFilters: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: ListFetchResponseSchema,
})

export const deleteCrmLists202609ListIdHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
})

export const getCrmLists202609ListIdMembershipsHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    before: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: ApiCollectionResponseJoinTimeAndRecordIdSchema,
})

export const deleteCrmLists202609ListIdMembershipsHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
})

export const putCrmLists202609ListIdMembershipsAddHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
  json: z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }),
  response: MembershipsUpdateResponseSchema,
})

export const putCrmLists202609ListIdMembershipsAddAndRemoveHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
  json: MembershipChangeRequestSchema,
  response: MembershipsUpdateResponseSchema,
})

export const putCrmLists202609ListIdMembershipsAddFromSourceListIdHandler = defineHandler({
  param: z.object({
    listId: z.string().meta({ examples: [null] }),
    sourceListId: z.string().meta({ examples: [null] }),
  }),
})

export const getCrmLists202609ListIdMembershipsJoinOrderHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    before: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(100)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: ApiCollectionResponseJoinTimeAndRecordIdSchema,
})

export const putCrmLists202609ListIdMembershipsRemoveHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
  json: z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }),
  response: MembershipsUpdateResponseSchema,
})

export const putCrmLists202609ListIdRestoreHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
})

export const getCrmLists202609ListIdScheduleConversionHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
  response: PublicListConversionResponseSchema,
})

export const putCrmLists202609ListIdScheduleConversionHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
  json: PublicListConversionTimeSchema,
  response: PublicListConversionResponseSchema,
})

export const deleteCrmLists202609ListIdScheduleConversionHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
})

export const getCrmLists202609ListIdSizeAndEditsHistoryBetweenHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    endDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: ListSizeAndEditHistoryResponseSchema,
})

export const putCrmLists202609ListIdUpdateListFiltersHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    enrollObjectsInWorkflows: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  json: ListFilterUpdateRequestSchema,
  response: ListUpdateResponseSchema,
})

export const putCrmLists202609ListIdUpdateListNameHandler = defineHandler({
  param: z.object({ listId: z.string().meta({ examples: [null] }) }),
  query: z.object({
    includeFilters: z
      .stringbool()
      .default(false)
      .meta({ examples: [null] })
      .exactOptional(),
    listName: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: ListUpdateResponseSchema,
})
