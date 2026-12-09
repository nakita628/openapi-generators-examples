import { t } from 'elysia'

export const HubDbTableRowBatchCloneRequestSchema = t.Object(
  {
    id: t.String({ example: null, description: 'The ID of the row to be cloned.' }),
    name: t.Optional(t.String({ example: null, description: 'The name for the cloned row.' })),
  },
  { example: null },
)

export const BatchInputHubDbTableRowBatchCloneRequestSchema = t.Object(
  {
    inputs: t.Array(HubDbTableRowBatchCloneRequestSchema, {
      example: null,
      description:
        'An array of HubDbTableRowBatchCloneRequest objects, each specifying the details of a row to be cloned. This property is required.',
    }),
  },
  { example: null },
)

export const VariantSchema = t.Object({}, { example: null })

export const HubDbTableRowV3BatchUpdateRequestSchema = t.Object(
  {
    childTableId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'Specifies the value for the column child table id',
    }),
    displayIndex: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The index position for displaying the row within the table.',
    }),
    id: t.Optional(t.String({ example: null, description: 'The id of the table row' })),
    name: t.Optional(
      t.String({
        example: null,
        description:
          'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
      }),
    ),
    path: t.Optional(
      t.String({
        example: null,
        description:
          'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
      }),
    ),
    values: t.Record(t.String(), VariantSchema, {
      example: null,
      description: 'List of key value pairs with the column name and column value',
    }),
  },
  { example: null },
)

export const BatchInputHubDbTableRowV3BatchUpdateRequestSchema = t.Object(
  {
    inputs: t.Array(HubDbTableRowV3BatchUpdateRequestSchema, {
      example: null,
      description:
        'An array of HubDbTableRowV3BatchUpdateRequest objects, each containing details for a row update. This property is required.',
    }),
  },
  { example: null },
)

export const HubDbTableRowV3RequestSchema = t.Object(
  {
    childTableId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'Specifies the value for the column child table id',
    }),
    displayIndex: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The index position for displaying the row within the table.',
    }),
    name: t.Optional(
      t.String({
        example: null,
        description:
          'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
      }),
    ),
    path: t.Optional(
      t.String({
        example: null,
        description:
          'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
      }),
    ),
    values: t.Record(t.String(), VariantSchema, {
      example: null,
      description: 'List of key value pairs with the column name and column value',
    }),
  },
  { example: null },
)

export const BatchInputHubDbTableRowV3RequestSchema = t.Object(
  {
    inputs: t.Array(HubDbTableRowV3RequestSchema, {
      example: null,
      description:
        'An array of HubDbTableRowV3Request objects, each representing a row to be created. This property is required.',
    }),
  },
  { example: null },
)

export const BatchInputStringSchema = t.Object(
  {
    inputs: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the batch input values. Each item in the array is a string.',
    }),
  },
  { example: null },
)

export const HubDbTableRowV3Schema = t.Object(
  {
    childTableId: t.String({
      example: null,
      description: 'Specifies the value for the column child table id',
    }),
    createdAt: t.Date({ example: null, description: 'Timestamp at which the row is created' }),
    id: t.String({ example: null, description: 'The id of the table row' }),
    name: t.String({
      example: null,
      description:
        'Specifies the value for `hs_name` column, which will be used as title in the dynamic pages',
    }),
    path: t.String({
      example: null,
      description:
        'Specifies the value for `hs_path` column, which will be used as slug in the dynamic pages',
    }),
    publishedAt: t.Date({
      example: null,
      description: 'The timestamp indicating when the row was last published, in date-time format.',
    }),
    updatedAt: t.Date({
      example: null,
      description: 'Timestamp at which the row is updated last time',
    }),
    values: t.Record(t.String(), t.Object({}, { example: null }), {
      example: null,
      description: 'List of key value pairs with the column name and column value',
    }),
  },
  { example: null },
)

