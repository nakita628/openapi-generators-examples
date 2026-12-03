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

export const WorkbookCursorSchema = Type.Integer({ ref: 'WorkbookCursor' })

export type WorkbookCursor = Static<typeof WorkbookCursorSchema>

export const RowIdSchema = Type.String({
  ref: 'RowId',
  pattern:
    'row:[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\\/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
  minLength: 77,
  maxLength: 77,
})

export type RowId = Static<typeof RowIdSchema>

export const CreatedRowsMapSchema = Type.Record(Type.String(), RowIdSchema, {
  ref: 'CreatedRowsMap',
})

export type CreatedRowsMap = Static<typeof CreatedRowsMapSchema>

export const BatchItemIdSchema = Type.String({
  ref: 'BatchItemId',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 64,
})

export type BatchItemId = Static<typeof BatchItemIdSchema>

export const BatchErrorMessageSchema = Type.String({
  ref: 'BatchErrorMessage',
  pattern: '^(?!\\s*$).+',
})

export type BatchErrorMessage = Static<typeof BatchErrorMessageSchema>

export const FailedBatchItemSchema = Type.Object(
  {
    id: Type.Intersect([
      BatchItemIdSchema,
      Type.Any({
        description:
          ' The id of the batch item that failed. This is the batch item id for the BatchCreateTableRows and BatchUpsertTableRows operations and the row id for the BatchUpdateTableRows and BatchDeleteTableRows operations. ',
      }),
    ]),
    errorMessage: Type.Intersect([
      BatchErrorMessageSchema,
      Type.Any({ description: ' The error message that indicates why the batch item failed. ' }),
    ]),
  },
  {
    ref: 'FailedBatchItem',
    description:
      ' A single item in a batch that failed to perform the intended action because of an error preventing it from succeeding. ',
  },
)

export type FailedBatchItem = Static<typeof FailedBatchItemSchema>

export const FailedBatchItemsSchema = Type.Array(FailedBatchItemSchema, {
  ref: 'FailedBatchItems',
  minItems: 0,
  maxItems: 100,
})

export type FailedBatchItems = Static<typeof FailedBatchItemsSchema>

export const BatchCreateTableRowsResultSchema = Type.Object(
  {
    workbookCursor: Type.Intersect([
      WorkbookCursorSchema,
      Type.Any({
        description:
          'The updated workbook cursor after adding the new rows at the end of the table.',
      }),
    ]),
    createdRows: Type.Intersect([
      CreatedRowsMapSchema,
      Type.Any({
        description: 'The map of batch item id to the row id that was created for that item.',
      }),
    ]),
    failedBatchItems: Type.Optional(
      Type.Intersect([
        FailedBatchItemsSchema,
        Type.Any({
          description:
            ' The list of batch items in the request that could not be added to the table. Each element in this list contains one item from the request that could not be added to the table along with the reason why that item could not be added. ',
        }),
      ]),
    ),
  },
  { ref: 'BatchCreateTableRowsResult' },
)

export type BatchCreateTableRowsResult = Static<typeof BatchCreateTableRowsResultSchema>

export const FactSchema = Type.String({
  ref: 'Fact',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 8192,
})

export type Fact = Static<typeof FactSchema>

export const FactListSchema = Type.Array(FactSchema, {
  ref: 'FactList',
  minItems: 0,
  maxItems: 220,
})

export type FactList = Static<typeof FactListSchema>

