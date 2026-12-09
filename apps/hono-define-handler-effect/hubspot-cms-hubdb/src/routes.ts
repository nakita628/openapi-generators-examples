import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const HubDbTableRowBatchCloneRequestSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the row to be cloned.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name for the cloned row.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type HubDbTableRowBatchCloneRequest = Schema.Schema.Type<
  typeof HubDbTableRowBatchCloneRequestSchema
>

export const BatchInputHubDbTableRowBatchCloneRequestSchema = Schema.Struct({
  inputs: Schema.Array(HubDbTableRowBatchCloneRequestSchema).annotate({
    description:
      'An array of HubDbTableRowBatchCloneRequest objects, each specifying the details of a row to be cloned. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputHubDbTableRowBatchCloneRequest = Schema.Schema.Type<
  typeof BatchInputHubDbTableRowBatchCloneRequestSchema
>

export const VariantSchema = Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })

export type Variant = Schema.Schema.Type<typeof VariantSchema>

export const HubDbTableRowV3BatchUpdateRequestSchema = Schema.Struct({
  childTableId: Schema.Union([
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
      description: 'Specifies the value for the column child table id',
      jsonSchemaExamples: [null],
    }),
  displayIndex: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The index position for displaying the row within the table.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the table row', jsonSchemaExamples: [null] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
      jsonSchemaExamples: [null],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
      jsonSchemaExamples: [null],
    }),
  ),
  values: Schema.Record(Schema.String, VariantSchema).annotate({
    description: 'List of key value pairs with the column name and column value',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type HubDbTableRowV3BatchUpdateRequest = Schema.Schema.Type<
  typeof HubDbTableRowV3BatchUpdateRequestSchema
>

export const BatchInputHubDbTableRowV3BatchUpdateRequestSchema = Schema.Struct({
  inputs: Schema.Array(HubDbTableRowV3BatchUpdateRequestSchema).annotate({
    description:
      'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputHubDbTableRowV3BatchUpdateRequest = Schema.Schema.Type<
  typeof BatchInputHubDbTableRowV3BatchUpdateRequestSchema
>

export const HubDbTableRowV3RequestSchema = Schema.Struct({
  childTableId: Schema.Union([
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
      description: 'Specifies the value for the column child table id',
      jsonSchemaExamples: [null],
    }),
  displayIndex: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The index position for displaying the row within the table.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
      jsonSchemaExamples: [null],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
      jsonSchemaExamples: [null],
    }),
  ),
  values: Schema.Record(Schema.String, VariantSchema).annotate({
    description: 'List of key value pairs with the column name and column value',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type HubDbTableRowV3Request = Schema.Schema.Type<typeof HubDbTableRowV3RequestSchema>

export const BatchInputHubDbTableRowV3RequestSchema = Schema.Struct({
  inputs: Schema.Array(HubDbTableRowV3RequestSchema).annotate({
    description:
      'An array of HubDbTableRowV3Request objects, each representing a row to be created. This property is required.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputHubDbTableRowV3Request = Schema.Schema.Type<
  typeof BatchInputHubDbTableRowV3RequestSchema
>

export const BatchInputStringSchema = Schema.Struct({
  inputs: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      'An array of strings representing the batch input values. Each item in the array is a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchInputString = Schema.Schema.Type<typeof BatchInputStringSchema>

export const HubDbTableRowV3Schema = Schema.Struct({
  childTableId: Schema.String.annotate({
    description: 'Specifies the value for the column child table id',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp at which the row is created', jsonSchemaExamples: [null] }),
  id: Schema.String.annotate({
    description: 'The id of the table row',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description:
      'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
    jsonSchemaExamples: [null],
  }),
  path: Schema.String.annotate({
    description:
      'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
    jsonSchemaExamples: [null],
  }),
  publishedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp indicating when the row was last published, in date-time format.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp at which the row is updated last time',
    jsonSchemaExamples: [null],
  }),
  values: Schema.Record(
    Schema.String,
    Schema.Struct({}).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'List of key value pairs with the column name and column value',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type HubDbTableRowV3 = Schema.Schema.Type<typeof HubDbTableRowV3Schema>

export const BatchResponseHubDbTableRowV3Schema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp indicating when the batch processing was completed.',
    jsonSchemaExamples: [null],
  }),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'A collection of related links associated with the batch response.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp indicating when the batch request was made.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(HubDbTableRowV3Schema).annotate({
    description:
      'An array of HubDbTableRowV3 objects representing the results of the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp indicating when the batch processing began.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseHubDbTableRowV3 = Schema.Schema.Type<
  typeof BatchResponseHubDbTableRowV3Schema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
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
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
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
    description: 'Specifies the main category of the error, determining the broad area of issue.',
    jsonSchemaExamples: [null],
  }),
  context: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description: 'An object containing context-specific information pertinent to the error.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorDetailSchema).annotate({
    description: 'The detailed error objects.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique ID of the error instance.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing links related to the error, such as documentation URLs or support contact pages.',
    jsonSchemaExamples: [null],
  }),
  message: Schema.String.annotate({
    description: 'A detailed message describing the error.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.String.annotate({
    description: 'The HTTP status code associated with the error.',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Identifies the subcategory of the error, providing more specific context within the main category.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'Ye olde error', jsonSchemaExamples: [null] })

export type StandardError = Schema.Schema.Type<typeof StandardErrorSchema>

export const BatchResponseHubDbTableRowV3WithErrorsSchema = Schema.Struct({
  completedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp indicating when the batch processing was completed.',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.optionalKey(
    Schema.Array(StandardErrorSchema).annotate({
      description:
        'An array of StandardError objects detailing any errors encountered during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'A collection of related links associated with the batch response.',
      jsonSchemaExamples: [null],
    }),
  ),
  numErrors: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of errors encountered during the batch operation.',
      jsonSchemaExamples: [null],
    }),
  ),
  requestedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp indicating when the batch request was made.',
      jsonSchemaExamples: [null],
    }),
  ),
  results: Schema.Array(HubDbTableRowV3Schema).annotate({
    description:
      'An array of HubDbTableRowV3 objects representing the successful results of the batch operation.',
    jsonSchemaExamples: [null],
  }),
  startedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp indicating when the batch processing began.',
    jsonSchemaExamples: [null],
  }),
  status: Schema.Literals(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']).annotate({
    description:
      'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BatchResponseHubDbTableRowV3WithErrors = Schema.Schema.Type<
  typeof BatchResponseHubDbTableRowV3WithErrorsSchema
>

export const BoundedNextPageSchema = Schema.Struct({
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL that can be used to retrieve the next set of results.',
      jsonSchemaExamples: [null],
    }),
  ),
  offset: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The offset value indicating the starting point for the next set of results.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BoundedNextPage = Schema.Schema.Type<typeof BoundedNextPageSchema>

export const BoundedPagingSchema = Schema.Struct({
  next: Schema.optionalKey(BoundedNextPageSchema),
}).annotate({ jsonSchemaExamples: [null] })

export type BoundedPaging = Schema.Schema.Type<typeof BoundedPagingSchema>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description: 'A paging cursor token for retrieving subsequent pages.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL that can be used to retrieve the next page results.',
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
    description: 'A paging cursor token for retrieving previous pages.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: "A URL that can be used to retrieve the previous pages' results.",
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

export const SimpleUserSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'The email address of the user.',
    jsonSchemaExamples: [null],
  }),
  firstName: Schema.String.annotate({
    description: 'The first name of the user.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the user.',
    jsonSchemaExamples: [null],
  }),
  lastName: Schema.String.annotate({
    description: 'The last name of the user.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type SimpleUser = Schema.Schema.Type<typeof SimpleUserSchema>

export const ForeignIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Unique identifier for the foreign ID.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'Name of the foreign ID.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.String.annotate({
    description: 'Type of the foreign ID.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ForeignId = Schema.Schema.Type<typeof ForeignIdSchema>

export const OptionSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the option was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  createdBy: Schema.optionalKey(SimpleUserSchema),
  createdByUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the user who created the option.',
      jsonSchemaExamples: [null],
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique ID of the option.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description: 'A user-friendly label that identifies the option.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'An internal name assigned to the option, distinct from the label.',
    jsonSchemaExamples: [null],
  }),
  order: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The order in which the option appears, represented as an integer.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.String.annotate({
    description: 'Indicates the category or data type of the option (e.g., string, number).',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the option was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  updatedBy: Schema.optionalKey(SimpleUserSchema),
  updatedByUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the user who last updated the option.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ description: 'A HubSpot property option', jsonSchemaExamples: [null] })

export type Option = Schema.Schema.Type<typeof OptionSchema>

export const ColumnSchema = Schema.Struct({
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the column was created.',
      jsonSchemaExamples: [null],
    }),
  ),
  createdBy: Schema.optionalKey(SimpleUserSchema),
  createdByUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the user who created the column.',
      jsonSchemaExamples: [null],
    }),
  ),
  deleted: Schema.Boolean.annotate({
    description: 'Indicates whether the column has been deleted.',
    jsonSchemaExamples: [null],
  }),
  description: Schema.String.annotate({
    description: 'The description of the column.',
    jsonSchemaExamples: [null],
  }),
  foreignColumnId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Foreign Column id',
      jsonSchemaExamples: [null],
    }),
  ),
  foreignIds: Schema.optionalKey(
    Schema.Array(ForeignIdSchema).annotate({
      description: 'Foreign Ids',
      jsonSchemaExamples: [null],
    }),
  ),
  foreignIdsById: Schema.optionalKey(
    Schema.Record(Schema.String, ForeignIdSchema).annotate({
      description: 'Foreign ids',
      jsonSchemaExamples: [null],
    }),
  ),
  foreignIdsByName: Schema.optionalKey(
    Schema.Record(Schema.String, ForeignIdSchema).annotate({
      description: 'Foreign ids by name',
      jsonSchemaExamples: [null],
    }),
  ),
  foreignTableId: Schema.optionalKey(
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
      .annotate({ description: 'Foreign table id referenced', jsonSchemaExamples: [null] }),
  ),
  id: Schema.String.annotate({ description: 'Column Id', jsonSchemaExamples: [null] }),
  label: Schema.String.annotate({ description: 'Label of the column', jsonSchemaExamples: [null] }),
  name: Schema.String.annotate({ description: 'Name of the column', jsonSchemaExamples: [null] }),
  optionCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of options available',
      jsonSchemaExamples: [null],
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(OptionSchema).annotate({
      description: 'Options to choose for select and multi-select columns',
      jsonSchemaExamples: [null],
    }),
  ),
  type: Schema.Literals([
    'BOOLEAN',
    'CODE',
    'COMPOSITE',
    'CTA',
    'CURRENCY',
    'DATE',
    'DATETIME',
    'EMBED',
    'FILE',
    'FOREIGN_ID',
    'HUBSPOT_VIDEO',
    'IMAGE',
    'JSON',
    'LOCATION',
    'MULTISELECT',
    'NULL',
    'NUMBER',
    'RICHTEXT',
    'SELECT',
    'TEXT',
    'URL',
    'VIDEO',
  ]).annotate({ description: 'Type of the column', jsonSchemaExamples: [null] }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The timestamp when the column was last updated.',
      jsonSchemaExamples: [null],
    }),
  ),
  updatedBy: Schema.optionalKey(SimpleUserSchema),
  updatedByUserId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The ID of the user who last updated the column.',
      jsonSchemaExamples: [null],
    }),
  ),
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Column width for HubDB UI',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type Column = Schema.Schema.Type<typeof ColumnSchema>

