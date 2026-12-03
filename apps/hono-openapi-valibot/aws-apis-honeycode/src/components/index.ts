import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const WorkbookCursorSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.metadata({ ref: 'WorkbookCursor' }),
)

export type WorkbookCursor = v.InferOutput<typeof WorkbookCursorSchema>

export const RowIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /row:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/,
    ),
    v.codePoints(77),
  ),
  v.metadata({ ref: 'RowId' }),
)

export type RowId = v.InferOutput<typeof RowIdSchema>

export const CreatedRowsMapSchema = v.pipe(
  v.record(v.string(), RowIdSchema),
  v.metadata({ ref: 'CreatedRowsMap' }),
)

export type CreatedRowsMap = v.InferOutput<typeof CreatedRowsMapSchema>

export const BatchItemIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'BatchItemId' }),
)

export type BatchItemId = v.InferOutput<typeof BatchItemIdSchema>

export const BatchErrorMessageSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/)),
  v.metadata({ ref: 'BatchErrorMessage' }),
)

export type BatchErrorMessage = v.InferOutput<typeof BatchErrorMessageSchema>

export const FailedBatchItemSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.intersect([
        BatchItemIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The id of the batch item that failed. This is the batch item id for the BatchCreateTableRows and BatchUpsertTableRows operations and the row id for the BatchUpdateTableRows and BatchDeleteTableRows operations. ',
          ),
        ),
      ]),
      errorMessage: v.intersect([
        BatchErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(' The error message that indicates why the batch item failed. '),
        ),
      ]),
    }),
    v.description(
      ' A single item in a batch that failed to perform the intended action because of an error preventing it from succeeding. ',
    ),
  ),
  v.metadata({ ref: 'FailedBatchItem' }),
)

export type FailedBatchItem = v.InferOutput<typeof FailedBatchItemSchema>

export const FailedBatchItemsSchema = v.pipe(
  v.pipe(v.array(FailedBatchItemSchema), v.minLength(0), v.maxLength(100)),
  v.metadata({ ref: 'FailedBatchItems' }),
)

export type FailedBatchItems = v.InferOutput<typeof FailedBatchItemsSchema>

export const BatchCreateTableRowsResultSchema = v.pipe(
  v.object({
    workbookCursor: v.intersect([
      WorkbookCursorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated workbook cursor after adding the new rows at the end of the table.',
        ),
      ),
    ]),
    createdRows: v.intersect([
      CreatedRowsMapSchema,
      v.pipe(
        v.any(),
        v.description('The map of batch item id to the row id that was created for that item.'),
      ),
    ]),
    failedBatchItems: v.optional(
      v.intersect([
        FailedBatchItemsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of batch items in the request that could not be added to the table. Each element in this list contains one item from the request that could not be added to the table along with the reason why that item could not be added. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchCreateTableRowsResult' }),
)

export type BatchCreateTableRowsResult = v.InferOutput<typeof BatchCreateTableRowsResultSchema>

export const FactSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(8192)),
  v.metadata({ ref: 'Fact' }),
)

export type Fact = v.InferOutput<typeof FactSchema>

export const FactListSchema = v.pipe(
  v.pipe(v.array(FactSchema), v.minLength(0), v.maxLength(220)),
  v.metadata({ ref: 'FactList' }),
)

export type FactList = v.InferOutput<typeof FactListSchema>

export const CellInputSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        fact: v.intersect([
          FactSchema,
          v.pipe(
            v.any(),
            v.description(
              ' Fact represents the data that is entered into a cell. This data can be free text or a formula. Formulas need to start with the equals (=) sign. ',
            ),
          ),
        ]),
        facts: v.intersect([
          FactListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A list representing the values that are entered into a ROWSET cell. Facts list can have either only values or rowIDs, and rowIDs should from the same table. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p> CellInput object contains the data needed to create or update cells in a table. </p> <note> <p> CellInput object has only a facts field or a fact field, but not both. A 400 bad request will be thrown if both fact and facts field are present. </p> </note>',
    ),
  ),
  v.metadata({ ref: 'CellInput' }),
)

export type CellInput = v.InferOutput<typeof CellInputSchema>

export const RowDataInputSchema = v.pipe(
  v.record(v.string(), CellInputSchema),
  v.metadata({ ref: 'RowDataInput' }),
)

export type RowDataInput = v.InferOutput<typeof RowDataInputSchema>

export const CreateRowDataSchema = v.pipe(
  v.pipe(
    v.object({
      batchItemId: v.intersect([
        BatchItemIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An external identifier that represents the single row that is being created as part of the BatchCreateTableRows request. This can be any string that you can use to identify the row in the request. The BatchCreateTableRows API puts the batch item id in the results to allow you to link data in the request to data in the results. ',
          ),
        ),
      ]),
      cellsToCreate: v.intersect([
        RowDataInputSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A map representing the cells to create in the new row. The key is the column id of the cell and the value is the CellInput object that represents the data to set in that cell. ',
          ),
        ),
      ]),
    }),
    v.description(
      ' Data needed to create a single row in a table as part of the BatchCreateTableRows request. ',
    ),
  ),
  v.metadata({ ref: 'CreateRowData' }),
)

export type CreateRowData = v.InferOutput<typeof CreateRowDataSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServerException' }),
)

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const RequestTimeoutExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RequestTimeoutException' }),
)

