import { t } from 'elysia'

export const WorkbookCursorSchema = t.Integer({ maximum: 9007199254740991 })

export const RowIdSchema = t.String({
  pattern:
    'row:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
  minLength: 77,
  maxLength: 77,
})

export const CreatedRowsMapSchema = t.Record(t.String(), RowIdSchema)

export const BatchItemIdSchema = t.String({ pattern: '^(?!\\s*$).+', minLength: 1, maxLength: 64 })

export const BatchErrorMessageSchema = t.String({ pattern: '^(?!\\s*$).+' })

export const FailedBatchItemSchema = t.Object(
  {
    id: t.Intersect([BatchItemIdSchema, t.Unknown()]),
    errorMessage: t.Intersect([BatchErrorMessageSchema, t.Unknown()]),
  },
  {
    description:
      ' A single item in a batch that failed to perform the intended action because of an error preventing it from succeeding. ',
  },
)

export const FailedBatchItemsSchema = t.Array(FailedBatchItemSchema, { minItems: 0, maxItems: 100 })

export const BatchCreateTableRowsResultSchema = t.Object({
  workbookCursor: t.Intersect([WorkbookCursorSchema, t.Unknown()]),
  createdRows: t.Intersect([CreatedRowsMapSchema, t.Unknown()]),
  failedBatchItems: t.Optional(t.Intersect([FailedBatchItemsSchema, t.Unknown()])),
})

export const FactSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 8192 })

export const FactListSchema = t.Array(FactSchema, { minItems: 0, maxItems: 220 })

export const CellInputSchema = t.Object(
  {
    fact: t.Optional(t.Intersect([FactSchema, t.Unknown()])),
    facts: t.Optional(t.Intersect([FactListSchema, t.Unknown()])),
  },
  {
    description:
      '<p> CellInput object contains the data needed to create or update cells in a table. </p> <note> <p> CellInput object has only a facts field or a fact field, but not both. A 400 bad request will be thrown if both fact and facts field are present. </p> </note>',
  },
)

export const RowDataInputSchema = t.Record(t.String(), CellInputSchema, {
  minProperties: 1,
  maxProperties: 100,
})

export const CreateRowDataSchema = t.Object(
  {
    batchItemId: t.Intersect([BatchItemIdSchema, t.Unknown()]),
    cellsToCreate: t.Intersect([RowDataInputSchema, t.Unknown()]),
  },
  {
    description:
      ' Data needed to create a single row in a table as part of the BatchCreateTableRows request. ',
  },
)

export const AccessDeniedExceptionSchema = t.Unknown()

export const InternalServerExceptionSchema = t.Unknown()

export const RequestTimeoutExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const BatchDeleteTableRowsResultSchema = t.Object({
  workbookCursor: t.Intersect([WorkbookCursorSchema, t.Unknown()]),
  failedBatchItems: t.Optional(t.Intersect([FailedBatchItemsSchema, t.Unknown()])),
})

export const BatchUpdateTableRowsResultSchema = t.Object({
  workbookCursor: t.Intersect([WorkbookCursorSchema, t.Unknown()]),
  failedBatchItems: t.Optional(t.Intersect([FailedBatchItemsSchema, t.Unknown()])),
})

export const UpdateRowDataSchema = t.Object(
  {
    rowId: t.Intersect([RowIdSchema, t.Unknown()]),
    cellsToUpdate: t.Intersect([RowDataInputSchema, t.Unknown()]),
  },
  {
    description:
      ' Data needed to create a single row in a table as part of the BatchCreateTableRows request. ',
  },
)

export const RowIdListSchema = t.Array(RowIdSchema, { minItems: 1, maxItems: 100 })

export const UpsertActionSchema = t.UnionEnum(['UPDATED', 'APPENDED'], { default: undefined })

export const UpsertRowsResultSchema = t.Object(
  {
    rowIds: t.Intersect([RowIdListSchema, t.Unknown()]),
    upsertAction: t.Intersect([UpsertActionSchema, t.Unknown()]),
  },
  { description: ' An object that represents the result of a single upsert row request. ' },
)

export const UpsertRowsResultMapSchema = t.Record(t.String(), UpsertRowsResultSchema)