export const HubDbTableV3Schema = Schema.Struct({
  allowChildTables: Schema.Boolean.annotate({
    description: 'Specifies whether child tables can be created',
    jsonSchemaExamples: [null],
  }),
  allowPublicApiAccess: Schema.Boolean.annotate({
    description: 'Specifies whether the table can be read by public without authorization',
    jsonSchemaExamples: [null],
  }),
  columnCount: Schema.Union([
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
    .annotate({ description: 'Number of columns including deleted', jsonSchemaExamples: [null] }),
  columns: Schema.Array(ColumnSchema).annotate({
    description: 'List of columns in the table',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp at which the table is created',
    jsonSchemaExamples: [null],
  }),
  createdBy: Schema.optionalKey(SimpleUserSchema),
  deleted: Schema.Boolean.annotate({
    description: 'Specifies whether the table is marked as deleted.',
    jsonSchemaExamples: [null],
  }),
  deletedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp indicating when the table was deleted.',
    jsonSchemaExamples: [null],
  }),
  dynamicMetaTags: Schema.Record(
    Schema.String,
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
    jsonSchemaExamples: [null],
  }),
  enableChildTablePages: Schema.Boolean.annotate({
    description: 'Specifies creation of multi-level dynamic pages using child tables',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({ description: 'Id of the table', jsonSchemaExamples: [null] }),
  isOrderedManually: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the table rows are ordered manually.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.String.annotate({ description: 'Label of the table', jsonSchemaExamples: [null] }),
  name: Schema.String.annotate({ description: 'Name of the table', jsonSchemaExamples: [null] }),
  published: Schema.Boolean.annotate({
    description: 'Indicates whether the table is currently published.',
    jsonSchemaExamples: [null],
  }),
  publishedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp at which the table is published recently',
    jsonSchemaExamples: [null],
  }),
  rowCount: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Number of rows in the table',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp at which the table is updated recently',
    jsonSchemaExamples: [null],
  }),
  updatedBy: Schema.optionalKey(SimpleUserSchema),
  useForPages: Schema.Boolean.annotate({
    description: 'Specifies whether the table can be used for creation of dynamic pages',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type HubDbTableV3 = Schema.Schema.Type<typeof HubDbTableV3Schema>

export const CollectionResponseWithTotalHubDbTableV3Schema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(HubDbTableV3Schema).annotate({
    description:
      'An array of HubDbTableV3 objects, each representing the details of a HubDB table.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the total number of HubDB tables available.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseWithTotalHubDbTableV3 = Schema.Schema.Type<
  typeof CollectionResponseWithTotalHubDbTableV3Schema
>

export const ColumnRequestSchema = Schema.Struct({
  foreignColumnId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The id of the column from another table to which the column refers/points to.',
      jsonSchemaExamples: [null],
    }),
  ),
  foreignTableId: Schema.optionalKey(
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
        description: 'The id of another table to which the column refers/points to.',
        jsonSchemaExamples: [null],
      }),
  ),
  id: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Column Id',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({ description: 'Label of the column', jsonSchemaExamples: [null] }),
  maxNumberOfCharacters: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Defines the maximum number of characters allowed in the column.',
      jsonSchemaExamples: [null],
    }),
  ),
  maxNumberOfOptions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Specifies the maximum number of options that can be set for select and multi-select columns.',
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.String.annotate({ description: 'Name of the column', jsonSchemaExamples: [null] }),
  options: Schema.Array(OptionSchema).annotate({
    description: 'Options to choose for select and multi-select columns',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literals([
    'BOOLEAN',
    'CODE',
    'COMPOSITE',
    'CTA',
    'CURRENCY',
    'DATE',
    'DATETIME',
    'EMBED',
    'FILE',
    'FOREIGN_ID',
    'HUBSPOT_VIDEO',
    'IMAGE',
    'JSON',
    'LOCATION',
    'MULTISELECT',
    'NULL',
    'NUMBER',
    'RICHTEXT',
    'SELECT',
    'TEXT',
    'URL',
    'VIDEO',
  ]).annotate({ description: 'Type of the column', jsonSchemaExamples: [null] }),
}).annotate({ jsonSchemaExamples: [null] })