export type RequestTimeoutException = v.InferOutput<typeof RequestTimeoutExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceQuotaExceededException' }),
)

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const ServiceUnavailableExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ServiceUnavailableException' }),
)

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const ThrottlingExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ThrottlingException' }))

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ValidationException' }))

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const BatchDeleteTableRowsResultSchema = v.pipe(
  v.object({
    workbookCursor: v.intersect([
      WorkbookCursorSchema,
      v.pipe(
        v.any(),
        v.description('The updated workbook cursor after deleting the rows from the table.'),
      ),
    ]),
    failedBatchItems: v.optional(
      v.intersect([
        FailedBatchItemsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of row ids in the request that could not be deleted from the table. Each element in this list contains one row id from the request that could not be deleted along with the reason why that item could not be deleted. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchDeleteTableRowsResult' }),
)

export type BatchDeleteTableRowsResult = v.InferOutput<typeof BatchDeleteTableRowsResultSchema>

export const BatchUpdateTableRowsResultSchema = v.pipe(
  v.object({
    workbookCursor: v.intersect([
      WorkbookCursorSchema,
      v.pipe(
        v.any(),
        v.description(
          'The updated workbook cursor after adding the new rows at the end of the table.',
        ),
      ),
    ]),
    failedBatchItems: v.optional(
      v.intersect([
        FailedBatchItemsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of batch items in the request that could not be updated in the table. Each element in this list contains one item from the request that could not be updated in the table along with the reason why that item could not be updated. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchUpdateTableRowsResult' }),
)

export type BatchUpdateTableRowsResult = v.InferOutput<typeof BatchUpdateTableRowsResultSchema>

export const UpdateRowDataSchema = v.pipe(
  v.pipe(
    v.object({
      rowId: v.intersect([
        RowIdSchema,
        v.pipe(v.any(), v.description(' The id of the row that needs to be updated. ')),
      ]),
      cellsToUpdate: v.intersect([
        RowDataInputSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A map representing the cells to update in the given row. The key is the column id of the cell and the value is the CellInput object that represents the data to set in that cell. ',
          ),
        ),
      ]),
    }),
    v.description(
      ' Data needed to create a single row in a table as part of the BatchCreateTableRows request. ',
    ),
  ),
  v.metadata({ ref: 'UpdateRowData' }),
)

export type UpdateRowData = v.InferOutput<typeof UpdateRowDataSchema>

export const RowIdListSchema = v.pipe(
  v.pipe(v.array(RowIdSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'RowIdList' }),
)

export type RowIdList = v.InferOutput<typeof RowIdListSchema>

export const UpsertActionSchema = v.pipe(
  v.picklist(['UPDATED', 'APPENDED']),
  v.metadata({ ref: 'UpsertAction' }),
)

export type UpsertAction = v.InferOutput<typeof UpsertActionSchema>

export const UpsertRowsResultSchema = v.pipe(
  v.pipe(
    v.object({
      rowIds: v.intersect([
        RowIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of row ids that were changed as part of an upsert row operation. If the upsert resulted in an update, this list could potentially contain multiple rows that matched the filter and hence got updated. If the upsert resulted in an append, this list would only have the single row that was appended. ',
          ),
        ),
      ]),
      upsertAction: v.intersect([
        UpsertActionSchema,
        v.pipe(v.any(), v.description(' The result of the upsert action. ')),
      ]),
    }),
    v.description(' An object that represents the result of a single upsert row request. '),
  ),
  v.metadata({ ref: 'UpsertRowsResult' }),
)

export type UpsertRowsResult = v.InferOutput<typeof UpsertRowsResultSchema>

export const UpsertRowsResultMapSchema = v.pipe(
  v.record(v.string(), UpsertRowsResultSchema),
  v.metadata({ ref: 'UpsertRowsResultMap' }),
)

export type UpsertRowsResultMap = v.InferOutput<typeof UpsertRowsResultMapSchema>

export const BatchUpsertTableRowsResultSchema = v.pipe(
  v.object({
    rows: v.intersect([
      UpsertRowsResultMapSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A map with the batch item id as the key and the result of the upsert operation as the value. The result of the upsert operation specifies whether existing rows were updated or a new row was appended, along with the list of row ids that were affected. ',
        ),
      ),
    ]),
    workbookCursor: v.intersect([
      WorkbookCursorSchema,
      v.pipe(
        v.any(),
        v.description('The updated workbook cursor after updating or appending rows in the table.'),
      ),
    ]),
    failedBatchItems: v.optional(
      v.intersect([
        FailedBatchItemsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of batch items in the request that could not be updated or appended in the table. Each element in this list contains one item from the request that could not be updated in the table along with the reason why that item could not be updated or appended. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchUpsertTableRowsResult' }),
)

export type BatchUpsertTableRowsResult = v.InferOutput<typeof BatchUpsertTableRowsResultSchema>

export const FormulaSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^=.*/), v.minCodePoints(0), v.maxCodePoints(8192)),
  v.metadata({ ref: 'Formula' }),
)

export type Formula = v.InferOutput<typeof FormulaSchema>

export const FilterSchema = v.pipe(
  v.pipe(
    v.object({
      formula: v.intersect([
        FormulaSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A formula representing a filter function that returns zero or more matching rows from a table. Valid formulas in this field return a list of rows from a table. The most common ways of writing a formula to return a list of rows are to use the FindRow() or Filter() functions. Any other formula that returns zero or more rows is also acceptable. For example, you can use a formula that points to a cell that contains a filter function. ',
          ),
        ),
      ]),
      contextRowId: v.optional(
        v.intersect([
          RowIdSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The optional contextRowId attribute can be used to specify the row id of the context row if the filter formula contains unqualified references to table columns and needs a context row to evaluate them successfully. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      ' An object that represents a filter formula along with the id of the context row under which the filter function needs to evaluate. ',
    ),
  ),
  v.metadata({ ref: 'Filter' }),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const UpsertRowDataSchema = v.pipe(
  v.pipe(
    v.object({
      batchItemId: v.intersect([
        BatchItemIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An external identifier that represents a single item in the request that is being upserted as part of the BatchUpsertTableRows request. This can be any string that you can use to identify the item in the request. The BatchUpsertTableRows API puts the batch item id in the results to allow you to link data in the request to data in the results. ',
          ),
        ),
      ]),
      filter: v.intersect([
        FilterSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> The filter formula to use to find existing matching rows to update. The formula needs to return zero or more rows. If the formula returns 0 rows, then a new row will be appended in the target table. If the formula returns one or more rows, then the returned rows will be updated. </p> <p> Note that the filter formula needs to return rows from the target table for the upsert operation to succeed. If the filter formula has a syntax error or it doesn't evaluate to zero or more rows in the target table for any one item in the input list, then the entire BatchUpsertTableRows request fails and no updates are made to the table. </p>",
          ),
        ),
      ]),
      cellsToUpdate: v.intersect([
        RowDataInputSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A map representing the cells to update for the matching rows or an appended row. The key is the column id of the cell and the value is the CellInput object that represents the data to set in that cell. ',
          ),
        ),
      ]),
    }),
    v.description(
      ' Data needed to upsert rows in a table as part of a single item in the BatchUpsertTableRows request. ',
    ),
  ),
  v.metadata({ ref: 'UpsertRowData' }),
)

export type UpsertRowData = v.InferOutput<typeof UpsertRowDataSchema>

export const TableDataImportJobStatusSchema = v.pipe(
  v.picklist(['SUBMITTED', 'IN_PROGRESS', 'COMPLETED', 'FAILED']),
  v.metadata({ ref: 'TableDataImportJobStatus' }),
)

export type TableDataImportJobStatus = v.InferOutput<typeof TableDataImportJobStatusSchema>

export const TableDataImportJobMessageSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'TableDataImportJobMessage' }),
)