export const BatchUpsertTableRowsResultSchema = t.Object({
  rows: t.Intersect([UpsertRowsResultMapSchema, t.Unknown()]),
  workbookCursor: t.Intersect([WorkbookCursorSchema, t.Unknown()]),
  failedBatchItems: t.Optional(t.Intersect([FailedBatchItemsSchema, t.Unknown()])),
})

export const FormulaSchema = t.String({ pattern: '^=.*', minLength: 0, maxLength: 8192 })

export const FilterSchema = t.Object(
  {
    formula: t.Intersect([FormulaSchema, t.Unknown()]),
    contextRowId: t.Optional(t.Intersect([RowIdSchema, t.Unknown()])),
  },
  {
    description:
      ' An object that represents a filter formula along with the id of the context row under which the filter function needs to evaluate. ',
  },
)

export const UpsertRowDataSchema = t.Object(
  {
    batchItemId: t.Intersect([BatchItemIdSchema, t.Unknown()]),
    filter: t.Intersect([FilterSchema, t.Unknown()]),
    cellsToUpdate: t.Intersect([RowDataInputSchema, t.Unknown()]),
  },
  {
    description:
      ' Data needed to upsert rows in a table as part of a single item in the BatchUpsertTableRows request. ',
  },
)

export const TableDataImportJobStatusSchema = t.UnionEnum(
  ['SUBMITTED', 'IN_PROGRESS', 'COMPLETED', 'FAILED'],
  { default: undefined },
)

export const TableDataImportJobMessageSchema = t.String()

export const EmailSchema = t.String({
  pattern: '^([a-zA-Z0-9_\\-\\.]+)@([a-zA-Z0-9_\\-\\.]+)\\.([a-zA-Z]{2,5})$',
  minLength: 3,
  maxLength: 254,
})

export const AwsUserArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const ImportJobSubmitterSchema = t.Object(
  {
    email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    userArn: t.Optional(t.Intersect([AwsUserArnSchema, t.Unknown()])),
  },
  { description: 'An object that contains the attributes of the submitter of the import job.' },
)

export const TimestampInMillisSchema = t.Date()

export const SourceDataColumnIndexSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const SourceDataColumnPropertiesSchema = t.Object(
  { columnIndex: t.Optional(t.Intersect([SourceDataColumnIndexSchema, t.Unknown()])) },
  {
    description:
      'An object that contains the properties for importing data to a specific column in a table.',
  },
)

export const ImportColumnMapSchema = t.Record(t.String(), SourceDataColumnPropertiesSchema, {
  maxProperties: 100,
})

export const DestinationOptionsSchema = t.Object(
  { columnMap: t.Optional(t.Intersect([ImportColumnMapSchema, t.Unknown()])) },
  {
    description:
      'An object that contains the options relating to the destination of the import request.',
  },
)

export const DelimitedTextDelimiterSchema = t.String({
  pattern: '^[^\\n\\r\\x00\\x08\\x0B\\x0C\\x0E\\x1F]?$',
  minLength: 1,
  maxLength: 1,
})

export const HasHeaderRowSchema = t.Boolean()

export const IgnoreEmptyRowsSchema = t.Boolean()

export const ImportDataCharacterEncodingSchema = t.UnionEnum(
  ['UTF-8', 'US-ASCII', 'ISO-8859-1', 'UTF-16BE', 'UTF-16LE', 'UTF-16'],
  { default: undefined },
)

