import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const HubDbTableRowBatchCloneRequestSchema = type({
  id: type('string').describe('The ID of the row to be cloned.'),
  'name?': type('string').describe('The name for the cloned row.'),
})

export type HubDbTableRowBatchCloneRequest = typeof HubDbTableRowBatchCloneRequestSchema.infer

export const BatchInputHubDbTableRowBatchCloneRequestSchema = type({
  inputs: type(HubDbTableRowBatchCloneRequestSchema)
    .array()
    .describe(
      'An array of HubDbTableRowBatchCloneRequest objects, each specifying the details of a row to be cloned. This property is required.',
    ),
})

export type BatchInputHubDbTableRowBatchCloneRequest =
  typeof BatchInputHubDbTableRowBatchCloneRequestSchema.infer

export const VariantSchema = type({})

export type Variant = typeof VariantSchema.infer

export const HubDbTableRowV3BatchUpdateRequestSchema = type({
  childTableId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Specifies the value for the column child table id'),
  displayIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index position for displaying the row within the table.',
  ),
  'id?': type('string').describe('The id of the table row'),
  'name?': type('string').describe(
    'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
  ),
  'path?': type('string').describe(
    'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
  ),
  values: type({ '[string]': VariantSchema }).describe(
    'List of key value pairs with the column name and column value',
  ),
})

export type HubDbTableRowV3BatchUpdateRequest = typeof HubDbTableRowV3BatchUpdateRequestSchema.infer

export const BatchInputHubDbTableRowV3BatchUpdateRequestSchema = type({
  inputs: type(HubDbTableRowV3BatchUpdateRequestSchema)
    .array()
    .describe(
      'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
    ),
})

export type BatchInputHubDbTableRowV3BatchUpdateRequest =
  typeof BatchInputHubDbTableRowV3BatchUpdateRequestSchema.infer

export const HubDbTableRowV3RequestSchema = type({
  childTableId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Specifies the value for the column child table id'),
  displayIndex: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The index position for displaying the row within the table.',
  ),
  'name?': type('string').describe(
    'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
  ),
  'path?': type('string').describe(
    'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
  ),
  values: type({ '[string]': VariantSchema }).describe(
    'List of key value pairs with the column name and column value',
  ),
})

export type HubDbTableRowV3Request = typeof HubDbTableRowV3RequestSchema.infer

export const BatchInputHubDbTableRowV3RequestSchema = type({
  inputs: type(HubDbTableRowV3RequestSchema)
    .array()
    .describe(
      'An array of HubDbTableRowV3Request objects, each representing a row to be created. This property is required.',
    ),
})

export type BatchInputHubDbTableRowV3Request = typeof BatchInputHubDbTableRowV3RequestSchema.infer

export const BatchInputStringSchema = type({
  inputs: type('string[]').describe(
    'An array of strings representing the batch input values. Each item in the array is a string.',
  ),
})

export type BatchInputString = typeof BatchInputStringSchema.infer

export const HubDbTableRowV3Schema = type({
  childTableId: type('string').describe('Specifies the value for the column child table id'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp at which the row is created'),
  id: type('string').describe('The id of the table row'),
  name: type('string').describe(
    'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
  ),
  path: type('string').describe(
    'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
  ),
  publishedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the row was last published, in date-time format.'),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp at which the row is updated last time'),
  values: type({ '[string]': type({}) }).describe(
    'List of key value pairs with the column name and column value',
  ),
})

export type HubDbTableRowV3 = typeof HubDbTableRowV3Schema.infer

export const BatchResponseHubDbTableRowV3Schema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the batch processing was completed.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A collection of related links associated with the batch response.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the batch request was made.'),
  results: type(HubDbTableRowV3Schema)
    .array()
    .describe(
      'An array of HubDbTableRowV3 objects representing the results of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the batch processing began.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
  ),
})

export type BatchResponseHubDbTableRowV3 = typeof BatchResponseHubDbTableRowV3Schema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const StandardErrorSchema = type({
  category: type('string').describe(
    'Specifies the main category of the error, determining the broad area of issue.',
  ),
  context: type({ '[string]': 'string[]' }).describe(
    'An object containing context-specific information pertinent to the error.',
  ),
  errors: type(ErrorDetailSchema).array().describe('The detailed error objects.'),
  'id?': type('string').describe('The unique ID of the error instance.'),
  links: type({ '[string]': 'string' }).describe(
    'An object containing links related to the error, such as documentation URLs or support contact pages.',
  ),
  message: type('string').describe('A detailed message describing the error.'),
  status: type('string').describe('The HTTP status code associated with the error.'),
  'subCategory?': type({}).describe(
    'Identifies the subcategory of the error, providing more specific context within the main category.',
  ),
}).describe('Ye olde error')

