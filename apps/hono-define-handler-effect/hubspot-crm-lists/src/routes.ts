import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description:
      'A string token used as a cursor to retrieve the next page of results. It is returned as the `paging.next.after` JSON property in a paged response.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL string that provides a direct link to the next page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const PreviousPageSchema = Schema.Struct({
  before: Schema.String.annotate({
    description:
      'A string token used to identify the position in the list before the current page, enabling navigation to the previous page.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL string that provides a direct link to the previous page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type PreviousPage = Schema.Schema.Type<typeof PreviousPageSchema>

export const PagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
  prev: Schema.optionalKey(PreviousPageSchema),
}).annotate({
  description:
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  jsonSchemaExamples: [null],
})

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const JoinTimeAndRecordIdSchema = Schema.Struct({
  membershipTimestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The timestamp indicating when the record was added to the list. It is represented as a string in date-time format.',
    jsonSchemaExamples: [null],
  }),
  recordId: Schema.String.annotate({
    description:
      'The unique identifier for the record within the list. It is represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type JoinTimeAndRecordId = Schema.Schema.Type<typeof JoinTimeAndRecordIdSchema>

export const ApiCollectionResponseJoinTimeAndRecordIdSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(JoinTimeAndRecordIdSchema).annotate({
    description: 'An array of objects, each containing join time and record ID information.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.optionalKey(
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
        description: 'An integer representing the total number of results available.',
        jsonSchemaExamples: [null],
      }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ApiCollectionResponseJoinTimeAndRecordId = Schema.Schema.Type<
  typeof ApiCollectionResponseJoinTimeAndRecordIdSchema
>

export const RecordListMembershipSchema = Schema.Struct({
  firstAddedTimestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the record was first added to the list, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  isPublicList: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether the list is public.',
      jsonSchemaExamples: [null],
    }),
  ),
  lastAddedTimestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the record was last added to the list, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  listId: Schema.String.annotate({
    description: 'The unique identifier of the list. It is a string value.',
    jsonSchemaExamples: [null],
  }),
  listVersion: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The version number of the list, represented as an integer.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type RecordListMembership = Schema.Schema.Type<typeof RecordListMembershipSchema>

export const ApiCollectionResponseRecordListMembershipSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(RecordListMembershipSchema).annotate({
    description:
      'An array of record list memberships, each detailing the membership of a record in a list.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.optionalKey(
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
        description:
          'An integer representing the total number of record list memberships available.',
        jsonSchemaExamples: [null],
      }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ApiCollectionResponseRecordListMembership = Schema.Schema.Type<
  typeof ApiCollectionResponseRecordListMembershipSchema
>

export const RecordIdInputSchema = Schema.Struct({
  objectTypeId: Schema.String.annotate({
    description:
      'A string representing the unique identifier of the object type associated with the record.',
    jsonSchemaExamples: [null],
  }),
  recordId: Schema.String.annotate({
    description: 'A string representing the unique identifier of the record.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type RecordIdInput = Schema.Schema.Type<typeof RecordIdInputSchema>

export const BatchInputRecordIdInputSchema = Schema.Struct({
  inputs: Schema.Array(RecordIdInputSchema).annotate({
    description:
      'An array of record ID inputs. Each element is a string representing a unique record ID to be processed in the batch operation.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputRecordIdInput = Schema.Schema.Type<typeof BatchInputRecordIdInputSchema>

export const RecordIdWithMembershipsSchema = Schema.Struct({
  objectTypeId: Schema.String.annotate({
    description:
      'The identifier for the type of object the record belongs to, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  recordId: Schema.String.annotate({
    description: 'The unique identifier for the record, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  recordListMemberships: Schema.Array(RecordListMembershipSchema).annotate({
    description:
      'An array of memberships indicating the lists the record is part of, each containing details like list ID, version, and timestamps of when the record was added.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type RecordIdWithMemberships = Schema.Schema.Type<typeof RecordIdWithMembershipsSchema>

export const BatchResponseRecordIdWithMembershipsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An object containing additional links related to the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch operation was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(RecordIdWithMembershipsSchema).annotate({
    description:
      'An array of results from the batch operation, each containing record IDs and their associated memberships.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch operation started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseRecordIdWithMemberships = Schema.Schema.Type<
  typeof BatchResponseRecordIdWithMembershipsSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing a specific error code that identifies the type of error.',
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
        'An object containing additional context about the error, represented as a map of strings to arrays of strings, which can include specific parameters or values related to the error.',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A string indicating the location where the error occurred, such as 'query', 'header', or 'body'.",
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description: 'A string containing a human-readable description of the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An object providing additional categorization of the error, which may contain further details.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const StandardErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'A string indicating the general category of the error.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An object containing additional context about the error, represented as a map of strings to arrays of strings.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description:
      'An array of ErrorDetail objects that provide more specific details about individual errors.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that uniquely identifies the error instance.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'An object containing related links, represented as a map of strings to strings.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A string containing a human-readable explanation of the error.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'A string representing the HTTP status code associated with the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'An object providing additional categorization of the error.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'Ye olde error', jsonSchemaExamples: [null] })

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const BatchResponseRecordIdWithMembershipsWithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch process was completed, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of errors that occurred during the batch process. Each item in the array is a reference to a StandardError schema.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An object containing additional links related to the batch process. Each key-value pair represents a link name and its URL.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of errors encountered during the batch process.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the batch process was requested, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(RecordIdWithMembershipsSchema).annotate({
    description:
      'An array of results containing record IDs with their memberships. Each item in the array is a reference to a RecordIdWithMemberships schema.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the batch process started, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      "The current status of the batch process. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseRecordIdWithMembershipsWithErrors = Schema.Schema.Type<
  typeof BatchResponseRecordIdWithMembershipsWithErrorsSchema
>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'A string indicating the category of the error.',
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
        'An object containing additional context about the error, represented as a map of key-value pairs.',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the error instance, used for tracking and debugging purposes.',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description:
        'An array of ErrorDetail objects, each providing additional information about specific errors that occurred.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An object containing related links, represented as a map of link names to URLs.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description: 'A string that provides a human-readable description of the error.',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An object representing a more specific classification of the error within its category.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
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

export type Error = Schema.Schema.Type<typeof ErrorSchema>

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
      description:
        "A string indicating the type of refinement, which is 'NUM_OCCURRENCES' by default.",
      jsonSchemaExamples: [null],
    }),
}).annotate({
  description:
    'Represents a refinement criterion based on the number of occurrences, used in filtering operations within the ListAppService API. This component is typically used to specify the minimum and maximum number of times an event or condition should occur.',
  jsonSchemaExamples: [null],
})

export type PublicNumOccurrencesRefineBy = Schema.Schema.Type<
  typeof PublicNumOccurrencesRefineBySchema
>

export const PublicSetOccurrencesRefineBySchema = Schema.Struct({
  setType: Schema.String.annotate({
    description: 'A string specifying the set type used for the refinement.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('SET_OCCURRENCES')
    .pipe(Schema.withDecodingDefault(Effect.succeed('SET_OCCURRENCES')))
    .annotate({
      description: "A string indicating the type of refinement, which is 'SET_OCCURRENCES'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({
  description:
    'Represents a refinement criterion for filtering based on a set number of occurrences. This component is used within filter operations to specify how occurrences should be refined.',
  jsonSchemaExamples: [null],
})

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
      description: 'An integer specifying the amount of time units to offset.',
      jsonSchemaExamples: [null],
    }),
  offsetDirection: Schema.String.annotate({
    description:
      "A string indicating the direction of the time offset. Valid values are 'BEFORE' and 'AFTER'.",
    jsonSchemaExamples: [null],
  }),
  timeUnit: Schema.String.annotate({
    description:
      "A string representing the unit of time for the offset. Valid values include 'MINUTE', 'HOUR', 'DAY', 'WEEK', 'MONTH', 'QUARTER', and 'YEAR'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'The PublicTimeOffset component represents a time offset used in various operations within the API. It is used to specify a direction, unit, and amount of time to offset, typically in contexts where relative time calculations are needed.',
  jsonSchemaExamples: [null],
})

export type PublicTimeOffset = Schema.Schema.Type<typeof PublicTimeOffsetSchema>

export const PublicRelativeComparativeTimestampRefineBySchema = Schema.Struct({
  comparison: Schema.String.annotate({
    description: 'A string that defines the comparison operation to be used in the refinement.',
    jsonSchemaExamples: [null],
  }),
  timeOffset: PublicTimeOffsetSchema,
  type: Schema.Literal('RELATIVE_COMPARATIVE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('RELATIVE_COMPARATIVE')))
    .annotate({
      description:
        "A string that specifies the type of refinement, with the default value 'RELATIVE_COMPARATIVE'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({
  description:
    'Represents a refinement criterion for timestamp-based filters in a relative comparative manner. This component is used to specify conditions for filtering data based on relative time comparisons.',
  jsonSchemaExamples: [null],
})

export type PublicRelativeComparativeTimestampRefineBy = Schema.Schema.Type<
  typeof PublicRelativeComparativeTimestampRefineBySchema
>

export const PublicRelativeRangedTimestampRefineBySchema = Schema.Struct({
  lowerBoundOffset: PublicTimeOffsetSchema,
  rangeType: Schema.String.annotate({
    description: 'A string that specifies the type of range being applied.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('RELATIVE_RANGED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('RELATIVE_RANGED')))
    .annotate({
      description:
        "A string indicating the type of refinement, with a default value of 'RELATIVE_RANGED'.",
      jsonSchemaExamples: [null],
    }),
  upperBoundOffset: PublicTimeOffsetSchema,
}).annotate({
  description:
    'Represents a refinement filter for timestamp-based criteria within a relative range. It is used in scenarios where filtering by a time range relative to the current time is necessary.',
  jsonSchemaExamples: [null],
})

export type PublicRelativeRangedTimestampRefineBy = Schema.Schema.Type<
  typeof PublicRelativeRangedTimestampRefineBySchema
>

export const PublicAbsoluteComparativeTimestampRefineBySchema = Schema.Struct({
  comparison: Schema.String.annotate({
    description:
      'A string representing the comparison operation to be performed with the timestamp.',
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
        'An integer representing the specific timestamp to be used in the comparison, typically expressed as a Unix timestamp in milliseconds.',
      jsonSchemaExamples: [null],
    }),
  type: Schema.Literal('ABSOLUTE_COMPARATIVE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ABSOLUTE_COMPARATIVE')))
    .annotate({
      description:
        "A string representing the type of refinement, which is 'ABSOLUTE_COMPARATIVE' by default.",
      jsonSchemaExamples: [null],
    }),
}).annotate({
  description:
    "The PublicAbsoluteComparativeTimestampRefineBy component is used to refine timestamp-based filters in HubSpot's ListAppService API. It specifies an absolute timestamp and a comparison type to filter data based on specific time criteria.",
  jsonSchemaExamples: [null],
})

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
        'An integer representing the lower bound of the timestamp range, in Unix time format (milliseconds).',
      jsonSchemaExamples: [null],
    }),
  rangeType: Schema.String.annotate({
    description: 'A string that specifies the type of range being used in the filter.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('ABSOLUTE_RANGED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ABSOLUTE_RANGED')))
    .annotate({
      description:
        "A string that indicates the type of refine by operation, which is 'ABSOLUTE_RANGED'.",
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
        'An integer representing the upper bound of the timestamp range, in Unix time format (milliseconds).',
      jsonSchemaExamples: [null],
    }),
}).annotate({
  description:
    'The PublicAbsoluteRangedTimestampRefineBy component is used to define a filter based on an absolute time range. It specifies a fixed lower and upper timestamp to refine results in API requests, particularly for filtering data within a specific time period.',
  jsonSchemaExamples: [null],
})

export type PublicAbsoluteRangedTimestampRefineBy = Schema.Schema.Type<
  typeof PublicAbsoluteRangedTimestampRefineBySchema
>

export const PublicAllHistoryRefineBySchema = Schema.Struct({
  type: Schema.Literal('ALL_HISTORY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ALL_HISTORY')))
    .annotate({
      description:
        "A string that specifies the type of refinement, with a default value of 'ALL_HISTORY'.",
      jsonSchemaExamples: [null],
    }),
}).annotate({
  description:
    'The PublicAllHistoryRefineBy component is used to specify a refinement criterion that considers all historical data. It is typically used within filter operations to ensure that all past occurrences are taken into account.',
  jsonSchemaExamples: [null],
})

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
      description: "A string indicating the type of time reference, typically set to 'DATE'.",
      jsonSchemaExamples: [null],
    }),
  timezoneSource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the source of the timezone information.',
      jsonSchemaExamples: [null],
    }),
  ),
  year: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the year component of the date.',
    jsonSchemaExamples: [null],
  }),
  zoneId: Schema.String.annotate({
    description: 'A string specifying the identifier for the timezone.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'The PublicDatePoint component represents a specific point in time, defined by various time-related properties. It is used within the API to specify or reference exact dates and times, potentially for operations that require precise time points.',
  jsonSchemaExamples: [null],
})

export type PublicDatePoint = Schema.Schema.Type<typeof PublicDatePointSchema>

export const PublicNowReferenceSchema = Schema.Struct({
  hour: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the hour part of the current time.',
      jsonSchemaExamples: [null],
    }),
  ),
  millisecond: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the millisecond part of the current time.',
      jsonSchemaExamples: [null],
    }),
  ),
  minute: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the minute part of the current time.',
      jsonSchemaExamples: [null],
    }),
  ),
  referenceType: Schema.Literal('NOW')
    .pipe(Schema.withDecodingDefault(Effect.succeed('NOW')))
    .annotate({
      description:
        "A string that indicates the type of reference. The default value is 'NOW', and it is used to specify that the reference is to the current time.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second part of the current time.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'The PublicNowReference component represents a reference to the current time, used within the API to specify or manipulate time-related data. It is utilized in scenarios where the current time is needed as a reference point, such as in time-based operations or calculations.',
  jsonSchemaExamples: [null],
})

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
}).annotate({
  description:
    "Represents a reference to the current day, used in time-related operations within the API. This component is typically utilized when specifying or manipulating time points relative to today's date.",
  jsonSchemaExamples: [null],
})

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
    description: 'An integer representing the day of the week.',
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
  referenceType: Schema.Literal('WEEK')
    .pipe(Schema.withDecodingDefault(Effect.succeed('WEEK')))
    .annotate({
      description: "A string indicating the type of reference, which is 'WEEK' for this component.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second of the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a reference to a specific week, including detailed time components. This component is used to specify a particular week and time within that week in various API operations.',
  jsonSchemaExamples: [null],
})

