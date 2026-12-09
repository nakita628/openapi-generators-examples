import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const HubDbTableRowBatchCloneRequestSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the row to be cloned.', examples: [null] }),
    name: Type.Optional(
      Type.String({ description: 'The name for the cloned row.', examples: [null] }),
    ),
  },
  { ref: 'HubDbTableRowBatchCloneRequest', examples: [null] },
)

export type HubDbTableRowBatchCloneRequest = Static<typeof HubDbTableRowBatchCloneRequestSchema>

export const BatchInputHubDbTableRowBatchCloneRequestSchema = Type.Object(
  {
    inputs: Type.Array(HubDbTableRowBatchCloneRequestSchema, {
      description:
        'An array of HubDbTableRowBatchCloneRequest objects, each specifying the details of a row to be cloned. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputHubDbTableRowBatchCloneRequest', examples: [null] },
)

export type BatchInputHubDbTableRowBatchCloneRequest = Static<
  typeof BatchInputHubDbTableRowBatchCloneRequestSchema
>

export const VariantSchema = Type.Object({}, { ref: 'Variant', examples: [null] })

export type Variant = Static<typeof VariantSchema>

export const HubDbTableRowV3BatchUpdateRequestSchema = Type.Object(
  {
    childTableId: Type.Integer({
      description: 'Specifies the value for the column child table id',
      examples: [null],
    }),
    displayIndex: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index position for displaying the row within the table.',
      examples: [null],
    }),
    id: Type.Optional(Type.String({ description: 'The id of the table row', examples: [null] })),
    name: Type.Optional(
      Type.String({
        description:
          'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
        examples: [null],
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
        examples: [null],
      }),
    ),
    values: Type.Record(Type.String(), VariantSchema, {
      description: 'List of key value pairs with the column name and column value',
      examples: [null],
    }),
  },
  { ref: 'HubDbTableRowV3BatchUpdateRequest', examples: [null] },
)

export type HubDbTableRowV3BatchUpdateRequest = Static<
  typeof HubDbTableRowV3BatchUpdateRequestSchema
>

export const BatchInputHubDbTableRowV3BatchUpdateRequestSchema = Type.Object(
  {
    inputs: Type.Array(HubDbTableRowV3BatchUpdateRequestSchema, {
      description:
        'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputHubDbTableRowV3BatchUpdateRequest', examples: [null] },
)

export type BatchInputHubDbTableRowV3BatchUpdateRequest = Static<
  typeof BatchInputHubDbTableRowV3BatchUpdateRequestSchema
>

export const HubDbTableRowV3RequestSchema = Type.Object(
  {
    childTableId: Type.Integer({
      description: 'Specifies the value for the column child table id',
      examples: [null],
    }),
    displayIndex: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The index position for displaying the row within the table.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({
        description:
          'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
        examples: [null],
      }),
    ),
    path: Type.Optional(
      Type.String({
        description:
          'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
        examples: [null],
      }),
    ),
    values: Type.Record(Type.String(), VariantSchema, {
      description: 'List of key value pairs with the column name and column value',
      examples: [null],
    }),
  },
  { ref: 'HubDbTableRowV3Request', examples: [null] },
)

export type HubDbTableRowV3Request = Static<typeof HubDbTableRowV3RequestSchema>

export const BatchInputHubDbTableRowV3RequestSchema = Type.Object(
  {
    inputs: Type.Array(HubDbTableRowV3RequestSchema, {
      description:
        'An array of HubDbTableRowV3Request objects, each representing a row to be created. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputHubDbTableRowV3Request', examples: [null] },
)

export type BatchInputHubDbTableRowV3Request = Static<typeof BatchInputHubDbTableRowV3RequestSchema>

export const BatchInputStringSchema = Type.Object(
  {
    inputs: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the batch input values. Each item in the array is a string.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputString', examples: [null] },
)

export type BatchInputString = Static<typeof BatchInputStringSchema>

export const HubDbTableRowV3Schema = Type.Object(
  {
    childTableId: Type.String({
      description: 'Specifies the value for the column child table id',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp at which the row is created',
      examples: [null],
    }),
    id: Type.String({ description: 'The id of the table row', examples: [null] }),
    name: Type.String({
      description:
        'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
      examples: [null],
    }),
    path: Type.String({
      description:
        'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
      examples: [null],
    }),
    publishedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp indicating when the row was last published, in date-time format.',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp at which the row is updated last time',
      examples: [null],
    }),
    values: Type.Record(Type.String(), Type.Object({}, { examples: [null] }), {
      description: 'List of key value pairs with the column name and column value',
      examples: [null],
    }),
  },
  { ref: 'HubDbTableRowV3', examples: [null] },
)

export type HubDbTableRowV3 = Static<typeof HubDbTableRowV3Schema>

export const BatchResponseHubDbTableRowV3Schema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp indicating when the batch processing was completed.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'A collection of related links associated with the batch response.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp indicating when the batch request was made.',
        examples: [null],
      }),
    ),
    results: Type.Array(HubDbTableRowV3Schema, {
      description:
        'An array of HubDbTableRowV3 objects representing the results of the batch operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp indicating when the batch processing began.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponseHubDbTableRowV3', examples: [null] },
)