export type StandardError = typeof StandardErrorSchema.infer

export const BatchResponseHubDbTableRowV3WithErrorsSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the batch processing was completed.'),
  'errors?': type(StandardErrorSchema)
    .array()
    .describe(
      'An array of StandardError objects detailing any errors encountered during the batch operation.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A collection of related links associated with the batch response.',
  ),
  'numErrors?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of errors encountered during the batch operation.',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the batch request was made.'),
  results: type(HubDbTableRowV3Schema)
    .array()
    .describe(
      'An array of HubDbTableRowV3 objects representing the successful results of the batch operation.',
    ),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the batch processing began.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
  ),
})

export type BatchResponseHubDbTableRowV3WithErrors =
  typeof BatchResponseHubDbTableRowV3WithErrorsSchema.infer

export const BoundedNextPageSchema = type({
  'link?': type('string').describe('A URL that can be used to retrieve the next set of results.'),
  offset: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The offset value indicating the starting point for the next set of results.',
  ),
})

export type BoundedNextPage = typeof BoundedNextPageSchema.infer

export const BoundedPagingSchema = type({ 'next?': BoundedNextPageSchema })

export type BoundedPaging = typeof BoundedPagingSchema.infer

export const NextPageSchema = type({
  after: type('string').describe('A paging cursor token for retrieving subsequent pages.'),
  'link?': type('string').describe('A URL that can be used to retrieve the next page results.'),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const PreviousPageSchema = type({
  before: type('string').describe('A paging cursor token for retrieving previous pages.'),
  'link?': type('string').describe(
    "A URL that can be used to retrieve the previous pages' results.",
  ),
}).describe(
  'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
)

export type PreviousPage = typeof PreviousPageSchema.infer

export const PagingSchema = type({ 'next?': NextPageSchema, 'prev?': PreviousPageSchema }).describe(
  'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
)

export type Paging = typeof PagingSchema.infer

export const SimpleUserSchema = type({
  email: type('string').describe('The email address of the user.'),
  firstName: type('string').describe('The first name of the user.'),
  id: type('string').describe('The unique identifier for the user.'),
  lastName: type('string').describe('The last name of the user.'),
})

export type SimpleUser = typeof SimpleUserSchema.infer

export const ForeignIdSchema = type({
  id: type('string').describe('Unique identifier for the foreign ID.'),
  name: type('string').describe('Name of the foreign ID.'),
  type: type('string').describe('Type of the foreign ID.'),
})

export type ForeignId = typeof ForeignIdSchema.infer

export const OptionSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the option was created, in ISO 8601 format.'),
  'createdBy?': SimpleUserSchema,
  'createdByUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user who created the option.',
  ),
  id: type('string').describe('The unique ID of the option.'),
  label: type('string').describe('A user-friendly label that identifies the option.'),
  name: type('string').describe(
    'An internal name assigned to the option, distinct from the label.',
  ),
  order: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The order in which the option appears, represented as an integer.',
  ),
  type: type('string').describe(
    'Indicates the category or data type of the option (e.g., string, number).',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the option was last updated, in ISO 8601 format.'),
  'updatedBy?': SimpleUserSchema,
  'updatedByUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user who last updated the option.',
  ),
}).describe('A HubSpot property option')

export type Option = typeof OptionSchema.infer

export const ColumnSchema = type({
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the column was created.'),
  'createdBy?': SimpleUserSchema,
  'createdByUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user who created the column.',
  ),
  deleted: type('boolean').describe('Indicates whether the column has been deleted.'),
  description: type('string').describe('The description of the column.'),
  'foreignColumnId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Foreign Column id',
  ),
  'foreignIds?': type(ForeignIdSchema).array().describe('Foreign Ids'),
  'foreignIdsById?': type({ '[string]': ForeignIdSchema }).describe('Foreign ids'),
  'foreignIdsByName?': type({ '[string]': ForeignIdSchema }).describe('Foreign ids by name'),
  'foreignTableId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Foreign table id referenced'),
  id: type('string').describe('Column Id'),
  label: type('string').describe('Label of the column'),
  name: type('string').describe('Name of the column'),
  'optionCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of options available',
  ),
  'options?': type(OptionSchema)
    .array()
    .describe('Options to choose for select and multi-select columns'),
  type: type
    .enumerated(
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
    )
    .describe('Type of the column'),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the column was last updated.'),
  'updatedBy?': SimpleUserSchema,
  'updatedByUserId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user who last updated the column.',
  ),
  'width?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Column width for HubDB UI',
  ),
})