export const CellInputSchema = Type.Object(
  {
    fact: Type.Optional(
      Type.Intersect([
        FactSchema,
        Type.Any({
          description:
            ' Fact represents the data that is entered into a cell. This data can be free text or a formula. Formulas need to start with the equals (=) sign. ',
        }),
      ]),
    ),
    facts: Type.Optional(
      Type.Intersect([
        FactListSchema,
        Type.Any({
          description:
            ' A list representing the values that are entered into a ROWSET cell. Facts list can have either only values or rowIDs, and rowIDs should from the same table. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CellInput',
    description:
      '<p> CellInput object contains the data needed to create or update cells in a table. </p> <note> <p> CellInput object has only a facts field or a fact field, but not both. A 400 bad request will be thrown if both fact and facts field are present. </p> </note>',
  },
)

export type CellInput = Static<typeof CellInputSchema>

export const RowDataInputSchema = Type.Record(Type.String(), CellInputSchema, {
  ref: 'RowDataInput',
  minProperties: 1,
  maxProperties: 100,
})

export type RowDataInput = Static<typeof RowDataInputSchema>

export const CreateRowDataSchema = Type.Object(
  {
    batchItemId: Type.Intersect([
      BatchItemIdSchema,
      Type.Any({
        description:
          ' An external identifier that represents the single row that is being created as part of the BatchCreateTableRows request. This can be any string that you can use to identify the row in the request. The BatchCreateTableRows API puts the batch item id in the results to allow you to link data in the request to data in the results. ',
      }),
    ]),
    cellsToCreate: Type.Intersect([
      RowDataInputSchema,
      Type.Any({
        description:
          ' A map representing the cells to create in the new row. The key is the column id of the cell and the value is the CellInput object that represents the data to set in that cell. ',
      }),
    ]),
  },
  {
    ref: 'CreateRowData',
    description:
      ' Data needed to create a single row in a table as part of the BatchCreateTableRows request. ',
  },
)

export type CreateRowData = Static<typeof CreateRowDataSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const RequestTimeoutExceptionSchema = Type.Any({ ref: 'RequestTimeoutException' })

export type RequestTimeoutException = Static<typeof RequestTimeoutExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any({ ref: 'ServiceUnavailableException' })

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const BatchDeleteTableRowsResultSchema = Type.Object(
  {
    workbookCursor: Type.Intersect([
      WorkbookCursorSchema,
      Type.Any({
        description: 'The updated workbook cursor after deleting the rows from the table.',
      }),
    ]),
    failedBatchItems: Type.Optional(
      Type.Intersect([
        FailedBatchItemsSchema,
        Type.Any({
          description:
            ' The list of row ids in the request that could not be deleted from the table. Each element in this list contains one row id from the request that could not be deleted along with the reason why that item could not be deleted. ',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeleteTableRowsResult' },
)

export type BatchDeleteTableRowsResult = Static<typeof BatchDeleteTableRowsResultSchema>

export const BatchUpdateTableRowsResultSchema = Type.Object(
  {
    workbookCursor: Type.Intersect([
      WorkbookCursorSchema,
      Type.Any({
        description:
          'The updated workbook cursor after adding the new rows at the end of the table.',
      }),
    ]),
    failedBatchItems: Type.Optional(
      Type.Intersect([
        FailedBatchItemsSchema,
        Type.Any({
          description:
            ' The list of batch items in the request that could not be updated in the table. Each element in this list contains one item from the request that could not be updated in the table along with the reason why that item could not be updated. ',
        }),
      ]),
    ),
  },
  { ref: 'BatchUpdateTableRowsResult' },
)

export type BatchUpdateTableRowsResult = Static<typeof BatchUpdateTableRowsResultSchema>

export const UpdateRowDataSchema = Type.Object(
  {
    rowId: Type.Intersect([
      RowIdSchema,
      Type.Any({ description: ' The id of the row that needs to be updated. ' }),
    ]),
    cellsToUpdate: Type.Intersect([
      RowDataInputSchema,
      Type.Any({
        description:
          ' A map representing the cells to update in the given row. The key is the column id of the cell and the value is the CellInput object that represents the data to set in that cell. ',
      }),
    ]),
  },
  {
    ref: 'UpdateRowData',
    description:
      ' Data needed to create a single row in a table as part of the BatchCreateTableRows request. ',
  },
)

export type UpdateRowData = Static<typeof UpdateRowDataSchema>

export const RowIdListSchema = Type.Array(RowIdSchema, {
  ref: 'RowIdList',
  minItems: 1,
  maxItems: 100,
})

export type RowIdList = Static<typeof RowIdListSchema>

export const UpsertActionSchema = Type.Union([Type.Literal('UPDATED'), Type.Literal('APPENDED')], {
  ref: 'UpsertAction',
})

export type UpsertAction = Static<typeof UpsertActionSchema>

export const UpsertRowsResultSchema = Type.Object(
  {
    rowIds: Type.Intersect([
      RowIdListSchema,
      Type.Any({
        description:
          ' The list of row ids that were changed as part of an upsert row operation. If the upsert resulted in an update, this list could potentially contain multiple rows that matched the filter and hence got updated. If the upsert resulted in an append, this list would only have the single row that was appended. ',
      }),
    ]),
    upsertAction: Type.Intersect([
      UpsertActionSchema,
      Type.Any({ description: ' The result of the upsert action. ' }),
    ]),
  },
  {
    ref: 'UpsertRowsResult',
    description: ' An object that represents the result of a single upsert row request. ',
  },
)

export type UpsertRowsResult = Static<typeof UpsertRowsResultSchema>

export const UpsertRowsResultMapSchema = Type.Record(Type.String(), UpsertRowsResultSchema, {
  ref: 'UpsertRowsResultMap',
})

export type UpsertRowsResultMap = Static<typeof UpsertRowsResultMapSchema>

export const BatchUpsertTableRowsResultSchema = Type.Object(
  {
    rows: Type.Intersect([
      UpsertRowsResultMapSchema,
      Type.Any({
        description:
          ' A map with the batch item id as the key and the result of the upsert operation as the value. The result of the upsert operation specifies whether existing rows were updated or a new row was appended, along with the list of row ids that were affected. ',
      }),
    ]),
    workbookCursor: Type.Intersect([
      WorkbookCursorSchema,
      Type.Any({
        description: 'The updated workbook cursor after updating or appending rows in the table.',
      }),
    ]),
    failedBatchItems: Type.Optional(
      Type.Intersect([
        FailedBatchItemsSchema,
        Type.Any({
          description:
            ' The list of batch items in the request that could not be updated or appended in the table. Each element in this list contains one item from the request that could not be updated in the table along with the reason why that item could not be updated or appended. ',
        }),
      ]),
    ),
  },
  { ref: 'BatchUpsertTableRowsResult' },
)

export type BatchUpsertTableRowsResult = Static<typeof BatchUpsertTableRowsResultSchema>

export const FormulaSchema = Type.String({
  ref: 'Formula',
  pattern: '^=.*',
  minLength: 0,
  maxLength: 8192,
})

export type Formula = Static<typeof FormulaSchema>

export const FilterSchema = Type.Object(
  {
    formula: Type.Intersect([
      FormulaSchema,
      Type.Any({
        description:
          ' A formula representing a filter function that returns zero or more matching rows from a table. Valid formulas in this field return a list of rows from a table. The most common ways of writing a formula to return a list of rows are to use the FindRow() or Filter() functions. Any other formula that returns zero or more rows is also acceptable. For example, you can use a formula that points to a cell that contains a filter function. ',
      }),
    ]),
    contextRowId: Type.Optional(
      Type.Intersect([
        RowIdSchema,
        Type.Any({
          description:
            ' The optional contextRowId attribute can be used to specify the row id of the context row if the filter formula contains unqualified references to table columns and needs a context row to evaluate them successfully. ',
        }),
      ]),
    ),
  },
  {
    ref: 'Filter',
    description:
      ' An object that represents a filter formula along with the id of the context row under which the filter function needs to evaluate. ',
  },
)

export type Filter = Static<typeof FilterSchema>

export const UpsertRowDataSchema = Type.Object(
  {
    batchItemId: Type.Intersect([
      BatchItemIdSchema,
      Type.Any({
        description:
          ' An external identifier that represents a single item in the request that is being upserted as part of the BatchUpsertTableRows request. This can be any string that you can use to identify the item in the request. The BatchUpsertTableRows API puts the batch item id in the results to allow you to link data in the request to data in the results. ',
      }),
    ]),
    filter: Type.Intersect([
      FilterSchema,
      Type.Any({
        description:
          "<p> The filter formula to use to find existing matching rows to update. The formula needs to return zero or more rows. If the formula returns 0 rows, then a new row will be appended in the target table. If the formula returns one or more rows, then the returned rows will be updated. </p> <p> Note that the filter formula needs to return rows from the target table for the upsert operation to succeed. If the filter formula has a syntax error or it doesn't evaluate to zero or more rows in the target table for any one item in the input list, then the entire BatchUpsertTableRows request fails and no updates are made to the table. </p>",
      }),
    ]),
    cellsToUpdate: Type.Intersect([
      RowDataInputSchema,
      Type.Any({
        description:
          ' A map representing the cells to update for the matching rows or an appended row. The key is the column id of the cell and the value is the CellInput object that represents the data to set in that cell. ',
      }),
    ]),
  },
  {
    ref: 'UpsertRowData',
    description:
      ' Data needed to upsert rows in a table as part of a single item in the BatchUpsertTableRows request. ',
  },
)

export type UpsertRowData = Static<typeof UpsertRowDataSchema>

export const TableDataImportJobStatusSchema = Type.Union(
  [
    Type.Literal('SUBMITTED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('COMPLETED'),
    Type.Literal('FAILED'),
  ],
  { ref: 'TableDataImportJobStatus' },
)

export type TableDataImportJobStatus = Static<typeof TableDataImportJobStatusSchema>

export const TableDataImportJobMessageSchema = Type.String({ ref: 'TableDataImportJobMessage' })

export type TableDataImportJobMessage = Static<typeof TableDataImportJobMessageSchema>

export const EmailSchema = Type.String({
  ref: 'Email',
  pattern: '^([a-zA-Z0-9_\\-\\.]+)@([a-zA-Z0-9_\\-\\.]+)\\.([a-zA-Z]{2,5})$',
  minLength: 3,
  maxLength: 254,
})

export type Email = Static<typeof EmailSchema>

export const AwsUserArnSchema = Type.String({ ref: 'AwsUserArn', minLength: 20, maxLength: 2048 })

export type AwsUserArn = Static<typeof AwsUserArnSchema>

export const ImportJobSubmitterSchema = Type.Object(
  {
    email: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({ description: 'The email id of the submitter of the import job, if available.' }),
      ]),
    ),
    userArn: Type.Optional(
      Type.Intersect([
        AwsUserArnSchema,
        Type.Any({
          description: 'The AWS user ARN of the submitter of the import job, if available.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImportJobSubmitter',
    description: 'An object that contains the attributes of the submitter of the import job.',
  },
)

export type ImportJobSubmitter = Static<typeof ImportJobSubmitterSchema>

export const TimestampInMillisSchema = Type.String({
  ref: 'TimestampInMillis',
  format: 'date-time',
})

export type TimestampInMillis = Static<typeof TimestampInMillisSchema>

export const SourceDataColumnIndexSchema = Type.Integer({
  ref: 'SourceDataColumnIndex',
  minimum: 1,
})

export type SourceDataColumnIndex = Static<typeof SourceDataColumnIndexSchema>

export const SourceDataColumnPropertiesSchema = Type.Object(
  {
    columnIndex: Type.Optional(
      Type.Intersect([
        SourceDataColumnIndexSchema,
        Type.Any({ description: 'The index of the column in the input file.' }),
      ]),
    ),
  },
  {
    ref: 'SourceDataColumnProperties',
    description:
      'An object that contains the properties for importing data to a specific column in a table.',
  },
)

export type SourceDataColumnProperties = Static<typeof SourceDataColumnPropertiesSchema>

export const ImportColumnMapSchema = Type.Record(Type.String(), SourceDataColumnPropertiesSchema, {
  ref: 'ImportColumnMap',
  maxProperties: 100,
})

export type ImportColumnMap = Static<typeof ImportColumnMapSchema>

export const DestinationOptionsSchema = Type.Object(
  {
    columnMap: Type.Optional(
      Type.Intersect([
        ImportColumnMapSchema,
        Type.Any({
          description: 'A map of the column id to the import properties for each column.',
        }),
      ]),
    ),
  },
  {
    ref: 'DestinationOptions',
    description:
      'An object that contains the options relating to the destination of the import request.',
  },
)

export type DestinationOptions = Static<typeof DestinationOptionsSchema>

export const DelimitedTextDelimiterSchema = Type.String({
  ref: 'DelimitedTextDelimiter',
  pattern: '^[^\\n\\r\\x00\\x08\\x0B\\x0C\\x0E\\x1F]?$',
  minLength: 1,
  maxLength: 1,
})

export type DelimitedTextDelimiter = Static<typeof DelimitedTextDelimiterSchema>

export const HasHeaderRowSchema = Type.Boolean({ ref: 'HasHeaderRow' })

export type HasHeaderRow = Static<typeof HasHeaderRowSchema>

export const IgnoreEmptyRowsSchema = Type.Boolean({ ref: 'IgnoreEmptyRows' })

export type IgnoreEmptyRows = Static<typeof IgnoreEmptyRowsSchema>

export const ImportDataCharacterEncodingSchema = Type.Union(
  [
    Type.Literal('UTF-8'),
    Type.Literal('US-ASCII'),
    Type.Literal('ISO-8859-1'),
    Type.Literal('UTF-16BE'),
    Type.Literal('UTF-16LE'),
    Type.Literal('UTF-16'),
  ],
  { ref: 'ImportDataCharacterEncoding' },
)

export type ImportDataCharacterEncoding = Static<typeof ImportDataCharacterEncodingSchema>

export const DelimitedTextImportOptionsSchema = Type.Object(
  {
    delimiter: Type.Intersect([
      DelimitedTextDelimiterSchema,
      Type.Any({
        description: 'The delimiter to use for separating columns in a single row of the input.',
      }),
    ]),
    hasHeaderRow: Type.Optional(
      Type.Intersect([
        HasHeaderRowSchema,
        Type.Any({
          description:
            'Indicates whether the input file has a header row at the top containing the column names.',
        }),
      ]),
    ),
    ignoreEmptyRows: Type.Optional(
      Type.Intersect([
        IgnoreEmptyRowsSchema,
        Type.Any({
          description:
            'A parameter to indicate whether empty rows should be ignored or be included in the import.',
        }),
      ]),
    ),
    dataCharacterEncoding: Type.Optional(
      Type.Intersect([
        ImportDataCharacterEncodingSchema,
        Type.Any({ description: 'The encoding of the data in the input file.' }),
      ]),
    ),
  },
  {
    ref: 'DelimitedTextImportOptions',
    description:
      ' An object that contains the options relating to parsing delimited text as part of an import request. ',
  },
)

export type DelimitedTextImportOptions = Static<typeof DelimitedTextImportOptionsSchema>

export const ImportOptionsSchema = Type.Object(
  {
    destinationOptions: Type.Optional(
      Type.Intersect([
        DestinationOptionsSchema,
        Type.Any({ description: 'Options relating to the destination of the import request.' }),
      ]),
    ),
    delimitedTextOptions: Type.Optional(
      Type.Intersect([
        DelimitedTextImportOptionsSchema,
        Type.Any({
          description:
            'Options relating to parsing delimited text. Required if dataFormat is DELIMITED_TEXT.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImportOptions',
    description:
      'An object that contains the options specified by the sumitter of the import request.',
  },
)

export type ImportOptions = Static<typeof ImportOptionsSchema>

export const SecureURLSchema = Type.String({
  ref: 'SecureURL',
  pattern: '^https:\\/\\/[^\\n\\r\\x00\\x08\\x0B\\x0C\\x0E\\x1F]*$',
  minLength: 1,
  maxLength: 8000,
})

export type SecureURL = Static<typeof SecureURLSchema>

export const ImportDataSourceConfigSchema = Type.Object(
  {
    dataSourceUrl: Type.Optional(
      Type.Intersect([
        SecureURLSchema,
        Type.Any({
          description:
            ' The URL from which source data will be downloaded for the import request. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ImportDataSourceConfig',
    description:
      ' An object that contains the configuration parameters for the data source of an import request. ',
  },
)

export type ImportDataSourceConfig = Static<typeof ImportDataSourceConfigSchema>

export const ImportDataSourceSchema = Type.Object(
  {
    dataSourceConfig: Type.Intersect([
      ImportDataSourceConfigSchema,
      Type.Any({ description: 'The configuration parameters for the data source of the import' }),
    ]),
  },
  {
    ref: 'ImportDataSource',
    description:
      'An object that has details about the source of the data that was submitted for import.',
  },
)

export type ImportDataSource = Static<typeof ImportDataSourceSchema>

export const TableDataImportJobMetadataSchema = Type.Object(
  {
    submitter: Type.Intersect([
      ImportJobSubmitterSchema,
      Type.Any({ description: 'Details about the submitter of the import request.' }),
    ]),
    submitTime: Type.Intersect([
      TimestampInMillisSchema,
      Type.Any({ description: 'The timestamp when the job was submitted for import.' }),
    ]),
    importOptions: Type.Intersect([
      ImportOptionsSchema,
      Type.Any({
        description: 'The options that was specified at the time of submitting the import request.',
      }),
    ]),
    dataSource: Type.Intersect([
      ImportDataSourceSchema,
      Type.Any({ description: 'The source of the data that was submitted for import.' }),
    ]),
  },
  {
    ref: 'TableDataImportJobMetadata',
    description: 'The metadata associated with the table data import job that was submitted.',
  },
)

export type TableDataImportJobMetadata = Static<typeof TableDataImportJobMetadataSchema>

export const ErrorCodeSchema = Type.Union(
  [
    Type.Literal('ACCESS_DENIED'),
    Type.Literal('INVALID_URL_ERROR'),
    Type.Literal('INVALID_IMPORT_OPTIONS_ERROR'),
    Type.Literal('INVALID_TABLE_ID_ERROR'),
    Type.Literal('INVALID_TABLE_COLUMN_ID_ERROR'),
    Type.Literal('TABLE_NOT_FOUND_ERROR'),
    Type.Literal('FILE_EMPTY_ERROR'),
    Type.Literal('INVALID_FILE_TYPE_ERROR'),
    Type.Literal('FILE_PARSING_ERROR'),
    Type.Literal('FILE_SIZE_LIMIT_ERROR'),
    Type.Literal('FILE_NOT_FOUND_ERROR'),
    Type.Literal('UNKNOWN_ERROR'),
    Type.Literal('RESOURCE_NOT_FOUND_ERROR'),
    Type.Literal('SYSTEM_LIMIT_ERROR'),
  ],
  { ref: 'ErrorCode' },
)

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const DescribeTableDataImportJobResultSchema = Type.Object(
  {
    jobStatus: Type.Intersect([
      TableDataImportJobStatusSchema,
      Type.Any({ description: ' The current status of the import job. ' }),
    ]),
    message: Type.Intersect([
      TableDataImportJobMessageSchema,
      Type.Any({
        description:
          ' A message providing more details about the current status of the import job. ',
      }),
    ]),
    jobMetadata: Type.Intersect([
      TableDataImportJobMetadataSchema,
      Type.Any({ description: ' The metadata about the job that was submitted for import. ' }),
    ]),
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({
          description:
            ' If job status is failed, error code to understand reason for the failure. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeTableDataImportJobResult' },
)

export type DescribeTableDataImportJobResult = Static<typeof DescribeTableDataImportJobResultSchema>

export const NameSchema = Type.String({ ref: 'Name' })

export type Name = Static<typeof NameSchema>

export const FormatSchema = Type.Union(
  [
    Type.Literal('AUTO'),
    Type.Literal('NUMBER'),
    Type.Literal('CURRENCY'),
    Type.Literal('DATE'),
    Type.Literal('TIME'),
    Type.Literal('DATE_TIME'),
    Type.Literal('PERCENTAGE'),
    Type.Literal('TEXT'),
    Type.Literal('ACCOUNTING'),
    Type.Literal('CONTACT'),
    Type.Literal('ROWLINK'),
    Type.Literal('ROWSET'),
  ],
  { ref: 'Format' },
)

export type Format = Static<typeof FormatSchema>

export const ColumnMetadataSchema = Type.Object(
  {
    name: Type.Intersect([NameSchema, Type.Any({ description: 'The name of the column.' })]),
    format: Type.Intersect([FormatSchema, Type.Any({ description: 'The format of the column.' })]),
  },
  { ref: 'ColumnMetadata', description: 'Metadata for column in the table.' },
)

export type ColumnMetadata = Static<typeof ColumnMetadataSchema>

export const ResultHeaderSchema = Type.Array(ColumnMetadataSchema, { ref: 'ResultHeader' })

export type ResultHeader = Static<typeof ResultHeaderSchema>

export const RawValueSchema = Type.String({
  ref: 'RawValue',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 32767,
})

export type RawValue = Static<typeof RawValueSchema>

export const FormattedValueSchema = Type.String({
  ref: 'FormattedValue',
  pattern: '[\\s\\S]*',
  minLength: 0,
  maxLength: 8192,
})

export type FormattedValue = Static<typeof FormattedValueSchema>

export const DataItemSchema = Type.Object(
  {
    overrideFormat: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({
          description:
            ' The overrideFormat is optional and is specified only if a particular row of data has a different format for the data than the default format defined on the screen or the table. ',
        }),
      ]),
    ),
    rawValue: Type.Optional(
      Type.Intersect([
        RawValueSchema,
        Type.Any({ description: 'The raw value of the data. e.g. jsmith@example.com' }),
      ]),
    ),
    formattedValue: Type.Optional(
      Type.Intersect([
        FormattedValueSchema,
        Type.Any({ description: 'The formatted value of the data. e.g. John Smith.' }),
      ]),
    ),
  },
  { ref: 'DataItem', description: 'The data in a particular data cell defined on the screen.' },
)

export type DataItem = Static<typeof DataItemSchema>

export const DataItemsSchema = Type.Array(DataItemSchema, { ref: 'DataItems' })

export type DataItems = Static<typeof DataItemsSchema>

export const ResultRowSchema = Type.Object(
  {
    rowId: Type.Optional(
      Type.Intersect([RowIdSchema, Type.Any({ description: 'The ID for a particular row.' })]),
    ),
    dataItems: Type.Intersect([
      DataItemsSchema,
      Type.Any({ description: 'List of all the data cells in a row.' }),
    ]),
  },
  { ref: 'ResultRow', description: 'A single row in the ResultSet.' },
)

export type ResultRow = Static<typeof ResultRowSchema>

export const ResultRowsSchema = Type.Array(ResultRowSchema, { ref: 'ResultRows' })

export type ResultRows = Static<typeof ResultRowsSchema>

export const ResultSetSchema = Type.Object(
  {
    headers: Type.Intersect([
      ResultHeaderSchema,
      Type.Any({
        description:
          '<p> List of headers for all the data cells in the block. The header identifies the name and default format of the data cell. Data cells appear in the same order in all rows as defined in the header. The names and formats are not repeated in the rows. If a particular row does not have a value for a data cell, a blank value is used. </p> <p> For example, a task list that displays the task name, due date and assigned person might have headers [ { "name": "Task Name"}, {"name": "Due Date", "format": "DATE"}, {"name": "Assigned", "format": "CONTACT"} ]. Every row in the result will have the task name as the first item, due date as the second item and assigned person as the third item. If a particular task does not have a due date, that row will still have a blank value in the second element and the assigned person will still be in the third element. </p>',
      }),
    ]),
    rows: Type.Intersect([
      ResultRowsSchema,
      Type.Any({
        description:
          ' List of rows returned by the request. Each row has a row Id and a list of data cells in that row. The data cells will be present in the same order as they are defined in the header. ',
      }),
    ]),
  },
  {
    ref: 'ResultSet',
    description:
      ' ResultSet contains the results of the request for a single block or list defined on the screen. ',
  },
)

export type ResultSet = Static<typeof ResultSetSchema>

export const ResultSetMapSchema = Type.Record(Type.String(), ResultSetSchema, {
  ref: 'ResultSetMap',
})

export type ResultSetMap = Static<typeof ResultSetMapSchema>

export const PaginationTokenSchema = Type.String({
  ref: 'PaginationToken',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 1024,
})

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const GetScreenDataResultSchema = Type.Object(
  {
    results: Type.Intersect([
      ResultSetMapSchema,
      Type.Any({ description: 'A map of all the rows on the screen keyed by block name.' }),
    ]),
    workbookCursor: Type.Intersect([
      WorkbookCursorSchema,
      Type.Any({
        description:
          ' Indicates the cursor of the workbook at which the data returned by this workbook is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the query has been loaded. ',
        }),
      ]),
    ),
  },
  { ref: 'GetScreenDataResult' },
)

export type GetScreenDataResult = Static<typeof GetScreenDataResultSchema>

export const VariableValueSchema = Type.Object(
  {
    rawValue: Type.Intersect([
      RawValueSchema,
      Type.Any({ description: 'Raw value of the variable.' }),
    ]),
  },
  {
    ref: 'VariableValue',
    description:
      'The input variables to the app to be used by the InvokeScreenAutomation action request.',
  },
)

export type VariableValue = Static<typeof VariableValueSchema>

export const InvokeScreenAutomationResultSchema = Type.Object(
  {
    workbookCursor: Type.Intersect([
      WorkbookCursorSchema,
      Type.Any({
        description: 'The updated workbook cursor after performing the automation action.',
      }),
    ]),
  },
  { ref: 'InvokeScreenAutomationResult' },
)

export type InvokeScreenAutomationResult = Static<typeof InvokeScreenAutomationResultSchema>

export const AutomationExecutionExceptionSchema = Type.Any({ ref: 'AutomationExecutionException' })

export type AutomationExecutionException = Static<typeof AutomationExecutionExceptionSchema>

export const AutomationExecutionTimeoutExceptionSchema = Type.Any({
  ref: 'AutomationExecutionTimeoutException',
})

export type AutomationExecutionTimeoutException = Static<
  typeof AutomationExecutionTimeoutExceptionSchema
>

export const ResourceIdSchema = Type.String({
  ref: 'ResourceId',
  pattern: '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}',
  minLength: 36,
  maxLength: 36,
})

export type ResourceId = Static<typeof ResourceIdSchema>

export const TableColumnNameSchema = Type.String({ ref: 'TableColumnName' })

export type TableColumnName = Static<typeof TableColumnNameSchema>

export const TableColumnSchema = Type.Object(
  {
    tableColumnId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({ description: 'The id of the column in the table.' }),
      ]),
    ),
    tableColumnName: Type.Optional(
      Type.Intersect([
        TableColumnNameSchema,
        Type.Any({ description: 'The name of the column in the table.' }),
      ]),
    ),
    format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({
          description:
            " The column level format that is applied in the table. An empty value in this field means that the column format is the default value 'AUTO'. ",
        }),
      ]),
    ),
  },
  {
    ref: 'TableColumn',
    description: 'An object that contains attributes about a single column in a table',
  },
)

export type TableColumn = Static<typeof TableColumnSchema>

export const TableColumnsSchema = Type.Array(TableColumnSchema, { ref: 'TableColumns' })

export type TableColumns = Static<typeof TableColumnsSchema>

export const ListTableColumnsResultSchema = Type.Object(
  {
    tableColumns: Type.Intersect([
      TableColumnsSchema,
      Type.Any({ description: ' The list of columns in the table. ' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
        }),
      ]),
    ),
    workbookCursor: Type.Optional(
      Type.Intersect([
        WorkbookCursorSchema,
        Type.Any({
          description:
            ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTableColumnsResult' },
)

export type ListTableColumnsResult = Static<typeof ListTableColumnsResultSchema>

export const ResourceIdsSchema = Type.Array(ResourceIdSchema, {
  ref: 'ResourceIds',
  minItems: 1,
  maxItems: 100,
})

export type ResourceIds = Static<typeof ResourceIdsSchema>

export const FormattedValuesListSchema = Type.Array(FormattedValueSchema, {
  ref: 'FormattedValuesList',
  minItems: 0,
  maxItems: 220,
})

export type FormattedValuesList = Static<typeof FormattedValuesListSchema>

export const CellSchema = Type.Object(
  {
    formula: Type.Optional(
      Type.Intersect([
        FormulaSchema,
        Type.Any({
          description:
            ' The formula contained in the cell. This field is empty if a cell does not have a formula. ',
        }),
      ]),
    ),
    format: Type.Optional(
      Type.Intersect([
        FormatSchema,
        Type.Any({
          description:
            'The format of the cell. If this field is empty, then the format is either not specified in the workbook or the format is set to AUTO.',
        }),
      ]),
    ),
    rawValue: Type.Optional(
      Type.Intersect([
        RawValueSchema,
        Type.Any({
          description:
            '<p> The raw value of the data contained in the cell. The raw value depends on the format of the data in the cell. However the attribute in the API return value is always a string containing the raw value. </p> <p> Cells with format DATE, DATE_TIME or TIME have the raw value as a floating point number where the whole number represents the number of days since 1/1/1900 and the fractional part represents the fraction of the day since midnight. For example, a cell with date 11/3/2020 has the raw value "44138". A cell with the time 9:00 AM has the raw value "0.375" and a cell with date/time value of 11/3/2020 9:00 AM has the raw value "44138.375". Notice that even though the raw value is a number in all three cases, it is still represented as a string. </p> <p> Cells with format NUMBER, CURRENCY, PERCENTAGE and ACCOUNTING have the raw value of the data as the number representing the data being displayed. For example, the number 1.325 with two decimal places in the format will have it\'s raw value as "1.325" and formatted value as "1.33". A currency value for $10 will have the raw value as "10" and formatted value as "$10.00". A value representing 20% with two decimal places in the format will have its raw value as "0.2" and the formatted value as "20.00%". An accounting value of -$25 will have "-25" as the raw value and "$ (25.00)" as the formatted value. </p> <p> Cells with format TEXT will have the raw text as the raw value. For example, a cell with text "John Smith" will have "John Smith" as both the raw value and the formatted value. </p> <p> Cells with format CONTACT will have the name of the contact as a formatted value and the email address of the contact as the raw value. For example, a contact for John Smith will have "John Smith" as the formatted value and "john.smith@example.com" as the raw value. </p> <p> Cells with format ROWLINK (aka picklist) will have the first column of the linked row as the formatted value and the row id of the linked row as the raw value. For example, a cell containing a picklist to a table that displays task status might have "Completed" as the formatted value and "row:dfcefaee-5b37-4355-8f28-40c3e4ff5dd4/ca432b2f-b8eb-431d-9fb5-cbe0342f9f03" as the raw value. </p> <p> Cells with format ROWSET (aka multi-select or multi-record picklist) will by default have the first column of each of the linked rows as the formatted value in the list, and the rowset id of the linked rows as the raw value. For example, a cell containing a multi-select picklist to a table that contains items might have "Item A", "Item B" in the formatted value list and "rows:b742c1f4-6cb0-4650-a845-35eb86fcc2bb/ [fdea123b-8f68-474a-aa8a-5ff87aa333af,6daf41f0-a138-4eee-89da-123086d36ecf]" as the raw value. </p> <p> Cells with format ATTACHMENT will have the name of the attachment as the formatted value and the attachment id as the raw value. For example, a cell containing an attachment named "image.jpeg" will have "image.jpeg" as the formatted value and "attachment:ca432b2f-b8eb-431d-9fb5-cbe0342f9f03" as the raw value. </p> <p> Cells with format AUTO or cells without any format that are auto-detected as one of the formats above will contain the raw and formatted values as mentioned above, based on the auto-detected formats. If there is no auto-detected format, the raw and formatted values will be the same as the data in the cell. </p>',
        }),
      ]),
    ),
    formattedValue: Type.Optional(
      Type.Intersect([
        FormattedValueSchema,
        Type.Any({
          description:
            '<p> The formatted value of the cell. This is the value that you see displayed in the cell in the UI. </p> <p> Note that the formatted value of a cell is always represented as a string irrespective of the data that is stored in the cell. For example, if a cell contains a date, the formatted value of the cell is the string representation of the formatted date being shown in the cell in the UI. See details in the rawValue field below for how cells of different formats will have different raw and formatted values. </p>',
        }),
      ]),
    ),
    formattedValues: Type.Optional(
      Type.Intersect([
        FormattedValuesListSchema,
        Type.Any({
          description:
            ' A list of formatted values of the cell. This field is only returned when the cell is ROWSET format (aka multi-select or multi-record picklist). Values in the list are always represented as strings. The formattedValue field will be empty if this field is returned. ',
        }),
      ]),
    ),
  },
  { ref: 'Cell', description: 'An object that represents a single cell in a table.' },
)

export type Cell = Static<typeof CellSchema>

export const CellsSchema = Type.Array(CellSchema, { ref: 'Cells' })

export type Cells = Static<typeof CellsSchema>

export const TableRowSchema = Type.Object(
  {
    rowId: Type.Intersect([
      RowIdSchema,
      Type.Any({ description: 'The id of the row in the table.' }),
    ]),
    cells: Type.Intersect([
      CellsSchema,
      Type.Any({
        description:
          'A list of cells in the table row. The cells appear in the same order as the columns of the table. ',
      }),
    ]),
  },
  {
    ref: 'TableRow',
    description: 'An object that contains attributes about a single row in a table',
  },
)

export type TableRow = Static<typeof TableRowSchema>

export const TableRowsSchema = Type.Array(TableRowSchema, { ref: 'TableRows' })

export type TableRows = Static<typeof TableRowsSchema>

export const ListTableRowsResultSchema = Type.Object(
  {
    columnIds: Type.Intersect([
      ResourceIdsSchema,
      Type.Any({
        description: ' The list of columns in the table whose row data is returned in the result. ',
      }),
    ]),
    rows: Type.Intersect([
      TableRowsSchema,
      Type.Any({
        description:
          ' The list of rows in the table. Note that this result is paginated, so this list contains a maximum of 100 rows. ',
      }),
    ]),
    rowIdsNotFound: Type.Optional(
      Type.Intersect([
        RowIdListSchema,
        Type.Any({
          description:
            ' The list of row ids included in the request that were not found in the table. ',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
        }),
      ]),
    ),
    workbookCursor: Type.Intersect([
      WorkbookCursorSchema,
      Type.Any({
        description:
          ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
      }),
    ]),
  },
  { ref: 'ListTableRowsResult' },
)

export type ListTableRowsResult = Static<typeof ListTableRowsResultSchema>

export const TableNameSchema = Type.String({ ref: 'TableName' })

export type TableName = Static<typeof TableNameSchema>

export const TableSchema = Type.Object(
  {
    tableId: Type.Optional(
      Type.Intersect([ResourceIdSchema, Type.Any({ description: 'The id of the table.' })]),
    ),
    tableName: Type.Optional(
      Type.Intersect([TableNameSchema, Type.Any({ description: 'The name of the table.' })]),
    ),
  },
  { ref: 'Table', description: 'An object representing the properties of a table in a workbook.' },
)

export type Table = Static<typeof TableSchema>

export const TablesSchema = Type.Array(TableSchema, { ref: 'Tables' })

export type Tables = Static<typeof TablesSchema>

export const ListTablesResultSchema = Type.Object(
  {
    tables: Type.Intersect([
      TablesSchema,
      Type.Any({ description: ' The list of tables in the workbook. ' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
        }),
      ]),
    ),
    workbookCursor: Type.Optional(
      Type.Intersect([
        WorkbookCursorSchema,
        Type.Any({
          description:
            ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
        }),
      ]),
    ),
  },
  { ref: 'ListTablesResult' },
)

export type ListTablesResult = Static<typeof ListTablesResultSchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^[^\\n\\r\\x00\\x08\\x0B\\x0C\\x0E\\x1F]*$',
  minLength: 1,
  maxLength: 100,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagsMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagsMap',
  maxProperties: 100,
  description: 'A string to string map representing tags',
})

export type TagsMap = Static<typeof TagsMapSchema>

export const ListTagsForResourceResultSchema = Type.Object(
  {
    tags: Type.Optional(
      Type.Intersect([TagsMapSchema, Type.Any({ description: "The resource's tags." })]),
    ),
  },
  { ref: 'ListTagsForResourceResult' },
)

export type ListTagsForResourceResult = Static<typeof ListTagsForResourceResultSchema>

export const QueryTableRowsResultSchema = Type.Object(
  {
    columnIds: Type.Intersect([
      ResourceIdsSchema,
      Type.Any({
        description: ' The list of columns in the table whose row data is returned in the result. ',
      }),
    ]),
    rows: Type.Intersect([
      TableRowsSchema,
      Type.Any({ description: ' The list of rows in the table that match the query filter. ' }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            ' Provides the pagination token to load the next page if there are more results matching the request. If a pagination token is not present in the response, it means that all data matching the request has been loaded. ',
        }),
      ]),
    ),
    workbookCursor: Type.Intersect([
      WorkbookCursorSchema,
      Type.Any({
        description:
          ' Indicates the cursor of the workbook at which the data returned by this request is read. Workbook cursor keeps increasing with every update and the increments are not sequential. ',
      }),
    ]),
  },
  { ref: 'QueryTableRowsResult' },
)

export type QueryTableRowsResult = Static<typeof QueryTableRowsResultSchema>

export const JobIdSchema = Type.String({
  ref: 'JobId',
  pattern: '^[^\\n\\r\\x00\\x08\\x0B\\x0C\\x0E\\x1F]*$',
  minLength: 1,
  maxLength: 100,
})

export type JobId = Static<typeof JobIdSchema>

export const StartTableDataImportJobResultSchema = Type.Object(
  {
    jobId: Type.Intersect([
      JobIdSchema,
      Type.Any({
        description:
          ' The id that is assigned to this import job. Future requests to find out the status of this import job need to send this id in the appropriate parameter in the request. ',
      }),
    ]),
    jobStatus: Type.Intersect([
      TableDataImportJobStatusSchema,
      Type.Any({
        description: ' The status of the import job immediately after submitting the request. ',
      }),
    ]),
  },
  { ref: 'StartTableDataImportJobResult' },
)

export type StartTableDataImportJobResult = Static<typeof StartTableDataImportJobResultSchema>

export const TagResourceResultSchema = Type.Object({}, { ref: 'TagResourceResult' })

export type TagResourceResult = Static<typeof TagResourceResultSchema>

export const UntagResourceResultSchema = Type.Object({}, { ref: 'UntagResourceResult' })

export type UntagResourceResult = Static<typeof UntagResourceResultSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^[^\\n\\r\\x00\\x08\\x0B\\x0C\\x0E\\x1F]*$',
  minLength: 1,
  maxLength: 100,
})

export type TagKey = Static<typeof TagKeySchema>

export const CreateRowDataListSchema = Type.Array(CreateRowDataSchema, {
  ref: 'CreateRowDataList',
  minItems: 1,
  maxItems: 100,
})

export type CreateRowDataList = Static<typeof CreateRowDataListSchema>

export const ClientRequestTokenSchema = Type.String({
  ref: 'ClientRequestToken',
  pattern: '^(?!\\s*$).+',
  minLength: 32,
  maxLength: 64,
})

export type ClientRequestToken = Static<typeof ClientRequestTokenSchema>

export const BatchCreateTableRowsRequestSchema = Type.Object(
  {
    rowsToCreate: Type.Intersect([
      CreateRowDataListSchema,
      Type.Any({
        description:
          '<p> The list of rows to create at the end of the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request and the cells to create for that row. You need to specify at least one item in this list. </p> <p> Note that if one of the column ids in any of the rows in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
      }),
    ]),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p> The request token for performing the batch create operation. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the operation again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        }),
      ]),
    ),
  },
  { ref: 'BatchCreateTableRowsRequest' },
)

export type BatchCreateTableRowsRequest = Static<typeof BatchCreateTableRowsRequestSchema>

export const BatchDeleteTableRowsRequestSchema = Type.Object(
  {
    rowIds: Type.Intersect([
      RowIdListSchema,
      Type.Any({
        description:
          '<p> The list of row ids to delete from the table. You need to specify at least one row id in this list. </p> <p> Note that if one of the row ids provided in the request does not exist in the table, then the request fails and no rows are deleted from the table. </p>',
      }),
    ]),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p> The request token for performing the delete action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeleteTableRowsRequest' },
)

export type BatchDeleteTableRowsRequest = Static<typeof BatchDeleteTableRowsRequestSchema>

export const UpdateRowDataListSchema = Type.Array(UpdateRowDataSchema, {
  ref: 'UpdateRowDataList',
  minItems: 1,
  maxItems: 100,
})

export type UpdateRowDataList = Static<typeof UpdateRowDataListSchema>

export const BatchUpdateTableRowsRequestSchema = Type.Object(
  {
    rowsToUpdate: Type.Intersect([
      UpdateRowDataListSchema,
      Type.Any({
        description:
          '<p> The list of rows to update in the table. Each item in this list needs to contain the row id to update along with the map of column id to cell values for each column in that row that needs to be updated. You need to specify at least one row in this list, and for each row, you need to specify at least one column to update. </p> <p> Note that if one of the row or column ids in the request does not exist in the table, then the request fails and no updates are made to the table. </p>',
      }),
    ]),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        }),
      ]),
    ),
  },
  { ref: 'BatchUpdateTableRowsRequest' },
)

export type BatchUpdateTableRowsRequest = Static<typeof BatchUpdateTableRowsRequestSchema>

export const UpsertRowDataListSchema = Type.Array(UpsertRowDataSchema, { ref: 'UpsertRowDataList' })

export type UpsertRowDataList = Static<typeof UpsertRowDataListSchema>

export const BatchUpsertTableRowsRequestSchema = Type.Object(
  {
    rowsToUpsert: Type.Intersect([
      UpsertRowDataListSchema,
      Type.Any({
        description:
          '<p> The list of rows to upsert in the table. Each item in this list needs to have a batch item id to uniquely identify the element in the request, a filter expression to find the rows to update for that element and the cell values to set for each column in the upserted rows. You need to specify at least one item in this list. </p> <p> Note that if one of the filter formulas in the request fails to evaluate because of an error or one of the column ids in any of the rows does not exist in the table, then the request fails and no updates are made to the table. </p>',
      }),
    ]),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        }),
      ]),
    ),
  },
  { ref: 'BatchUpsertTableRowsRequest' },
)

