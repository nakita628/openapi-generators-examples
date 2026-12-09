import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const HubDbTableRowBatchCloneRequestSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the row to be cloned.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name for the cloned row.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type HubDbTableRowBatchCloneRequest = v.InferOutput<
  typeof HubDbTableRowBatchCloneRequestSchema
>

export const BatchInputHubDbTableRowBatchCloneRequestSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(HubDbTableRowBatchCloneRequestSchema),
      v.description(
        'An array of HubDbTableRowBatchCloneRequest objects, each specifying the details of a row to be cloned. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputHubDbTableRowBatchCloneRequest = v.InferOutput<
  typeof BatchInputHubDbTableRowBatchCloneRequestSchema
>

export const VariantSchema = v.pipe(v.partial(v.object({})), v.metadata({ examples: [null] }))

export type Variant = v.InferOutput<typeof VariantSchema>

export const HubDbTableRowV3BatchUpdateRequestSchema = v.pipe(
  v.object({
    childTableId: v.pipe(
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
      v.description('Specifies the value for the column child table id'),
      v.metadata({ examples: [null] }),
    ),
    displayIndex: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The index position for displaying the row within the table.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The id of the table row'),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    values: v.pipe(
      v.record(v.string(), VariantSchema),
      v.description('List of key value pairs with the column name and column value'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type HubDbTableRowV3BatchUpdateRequest = v.InferOutput<
  typeof HubDbTableRowV3BatchUpdateRequestSchema
>

export const BatchInputHubDbTableRowV3BatchUpdateRequestSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(HubDbTableRowV3BatchUpdateRequestSchema),
      v.description(
        'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputHubDbTableRowV3BatchUpdateRequest = v.InferOutput<
  typeof BatchInputHubDbTableRowV3BatchUpdateRequestSchema
>

export const HubDbTableRowV3RequestSchema = v.pipe(
  v.object({
    childTableId: v.pipe(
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
      v.description('Specifies the value for the column child table id'),
      v.metadata({ examples: [null] }),
    ),
    displayIndex: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The index position for displaying the row within the table.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    values: v.pipe(
      v.record(v.string(), VariantSchema),
      v.description('List of key value pairs with the column name and column value'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type HubDbTableRowV3Request = v.InferOutput<typeof HubDbTableRowV3RequestSchema>

export const BatchInputHubDbTableRowV3RequestSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(HubDbTableRowV3RequestSchema),
      v.description(
        'An array of HubDbTableRowV3Request objects, each representing a row to be created. This property is required.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputHubDbTableRowV3Request = v.InferOutput<
  typeof BatchInputHubDbTableRowV3RequestSchema
>

export const BatchInputStringSchema = v.pipe(
  v.object({
    inputs: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An array of strings representing the batch input values. Each item in the array is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchInputString = v.InferOutput<typeof BatchInputStringSchema>

export const HubDbTableRowV3Schema = v.pipe(
  v.object({
    childTableId: v.pipe(
      v.string(),
      v.description('Specifies the value for the column child table id'),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp at which the row is created'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The id of the table row'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
      ),
      v.metadata({ examples: [null] }),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
      ),
      v.metadata({ examples: [null] }),
    ),
    publishedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The timestamp indicating when the row was last published, in date-time format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp at which the row is updated last time'),
      v.metadata({ examples: [null] }),
    ),
    values: v.pipe(
      v.record(v.string(), v.pipe(v.partial(v.object({})), v.metadata({ examples: [null] }))),
      v.description('List of key value pairs with the column name and column value'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type HubDbTableRowV3 = v.InferOutput<typeof HubDbTableRowV3Schema>

export const BatchResponseHubDbTableRowV3Schema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp indicating when the batch processing was completed.'),
      v.metadata({ examples: [null] }),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('A collection of related links associated with the batch response.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp indicating when the batch request was made.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(HubDbTableRowV3Schema),
      v.description(
        'An array of HubDbTableRowV3 objects representing the results of the batch operation.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp indicating when the batch processing began.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseHubDbTableRowV3 = v.InferOutput<typeof BatchResponseHubDbTableRowV3Schema>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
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
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const StandardErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description(
        'Specifies the main category of the error, determining the broad area of issue.',
      ),
      v.metadata({ examples: [null] }),
    ),
    context: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description('An object containing context-specific information pertinent to the error.'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.pipe(
      v.array(ErrorDetailSchema),
      v.description('The detailed error objects.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique ID of the error instance.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object containing links related to the error, such as documentation URLs or support contact pages.',
      ),
      v.metadata({ examples: [null] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A detailed message describing the error.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The HTTP status code associated with the error.'),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.partial(v.object({})),
        v.description(
          'Identifies the subcategory of the error, providing more specific context within the main category.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('Ye olde error'),
  v.metadata({ examples: [null] }),
)

export type StandardError = v.InferOutput<typeof StandardErrorSchema>

export const BatchResponseHubDbTableRowV3WithErrorsSchema = v.pipe(
  v.object({
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp indicating when the batch processing was completed.'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(StandardErrorSchema),
        v.description(
          'An array of StandardError objects detailing any errors encountered during the batch operation.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('A collection of related links associated with the batch response.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    numErrors: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of errors encountered during the batch operation.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    requestedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp indicating when the batch request was made.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    results: v.pipe(
      v.array(HubDbTableRowV3Schema),
      v.description(
        'An array of HubDbTableRowV3 objects representing the successful results of the batch operation.',
      ),
      v.metadata({ examples: [null] }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp indicating when the batch processing began.'),
      v.metadata({ examples: [null] }),
    ),
    status: v.pipe(
      v.picklist(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING']),
      v.description(
        'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BatchResponseHubDbTableRowV3WithErrors = v.InferOutput<
  typeof BatchResponseHubDbTableRowV3WithErrorsSchema
>

export const BoundedNextPageSchema = v.pipe(
  v.object({
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A URL that can be used to retrieve the next set of results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The offset value indicating the starting point for the next set of results.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BoundedNextPage = v.InferOutput<typeof BoundedNextPageSchema>

export const BoundedPagingSchema = v.pipe(
  v.partial(v.object({ next: BoundedNextPageSchema })),
  v.metadata({ examples: [null] }),
)

export type BoundedPaging = v.InferOutput<typeof BoundedPagingSchema>

export const NextPageSchema = v.pipe(
  v.object({
    after: v.pipe(
      v.string(),
      v.description('A paging cursor token for retrieving subsequent pages.'),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description('A URL that can be used to retrieve the next page results.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const PreviousPageSchema = v.pipe(
  v.object({
    before: v.pipe(
      v.string(),
      v.description('A paging cursor token for retrieving previous pages.'),
      v.metadata({ examples: [null] }),
    ),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description("A URL that can be used to retrieve the previous pages' results."),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  ),
  v.metadata({ examples: [null] }),
)

export type PreviousPage = v.InferOutput<typeof PreviousPageSchema>

export const PagingSchema = v.pipe(
  v.partial(v.object({ next: NextPageSchema, prev: PreviousPageSchema })),
  v.description(
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  ),
  v.metadata({ examples: [null] }),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const SimpleUserSchema = v.pipe(
  v.object({
    email: v.pipe(
      v.string(),
      v.description('The email address of the user.'),
      v.metadata({ examples: [null] }),
    ),
    firstName: v.pipe(
      v.string(),
      v.description('The first name of the user.'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the user.'),
      v.metadata({ examples: [null] }),
    ),
    lastName: v.pipe(
      v.string(),
      v.description('The last name of the user.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type SimpleUser = v.InferOutput<typeof SimpleUserSchema>

export const ForeignIdSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the foreign ID.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the foreign ID.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Type of the foreign ID.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ForeignId = v.InferOutput<typeof ForeignIdSchema>

export const OptionSchema = v.pipe(
  v.object({
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the option was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    createdBy: v.optional(SimpleUserSchema),
    createdByUserId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the user who created the option.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique ID of the option.'),
      v.metadata({ examples: [null] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('A user-friendly label that identifies the option.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('An internal name assigned to the option, distinct from the label.'),
      v.metadata({ examples: [null] }),
    ),
    order: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The order in which the option appears, represented as an integer.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Indicates the category or data type of the option (e.g., string, number).'),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the option was last updated, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    updatedBy: v.optional(SimpleUserSchema),
    updatedByUserId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the user who last updated the option.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description('A HubSpot property option'),
  v.metadata({ examples: [null] }),
)

export type Option = v.InferOutput<typeof OptionSchema>

export const ColumnSchema = v.pipe(
  v.object({
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The timestamp when the column was created.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    createdBy: v.optional(SimpleUserSchema),
    createdByUserId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the user who created the column.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    deleted: v.pipe(
      v.boolean(),
      v.description('Indicates whether the column has been deleted.'),
      v.metadata({ examples: [null] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the column.'),
      v.metadata({ examples: [null] }),
    ),
    foreignColumnId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Foreign Column id'),
        v.metadata({ examples: [null] }),
      ),
    ),
    foreignIds: v.optional(
      v.pipe(
        v.array(ForeignIdSchema),
        v.description('Foreign Ids'),
        v.metadata({ examples: [null] }),
      ),
    ),
    foreignIdsById: v.optional(
      v.pipe(
        v.record(v.string(), ForeignIdSchema),
        v.description('Foreign ids'),
        v.metadata({ examples: [null] }),
      ),
    ),
    foreignIdsByName: v.optional(
      v.pipe(
        v.record(v.string(), ForeignIdSchema),
        v.description('Foreign ids by name'),
        v.metadata({ examples: [null] }),
      ),
    ),
    foreignTableId: v.optional(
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
        v.description('Foreign table id referenced'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(v.string(), v.description('Column Id'), v.metadata({ examples: [null] })),
    label: v.pipe(
      v.string(),
      v.description('Label of the column'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(v.string(), v.description('Name of the column'), v.metadata({ examples: [null] })),
    optionCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of options available'),
        v.metadata({ examples: [null] }),
      ),
    ),
    options: v.optional(
      v.pipe(
        v.array(OptionSchema),
        v.description('Options to choose for select and multi-select columns'),
        v.metadata({ examples: [null] }),
      ),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('Type of the column'),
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
        v.description('The timestamp when the column was last updated.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    updatedBy: v.optional(SimpleUserSchema),
    updatedByUserId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The ID of the user who last updated the column.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Column width for HubDB UI'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type Column = v.InferOutput<typeof ColumnSchema>

export const HubDbTableV3Schema = v.pipe(
  v.object({
    allowChildTables: v.pipe(
      v.boolean(),
      v.description('Specifies whether child tables can be created'),
      v.metadata({ examples: [null] }),
    ),
    allowPublicApiAccess: v.pipe(
      v.boolean(),
      v.description('Specifies whether the table can be read by public without authorization'),
      v.metadata({ examples: [null] }),
    ),
    columnCount: v.pipe(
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
      v.description('Number of columns including deleted'),
      v.metadata({ examples: [null] }),
    ),
    columns: v.pipe(
      v.array(ColumnSchema),
      v.description('List of columns in the table'),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp at which the table is created'),
      v.metadata({ examples: [null] }),
    ),
    createdBy: v.optional(SimpleUserSchema),
    deleted: v.pipe(
      v.boolean(),
      v.description('Specifies whether the table is marked as deleted.'),
      v.metadata({ examples: [null] }),
    ),
    deletedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp indicating when the table was deleted.'),
      v.metadata({ examples: [null] }),
    ),
    dynamicMetaTags: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
      ),
      v.metadata({ examples: [null] }),
    ),
    enableChildTablePages: v.pipe(
      v.boolean(),
      v.description('Specifies creation of multi-level dynamic pages using child tables'),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(v.string(), v.description('Id of the table'), v.metadata({ examples: [null] })),
    isOrderedManually: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether the table rows are ordered manually.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.pipe(
      v.string(),
      v.description('Label of the table'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(v.string(), v.description('Name of the table'), v.metadata({ examples: [null] })),
    published: v.pipe(
      v.boolean(),
      v.description('Indicates whether the table is currently published.'),
      v.metadata({ examples: [null] }),
    ),
    publishedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp at which the table is published recently'),
      v.metadata({ examples: [null] }),
    ),
    rowCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of rows in the table'),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp at which the table is updated recently'),
      v.metadata({ examples: [null] }),
    ),
    updatedBy: v.optional(SimpleUserSchema),
    useForPages: v.pipe(
      v.boolean(),
      v.description('Specifies whether the table can be used for creation of dynamic pages'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type HubDbTableV3 = v.InferOutput<typeof HubDbTableV3Schema>

export const CollectionResponseWithTotalHubDbTableV3Schema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(HubDbTableV3Schema),
      v.description(
        'An array of HubDbTableV3 objects, each representing the details of a HubDB table.',
      ),
      v.metadata({ examples: [null] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer representing the total number of HubDB tables available.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CollectionResponseWithTotalHubDbTableV3 = v.InferOutput<
  typeof CollectionResponseWithTotalHubDbTableV3Schema
>

export const ColumnRequestSchema = v.pipe(
  v.object({
    foreignColumnId: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The id of the column from another table to which the column refers/points to.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    foreignTableId: v.optional(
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
        v.description('The id of another table to which the column refers/points to.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Column Id'),
      v.metadata({ examples: [null] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('Label of the column'),
      v.metadata({ examples: [null] }),
    ),
    maxNumberOfCharacters: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Defines the maximum number of characters allowed in the column.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    maxNumberOfOptions: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Specifies the maximum number of options that can be set for select and multi-select columns.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.pipe(v.string(), v.description('Name of the column'), v.metadata({ examples: [null] })),
    options: v.pipe(
      v.array(OptionSchema),
      v.description('Options to choose for select and multi-select columns'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('Type of the column'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ColumnRequest = v.InferOutput<typeof ColumnRequestSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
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
        v.description('Context about the error condition'),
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
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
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
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const HubDbTableCloneRequestSchema = v.pipe(
  v.object({
    copyRows: v.pipe(
      v.boolean(),
      v.description('Specifies whether to copy the rows during clone'),
      v.metadata({ examples: [null] }),
    ),
    isHubspotDefined: v.pipe(
      v.boolean(),
      v.description('Indicates whether the table is defined by HubSpot.'),
      v.metadata({ examples: [null] }),
    ),
    newLabel: v.optional(
      v.pipe(
        v.string(),
        v.description('The new label for the cloned table'),
        v.metadata({ examples: [null] }),
      ),
    ),
    newName: v.optional(
      v.pipe(
        v.string(),
        v.description('The new name for the cloned table'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type HubDbTableCloneRequest = v.InferOutput<typeof HubDbTableCloneRequestSchema>

export const HubDbTableV3RequestSchema = v.pipe(
  v.object({
    allowChildTables: v.pipe(
      v.boolean(),
      v.description('Specifies whether child tables can be created'),
      v.metadata({ examples: [null] }),
    ),
    allowPublicApiAccess: v.pipe(
      v.boolean(),
      v.description('Specifies whether the table can be read by public without authorization'),
      v.metadata({ examples: [null] }),
    ),
    columns: v.pipe(
      v.array(ColumnRequestSchema),
      v.description('List of columns in the table'),
      v.metadata({ examples: [null] }),
    ),
    dynamicMetaTags: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
      ),
      v.metadata({ examples: [null] }),
    ),
    enableChildTablePages: v.pipe(
      v.boolean(),
      v.description('Specifies creation of multi-level dynamic pages using child tables'),
      v.metadata({ examples: [null] }),
    ),
    label: v.pipe(
      v.string(),
      v.description('Label of the table'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(v.string(), v.description('Name of the table'), v.metadata({ examples: [null] })),
    useForPages: v.pipe(
      v.boolean(),
      v.description('Specifies whether the table can be used for creation of dynamic pages'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type HubDbTableV3Request = v.InferOutput<typeof HubDbTableV3RequestSchema>

export const ImportResultSchema = v.pipe(
  v.object({
    duplicateRows: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specifies number of duplicate rows'),
      v.metadata({ examples: [null] }),
    ),
    errors: v.pipe(
      v.array(ErrorSchema),
      v.description('List of errors during import'),
      v.metadata({ examples: [null] }),
    ),
    rowLimitExceeded: v.pipe(
      v.boolean(),
      v.description('Specifies whether row limit exceeded during import'),
      v.metadata({ examples: [null] }),
    ),
    rowsImported: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Specifies number of rows imported'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ImportResult = v.InferOutput<typeof ImportResultSchema>

export const RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema = v.pipe(
  v.object({
    paging: v.optional(BoundedPagingSchema),
    results: v.pipe(
      v.array(HubDbTableRowV3Schema),
      v.description(
        'An array containing the HubDb table rows wrapped in a HubDbTableRowV3Wrapper object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of rows available in the collection.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('RANDOM_ACCESS'), 'RANDOM_ACCESS'),
      v.description("Indicates the type of response, which is 'RANDOM_ACCESS' by default."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type RandomAccessCollectionResponseWithTotalHubDbTableRowV3 = v.InferOutput<
  typeof RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema
>

export const StreamingCollectionResponseWithTotalHubDbTableRowV3Schema = v.pipe(
  v.object({
    paging: v.optional(PagingSchema),
    results: v.pipe(
      v.array(HubDbTableRowV3Schema),
      v.description(
        'An array containing the HubDB table rows returned in the current response. Each item is a HubDbTableRowV3Wrapper object.',
      ),
      v.metadata({ examples: [null] }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of rows available in the collection.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('STREAMING'), 'STREAMING'),
      v.description("Indicates the type of response, which is 'STREAMING' by default."),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type StreamingCollectionResponseWithTotalHubDbTableRowV3 = v.InferOutput<
  typeof StreamingCollectionResponseWithTotalHubDbTableRowV3Schema
>

export const UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema = v.pipe(
  v.union([
    RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema,
    StreamingCollectionResponseWithTotalHubDbTableRowV3Schema,
  ]),
  v.metadata({ examples: [null] }),
)

export type UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3 = v.InferOutput<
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
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      contentType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      createdAfter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      createdBefore: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      isGetLocalizedSchema: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'string', examples: [null] },
            examples: [null],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAfter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedBefore: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponseWithTotalHubDbTableV3Schema,
})

export const postCmsHubdb202609TablesHandler = defineHandler({
  json: HubDbTableV3RequestSchema,
  response: HubDbTableV3Schema,
})

export const getCmsHubdb202609TablesDraftHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      contentType: v.pipe(v.string(), v.metadata({ examples: [null] })),
      createdAfter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      createdBefore: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      isGetLocalizedSchema: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'string', examples: [null] },
            examples: [null],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAfter: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedBefore: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: CollectionResponseWithTotalHubDbTableV3Schema,
})

export const getCmsHubdb202609TablesTableIdOrNameHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      includeForeignIds: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      isGetLocalizedSchema: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: HubDbTableV3Schema,
})

export const deleteCmsHubdb202609TablesTableIdOrNameHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
})

export const getCmsHubdb202609TablesTableIdOrNameDraftHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      includeForeignIds: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      isGetLocalizedSchema: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: HubDbTableV3Schema,
})

export const patchCmsHubdb202609TablesTableIdOrNameDraftHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      includeForeignIds: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      isGetLocalizedSchema: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  json: HubDbTableV3RequestSchema,
  response: HubDbTableV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameDraftCloneHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: HubDbTableCloneRequestSchema,
  response: HubDbTableV3Schema,
})

export const getCmsHubdb202609TablesTableIdOrNameDraftExportHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(v.object({ format: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
})

export const postCmsHubdb202609TablesTableIdOrNameDraftImportHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  form: v.pipe(
    v.partial(
      v.object({
        config: v.pipe(v.string(), v.metadata({ examples: [null] })),
        file: v.pipe(v.file(), v.metadata({ examples: [null] })),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  response: ImportResultSchema,
})

export const postCmsHubdb202609TablesTableIdOrNameDraftPublishHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      includeForeignIds: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: HubDbTableV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameDraftResetHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      includeForeignIds: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: HubDbTableV3Schema,
})

export const getCmsHubdb202609TablesTableIdOrNameExportHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(v.object({ format: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
})

export const getCmsHubdb202609TablesTableIdOrNameRowsHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      properties: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'string', examples: [null] },
            examples: [null],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'string', examples: [null] },
            examples: [null],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameRowsHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: HubDbTableRowV3RequestSchema,
  response: HubDbTableRowV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameRowsBatchReadHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputStringSchema,
  response: v.union([
    BatchResponseHubDbTableRowV3Schema,
    BatchResponseHubDbTableRowV3WithErrorsSchema,
  ]),
})

export const getCmsHubdb202609TablesTableIdOrNameRowsDraftHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      after: v.pipe(v.string(), v.metadata({ examples: [null] })),
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            examples: [null],
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.metadata({ examples: [null] }),
      ),
      properties: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'string', examples: [null] },
            examples: [null],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
      sort: v.pipe(
        v.pipe(
          v.unknown(),
          v.metadata({
            type: 'array',
            items: { type: 'string', examples: [null] },
            examples: [null],
          }),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCloneHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputHubDbTableRowBatchCloneRequestSchema,
  response: BatchResponseHubDbTableRowV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreateHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputHubDbTableRowV3RequestSchema,
  response: v.union([
    BatchResponseHubDbTableRowV3Schema,
    BatchResponseHubDbTableRowV3WithErrorsSchema,
  ]),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurgeHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputStringSchema,
  response: BatchResponseHubDbTableRowV3WithErrorsSchema,
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReadHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputStringSchema,
  response: v.union([
    BatchResponseHubDbTableRowV3Schema,
    BatchResponseHubDbTableRowV3WithErrorsSchema,
  ]),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplaceHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputHubDbTableRowV3BatchUpdateRequestSchema,
  response: v.union([
    BatchResponseHubDbTableRowV3Schema,
    BatchResponseHubDbTableRowV3WithErrorsSchema,
  ]),
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdateHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  json: BatchInputHubDbTableRowV3BatchUpdateRequestSchema,
  response: v.union([
    BatchResponseHubDbTableRowV3Schema,
    BatchResponseHubDbTableRowV3WithErrorsSchema,
  ]),
})

export const getCmsHubdb202609TablesTableIdOrNameRowsRowIdHandler = defineHandler({
  param: v.object({
    rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
    tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.partial(
    v.object({
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: HubDbTableRowV3Schema,
})

export const getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: v.object({
    rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
    tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.partial(
    v.object({
      archived: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: HubDbTableRowV3Schema,
})

export const putCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: v.object({
    rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
    tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: HubDbTableRowV3RequestSchema,
  response: HubDbTableRowV3Schema,
})

export const deleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: v.object({
    rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
    tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
})

export const patchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: v.object({
    rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
    tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: HubDbTableRowV3RequestSchema,
  response: HubDbTableRowV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneHandler = defineHandler({
  param: v.object({
    rowId: v.pipe(v.pipe(v.string(), v.regex(/\d+/)), v.metadata({ examples: [null] })),
    tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  query: v.partial(v.object({ name: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
  response: HubDbTableRowV3Schema,
})

export const postCmsHubdb202609TablesTableIdOrNameUnpublishHandler = defineHandler({
  param: v.object({ tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })) }),
  query: v.partial(
    v.object({
      includeForeignIds: v.pipe(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean', examples: [null] }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: HubDbTableV3Schema,
})

export const deleteCmsHubdb202609TablesTableIdOrNameVersionsVersionIdHandler = defineHandler({
  param: v.object({
    tableIdOrName: v.pipe(v.string(), v.metadata({ examples: [null] })),
    versionId: v.pipe(
      v.pipe(
        v.string(),
        v.metadata({ pattern: '\\d+', type: 'integer', format: 'int64', examples: [null] }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})