export type BatchResponseHubDbTableRowV3 = Static<typeof BatchResponseHubDbTableRowV3Schema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const StandardErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'Specifies the main category of the error, determining the broad area of issue.',
      examples: [null],
    }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description: 'An object containing context-specific information pertinent to the error.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description: 'The detailed error objects.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({ description: 'The unique ID of the error instance.', examples: [null] }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing links related to the error, such as documentation URLs or support contact pages.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A detailed message describing the error.',
      examples: [null],
    }),
    status: Type.String({
      description: 'The HTTP status code associated with the error.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Identifies the subcategory of the error, providing more specific context within the main category.',
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'StandardError', description: 'Ye olde error', examples: [null] },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const BatchResponseHubDbTableRowV3WithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp indicating when the batch processing was completed.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of StandardError objects detailing any errors encountered during the batch operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'A collection of related links associated with the batch response.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp indicating when the batch request was made.',
        examples: [null],
      }),
    ),
    results: Type.Array(HubDbTableRowV3Schema, {
      description:
        'An array of HubDbTableRowV3 objects representing the successful results of the batch operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp indicating when the batch processing began.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponseHubDbTableRowV3WithErrors', examples: [null] },
)

export type BatchResponseHubDbTableRowV3WithErrors = Static<
  typeof BatchResponseHubDbTableRowV3WithErrorsSchema
>

export const BoundedNextPageSchema = Type.Object(
  {
    link: Type.Optional(
      Type.String({
        description: 'A URL that can be used to retrieve the next set of results.',
        examples: [null],
      }),
    ),
    offset: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The offset value indicating the starting point for the next set of results.',
      examples: [null],
    }),
  },
  { ref: 'BoundedNextPage', examples: [null] },
)

export type BoundedNextPage = Static<typeof BoundedNextPageSchema>

export const BoundedPagingSchema = Type.Object(
  { next: Type.Optional(BoundedNextPageSchema) },
  { ref: 'BoundedPaging', examples: [null] },
)

export type BoundedPaging = Static<typeof BoundedPagingSchema>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description: 'A paging cursor token for retrieving subsequent pages.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A URL that can be used to retrieve the next page results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const PreviousPageSchema = Type.Object(
  {
    before: Type.String({
      description: 'A paging cursor token for retrieving previous pages.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: "A URL that can be used to retrieve the previous pages' results.",
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PreviousPage',
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  },
)

export type PreviousPage = Static<typeof PreviousPageSchema>

export const PagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema), prev: Type.Optional(PreviousPageSchema) },
  {
    ref: 'Paging',
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  },
)

export type Paging = Static<typeof PagingSchema>

export const SimpleUserSchema = Type.Object(
  {
    email: Type.String({ description: 'The email address of the user.', examples: [null] }),
    firstName: Type.String({ description: 'The first name of the user.', examples: [null] }),
    id: Type.String({ description: 'The unique identifier for the user.', examples: [null] }),
    lastName: Type.String({ description: 'The last name of the user.', examples: [null] }),
  },
  { ref: 'SimpleUser', examples: [null] },
)

export type SimpleUser = Static<typeof SimpleUserSchema>

export const ForeignIdSchema = Type.Object(
  {
    id: Type.String({ description: 'Unique identifier for the foreign ID.', examples: [null] }),
    name: Type.String({ description: 'Name of the foreign ID.', examples: [null] }),
    type: Type.String({ description: 'Type of the foreign ID.', examples: [null] }),
  },
  { ref: 'ForeignId', examples: [null] },
)