export type BatchUpsertTableRowsRequest = Static<typeof BatchUpsertTableRowsRequestSchema>

export const DescribeTableDataImportJobRequestSchema = Type.Object(
  {},
  { ref: 'DescribeTableDataImportJobRequest' },
)

export type DescribeTableDataImportJobRequest = Static<
  typeof DescribeTableDataImportJobRequestSchema
>

export const VariableValueMapSchema = Type.Record(Type.String(), VariableValueSchema, {
  ref: 'VariableValueMap',
})

export type VariableValueMap = Static<typeof VariableValueMapSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const GetScreenDataRequestSchema = Type.Object(
  {
    workbookId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the workbook that contains the screen.' }),
    ]),
    appId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the app that contains the screen.' }),
    ]),
    screenId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The ID of the screen.' }),
    ]),
    variables: Type.Optional(
      Type.Intersect([
        VariableValueMapSchema,
        Type.Any({
          description:
            ' Variables are optional and are needed only if the screen requires them to render correctly. Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. ',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            "<p> The number of results to be returned on a single page. Specify a number between 1 and 100. The maximum value is 100. </p> <p> This parameter is optional. If you don't specify this parameter, the default page size is 100. </p>",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
        }),
      ]),
    ),
  },
  { ref: 'GetScreenDataRequest' },
)

