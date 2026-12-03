import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const WorkbookCursorSchema = type('number.integer')

export type WorkbookCursor = typeof WorkbookCursorSchema.infer

export const RowIdSchema = type('string')
  .and(
    /row:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/,
  )
  .narrow((data, ctx) => [...data].length === 77 || ctx.mustBe('exactly 77 characters'))

export type RowId = typeof RowIdSchema.infer

export const CreatedRowsMapSchema = type({ '[string]': RowIdSchema })

export type CreatedRowsMap = typeof CreatedRowsMapSchema.infer

export const BatchItemIdSchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type BatchItemId = typeof BatchItemIdSchema.infer

export const BatchErrorMessageSchema = type('string').and(/^(?!\s*$).+/)

export type BatchErrorMessage = typeof BatchErrorMessageSchema.infer

export const FailedBatchItemSchema = type({
  id: type(BatchItemIdSchema).and(
    type('unknown').describe(
      ' The id of the batch item that failed. This is the batch item id for the BatchCreateTableRows and BatchUpsertTableRows operations and the row id for the BatchUpdateTableRows and BatchDeleteTableRows operations. ',
    ),
  ),
  errorMessage: type(BatchErrorMessageSchema).and(
    type('unknown').describe(' The error message that indicates why the batch item failed. '),
  ),
}).describe(
  ' A single item in a batch that failed to perform the intended action because of an error preventing it from succeeding. ',
)

export type FailedBatchItem = typeof FailedBatchItemSchema.infer