export type ColumnRequest = Schema.Schema.Type<typeof ColumnRequestSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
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

export const HubDbTableCloneRequestSchema = Schema.Struct({
  copyRows: Schema.Boolean.annotate({
    description: 'Specifies whether to copy the rows during clone',
    jsonSchemaExamples: [null],
  }),
  isHubspotDefined: Schema.Boolean.annotate({
    description: 'Indicates whether the table is defined by HubSpot.',
    jsonSchemaExamples: [null],
  }),
  newLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The new label for the cloned table',
      jsonSchemaExamples: [null],
    }),
  ),
  newName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The new name for the cloned table',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type HubDbTableCloneRequest = Schema.Schema.Type<typeof HubDbTableCloneRequestSchema>

export const HubDbTableV3RequestSchema = Schema.Struct({
  allowChildTables: Schema.Boolean.annotate({
    description: 'Specifies whether child tables can be created',
    jsonSchemaExamples: [null],
  }),
  allowPublicApiAccess: Schema.Boolean.annotate({
    description: 'Specifies whether the table can be read by public without authorization',
    jsonSchemaExamples: [null],
  }),
  columns: Schema.Array(ColumnRequestSchema).annotate({
    description: 'List of columns in the table',
    jsonSchemaExamples: [null],
  }),
  dynamicMetaTags: Schema.Record(
    Schema.String,
    Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
    jsonSchemaExamples: [null],
  }),
  enableChildTablePages: Schema.Boolean.annotate({
    description: 'Specifies creation of multi-level dynamic pages using child tables',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({ description: 'Label of the table', jsonSchemaExamples: [null] }),
  name: Schema.String.annotate({ description: 'Name of the table', jsonSchemaExamples: [null] }),
  useForPages: Schema.Boolean.annotate({
    description: 'Specifies whether the table can be used for creation of dynamic pages',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type HubDbTableV3Request = Schema.Schema.Type<typeof HubDbTableV3RequestSchema>

export const ImportResultSchema = Schema.Struct({
  duplicateRows: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specifies number of duplicate rows',
    jsonSchemaExamples: [null],
  }),
  errors: Schema.Array(ErrorSchema).annotate({
    description: 'List of errors during import',
    jsonSchemaExamples: [null],
  }),
  rowLimitExceeded: Schema.Boolean.annotate({
    description: 'Specifies whether row limit exceeded during import',
    jsonSchemaExamples: [null],
  }),
  rowsImported: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Specifies number of rows imported',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ImportResult = Schema.Schema.Type<typeof ImportResultSchema>

export const RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema = Schema.Struct({
  paging: Schema.optionalKey(BoundedPagingSchema),
  results: Schema.Array(HubDbTableRowV3Schema).annotate({
    description:
      'An array containing the HubDb table rows wrapped in a HubDbTableRowV3Wrapper object.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of rows available in the collection.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('RANDOM_ACCESS')
    .pipe(Schema.withDecodingDefault(Effect.succeed('RANDOM_ACCESS')))
    .annotate({
      description: "Indicates the type of response, which is 'RANDOM_ACCESS' by default.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type RandomAccessCollectionResponseWithTotalHubDbTableRowV3 = Schema.Schema.Type<
  typeof RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema
>

export const StreamingCollectionResponseWithTotalHubDbTableRowV3Schema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(HubDbTableRowV3Schema).annotate({
    description:
      'An array containing the HubDB table rows returned in the current response. Each item is a HubDbTableRowV3Wrapper object.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of rows available in the collection.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('STREAMING')
    .pipe(Schema.withDecodingDefault(Effect.succeed('STREAMING')))
    .annotate({
      description: "Indicates the type of response, which is 'STREAMING' by default.",
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type StreamingCollectionResponseWithTotalHubDbTableRowV3 = Schema.Schema.Type<
  typeof StreamingCollectionResponseWithTotalHubDbTableRowV3Schema
>

export const UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema = Schema.Union([
  RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema,
  StreamingCollectionResponseWithTotalHubDbTableRowV3Schema,
]).annotate({ jsonSchemaExamples: [null] })

export type UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3 = Schema.Schema.Type<
  typeof UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        hubdb: '',
        'hubdb.rows.read': '',
        'hubdb.rows.write': '',
        'hubdb.tables.publish': '',
        'hubdb.tables.read': '',
        'hubdb.tables.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    hubdb: { developer: true },
    'hubdb.rows.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'hubdb.rows.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'hubdb.tables.publish': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'hubdb.tables.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'hubdb.tables.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCmsHubdb202609TablesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      contentType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      isGetLocalizedSchema: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      sort: Schema.optionalKey(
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
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      updatedAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseWithTotalHubDbTableV3Schema),
})

export const postCmsHubdb202609TablesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(HubDbTableV3RequestSchema),
  response: Schema.toStandardSchemaV1(HubDbTableV3Schema),
})

export const getCmsHubdb202609TablesDraftHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      contentType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      createdAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      createdAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      createdBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      isGetLocalizedSchema: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      sort: Schema.optionalKey(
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
      updatedAfter: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      updatedAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      updatedBefore: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseWithTotalHubDbTableV3Schema),
})

export const getCmsHubdb202609TablesTableIdOrNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      includeForeignIds: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      isGetLocalizedSchema: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HubDbTableV3Schema),
})

export const deleteCmsHubdb202609TablesTableIdOrNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})

export const getCmsHubdb202609TablesTableIdOrNameDraftHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      includeForeignIds: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      isGetLocalizedSchema: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HubDbTableV3Schema),
})

export const patchCmsHubdb202609TablesTableIdOrNameDraftHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      includeForeignIds: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      isGetLocalizedSchema: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(HubDbTableV3RequestSchema),
  response: Schema.toStandardSchemaV1(HubDbTableV3Schema),
})