export type GetScreenDataRequest = Static<typeof GetScreenDataRequestSchema>

export const ImportSourceDataFormatSchema = Type.Literal('DELIMITED_TEXT', {
  ref: 'ImportSourceDataFormat',
})

export type ImportSourceDataFormat = Static<typeof ImportSourceDataFormatSchema>

export const InvokeScreenAutomationRequestSchema = Type.Object(
  {
    variables: Type.Optional(
      Type.Intersect([
        VariableValueMapSchema,
        Type.Any({
          description:
            ' Variables are specified as a map where the key is the name of the variable as defined on the screen. The value is an object which currently has only one property, rawValue, which holds the value of the variable to be passed to the screen. Any variables defined in a screen are required to be passed in the call. ',
        }),
      ]),
    ),
    rowId: Type.Optional(
      Type.Intersect([
        RowIdSchema,
        Type.Any({
          description:
            ' The row ID for the automation if the automation is defined inside a block with source or list. ',
        }),
      ]),
    ),
    clientRequestToken: Type.Optional(
      Type.Intersect([
        ClientRequestTokenSchema,
        Type.Any({
          description:
            '<p> The request token for performing the automation action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will return the response of the previous call rather than performing the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
        }),
      ]),
    ),
  },
  { ref: 'InvokeScreenAutomationRequest' },
)