export type ForeignId = Static<typeof ForeignIdSchema>

export const OptionSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the option was created, in ISO 8601 format.',
      examples: [null],
    }),
    createdBy: Type.Optional(SimpleUserSchema),
    createdByUserId: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the user who created the option.',
        examples: [null],
      }),
    ),
    id: Type.String({ description: 'The unique ID of the option.', examples: [null] }),
    label: Type.String({
      description: 'A user-friendly label that identifies the option.',
      examples: [null],
    }),
    name: Type.String({
      description: 'An internal name assigned to the option, distinct from the label.',
      examples: [null],
    }),
    order: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The order in which the option appears, represented as an integer.',
      examples: [null],
    }),
    type: Type.String({
      description: 'Indicates the category or data type of the option (e.g., string, number).',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp when the option was last updated, in ISO 8601 format.',
      examples: [null],
    }),
    updatedBy: Type.Optional(SimpleUserSchema),
    updatedByUserId: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the user who last updated the option.',
        examples: [null],
      }),
    ),
  },
  { ref: 'Option', description: 'A HubSpot property option', examples: [null] },
)

export type Option = Static<typeof OptionSchema>

export const ColumnSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the column was created.',
        examples: [null],
      }),
    ),
    createdBy: Type.Optional(SimpleUserSchema),
    createdByUserId: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the user who created the column.',
        examples: [null],
      }),
    ),
    deleted: Type.Boolean({
      description: 'Indicates whether the column has been deleted.',
      examples: [null],
    }),
    description: Type.String({ description: 'The description of the column.', examples: [null] }),
    foreignColumnId: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Foreign Column id',
        examples: [null],
      }),
    ),
    foreignIds: Type.Optional(
      Type.Array(ForeignIdSchema, { description: 'Foreign Ids', examples: [null] }),
    ),
    foreignIdsById: Type.Optional(
      Type.Record(Type.String(), ForeignIdSchema, { description: 'Foreign ids', examples: [null] }),
    ),
    foreignIdsByName: Type.Optional(
      Type.Record(Type.String(), ForeignIdSchema, {
        description: 'Foreign ids by name',
        examples: [null],
      }),
    ),
    foreignTableId: Type.Optional(
      Type.Integer({ description: 'Foreign table id referenced', examples: [null] }),
    ),
    id: Type.String({ description: 'Column Id', examples: [null] }),
    label: Type.String({ description: 'Label of the column', examples: [null] }),
    name: Type.String({ description: 'Name of the column', examples: [null] }),
    optionCount: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of options available',
        examples: [null],
      }),
    ),
    options: Type.Optional(
      Type.Array(OptionSchema, {
        description: 'Options to choose for select and multi-select columns',
        examples: [null],
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('BOOLEAN'),
        Type.Literal('CODE'),
        Type.Literal('COMPOSITE'),
        Type.Literal('CTA'),
        Type.Literal('CURRENCY'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('EMBED'),
        Type.Literal('FILE'),
        Type.Literal('FOREIGN_ID'),
        Type.Literal('HUBSPOT_VIDEO'),
        Type.Literal('IMAGE'),
        Type.Literal('JSON'),
        Type.Literal('LOCATION'),
        Type.Literal('MULTISELECT'),
        Type.Literal('NULL'),
        Type.Literal('NUMBER'),
        Type.Literal('RICHTEXT'),
        Type.Literal('SELECT'),
        Type.Literal('TEXT'),
        Type.Literal('URL'),
        Type.Literal('VIDEO'),
      ],
      { description: 'Type of the column', examples: [null] },
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the column was last updated.',
        examples: [null],
      }),
    ),
    updatedBy: Type.Optional(SimpleUserSchema),
    updatedByUserId: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The ID of the user who last updated the column.',
        examples: [null],
      }),
    ),
    width: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Column width for HubDB UI',
        examples: [null],
      }),
    ),
  },
  { ref: 'Column', examples: [null] },
)

export type Column = Static<typeof ColumnSchema>