export type PublicWeekReference = Schema.Schema.Type<typeof PublicWeekReferenceSchema>

export const PublicFiscalQuarterReferenceSchema = Schema.Struct({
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
  referenceType: Schema.Literal('FISCAL_QUARTER')
    .pipe(Schema.withDecodingDefault(Effect.succeed('FISCAL_QUARTER')))
    .annotate({
      description: "A string indicating the type of reference, which is 'FISCAL_QUARTER'.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second within the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a reference to a specific fiscal quarter, including details such as the time and date components. This component is used to specify or interpret a point in time within a fiscal quarter context.',
  jsonSchemaExamples: [null],
})

export type PublicFiscalQuarterReference = Schema.Schema.Type<
  typeof PublicFiscalQuarterReferenceSchema
>

export const PublicFiscalYearReferenceSchema = Schema.Struct({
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
    description: 'An integer representing the month of the fiscal year.',
    jsonSchemaExamples: [null],
  }),
  referenceType: Schema.Literal('FISCAL_YEAR')
    .pipe(Schema.withDecodingDefault(Effect.succeed('FISCAL_YEAR')))
    .annotate({
      description: "A string that indicates the type of reference, which is 'FISCAL_YEAR'.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second within the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a reference to a fiscal year in the context of the ListAppService API. It is used to specify a particular time point within a fiscal year, including details such as the month, day, and time components.',
  jsonSchemaExamples: [null],
})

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
      description: "A string that specifies the type of reference, which is 'YEAR' by default.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second within the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'The PublicYearReference component represents a reference to a specific year within the API. It is used to define a point in time with detailed granularity, including the year, month, day, and optional time components such as hour, minute, second, and millisecond.',
  jsonSchemaExamples: [null],
})

export type PublicYearReference = Schema.Schema.Type<typeof PublicYearReferenceSchema>

export const PublicQuarterReferenceSchema = Schema.Struct({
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
}).annotate({
  description:
    'Represents a reference to a specific quarter, including details such as the day, month, and time components. This component is used in the API to specify or retrieve information related to a particular quarter.',
  jsonSchemaExamples: [null],
})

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
      description: "A string indicating the type of reference, with a default value of 'MONTH'.",
      jsonSchemaExamples: [null],
    }),
  second: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the second within the minute.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a reference to a specific month, including detailed time components. This component is used within the API to specify or manipulate date and time information at the month level.',
  jsonSchemaExamples: [null],
})

export type PublicMonthReference = Schema.Schema.Type<typeof PublicMonthReferenceSchema>

export const PublicIndexOffsetSchema = Schema.Struct({
  days: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of days to offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  hours: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of hours to offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  milliseconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of milliseconds to offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  minutes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of minutes to offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  months: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of months to offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  quarters: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of quarters to offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  seconds: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of seconds to offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  weeks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of weeks to offset.',
      jsonSchemaExamples: [null],
    }),
  ),
  years: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the number of years to offset.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'The PublicIndexOffset component represents a set of time offsets used in various time-related operations within the API. It is utilized to specify adjustments in time units such as years, months, days, etc., and can be used in contexts where time manipulation is required.',
  jsonSchemaExamples: [null],
})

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
      "An object that defines the reference point for the indexed time, which can be one of several predefined references like 'now', 'today', or a specific fiscal period.",
    jsonSchemaExamples: [null],
  }),
  offset: Schema.optionalKey(PublicIndexOffsetSchema),
  timeType: Schema.Literal('INDEXED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('INDEXED')))
    .annotate({
      description: "A string indicating the type of time point, with a default value of 'INDEXED'.",
      jsonSchemaExamples: [null],
    }),
  timezoneSource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the source of the timezone information.',
      jsonSchemaExamples: [null],
    }),
  ),
  zoneId: Schema.String.annotate({
    description: 'A string specifying the ID of the timezone.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    "Represents a specific point in time indexed by a reference, used within the API to define time-related operations or filters. It is utilized in contexts where a time point needs to be specified relative to a known index, such as 'now' or 'today'.",
  jsonSchemaExamples: [null],
})

export type PublicIndexedTimePoint = Schema.Schema.Type<typeof PublicIndexedTimePointSchema>

export const PublicPropertyReferencedTimeSchema = Schema.Struct({
  property: Schema.String.annotate({
    description: 'A string representing the property that is used to reference the time.',
    jsonSchemaExamples: [null],
  }),
  referenceType: Schema.String.annotate({
    description:
      "A string indicating the type of reference, with a default value of 'PROPERTY_REFERENCE'.",
    jsonSchemaExamples: [null],
  }),
  timeType: Schema.Literal('PROPERTY_REFERENCED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('PROPERTY_REFERENCED')))
    .annotate({
      description:
        "A string indicating the type of time reference. It defaults to 'PROPERTY_REFERENCE'.",
      jsonSchemaExamples: [null],
    }),
  timezoneSource: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the source of the timezone information.',
      jsonSchemaExamples: [null],
    }),
  ),
  zoneId: Schema.String.annotate({
    description: 'A string specifying the ID of the timezone.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'The PublicPropertyReferencedTime component represents a specific point in time that is determined by a property value. It is used within the API to specify time-related operations or filters that are based on property values.',
  jsonSchemaExamples: [null],
})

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
      'A boolean indicating whether to include objects that have no value set for the time point.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('TIME_POINT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('TIME_POINT')))
    .annotate({
      description: "A string indicating the type of operation, which is 'TIME_POINT' by default.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the time point operation.',
    jsonSchemaExamples: [null],
  }),
  propertyParser: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the parser used for the property in the time point operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  timePoint: Schema.Union([
    PublicDatePointSchema,
    PublicIndexedTimePointSchema,
    PublicPropertyReferencedTimeSchema,
  ]).annotate({
    description:
      'An object representing the specific time point used in the operation. It can be one of several types, such as a date point, indexed time point, or property-referenced time.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.String.annotate({
    description: 'A string indicating the specific type of the time point operation.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a time point operation used in filtering or querying data based on specific time-related criteria. This component is typically used in scenarios where time-based operations are required, such as filtering records by a specific date or time point.',
  jsonSchemaExamples: [null],
})