export type Column = typeof ColumnSchema.infer

export const HubDbTableV3Schema = type({
  allowChildTables: type('boolean').describe('Specifies whether child tables can be created'),
  allowPublicApiAccess: type('boolean').describe(
    'Specifies whether the table can be read by public without authorization',
  ),
  columnCount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of columns including deleted'),
  columns: type(ColumnSchema).array().describe('List of columns in the table'),
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp at which the table is created'),
  'createdBy?': SimpleUserSchema,
  deleted: type('boolean').describe('Specifies whether the table is marked as deleted.'),
  deletedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the table was deleted.'),
  dynamicMetaTags: type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe(
    'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
  ),
  enableChildTablePages: type('boolean').describe(
    'Specifies creation of multi-level dynamic pages using child tables',
  ),
  id: type('string').describe('Id of the table'),
  'isOrderedManually?': type('boolean').describe(
    'Indicates whether the table rows are ordered manually.',
  ),
  label: type('string').describe('Label of the table'),
  name: type('string').describe('Name of the table'),
  published: type('boolean').describe('Indicates whether the table is currently published.'),
  publishedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp at which the table is published recently'),
  rowCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of rows in the table',
  ),
  updatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp at which the table is updated recently'),
  'updatedBy?': SimpleUserSchema,
  useForPages: type('boolean').describe(
    'Specifies whether the table can be used for creation of dynamic pages',
  ),
})

export type HubDbTableV3 = typeof HubDbTableV3Schema.infer

export const CollectionResponseWithTotalHubDbTableV3Schema = type({
  'paging?': PagingSchema,
  results: type(HubDbTableV3Schema)
    .array()
    .describe('An array of HubDbTableV3 objects, each representing the details of a HubDB table.'),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the total number of HubDB tables available.',
  ),
})

export type CollectionResponseWithTotalHubDbTableV3 =
  typeof CollectionResponseWithTotalHubDbTableV3Schema.infer

export const ColumnRequestSchema = type({
  'foreignColumnId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The id of the column from another table to which the column refers/points to.',
  ),
  'foreignTableId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The id of another table to which the column refers/points to.'),
  id: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe('Column Id'),
  label: type('string').describe('Label of the column'),
  'maxNumberOfCharacters?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Defines the maximum number of characters allowed in the column.'),
  'maxNumberOfOptions?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Specifies the maximum number of options that can be set for select and multi-select columns.',
  ),
  name: type('string').describe('Name of the column'),
  options: type(OptionSchema)
    .array()
    .describe('Options to choose for select and multi-select columns'),
  type: type
    .enumerated(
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
    )
    .describe('Type of the column'),
})

export type ColumnRequest = typeof ColumnRequestSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const HubDbTableCloneRequestSchema = type({
  copyRows: type('boolean').describe('Specifies whether to copy the rows during clone'),
  isHubspotDefined: type('boolean').describe('Indicates whether the table is defined by HubSpot.'),
  'newLabel?': type('string').describe('The new label for the cloned table'),
  'newName?': type('string').describe('The new name for the cloned table'),
})

export type HubDbTableCloneRequest = typeof HubDbTableCloneRequestSchema.infer

export const HubDbTableV3RequestSchema = type({
  allowChildTables: type('boolean').describe('Specifies whether child tables can be created'),
  allowPublicApiAccess: type('boolean').describe(
    'Specifies whether the table can be read by public without authorization',
  ),
  columns: type(ColumnRequestSchema).array().describe('List of columns in the table'),
  dynamicMetaTags: type({
    '[string]': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }).describe(
    'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
  ),
  enableChildTablePages: type('boolean').describe(
    'Specifies creation of multi-level dynamic pages using child tables',
  ),
  label: type('string').describe('Label of the table'),
  name: type('string').describe('Name of the table'),
  useForPages: type('boolean').describe(
    'Specifies whether the table can be used for creation of dynamic pages',
  ),
})