export const FailedBatchItemsSchema = type(type(FailedBatchItemSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type FailedBatchItems = typeof FailedBatchItemsSchema.infer

export const BatchCreateTableRowsResultSchema = type({
  workbookCursor: type(WorkbookCursorSchema).and(
    type('unknown').describe(
      'The updated workbook cursor after adding the new rows at the end of the table.',
    ),
  ),
  createdRows: type(CreatedRowsMapSchema).and(
    type('unknown').describe(
      'The map of batch item id to the row id that was created for that item.',
    ),
  ),
  'failedBatchItems?': type(FailedBatchItemsSchema).and(
    type('unknown').describe(
      ' The list of batch items in the request that could not be added to the table. Each element in this list contains one item from the request that could not be added to the table along with the reason why that item could not be added. ',
    ),
  ),
})

export type BatchCreateTableRowsResult = typeof BatchCreateTableRowsResultSchema.infer

export const FactSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type Fact = typeof FactSchema.infer

export const FactListSchema = type(type(FactSchema).array()).and(type('0 <= unknown[] <= 220'))

export type FactList = typeof FactListSchema.infer

export const CellInputSchema = type({
  'fact?': type(FactSchema).and(
    type('unknown').describe(
      ' Fact represents the data that is entered into a cell. This data can be free text or a formula. Formulas need to start with the equals (=) sign. ',
    ),
  ),
  'facts?': type(FactListSchema).and(
    type('unknown').describe(
      ' A list representing the values that are entered into a ROWSET cell. Facts list can have either only values or rowIDs, and rowIDs should from the same table. ',
    ),
  ),
}).describe(
  '<p> CellInput object contains the data needed to create or update cells in a table. </p> <note> <p> CellInput object has only a facts field or a fact field, but not both. A 400 bad request will be thrown if both fact and facts field are present. </p> </note>',
)

export type CellInput = typeof CellInputSchema.infer

export const RowDataInputSchema = type({ '[string]': CellInputSchema })

export type RowDataInput = typeof RowDataInputSchema.infer

export const CreateRowDataSchema = type({
  batchItemId: type(BatchItemIdSchema).and(
    type('unknown').describe(
      ' An external identifier that represents the single row that is being created as part of the BatchCreateTableRows request. This can be any string that you can use to identify the row in the request. The BatchCreateTableRows API puts the batch item id in the results to allow you to link data in the request to data in the results. ',
    ),
  ),
  cellsToCreate: type(RowDataInputSchema).and(
    type('unknown').describe(
      ' A map representing the cells to create in the new row. The key is the column id of the cell and the value is the CellInput object that represents the data to set in that cell. ',
    ),
  ),
}).describe(
  ' Data needed to create a single row in a table as part of the BatchCreateTableRows request. ',
)

export type CreateRowData = typeof CreateRowDataSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const InternalServerExceptionSchema = type('unknown')

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const RequestTimeoutExceptionSchema = type('unknown')

export type RequestTimeoutException = typeof RequestTimeoutExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown')

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown')

export type ValidationException = typeof ValidationExceptionSchema.infer

export const BatchDeleteTableRowsResultSchema = type({
  workbookCursor: type(WorkbookCursorSchema).and(
    type('unknown').describe('The updated workbook cursor after deleting the rows from the table.'),
  ),
  'failedBatchItems?': type(FailedBatchItemsSchema).and(
    type('unknown').describe(
      ' The list of row ids in the request that could not be deleted from the table. Each element in this list contains one row id from the request that could not be deleted along with the reason why that item could not be deleted. ',
    ),
  ),
})

export type BatchDeleteTableRowsResult = typeof BatchDeleteTableRowsResultSchema.infer

export const BatchUpdateTableRowsResultSchema = type({
  workbookCursor: type(WorkbookCursorSchema).and(
    type('unknown').describe(
      'The updated workbook cursor after adding the new rows at the end of the table.',
    ),
  ),
  'failedBatchItems?': type(FailedBatchItemsSchema).and(
    type('unknown').describe(
      ' The list of batch items in the request that could not be updated in the table. Each element in this list contains one item from the request that could not be updated in the table along with the reason why that item could not be updated. ',
    ),
  ),
})

export type BatchUpdateTableRowsResult = typeof BatchUpdateTableRowsResultSchema.infer

export const UpdateRowDataSchema = type({
  rowId: type(RowIdSchema).and(
    type('unknown').describe(' The id of the row that needs to be updated. '),
  ),
  cellsToUpdate: type(RowDataInputSchema).and(
    type('unknown').describe(
      ' A map representing the cells to update in the given row. The key is the column id of the cell and the value is the CellInput object that represents the data to set in that cell. ',
    ),
  ),
}).describe(
  ' Data needed to create a single row in a table as part of the BatchCreateTableRows request. ',
)

export type UpdateRowData = typeof UpdateRowDataSchema.infer

export const RowIdListSchema = type(type(RowIdSchema).array()).and(type('1 <= unknown[] <= 100'))

export type RowIdList = typeof RowIdListSchema.infer

export const UpsertActionSchema = type("'UPDATED' | 'APPENDED'")

export type UpsertAction = typeof UpsertActionSchema.infer

export const UpsertRowsResultSchema = type({
  rowIds: type(RowIdListSchema).and(
    type('unknown').describe(
      ' The list of row ids that were changed as part of an upsert row operation. If the upsert resulted in an update, this list could potentially contain multiple rows that matched the filter and hence got updated. If the upsert resulted in an append, this list would only have the single row that was appended. ',
    ),
  ),
  upsertAction: type(UpsertActionSchema).and(
    type('unknown').describe(' The result of the upsert action. '),
  ),
}).describe(' An object that represents the result of a single upsert row request. ')

export type UpsertRowsResult = typeof UpsertRowsResultSchema.infer

export const UpsertRowsResultMapSchema = type({ '[string]': UpsertRowsResultSchema })

export type UpsertRowsResultMap = typeof UpsertRowsResultMapSchema.infer

export const BatchUpsertTableRowsResultSchema = type({
  rows: type(UpsertRowsResultMapSchema).and(
    type('unknown').describe(
      ' A map with the batch item id as the key and the result of the upsert operation as the value. The result of the upsert operation specifies whether existing rows were updated or a new row was appended, along with the list of row ids that were affected. ',
    ),
  ),
  workbookCursor: type(WorkbookCursorSchema).and(
    type('unknown').describe(
      'The updated workbook cursor after updating or appending rows in the table.',
    ),
  ),
  'failedBatchItems?': type(FailedBatchItemsSchema).and(
    type('unknown').describe(
      ' The list of batch items in the request that could not be updated or appended in the table. Each element in this list contains one item from the request that could not be updated in the table along with the reason why that item could not be updated or appended. ',
    ),
  ),
})

export type BatchUpsertTableRowsResult = typeof BatchUpsertTableRowsResultSchema.infer

export const FormulaSchema = type('string')
  .and(/^=.*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type Formula = typeof FormulaSchema.infer

export const FilterSchema = type({
  formula: type(FormulaSchema).and(
    type('unknown').describe(
      ' A formula representing a filter function that returns zero or more matching rows from a table. Valid formulas in this field return a list of rows from a table. The most common ways of writing a formula to return a list of rows are to use the FindRow() or Filter() functions. Any other formula that returns zero or more rows is also acceptable. For example, you can use a formula that points to a cell that contains a filter function. ',
    ),
  ),
  'contextRowId?': type(RowIdSchema).and(
    type('unknown').describe(
      ' The optional contextRowId attribute can be used to specify the row id of the context row if the filter formula contains unqualified references to table columns and needs a context row to evaluate them successfully. ',
    ),
  ),
}).describe(
  ' An object that represents a filter formula along with the id of the context row under which the filter function needs to evaluate. ',
)

export type Filter = typeof FilterSchema.infer

export const UpsertRowDataSchema = type({
  batchItemId: type(BatchItemIdSchema).and(
    type('unknown').describe(
      ' An external identifier that represents a single item in the request that is being upserted as part of the BatchUpsertTableRows request. This can be any string that you can use to identify the item in the request. The BatchUpsertTableRows API puts the batch item id in the results to allow you to link data in the request to data in the results. ',
    ),
  ),
  filter: type(FilterSchema).and(
    type('unknown').describe(
      "<p> The filter formula to use to find existing matching rows to update. The formula needs to return zero or more rows. If the formula returns 0 rows, then a new row will be appended in the target table. If the formula returns one or more rows, then the returned rows will be updated. </p> <p> Note that the filter formula needs to return rows from the target table for the upsert operation to succeed. If the filter formula has a syntax error or it doesn't evaluate to zero or more rows in the target table for any one item in the input list, then the entire BatchUpsertTableRows request fails and no updates are made to the table. </p>",
    ),
  ),
  cellsToUpdate: type(RowDataInputSchema).and(
    type('unknown').describe(
      ' A map representing the cells to update for the matching rows or an appended row. The key is the column id of the cell and the value is the CellInput object that represents the data to set in that cell. ',
    ),
  ),
}).describe(
  ' Data needed to upsert rows in a table as part of a single item in the BatchUpsertTableRows request. ',
)

export type UpsertRowData = typeof UpsertRowDataSchema.infer

export const TableDataImportJobStatusSchema = type(
  "'SUBMITTED' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED'",
)

export type TableDataImportJobStatus = typeof TableDataImportJobStatusSchema.infer

export const TableDataImportJobMessageSchema = type('string')

export type TableDataImportJobMessage = typeof TableDataImportJobMessageSchema.infer

export const EmailSchema = type('string')
  .and(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'))

export type Email = typeof EmailSchema.infer

export const AwsUserArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type AwsUserArn = typeof AwsUserArnSchema.infer

export const ImportJobSubmitterSchema = type({
  'email?': type(EmailSchema).and(
    type('unknown').describe('The email id of the submitter of the import job, if available.'),
  ),
  'userArn?': type(AwsUserArnSchema).and(
    type('unknown').describe('The AWS user ARN of the submitter of the import job, if available.'),
  ),
}).describe('An object that contains the attributes of the submitter of the import job.')

export type ImportJobSubmitter = typeof ImportJobSubmitterSchema.infer

export const TimestampInMillisSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampInMillis = typeof TimestampInMillisSchema.infer

export const SourceDataColumnIndexSchema = type('number.integer >= 1')

export type SourceDataColumnIndex = typeof SourceDataColumnIndexSchema.infer

export const SourceDataColumnPropertiesSchema = type({
  'columnIndex?': type(SourceDataColumnIndexSchema).and(
    type('unknown').describe('The index of the column in the input file.'),
  ),
}).describe(
  'An object that contains the properties for importing data to a specific column in a table.',
)

export type SourceDataColumnProperties = typeof SourceDataColumnPropertiesSchema.infer

export const ImportColumnMapSchema = type({ '[string]': SourceDataColumnPropertiesSchema })

export type ImportColumnMap = typeof ImportColumnMapSchema.infer

export const DestinationOptionsSchema = type({
  'columnMap?': type(ImportColumnMapSchema).and(
    type('unknown').describe('A map of the column id to the import properties for each column.'),
  ),
}).describe(
  'An object that contains the options relating to the destination of the import request.',
)

export type DestinationOptions = typeof DestinationOptionsSchema.infer

export const DelimitedTextDelimiterSchema = type('string')
  .and(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]?$/)
  .narrow((data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'))

export type DelimitedTextDelimiter = typeof DelimitedTextDelimiterSchema.infer

export const HasHeaderRowSchema = type('boolean')

export type HasHeaderRow = typeof HasHeaderRowSchema.infer

export const IgnoreEmptyRowsSchema = type('boolean')

export type IgnoreEmptyRows = typeof IgnoreEmptyRowsSchema.infer

export const ImportDataCharacterEncodingSchema = type(
  "'UTF-8' | 'US-ASCII' | 'ISO-8859-1' | 'UTF-16BE' | 'UTF-16LE' | 'UTF-16'",
)

export type ImportDataCharacterEncoding = typeof ImportDataCharacterEncodingSchema.infer

export const DelimitedTextImportOptionsSchema = type({
  delimiter: type(DelimitedTextDelimiterSchema).and(
    type('unknown').describe(
      'The delimiter to use for separating columns in a single row of the input.',
    ),
  ),
  'hasHeaderRow?': type(HasHeaderRowSchema).and(
    type('unknown').describe(
      'Indicates whether the input file has a header row at the top containing the column names.',
    ),
  ),
  'ignoreEmptyRows?': type(IgnoreEmptyRowsSchema).and(
    type('unknown').describe(
      'A parameter to indicate whether empty rows should be ignored or be included in the import.',
    ),
  ),
  'dataCharacterEncoding?': type(ImportDataCharacterEncodingSchema).and(
    type('unknown').describe('The encoding of the data in the input file.'),
  ),
}).describe(
  ' An object that contains the options relating to parsing delimited text as part of an import request. ',
)

export type DelimitedTextImportOptions = typeof DelimitedTextImportOptionsSchema.infer

export const ImportOptionsSchema = type({
  'destinationOptions?': type(DestinationOptionsSchema).and(
    type('unknown').describe('Options relating to the destination of the import request.'),
  ),
  'delimitedTextOptions?': type(DelimitedTextImportOptionsSchema).and(
    type('unknown').describe(
      'Options relating to parsing delimited text. Required if dataFormat is DELIMITED_TEXT.',
    ),
  ),
}).describe('An object that contains the options specified by the sumitter of the import request.')

export type ImportOptions = typeof ImportOptionsSchema.infer

export const SecureURLSchema = type('string')
  .and(/^https:\/\/[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 8000 || ctx.mustBe('at most 8000 characters'))

export type SecureURL = typeof SecureURLSchema.infer

export const ImportDataSourceConfigSchema = type({
  'dataSourceUrl?': type(SecureURLSchema).and(
    type('unknown').describe(
      ' The URL from which source data will be downloaded for the import request. ',
    ),
  ),
}).describe(
  ' An object that contains the configuration parameters for the data source of an import request. ',
)

export type ImportDataSourceConfig = typeof ImportDataSourceConfigSchema.infer

export const ImportDataSourceSchema = type({
  dataSourceConfig: type(ImportDataSourceConfigSchema).and(
    type('unknown').describe('The configuration parameters for the data source of the import'),
  ),
}).describe(
  'An object that has details about the source of the data that was submitted for import.',
)

export type ImportDataSource = typeof ImportDataSourceSchema.infer

export const TableDataImportJobMetadataSchema = type({
  submitter: type(ImportJobSubmitterSchema).and(
    type('unknown').describe('Details about the submitter of the import request.'),
  ),
  submitTime: type(TimestampInMillisSchema).and(
    type('unknown').describe('The timestamp when the job was submitted for import.'),
  ),
  importOptions: type(ImportOptionsSchema).and(
    type('unknown').describe(
      'The options that was specified at the time of submitting the import request.',
    ),
  ),
  dataSource: type(ImportDataSourceSchema).and(
    type('unknown').describe('The source of the data that was submitted for import.'),
  ),
}).describe('The metadata associated with the table data import job that was submitted.')

export type TableDataImportJobMetadata = typeof TableDataImportJobMetadataSchema.infer

export const ErrorCodeSchema = type(
  "'ACCESS_DENIED' | 'INVALID_URL_ERROR' | 'INVALID_IMPORT_OPTIONS_ERROR' | 'INVALID_TABLE_ID_ERROR' | 'INVALID_TABLE_COLUMN_ID_ERROR' | 'TABLE_NOT_FOUND_ERROR' | 'FILE_EMPTY_ERROR' | 'INVALID_FILE_TYPE_ERROR' | 'FILE_PARSING_ERROR' | 'FILE_SIZE_LIMIT_ERROR' | 'FILE_NOT_FOUND_ERROR' | 'UNKNOWN_ERROR' | 'RESOURCE_NOT_FOUND_ERROR' | 'SYSTEM_LIMIT_ERROR'",
)

export type ErrorCode = typeof ErrorCodeSchema.infer

export const DescribeTableDataImportJobResultSchema = type({
  jobStatus: type(TableDataImportJobStatusSchema).and(
    type('unknown').describe(' The current status of the import job. '),
  ),
  message: type(TableDataImportJobMessageSchema).and(
    type('unknown').describe(
      ' A message providing more details about the current status of the import job. ',
    ),
  ),
  jobMetadata: type(TableDataImportJobMetadataSchema).and(
    type('unknown').describe(' The metadata about the job that was submitted for import. '),
  ),
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe(
      ' If job status is failed, error code to understand reason for the failure. ',
    ),
  ),
})

export type DescribeTableDataImportJobResult = typeof DescribeTableDataImportJobResultSchema.infer

export const NameSchema = type('string')

export type Name = typeof NameSchema.infer

export const FormatSchema = type(
  "'AUTO' | 'NUMBER' | 'CURRENCY' | 'DATE' | 'TIME' | 'DATE_TIME' | 'PERCENTAGE' | 'TEXT' | 'ACCOUNTING' | 'CONTACT' | 'ROWLINK' | 'ROWSET'",
)

export type Format = typeof FormatSchema.infer

export const ColumnMetadataSchema = type({
  name: type(NameSchema).and(type('unknown').describe('The name of the column.')),
  format: type(FormatSchema).and(type('unknown').describe('The format of the column.')),
}).describe('Metadata for column in the table.')

export type ColumnMetadata = typeof ColumnMetadataSchema.infer

export const ResultHeaderSchema = type(ColumnMetadataSchema).array()

export type ResultHeader = typeof ResultHeaderSchema.infer

export const RawValueSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 32767 || ctx.mustBe('at most 32767 characters'))

export type RawValue = typeof RawValueSchema.infer

export const FormattedValueSchema = type('string')
  .and(/[\s\S]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 8192 || ctx.mustBe('at most 8192 characters'))

export type FormattedValue = typeof FormattedValueSchema.infer

export const DataItemSchema = type({
  'overrideFormat?': type(FormatSchema).and(
    type('unknown').describe(
      ' The overrideFormat is optional and is specified only if a particular row of data has a different format for the data than the default format defined on the screen or the table. ',
    ),
  ),
  'rawValue?': type(RawValueSchema).and(
    type('unknown').describe('The raw value of the data. e.g. jsmith@example.com'),
  ),
  'formattedValue?': type(FormattedValueSchema).and(
    type('unknown').describe('The formatted value of the data. e.g. John Smith.'),
  ),
}).describe('The data in a particular data cell defined on the screen.')

export type DataItem = typeof DataItemSchema.infer

export const DataItemsSchema = type(DataItemSchema).array()

export type DataItems = typeof DataItemsSchema.infer

export const ResultRowSchema = type({
  'rowId?': type(RowIdSchema).and(type('unknown').describe('The ID for a particular row.')),
  dataItems: type(DataItemsSchema).and(
    type('unknown').describe('List of all the data cells in a row.'),
  ),
}).describe('A single row in the ResultSet.')

export type ResultRow = typeof ResultRowSchema.infer

export const ResultRowsSchema = type(ResultRowSchema).array()

export type ResultRows = typeof ResultRowsSchema.infer

export const ResultSetSchema = type({
  headers: type(ResultHeaderSchema).and(
    type('unknown').describe(
      '<p> List of headers for all the data cells in the block. The header identifies the name and default format of the data cell. Data cells appear in the same order in all rows as defined in the header. The names and formats are not repeated in the rows. If a particular row does not have a value for a data cell, a blank value is used. </p> <p> For example, a task list that displays the task name, due date and assigned person might have headers [ { "name": "Task Name"}, {"name": "Due Date", "format": "DATE"}, {"name": "Assigned", "format": "CONTACT"} ]. Every row in the result will have the task name as the first item, due date as the second item and assigned person as the third item. If a particular task does not have a due date, that row will still have a blank value in the second element and the assigned person will still be in the third element. </p>',
    ),
  ),
  rows: type(ResultRowsSchema).and(
    type('unknown').describe(
      ' List of rows returned by the request. Each row has a row Id and a list of data cells in that row. The data cells will be present in the same order as they are defined in the header. ',
    ),
  ),
}).describe(
  ' ResultSet contains the results of the request for a single block or list defined on the screen. ',
)

export type ResultSet = typeof ResultSetSchema.infer

export const ResultSetMapSchema = type({ '[string]': ResultSetSchema })

export type ResultSetMap = typeof ResultSetMapSchema.infer

export const PaginationTokenSchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type PaginationToken = typeof PaginationTokenSchema.infer

export const GetScreenDataResultSchema = type({
  results: type(ResultSetMapSchema).and(
    type('unknown').describe('A map of all the rows on the screen keyed by block name.'),
  ),
  workbookCursor: type(WorkbookCursorSchema).and(
    type('unknown').describe(
      ' Indicates the cursor of the workbook at which the data returned by this workbook is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the query has been loaded. ',
    ),
  ),
})

export type GetScreenDataResult = typeof GetScreenDataResultSchema.infer

export const VariableValueSchema = type({
  rawValue: type(RawValueSchema).and(type('unknown').describe('Raw value of the variable.')),
}).describe(
  'The input variables to the app to be used by the InvokeScreenAutomation action request.',
)

export type VariableValue = typeof VariableValueSchema.infer

export const InvokeScreenAutomationResultSchema = type({
  workbookCursor: type(WorkbookCursorSchema).and(
    type('unknown').describe('The updated workbook cursor after performing the automation action.'),
  ),
})

export type InvokeScreenAutomationResult = typeof InvokeScreenAutomationResultSchema.infer

export const AutomationExecutionExceptionSchema = type('unknown')

export type AutomationExecutionException = typeof AutomationExecutionExceptionSchema.infer

export const AutomationExecutionTimeoutExceptionSchema = type('unknown')

export type AutomationExecutionTimeoutException =
  typeof AutomationExecutionTimeoutExceptionSchema.infer

export const ResourceIdSchema = type('string')
  .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
  .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))

export type ResourceId = typeof ResourceIdSchema.infer

export const TableColumnNameSchema = type('string')

export type TableColumnName = typeof TableColumnNameSchema.infer

export const TableColumnSchema = type({
  'tableColumnId?': type(ResourceIdSchema).and(
    type('unknown').describe('The id of the column in the table.'),
  ),
  'tableColumnName?': type(TableColumnNameSchema).and(
    type('unknown').describe('The name of the column in the table.'),
  ),
  'format?': type(FormatSchema).and(
    type('unknown').describe(
      " The column level format that is applied in the table. An empty value in this field means that the column format is the default value 'AUTO'. ",
    ),
  ),
}).describe('An object that contains attributes about a single column in a table')

export type TableColumn = typeof TableColumnSchema.infer

export const TableColumnsSchema = type(TableColumnSchema).array()

export type TableColumns = typeof TableColumnsSchema.infer

export const ListTableColumnsResultSchema = type({
  tableColumns: type(TableColumnsSchema).and(
    type('unknown').describe(' The list of columns in the table. '),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
    ),
  ),
  'workbookCursor?': type(WorkbookCursorSchema).and(
    type('unknown').describe(
      ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
    ),
  ),
})

export type ListTableColumnsResult = typeof ListTableColumnsResultSchema.infer

export const ResourceIdsSchema = type(type(ResourceIdSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ResourceIds = typeof ResourceIdsSchema.infer

export const FormattedValuesListSchema = type(type(FormattedValueSchema).array()).and(
  type('0 <= unknown[] <= 220'),
)

export type FormattedValuesList = typeof FormattedValuesListSchema.infer

export const CellSchema = type({
  'formula?': type(FormulaSchema).and(
    type('unknown').describe(
      ' The formula contained in the cell. This field is empty if a cell does not have a formula. ',
    ),
  ),
  'format?': type(FormatSchema).and(
    type('unknown').describe(
      'The format of the cell. If this field is empty, then the format is either not specified in the workbook or the format is set to AUTO.',
    ),
  ),
  'rawValue?': type(RawValueSchema).and(
    type('unknown').describe(
      '<p> The raw value of the data contained in the cell. The raw value depends on the format of the data in the cell. However the attribute in the API return value is always a string containing the raw value. </p> <p> Cells with format DATE, DATE_TIME or TIME have the raw value as a floating point number where the whole number represents the number of days since 1/1/1900 and the fractional part represents the fraction of the day since midnight. For example, a cell with date 11/3/2020 has the raw value "44138". A cell with the time 9:00 AM has the raw value "0.375" and a cell with date/time value of 11/3/2020 9:00 AM has the raw value "44138.375". Notice that even though the raw value is a number in all three cases, it is still represented as a string. </p> <p> Cells with format NUMBER, CURRENCY, PERCENTAGE and ACCOUNTING have the raw value of the data as the number representing the data being displayed. For example, the number 1.325 with two decimal places in the format will have it\'s raw value as "1.325" and formatted value as "1.33". A currency value for $10 will have the raw value as "10" and formatted value as "$10.00". A value representing 20% with two decimal places in the format will have its raw value as "0.2" and the formatted value as "20.00%". An accounting value of -$25 will have "-25" as the raw value and "$ (25.00)" as the formatted value. </p> <p> Cells with format TEXT will have the raw text as the raw value. For example, a cell with text "John Smith" will have "John Smith" as both the raw value and the formatted value. </p> <p> Cells with format CONTACT will have the name of the contact as a formatted value and the email address of the contact as the raw value. For example, a contact for John Smith will have "John Smith" as the formatted value and "john.smith@example.com" as the raw value. </p> <p> Cells with format ROWLINK (aka picklist) will have the first column of the linked row as the formatted value and the row id of the linked row as the raw value. For example, a cell containing a picklist to a table that displays task status might have "Completed" as the formatted value and "row:dfcefaee-5b37-4355-8f28-40c3e4ff5dd4/ca432b2f-b8eb-431d-9fb5-cbe0342f9f03" as the raw value. </p> <p> Cells with format ROWSET (aka multi-select or multi-record picklist) will by default have the first column of each of the linked rows as the formatted value in the list, and the rowset id of the linked rows as the raw value. For example, a cell containing a multi-select picklist to a table that contains items might have "Item A", "Item B" in the formatted value list and "rows:b742c1f4-6cb0-4650-a845-35eb86fcc2bb/ [fdea123b-8f68-474a-aa8a-5ff87aa333af,6daf41f0-a138-4eee-89da-123086d36ecf]" as the raw value. </p> <p> Cells with format ATTACHMENT will have the name of the attachment as the formatted value and the attachment id as the raw value. For example, a cell containing an attachment named "image.jpeg" will have "image.jpeg" as the formatted value and "attachment:ca432b2f-b8eb-431d-9fb5-cbe0342f9f03" as the raw value. </p> <p> Cells with format AUTO or cells without any format that are auto-detected as one of the formats above will contain the raw and formatted values as mentioned above, based on the auto-detected formats. If there is no auto-detected format, the raw and formatted values will be the same as the data in the cell. </p>',
    ),
  ),
  'formattedValue?': type(FormattedValueSchema).and(
    type('unknown').describe(
      '<p> The formatted value of the cell. This is the value that you see displayed in the cell in the UI. </p> <p> Note that the formatted value of a cell is always represented as a string irrespective of the data that is stored in the cell. For example, if a cell contains a date, the formatted value of the cell is the string representation of the formatted date being shown in the cell in the UI. See details in the rawValue field below for how cells of different formats will have different raw and formatted values. </p>',
    ),
  ),
  'formattedValues?': type(FormattedValuesListSchema).and(
    type('unknown').describe(
      ' A list of formatted values of the cell. This field is only returned when the cell is ROWSET format (aka multi-select or multi-record picklist). Values in the list are always represented as strings. The formattedValue field will be empty if this field is returned. ',
    ),
  ),
}).describe('An object that represents a single cell in a table.')

export type Cell = typeof CellSchema.infer

export const CellsSchema = type(CellSchema).array()

export type Cells = typeof CellsSchema.infer

export const TableRowSchema = type({
  rowId: type(RowIdSchema).and(type('unknown').describe('The id of the row in the table.')),
  cells: type(CellsSchema).and(
    type('unknown').describe(
      'A list of cells in the table row. The cells appear in the same order as the columns of the table. ',
    ),
  ),
}).describe('An object that contains attributes about a single row in a table')

export type TableRow = typeof TableRowSchema.infer

export const TableRowsSchema = type(TableRowSchema).array()

export type TableRows = typeof TableRowsSchema.infer

export const ListTableRowsResultSchema = type({
  columnIds: type(ResourceIdsSchema).and(
    type('unknown').describe(
      ' The list of columns in the table whose row data is returned in the result. ',
    ),
  ),
  rows: type(TableRowsSchema).and(
    type('unknown').describe(
      ' The list of rows in the table. Note that this result is paginated, so this list contains a maximum of 100 rows. ',
    ),
  ),
  'rowIdsNotFound?': type(RowIdListSchema).and(
    type('unknown').describe(
      ' The list of row ids included in the request that were not found in the table. ',
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
    ),
  ),
  workbookCursor: type(WorkbookCursorSchema).and(
    type('unknown').describe(
      ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
    ),
  ),
})

export type ListTableRowsResult = typeof ListTableRowsResultSchema.infer

export const TableNameSchema = type('string')

export type TableName = typeof TableNameSchema.infer

export const TableSchema = type({
  'tableId?': type(ResourceIdSchema).and(type('unknown').describe('The id of the table.')),
  'tableName?': type(TableNameSchema).and(type('unknown').describe('The name of the table.')),
}).describe('An object representing the properties of a table in a workbook.')

export type Table = typeof TableSchema.infer

export const TablesSchema = type(TableSchema).array()

export type Tables = typeof TablesSchema.infer

export const ListTablesResultSchema = type({
  tables: type(TablesSchema).and(type('unknown').describe(' The list of tables in the workbook. ')),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
    ),
  ),
  'workbookCursor?': type(WorkbookCursorSchema).and(
    type('unknown').describe(
      ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
    ),
  ),
})

export type ListTablesResult = typeof ListTablesResultSchema.infer

export const TagValueSchema = type('string')
  .and(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagsMapSchema = type({ '[string]': TagValueSchema }).describe(
  'A string to string map representing tags',
)

export type TagsMap = typeof TagsMapSchema.infer

export const ListTagsForResourceResultSchema = type({
  'tags?': type(TagsMapSchema).and(type('unknown').describe("The resource's tags.")),
})

export type ListTagsForResourceResult = typeof ListTagsForResourceResultSchema.infer

export const QueryTableRowsResultSchema = type({
  columnIds: type(ResourceIdsSchema).and(
    type('unknown').describe(
      ' The list of columns in the table whose row data is returned in the result. ',
    ),
  ),
  rows: type(TableRowsSchema).and(
    type('unknown').describe(' The list of rows in the table that match the query filter. '),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
    ),
  ),
  workbookCursor: type(WorkbookCursorSchema).and(
    type('unknown').describe(
      ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
    ),
  ),
})

export type QueryTableRowsResult = typeof QueryTableRowsResultSchema.infer

export const JobIdSchema = type('string')
  .and(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type JobId = typeof JobIdSchema.infer

export const StartTableDataImportJobResultSchema = type({
  jobId: type(JobIdSchema).and(
    type('unknown').describe(
      ' The id that is assigned to this import job. Future requests to find out the status of this import job need to send this id in the appropriate parameter in the request. ',
    ),
  ),
  jobStatus: type(TableDataImportJobStatusSchema).and(
    type('unknown').describe(
      ' The status of the import job immediately after submitting the request. ',
    ),
  ),
})

export type StartTableDataImportJobResult = typeof StartTableDataImportJobResultSchema.infer

export const TagResourceResultSchema = type({})

export type TagResourceResult = typeof TagResourceResultSchema.infer

export const UntagResourceResultSchema = type({})

export type UntagResourceResult = typeof UntagResourceResultSchema.infer

export const TagKeySchema = type('string')
  .and(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type TagKey = typeof TagKeySchema.infer

export const CreateRowDataListSchema = type(type(CreateRowDataSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type CreateRowDataList = typeof CreateRowDataListSchema.infer

export const ClientRequestTokenSchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type ClientRequestToken = typeof ClientRequestTokenSchema.infer

export const BatchCreateTableRowsRequestSchema = type({
  rowsToCreate: type(CreateRowDataListSchema).and(
    type('unknown').describe(
      '<p> The list of rows to create at the end of the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request and the cells to create for that row. You need to specify at least one item in this list. </p> <p> Note that if one of the column ids in any of the rows in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p> The request token for performing the batch create operation. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the operation again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
    ),
  ),
})

export type BatchCreateTableRowsRequest = typeof BatchCreateTableRowsRequestSchema.infer

export const BatchDeleteTableRowsRequestSchema = type({
  rowIds: type(RowIdListSchema).and(
    type('unknown').describe(
      '<p> The list of row ids to delete from the table. You need to specify at least one row id in this list. </p> <p> Note that if one of the row ids provided in the request does not exist in the table, then the request fails and no rows are deleted from the table. </p>',
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p> The request token for performing the delete action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
    ),
  ),
})

export type BatchDeleteTableRowsRequest = typeof BatchDeleteTableRowsRequestSchema.infer

export const UpdateRowDataListSchema = type(type(UpdateRowDataSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type UpdateRowDataList = typeof UpdateRowDataListSchema.infer

export const BatchUpdateTableRowsRequestSchema = type({
  rowsToUpdate: type(UpdateRowDataListSchema).and(
    type('unknown').describe(
      '<p> The list of rows to update in the table. Each item in this list needs to contain the row id to update along with the map of column id to cell values for each column in that row that needs to be updated. You need to specify at least one row in this list, and for each row, you need to specify at least one column to update. </p> <p> Note that if one of the row or column ids in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
    ),
  ),
})

export type BatchUpdateTableRowsRequest = typeof BatchUpdateTableRowsRequestSchema.infer

export const UpsertRowDataListSchema = type(UpsertRowDataSchema).array()

export type UpsertRowDataList = typeof UpsertRowDataListSchema.infer

export const BatchUpsertTableRowsRequestSchema = type({
  rowsToUpsert: type(UpsertRowDataListSchema).and(
    type('unknown').describe(
      '<p> The list of rows to upsert in the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request, a filter expression to find the rows to update for that element and the cell values to set for each column in the upserted rows. You need to specify at least one item in this list. </p> <p> Note that if one of the filter formulas in the request fails to evaluate because of an error or one of the column ids in any of the rows does not exist in the table, then the request fails and no updates are made to the table. </p>',
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
    ),
  ),
})

export type BatchUpsertTableRowsRequest = typeof BatchUpsertTableRowsRequestSchema.infer

export const DescribeTableDataImportJobRequestSchema = type({})

export type DescribeTableDataImportJobRequest = typeof DescribeTableDataImportJobRequestSchema.infer

export const VariableValueMapSchema = type({ '[string]': VariableValueSchema })

export type VariableValueMap = typeof VariableValueMapSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const GetScreenDataRequestSchema = type({
  workbookId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the workbook that contains the screen.'),
  ),
  appId: type(ResourceIdSchema).and(
    type('unknown').describe('The ID of the app that contains the screen.'),
  ),
  screenId: type(ResourceIdSchema).and(type('unknown').describe('The ID of the screen.')),
  'variables?': type(VariableValueMapSchema).and(
    type('unknown').describe(
      ' Variables are optional and are needed only if the screen requires them to render correctly. Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. ',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      "<p> The number of results to be returned on a single page. Specify a number between 1 and 100. The maximum value is 100. </p> <p> This parameter is optional. If you don't specify this parameter, the default page size is 100. </p>",
    ),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
    ),
  ),
})

export type GetScreenDataRequest = typeof GetScreenDataRequestSchema.infer

export const ImportSourceDataFormatSchema = type("'DELIMITED_TEXT'")

export type ImportSourceDataFormat = typeof ImportSourceDataFormatSchema.infer

export const InvokeScreenAutomationRequestSchema = type({
  'variables?': type(VariableValueMapSchema).and(
    type('unknown').describe(
      ' Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. Any variables defined in a screen are required to be passed in the call. ',
    ),
  ),
  'rowId?': type(RowIdSchema).and(
    type('unknown').describe(
      ' The row ID for the automation if the automation is defined inside a block with source or list. ',
    ),
  ),
  'clientRequestToken?': type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p> The request token for performing the automation action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will return the response of the previous call rather than performing the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
    ),
  ),
})

export type InvokeScreenAutomationRequest = typeof InvokeScreenAutomationRequestSchema.infer

export const ListTableColumnsRequestSchema = type({})

export type ListTableColumnsRequest = typeof ListTableColumnsRequestSchema.infer

export const ListTableRowsRequestSchema = type({
  'rowIds?': type(RowIdListSchema).and(
    type('unknown').describe(
      ' This parameter is optional. If one or more row ids are specified in this list, then only the specified row ids are returned in the result. If no row ids are specified here, then all the rows in the table are returned. ',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of rows to return in each page of the results.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
    ),
  ),
})

export type ListTableRowsRequest = typeof ListTableRowsRequestSchema.infer

export const ListTablesRequestSchema = type({})

export type ListTablesRequest = typeof ListTablesRequestSchema.infer

export const ResourceArnSchema = type('string')
  .and(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceArn = typeof ResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const QueryTableRowsRequestSchema = type({
  filterFormula: type(FilterSchema).and(
    type('unknown').describe(
      'An object that represents a filter formula along with the id of the context row under which the filter function needs to evaluate.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('The maximum number of rows to return in each page of the results.'),
  ),
  'nextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
    ),
  ),
})

export type QueryTableRowsRequest = typeof QueryTableRowsRequestSchema.infer

export const StartTableDataImportJobRequestSchema = type({
  dataSource: type(ImportDataSourceSchema).and(
    type('unknown').describe(
      ' The source of the data that is being imported. The size of source must be no larger than 100 MB. Source must have no more than 100,000 cells and no more than 1,000 rows. ',
    ),
  ),
  dataFormat: type(ImportSourceDataFormatSchema).and(
    type('unknown').describe(
      ' The format of the data that is being imported. Currently the only option supported is "DELIMITED_TEXT". ',
    ),
  ),
  importOptions: type(ImportOptionsSchema).and(
    type('unknown').describe(' The options for customizing this import request. '),
  ),
  clientRequestToken: type(ClientRequestTokenSchema).and(
    type('unknown').describe(
      '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
    ),
  ),
})

export type StartTableDataImportJobRequest = typeof StartTableDataImportJobRequestSchema.infer

export const TagKeysListSchema = type(type(TagKeySchema).array())
  .and(type('unknown[] <= 100'))
  .describe('A list of tag keys')

export type TagKeysList = typeof TagKeysListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagsMapSchema).and(
    type('unknown').describe('A list of tags to apply to the resource.'),
  ),
})

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({})

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const VariableNameSchema = type('string')
  .and(/^(?!\s*$).+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type VariableName = typeof VariableNameSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postWorkbooksWorkbookIdTablesTableIdRowsBatchcreateHandler = defineHandler({
  param: {
    '~standard': type({
      workbookId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      tableId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      rowsToCreate: type(type(CreateRowDataSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          '<p> The list of rows to create at the end of the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request and the cells to create for that row. You need to specify at least one item in this list. </p> <p> Note that if one of the column ids in any of the rows in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
        ),
      'clientRequestToken?': type('string')
        .and(/^(?!\s*$).+/)
        .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '<p> The request token for performing the batch create operation. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the operation again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        ),
    })['~standard'],
  },
  response: { '~standard': BatchCreateTableRowsResultSchema['~standard'] },
})

export const postWorkbooksWorkbookIdTablesTableIdRowsBatchdeleteHandler = defineHandler({
  param: {
    '~standard': type({
      workbookId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      tableId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      rowIds: type(type(RowIdSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          '<p> The list of row ids to delete from the table. You need to specify at least one row id in this list. </p> <p> Note that if one of the row ids provided in the request does not exist in the table, then the request fails and no rows are deleted from the table. </p>',
        ),
      'clientRequestToken?': type('string')
        .and(/^(?!\s*$).+/)
        .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '<p> The request token for performing the delete action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        ),
    })['~standard'],
  },
  response: { '~standard': BatchDeleteTableRowsResultSchema['~standard'] },
})

export const postWorkbooksWorkbookIdTablesTableIdRowsBatchupdateHandler = defineHandler({
  param: {
    '~standard': type({
      workbookId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      tableId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      rowsToUpdate: type(type(UpdateRowDataSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          '<p> The list of rows to update in the table. Each item in this list needs to contain the row id to update along with the map of column id to cell values for each column in that row that needs to be updated. You need to specify at least one row in this list, and for each row, you need to specify at least one column to update. </p> <p> Note that if one of the row or column ids in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
        ),
      'clientRequestToken?': type('string')
        .and(/^(?!\s*$).+/)
        .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        ),
    })['~standard'],
  },
  response: { '~standard': BatchUpdateTableRowsResultSchema['~standard'] },
})

export const postWorkbooksWorkbookIdTablesTableIdRowsBatchupsertHandler = defineHandler({
  param: {
    '~standard': type({
      workbookId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      tableId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      rowsToUpsert: type(UpsertRowDataSchema)
        .array()
        .describe(
          '<p> The list of rows to upsert in the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request, a filter expression to find the rows to update for that element and the cell values to set for each column in the upserted rows. You need to specify at least one item in this list. </p> <p> Note that if one of the filter formulas in the request fails to evaluate because of an error or one of the column ids in any of the rows does not exist in the table, then the request fails and no updates are made to the table. </p>',
        ),
      'clientRequestToken?': type('string')
        .and(/^(?!\s*$).+/)
        .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        ),
    })['~standard'],
  },
  response: { '~standard': BatchUpsertTableRowsResultSchema['~standard'] },
})

export const getWorkbooksWorkbookIdTablesTableIdImportJobIdHandler = defineHandler({
  param: {
    '~standard': type({
      workbookId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      tableId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      jobId: type('string')
        .and(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': DescribeTableDataImportJobResultSchema['~standard'] },
})

export const postWorkbooksWorkbookIdAppsAppIdScreensScreenIdAutomationsAutomationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        workbookId: type('string')
          .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        appId: type('string')
          .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        screenId: type('string')
          .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        automationId: type('string')
          .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      })['~standard'],
    },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      })['~standard'],
    },
    json: {
      '~standard': type({
        'variables?': type({ '[string]': VariableValueSchema }).describe(
          ' Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. Any variables defined in a screen are required to be passed in the call. ',
        ),
        'rowId?': type('string')
          .and(
            /row:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/,
          )
          .narrow((data, ctx) => [...data].length === 77 || ctx.mustBe('exactly 77 characters'))
          .describe(
            ' The row ID for the automation if the automation is defined inside a block with source or list. ',
          ),
        'clientRequestToken?': type('string')
          .and(/^(?!\s*$).+/)
          .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            '<p> The request token for performing the automation action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will return the response of the previous call rather than performing the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
          ),
      })['~standard'],
    },
    response: { '~standard': InvokeScreenAutomationResultSchema['~standard'] },
  })