export const postCmsHubdb202609TablesTableIdOrNameDraftCloneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(HubDbTableCloneRequestSchema),
  response: Schema.toStandardSchemaV1(HubDbTableV3Schema),
})

export const getCmsHubdb202609TablesTableIdOrNameDraftExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
})

export const postCmsHubdb202609TablesTableIdOrNameDraftImportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      config: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      file: Schema.optionalKey(Schema.instanceOf(File).annotate({ jsonSchemaExamples: [null] })),
    }).annotate({ jsonSchemaExamples: [null] }),
  ),
  response: Schema.toStandardSchemaV1(ImportResultSchema),
})

export const postCmsHubdb202609TablesTableIdOrNameDraftPublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeForeignIds: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HubDbTableV3Schema),
})

export const postCmsHubdb202609TablesTableIdOrNameDraftResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeForeignIds: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HubDbTableV3Schema),
})

export const getCmsHubdb202609TablesTableIdOrNameExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
})

export const getCmsHubdb202609TablesTableIdOrNameRowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      properties: Schema.optionalKey(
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
      sort: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(HubDbTableRowV3RequestSchema),
  response: Schema.toStandardSchemaV1(HubDbTableRowV3Schema),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsBatchReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputStringSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponseHubDbTableRowV3Schema,
      BatchResponseHubDbTableRowV3WithErrorsSchema,
    ]),
  ),
})