export type InvokeScreenAutomationRequest = Static<typeof InvokeScreenAutomationRequestSchema>

export const ListTableColumnsRequestSchema = Type.Object({}, { ref: 'ListTableColumnsRequest' })

export type ListTableColumnsRequest = Static<typeof ListTableColumnsRequestSchema>

export const ListTableRowsRequestSchema = Type.Object(
  {
    rowIds: Type.Optional(
      Type.Intersect([
        RowIdListSchema,
        Type.Any({
          description:
            ' This parameter is optional. If one or more row ids are specified in this list, then only the specified row ids are returned in the result. If no row ids are specified here, then all the rows in the table are returned. ',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: 'The maximum number of rows to return in each page of the results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
        }),
      ]),
    ),
  },
  { ref: 'ListTableRowsRequest' },
)

export type ListTableRowsRequest = Static<typeof ListTableRowsRequestSchema>

export const ListTablesRequestSchema = Type.Object({}, { ref: 'ListTablesRequest' })

export type ListTablesRequest = Static<typeof ListTablesRequestSchema>

export const ResourceArnSchema = Type.String({
  ref: 'ResourceArn',
  pattern: '^arn:aws:honeycode:.+:[0-9]{12}:.+:.+$',
  minLength: 1,
  maxLength: 256,
})

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const QueryTableRowsRequestSchema = Type.Object(
  {
    filterFormula: Type.Intersect([
      FilterSchema,
      Type.Any({
        description:
          'An object that represents a filter formula along with the id of the context row under which the filter function needs to evaluate.',
      }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description: 'The maximum number of rows to return in each page of the results.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            '<p> This parameter is optional. If a nextToken is not specified, the API returns the first page of data. </p> <p> Pagination tokens expire after 1 hour. If you use a token that was returned more than an hour back, the API will throw ValidationException. </p>',
        }),
      ]),
    ),
  },
  { ref: 'QueryTableRowsRequest' },
)