export type PublicTimePointOperation = Schema.Schema.Type<typeof PublicTimePointOperationSchema>

export const PublicRangedTimeOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  lowerBoundEndpointBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string specifying the behavior of the lower bound endpoint in the time range.',
      jsonSchemaExamples: [null],
    }),
  ),
  lowerBoundTimePoint: Schema.Union([
    PublicDatePointSchema,
    PublicIndexedTimePointSchema,
    PublicPropertyReferencedTimeSchema,
  ]).annotate({
    description:
      'An object representing the lower bound time point of the range, which can be a date point, indexed time point, or property-referenced time.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.String.annotate({
    description:
      'A string indicating the operation type, which is related to time range operations.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the time range operation.',
    jsonSchemaExamples: [null],
  }),
  propertyParser: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string that defines the property parser used in the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literal('TIME_RANGED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('TIME_RANGED')))
    .annotate({
      description: "A string indicating the type of operation, which is 'TIME_RANGED'.",
      jsonSchemaExamples: [null],
    }),
  upperBoundEndpointBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string specifying the behavior of the upper bound endpoint in the time range.',
      jsonSchemaExamples: [null],
    }),
  ),
  upperBoundTimePoint: Schema.Union([
    PublicDatePointSchema,
    PublicIndexedTimePointSchema,
    PublicPropertyReferencedTimeSchema,
  ]).annotate({
    description:
      'An object representing the upper bound time point of the range, which can be a date point, indexed time point, or property-referenced time.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a time-based range operation used within the ListAppService API to filter or manipulate data based on time constraints. This component is utilized in scenarios where operations need to consider a range of time points, such as filtering records within a specific time frame.',
  jsonSchemaExamples: [null],
})

export type PublicRangedTimeOperation = Schema.Schema.Type<typeof PublicRangedTimeOperationSchema>

export const PublicBoolPropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('BOOL')
    .pipe(Schema.withDecodingDefault(Effect.succeed('BOOL')))
    .annotate({
      description: "A string indicating the type of operation. The default value is 'BOOLEAN'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.Boolean.annotate({
    description: 'A boolean representing the value to be used in the operation.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents an operation for boolean properties in a HubSpot account. This component is used to define how boolean properties should be evaluated in various operations, such as filtering or searching.',
  jsonSchemaExamples: [null],
})

export type PublicBoolPropertyOperation = Schema.Schema.Type<
  typeof PublicBoolPropertyOperationSchema
>

export const PublicNumberPropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that do not have a value set for the property.',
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
    description: 'A number representing the value involved in the operation.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents an operation for handling number properties in a list within the HubSpot ListAppService API. This component is used to define operations that involve number-based criteria, such as filtering or evaluating list items based on numerical values.',
  jsonSchemaExamples: [null],
})

export type PublicNumberPropertyOperation = Schema.Schema.Type<
  typeof PublicNumberPropertyOperationSchema
>

export const PublicStringPropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('STRING')
    .pipe(Schema.withDecodingDefault(Effect.succeed('STRING')))
    .annotate({
      description: "A string indicating the type of operation. The default value is 'STRING'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description: 'A string representing the value involved in the operation.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    "Represents an operation for handling string properties in the context of HubSpot's ListAppService API. This component is used to define operations on string properties, including specifying the type of operation, the operator to use, and any values involved.",
  jsonSchemaExamples: [null],
})

export type PublicStringPropertyOperation = Schema.Schema.Type<
  typeof PublicStringPropertyOperationSchema
>

export const PublicDateTimePropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set for the property should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('DATETIME')
    .pipe(Schema.withDecodingDefault(Effect.succeed('DATETIME')))
    .annotate({
      description:
        "A string representing the type of operation being performed. The default value is 'DATE_TIME'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string specifying the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  requiresTimeZoneConversion: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the operation requires conversion based on time zones.',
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
        'An integer representing a Unix timestamp in milliseconds, used as a reference point for the operation.',
      jsonSchemaExamples: [null],
    }),
}).annotate({
  description:
    'Represents an operation on a date-time property within the HubSpot ListAppService API. This component is used to define operations involving date-time properties, such as filtering or querying data based on specific date-time criteria.',
  jsonSchemaExamples: [null],
})

export type PublicDateTimePropertyOperation = Schema.Schema.Type<
  typeof PublicDateTimePropertyOperationSchema
>

export const PublicRangedDatePropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that do not have a value set for the property.',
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
      description:
        'An integer representing the lower bound of the date range, formatted as an int64.',
      jsonSchemaExamples: [null],
    }),
  operationType: Schema.Literal('RANGED_DATE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('RANGED_DATE')))
    .annotate({
      description:
        "A string that indicates the type of operation, which is 'RANGED_DATE' by default.",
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
      description:
        'An integer representing the upper bound of the date range, formatted as an int64.',
      jsonSchemaExamples: [null],
    }),
}).annotate({
  description:
    'Represents an operation for filtering objects based on a date range property, used in contexts where date-based filtering is required. This component is typically used in request bodies to specify criteria for ranged date operations.',
  jsonSchemaExamples: [null],
})

export type PublicRangedDatePropertyOperation = Schema.Schema.Type<
  typeof PublicRangedDatePropertyOperationSchema
>

export const PublicComparativePropertyUpdatedOperationSchema = Schema.Struct({
  comparisonPropertyName: Schema.String.annotate({
    description: 'A string specifying the name of the property to be compared.',
    jsonSchemaExamples: [null],
  }),
  defaultComparisonValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the default value to use in the comparison if no other value is set.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('COMPARATIVE_PROPERTY_UPDATED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('COMPARATIVE_PROPERTY_UPDATED')))
    .annotate({
      description: "A string indicating the type of operation. Defaults to 'COMPARATIVE_STRING'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the comparison.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents an operation for updating comparative properties in a list within the HubSpot ListAppService API. This component is used to define the criteria for comparing and updating properties based on specified conditions.',
  jsonSchemaExamples: [null],
})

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
        'A string representing the default value to be used in the comparison if no specific value is set.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that do not have a value set for the property being compared.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('COMPARATIVE_DATE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('COMPARATIVE_DATE')))
    .annotate({
      description:
        "A string indicating the type of operation, with a default value of 'COMPARATIVE_DATE'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the comparison.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'The PublicComparativeDatePropertyOperation component represents an operation used to compare date properties within a HubSpot account. It is typically used in contexts where date-based comparisons are necessary, such as filtering or querying records based on specific date criteria.',
  jsonSchemaExamples: [null],
})

export type PublicComparativeDatePropertyOperation = Schema.Schema.Type<
  typeof PublicComparativeDatePropertyOperationSchema
>

export const PublicRollingDateRangePropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that do not have a value set for the property being filtered.',
    jsonSchemaExamples: [null],
  }),
  numberOfDays: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer specifying the number of days for the rolling date range.',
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
    description: 'A string representing the operator used in the filter operation.',
    jsonSchemaExamples: [null],
  }),
  requiresTimeZoneConversion: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the operation requires time zone conversion.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    "The PublicRollingDateRangePropertyOperation component represents a filter operation for properties that involve a rolling date range. It is used in scenarios where you need to filter data based on a dynamic date range, such as the last 'n' days. This component is typically used in request bodies for filtering operations within the API.",
  jsonSchemaExamples: [null],
})

export type PublicRollingDateRangePropertyOperation = Schema.Schema.Type<
  typeof PublicRollingDateRangePropertyOperationSchema
>

export const PublicRollingPropertyUpdatedOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set should be included in the operation.',
    jsonSchemaExamples: [null],
  }),
  numberOfDays: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer specifying the number of days over which the rolling operation is applied.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('ROLLING_PROPERTY_UPDATED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ROLLING_PROPERTY_UPDATED')))
    .annotate({
      description:
        "A string indicating the type of operation, defaulting to 'ROLLING_PROPERTY_UPDATED'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents an operation that updates a property based on a rolling time window. It is used in scenarios where properties need to be updated dynamically over a specified number of days.',
  jsonSchemaExamples: [null],
})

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
      description:
        "A string indicating the type of operation, with a default value of 'ENUMERATION'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the enumeration operation.',
    jsonSchemaExamples: [null],
  }),
  values: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the enumeration values involved in the operation.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents an operation for handling enumeration properties within the API. This component is used to define operations that involve enumeration types, specifying how they should be processed or filtered.',
  jsonSchemaExamples: [null],
})

export type PublicEnumerationPropertyOperation = Schema.Schema.Type<
  typeof PublicEnumerationPropertyOperationSchema
>

export const PublicAllPropertyTypesOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether objects with no value set for the property should be included in the operation. This property is required.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('ALL_PROPERTY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ALL_PROPERTY')))
    .annotate({
      description:
        'A string indicating the type of operation being performed. This property is required.',
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description:
      'A string representing the operator used in the filter operation. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'The PublicAllPropertyTypesOperation component represents a filter operation that can handle various property types within the HubSpot API. It is used to specify conditions for filtering objects based on their properties, and it is typically utilized in search or filter operations.',
  jsonSchemaExamples: [null],
})

export type PublicAllPropertyTypesOperation = Schema.Schema.Type<
  typeof PublicAllPropertyTypesOperationSchema
>

export const PublicRangedNumberPropertyOperationSchema = Schema.Struct({
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property.',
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
      description: 'An integer specifying the lower bound of the range.',
      jsonSchemaExamples: [null],
    }),
  operationType: Schema.Literal('NUMBER_RANGED')
    .pipe(Schema.withDecodingDefault(Effect.succeed('NUMBER_RANGED')))
    .annotate({
      description:
        "A string indicating the type of operation, which is 'RANGED_NUMBER' by default.",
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
      description: 'An integer specifying the upper bound of the range.',
      jsonSchemaExamples: [null],
    }),
}).annotate({
  description:
    'Represents a ranged number property operation used in the ListAppService API. This component is utilized to define operations that involve numerical properties with specified upper and lower bounds.',
  jsonSchemaExamples: [null],
})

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
      description:
        "A string indicating the type of operation. The default value is 'MULTI_STRING'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  values: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings representing the values involved in the operation.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'The PublicMultiStringPropertyOperation component represents an operation that involves multiple string properties. It is used in the context of filtering or processing data where multiple string values need to be considered. This component is typically used as part of a request or response in APIs that handle complex data operations.',
  jsonSchemaExamples: [null],
})