export const getCmsHubdb202609TablesTableIdOrNameRowsDraftHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      archived: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      properties: Schema.optionalKey(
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
      sort: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCloneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputHubDbTableRowBatchCloneRequestSchema),
  response: Schema.toStandardSchemaV1(BatchResponseHubDbTableRowV3Schema),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputHubDbTableRowV3RequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponseHubDbTableRowV3Schema,
      BatchResponseHubDbTableRowV3WithErrorsSchema,
    ]),
  ),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurgeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputStringSchema),
  response: Schema.toStandardSchemaV1(BatchResponseHubDbTableRowV3WithErrorsSchema),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputStringSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponseHubDbTableRowV3Schema,
      BatchResponseHubDbTableRowV3WithErrorsSchema,
    ]),
  ),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplaceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputHubDbTableRowV3BatchUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponseHubDbTableRowV3Schema,
      BatchResponseHubDbTableRowV3WithErrorsSchema,
    ]),
  ),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(BatchInputHubDbTableRowV3BatchUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Union([
      BatchResponseHubDbTableRowV3Schema,
      BatchResponseHubDbTableRowV3WithErrorsSchema,
    ]),
  ),
})

export const getCmsHubdb202609TablesTableIdOrNameRowsRowIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rowId: Schema.String.check(Schema.isPattern(/\d+/)).annotate({ jsonSchemaExamples: [null] }),
      tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HubDbTableRowV3Schema),
})