export type QueryTableRowsRequest = Static<typeof QueryTableRowsRequestSchema>

export const StartTableDataImportJobRequestSchema = Type.Object(
  {
    dataSource: Type.Intersect([
      ImportDataSourceSchema,
      Type.Any({
        description:
          ' The source of the data that is being imported. The size of source must be no larger than 100 MB. Source must have no more than 100,000 cells and no more than 1,000 rows. ',
      }),
    ]),
    dataFormat: Type.Intersect([
      ImportSourceDataFormatSchema,
      Type.Any({
        description:
          ' The format of the data that is being imported. Currently the only option supported is "DELIMITED_TEXT". ',
      }),
    ]),
    importOptions: Type.Intersect([
      ImportOptionsSchema,
      Type.Any({ description: ' The options for customizing this import request. ' }),
    ]),
    clientRequestToken: Type.Intersect([
      ClientRequestTokenSchema,
      Type.Any({
        description:
          '<p> The request token for performing the update action. Request tokens help to identify duplicate requests. If a call times out or fails due to a transient error like a failed network connection, you can retry the call with the same request token. The service ensures that if the first call using that request token is successfully performed, the second call will not perform the action again. </p> <p> Note that request tokens are valid only for a few minutes. You cannot use request tokens to dedupe requests spanning hours or days. </p>',
      }),
    ]),
  },
  { ref: 'StartTableDataImportJobRequest' },
)

export type StartTableDataImportJobRequest = Static<typeof StartTableDataImportJobRequestSchema>

export const TagKeysListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeysList',
  maxItems: 100,
  description: 'A list of tag keys',
})

export type TagKeysList = Static<typeof TagKeysListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    tags: Type.Intersect([
      TagsMapSchema,
      Type.Any({ description: 'A list of tags to apply to the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const VariableNameSchema = Type.String({
  ref: 'VariableName',
  pattern: '^(?!\\s*$).+',
  minLength: 1,
  maxLength: 255,
})

export type VariableName = Static<typeof VariableNameSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