export type HubDbTableV3Request = typeof HubDbTableV3RequestSchema.infer

export const ImportResultSchema = type({
  duplicateRows: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies number of duplicate rows',
  ),
  errors: type(ErrorSchema).array().describe('List of errors during import'),
  rowLimitExceeded: type('boolean').describe('Specifies whether row limit exceeded during import'),
  rowsImported: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Specifies number of rows imported',
  ),
})

export type ImportResult = typeof ImportResultSchema.infer

export const RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema = type({
  'paging?': BoundedPagingSchema,
  results: type(HubDbTableRowV3Schema)
    .array()
    .describe(
      'An array containing the HubDb table rows wrapped in a HubDbTableRowV3Wrapper object.',
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of rows available in the collection.',
  ),
  type: type("'RANDOM_ACCESS'").describe(
    "Indicates the type of response, which is 'RANDOM_ACCESS' by default.",
  ),
})

export type RandomAccessCollectionResponseWithTotalHubDbTableRowV3 =
  typeof RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema.infer

export const StreamingCollectionResponseWithTotalHubDbTableRowV3Schema = type({
  'paging?': PagingSchema,
  results: type(HubDbTableRowV3Schema)
    .array()
    .describe(
      'An array containing the HubDB table rows returned in the current response. Each item is a HubDbTableRowV3Wrapper object.',
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of rows available in the collection.',
  ),
  type: type("'STREAMING'").describe(
    "Indicates the type of response, which is 'STREAMING' by default.",
  ),
})

export type StreamingCollectionResponseWithTotalHubDbTableRowV3 =
  typeof StreamingCollectionResponseWithTotalHubDbTableRowV3Schema.infer

export const UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema = type(
  RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema,
).or(StreamingCollectionResponseWithTotalHubDbTableRowV3Schema)

export type UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3 =
  typeof UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema.infer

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
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'contentType?': 'string',
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'isGetLocalizedSchema?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': CollectionResponseWithTotalHubDbTableV3Schema['~standard'] },
})

export const postCmsHubdb202609TablesHandler = defineHandler({
  json: { '~standard': HubDbTableV3RequestSchema['~standard'] },
  response: { '~standard': HubDbTableV3Schema['~standard'] },
})

export const getCmsHubdb202609TablesDraftHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'contentType?': 'string',
      'createdAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'isGetLocalizedSchema?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'updatedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': CollectionResponseWithTotalHubDbTableV3Schema['~standard'] },
})

export const getCmsHubdb202609TablesTableIdOrNameHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeForeignIds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isGetLocalizedSchema?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': HubDbTableV3Schema['~standard'] },
})

export const deleteCmsHubdb202609TablesTableIdOrNameHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
})

export const getCmsHubdb202609TablesTableIdOrNameDraftHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeForeignIds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isGetLocalizedSchema?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': HubDbTableV3Schema['~standard'] },
})

export const patchCmsHubdb202609TablesTableIdOrNameDraftHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeForeignIds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'isGetLocalizedSchema?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': HubDbTableV3RequestSchema['~standard'] },
  response: { '~standard': HubDbTableV3Schema['~standard'] },
})

export const postCmsHubdb202609TablesTableIdOrNameDraftCloneHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  json: { '~standard': HubDbTableCloneRequestSchema['~standard'] },
  response: { '~standard': HubDbTableV3Schema['~standard'] },
})

export const getCmsHubdb202609TablesTableIdOrNameDraftExportHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': 'string' })['~standard'] },
})

export const postCmsHubdb202609TablesTableIdOrNameDraftImportHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  form: { '~standard': type({ 'config?': 'string', 'file?': 'File' })['~standard'] },
  response: { '~standard': ImportResultSchema['~standard'] },
})

export const postCmsHubdb202609TablesTableIdOrNameDraftPublishHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeForeignIds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': HubDbTableV3Schema['~standard'] },
})

export const postCmsHubdb202609TablesTableIdOrNameDraftResetHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeForeignIds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': HubDbTableV3Schema['~standard'] },
})

export const getCmsHubdb202609TablesTableIdOrNameExportHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  query: { '~standard': type({ 'format?': 'string' })['~standard'] },
})

export const getCmsHubdb202609TablesTableIdOrNameRowsHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema['~standard'],
  },
})