export type PublicMultiStringPropertyOperation = Schema.Schema.Type<
  typeof PublicMultiStringPropertyOperationSchema
>

export const PublicDatePropertyOperationSchema = Schema.Struct({
  day: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the day component of the date.',
    jsonSchemaExamples: [null],
  }),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that do not have a value set for the date property.',
    jsonSchemaExamples: [null],
  }),
  month: Schema.String.annotate({
    description: 'An integer representing the month component of the date.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('DATE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('DATE')))
    .annotate({
      description: 'A string indicating the type of operation, specifically for date properties.',
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the date operation.',
    jsonSchemaExamples: [null],
  }),
  year: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the year component of the date.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'The PublicDatePropertyOperation component represents a date-based operation used within the ListAppService API. It is utilized to specify date-related criteria for filtering or processing data, often as part of a request or response object.',
  jsonSchemaExamples: [null],
})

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
        'A string indicating the start of the fiscal year, used if the operation involves fiscal year calculations.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the calendar date property.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('CALENDAR_DATE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('CALENDAR_DATE')))
    .annotate({
      description:
        "A string indicating the type of operation. The default value is 'CALENDAR_DATE'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the operation.',
    jsonSchemaExamples: [null],
  }),
  timeUnit: Schema.String.annotate({
    description:
      "A string representing the unit of time used in the operation, such as 'DAY', 'WEEK', 'MONTH', or 'YEAR'.",
    jsonSchemaExamples: [null],
  }),
  timeUnitCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer representing the count of the time units involved in the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  useFiscalYear: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether to use the fiscal year in the operation.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'The PublicCalendarDatePropertyOperation component represents an operation that can be performed on calendar date properties within the HubSpot API. It is used to define operations that involve calendar dates, such as filtering or manipulating date-based data.',
  jsonSchemaExamples: [null],
})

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
        'A string representing the default value to use in the comparison if the property value is not set.',
      jsonSchemaExamples: [null],
    }),
  ),
  includeObjectsWithNoValueSet: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether to include objects that have no value set for the property being compared.',
    jsonSchemaExamples: [null],
  }),
  operationType: Schema.Literal('COMPARATIVE_STRING')
    .pipe(Schema.withDecodingDefault(Effect.succeed('COMPARATIVE_STRING')))
    .annotate({
      description: "A string indicating the type of operation. Defaults to 'COMPARATIVE_STRING'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the comparison.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a comparative string property operation used in filtering or querying within the HubSpot API. This component is typically used to compare string properties of objects, allowing for operations based on the comparison results.',
  jsonSchemaExamples: [null],
})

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
}).annotate({
  description:
    'The PublicComparativeNumberPropertyOperation component is used to define operations that compare numerical properties within HubSpot. It is typically used in scenarios where numerical comparisons are needed to filter or evaluate data.',
  jsonSchemaExamples: [null],
})

export type PublicComparativeNumberPropertyOperation = Schema.Schema.Type<
  typeof PublicComparativeNumberPropertyOperationSchema
>

export const PublicPropertyFilterSchema = Schema.Struct({
  filterType: Schema.Literal('PROPERTY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('PROPERTY')))
    .annotate({
      description:
        'The type of filter being applied. This is a string value that specifies the kind of filter operation.',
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
      'The specific operation or condition used in the filter. This is a string value that defines how the filter should be applied to the property.',
    jsonSchemaExamples: [null],
  }),
  property: Schema.String.annotate({
    description:
      'The name of the property to which the filter is applied. This is a string value representing the property name.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a filter applied to a property within a list in the HubSpot ListAppService API. This component is used to define criteria for filtering list items based on property values.',
  jsonSchemaExamples: [null],
})

export type PublicPropertyFilter = Schema.Schema.Type<typeof PublicPropertyFilterSchema>

export const PublicAssociationInListFilterSchema = Schema.Struct({
  associationCategory: Schema.String.annotate({
    description:
      'A string that categorizes the type of association, providing additional context for the filter.',
    jsonSchemaExamples: [null],
  }),
  associationTypeId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer that identifies the specific type of association that is being filtered.',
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
      'An optional refinement criterion that can be applied to the filter. It can be one of several types, such as PublicNumOccurrencesRefineBy or PublicRelativeComparativeTimestampRefineBy.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('ASSOCIATION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ASSOCIATION')))
    .annotate({
      description:
        "A string that specifies the type of filter being applied. The default value is 'IN_LIST'.",
      jsonSchemaExamples: [null],
    }),
  listId: Schema.String.annotate({
    description:
      'A string representing the unique identifier of the list to which the filter is applied.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.String.annotate({
    description:
      'A string that defines the operator used in the filter. This determines how the filter criteria are applied.',
    jsonSchemaExamples: [null],
  }),
  toObjectType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that describes the type of object to which the association is related.',
      jsonSchemaExamples: [null],
    }),
  ),
  toObjectTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that specifies the type ID of the object to which the association is related.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'The PublicAssociationInListFilter component is used to define a filter that applies to associations within a list. It specifies the criteria for filtering associations based on their type, category, and related object types. This component is typically used as part of a request to filter results in list-related operations.',
  jsonSchemaExamples: [null],
})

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
        'An optional property that defines the method for refining the filter by coalescing multiple conditions. It can be one of several predefined refine types.',
      jsonSchemaExamples: [null],
    }),
  ),
  enableTracking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean value that indicates whether tracking is enabled for the page view analytics filter.',
      jsonSchemaExamples: [null],
    }),
  ),
  filterType: Schema.Literal('PAGE_VIEW')
    .pipe(Schema.withDecodingDefault(Effect.succeed('PAGE_VIEW')))
    .annotate({
      description:
        'A string representing the type of filter being applied. This property determines the category of the filter used in the analytics.',
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description:
      'A string indicating the operator used in the filter, which defines how the filter criteria are applied.',
    jsonSchemaExamples: [null],
  }),
  pageUrl: Schema.String.annotate({
    description:
      'A string representing the specific URL of the page to be tracked or analyzed. This property is used to filter analytics data based on page URL.',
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
        'An optional property that specifies the method for refining the filter by pruning conditions. It can be one of several predefined refine types.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'The PublicPageViewAnalyticsFilter component is used to define filters for page view analytics within the HubSpot API. It specifies the criteria for tracking and analyzing page views, including the type of filter, operator, and specific page URL. This component is typically used in contexts where page view data needs to be filtered or refined for analytics purposes.',
  jsonSchemaExamples: [null],
})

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
        'An optional refinement criterion that can be one of several types, such as number of occurrences or time-based refinements.',
      jsonSchemaExamples: [null],
    }),
  ),
  ctaName: Schema.String.annotate({
    description: 'The name of the Call-To-Action being filtered for in the analytics data.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('CTA')
    .pipe(Schema.withDecodingDefault(Effect.succeed('CTA')))
    .annotate({
      description: "A string indicating the type of filter being applied. Defaults to 'CTA'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string representing the operation to be performed by the filter.',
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
        'An optional refinement criterion used to further narrow down the filter results, similar to coalescingRefineBy.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a filter for analyzing Call-To-Action (CTA) interactions in HubSpot. This component is used to specify criteria for filtering CTA analytics data, such as the type of filter, operator, and specific CTA name.',
  jsonSchemaExamples: [null],
})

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
        'An optional property that allows for additional refinement of the filter criteria using a coalescing method. It can be one of several predefined refinement types.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventId: Schema.String.annotate({
    description:
      'A string representing the unique identifier of the event to be filtered. This property is required.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('EVENT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('EVENT')))
    .annotate({
      description:
        'A string representing the type of filter being applied. This property is required.',
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description:
      'A string that specifies the operator used in the filter. This property is required.',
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
        'An optional property that allows for additional refinement of the filter criteria using a pruning method. It can be one of several predefined refinement types.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'The PublicEventAnalyticsFilter is a schema used to define filters for event analytics within the HubSpot API. It is used to specify criteria for filtering event data based on various parameters and is typically utilized in analytics and reporting contexts.',
  jsonSchemaExamples: [null],
})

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
        'An optional refinement criterion used to coalesce form submissions based on specific conditions. It can be one of several types, similar to pruningRefineBy.',
      jsonSchemaExamples: [null],
    }),
  ),
  filterType: Schema.Literal('FORM_SUBMISSION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('FORM_SUBMISSION')))
    .annotate({
      description:
        "A string that specifies the type of filter being applied. The default value is 'FORM_SUBMISSION'.",
      jsonSchemaExamples: [null],
    }),
  formId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the unique identifier of the form to which the filter applies.',
      jsonSchemaExamples: [null],
    }),
  ),
  operator: Schema.Literals(['FILLED_OUT', 'NOT_FILLED_OUT']).annotate({
    description:
      "A string that defines the operation to be performed by the filter. Valid values include 'FILLED_OUT' and 'NOT_FILLED_OUT'.",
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
        'An optional refinement criterion that further specifies the conditions for pruning form submissions. It can be one of several types, such as number of occurrences or timestamp comparisons.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'The PublicFormSubmissionFilter component is used to define criteria for filtering form submissions in HubSpot. It specifies the conditions under which a form submission is considered relevant, such as whether a form was filled out or not. This component is typically used in list filtering operations within the API.',
  jsonSchemaExamples: [null],
})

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
        'An optional refinement criterion used to coalesce results based on specific conditions, similar to pruningRefineBy.',
      jsonSchemaExamples: [null],
    }),
  ),
  filterType: Schema.Literal('FORM_SUBMISSION_ON_PAGE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('FORM_SUBMISSION_ON_PAGE')))
    .annotate({
      description: "The type of filter applied, which is fixed as 'FORM_SUBMISSION'.",
      jsonSchemaExamples: [null],
    }),
  formId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the unique identifier of the form to be filtered.',
      jsonSchemaExamples: [null],
    }),
  ),
  operator: Schema.Literals(['FILLED_OUT', 'NOT_FILLED_OUT']).annotate({
    description:
      "The operation to be performed by the filter. It is a string and can have values such as 'FILLED_OUT' or 'NOT_FILLED_OUT'.",
    jsonSchemaExamples: [null],
  }),
  pageId: Schema.String.annotate({
    description:
      'A string representing the unique identifier of the page where the form submission occurred.',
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
        'An optional property that allows further refinement of the filter using various criteria such as occurrences or time ranges.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a filter used to determine form submissions on specific pages in the HubSpot ListAppService API. This component is utilized to filter form submissions based on specific criteria such as form ID and page ID, and is typically used in search or filtering operations.',
  jsonSchemaExamples: [null],
})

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
      'Defines the operation to be applied to the property for filtering. It is a string value.',
    jsonSchemaExamples: [null],
  }),
  property: Schema.String.annotate({
    description:
      'Represents the specific property of the event that the filter is targeting. It is a string value.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'PublicEventFilterMetadata is a schema used within the ListAppService API to define metadata for event filters. It is utilized to specify the criteria for filtering events based on certain properties and operations.',
  jsonSchemaExamples: [null],
})