export type TableDataImportJobMessage = v.InferOutput<typeof TableDataImportJobMessageSchema>

export const EmailSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/),
    v.minCodePoints(3),
    v.maxCodePoints(254),
  ),
  v.metadata({ ref: 'Email' }),
)

export type Email = v.InferOutput<typeof EmailSchema>

export const AwsUserArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
  v.metadata({ ref: 'AwsUserArn' }),
)

export type AwsUserArn = v.InferOutput<typeof AwsUserArnSchema>

export const ImportJobSubmitterSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.intersect([
          EmailSchema,
          v.pipe(
            v.any(),
            v.description('The email id of the submitter of the import job, if available.'),
          ),
        ]),
        userArn: v.intersect([
          AwsUserArnSchema,
          v.pipe(
            v.any(),
            v.description('The AWS user ARN of the submitter of the import job, if available.'),
          ),
        ]),
      }),
    ),
    v.description('An object that contains the attributes of the submitter of the import job.'),
  ),
  v.metadata({ ref: 'ImportJobSubmitter' }),
)

export type ImportJobSubmitter = v.InferOutput<typeof ImportJobSubmitterSchema>

export const TimestampInMillisSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'TimestampInMillis' }),
)

export type TimestampInMillis = v.InferOutput<typeof TimestampInMillisSchema>

export const SourceDataColumnIndexSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'SourceDataColumnIndex' }),
)

export type SourceDataColumnIndex = v.InferOutput<typeof SourceDataColumnIndexSchema>

export const SourceDataColumnPropertiesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnIndex: v.intersect([
          SourceDataColumnIndexSchema,
          v.pipe(v.any(), v.description('The index of the column in the input file.')),
        ]),
      }),
    ),
    v.description(
      'An object that contains the properties for importing data to a specific column in a table.',
    ),
  ),
  v.metadata({ ref: 'SourceDataColumnProperties' }),
)

export type SourceDataColumnProperties = v.InferOutput<typeof SourceDataColumnPropertiesSchema>

export const ImportColumnMapSchema = v.pipe(
  v.record(v.string(), SourceDataColumnPropertiesSchema),
  v.metadata({ ref: 'ImportColumnMap' }),
)

export type ImportColumnMap = v.InferOutput<typeof ImportColumnMapSchema>

export const DestinationOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        columnMap: v.intersect([
          ImportColumnMapSchema,
          v.pipe(
            v.any(),
            v.description('A map of the column id to the import properties for each column.'),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains the options relating to the destination of the import request.',
    ),
  ),
  v.metadata({ ref: 'DestinationOptions' }),
)

export type DestinationOptions = v.InferOutput<typeof DestinationOptionsSchema>

export const DelimitedTextDelimiterSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]?$/), v.codePoints(1)),
  v.metadata({ ref: 'DelimitedTextDelimiter' }),
)

export type DelimitedTextDelimiter = v.InferOutput<typeof DelimitedTextDelimiterSchema>

export const HasHeaderRowSchema = v.pipe(v.boolean(), v.metadata({ ref: 'HasHeaderRow' }))

export type HasHeaderRow = v.InferOutput<typeof HasHeaderRowSchema>

export const IgnoreEmptyRowsSchema = v.pipe(v.boolean(), v.metadata({ ref: 'IgnoreEmptyRows' }))

export type IgnoreEmptyRows = v.InferOutput<typeof IgnoreEmptyRowsSchema>

export const ImportDataCharacterEncodingSchema = v.pipe(
  v.picklist(['UTF-8', 'US-ASCII', 'ISO-8859-1', 'UTF-16BE', 'UTF-16LE', 'UTF-16']),
  v.metadata({ ref: 'ImportDataCharacterEncoding' }),
)

export type ImportDataCharacterEncoding = v.InferOutput<typeof ImportDataCharacterEncodingSchema>

export const DelimitedTextImportOptionsSchema = v.pipe(
  v.pipe(
    v.object({
      delimiter: v.intersect([
        DelimitedTextDelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            'The delimiter to use for separating columns in a single row of the input.',
          ),
        ),
      ]),
      hasHeaderRow: v.optional(
        v.intersect([
          HasHeaderRowSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether the input file has a header row at the top containing the column names.',
            ),
          ),
        ]),
      ),
      ignoreEmptyRows: v.optional(
        v.intersect([
          IgnoreEmptyRowsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A parameter to indicate whether empty rows should be ignored or be included in the import.',
            ),
          ),
        ]),
      ),
      dataCharacterEncoding: v.optional(
        v.intersect([
          ImportDataCharacterEncodingSchema,
          v.pipe(v.any(), v.description('The encoding of the data in the input file.')),
        ]),
      ),
    }),
    v.description(
      ' An object that contains the options relating to parsing delimited text as part of an import request. ',
    ),
  ),
  v.metadata({ ref: 'DelimitedTextImportOptions' }),
)

export type DelimitedTextImportOptions = v.InferOutput<typeof DelimitedTextImportOptionsSchema>

export const ImportOptionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destinationOptions: v.intersect([
          DestinationOptionsSchema,
          v.pipe(
            v.any(),
            v.description('Options relating to the destination of the import request.'),
          ),
        ]),
        delimitedTextOptions: v.intersect([
          DelimitedTextImportOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Options relating to parsing delimited text. Required if dataFormat is DELIMITED_TEXT.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains the options specified by the sumitter of the import request.',
    ),
  ),
  v.metadata({ ref: 'ImportOptions' }),
)