export const HubDbTableV3Schema = Type.Object(
  {
    allowChildTables: Type.Boolean({
      description: 'Specifies whether child tables can be created',
      examples: [null],
    }),
    allowPublicApiAccess: Type.Boolean({
      description: 'Specifies whether the table can be read by public without authorization',
      examples: [null],
    }),
    columnCount: Type.Integer({
      description: 'Number of columns including deleted',
      examples: [null],
    }),
    columns: Type.Array(ColumnSchema, {
      description: 'List of columns in the table',
      examples: [null],
    }),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Timestamp at which the table is created',
      examples: [null],
    }),
    createdBy: Type.Optional(SimpleUserSchema),
    deleted: Type.Boolean({
      description: 'Specifies whether the table is marked as deleted.',
      examples: [null],
    }),
    deletedAt: Type.String({
      format: 'date-time',
      description: 'The timestamp indicating when the table was deleted.',
      examples: [null],
    }),
    dynamicMetaTags: Type.Record(
      Type.String(),
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, examples: [null] }),
      {
        description:
          'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
        examples: [null],
      },
    ),
    enableChildTablePages: Type.Boolean({
      description: 'Specifies creation of multi-level dynamic pages using child tables',
      examples: [null],
    }),
    id: Type.String({ description: 'Id of the table', examples: [null] }),
    isOrderedManually: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the table rows are ordered manually.',
        examples: [null],
      }),
    ),
    label: Type.String({ description: 'Label of the table', examples: [null] }),
    name: Type.String({ description: 'Name of the table', examples: [null] }),
    published: Type.Boolean({
      description: 'Indicates whether the table is currently published.',
      examples: [null],
    }),
    publishedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp at which the table is published recently',
      examples: [null],
    }),
    rowCount: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of rows in the table',
      examples: [null],
    }),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'Timestamp at which the table is updated recently',
      examples: [null],
    }),
    updatedBy: Type.Optional(SimpleUserSchema),
    useForPages: Type.Boolean({
      description: 'Specifies whether the table can be used for creation of dynamic pages',
      examples: [null],
    }),
  },
  { ref: 'HubDbTableV3', examples: [null] },
)

export type HubDbTableV3 = Static<typeof HubDbTableV3Schema>

export const CollectionResponseWithTotalHubDbTableV3Schema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(HubDbTableV3Schema, {
      description:
        'An array of HubDbTableV3 objects, each representing the details of a HubDB table.',
      examples: [null],
    }),
    total: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer representing the total number of HubDB tables available.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseWithTotalHubDbTableV3', examples: [null] },
)

export type CollectionResponseWithTotalHubDbTableV3 = Static<
  typeof CollectionResponseWithTotalHubDbTableV3Schema
>

export const ColumnRequestSchema = Type.Object(
  {
    foreignColumnId: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The id of the column from another table to which the column refers/points to.',
        examples: [null],
      }),
    ),
    foreignTableId: Type.Optional(
      Type.Integer({
        description: 'The id of another table to which the column refers/points to.',
        examples: [null],
      }),
    ),
    id: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Column Id',
      examples: [null],
    }),
    label: Type.String({ description: 'Label of the column', examples: [null] }),
    maxNumberOfCharacters: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Defines the maximum number of characters allowed in the column.',
        examples: [null],
      }),
    ),
    maxNumberOfOptions: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Specifies the maximum number of options that can be set for select and multi-select columns.',
        examples: [null],
      }),
    ),
    name: Type.String({ description: 'Name of the column', examples: [null] }),
    options: Type.Array(OptionSchema, {
      description: 'Options to choose for select and multi-select columns',
      examples: [null],
    }),
    type: Type.Union(
      [
        Type.Literal('BOOLEAN'),
        Type.Literal('CODE'),
        Type.Literal('COMPOSITE'),
        Type.Literal('CTA'),
        Type.Literal('CURRENCY'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('EMBED'),
        Type.Literal('FILE'),
        Type.Literal('FOREIGN_ID'),
        Type.Literal('HUBSPOT_VIDEO'),
        Type.Literal('IMAGE'),
        Type.Literal('JSON'),
        Type.Literal('LOCATION'),
        Type.Literal('MULTISELECT'),
        Type.Literal('NULL'),
        Type.Literal('NUMBER'),
        Type.Literal('RICHTEXT'),
        Type.Literal('SELECT'),
        Type.Literal('TEXT'),
        Type.Literal('URL'),
        Type.Literal('VIDEO'),
      ],
      { description: 'Type of the column', examples: [null] },
    ),
  },
  { ref: 'ColumnRequest', examples: [null] },
)

export type ColumnRequest = Static<typeof ColumnRequestSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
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
  },
)

export type Error = Static<typeof ErrorSchema>