export type PublicEventFilterMetadata = Schema.Schema.Type<typeof PublicEventFilterMetadataSchema>

export const PublicIntegrationEventFilterSchema = Schema.Struct({
  eventTypeId: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'A string that uniquely identifies the type of event to be filtered. This property is required.',
    jsonSchemaExamples: [null],
  }),
  filterLines: Schema.Array(PublicEventFilterMetadataSchema).annotate({
    description:
      'An array of filter lines that define additional filtering criteria. Each filter line is an object that specifies conditions for filtering events.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('INTEGRATION_EVENT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('INTEGRATION_EVENT')))
    .annotate({
      description:
        'A string representing the type of filter being applied. This property is required.',
      jsonSchemaExamples: [null],
    }),
}).annotate({
  description:
    'The PublicIntegrationEventFilter component is used to define filters for integration events within the HubSpot API. It specifies the criteria for filtering events based on their type and associated filter lines. This component is typically used in contexts where integration event filtering is required, such as in list operations or event processing.',
  jsonSchemaExamples: [null],
})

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
        "A string indicating the type of filter. The default value is 'EMAIL_SUBSCRIPTION'.",
      jsonSchemaExamples: [null],
    }),
  subscriptionIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings representing the IDs of the subscriptions to filter by.',
    jsonSchemaExamples: [null],
  }),
  subscriptionType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the type of subscription to filter by.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a filter for email subscriptions in a HubSpot account, used to specify criteria for filtering email subscription data. This component is typically used within filter branches to refine search or list operations based on email subscription status and type.',
  jsonSchemaExamples: [null],
})

export type PublicEmailSubscriptionFilter = Schema.Schema.Type<
  typeof PublicEmailSubscriptionFilterSchema
>

export const PublicCommunicationSubscriptionFilterSchema = Schema.Struct({
  acceptedOptStates: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the opt-in states that are accepted for the subscription.',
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
    description: 'A string indicating the communication channel for the subscription.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('COMMUNICATION_SUBSCRIPTION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('COMMUNICATION_SUBSCRIPTION')))
    .annotate({
      description:
        "A string representing the type of filter. Defaults to 'COMMUNICATION_SUBSCRIPTION'.",
      jsonSchemaExamples: [null],
    }),
  subscriptionIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings representing the IDs of the subscriptions to be filtered.',
    jsonSchemaExamples: [null],
  }),
  subscriptionType: Schema.String.annotate({
    description: 'A string indicating the type of subscription being filtered.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a filter for communication subscriptions in the HubSpot API, used to specify criteria for filtering communication subscriptions based on various parameters.',
  jsonSchemaExamples: [null],
})

export type PublicCommunicationSubscriptionFilter = Schema.Schema.Type<
  typeof PublicCommunicationSubscriptionFilterSchema
>

export const PublicSurveyMonkeyFilterSchema = Schema.Struct({
  filterType: Schema.Literal('SURVEY_MONKEY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('SURVEY_MONKEY')))
    .annotate({
      description:
        "A string representing the type of filter. The default value is 'SURVEY_MONKEY_VALUE'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string that specifies the operation to be performed for the filter.',
    jsonSchemaExamples: [null],
  }),
  surveyId: Schema.String.annotate({
    description:
      'A string that uniquely identifies the survey from which the data is being filtered.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a filter used in the ListAppService API to apply conditions based on SurveyMonkey data. This component is utilized when filtering lists by specific survey responses.',
  jsonSchemaExamples: [null],
})

export type PublicSurveyMonkeyFilter = Schema.Schema.Type<typeof PublicSurveyMonkeyFilterSchema>

export const PublicSurveyMonkeyValueFilterSchema = Schema.Struct({
  filterType: Schema.Literal('SURVEY_MONKEY_VALUE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('SURVEY_MONKEY_VALUE')))
    .annotate({
      description:
        "A string that specifies the type of filter being applied. Default value is 'SURVEY_MONKEY_VALUE'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description:
      'A string that specifies the operator used in the filter, determining how the survey data should be evaluated against the specified criteria.',
    jsonSchemaExamples: [null],
  }),
  surveyAnswerColId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the column identifier for the survey answer being filtered.',
      jsonSchemaExamples: [null],
    }),
  ),
  surveyAnswerRowId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the row identifier for the survey answer being filtered.',
      jsonSchemaExamples: [null],
    }),
  ),
  surveyId: Schema.String.annotate({
    description: 'A string representing the unique identifier of the SurveyMonkey survey.',
    jsonSchemaExamples: [null],
  }),
  surveyQuestion: Schema.String.annotate({
    description:
      'A string indicating the specific question within the survey that the filter is targeting.',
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
      'An object that defines the operation for comparing values, which can be one of several types such as boolean, number, string, date, or enumeration operations.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a filter used to evaluate SurveyMonkey responses within the HubSpot ListAppService API. This component is used to specify criteria for filtering SurveyMonkey survey data based on specific questions and answers.',
  jsonSchemaExamples: [null],
})

export type PublicSurveyMonkeyValueFilter = Schema.Schema.Type<
  typeof PublicSurveyMonkeyValueFilterSchema
>

export const PublicWebinarFilterSchema = Schema.Struct({
  filterType: Schema.Literal('WEBINAR')
    .pipe(Schema.withDecodingDefault(Effect.succeed('WEBINAR')))
    .annotate({
      description:
        "A string that specifies the type of filter being applied. The default value is 'WEBINAR'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string that defines the operation or condition applied by the filter.',
    jsonSchemaExamples: [null],
  }),
  webinarId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the unique identifier of the webinar to which the filter is applied.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents a filter used in the context of webinars, specifying the type of filter and its criteria. This component is used to filter webinar-related data based on specific conditions.',
  jsonSchemaExamples: [null],
})

export type PublicWebinarFilter = Schema.Schema.Type<typeof PublicWebinarFilterSchema>

export const PublicEmailEventFilterSchema = Schema.Struct({
  appId: Schema.String.annotate({
    description: 'A string representing the application ID associated with the email event.',
    jsonSchemaExamples: [null],
  }),
  clickUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the URL that is clicked in the email event.',
      jsonSchemaExamples: [null],
    }),
  ),
  emailId: Schema.String.annotate({
    description:
      'A string representing the unique identifier of the email associated with the event.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('EMAIL_EVENT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('EMAIL_EVENT')))
    .annotate({
      description:
        'A string representing the type of filter being applied. This property is required.',
      jsonSchemaExamples: [null],
    }),
  level: Schema.String.annotate({
    description: 'A string indicating the level of the email event filter.',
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
    description: 'A string that specifies the operator used in the filter condition.',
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
        'An object that provides additional criteria for refining the filter. It can be one of several types such as PublicNumOccurrencesRefineBy, PublicSetOccurrencesRefineBy, etc.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'The PublicEmailEventFilter component is used to define filters for email events within the HubSpot API. It specifies criteria for filtering email events based on various properties such as filter type, level, email ID, and more. This component is typically used in scenarios where email event data needs to be filtered or refined according to specific conditions.',
  jsonSchemaExamples: [null],
})

export type PublicEmailEventFilter = Schema.Schema.Type<typeof PublicEmailEventFilterSchema>