export type ImportOptions = v.InferOutput<typeof ImportOptionsSchema>

export const SecureURLSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^https:\/\/[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(8000),
  ),
  v.metadata({ ref: 'SecureURL' }),
)

export type SecureURL = v.InferOutput<typeof SecureURLSchema>

export const ImportDataSourceConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        dataSourceUrl: v.intersect([
          SecureURLSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The URL from which source data will be downloaded for the import request. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      ' An object that contains the configuration parameters for the data source of an import request. ',
    ),
  ),
  v.metadata({ ref: 'ImportDataSourceConfig' }),
)

export type ImportDataSourceConfig = v.InferOutput<typeof ImportDataSourceConfigSchema>

export const ImportDataSourceSchema = v.pipe(
  v.pipe(
    v.object({
      dataSourceConfig: v.intersect([
        ImportDataSourceConfigSchema,
        v.pipe(
          v.any(),
          v.description('The configuration parameters for the data source of the import'),
        ),
      ]),
    }),
    v.description(
      'An object that has details about the source of the data that was submitted for import.',
    ),
  ),
  v.metadata({ ref: 'ImportDataSource' }),
)

export type ImportDataSource = v.InferOutput<typeof ImportDataSourceSchema>

export const TableDataImportJobMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      submitter: v.intersect([
        ImportJobSubmitterSchema,
        v.pipe(v.any(), v.description('Details about the submitter of the import request.')),
      ]),
      submitTime: v.intersect([
        TimestampInMillisSchema,
        v.pipe(v.any(), v.description('The timestamp when the job was submitted for import.')),
      ]),
      importOptions: v.intersect([
        ImportOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The options that was specified at the time of submitting the import request.',
          ),
        ),
      ]),
      dataSource: v.intersect([
        ImportDataSourceSchema,
        v.pipe(v.any(), v.description('The source of the data that was submitted for import.')),
      ]),
    }),
    v.description('The metadata associated with the table data import job that was submitted.'),
  ),
  v.metadata({ ref: 'TableDataImportJobMetadata' }),
)

export type TableDataImportJobMetadata = v.InferOutput<typeof TableDataImportJobMetadataSchema>

export const ErrorCodeSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'ErrorCode' }),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const DescribeTableDataImportJobResultSchema = v.pipe(
  v.object({
    jobStatus: v.intersect([
      TableDataImportJobStatusSchema,
      v.pipe(v.any(), v.description(' The current status of the import job. ')),
    ]),
    message: v.intersect([
      TableDataImportJobMessageSchema,
      v.pipe(
        v.any(),
        v.description(
          ' A message providing more details about the current status of the import job. ',
        ),
      ),
    ]),
    jobMetadata: v.intersect([
      TableDataImportJobMetadataSchema,
      v.pipe(v.any(), v.description(' The metadata about the job that was submitted for import. ')),
    ]),
    errorCode: v.optional(
      v.intersect([
        ErrorCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            ' If job status is failed, error code to understand reason for the failure. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DescribeTableDataImportJobResult' }),
)

export type DescribeTableDataImportJobResult = v.InferOutput<
  typeof DescribeTableDataImportJobResultSchema
>

export const NameSchema = v.pipe(v.string(), v.metadata({ ref: 'Name' }))

export type Name = v.InferOutput<typeof NameSchema>

export const FormatSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'Format' }),
)

export type Format = v.InferOutput<typeof FormatSchema>

export const ColumnMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.intersect([NameSchema, v.pipe(v.any(), v.description('The name of the column.'))]),
      format: v.intersect([
        FormatSchema,
        v.pipe(v.any(), v.description('The format of the column.')),
      ]),
    }),
    v.description('Metadata for column in the table.'),
  ),
  v.metadata({ ref: 'ColumnMetadata' }),
)

export type ColumnMetadata = v.InferOutput<typeof ColumnMetadataSchema>

export const ResultHeaderSchema = v.pipe(
  v.array(ColumnMetadataSchema),
  v.metadata({ ref: 'ResultHeader' }),
)

export type ResultHeader = v.InferOutput<typeof ResultHeaderSchema>

export const RawValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(32767)),
  v.metadata({ ref: 'RawValue' }),
)

export type RawValue = v.InferOutput<typeof RawValueSchema>

export const FormattedValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(0), v.maxCodePoints(8192)),
  v.metadata({ ref: 'FormattedValue' }),
)

export type FormattedValue = v.InferOutput<typeof FormattedValueSchema>

export const DataItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        overrideFormat: v.intersect([
          FormatSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The overrideFormat is optional and is specified only if a particular row of data has a different format for the data than the default format defined on the screen or the table. ',
            ),
          ),
        ]),
        rawValue: v.intersect([
          RawValueSchema,
          v.pipe(v.any(), v.description('The raw value of the data. e.g. jsmith@example.com')),
        ]),
        formattedValue: v.intersect([
          FormattedValueSchema,
          v.pipe(v.any(), v.description('The formatted value of the data. e.g. John Smith.')),
        ]),
      }),
    ),
    v.description('The data in a particular data cell defined on the screen.'),
  ),
  v.metadata({ ref: 'DataItem' }),
)

export type DataItem = v.InferOutput<typeof DataItemSchema>

export const DataItemsSchema = v.pipe(v.array(DataItemSchema), v.metadata({ ref: 'DataItems' }))

export type DataItems = v.InferOutput<typeof DataItemsSchema>

export const ResultRowSchema = v.pipe(
  v.pipe(
    v.object({
      rowId: v.optional(
        v.intersect([RowIdSchema, v.pipe(v.any(), v.description('The ID for a particular row.'))]),
      ),
      dataItems: v.intersect([
        DataItemsSchema,
        v.pipe(v.any(), v.description('List of all the data cells in a row.')),
      ]),
    }),
    v.description('A single row in the ResultSet.'),
  ),
  v.metadata({ ref: 'ResultRow' }),
)

export type ResultRow = v.InferOutput<typeof ResultRowSchema>