export const DelimitedTextImportOptionsSchema = t.Object(
  {
    delimiter: t.Intersect([DelimitedTextDelimiterSchema, t.Unknown()]),
    hasHeaderRow: t.Optional(t.Intersect([HasHeaderRowSchema, t.Unknown()])),
    ignoreEmptyRows: t.Optional(t.Intersect([IgnoreEmptyRowsSchema, t.Unknown()])),
    dataCharacterEncoding: t.Optional(
      t.Intersect([ImportDataCharacterEncodingSchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' An object that contains the options relating to parsing delimited text as part of an import request. ',
  },
)

export const ImportOptionsSchema = t.Object(
  {
    destinationOptions: t.Optional(t.Intersect([DestinationOptionsSchema, t.Unknown()])),
    delimitedTextOptions: t.Optional(t.Intersect([DelimitedTextImportOptionsSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains the options specified by the sumitter of the import request.',
  },
)

export const SecureURLSchema = t.String({
  pattern: '^https:\\/\\/[^\\n\\r\\x00\\x08\\x0B\\x0C\\x0E\\x1F]*$',
  minLength: 1,
  maxLength: 8000,
})

export const ImportDataSourceConfigSchema = t.Object(
  { dataSourceUrl: t.Optional(t.Intersect([SecureURLSchema, t.Unknown()])) },
  {
    description:
      ' An object that contains the configuration parameters for the data source of an import request. ',
  },
)

export const ImportDataSourceSchema = t.Object(
  { dataSourceConfig: t.Intersect([ImportDataSourceConfigSchema, t.Unknown()]) },
  {
    description:
      'An object that has details about the source of the data that was submitted for import.',
  },
)

export const TableDataImportJobMetadataSchema = t.Object(
  {
    submitter: t.Intersect([ImportJobSubmitterSchema, t.Unknown()]),
    submitTime: t.Intersect([TimestampInMillisSchema, t.Unknown()]),
    importOptions: t.Intersect([ImportOptionsSchema, t.Unknown()]),
    dataSource: t.Intersect([ImportDataSourceSchema, t.Unknown()]),
  },
  { description: 'The metadata associated with the table data import job that was submitted.' },
)

export const ErrorCodeSchema = t.UnionEnum(
  [
    'ACCESS_DENIED',
    'INVALID_URL_ERROR',
    'INVALID_IMPORT_OPTIONS_ERROR',
    'INVALID_TABLE_ID_ERROR',
    'INVALID_TABLE_COLUMN_ID_ERROR',
    'TABLE_NOT_FOUND_ERROR',
    'FILE_EMPTY_ERROR',
    'INVALID_FILE_TYPE_ERROR',
    'FILE_PARSING_ERROR',
    'FILE_SIZE_LIMIT_ERROR',
    'FILE_NOT_FOUND_ERROR',
    'UNKNOWN_ERROR',
    'RESOURCE_NOT_FOUND_ERROR',
    'SYSTEM_LIMIT_ERROR',
  ],
  { default: undefined },
)

export const DescribeTableDataImportJobResultSchema = t.Object({
  jobStatus: t.Intersect([TableDataImportJobStatusSchema, t.Unknown()]),
  message: t.Intersect([TableDataImportJobMessageSchema, t.Unknown()]),
  jobMetadata: t.Intersect([TableDataImportJobMetadataSchema, t.Unknown()]),
  errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
})

export const NameSchema = t.String()

export const FormatSchema = t.UnionEnum(
  [
    'AUTO',
    'NUMBER',
    'CURRENCY',
    'DATE',
    'TIME',
    'DATE_TIME',
    'PERCENTAGE',
    'TEXT',
    'ACCOUNTING',
    'CONTACT',
    'ROWLINK',
    'ROWSET',
  ],
  { default: undefined },
)

export const ColumnMetadataSchema = t.Object(
  {
    name: t.Intersect([NameSchema, t.Unknown()]),
    format: t.Intersect([FormatSchema, t.Unknown()]),
  },
  { description: 'Metadata for column in the table.' },
)

export const ResultHeaderSchema = t.Array(ColumnMetadataSchema)

export const RawValueSchema = t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 32767 })

export const FormattedValueSchema = t.String({
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 8192,
})

export const DataItemSchema = t.Object(
  {
    overrideFormat: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
    rawValue: t.Optional(t.Intersect([RawValueSchema, t.Unknown()])),
    formattedValue: t.Optional(t.Intersect([FormattedValueSchema, t.Unknown()])),
  },
  { description: 'The data in a particular data cell defined on the screen.' },
)

export const DataItemsSchema = t.Array(DataItemSchema)

export const ResultRowSchema = t.Object(
  {
    rowId: t.Optional(t.Intersect([RowIdSchema, t.Unknown()])),
    dataItems: t.Intersect([DataItemsSchema, t.Unknown()]),
  },
  { description: 'A single row in the ResultSet.' },
)

export const ResultRowsSchema = t.Array(ResultRowSchema)

export const ResultSetSchema = t.Object(
  {
    headers: t.Intersect([ResultHeaderSchema, t.Unknown()]),
    rows: t.Intersect([ResultRowsSchema, t.Unknown()]),
  },
  {
    description:
      ' ResultSet contains the results of the request for a single block or list defined on the screen. ',
  },
)

export const ResultSetMapSchema = t.Record(t.String(), ResultSetSchema)

export const PaginationTokenSchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 1024,
})

export const GetScreenDataResultSchema = t.Object({
  results: t.Intersect([ResultSetMapSchema, t.Unknown()]),
  workbookCursor: t.Intersect([WorkbookCursorSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const VariableValueSchema = t.Object(
  { rawValue: t.Intersect([RawValueSchema, t.Unknown()]) },
  {
    description:
      'The input variables to the app to be used by the InvokeScreenAutomation action request.',
  },
)

export const InvokeScreenAutomationResultSchema = t.Object({
  workbookCursor: t.Intersect([WorkbookCursorSchema, t.Unknown()]),
})

export const AutomationExecutionExceptionSchema = t.Unknown()

export const AutomationExecutionTimeoutExceptionSchema = t.Unknown()

export const ResourceIdSchema = t.String({
  pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
  minLength: 36,
  maxLength: 36,
})

export const TableColumnNameSchema = t.String()

export const TableColumnSchema = t.Object(
  {
    tableColumnId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    tableColumnName: t.Optional(t.Intersect([TableColumnNameSchema, t.Unknown()])),
    format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
  },
  { description: 'An object that contains attributes about a single column in a table' },
)

export const TableColumnsSchema = t.Array(TableColumnSchema)

export const ListTableColumnsResultSchema = t.Object({
  tableColumns: t.Intersect([TableColumnsSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  workbookCursor: t.Optional(t.Intersect([WorkbookCursorSchema, t.Unknown()])),
})

export const ResourceIdsSchema = t.Array(ResourceIdSchema, { minItems: 1, maxItems: 100 })

export const FormattedValuesListSchema = t.Array(FormattedValueSchema, {
  minItems: 0,
  maxItems: 220,
})

export const CellSchema = t.Object(
  {
    formula: t.Optional(t.Intersect([FormulaSchema, t.Unknown()])),
    format: t.Optional(t.Intersect([FormatSchema, t.Unknown()])),
    rawValue: t.Optional(t.Intersect([RawValueSchema, t.Unknown()])),
    formattedValue: t.Optional(t.Intersect([FormattedValueSchema, t.Unknown()])),
    formattedValues: t.Optional(t.Intersect([FormattedValuesListSchema, t.Unknown()])),
  },
  { description: 'An object that represents a single cell in a table.' },
)

export const CellsSchema = t.Array(CellSchema)

export const TableRowSchema = t.Object(
  {
    rowId: t.Intersect([RowIdSchema, t.Unknown()]),
    cells: t.Intersect([CellsSchema, t.Unknown()]),
  },
  { description: 'An object that contains attributes about a single row in a table' },
)

export const TableRowsSchema = t.Array(TableRowSchema)

export const ListTableRowsResultSchema = t.Object({
  columnIds: t.Intersect([ResourceIdsSchema, t.Unknown()]),
  rows: t.Intersect([TableRowsSchema, t.Unknown()]),
  rowIdsNotFound: t.Optional(t.Intersect([RowIdListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  workbookCursor: t.Intersect([WorkbookCursorSchema, t.Unknown()]),
})

export const TableNameSchema = t.String()

export const TableSchema = t.Object(
  {
    tableId: t.Optional(t.Intersect([ResourceIdSchema, t.Unknown()])),
    tableName: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
  },
  { description: 'An object representing the properties of a table in a workbook.' },
)

export const TablesSchema = t.Array(TableSchema)

export const ListTablesResultSchema = t.Object({
  tables: t.Intersect([TablesSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  workbookCursor: t.Optional(t.Intersect([WorkbookCursorSchema, t.Unknown()])),
})

export const TagValueSchema = t.String({
  pattern: '^[^\\n\\r\\x00\\x08\\x0B\\x0C\\x0E\\x1F]*$',
  minLength: 1,
  maxLength: 100,
})

export const TagsMapSchema = t.Record(t.String(), TagValueSchema, {
  maxProperties: 100,
  description: 'A string to string map representing tags',
})

export const ListTagsForResourceResultSchema = t.Object({
  tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
})

export const QueryTableRowsResultSchema = t.Object({
  columnIds: t.Intersect([ResourceIdsSchema, t.Unknown()]),
  rows: t.Intersect([TableRowsSchema, t.Unknown()]),
  nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  workbookCursor: t.Intersect([WorkbookCursorSchema, t.Unknown()]),
})

export const JobIdSchema = t.String({
  pattern: '^[^\\n\\r\\x00\\x08\\x0B\\x0C\\x0E\\x1F]*$',
  minLength: 1,
  maxLength: 100,
})

export const StartTableDataImportJobResultSchema = t.Object({
  jobId: t.Intersect([JobIdSchema, t.Unknown()]),
  jobStatus: t.Intersect([TableDataImportJobStatusSchema, t.Unknown()]),
})

export const TagResourceResultSchema = t.Object({})

export const UntagResourceResultSchema = t.Object({})

export const TagKeySchema = t.String({
  pattern: '^[^\\n\\r\\x00\\x08\\x0B\\x0C\\x0E\\x1F]*$',
  minLength: 1,
  maxLength: 100,
})

export const CreateRowDataListSchema = t.Array(CreateRowDataSchema, { minItems: 1, maxItems: 100 })

export const ClientRequestTokenSchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 32,
  maxLength: 64,
})

export const BatchCreateTableRowsRequestSchema = t.Object(
  {
    rowsToCreate: t.Intersect([CreateRowDataListSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'BatchCreateTableRowsRequest' },
)

export const BatchDeleteTableRowsRequestSchema = t.Object(
  {
    rowIds: t.Intersect([RowIdListSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'BatchDeleteTableRowsRequest' },
)

export const UpdateRowDataListSchema = t.Array(UpdateRowDataSchema, { minItems: 1, maxItems: 100 })

export const BatchUpdateTableRowsRequestSchema = t.Object(
  {
    rowsToUpdate: t.Intersect([UpdateRowDataListSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'BatchUpdateTableRowsRequest' },
)

export const UpsertRowDataListSchema = t.Array(UpsertRowDataSchema)

export const BatchUpsertTableRowsRequestSchema = t.Object(
  {
    rowsToUpsert: t.Intersect([UpsertRowDataListSchema, t.Unknown()]),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'BatchUpsertTableRowsRequest' },
)

export const DescribeTableDataImportJobRequestSchema = t.Object(
  {},
  { title: 'DescribeTableDataImportJobRequest' },
)

export const VariableValueMapSchema = t.Record(t.String(), VariableValueSchema)

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const GetScreenDataRequestSchema = t.Object(
  {
    workbookId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    appId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    screenId: t.Intersect([ResourceIdSchema, t.Unknown()]),
    variables: t.Optional(t.Intersect([VariableValueMapSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'GetScreenDataRequest' },
)

export const ImportSourceDataFormatSchema = t.Literal('DELIMITED_TEXT')

export const InvokeScreenAutomationRequestSchema = t.Object(
  {
    variables: t.Optional(t.Intersect([VariableValueMapSchema, t.Unknown()])),
    rowId: t.Optional(t.Intersect([RowIdSchema, t.Unknown()])),
    clientRequestToken: t.Optional(t.Intersect([ClientRequestTokenSchema, t.Unknown()])),
  },
  { title: 'InvokeScreenAutomationRequest' },
)

export const ListTableColumnsRequestSchema = t.Object({}, { title: 'ListTableColumnsRequest' })

export const ListTableRowsRequestSchema = t.Object(
  {
    rowIds: t.Optional(t.Intersect([RowIdListSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'ListTableRowsRequest' },
)

export const ListTablesRequestSchema = t.Object({}, { title: 'ListTablesRequest' })

export const ResourceArnSchema = t.String({
  pattern: '^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$',
  minLength: 1,
  maxLength: 256,
})

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const QueryTableRowsRequestSchema = t.Object(
  {
    filterFormula: t.Intersect([FilterSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
  },
  { title: 'QueryTableRowsRequest' },
)

export const StartTableDataImportJobRequestSchema = t.Object(
  {
    dataSource: t.Intersect([ImportDataSourceSchema, t.Unknown()]),
    dataFormat: t.Intersect([ImportSourceDataFormatSchema, t.Unknown()]),
    importOptions: t.Intersect([ImportOptionsSchema, t.Unknown()]),
    clientRequestToken: t.Intersect([ClientRequestTokenSchema, t.Unknown()]),
  },
  { title: 'StartTableDataImportJobRequest' },
)

export const TagKeysListSchema = t.Array(TagKeySchema, {
  maxItems: 100,
  description: 'A list of tag keys',
})

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagsMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const VariableNameSchema = t.String({
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 255,
})