export const HubDbTableCloneRequestSchema = Type.Object(
  {
    copyRows: Type.Boolean({
      description: 'Specifies whether to copy the rows during clone',
      examples: [null],
    }),
    isHubspotDefined: Type.Boolean({
      description: 'Indicates whether the table is defined by HubSpot.',
      examples: [null],
    }),
    newLabel: Type.Optional(
      Type.String({ description: 'The new label for the cloned table', examples: [null] }),
    ),
    newName: Type.Optional(
      Type.String({ description: 'The new name for the cloned table', examples: [null] }),
    ),
  },
  { ref: 'HubDbTableCloneRequest', examples: [null] },
)

export type HubDbTableCloneRequest = Static<typeof HubDbTableCloneRequestSchema>

export const HubDbTableV3RequestSchema = Type.Object(
  {
    allowChildTables: Type.Boolean({
      description: 'Specifies whether child tables can be created',
      examples: [null],
    }),
    allowPublicApiAccess: Type.Boolean({
      description: 'Specifies whether the table can be read by public without authorization',
      examples: [null],
    }),
    columns: Type.Array(ColumnRequestSchema, {
      description: 'List of columns in the table',
      examples: [null],
    }),
    dynamicMetaTags: Type.Record(
      Type.String(),
      Type.Integer({ minimum: -2147483648, maximum: 2147483647, examples: [null] }),
      {
        description:
          'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
        examples: [null],
      },
    ),
    enableChildTablePages: Type.Boolean({
      description: 'Specifies creation of multi-level dynamic pages using child tables',
      examples: [null],
    }),
    label: Type.String({ description: 'Label of the table', examples: [null] }),
    name: Type.String({ description: 'Name of the table', examples: [null] }),
    useForPages: Type.Boolean({
      description: 'Specifies whether the table can be used for creation of dynamic pages',
      examples: [null],
    }),
  },
  { ref: 'HubDbTableV3Request', examples: [null] },
)

export type HubDbTableV3Request = Static<typeof HubDbTableV3RequestSchema>

export const ImportResultSchema = Type.Object(
  {
    duplicateRows: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specifies number of duplicate rows',
      examples: [null],
    }),
    errors: Type.Array(ErrorSchema, {
      description: 'List of errors during import',
      examples: [null],
    }),
    rowLimitExceeded: Type.Boolean({
      description: 'Specifies whether row limit exceeded during import',
      examples: [null],
    }),
    rowsImported: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Specifies number of rows imported',
      examples: [null],
    }),
  },
  { ref: 'ImportResult', examples: [null] },
)

export type ImportResult = Static<typeof ImportResultSchema>

export const RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema = Type.Object(
  {
    paging: Type.Optional(BoundedPagingSchema),
    results: Type.Array(HubDbTableRowV3Schema, {
      description:
        'An array containing the HubDb table rows wrapped in a HubDbTableRowV3Wrapper object.',
      examples: [null],
    }),
    total: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of rows available in the collection.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('RANDOM_ACCESS', {
        description: "Indicates the type of response, which is 'RANDOM_ACCESS' by default.",
        examples: [null],
        default: 'RANDOM_ACCESS',
      }),
    ),
  },
  { ref: 'RandomAccessCollectionResponseWithTotalHubDbTableRowV3', examples: [null] },
)

export type RandomAccessCollectionResponseWithTotalHubDbTableRowV3 = Static<
  typeof RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema
>

export const StreamingCollectionResponseWithTotalHubDbTableRowV3Schema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(HubDbTableRowV3Schema, {
      description:
        'An array containing the HubDB table rows returned in the current response. Each item is a HubDbTableRowV3Wrapper object.',
      examples: [null],
    }),
    total: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The total number of rows available in the collection.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('STREAMING', {
        description: "Indicates the type of response, which is 'STREAMING' by default.",
        examples: [null],
        default: 'STREAMING',
      }),
    ),
  },
  { ref: 'StreamingCollectionResponseWithTotalHubDbTableRowV3', examples: [null] },
)

export type StreamingCollectionResponseWithTotalHubDbTableRowV3 = Static<
  typeof StreamingCollectionResponseWithTotalHubDbTableRowV3Schema
>

export const UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema = Type.Union(
  [
    RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema,
    StreamingCollectionResponseWithTotalHubDbTableRowV3Schema,
  ],
  { ref: 'UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3', examples: [null] },
)

export type UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3 = Static<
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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