export const ResultRowsSchema = v.pipe(v.array(ResultRowSchema), v.metadata({ ref: 'ResultRows' }))

export type ResultRows = v.InferOutput<typeof ResultRowsSchema>

export const ResultSetSchema = v.pipe(
  v.pipe(
    v.object({
      headers: v.intersect([
        ResultHeaderSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> List of headers for all the data cells in the block. The header identifies the name and default format of the data cell. Data cells appear in the same order in all rows as defined in the header. The names and formats are not repeated in the rows. If a particular row does not have a value for a data cell, a blank value is used. </p> <p> For example, a task list that displays the task name, due date and assigned person might have headers [ { "name": "Task Name"}, {"name": "Due Date", "format": "DATE"}, {"name": "Assigned", "format": "CONTACT"} ]. Every row in the result will have the task name as the first item, due date as the second item and assigned person as the third item. If a particular task does not have a due date, that row will still have a blank value in the second element and the assigned person will still be in the third element. </p>',
          ),
        ),
      ]),
      rows: v.intersect([
        ResultRowsSchema,
        v.pipe(
          v.any(),
          v.description(
            ' List of rows returned by the request. Each row has a row Id and a list of data cells in that row. The data cells will be present in the same order as they are defined in the header. ',
          ),
        ),
      ]),
    }),
    v.description(
      ' ResultSet contains the results of the request for a single block or list defined on the screen. ',
    ),
  ),
  v.metadata({ ref: 'ResultSet' }),
)

export type ResultSet = v.InferOutput<typeof ResultSetSchema>

export const ResultSetMapSchema = v.pipe(
  v.record(v.string(), ResultSetSchema),
  v.metadata({ ref: 'ResultSetMap' }),
)

export type ResultSetMap = v.InferOutput<typeof ResultSetMapSchema>

export const PaginationTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(1024)),
  v.metadata({ ref: 'PaginationToken' }),
)

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const GetScreenDataResultSchema = v.pipe(
  v.object({
    results: v.intersect([
      ResultSetMapSchema,
      v.pipe(v.any(), v.description('A map of all the rows on the screen keyed by block name.')),
    ]),
    workbookCursor: v.intersect([
      WorkbookCursorSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates the cursor of the workbook at which the data returned by this workbook is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
        ),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the query has been loaded. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetScreenDataResult' }),
)

export type GetScreenDataResult = v.InferOutput<typeof GetScreenDataResultSchema>

export const VariableValueSchema = v.pipe(
  v.pipe(
    v.object({
      rawValue: v.intersect([
        RawValueSchema,
        v.pipe(v.any(), v.description('Raw value of the variable.')),
      ]),
    }),
    v.description(
      'The input variables to the app to be used by the InvokeScreenAutomation action request.',
    ),
  ),
  v.metadata({ ref: 'VariableValue' }),
)

export type VariableValue = v.InferOutput<typeof VariableValueSchema>

export const InvokeScreenAutomationResultSchema = v.pipe(
  v.object({
    workbookCursor: v.intersect([
      WorkbookCursorSchema,
      v.pipe(
        v.any(),
        v.description('The updated workbook cursor after performing the automation action.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'InvokeScreenAutomationResult' }),
)

export type InvokeScreenAutomationResult = v.InferOutput<typeof InvokeScreenAutomationResultSchema>

export const AutomationExecutionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AutomationExecutionException' }),
)

export type AutomationExecutionException = v.InferOutput<typeof AutomationExecutionExceptionSchema>

export const AutomationExecutionTimeoutExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AutomationExecutionTimeoutException' }),
)

export type AutomationExecutionTimeoutException = v.InferOutput<
  typeof AutomationExecutionTimeoutExceptionSchema
>

export const ResourceIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/),
    v.codePoints(36),
  ),
  v.metadata({ ref: 'ResourceId' }),
)

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const TableColumnNameSchema = v.pipe(v.string(), v.metadata({ ref: 'TableColumnName' }))

export type TableColumnName = v.InferOutput<typeof TableColumnNameSchema>

export const TableColumnSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tableColumnId: v.intersect([
          ResourceIdSchema,
          v.pipe(v.any(), v.description('The id of the column in the table.')),
        ]),
        tableColumnName: v.intersect([
          TableColumnNameSchema,
          v.pipe(v.any(), v.description('The name of the column in the table.')),
        ]),
        format: v.intersect([
          FormatSchema,
          v.pipe(
            v.any(),
            v.description(
              " The column level format that is applied in the table. An empty value in this field means that the column format is the default value 'AUTO'. ",
            ),
          ),
        ]),
      }),
    ),
    v.description('An object that contains attributes about a single column in a table'),
  ),
  v.metadata({ ref: 'TableColumn' }),
)

export type TableColumn = v.InferOutput<typeof TableColumnSchema>

export const TableColumnsSchema = v.pipe(
  v.array(TableColumnSchema),
  v.metadata({ ref: 'TableColumns' }),
)

export type TableColumns = v.InferOutput<typeof TableColumnsSchema>