export const PublicPrivacyAnalyticsFilterSchema = Schema.Struct({
  filterType: Schema.Literal('PRIVACY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('PRIVACY')))
    .annotate({
      description:
        "A string representing the type of filter. The default value is 'PRIVACY_ANALYTICS'.",
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description: 'A string that defines the operator used in the filter condition.',
    jsonSchemaExamples: [null],
  }),
  privacyName: Schema.String.annotate({
    description: 'A string that specifies the name of the privacy setting being filtered.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'The PublicPrivacyAnalyticsFilter is a schema used to define filters related to privacy analytics in the HubSpot API. It is typically used within filter branches to specify conditions based on privacy-related data.',
  jsonSchemaExamples: [null],
})

export type PublicPrivacyAnalyticsFilter = Schema.Schema.Type<
  typeof PublicPrivacyAnalyticsFilterSchema
>

export const PublicAdsSearchFilterSchema = Schema.Struct({
  adNetwork: Schema.String.annotate({
    description:
      'The advertising network being targeted by the filter. This is a string value indicating the ad network.',
    jsonSchemaExamples: [null],
  }),
  entityType: Schema.String.annotate({
    description:
      'The type of entity to which the filter is applied. This is a string value representing the entity type.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('ADS_SEARCH')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ADS_SEARCH')))
    .annotate({
      description:
        'The type of filter being applied. This is a string value that defines the category or nature of the filter.',
      jsonSchemaExamples: [null],
    }),
  operator: Schema.String.annotate({
    description:
      'The operator used to apply the filter. This is a string value that specifies the logical operation for the filter.',
    jsonSchemaExamples: [null],
  }),
  searchTermType: Schema.String.annotate({
    description:
      'The type of search term used in the filter. This is a string value that specifies how the search term is interpreted.',
    jsonSchemaExamples: [null],
  }),
  searchTerms: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings representing the search terms used in the filter.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'The PublicAdsSearchFilter component is used to define filters for searching advertisements within the HubSpot API. It specifies the criteria for filtering ads based on various parameters such as filter type, entity type, search term type, and more.',
  jsonSchemaExamples: [null],
})

export type PublicAdsSearchFilter = Schema.Schema.Type<typeof PublicAdsSearchFilterSchema>

export const PublicAdsTimeFilterSchema = Schema.Struct({
  filterType: Schema.Literal('ADS_TIME')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ADS_TIME')))
    .annotate({
      description:
        "A string representing the type of filter being applied. The default value is 'ADS_TIME'.",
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
      'An optional property that allows further refinement of the filter criteria based on time. It can be one of several types, such as relative or absolute time comparisons.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'The PublicAdsTimeFilter component is used to define a filter for advertisements based on time-related criteria. It is typically utilized in scenarios where time-based filtering of ad data is required.',
  jsonSchemaExamples: [null],
})

export type PublicAdsTimeFilter = Schema.Schema.Type<typeof PublicAdsTimeFilterSchema>

export const PublicInListFilterMetadataSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'A string representing the unique identifier for the filter metadata.',
    jsonSchemaExamples: [null],
  }),
  inListType: Schema.String.annotate({
    description: 'A string indicating the type of list that the filter applies to.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'The PublicInListFilterMetadata component represents metadata information for a filter that checks if an item is part of a list. This component is used within the context of filtering operations in the ListAppService API.',
  jsonSchemaExamples: [null],
})

export type PublicInListFilterMetadata = Schema.Schema.Type<typeof PublicInListFilterMetadataSchema>

export const PublicInListFilterSchema = Schema.Struct({
  filterType: Schema.Literal('IN_LIST')
    .pipe(Schema.withDecodingDefault(Effect.succeed('IN_LIST')))
    .annotate({
      description: "A string indicating the type of filter. Defaults to 'IN_LIST'.",
      jsonSchemaExamples: [null],
    }),
  listId: Schema.String.annotate({
    description:
      'The unique identifier of the list to check for membership, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  metadata: Schema.optionalKey(PublicInListFilterMetadataSchema),
  operator: Schema.String.annotate({
    description: 'A string representing the operator used in the filter.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a filter used to determine if an item is part of a specified list in HubSpot. This component is used in filtering operations where inclusion in a list is a criterion.',
  jsonSchemaExamples: [null],
})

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
        'An optional refinement condition used to coalesce events based on specific criteria, such as number of occurrences or time range.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the unique identifier for the event type being filtered.',
      jsonSchemaExamples: [null],
    }),
  ),
  filterLines: Schema.Array(PublicEventFilterMetadataSchema).annotate({
    description:
      'An array of filters that are applied to the events. Each filter specifies additional criteria for refining the event data.',
    jsonSchemaExamples: [null],
  }),
  filterType: Schema.Literal('UNIFIED_EVENTS')
    .pipe(Schema.withDecodingDefault(Effect.succeed('UNIFIED_EVENTS')))
    .annotate({
      description: "A string that specifies the type of filter, defaulting to 'UNIFIED_EVENTS'.",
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
        'An optional refinement condition used to prune the events based on specific criteria, such as number of occurrences or time range.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'The PublicUnifiedEventsFilter component is used to define a filter for unified events in the HubSpot API. It specifies the criteria for filtering events based on their type and other refining conditions. This component is typically used within filter branches to refine event data based on specific conditions.',
  jsonSchemaExamples: [null],
})

export type PublicUnifiedEventsFilter = Schema.Schema.Type<typeof PublicUnifiedEventsFilterSchema>

export const PublicConstantFilterSchema = Schema.Struct({
  filterType: Schema.Literal('CONSTANT')
    .pipe(Schema.withDecodingDefault(Effect.succeed('CONSTANT')))
    .annotate({
      description:
        "A string that specifies the type of filter. For this component, it is a constant value indicating the filter's nature.",
      jsonSchemaExamples: [null],
    }),
  shouldAccept: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the filter condition should be accepted or not.',
    jsonSchemaExamples: [null],
  }),
  source: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string that represents the origin or context of the filter, providing additional information about where or how the filter is applied.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'The PublicConstantFilter component represents a filter used in the HubSpot ListAppService API to apply constant conditions to lists. It is typically used as part of filter branches to define static criteria that do not change over time.',
  jsonSchemaExamples: [null],
})

export type PublicConstantFilter = Schema.Schema.Type<typeof PublicConstantFilterSchema>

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
      description:
        'A string representing the operator used to combine the filters within the branch.',
      jsonSchemaExamples: [null],
    }),
    filterBranchType: Schema.Literal('OR')
      .pipe(Schema.withDecodingDefault(Effect.succeed('OR')))
      .annotate({
        description:
          "A string indicating the type of filter branch, which is 'OR' for this component.",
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
        "An array of nested filter branches, allowing for the combination of multiple logical conditions within the 'OR' branch.",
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
        "An array of individual filters that are part of the 'OR' branch. Each filter represents a specific condition that can be evaluated.",
      jsonSchemaExamples: [null],
    }),
  }).annotate({
    description:
      "The PublicOrFilterBranch component represents a logical 'OR' filter branch used in constructing complex filter criteria within the ListAppService API. It is used to group multiple filters or filter branches, where any of the conditions can be true for the branch to be satisfied.",
    jsonSchemaExamples: [null],
  })

export type PublicOrFilterBranch = Schema.Schema.Type<typeof PublicOrFilterBranchSchema>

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
      description: 'A string representing the operator used within this filter branch.',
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
        "An array of nested filter branches. Each item can be a branch of various types, such as 'OR', 'AND', 'NOT_ALL', etc.",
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
        'An array of filters that apply to this branch. Each filter can be of various types, such as property filters, event filters, or subscription filters.',
      jsonSchemaExamples: [null],
    }),
  }).annotate({
    description:
      "Represents a logical 'AND' filter branch used in constructing complex filter criteria for lists in the HubSpot ListAppService API. This component is utilized to group multiple filters and sub-branches that must all be true for the branch to be considered true.",
    jsonSchemaExamples: [null],
  })

export type PublicAndFilterBranch = Schema.Schema.Type<typeof PublicAndFilterBranchSchema>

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
      description: 'A string representing the operator used within the filter branch.',
      jsonSchemaExamples: [null],
    }),
    filterBranchType: Schema.Literal('NOT_ALL')
      .pipe(Schema.withDecodingDefault(Effect.succeed('NOT_ALL')))
      .annotate({
        description:
          "A string that specifies the type of filter branch. The default value is 'NOT_ALL'.",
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
        'An array of filter branches that can include various types such as PublicOrFilterBranch, PublicAndFilterBranch, and others, allowing for nested filtering logic.',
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
        'An array of filters that can include various types such as PublicPropertyFilter, PublicAssociationInListFilter, and others, used to apply specific conditions to the data.',
      jsonSchemaExamples: [null],
    }),
  }).annotate({
    description:
      "The PublicNotAllFilterBranch component represents a filter branch used in HubSpot's ListAppService API to define complex filtering logic where not all conditions need to be met. It is typically used in scenarios where a combination of filters and filter branches are applied to refine data retrieval.",
    jsonSchemaExamples: [null],
  })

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
      description: 'A string representing the operator used in the filter branch.',
      jsonSchemaExamples: [null],
    }),
    filterBranchType: Schema.Literal('NOT_ANY')
      .pipe(Schema.withDecodingDefault(Effect.succeed('NOT_ANY')))
      .annotate({
        description:
          "A string that specifies the type of filter branch. Default value is 'NOT_ANY'.",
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
        "An array of filter branches that can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', 'PublicNotAllFilterBranch', 'PublicNotAnyFilterBranch', 'PublicRestrictedFilterBranch', 'PublicUnifiedEventsFilterBranch', and 'PublicAssociationFilterBranch'.",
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
        "An array of filters that can include types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', 'PublicPageViewAnalyticsFilter', 'PublicCtaAnalyticsFilter', 'PublicEventAnalyticsFilter', 'PublicFormSubmissionFilter', 'PublicFormSubmissionOnPageFilter', 'PublicIntegrationEventFilter', 'PublicEmailSubscriptionFilter', 'PublicCommunicationSubscriptionFilter', 'PublicSurveyMonkeyFilter', 'PublicSurveyMonkeyValueFilter', 'PublicWebinarFilter', 'PublicEmailEventFilter', 'PublicPrivacyAnalyticsFilter', 'PublicAdsSearchFilter', 'PublicAdsTimeFilter', 'PublicInListFilter', 'PublicUnifiedEventsFilter', and 'PublicConstantFilter'.",
      jsonSchemaExamples: [null],
    }),
  }).annotate({
    description:
      'Represents a filter branch in a list operation that excludes any filters or branches that match the specified criteria. It is used within the context of defining complex filter logic for lists in the ListAppService API.',
    jsonSchemaExamples: [null],
  })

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
      description:
        "A string indicating the type of filter branch. The default value is 'RESTRICTED'.",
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
      "An array of nested filter branches, which can include various types such as 'PublicOrFilterBranch', 'PublicAndFilterBranch', and others.",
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
      "An array of filters applied within the branch, which can include different filter types like 'PublicPropertyFilter', 'PublicAssociationInListFilter', and more.",
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'The PublicRestrictedFilterBranch component represents a specific type of filter branch used within the ListAppService API. It is utilized to apply restrictions on filter branches and filters, allowing for complex query operations within lists.',
  jsonSchemaExamples: [null],
})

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
        'An optional refinement criterion that can be applied to coalesce event data. It can be one of several predefined refinement types.',
      jsonSchemaExamples: [null],
    }),
  ),
  eventTypeId: Schema.String.annotate({
    description: 'A string that specifies the ID of the event type being filtered.',
    jsonSchemaExamples: [null],
  }),
  filterBranchOperator: Schema.String.annotate({
    description:
      'A string that specifies the logical operator used to combine the filters and filter branches within this branch.',
    jsonSchemaExamples: [null],
  }),
  filterBranchType: Schema.Literal('UNIFIED_EVENTS')
    .pipe(Schema.withDecodingDefault(Effect.succeed('UNIFIED_EVENTS')))
    .annotate({
      description:
        "A string indicating the type of filter branch. Default value is 'UNIFIED_EVENTS'.",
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
      'An array of nested filter branches, allowing for complex filter logic. Each item can be one of several filter branch types.',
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
      'An array of filters applied to the events. Each filter can be one of several predefined filter types.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.Literals(['HAS_COMPLETED', 'HAS_NOT_COMPLETED']).annotate({
    description:
      "A string representing the operation to be performed on the events. Valid values are 'HAS_COMPLETED' and 'HAS_NOT_COMPLETED'.",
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
        'An optional refinement criterion used to prune event data. It can be one of several predefined refinement types.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    "The PublicUnifiedEventsFilterBranch component represents a filter branch specifically for unified events within HubSpot's API. It is used to define criteria for filtering events based on specific conditions and is typically utilized in constructing complex filter logic for event data.",
  jsonSchemaExamples: [null],
})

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
    description: 'A string that categorizes the type of association being filtered.',
    jsonSchemaExamples: [null],
  }),
  associationTypeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the type ID of the association.',
    jsonSchemaExamples: [null],
  }),
  filterBranchOperator: Schema.String.annotate({
    description:
      'A string that defines the logical operator for combining filters within this branch.',
    jsonSchemaExamples: [null],
  }),
  filterBranchType: Schema.Literal('ASSOCIATION')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ASSOCIATION')))
    .annotate({
      description:
        "A string indicating the type of filter branch, which is 'ASSOCIATION' for this component.",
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
      'An array of nested filter branches, allowing for complex logical groupings of filters.',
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
      'An array of filters applied within this branch, each defining specific criteria for filtering associations.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description: 'A string representing the type ID of the object involved in the association.',
    jsonSchemaExamples: [null],
  }),
  operator: Schema.String.annotate({
    description: 'A string that specifies the operator used in the filter logic.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Represents a branch of filters specifically for associations in the HubSpot API. This component is used to define complex filtering logic involving associations between objects, typically in the context of search or list operations.',
  jsonSchemaExamples: [null],
})