export const BatchResponseHubDbTableRowV3Schema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The timestamp indicating when the batch processing was completed.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'A collection of related links associated with the batch response.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp indicating when the batch request was made.',
      }),
    ),
    results: t.Array(HubDbTableRowV3Schema, {
      example: null,
      description:
        'An array of HubDbTableRowV3 objects representing the results of the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp indicating when the batch processing began.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
      default: undefined,
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const StandardErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'Specifies the main category of the error, determining the broad area of issue.',
    }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description: 'An object containing context-specific information pertinent to the error.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description: 'The detailed error objects.',
    }),
    id: t.Optional(
      t.String({ example: null, description: 'The unique ID of the error instance.' }),
    ),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing links related to the error, such as documentation URLs or support contact pages.',
    }),
    message: t.String({ example: null, description: 'A detailed message describing the error.' }),
    status: t.String({
      example: null,
      description: 'The HTTP status code associated with the error.',
    }),
    subCategory: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description:
            'Identifies the subcategory of the error, providing more specific context within the main category.',
        },
      ),
    ),
  },
  { example: null, description: 'Ye olde error' },
)

export const BatchResponseHubDbTableRowV3WithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The timestamp indicating when the batch processing was completed.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of StandardError objects detailing any errors encountered during the batch operation.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'A collection of related links associated with the batch response.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors encountered during the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The timestamp indicating when the batch request was made.',
      }),
    ),
    results: t.Array(HubDbTableRowV3Schema, {
      example: null,
      description:
        'An array of HubDbTableRowV3 objects representing the successful results of the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The timestamp indicating when the batch processing began.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
      default: undefined,
    }),
  },
  { example: null },
)

export const BoundedNextPageSchema = t.Object(
  {
    link: t.Optional(
      t.String({
        example: null,
        description: 'A URL that can be used to retrieve the next set of results.',
      }),
    ),
    offset: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The offset value indicating the starting point for the next set of results.',
    }),
  },
  { example: null },
)

export const BoundedPagingSchema = t.Object(
  { next: t.Optional(BoundedNextPageSchema) },
  { example: null },
)

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description: 'A paging cursor token for retrieving subsequent pages.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A URL that can be used to retrieve the next page results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const PreviousPageSchema = t.Object(
  {
    before: t.String({
      example: null,
      description: 'A paging cursor token for retrieving previous pages.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: "A URL that can be used to retrieve the previous pages' results.",
      }),
    ),
  },
  {
    example: null,
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  },
)

export const PagingSchema = t.Object(
  { next: t.Optional(NextPageSchema), prev: t.Optional(PreviousPageSchema) },
  {
    example: null,
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  },
)

export const SimpleUserSchema = t.Object(
  {
    email: t.String({ example: null, description: 'The email address of the user.' }),
    firstName: t.String({ example: null, description: 'The first name of the user.' }),
    id: t.String({ example: null, description: 'The unique identifier for the user.' }),
    lastName: t.String({ example: null, description: 'The last name of the user.' }),
  },
  { example: null },
)

export const ForeignIdSchema = t.Object(
  {
    id: t.String({ example: null, description: 'Unique identifier for the foreign ID.' }),
    name: t.String({ example: null, description: 'Name of the foreign ID.' }),
    type: t.String({ example: null, description: 'Type of the foreign ID.' }),
  },
  { example: null },
)

export const OptionSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The timestamp when the option was created, in ISO 8601 format.',
    }),
    createdBy: t.Optional(SimpleUserSchema),
    createdByUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The ID of the user who created the option.',
      }),
    ),
    id: t.String({ example: null, description: 'The unique ID of the option.' }),
    label: t.String({
      example: null,
      description: 'A user-friendly label that identifies the option.',
    }),
    name: t.String({
      example: null,
      description: 'An internal name assigned to the option, distinct from the label.',
    }),
    order: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The order in which the option appears, represented as an integer.',
    }),
    type: t.String({
      example: null,
      description: 'Indicates the category or data type of the option (e.g., string, number).',
    }),
    updatedAt: t.Date({
      example: null,
      description: 'The timestamp when the option was last updated, in ISO 8601 format.',
    }),
    updatedBy: t.Optional(SimpleUserSchema),
    updatedByUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The ID of the user who last updated the option.',
      }),
    ),
  },
  { example: null, description: 'A HubSpot property option' },
)