export const ListTableColumnsResultSchema = v.pipe(
  v.object({
    tableColumns: v.intersect([
      TableColumnsSchema,
      v.pipe(v.any(), v.description(' The list of columns in the table. ')),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
          ),
        ),
      ]),
    ),
    workbookCursor: v.optional(
      v.intersect([
        WorkbookCursorSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTableColumnsResult' }),
)

export type ListTableColumnsResult = v.InferOutput<typeof ListTableColumnsResultSchema>

export const ResourceIdsSchema = v.pipe(
  v.pipe(v.array(ResourceIdSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'ResourceIds' }),
)

export type ResourceIds = v.InferOutput<typeof ResourceIdsSchema>

export const FormattedValuesListSchema = v.pipe(
  v.pipe(v.array(FormattedValueSchema), v.minLength(0), v.maxLength(220)),
  v.metadata({ ref: 'FormattedValuesList' }),
)

export type FormattedValuesList = v.InferOutput<typeof FormattedValuesListSchema>

export const CellSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        formula: v.intersect([
          FormulaSchema,
          v.pipe(
            v.any(),
            v.description(
              ' The formula contained in the cell. This field is empty if a cell does not have a formula. ',
            ),
          ),
        ]),
        format: v.intersect([
          FormatSchema,
          v.pipe(
            v.any(),
            v.description(
              'The format of the cell. If this field is empty, then the format is either not specified in the workbook or the format is set to AUTO.',
            ),
          ),
        ]),
        rawValue: v.intersect([
          RawValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The raw value of the data contained in the cell. The raw value depends on the format of the data in the cell. However the attribute in the API return value is always a string containing the raw value. </p> <p> Cells with format DATE, DATE_TIME or TIME have the raw value as a floating point number where the whole number represents the number of days since 1/1/1900 and the fractional part represents the fraction of the day since midnight. For example, a cell with date 11/3/2020 has the raw value "44138". A cell with the time 9:00 AM has the raw value "0.375" and a cell with date/time value of 11/3/2020 9:00 AM has the raw value "44138.375". Notice that even though the raw value is a number in all three cases, it is still represented as a string. </p> <p> Cells with format NUMBER, CURRENCY, PERCENTAGE and ACCOUNTING have the raw value of the data as the number representing the data being displayed. For example, the number 1.325 with two decimal places in the format will have it\'s raw value as "1.325" and formatted value as "1.33". A currency value for $10 will have the raw value as "10" and formatted value as "$10.00". A value representing 20% with two decimal places in the format will have its raw value as "0.2" and the formatted value as "20.00%". An accounting value of -$25 will have "-25" as the raw value and "$ (25.00)" as the formatted value. </p> <p> Cells with format TEXT will have the raw text as the raw value. For example, a cell with text "John Smith" will have "John Smith" as both the raw value and the formatted value. </p> <p> Cells with format CONTACT will have the name of the contact as a formatted value and the email address of the contact as the raw value. For example, a contact for John Smith will have "John Smith" as the formatted value and "john.smith@example.com" as the raw value. </p> <p> Cells with format ROWLINK (aka picklist) will have the first column of the linked row as the formatted value and the row id of the linked row as the raw value. For example, a cell containing a picklist to a table that displays task status might have "Completed" as the formatted value and "row:dfcefaee-5b37-4355-8f28-40c3e4ff5dd4/ca432b2f-b8eb-431d-9fb5-cbe0342f9f03" as the raw value. </p> <p> Cells with format ROWSET (aka multi-select or multi-record picklist) will by default have the first column of each of the linked rows as the formatted value in the list, and the rowset id of the linked rows as the raw value. For example, a cell containing a multi-select picklist to a table that contains items might have "Item A", "Item B" in the formatted value list and "rows:b742c1f4-6cb0-4650-a845-35eb86fcc2bb/ [fdea123b-8f68-474a-aa8a-5ff87aa333af,6daf41f0-a138-4eee-89da-123086d36ecf]" as the raw value. </p> <p> Cells with format ATTACHMENT will have the name of the attachment as the formatted value and the attachment id as the raw value. For example, a cell containing an attachment named "image.jpeg" will have "image.jpeg" as the formatted value and "attachment:ca432b2f-b8eb-431d-9fb5-cbe0342f9f03" as the raw value. </p> <p> Cells with format AUTO or cells without any format that are auto-detected as one of the formats above will contain the raw and formatted values as mentioned above, based on the auto-detected formats. If there is no auto-detected format, the raw and formatted values will be the same as the data in the cell. </p>',
            ),
          ),
        ]),
        formattedValue: v.intersect([
          FormattedValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p> The formatted value of the cell. This is the value that you see displayed in the cell in the UI. </p> <p> Note that the formatted value of a cell is always represented as a string irrespective of the data that is stored in the cell. For example, if a cell contains a date, the formatted value of the cell is the string representation of the formatted date being shown in the cell in the UI. See details in the rawValue field below for how cells of different formats will have different raw and formatted values. </p>',
            ),
          ),
        ]),
        formattedValues: v.intersect([
          FormattedValuesListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' A list of formatted values of the cell. This field is only returned when the cell is ROWSET format (aka multi-select or multi-record picklist). Values in the list are always represented as strings. The formattedValue field will be empty if this field is returned. ',
            ),
          ),
        ]),
      }),
    ),
    v.description('An object that represents a single cell in a table.'),
  ),
  v.metadata({ ref: 'Cell' }),
)

export type Cell = v.InferOutput<typeof CellSchema>

export const CellsSchema = v.pipe(v.array(CellSchema), v.metadata({ ref: 'Cells' }))

export type Cells = v.InferOutput<typeof CellsSchema>

export const TableRowSchema = v.pipe(
  v.pipe(
    v.object({
      rowId: v.intersect([
        RowIdSchema,
        v.pipe(v.any(), v.description('The id of the row in the table.')),
      ]),
      cells: v.intersect([
        CellsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of cells in the table row. The cells appear in the same order as the columns of the table. ',
          ),
        ),
      ]),
    }),
    v.description('An object that contains attributes about a single row in a table'),
  ),
  v.metadata({ ref: 'TableRow' }),
)

export type TableRow = v.InferOutput<typeof TableRowSchema>

export const TableRowsSchema = v.pipe(v.array(TableRowSchema), v.metadata({ ref: 'TableRows' }))

export type TableRows = v.InferOutput<typeof TableRowsSchema>

export const ListTableRowsResultSchema = v.pipe(
  v.object({
    columnIds: v.intersect([
      ResourceIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The list of columns in the table whose row data is returned in the result. ',
        ),
      ),
    ]),
    rows: v.intersect([
      TableRowsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The list of rows in the table. Note that this result is paginated, so this list contains a maximum of 100 rows. ',
        ),
      ),
    ]),
    rowIdsNotFound: v.optional(
      v.intersect([
        RowIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The list of row ids included in the request that were not found in the table. ',
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
          ),
        ),
      ]),
    ),
    workbookCursor: v.intersect([
      WorkbookCursorSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTableRowsResult' }),
)

export type ListTableRowsResult = v.InferOutput<typeof ListTableRowsResultSchema>

export const TableNameSchema = v.pipe(v.string(), v.metadata({ ref: 'TableName' }))

export type TableName = v.InferOutput<typeof TableNameSchema>

export const TableSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tableId: v.intersect([
          ResourceIdSchema,
          v.pipe(v.any(), v.description('The id of the table.')),
        ]),
        tableName: v.intersect([
          TableNameSchema,
          v.pipe(v.any(), v.description('The name of the table.')),
        ]),
      }),
    ),
    v.description('An object representing the properties of a table in a workbook.'),
  ),
  v.metadata({ ref: 'Table' }),
)