export type PublicAssociationFilterBranch = Schema.Schema.Type<
  typeof PublicAssociationFilterBranchSchema
>

export const PublicListPermissionsSchema = Schema.Struct({
  teamsWithEditAccess: Schema.Array(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of integers representing the IDs of teams that have edit access to the list.',
    jsonSchemaExamples: [null],
  }),
  usersWithEditAccess: Schema.Array(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of integers representing the IDs of users that have edit access to the list.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicListPermissions = Schema.Schema.Type<typeof PublicListPermissionsSchema>

export const PublicMembershipSettingsSchema = Schema.Struct({
  includeUnassigned: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'A boolean indicating whether to include unassigned records in the membership settings.',
      jsonSchemaExamples: [null],
    }),
  ),
  membershipTeamId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'A string representing the unique identifier of the team associated with the membership settings.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicMembershipSettings = Schema.Schema.Type<typeof PublicMembershipSettingsSchema>

export const ListCreateRequestSchema = Schema.Struct({
  customProperties: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An object containing custom properties for the list. These properties allow for additional customization of the list.',
      jsonSchemaExamples: [null],
    }),
  ),
  filterBranch: Schema.optionalKey(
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
        'An object that defines the filter criteria for the list. It determines which records are included in the list based on specified conditions.',
      jsonSchemaExamples: [null],
    }),
  ),
  listFolderId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'A string representing the ID of the folder where the list will be stored. This helps in organizing lists into folders.',
      jsonSchemaExamples: [null],
    }),
  ),
  listPermissions: Schema.optionalKey(PublicListPermissionsSchema),
  membershipSettings: Schema.optionalKey(PublicMembershipSettingsSchema),
  name: Schema.String.annotate({
    description:
      'A string representing the name of the list. This is used to identify the list within the system.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description:
      'A string indicating the type of objects that the list will contain. This helps in categorizing the list based on the object type.',
    jsonSchemaExamples: [null],
  }),
  processingType: Schema.String.annotate({
    description:
      'A string that specifies the processing type of the list. It defines how the list is processed within the system.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ListCreateRequest = Schema.Schema.Type<typeof ListCreateRequestSchema>

export const PublicObjectListSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the list was created, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdById: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the user who created the list, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the list was deleted, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  filterBranch: Schema.optionalKey(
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
        'An object representing the filter branch applied to the list, which can be one of several types of filter branches.',
      jsonSchemaExamples: [null],
    }),
  ),
  filtersUpdatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The date and time when the list's filters were last updated, in ISO 8601 format.",
      jsonSchemaExamples: [null],
    }),
  ),
  listId: Schema.String.annotate({
    description: 'The unique identifier for the list, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  listPermissions: Schema.optionalKey(PublicListPermissionsSchema),
  listVersion: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the version of the list.',
    jsonSchemaExamples: [null],
  }),
  membershipSettings: Schema.optionalKey(PublicMembershipSettingsSchema),
  name: Schema.String.annotate({
    description: 'The name of the list, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description:
      'The unique identifier for the type of object associated with the list, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  processingStatus: Schema.String.annotate({
    description: 'A string representing the current processing status of the list.',
    jsonSchemaExamples: [null],
  }),
  processingType: Schema.String.annotate({
    description: 'A string indicating the type of processing applied to the list.',
    jsonSchemaExamples: [null],
  }),
  size: Schema.optionalKey(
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
        description: 'An integer representing the size of the list.',
        jsonSchemaExamples: [null],
      }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the list was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedById: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the user who last updated the list, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicObjectList = Schema.Schema.Type<typeof PublicObjectListSchema>

export const ListCreateResponseSchema = Schema.Struct({ list: PublicObjectListSchema }).annotate({
  jsonSchemaExamples: [null],
})

export type ListCreateResponse = Schema.Schema.Type<typeof ListCreateResponseSchema>

export const ListFetchResponseSchema = Schema.Struct({ list: PublicObjectListSchema }).annotate({
  jsonSchemaExamples: [null],
})

export type ListFetchResponse = Schema.Schema.Type<typeof ListFetchResponseSchema>

export const ListFilterUpdateRequestSchema = Schema.Struct({
  filterBranch: Schema.Union([
    PublicOrFilterBranchSchema,
    PublicAndFilterBranchSchema,
    PublicNotAllFilterBranchSchema,
    PublicNotAnyFilterBranchSchema,
    PublicRestrictedFilterBranchSchema,
    PublicUnifiedEventsFilterBranchSchema,
    PublicAssociationFilterBranchSchema,
  ]).annotate({
    description:
      'A complex object that defines the structure and logic of the filters to be applied to the list. It can include various types of filter branches and filters, allowing for detailed and specific filtering criteria.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ListFilterUpdateRequest = Schema.Schema.Type<typeof ListFilterUpdateRequestSchema>

export const ListFolderCreateRequestSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'A string representing the name of the folder to be created.',
    jsonSchemaExamples: [null],
  }),
  parentFolderId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the unique identifier of the parent folder under which the new folder will be created.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ListFolderCreateRequest = Schema.Schema.Type<typeof ListFolderCreateRequestSchema>

type PublicListFolderType = {
  childLists: readonly number[]
  childNodes: readonly PublicListFolderType[]
  createdAt?: string
  id: string
  name?: string
  parentFolderId: string
  updatedAt?: string
  updatedContentsAt?: string
  userId?: number
}

export const PublicListFolderSchema: Schema.Codec<PublicListFolderType, unknown> = Schema.Struct({
  childLists: Schema.Array(
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of strings, each representing the unique identifier of a list that is a direct child of this folder.',
    jsonSchemaExamples: [null],
  }),
  childNodes: Schema.Array(Schema.suspend(() => PublicListFolderSchema)).annotate({
    description:
      'An array of strings, each representing the unique identifier of a child node, which could be either a folder or a list.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the folder was created, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for the folder, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the folder, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  parentFolderId: Schema.String.annotate({
    description:
      'The unique identifier of the parent folder, represented as a string. This indicates the hierarchical structure of folders.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the folder was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedContentsAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the contents of the folder were last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  userId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The unique identifier of the user who created or last updated the folder, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicListFolder = Schema.Schema.Type<typeof PublicListFolderSchema>

export const ListFolderCreateResponseSchema = Schema.Struct({
  folder: PublicListFolderSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type ListFolderCreateResponse = Schema.Schema.Type<typeof ListFolderCreateResponseSchema>

export const ListFolderFetchResponseSchema = Schema.Struct({
  folder: PublicListFolderSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type ListFolderFetchResponse = Schema.Schema.Type<typeof ListFolderFetchResponseSchema>

export const ListMoveRequestSchema = Schema.Struct({
  listId: Schema.String.annotate({
    description: 'The unique identifier of the list to be moved. It is a string.',
    jsonSchemaExamples: [null],
  }),
  newFolderId: Schema.String.annotate({
    description:
      'The unique identifier of the folder where the list will be moved to. It is a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ListMoveRequest = Schema.Schema.Type<typeof ListMoveRequestSchema>

export const ListSearchRequestSchema = Schema.Struct({
  additionalProperties: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'An array of strings representing additional properties to include in the search.',
    jsonSchemaExamples: [null],
  }),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'An integer specifying the number of results to return.',
      jsonSchemaExamples: [null],
    }),
  ),
  listIds: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of strings specifying the IDs of the lists to search.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the object type ID to filter the lists.',
      jsonSchemaExamples: [null],
    }),
  ),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer used for pagination, indicating the starting point for the search results.',
    jsonSchemaExamples: [null],
  }),
  processingTypes: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings indicating the types of processing to apply to the search results.',
    jsonSchemaExamples: [null],
  }),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the search query to filter the lists.',
      jsonSchemaExamples: [null],
    }),
  ),
  sort: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string specifying the sorting criteria for the search results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ListSearchRequest = Schema.Schema.Type<typeof ListSearchRequestSchema>