export const getWorkbooksWorkbookIdTablesTableIdColumnsHandler = defineHandler({
  param: {
    '~standard': type({
      workbookId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      tableId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nextToken?': type('string')
        .and(/^(?!\s*$).+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTableColumnsResultSchema['~standard'] },
})

export const postWorkbooksWorkbookIdTablesTableIdRowsListHandler = defineHandler({
  param: {
    '~standard': type({
      workbookId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      tableId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'rowIds?': type(type(RowIdSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          ' This parameter is optional. If one or more row ids are specified in this list, then only the specified row ids are returned in the result. If no row ids are specified here, then all the rows in the table are returned. ',
        ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of rows to return in each page of the results.',
      ),
      'nextToken?': type('string')
        .and(/^(?!\s*$).+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
        ),
    })['~standard'],
  },
  response: { '~standard': ListTableRowsResultSchema['~standard'] },
})

export const getWorkbooksWorkbookIdTablesHandler = defineHandler({
  param: {
    '~standard': type({
      workbookId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'nextToken?': type('string')
        .and(/^(?!\s*$).+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTablesResultSchema['~standard'] },
})

export const postWorkbooksWorkbookIdTablesTableIdRowsQueryHandler = defineHandler({
  param: {
    '~standard': type({
      workbookId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      tableId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      filterFormula: type({
        'formula?': type(FormulaSchema).and(
          type('unknown').describe(
            ' A formula representing a filter function that returns zero or more matching rows from a table. Valid formulas in this field return a list of rows from a table. The most common ways of writing a formula to return a list of rows are to use the FindRow() or Filter() functions. Any other formula that returns zero or more rows is also acceptable. For example, you can use a formula that points to a cell that contains a filter function. ',
          ),
        ),
        'contextRowId?': type(RowIdSchema).and(
          type('unknown').describe(
            ' The optional contextRowId attribute can be used to specify the row id of the context row if the filter formula contains unqualified references to table columns and needs a context row to evaluate them successfully. ',
          ),
        ),
      }).describe(
        ' An object that represents a filter formula along with the id of the context row under which the filter function needs to evaluate. ',
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        'The maximum number of rows to return in each page of the results.',
      ),
      'nextToken?': type('string')
        .and(/^(?!\s*$).+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
        ),
    })['~standard'],
  },
  response: { '~standard': QueryTableRowsResultSchema['~standard'] },
})

export const postWorkbooksWorkbookIdTablesTableIdImportHandler = defineHandler({
  param: {
    '~standard': type({
      workbookId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      tableId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      dataSource: type({
        'dataSourceConfig?': type(ImportDataSourceConfigSchema).and(
          type('unknown').describe(
            'The configuration parameters for the data source of the import',
          ),
        ),
      }).describe(
        'An object that has details about the source of the data that was submitted for import.',
      ),
      dataFormat: type("'DELIMITED_TEXT'").describe(
        ' The format of the data that is being imported. Currently the only option supported is "DELIMITED_TEXT". ',
      ),
      importOptions: type({
        'destinationOptions?': type(DestinationOptionsSchema).and(
          type('unknown').describe('Options relating to the destination of the import request.'),
        ),
        'delimitedTextOptions?': type(DelimitedTextImportOptionsSchema).and(
          type('unknown').describe(
            'Options relating to parsing delimited text. Required if dataFormat is DELIMITED_TEXT.',
          ),
        ),
      }).describe(
        'An object that contains the options specified by the sumitter of the import request.',
      ),
      clientRequestToken: type('string')
        .and(/^(?!\s*$).+/)
        .narrow((data, ctx) => [...data].length >= 32 || ctx.mustBe('at least 32 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        ),
    })['~standard'],
  },
  response: { '~standard': StartTableDataImportJobResultSchema['~standard'] },
})

export const postScreendataHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      workbookId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the workbook that contains the screen.'),
      appId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the app that contains the screen.'),
      screenId: type('string')
        .and(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the screen.'),
      'variables?': type({ '[string]': VariableValueSchema }).describe(
        ' Variables are optional and are needed only if the screen requires them to render correctly. Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. ',
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
        "<p> The number of results to be returned on a single page. Specify a number between 1 and 100. The maximum value is 100. </p> <p> This parameter is optional. If you don't specify this parameter, the default page size is 100. </p>",
      ),
      'nextToken?': type('string')
        .and(/^(?!\s*$).+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe(
          '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
        ),
    })['~standard'],
  },
  response: { '~standard': GetScreenDataResultSchema['~standard'] },
})

export const getTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListTagsForResourceResultSchema['~standard'] },
})

export const postTagsResourceArnHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      tags: type({ '[string]': TagValueSchema }).describe(
        'A string to string map representing tags',
      ),
    })['~standard'],
  },
  response: { '~standard': TagResourceResultSchema['~standard'] },
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: {
    '~standard': type({
      resourceArn: type('string')
        .and(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      tagKeys: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(TagKeySchema).array()).and(type('unknown[] <= 100')),
        )
        .describe('A list of tag keys'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  response: { '~standard': UntagResourceResultSchema['~standard'] },
})