export type Table = v.InferOutput<typeof TableSchema>

export const TablesSchema = v.pipe(v.array(TableSchema), v.metadata({ ref: 'Tables' }))

export type Tables = v.InferOutput<typeof TablesSchema>

export const ListTablesResultSchema = v.pipe(
  v.object({
    tables: v.intersect([
      TablesSchema,
      v.pipe(v.any(), v.description(' The list of tables in the workbook. ')),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
          ),
        ),
      ]),
    ),
    workbookCursor: v.optional(
      v.intersect([
        WorkbookCursorSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListTablesResult' }),
)

export type ListTablesResult = v.InferOutput<typeof ListTablesResultSchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagsMapSchema = v.pipe(
  v.pipe(
    v.record(v.string(), TagValueSchema),
    v.description('A string to string map representing tags'),
  ),
  v.metadata({ ref: 'TagsMap' }),
)

export type TagsMap = v.InferOutput<typeof TagsMapSchema>

export const ListTagsForResourceResultSchema = v.pipe(
  v.partial(
    v.object({
      tags: v.intersect([TagsMapSchema, v.pipe(v.any(), v.description("The resource's tags."))]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResult' }),
)

export type ListTagsForResourceResult = v.InferOutput<typeof ListTagsForResourceResultSchema>

export const QueryTableRowsResultSchema = v.pipe(
  v.object({
    columnIds: v.intersect([
      ResourceIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The list of columns in the table whose row data is returned in the result. ',
        ),
      ),
    ]),
    rows: v.intersect([
      TableRowsSchema,
      v.pipe(
        v.any(),
        v.description(' The list of rows in the table that match the query filter. '),
      ),
    ]),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
          ),
        ),
      ]),
    ),
    workbookCursor: v.intersect([
      WorkbookCursorSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'QueryTableRowsResult' }),
)

export type QueryTableRowsResult = v.InferOutput<typeof QueryTableRowsResultSchema>

export const JobIdSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'JobId' }),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const StartTableDataImportJobResultSchema = v.pipe(
  v.object({
    jobId: v.intersect([
      JobIdSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The id that is assigned to this import job. Future requests to find out the status of this import job need to send this id in the appropriate parameter in the request. ',
        ),
      ),
    ]),
    jobStatus: v.intersect([
      TableDataImportJobStatusSchema,
      v.pipe(
        v.any(),
        v.description(' The status of the import job immediately after submitting the request. '),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartTableDataImportJobResult' }),
)

export type StartTableDataImportJobResult = v.InferOutput<
  typeof StartTableDataImportJobResultSchema
>

export const TagResourceResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResult' }),
)

export type TagResourceResult = v.InferOutput<typeof TagResourceResultSchema>

export const UntagResourceResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResult' }),
)

export type UntagResourceResult = v.InferOutput<typeof UntagResourceResultSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[^\n\r\x00\x08\x0B\x0C\x0E\x1F]*$/),
    v.minCodePoints(1),
    v.maxCodePoints(100),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const CreateRowDataListSchema = v.pipe(
  v.pipe(v.array(CreateRowDataSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'CreateRowDataList' }),
)

export type CreateRowDataList = v.InferOutput<typeof CreateRowDataListSchema>

export const ClientRequestTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(32), v.maxCodePoints(64)),
  v.metadata({ ref: 'ClientRequestToken' }),
)

export type ClientRequestToken = v.InferOutput<typeof ClientRequestTokenSchema>

export const BatchCreateTableRowsRequestSchema = v.pipe(
  v.object({
    rowsToCreate: v.intersect([
      CreateRowDataListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The list of rows to create at the end of the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request and the cells to create for that row. You need to specify at least one item in this list. </p> <p> Note that if one of the column ids in any of the rows in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
        ),
      ),
    ]),
    clientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The request token for performing the batch create operation. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the operation again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchCreateTableRowsRequest' }),
)

export type BatchCreateTableRowsRequest = v.InferOutput<typeof BatchCreateTableRowsRequestSchema>

export const BatchDeleteTableRowsRequestSchema = v.pipe(
  v.object({
    rowIds: v.intersect([
      RowIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The list of row ids to delete from the table. You need to specify at least one row id in this list. </p> <p> Note that if one of the row ids provided in the request does not exist in the table, then the request fails and no rows are deleted from the table. </p>',
        ),
      ),
    ]),
    clientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The request token for performing the delete action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchDeleteTableRowsRequest' }),
)

export type BatchDeleteTableRowsRequest = v.InferOutput<typeof BatchDeleteTableRowsRequestSchema>

export const UpdateRowDataListSchema = v.pipe(
  v.pipe(v.array(UpdateRowDataSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'UpdateRowDataList' }),
)

export type UpdateRowDataList = v.InferOutput<typeof UpdateRowDataListSchema>

export const BatchUpdateTableRowsRequestSchema = v.pipe(
  v.object({
    rowsToUpdate: v.intersect([
      UpdateRowDataListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The list of rows to update in the table. Each item in this list needs to contain the row id to update along with the map of column id to cell values for each column in that row that needs to be updated. You need to specify at least one row in this list, and for each row, you need to specify at least one column to update. </p> <p> Note that if one of the row or column ids in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
        ),
      ),
    ]),
    clientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchUpdateTableRowsRequest' }),
)

export type BatchUpdateTableRowsRequest = v.InferOutput<typeof BatchUpdateTableRowsRequestSchema>

export const UpsertRowDataListSchema = v.pipe(
  v.array(UpsertRowDataSchema),
  v.metadata({ ref: 'UpsertRowDataList' }),
)

export type UpsertRowDataList = v.InferOutput<typeof UpsertRowDataListSchema>