export const PublicObjectListSearchResultSchema = Schema.Struct({
  additionalProperties: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing additional properties of the list, with each property represented as a string.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the list was created, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdById: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the user who created the list, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the list was deleted, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  filtersUpdatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "The date and time when the list's filters were last updated, in ISO 8601 format.",
      jsonSchemaExamples: [null],
    }),
  ),
  listId: Schema.String.annotate({
    description: 'The unique identifier for the list, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  listVersion: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the version of the list.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the list, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.String.annotate({
    description:
      'The unique identifier for the type of object associated with the list, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  processingStatus: Schema.String.annotate({
    description: 'A string representing the current processing status of the list.',
    jsonSchemaExamples: [null],
  }),
  processingType: Schema.String.annotate({
    description: 'A string indicating the type of processing applied to the list.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the list was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedById: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the user who last updated the list, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicObjectListSearchResult = Schema.Schema.Type<
  typeof PublicObjectListSearchResultSchema
>

export const ListSearchResponseSchema = Schema.Struct({
  hasMore: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether there are more results available beyond the current page.',
    jsonSchemaExamples: [null],
  }),
  lists: Schema.Array(PublicObjectListSearchResultSchema).annotate({
    description:
      'An array of objects representing the lists found in the search, each conforming to the PublicObjectListSearchResult schema.',
    jsonSchemaExamples: [null],
  }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer indicating the position in the list of results where the current page starts.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer indicating the total number of lists found by the search.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ListSearchResponse = Schema.Schema.Type<typeof ListSearchResponseSchema>

export const ListSizeDataPointSchema = Schema.Struct({
  size: Schema.Union([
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
      description: 'An integer representing the size of the list at the given timestamp.',
      jsonSchemaExamples: [null],
    }),
  timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'A Unix timestamp in milliseconds indicating the specific point in time when the list size was recorded.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ListSizeDataPoint = Schema.Schema.Type<typeof ListSizeDataPointSchema>

export const ListSizeAndEditHistoryResponseSchema = Schema.Struct({
  editHistory: Schema.Array(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of date-time strings indicating the timestamps of edits made to the list.',
    jsonSchemaExamples: [null],
  }),
  sizeHistory: Schema.Array(ListSizeDataPointSchema).annotate({
    description:
      'An array of ListSizeDataPoint objects representing the historical size data of the list.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ListSizeAndEditHistoryResponse = Schema.Schema.Type<
  typeof ListSizeAndEditHistoryResponseSchema
>

export const ListUpdateResponseSchema = Schema.Struct({
  updatedList: Schema.optionalKey(PublicObjectListSchema),
}).annotate({ jsonSchemaExamples: [null] })

export type ListUpdateResponse = Schema.Schema.Type<typeof ListUpdateResponseSchema>

export const ListsByIdResponseSchema = Schema.Struct({
  lists: Schema.Array(PublicObjectListSchema).annotate({
    description:
      'An array of PublicObjectList objects, each representing a list retrieved by its ID. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ListsByIdResponse = Schema.Schema.Type<typeof ListsByIdResponseSchema>

export const MembershipChangeRequestSchema = Schema.Struct({
  recordIdsToAdd: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the unique identifiers of records to be added to the list.',
    jsonSchemaExamples: [null],
  }),
  recordIdsToRemove: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the unique identifiers of records to be removed from the list.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MembershipChangeRequest = Schema.Schema.Type<typeof MembershipChangeRequestSchema>

export const MembershipsUpdateResponseSchema = Schema.Struct({
  recordIdsMissing: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the IDs of records that were not found or could not be processed during the update.',
    jsonSchemaExamples: [null],
  }),
  recordIdsRemoved: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the IDs of records that were successfully removed from the list.',
    jsonSchemaExamples: [null],
  }),
  recordsIdsAdded: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the IDs of records that were successfully added to the list.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MembershipsUpdateResponse = Schema.Schema.Type<typeof MembershipsUpdateResponseSchema>

export const PublicMigrationMappingSchema = Schema.Struct({
  legacyListId: Schema.String.annotate({
    description:
      'The legacy list ID from the previous system. This is a string that represents the list ID in the legacy system.',
    jsonSchemaExamples: [null],
  }),
  listId: Schema.String.annotate({
    description:
      'The new list ID in the HubSpot system. This is a string that uniquely identifies the list in the current system.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicMigrationMapping = Schema.Schema.Type<typeof PublicMigrationMappingSchema>

export const PublicBatchMigrationMappingSchema = Schema.Struct({
  legacyListIdsToIdsMapping: Schema.Array(PublicMigrationMappingSchema).annotate({
    description:
      'An array of PublicMigrationMapping objects that map legacy list IDs to their corresponding new IDs.',
    jsonSchemaExamples: [null],
  }),
  missingLegacyListIds: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of strings representing legacy list IDs that could not be found or migrated.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicBatchMigrationMapping = Schema.Schema.Type<
  typeof PublicBatchMigrationMappingSchema
>

export const PublicListConversionDateSchema = Schema.Struct({
  conversionType: Schema.Literal('CONVERSION_DATE')
    .pipe(Schema.withDecodingDefault(Effect.succeed('CONVERSION_DATE')))
    .annotate({
      description:
        'A string that indicates the type of conversion event. It specifies what kind of conversion has taken place.',
      jsonSchemaExamples: [null],
    }),
  day: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the day of the month when the conversion event occurred.',
    jsonSchemaExamples: [null],
  }),
  month: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer representing the month of the year when the conversion event occurred.',
    jsonSchemaExamples: [null],
  }),
  year: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the year when the conversion event occurred.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicListConversionDate = Schema.Schema.Type<typeof PublicListConversionDateSchema>

export const PublicListConversionInactivitySchema = Schema.Struct({
  conversionType: Schema.Literal('INACTIVITY')
    .pipe(Schema.withDecodingDefault(Effect.succeed('INACTIVITY')))
    .annotate({
      description:
        "A string that specifies the type of conversion, with a default value of 'INACTIVITY'.",
      jsonSchemaExamples: [null],
    }),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer indicating the offset value used in conjunction with the time unit to determine inactivity.',
    jsonSchemaExamples: [null],
  }),
  timeUnit: Schema.Literals(['DAY', 'MONTH', 'WEEK']).annotate({
    description:
      "A string representing the unit of time for measuring inactivity. Valid values include 'DAY', 'WEEK', and 'MONTH'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicListConversionInactivity = Schema.Schema.Type<
  typeof PublicListConversionInactivitySchema
>

export const PublicListConversionResponseSchema = Schema.Struct({
  convertedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'A string in date-time format indicating when the conversion was completed.',
      jsonSchemaExamples: [null],
    }),
  ),
  listId: Schema.String.annotate({
    description: 'A string representing the unique identifier of the list that is being converted.',
    jsonSchemaExamples: [null],
  }),
  requestedConversionTime: Schema.optionalKey(
    Schema.Union([PublicListConversionDateSchema, PublicListConversionInactivitySchema]).annotate({
      description: 'A string in date-time format indicating when the conversion was requested.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicListConversionResponse = Schema.Schema.Type<
  typeof PublicListConversionResponseSchema
>

export const PublicListConversionTimeSchema = Schema.Union([
  PublicListConversionDateSchema,
  PublicListConversionInactivitySchema,
]).annotate({ jsonSchemaExamples: [null] })

export type PublicListConversionTime = Schema.Schema.Type<typeof PublicListConversionTimeSchema>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeFilters: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
      listIds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListsByIdResponseSchema),
})

export const postCrmLists202609Handler = defineHandler({
  json: Schema.toStandardSchemaV1(ListCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ListCreateResponseSchema),
})

export const getCrmLists202609FoldersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folderId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))).annotate({
        jsonSchemaExamples: [null],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFolderFetchResponseSchema),
})

export const postCrmLists202609FoldersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ListFolderCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ListFolderCreateResponseSchema),
})

export const putCrmLists202609FoldersMoveListHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ListMoveRequestSchema),
})

export const deleteCrmLists202609FoldersFolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ folderId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})

export const putCrmLists202609FoldersFolderIdMoveNewParentFolderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      folderId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      newParentFolderId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFolderFetchResponseSchema),
})

export const putCrmLists202609FoldersFolderIdRenameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ folderId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      newFolderName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFolderFetchResponseSchema),
})

export const getCrmLists202609IdmappingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      legacyListId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicMigrationMappingSchema),
})

export const postCrmLists202609IdmappingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicBatchMigrationMappingSchema),
})

export const getCrmLists202609ObjectTypeIdObjectTypeIdNameListNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      listName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeFilters: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFetchResponseSchema),
})

export const postCrmLists202609RecordsMembershipsBatchReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchInputRecordIdInputSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponseRecordIdWithMembershipsSchema,
      BatchResponseRecordIdWithMembershipsWithErrorsSchema,
    ]),
  ),
})

export const getCrmLists202609RecordsObjectTypeIdRecordIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      recordId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCollectionResponseRecordListMembershipSchema),
})

export const postCrmLists202609SearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ListSearchRequestSchema),
  response: Schema.toStandardSchemaV1(ListSearchResponseSchema),
})

export const getCrmLists202609ListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeFilters: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFetchResponseSchema),
})

export const deleteCrmLists202609ListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})

export const getCrmLists202609ListIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      before: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCollectionResponseJoinTimeAndRecordIdSchema),
})

export const deleteCrmLists202609ListIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})

export const putCrmLists202609ListIdMembershipsAddHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ),
  response: Schema.toStandardSchemaV1(MembershipsUpdateResponseSchema),
})

export const putCrmLists202609ListIdMembershipsAddAndRemoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(MembershipChangeRequestSchema),
  response: Schema.toStandardSchemaV1(MembershipsUpdateResponseSchema),
})

export const putCrmLists202609ListIdMembershipsAddFromSourceListIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      listId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      sourceListId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const getCrmLists202609ListIdMembershipsJoinOrderHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      before: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiCollectionResponseJoinTimeAndRecordIdSchema),
})

export const putCrmLists202609ListIdMembershipsRemoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ),
  response: Schema.toStandardSchemaV1(MembershipsUpdateResponseSchema),
})

export const putCrmLists202609ListIdRestoreHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})

export const getCrmLists202609ListIdScheduleConversionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(PublicListConversionResponseSchema),
})

export const putCrmLists202609ListIdScheduleConversionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(PublicListConversionTimeSchema),
  response: Schema.toStandardSchemaV1(PublicListConversionResponseSchema),
})

export const deleteCrmLists202609ListIdScheduleConversionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})

export const getCrmLists202609ListIdSizeAndEditsHistoryBetweenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      startDate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSizeAndEditHistoryResponseSchema),
})

export const putCrmLists202609ListIdUpdateListFiltersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      enrollObjectsInWorkflows: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ListFilterUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(ListUpdateResponseSchema),
})

export const putCrmLists202609ListIdUpdateListNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ listId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeFilters: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
        .annotate({ jsonSchemaExamples: [null] }),
      listName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListUpdateResponseSchema),
})