export const ColumnSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({ example: null, description: 'The timestamp when the column was created.' }),
    ),
    createdBy: t.Optional(SimpleUserSchema),
    createdByUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The ID of the user who created the column.',
      }),
    ),
    deleted: t.Boolean({
      example: null,
      description: 'Indicates whether the column has been deleted.',
    }),
    description: t.String({ example: null, description: 'The description of the column.' }),
    foreignColumnId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'Foreign Column id',
      }),
    ),
    foreignIds: t.Optional(t.Array(ForeignIdSchema, { example: null, description: 'Foreign Ids' })),
    foreignIdsById: t.Optional(
      t.Record(t.String(), ForeignIdSchema, { example: null, description: 'Foreign ids' }),
    ),
    foreignIdsByName: t.Optional(
      t.Record(t.String(), ForeignIdSchema, { example: null, description: 'Foreign ids by name' }),
    ),
    foreignTableId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'Foreign table id referenced',
      }),
    ),
    id: t.String({ example: null, description: 'Column Id' }),
    label: t.String({ example: null, description: 'Label of the column' }),
    name: t.String({ example: null, description: 'Name of the column' }),
    optionCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'Number of options available',
      }),
    ),
    options: t.Optional(
      t.Array(OptionSchema, {
        example: null,
        description: 'Options to choose for select and multi-select columns',
      }),
    ),
    type: t.UnionEnum(
      [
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
      ],
      { example: null, description: 'Type of the column', default: undefined },
    ),
    updatedAt: t.Optional(
      t.Date({ example: null, description: 'The timestamp when the column was last updated.' }),
    ),
    updatedBy: t.Optional(SimpleUserSchema),
    updatedByUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The ID of the user who last updated the column.',
      }),
    ),
    width: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'Column width for HubDB UI',
      }),
    ),
  },
  { example: null },
)

export const HubDbTableV3Schema = t.Object(
  {
    allowChildTables: t.Boolean({
      example: null,
      description: 'Specifies whether child tables can be created',
    }),
    allowPublicApiAccess: t.Boolean({
      example: null,
      description: 'Specifies whether the table can be read by public without authorization',
    }),
    columnCount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'Number of columns including deleted',
    }),
    columns: t.Array(ColumnSchema, { example: null, description: 'List of columns in the table' }),
    createdAt: t.Date({ example: null, description: 'Timestamp at which the table is created' }),
    createdBy: t.Optional(SimpleUserSchema),
    deleted: t.Boolean({
      example: null,
      description: 'Specifies whether the table is marked as deleted.',
    }),
    deletedAt: t.Date({
      example: null,
      description: 'The timestamp indicating when the table was deleted.',
    }),
    dynamicMetaTags: t.Record(
      t.String(),
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      {
        example: null,
        description:
          'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
      },
    ),
    enableChildTablePages: t.Boolean({
      example: null,
      description: 'Specifies creation of multi-level dynamic pages using child tables',
    }),
    id: t.String({ example: null, description: 'Id of the table' }),
    isOrderedManually: t.Optional(
      t.Boolean({
        example: null,
        description: 'Indicates whether the table rows are ordered manually.',
      }),
    ),
    label: t.String({ example: null, description: 'Label of the table' }),
    name: t.String({ example: null, description: 'Name of the table' }),
    published: t.Boolean({
      example: null,
      description: 'Indicates whether the table is currently published.',
    }),
    publishedAt: t.Date({
      example: null,
      description: 'Timestamp at which the table is published recently',
    }),
    rowCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'Number of rows in the table',
    }),
    updatedAt: t.Date({
      example: null,
      description: 'Timestamp at which the table is updated recently',
    }),
    updatedBy: t.Optional(SimpleUserSchema),
    useForPages: t.Boolean({
      example: null,
      description: 'Specifies whether the table can be used for creation of dynamic pages',
    }),
  },
  { example: null },
)

export const CollectionResponseWithTotalHubDbTableV3Schema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(HubDbTableV3Schema, {
      example: null,
      description:
        'An array of HubDbTableV3 objects, each representing the details of a HubDB table.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the total number of HubDB tables available.',
    }),
  },
  { example: null },
)