export const BatchUpsertTableRowsRequestSchema = v.pipe(
  v.object({
    rowsToUpsert: v.intersect([
      UpsertRowDataListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The list of rows to upsert in the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request, a filter expression to find the rows to update for that element and the cell values to set for each column in the upserted rows. You need to specify at least one item in this list. </p> <p> Note that if one of the filter formulas in the request fails to evaluate because of an error or one of the column ids in any of the rows does not exist in the table, then the request fails and no updates are made to the table. </p>',
        ),
      ),
    ]),
    clientRequestToken: v.optional(
      v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'BatchUpsertTableRowsRequest' }),
)

export type BatchUpsertTableRowsRequest = v.InferOutput<typeof BatchUpsertTableRowsRequestSchema>

export const DescribeTableDataImportJobRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeTableDataImportJobRequest' }),
)

export type DescribeTableDataImportJobRequest = v.InferOutput<
  typeof DescribeTableDataImportJobRequestSchema
>

export const VariableValueMapSchema = v.pipe(
  v.record(v.string(), VariableValueSchema),
  v.metadata({ ref: 'VariableValueMap' }),
)

export type VariableValueMap = v.InferOutput<typeof VariableValueMapSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const GetScreenDataRequestSchema = v.pipe(
  v.object({
    workbookId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the workbook that contains the screen.')),
    ]),
    appId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the app that contains the screen.')),
    ]),
    screenId: v.intersect([
      ResourceIdSchema,
      v.pipe(v.any(), v.description('The ID of the screen.')),
    ]),
    variables: v.optional(
      v.intersect([
        VariableValueMapSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Variables are optional and are needed only if the screen requires them to render correctly. Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. ',
          ),
        ),
      ]),
    ),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> The number of results to be returned on a single page. Specify a number between 1 and 100. The maximum value is 100. </p> <p> This parameter is optional. If you don't specify this parameter, the default page size is 100. </p>",
          ),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetScreenDataRequest' }),
)

export type GetScreenDataRequest = v.InferOutput<typeof GetScreenDataRequestSchema>

export const ImportSourceDataFormatSchema = v.pipe(
  v.literal('DELIMITED_TEXT'),
  v.metadata({ ref: 'ImportSourceDataFormat' }),
)

export type ImportSourceDataFormat = v.InferOutput<typeof ImportSourceDataFormatSchema>

export const InvokeScreenAutomationRequestSchema = v.pipe(
  v.partial(
    v.object({
      variables: v.intersect([
        VariableValueMapSchema,
        v.pipe(
          v.any(),
          v.description(
            ' Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. Any variables defined in a screen are required to be passed in the call. ',
          ),
        ),
      ]),
      rowId: v.intersect([
        RowIdSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The row ID for the automation if the automation is defined inside a block with source or list. ',
          ),
        ),
      ]),
      clientRequestToken: v.intersect([
        ClientRequestTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The request token for performing the automation action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will return the response of the previous call rather than performing the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'InvokeScreenAutomationRequest' }),
)

export type InvokeScreenAutomationRequest = v.InferOutput<
  typeof InvokeScreenAutomationRequestSchema
>

export const ListTableColumnsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTableColumnsRequest' }),
)

export type ListTableColumnsRequest = v.InferOutput<typeof ListTableColumnsRequestSchema>

export const ListTableRowsRequestSchema = v.pipe(
  v.partial(
    v.object({
      rowIds: v.intersect([
        RowIdListSchema,
        v.pipe(
          v.any(),
          v.description(
            ' This parameter is optional. If one or more row ids are specified in this list, then only the specified row ids are returned in the result. If no row ids are specified here, then all the rows in the table are returned. ',
          ),
        ),
      ]),
      maxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of rows to return in each page of the results.'),
        ),
      ]),
      nextToken: v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTableRowsRequest' }),
)

export type ListTableRowsRequest = v.InferOutput<typeof ListTableRowsRequestSchema>

export const ListTablesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTablesRequest' }),
)

export type ListTablesRequest = v.InferOutput<typeof ListTablesRequestSchema>

export const ResourceArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$/),
    v.minCodePoints(1),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'ResourceArn' }),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const QueryTableRowsRequestSchema = v.pipe(
  v.object({
    filterFormula: v.intersect([
      FilterSchema,
      v.pipe(
        v.any(),
        v.description(
          'An object that represents a filter formula along with the id of the context row under which the filter function needs to evaluate.',
        ),
      ),
    ]),
    maxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of rows to return in each page of the results.'),
        ),
      ]),
    ),
    nextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'QueryTableRowsRequest' }),
)

export type QueryTableRowsRequest = v.InferOutput<typeof QueryTableRowsRequestSchema>

export const StartTableDataImportJobRequestSchema = v.pipe(
  v.object({
    dataSource: v.intersect([
      ImportDataSourceSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The source of the data that is being imported. The size of source must be no larger than 100 MB. Source must have no more than 100,000 cells and no more than 1,000 rows. ',
        ),
      ),
    ]),
    dataFormat: v.intersect([
      ImportSourceDataFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          ' The format of the data that is being imported. Currently the only option supported is "DELIMITED_TEXT". ',
        ),
      ),
    ]),
    importOptions: v.intersect([
      ImportOptionsSchema,
      v.pipe(v.any(), v.description(' The options for customizing this import request. ')),
    ]),
    clientRequestToken: v.intersect([
      ClientRequestTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartTableDataImportJobRequest' }),
)

export type StartTableDataImportJobRequest = v.InferOutput<
  typeof StartTableDataImportJobRequestSchema
>

export const TagKeysListSchema = v.pipe(
  v.pipe(v.pipe(v.array(TagKeySchema), v.maxLength(100)), v.description('A list of tag keys')),
  v.metadata({ ref: 'TagKeysList' }),
)

export type TagKeysList = v.InferOutput<typeof TagKeysListSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    tags: v.intersect([
      TagsMapSchema,
      v.pipe(v.any(), v.description('A list of tags to apply to the resource.')),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const VariableNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^(?!\s*$).+/), v.minCodePoints(1), v.maxCodePoints(255)),
  v.metadata({ ref: 'VariableName' }),
)

export type VariableName = v.InferOutput<typeof VariableNameSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