export const postCmsHubdb202609TablesTableIdOrNameRowsHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  json: { '~standard': HubDbTableRowV3RequestSchema['~standard'] },
  response: { '~standard': HubDbTableRowV3Schema['~standard'] },
})

export const postCmsHubdb202609TablesTableIdOrNameRowsBatchReadHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  json: { '~standard': BatchInputStringSchema['~standard'] },
  response: {
    '~standard': type(BatchResponseHubDbTableRowV3Schema).or(
      BatchResponseHubDbTableRowV3WithErrorsSchema,
    )['~standard'],
  },
})

export const getCmsHubdb202609TablesTableIdOrNameRowsDraftHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': 'string',
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'properties?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema['~standard'],
  },
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCloneHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  json: { '~standard': BatchInputHubDbTableRowBatchCloneRequestSchema['~standard'] },
  response: { '~standard': BatchResponseHubDbTableRowV3Schema['~standard'] },
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchCreateHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  json: { '~standard': BatchInputHubDbTableRowV3RequestSchema['~standard'] },
  response: {
    '~standard': type(BatchResponseHubDbTableRowV3Schema).or(
      BatchResponseHubDbTableRowV3WithErrorsSchema,
    )['~standard'],
  },
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchPurgeHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  json: { '~standard': BatchInputStringSchema['~standard'] },
  response: { '~standard': BatchResponseHubDbTableRowV3WithErrorsSchema['~standard'] },
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReadHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  json: { '~standard': BatchInputStringSchema['~standard'] },
  response: {
    '~standard': type(BatchResponseHubDbTableRowV3Schema).or(
      BatchResponseHubDbTableRowV3WithErrorsSchema,
    )['~standard'],
  },
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchReplaceHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  json: { '~standard': BatchInputHubDbTableRowV3BatchUpdateRequestSchema['~standard'] },
  response: {
    '~standard': type(BatchResponseHubDbTableRowV3Schema).or(
      BatchResponseHubDbTableRowV3WithErrorsSchema,
    )['~standard'],
  },
})

export const postCmsHubdb202609TablesTableIdOrNameRowsDraftBatchUpdateHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  json: { '~standard': BatchInputHubDbTableRowV3BatchUpdateRequestSchema['~standard'] },
  response: {
    '~standard': type(BatchResponseHubDbTableRowV3Schema).or(
      BatchResponseHubDbTableRowV3WithErrorsSchema,
    )['~standard'],
  },
})

export const getCmsHubdb202609TablesTableIdOrNameRowsRowIdHandler = defineHandler({
  param: {
    '~standard': type({ rowId: type('string').and(/\d+/), tableIdOrName: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': HubDbTableRowV3Schema['~standard'] },
})

export const getCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: {
    '~standard': type({ rowId: type('string').and(/\d+/), tableIdOrName: 'string' })['~standard'],
  },
  query: {
    '~standard': type({
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': HubDbTableRowV3Schema['~standard'] },
})

export const putCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: {
    '~standard': type({ rowId: type('string').and(/\d+/), tableIdOrName: 'string' })['~standard'],
  },
  json: { '~standard': HubDbTableRowV3RequestSchema['~standard'] },
  response: { '~standard': HubDbTableRowV3Schema['~standard'] },
})

export const deleteCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: {
    '~standard': type({ rowId: type('string').and(/\d+/), tableIdOrName: 'string' })['~standard'],
  },
})

export const patchCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftHandler = defineHandler({
  param: {
    '~standard': type({ rowId: type('string').and(/\d+/), tableIdOrName: 'string' })['~standard'],
  },
  json: { '~standard': HubDbTableRowV3RequestSchema['~standard'] },
  response: { '~standard': HubDbTableRowV3Schema['~standard'] },
})

export const postCmsHubdb202609TablesTableIdOrNameRowsRowIdDraftCloneHandler = defineHandler({
  param: {
    '~standard': type({ rowId: type('string').and(/\d+/), tableIdOrName: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: { '~standard': HubDbTableRowV3Schema['~standard'] },
})

export const postCmsHubdb202609TablesTableIdOrNameUnpublishHandler = defineHandler({
  param: { '~standard': type({ tableIdOrName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'includeForeignIds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': HubDbTableV3Schema['~standard'] },
})

export const deleteCmsHubdb202609TablesTableIdOrNameVersionsVersionIdHandler = defineHandler({
  param: {
    '~standard': type({
      tableIdOrName: 'string',
      versionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})