export const ColumnRequestSchema = t.Object(
  {
    foreignColumnId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'The id of the column from another table to which the column refers/points to.',
      }),
    ),
    foreignTableId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The id of another table to which the column refers/points to.',
      }),
    ),
    id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'Column Id',
    }),
    label: t.String({ example: null, description: 'Label of the column' }),
    maxNumberOfCharacters: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'Defines the maximum number of characters allowed in the column.',
      }),
    ),
    maxNumberOfOptions: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description:
          'Specifies the maximum number of options that can be set for select and multi-select columns.',
      }),
    ),
    name: t.String({ example: null, description: 'Name of the column' }),
    options: t.Array(OptionSchema, {
      example: null,
      description: 'Options to choose for select and multi-select columns',
    }),
    type: t.UnionEnum(
      [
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
      ],
      { example: null, description: 'Type of the column', default: undefined },
    ),
  },
  { example: null },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const HubDbTableCloneRequestSchema = t.Object(
  {
    copyRows: t.Boolean({
      example: null,
      description: 'Specifies whether to copy the rows during clone',
    }),
    isHubspotDefined: t.Boolean({
      example: null,
      description: 'Indicates whether the table is defined by HubSpot.',
    }),
    newLabel: t.Optional(
      t.String({ example: null, description: 'The new label for the cloned table' }),
    ),
    newName: t.Optional(
      t.String({ example: null, description: 'The new name for the cloned table' }),
    ),
  },
  { example: null },
)

export const HubDbTableV3RequestSchema = t.Object(
  {
    allowChildTables: t.Boolean({
      example: null,
      description: 'Specifies whether child tables can be created',
    }),
    allowPublicApiAccess: t.Boolean({
      example: null,
      description: 'Specifies whether the table can be read by public without authorization',
    }),
    columns: t.Array(ColumnRequestSchema, {
      example: null,
      description: 'List of columns in the table',
    }),
    dynamicMetaTags: t.Record(
      t.String(),
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: null }),
      {
        example: null,
        description:
          'Specifies the key value pairs of the [metadata fields](https://developers.hubspot.com/docs/cms/guides/dynamic-pages/hubdb#dynamic-pages) with the associated column IDs.',
      },
    ),
    enableChildTablePages: t.Boolean({
      example: null,
      description: 'Specifies creation of multi-level dynamic pages using child tables',
    }),
    label: t.String({ example: null, description: 'Label of the table' }),
    name: t.String({ example: null, description: 'Name of the table' }),
    useForPages: t.Boolean({
      example: null,
      description: 'Specifies whether the table can be used for creation of dynamic pages',
    }),
  },
  { example: null },
)

export const ImportResultSchema = t.Object(
  {
    duplicateRows: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'Specifies number of duplicate rows',
    }),
    errors: t.Array(ErrorSchema, { example: null, description: 'List of errors during import' }),
    rowLimitExceeded: t.Boolean({
      example: null,
      description: 'Specifies whether row limit exceeded during import',
    }),
    rowsImported: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'Specifies number of rows imported',
    }),
  },
  { example: null },
)

export const RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema = t.Object(
  {
    paging: t.Optional(BoundedPagingSchema),
    results: t.Array(HubDbTableRowV3Schema, {
      example: null,
      description:
        'An array containing the HubDb table rows wrapped in a HubDbTableRowV3Wrapper object.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The total number of rows available in the collection.',
    }),
    type: t.Literal('RANDOM_ACCESS', {
      example: null,
      description: "Indicates the type of response, which is 'RANDOM_ACCESS' by default.",
      default: 'RANDOM_ACCESS',
    }),
  },
  { example: null },
)

export const StreamingCollectionResponseWithTotalHubDbTableRowV3Schema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(HubDbTableRowV3Schema, {
      example: null,
      description:
        'An array containing the HubDB table rows returned in the current response. Each item is a HubDbTableRowV3Wrapper object.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The total number of rows available in the collection.',
    }),
    type: t.Literal('STREAMING', {
      example: null,
      description: "Indicates the type of response, which is 'STREAMING' by default.",
      default: 'STREAMING',
    }),
  },
  { example: null },
)

export const UnifiedCollectionResponseWithTotalBaseHubDbTableRowV3Schema = t.Union(
  [
    RandomAccessCollectionResponseWithTotalHubDbTableRowV3Schema,
    StreamingCollectionResponseWithTotalHubDbTableRowV3Schema,
  ],
  { example: null },
)