export const getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rowId: Schema.String.check(Schema.isPattern(/\d+/)).annotate({ jsonSchemaExamples: [null] }),
      tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HubDbTableRowV3Schema),
})

export const putCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rowId: Schema.String.check(Schema.isPattern(/\d+/)).annotate({ jsonSchemaExamples: [null] }),
      tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(HubDbTableRowV3RequestSchema),
  response: Schema.toStandardSchemaV1(HubDbTableRowV3Schema),
})

export const deleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rowId: Schema.String.check(Schema.isPattern(/\d+/)).annotate({ jsonSchemaExamples: [null] }),
      tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const patchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rowId: Schema.String.check(Schema.isPattern(/\d+/)).annotate({ jsonSchemaExamples: [null] }),
      tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(HubDbTableRowV3RequestSchema),
  response: Schema.toStandardSchemaV1(HubDbTableRowV3Schema),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      rowId: Schema.String.check(Schema.isPattern(/\d+/)).annotate({ jsonSchemaExamples: [null] }),
      tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
    }),
  ),
  response: Schema.toStandardSchemaV1(HubDbTableRowV3Schema),
})

export const postCmsHubdb202609TablesTableIdOrNameUnpublishHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeForeignIds: Schema.optionalKey(
        Schema.String.check(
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
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(HubDbTableV3Schema),
})

export const deleteCmsHubdb202609TablesTableIdOrNameVersionsVersionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      tableIdOrName: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      versionId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})
