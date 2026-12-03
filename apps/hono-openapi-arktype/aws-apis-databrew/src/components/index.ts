import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const RecipeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'RecipeName' })

export type RecipeName = typeof RecipeNameSchema.infer

export const ErrorCodeSchema = type('string')
  .and(/^[1-5][0-9][0-9]$/)
  .configure({ ref: 'ErrorCode' })

export type ErrorCode = typeof ErrorCodeSchema.infer

export const RecipeErrorMessageSchema = type('string').configure({ ref: 'RecipeErrorMessage' })

export type RecipeErrorMessage = typeof RecipeErrorMessageSchema.infer

export const RecipeVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .configure({ ref: 'RecipeVersion' })

export type RecipeVersion = typeof RecipeVersionSchema.infer

export const RecipeVersionErrorDetailSchema = type({
  'ErrorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe('The HTTP status code for the error.'),
  ),
  'ErrorMessage?': type(RecipeErrorMessageSchema).and(
    type('unknown').describe('The text of the error message.'),
  ),
  'RecipeVersion?': type(RecipeVersionSchema).and(
    type('unknown').describe('The identifier for the recipe version associated with this error.'),
  ),
})
  .describe('Represents any errors encountered when attempting to delete multiple recipe versions.')
  .configure({ ref: 'RecipeVersionErrorDetail' })

export type RecipeVersionErrorDetail = typeof RecipeVersionErrorDetailSchema.infer

export const RecipeErrorListSchema = type(RecipeVersionErrorDetailSchema)
  .array()
  .configure({ ref: 'RecipeErrorList' })

export type RecipeErrorList = typeof RecipeErrorListSchema.infer

export const BatchDeleteRecipeVersionResponseSchema = type({
  Name: type(RecipeNameSchema).and(
    type('unknown').describe('The name of the recipe that was modified.'),
  ),
  'Errors?': type(RecipeErrorListSchema).and(
    type('unknown').describe(
      'Errors, if any, that occurred while attempting to delete the recipe versions.',
    ),
  ),
}).configure({ ref: 'BatchDeleteRecipeVersionResponse' })

export type BatchDeleteRecipeVersionResponse = typeof BatchDeleteRecipeVersionResponseSchema.infer

export const ConflictExceptionSchema = type('unknown').configure({ ref: 'ConflictException' })

export type ConflictException = typeof ConflictExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ValidationExceptionSchema = type('unknown').configure({ ref: 'ValidationException' })

export type ValidationException = typeof ValidationExceptionSchema.infer

export const DatasetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'DatasetName' })

export type DatasetName = typeof DatasetNameSchema.infer

export const CreateDatasetResponseSchema = type({
  Name: type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset that you created.'),
  ),
}).configure({ ref: 'CreateDatasetResponse' })

export type CreateDatasetResponse = typeof CreateDatasetResponseSchema.infer

export const MultiLineSchema = type('boolean').configure({ ref: 'MultiLine' })

export type MultiLine = typeof MultiLineSchema.infer

export const JsonOptionsSchema = type({
  'MultiLine?': type(MultiLineSchema).and(
    type('unknown').describe(
      'A value that specifies whether JSON input contains embedded new line characters.',
    ),
  ),
})
  .describe(
    'Represents the JSON-specific options that define how input is to be interpreted by Glue DataBrew.',
  )
  .configure({ ref: 'JsonOptions' })

export type JsonOptions = typeof JsonOptionsSchema.infer

export const SheetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 31 || ctx.mustBe('at most 31 characters'))
  .configure({ ref: 'SheetName' })

export type SheetName = typeof SheetNameSchema.infer

export const SheetNameListSchema = type(type(SheetNameSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'SheetNameList' })

export type SheetNameList = typeof SheetNameListSchema.infer

export const SheetIndexSchema = type('number.integer >= 0 & number.integer <= 200').configure({
  ref: 'SheetIndex',
})

export type SheetIndex = typeof SheetIndexSchema.infer

export const SheetIndexListSchema = type(type(SheetIndexSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'SheetIndexList' })

export type SheetIndexList = typeof SheetIndexListSchema.infer

export const HeaderRowSchema = type('boolean').configure({ ref: 'HeaderRow' })

export type HeaderRow = typeof HeaderRowSchema.infer

export const ExcelOptionsSchema = type({
  'SheetNames?': type(SheetNameListSchema).and(
    type('unknown').describe(
      'One or more named sheets in the Excel file that will be included in the dataset.',
    ),
  ),
  'SheetIndexes?': type(SheetIndexListSchema).and(
    type('unknown').describe(
      'One or more sheet numbers in the Excel file that will be included in the dataset.',
    ),
  ),
  'HeaderRow?': type(HeaderRowSchema).and(
    type('unknown').describe(
      'A variable that specifies whether the first row in the file is parsed as the header. If this value is false, column names are auto-generated.',
    ),
  ),
})
  .describe(
    'Represents a set of options that define how DataBrew will interpret a Microsoft Excel file when creating a dataset from that file.',
  )
  .configure({ ref: 'ExcelOptions' })

export type ExcelOptions = typeof ExcelOptionsSchema.infer

export const DelimiterSchema = type('string')
  .narrow((data, ctx) => [...data].length === 1 || ctx.mustBe('exactly 1 character'))
  .configure({ ref: 'Delimiter' })

export type Delimiter = typeof DelimiterSchema.infer

export const CsvOptionsSchema = type({
  'Delimiter?': type(DelimiterSchema).and(
    type('unknown').describe(
      'A single character that specifies the delimiter being used in the CSV file.',
    ),
  ),
  'HeaderRow?': type(HeaderRowSchema).and(
    type('unknown').describe(
      'A variable that specifies whether the first row in the file is parsed as the header. If this value is false, column names are auto-generated.',
    ),
  ),
})
  .describe(
    'Represents a set of options that define how DataBrew will read a comma-separated value (CSV) file when creating a dataset from that file.',
  )
  .configure({ ref: 'CsvOptions' })

export type CsvOptions = typeof CsvOptionsSchema.infer

export const BucketSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
  .configure({ ref: 'Bucket' })

export type Bucket = typeof BucketSchema.infer

export const KeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1280 || ctx.mustBe('at most 1280 characters'))
  .configure({ ref: 'Key' })

export type Key = typeof KeySchema.infer

export const BucketOwnerSchema = type('string')
  .and(/^[0-9]{12}$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
  .configure({ ref: 'BucketOwner' })

export type BucketOwner = typeof BucketOwnerSchema.infer

export const S3LocationSchema = type({
  Bucket: type(BucketSchema).and(type('unknown').describe('The Amazon S3 bucket name.')),
  'Key?': type(KeySchema).and(
    type('unknown').describe('The unique name of the object in the bucket.'),
  ),
  'BucketOwner?': type(BucketOwnerSchema).and(
    type('unknown').describe('The Amazon Web Services account ID of the bucket owner.'),
  ),
})
  .describe(
    'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
  )
  .configure({ ref: 'S3Location' })

export type S3Location = typeof S3LocationSchema.infer

export const CatalogIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'CatalogId' })

export type CatalogId = typeof CatalogIdSchema.infer

export const DatabaseNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'DatabaseName' })

export type DatabaseName = typeof DatabaseNameSchema.infer

export const TableNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'TableName' })

export type TableName = typeof TableNameSchema.infer

export const DataCatalogInputDefinitionSchema = type({
  'CatalogId?': type(CatalogIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the Amazon Web Services account that holds the Data Catalog that stores the data.',
    ),
  ),
  DatabaseName: type(DatabaseNameSchema).and(
    type('unknown').describe('The name of a database in the Data Catalog.'),
  ),
  TableName: type(TableNameSchema).and(
    type('unknown').describe(
      'The name of a database table in the Data Catalog. This table corresponds to a DataBrew dataset.',
    ),
  ),
  'TempDirectory?': type(S3LocationSchema).and(
    type('unknown').describe(
      'Represents an Amazon location where DataBrew can store intermediate results.',
    ),
  ),
})
  .describe(
    'Represents how metadata stored in the Glue Data Catalog is defined in a DataBrew dataset. ',
  )
  .configure({ ref: 'DataCatalogInputDefinition' })

export type DataCatalogInputDefinition = typeof DataCatalogInputDefinitionSchema.infer

export const GlueConnectionNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'GlueConnectionName' })

export type GlueConnectionName = typeof GlueConnectionNameSchema.infer

export const DatabaseTableNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'DatabaseTableName' })

export type DatabaseTableName = typeof DatabaseTableNameSchema.infer

export const QueryStringSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
  .configure({ ref: 'QueryString' })

export type QueryString = typeof QueryStringSchema.infer

export const DatabaseInputDefinitionSchema = type({
  GlueConnectionName: type(GlueConnectionNameSchema).and(
    type('unknown').describe(
      'The Glue Connection that stores the connection information for the target database.',
    ),
  ),
  'DatabaseTableName?': type(DatabaseTableNameSchema).and(
    type('unknown').describe('The table within the target database.'),
  ),
  'TempDirectory?': S3LocationSchema,
  'QueryString?': type(QueryStringSchema).and(
    type('unknown').describe(
      'Custom SQL to run against the provided Glue connection. This SQL will be used as the input for DataBrew projects and jobs.',
    ),
  ),
})
  .describe('Connection information for dataset input files stored in a database.')
  .configure({ ref: 'DatabaseInputDefinition' })

export type DatabaseInputDefinition = typeof DatabaseInputDefinitionSchema.infer

export const ArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'Arn' })

export type Arn = typeof ArnSchema.infer

export const MetadataSchema = type({
  'SourceArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) associated with the dataset. Currently, DataBrew only supports ARNs from Amazon AppFlow.',
    ),
  ),
})
  .describe('Contains additional resource information needed for specific datasets.')
  .configure({ ref: 'Metadata' })

export type Metadata = typeof MetadataSchema.infer

export const ExpressionSchema = type('string')
  .and(/^[<>0-9A-Za-z_.,:)(!= ]+$/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'Expression' })

export type Expression = typeof ExpressionSchema.infer

export const ConditionValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ConditionValue' })

export type ConditionValue = typeof ConditionValueSchema.infer

export const ValuesMapSchema = type({ '[string]': ConditionValueSchema }).configure({
  ref: 'ValuesMap',
})

export type ValuesMap = typeof ValuesMapSchema.infer

export const FilterExpressionSchema = type({
  Expression: type(ExpressionSchema).and(
    type('unknown').describe(
      'The expression which includes condition names followed by substitution variables, possibly grouped and combined with other conditions. For example, "(starts_with :prefix1 or starts_with :prefix2) and (ends_with :suffix1 or ends_with :suffix2)". Substitution variables should start with \':\' symbol.',
    ),
  ),
  ValuesMap: type(ValuesMapSchema).and(
    type('unknown').describe(
      'The map of substitution variable names to their values used in this filter expression.',
    ),
  ),
})
  .describe(
    'Represents a structure for defining parameter conditions. Supported conditions are described here: <a href="https://docs.aws.amazon.com/databrew/latest/dg/datasets.multiple-files.html#conditions.for.dynamic.datasets">Supported conditions for dynamic datasets</a> in the <i>Glue DataBrew Developer Guide</i>.',
  )
  .configure({ ref: 'FilterExpression' })

export type FilterExpression = typeof FilterExpressionSchema.infer

export const MaxFilesSchema = type('number.integer >= 1').configure({ ref: 'MaxFiles' })

export type MaxFiles = typeof MaxFilesSchema.infer

export const OrderedBySchema = type("'LAST_MODIFIED_DATE'").configure({ ref: 'OrderedBy' })

export type OrderedBy = typeof OrderedBySchema.infer

export const OrderSchema = type("'DESCENDING' | 'ASCENDING'").configure({ ref: 'Order' })

export type Order = typeof OrderSchema.infer

export const FilesLimitSchema = type({
  MaxFiles: type(MaxFilesSchema).and(
    type('unknown').describe('The number of Amazon S3 files to select.'),
  ),
  'OrderedBy?': type(OrderedBySchema).and(
    type('unknown').describe(
      "A criteria to use for Amazon S3 files sorting before their selection. By default uses LAST_MODIFIED_DATE as a sorting criteria. Currently it's the only allowed value.",
    ),
  ),
  'Order?': type(OrderSchema).and(
    type('unknown').describe(
      'A criteria to use for Amazon S3 files sorting before their selection. By default uses DESCENDING order, i.e. most recent files are selected first. Another possible value is ASCENDING.',
    ),
  ),
})
  .describe(
    'Represents a limit imposed on number of Amazon S3 files that should be selected for a dataset from a connected Amazon S3 path.',
  )
  .configure({ ref: 'FilesLimit' })

export type FilesLimit = typeof FilesLimitSchema.infer

export const PathParameterNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'PathParameterName' })

export type PathParameterName = typeof PathParameterNameSchema.infer

export const ParameterTypeSchema = type("'Datetime' | 'Number' | 'String'").configure({
  ref: 'ParameterType',
})

export type ParameterType = typeof ParameterTypeSchema.infer

export const DatetimeFormatSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'DatetimeFormat' })

export type DatetimeFormat = typeof DatetimeFormatSchema.infer

export const TimezoneOffsetSchema = type('string')
  .and(/^(Z|[-+](\d|\d{2}|\d{2}:?\d{2}))$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'))
  .configure({ ref: 'TimezoneOffset' })

export type TimezoneOffset = typeof TimezoneOffsetSchema.infer

export const LocaleCodeSchema = type('string')
  .and(/^[A-Za-z0-9_\.#@\-]+$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'LocaleCode' })

export type LocaleCode = typeof LocaleCodeSchema.infer

export const DatetimeOptionsSchema = type({
  Format: type(DatetimeFormatSchema).and(
    type('unknown').describe(
      'Required option, that defines the datetime format used for a date parameter in the Amazon S3 path. Should use only supported datetime specifiers and separation characters, all literal a-z or A-Z characters should be escaped with single quotes. E.g. "MM.dd.yyyy-\'at\'-HH:mm".',
    ),
  ),
  'TimezoneOffset?': type(TimezoneOffsetSchema).and(
    type('unknown').describe(
      "Optional value for a timezone offset of the datetime parameter value in the Amazon S3 path. Shouldn't be used if Format for this parameter includes timezone fields. If no offset specified, UTC is assumed.",
    ),
  ),
  'LocaleCode?': type(LocaleCodeSchema).and(
    type('unknown').describe(
      'Optional value for a non-US locale code, needed for correct interpretation of some date formats.',
    ),
  ),
})
  .describe(
    'Represents additional options for correct interpretation of datetime parameters used in the Amazon S3 path of a dataset.',
  )
  .configure({ ref: 'DatetimeOptions' })

export type DatetimeOptions = typeof DatetimeOptionsSchema.infer

export const CreateColumnSchema = type('boolean').configure({ ref: 'CreateColumn' })

export type CreateColumn = typeof CreateColumnSchema.infer

export const DatasetParameterSchema = type({
  Name: type(PathParameterNameSchema).and(
    type('unknown').describe(
      "The name of the parameter that is used in the dataset's Amazon S3 path.",
    ),
  ),
  Type: type(ParameterTypeSchema).and(
    type('unknown').describe(
      "The type of the dataset parameter, can be one of a 'String', 'Number' or 'Datetime'.",
    ),
  ),
  'DatetimeOptions?': type(DatetimeOptionsSchema).and(
    type('unknown').describe(
      'Additional parameter options such as a format and a timezone. Required for datetime parameters.',
    ),
  ),
  'CreateColumn?': type(CreateColumnSchema).and(
    type('unknown').describe(
      'Optional boolean value that defines whether the captured value of this parameter should be used to create a new column in a dataset.',
    ),
  ),
  'Filter?': type(FilterExpressionSchema).and(
    type('unknown').describe(
      'The optional filter expression structure to apply additional matching criteria to the parameter.',
    ),
  ),
})
  .describe(
    'Represents a dataset parameter that defines type and conditions for a parameter in the Amazon S3 path of the dataset.',
  )
  .configure({ ref: 'DatasetParameter' })

export type DatasetParameter = typeof DatasetParameterSchema.infer

export const PathParametersMapSchema = type({ '[string]': DatasetParameterSchema })
  .describe(
    'A structure that map names of parameters used in the Amazon S3 path of a dataset to their definitions. A definition includes parameter type and conditions.',
  )
  .configure({ ref: 'PathParametersMap' })

export type PathParametersMap = typeof PathParametersMapSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const ServiceQuotaExceededExceptionSchema = type('unknown').configure({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = typeof ServiceQuotaExceededExceptionSchema.infer

export const JobNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 240 || ctx.mustBe('at most 240 characters'))
  .configure({ ref: 'JobName' })

export type JobName = typeof JobNameSchema.infer

export const CreateProfileJobResponseSchema = type({
  Name: type(JobNameSchema).and(type('unknown').describe('The name of the job that was created.')),
}).configure({ ref: 'CreateProfileJobResponse' })

export type CreateProfileJobResponse = typeof CreateProfileJobResponseSchema.infer

export const StatisticSchema = type('string')
  .and(/^[A-Z\_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'Statistic' })

export type Statistic = typeof StatisticSchema.infer

export const StatisticListSchema = type(type(StatisticSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'StatisticList' })

export type StatisticList = typeof StatisticListSchema.infer

export const ParameterValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
  .configure({ ref: 'ParameterValue' })

export type ParameterValue = typeof ParameterValueSchema.infer

export const ParameterMapSchema = type({ '[string]': ParameterValueSchema }).configure({
  ref: 'ParameterMap',
})

export type ParameterMap = typeof ParameterMapSchema.infer

export const StatisticOverrideSchema = type({
  Statistic: type(StatisticSchema).and(type('unknown').describe('The name of an evaluation')),
  Parameters: type(ParameterMapSchema).and(
    type('unknown').describe('A map that includes overrides of an evaluation’s parameters.'),
  ),
})
  .describe('Override of a particular evaluation for a profile job. ')
  .configure({ ref: 'StatisticOverride' })

export type StatisticOverride = typeof StatisticOverrideSchema.infer

export const StatisticOverrideListSchema = type(type(StatisticOverrideSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'StatisticOverrideList' })

export type StatisticOverrideList = typeof StatisticOverrideListSchema.infer

export const StatisticsConfigurationSchema = type({
  'IncludedStatistics?': type(StatisticListSchema).and(
    type('unknown').describe(
      'List of included evaluations. When the list is undefined, all supported evaluations will be included.',
    ),
  ),
  'Overrides?': type(StatisticOverrideListSchema).and(
    type('unknown').describe('List of overrides for evaluations.'),
  ),
})
  .describe(
    'Configuration of evaluations for a profile job. This configuration can be used to select evaluations and override the parameters of selected evaluations. ',
  )
  .configure({ ref: 'StatisticsConfiguration' })

export type StatisticsConfiguration = typeof StatisticsConfigurationSchema.infer

export const ColumnNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ColumnName' })

export type ColumnName = typeof ColumnNameSchema.infer

export const ColumnSelectorSchema = type({
  'Regex?': type(ColumnNameSchema).and(
    type('unknown').describe('A regular expression for selecting a column from a dataset.'),
  ),
  'Name?': type(ColumnNameSchema).and(
    type('unknown').describe('The name of a column from a dataset.'),
  ),
})
  .describe(
    'Selector of a column from a dataset for profile job configuration. One selector includes either a column name or a regular expression.',
  )
  .configure({ ref: 'ColumnSelector' })

export type ColumnSelector = typeof ColumnSelectorSchema.infer

export const ColumnSelectorListSchema = type(type(ColumnSelectorSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'ColumnSelectorList' })

export type ColumnSelectorList = typeof ColumnSelectorListSchema.infer

export const ColumnStatisticsConfigurationSchema = type({
  'Selectors?': type(ColumnSelectorListSchema).and(
    type('unknown').describe(
      'List of column selectors. Selectors can be used to select columns from the dataset. When selectors are undefined, configuration will be applied to all supported columns. ',
    ),
  ),
  Statistics: type(StatisticsConfigurationSchema).and(
    type('unknown').describe(
      'Configuration for evaluations. Statistics can be used to select evaluations and override parameters of evaluations. ',
    ),
  ),
})
  .describe(
    'Configuration for column evaluations for a profile job. ColumnStatisticsConfiguration can be used to select evaluations and override parameters of evaluations for particular columns. ',
  )
  .configure({ ref: 'ColumnStatisticsConfiguration' })

export type ColumnStatisticsConfiguration = typeof ColumnStatisticsConfigurationSchema.infer

export const ColumnStatisticsConfigurationListSchema = type(
  type(ColumnStatisticsConfigurationSchema).array(),
)
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'ColumnStatisticsConfigurationList' })

export type ColumnStatisticsConfigurationList = typeof ColumnStatisticsConfigurationListSchema.infer

export const EntityTypeSchema = type('string')
  .and(/^[A-Z_][A-Z\\d_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'EntityType' })

export type EntityType = typeof EntityTypeSchema.infer

export const EntityTypeListSchema = type(type(EntityTypeSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'EntityTypeList' })

export type EntityTypeList = typeof EntityTypeListSchema.infer

export const AllowedStatisticsSchema = type({
  Statistics: type(StatisticListSchema).and(
    type('unknown').describe(
      'One or more column statistics to allow for columns that contain detected entities.',
    ),
  ),
})
  .describe(
    'Configuration of statistics that are allowed to be run on columns that contain detected entities. When undefined, no statistics will be computed on columns that contain detected entities.',
  )
  .configure({ ref: 'AllowedStatistics' })

export type AllowedStatistics = typeof AllowedStatisticsSchema.infer

export const AllowedStatisticListSchema = type(type(AllowedStatisticsSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'AllowedStatisticList' })

export type AllowedStatisticList = typeof AllowedStatisticListSchema.infer

export const EntityDetectorConfigurationSchema = type({
  EntityTypes: type(EntityTypeListSchema).and(
    type('unknown').describe(
      '<p>Entity types to detect. Can be any of the following:</p> <ul> <li> <p>USA_SSN</p> </li> <li> <p>EMAIL</p> </li> <li> <p>USA_ITIN</p> </li> <li> <p>USA_PASSPORT_NUMBER</p> </li> <li> <p>PHONE_NUMBER</p> </li> <li> <p>USA_DRIVING_LICENSE</p> </li> <li> <p>BANK_ACCOUNT</p> </li> <li> <p>CREDIT_CARD</p> </li> <li> <p>IP_ADDRESS</p> </li> <li> <p>MAC_ADDRESS</p> </li> <li> <p>USA_DEA_NUMBER</p> </li> <li> <p>USA_HCPCS_CODE</p> </li> <li> <p>USA_NATIONAL_PROVIDER_IDENTIFIER</p> </li> <li> <p>USA_NATIONAL_DRUG_CODE</p> </li> <li> <p>USA_HEALTH_INSURANCE_CLAIM_NUMBER</p> </li> <li> <p>USA_MEDICARE_BENEFICIARY_IDENTIFIER</p> </li> <li> <p>USA_CPT_CODE</p> </li> <li> <p>PERSON_NAME</p> </li> <li> <p>DATE</p> </li> </ul> <p>The Entity type group USA_ALL is also supported, and includes all of the above entity types except PERSON_NAME and DATE.</p>',
    ),
  ),
  'AllowedStatistics?': type(AllowedStatisticListSchema).and(
    type('unknown').describe(
      'Configuration of statistics that are allowed to be run on columns that contain detected entities. When undefined, no statistics will be computed on columns that contain detected entities.',
    ),
  ),
})
  .describe(
    'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
  )
  .configure({ ref: 'EntityDetectorConfiguration' })

export type EntityDetectorConfiguration = typeof EntityDetectorConfigurationSchema.infer

export const ValidationModeSchema = type("'CHECK_ALL'").configure({ ref: 'ValidationMode' })

export type ValidationMode = typeof ValidationModeSchema.infer

export const ValidationConfigurationSchema = type({
  RulesetArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for the ruleset to be validated in the profile job. The TargetArn of the selected ruleset should be the same as the Amazon Resource Name (ARN) of the dataset that is associated with the profile job.',
    ),
  ),
  'ValidationMode?': type(ValidationModeSchema).and(
    type('unknown').describe(
      'Mode of data quality validation. Default mode is “CHECK_ALL” which verifies all rules defined in the selected ruleset.',
    ),
  ),
})
  .describe(
    'Configuration for data quality validation. Used to select the Rulesets and Validation Mode to be used in the profile job. When ValidationConfiguration is null, the profile job will run without data quality validation.',
  )
  .configure({ ref: 'ValidationConfiguration' })

export type ValidationConfiguration = typeof ValidationConfigurationSchema.infer

export const SampleModeSchema = type("'FULL_DATASET' | 'CUSTOM_ROWS'").configure({
  ref: 'SampleMode',
})

export type SampleMode = typeof SampleModeSchema.infer

export const JobSizeSchema = type('number.integer').configure({ ref: 'JobSize' })

export type JobSize = typeof JobSizeSchema.infer

export const ProjectNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ProjectName' })

export type ProjectName = typeof ProjectNameSchema.infer

export const CreateProjectResponseSchema = type({
  Name: type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project that you created.'),
  ),
}).configure({ ref: 'CreateProjectResponse' })

export type CreateProjectResponse = typeof CreateProjectResponseSchema.infer

export const SampleSizeSchema = type('number.integer >= 1 & number.integer <= 5000').configure({
  ref: 'SampleSize',
})

export type SampleSize = typeof SampleSizeSchema.infer

export const SampleTypeSchema = type("'FIRST_N' | 'LAST_N' | 'RANDOM'").configure({
  ref: 'SampleType',
})

export type SampleType = typeof SampleTypeSchema.infer

export const InternalServerExceptionSchema = type('unknown').configure({
  ref: 'InternalServerException',
})

export type InternalServerException = typeof InternalServerExceptionSchema.infer

export const CreateRecipeResponseSchema = type({
  Name: type(RecipeNameSchema).and(
    type('unknown').describe('The name of the recipe that you created.'),
  ),
}).configure({ ref: 'CreateRecipeResponse' })

export type CreateRecipeResponse = typeof CreateRecipeResponseSchema.infer

export const OperationSchema = type('string')
  .and(/^[A-Z\_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'Operation' })

export type Operation = typeof OperationSchema.infer

export const RecipeActionSchema = type({
  Operation: type(OperationSchema).and(
    type('unknown').describe(
      'The name of a valid DataBrew transformation to be performed on the data.',
    ),
  ),
  'Parameters?': type(ParameterMapSchema).and(
    type('unknown').describe('Contextual parameters for the transformation.'),
  ),
})
  .describe(
    'Represents a transformation and associated parameters that are used to apply a change to a DataBrew dataset. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions-reference.html">Recipe actions reference</a>.',
  )
  .configure({ ref: 'RecipeAction' })

export type RecipeAction = typeof RecipeActionSchema.infer

export const ConditionSchema = type('string')
  .and(/^[A-Z\_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'Condition' })

export type Condition = typeof ConditionSchema.infer

export const TargetColumnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'TargetColumn' })

export type TargetColumn = typeof TargetColumnSchema.infer

export const ConditionExpressionSchema = type({
  Condition: type(ConditionSchema).and(
    type('unknown').describe(
      'A specific condition to apply to a recipe action. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/recipes.html#recipes.structure">Recipe structure</a> in the <i>Glue DataBrew Developer Guide</i>.',
    ),
  ),
  'Value?': type(ConditionValueSchema).and(
    type('unknown').describe(
      'A value that the condition must evaluate to for the condition to succeed.',
    ),
  ),
  TargetColumn: type(TargetColumnSchema).and(
    type('unknown').describe('A column to apply this condition to.'),
  ),
})
  .describe(
    '<p>Represents an individual condition that evaluates to true or false.</p> <p>Conditions are used with recipe actions. The action is only performed for column values where the condition evaluates to true.</p> <p>If a recipe requires more than one condition, then the recipe must specify multiple <code>ConditionExpression</code> elements. Each condition is applied to the rows in a dataset first, before the recipe action is performed.</p>',
  )
  .configure({ ref: 'ConditionExpression' })

export type ConditionExpression = typeof ConditionExpressionSchema.infer

export const ConditionExpressionListSchema = type(ConditionExpressionSchema)
  .array()
  .configure({ ref: 'ConditionExpressionList' })

export type ConditionExpressionList = typeof ConditionExpressionListSchema.infer

export const RecipeStepSchema = type({
  Action: type(RecipeActionSchema).and(
    type('unknown').describe('The particular action to be performed in the recipe step.'),
  ),
  'ConditionExpressions?': type(ConditionExpressionListSchema).and(
    type('unknown').describe(
      '<p>One or more conditions that must be met for the recipe step to succeed.</p> <note> <p>All of the conditions in the array must be met. In other words, all of the conditions must be combined using a logical AND operation.</p> </note>',
    ),
  ),
})
  .describe('Represents a single step from a DataBrew recipe to be performed.')
  .configure({ ref: 'RecipeStep' })

export type RecipeStep = typeof RecipeStepSchema.infer

export const CreateRecipeJobResponseSchema = type({
  Name: type(JobNameSchema).and(type('unknown').describe('The name of the job that you created.')),
}).configure({ ref: 'CreateRecipeJobResponse' })

export type CreateRecipeJobResponse = typeof CreateRecipeJobResponseSchema.infer

export const CompressionFormatSchema = type(
  "'GZIP' | 'LZ4' | 'SNAPPY' | 'BZIP2' | 'DEFLATE' | 'LZO' | 'BROTLI' | 'ZSTD' | 'ZLIB'",
).configure({ ref: 'CompressionFormat' })

export type CompressionFormat = typeof CompressionFormatSchema.infer

export const OutputFormatSchema = type(
  "'CSV' | 'JSON' | 'PARQUET' | 'GLUEPARQUET' | 'AVRO' | 'ORC' | 'XML' | 'TABLEAUHYPER'",
).configure({ ref: 'OutputFormat' })

export type OutputFormat = typeof OutputFormatSchema.infer

export const ColumnNameListSchema = type(type(ColumnNameSchema).array())
  .and(type('unknown[] <= 200'))
  .configure({ ref: 'ColumnNameList' })

export type ColumnNameList = typeof ColumnNameListSchema.infer

export const OverwriteOutputSchema = type('boolean').configure({ ref: 'OverwriteOutput' })

export type OverwriteOutput = typeof OverwriteOutputSchema.infer

export const CsvOutputOptionsSchema = type({
  'Delimiter?': type(DelimiterSchema).and(
    type('unknown').describe(
      'A single character that specifies the delimiter used to create CSV job output.',
    ),
  ),
})
  .describe(
    'Represents a set of options that define how DataBrew will write a comma-separated value (CSV) file.',
  )
  .configure({ ref: 'CsvOutputOptions' })

export type CsvOutputOptions = typeof CsvOutputOptionsSchema.infer

export const OutputFormatOptionsSchema = type({
  'Csv?': type(CsvOutputOptionsSchema).and(
    type('unknown').describe(
      'Represents a set of options that define the structure of comma-separated value (CSV) job output.',
    ),
  ),
})
  .describe(
    'Represents a set of options that define the structure of comma-separated (CSV) job output.',
  )
  .configure({ ref: 'OutputFormatOptions' })

export type OutputFormatOptions = typeof OutputFormatOptionsSchema.infer

export const MaxOutputFilesSchema = type('number.integer >= 1 & number.integer <= 999').configure({
  ref: 'MaxOutputFiles',
})

export type MaxOutputFiles = typeof MaxOutputFilesSchema.infer

export const OutputSchema = type({
  'CompressionFormat?': type(CompressionFormatSchema).and(
    type('unknown').describe(
      'The compression algorithm used to compress the output text of the job.',
    ),
  ),
  'Format?': type(OutputFormatSchema).and(
    type('unknown').describe('The data format of the output of the job.'),
  ),
  'PartitionColumns?': type(ColumnNameListSchema).and(
    type('unknown').describe(
      'The names of one or more partition columns for the output of the job.',
    ),
  ),
  Location: type(S3LocationSchema).and(
    type('unknown').describe('The location in Amazon S3 where the job writes its output.'),
  ),
  'Overwrite?': type(OverwriteOutputSchema).and(
    type('unknown').describe(
      'A value that, if true, means that any data in the location specified for output is overwritten with new output.',
    ),
  ),
  'FormatOptions?': type(OutputFormatOptionsSchema).and(
    type('unknown').describe(
      'Represents options that define how DataBrew formats job output files.',
    ),
  ),
  'MaxOutputFiles?': type(MaxOutputFilesSchema).and(
    type('unknown').describe(
      'Maximum number of files to be generated by the job and written to the output folder. For output partitioned by column(s), the MaxOutputFiles value is the maximum number of files per partition.',
    ),
  ),
})
  .describe(
    'Represents options that specify how and where in Amazon S3 DataBrew writes the output generated by recipe jobs or profile jobs.',
  )
  .configure({ ref: 'Output' })

export type Output = typeof OutputSchema.infer

export const S3TableOutputOptionsSchema = type({
  Location: type(S3LocationSchema).and(
    type('unknown').describe(
      'Represents an Amazon S3 location (bucket name and object key) where DataBrew can write output from a job.',
    ),
  ),
})
  .describe(
    'Represents options that specify how and where DataBrew writes the Amazon S3 output generated by recipe jobs.',
  )
  .configure({ ref: 'S3TableOutputOptions' })

export type S3TableOutputOptions = typeof S3TableOutputOptionsSchema.infer

export const DatabaseTableOutputOptionsSchema = type({
  'TempDirectory?': type(S3LocationSchema).and(
    type('unknown').describe(
      'Represents an Amazon S3 location (bucket name and object key) where DataBrew can store intermediate results.',
    ),
  ),
  TableName: type(DatabaseTableNameSchema).and(
    type('unknown').describe(
      'A prefix for the name of a table DataBrew will create in the database.',
    ),
  ),
})
  .describe(
    'Represents options that specify how and where DataBrew writes the database output generated by recipe jobs.',
  )
  .configure({ ref: 'DatabaseTableOutputOptions' })

export type DatabaseTableOutputOptions = typeof DatabaseTableOutputOptionsSchema.infer

export const DataCatalogOutputSchema = type({
  'CatalogId?': type(CatalogIdSchema).and(
    type('unknown').describe(
      'The unique identifier of the Amazon Web Services account that holds the Data Catalog that stores the data.',
    ),
  ),
  DatabaseName: type(DatabaseNameSchema).and(
    type('unknown').describe('The name of a database in the Data Catalog.'),
  ),
  TableName: type(TableNameSchema).and(
    type('unknown').describe('The name of a table in the Data Catalog.'),
  ),
  'S3Options?': type(S3TableOutputOptionsSchema).and(
    type('unknown').describe(
      'Represents options that specify how and where DataBrew writes the Amazon S3 output generated by recipe jobs.',
    ),
  ),
  'DatabaseOptions?': type(DatabaseTableOutputOptionsSchema).and(
    type('unknown').describe(
      'Represents options that specify how and where DataBrew writes the database output generated by recipe jobs.',
    ),
  ),
  'Overwrite?': type(OverwriteOutputSchema).and(
    type('unknown').describe(
      'A value that, if true, means that any data in the location specified for output is overwritten with new output. Not supported with DatabaseOptions.',
    ),
  ),
})
  .describe(
    'Represents options that specify how and where in the Glue Data Catalog DataBrew writes the output generated by recipe jobs.',
  )
  .configure({ ref: 'DataCatalogOutput' })

export type DataCatalogOutput = typeof DataCatalogOutputSchema.infer

export const DatabaseOutputModeSchema = type("'NEW_TABLE'").configure({ ref: 'DatabaseOutputMode' })

export type DatabaseOutputMode = typeof DatabaseOutputModeSchema.infer

export const DatabaseOutputSchema = type({
  GlueConnectionName: type(GlueConnectionNameSchema).and(
    type('unknown').describe(
      'The Glue connection that stores the connection information for the target database.',
    ),
  ),
  DatabaseOptions: type(DatabaseTableOutputOptionsSchema).and(
    type('unknown').describe(
      'Represents options that specify how and where DataBrew writes the database output generated by recipe jobs.',
    ),
  ),
  'DatabaseOutputMode?': type(DatabaseOutputModeSchema).and(
    type('unknown').describe(
      'The output mode to write into the database. Currently supported option: NEW_TABLE.',
    ),
  ),
})
  .describe(
    'Represents a JDBC database output object which defines the output destination for a DataBrew recipe job to write into.',
  )
  .configure({ ref: 'DatabaseOutput' })

export type DatabaseOutput = typeof DatabaseOutputSchema.infer

export const RulesetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'RulesetName' })

export type RulesetName = typeof RulesetNameSchema.infer

export const CreateRulesetResponseSchema = type({
  Name: type(RulesetNameSchema).and(
    type('unknown').describe('The unique name of the created ruleset.'),
  ),
}).configure({ ref: 'CreateRulesetResponse' })

export type CreateRulesetResponse = typeof CreateRulesetResponseSchema.infer

export const RuleNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'RuleName' })

export type RuleName = typeof RuleNameSchema.infer

export const DisabledSchema = type('boolean').configure({ ref: 'Disabled' })

export type Disabled = typeof DisabledSchema.infer

export const ThresholdValueSchema = type('number >= 0').configure({ ref: 'ThresholdValue' })

export type ThresholdValue = typeof ThresholdValueSchema.infer

export const ThresholdTypeSchema = type(
  "'GREATER_THAN_OR_EQUAL' | 'LESS_THAN_OR_EQUAL' | 'GREATER_THAN' | 'LESS_THAN'",
).configure({ ref: 'ThresholdType' })

export type ThresholdType = typeof ThresholdTypeSchema.infer

export const ThresholdUnitSchema = type("'COUNT' | 'PERCENTAGE'").configure({
  ref: 'ThresholdUnit',
})

export type ThresholdUnit = typeof ThresholdUnitSchema.infer

export const ThresholdSchema = type({
  Value: type(ThresholdValueSchema).and(type('unknown').describe('The value of a threshold.')),
  'Type?': type(ThresholdTypeSchema).and(
    type('unknown').describe(
      'The type of a threshold. Used for comparison of an actual count of rows that satisfy the rule to the threshold value.',
    ),
  ),
  'Unit?': type(ThresholdUnitSchema).and(
    type('unknown').describe(
      'Unit of threshold value. Can be either a COUNT or PERCENTAGE of the full sample size used for validation.',
    ),
  ),
})
  .describe(
    'The threshold used with a non-aggregate check expression. The non-aggregate check expression will be applied to each row in a specific column. Then the threshold will be used to determine whether the validation succeeds.',
  )
  .configure({ ref: 'Threshold' })

export type Threshold = typeof ThresholdSchema.infer

export const RuleSchema = type({
  Name: type(RuleNameSchema).and(type('unknown').describe('The name of the rule.')),
  'Disabled?': type(DisabledSchema).and(
    type('unknown').describe(
      'A value that specifies whether the rule is disabled. Once a rule is disabled, a profile job will not validate it during a job run. Default value is false.',
    ),
  ),
  CheckExpression: type(ExpressionSchema).and(
    type('unknown').describe(
      "<p>The expression which includes column references, condition names followed by variable references, possibly grouped and combined with other conditions. For example, <code>(:col1 starts_with :prefix1 or :col1 starts_with :prefix2) and (:col1 ends_with :suffix1 or :col1 ends_with :suffix2)</code>. Column and value references are substitution variables that should start with the ':' symbol. Depending on the context, substitution variables' values can be either an actual value or a column name. These values are defined in the SubstitutionMap. If a CheckExpression starts with a column reference, then ColumnSelectors in the rule should be null. If ColumnSelectors has been defined, then there should be no column reference in the left side of a condition, for example, <code>is_between :val1 and :val2</code>.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-available-checks.html\">Available checks</a> </p>",
    ),
  ),
  'SubstitutionMap?': type(ValuesMapSchema).and(
    type('unknown').describe(
      'The map of substitution variable names to their values used in a check expression. Variable names should start with a \':\' (colon). Variable values can either be actual values or column names. To differentiate between the two, column names should be enclosed in backticks, for example, <code>":col1": "`Column A`".</code> ',
    ),
  ),
  'Threshold?': type(ThresholdSchema).and(
    type('unknown').describe(
      'The threshold used with a non-aggregate check expression. Non-aggregate check expressions will be applied to each row in a specific column, and the threshold will be used to determine whether the validation succeeds.',
    ),
  ),
  'ColumnSelectors?': type(ColumnSelectorListSchema).and(
    type('unknown').describe(
      'List of column selectors. Selectors can be used to select columns using a name or regular expression from the dataset. Rule will be applied to selected columns.',
    ),
  ),
})
  .describe(
    'Represents a single data quality requirement that should be validated in the scope of this dataset.',
  )
  .configure({ ref: 'Rule' })

export type Rule = typeof RuleSchema.infer

export const ScheduleNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ScheduleName' })

export type ScheduleName = typeof ScheduleNameSchema.infer

export const CreateScheduleResponseSchema = type({
  Name: type(ScheduleNameSchema).and(
    type('unknown').describe('The name of the schedule that was created.'),
  ),
}).configure({ ref: 'CreateScheduleResponse' })

export type CreateScheduleResponse = typeof CreateScheduleResponseSchema.infer

export const DeleteDatasetResponseSchema = type({
  Name: type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset that you deleted.'),
  ),
}).configure({ ref: 'DeleteDatasetResponse' })

export type DeleteDatasetResponse = typeof DeleteDatasetResponseSchema.infer

export const DeleteJobResponseSchema = type({
  Name: type(JobNameSchema).and(type('unknown').describe('The name of the job that you deleted.')),
}).configure({ ref: 'DeleteJobResponse' })

export type DeleteJobResponse = typeof DeleteJobResponseSchema.infer

export const DeleteProjectResponseSchema = type({
  Name: type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project that you deleted.'),
  ),
}).configure({ ref: 'DeleteProjectResponse' })

export type DeleteProjectResponse = typeof DeleteProjectResponseSchema.infer

export const DeleteRecipeVersionResponseSchema = type({
  Name: type(RecipeNameSchema).and(
    type('unknown').describe('The name of the recipe that was deleted.'),
  ),
  RecipeVersion: type(RecipeVersionSchema).and(
    type('unknown').describe('The version of the recipe that was deleted.'),
  ),
}).configure({ ref: 'DeleteRecipeVersionResponse' })

export type DeleteRecipeVersionResponse = typeof DeleteRecipeVersionResponseSchema.infer

export const DeleteRulesetResponseSchema = type({
  Name: type(RulesetNameSchema).and(type('unknown').describe('The name of the deleted ruleset.')),
}).configure({ ref: 'DeleteRulesetResponse' })

export type DeleteRulesetResponse = typeof DeleteRulesetResponseSchema.infer

export const DeleteScheduleResponseSchema = type({
  Name: type(ScheduleNameSchema).and(
    type('unknown').describe('The name of the schedule that was deleted.'),
  ),
}).configure({ ref: 'DeleteScheduleResponse' })

export type DeleteScheduleResponse = typeof DeleteScheduleResponseSchema.infer

export const CreatedBySchema = type('string').configure({ ref: 'CreatedBy' })

export type CreatedBy = typeof CreatedBySchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Date' })

export type Date = typeof DateSchema.infer

export const InputFormatSchema = type("'CSV' | 'JSON' | 'PARQUET' | 'EXCEL' | 'ORC'").configure({
  ref: 'InputFormat',
})

export type InputFormat = typeof InputFormatSchema.infer

export const FormatOptionsSchema = type({
  'Json?': type(JsonOptionsSchema).and(
    type('unknown').describe(
      'Options that define how JSON input is to be interpreted by DataBrew.',
    ),
  ),
  'Excel?': type(ExcelOptionsSchema).and(
    type('unknown').describe(
      'Options that define how Excel input is to be interpreted by DataBrew.',
    ),
  ),
  'Csv?': type(CsvOptionsSchema).and(
    type('unknown').describe('Options that define how CSV input is to be interpreted by DataBrew.'),
  ),
})
  .describe(
    'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
  )
  .configure({ ref: 'FormatOptions' })

export type FormatOptions = typeof FormatOptionsSchema.infer

export const InputSchema = type({
  'S3InputDefinition?': type(S3LocationSchema).and(
    type('unknown').describe('The Amazon S3 location where the data is stored.'),
  ),
  'DataCatalogInputDefinition?': type(DataCatalogInputDefinitionSchema).and(
    type('unknown').describe('The Glue Data Catalog parameters for the data.'),
  ),
  'DatabaseInputDefinition?': type(DatabaseInputDefinitionSchema).and(
    type('unknown').describe(
      'Connection information for dataset input files stored in a database.',
    ),
  ),
  'Metadata?': type(MetadataSchema).and(
    type('unknown').describe(
      'Contains additional resource information needed for specific datasets.',
    ),
  ),
})
  .describe(
    'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
  )
  .configure({ ref: 'Input' })

export type Input = typeof InputSchema.infer

export const LastModifiedBySchema = type('string').configure({ ref: 'LastModifiedBy' })

export type LastModifiedBy = typeof LastModifiedBySchema.infer

export const SourceSchema = type("'S3' | 'DATA-CATALOG' | 'DATABASE'").configure({ ref: 'Source' })

export type Source = typeof SourceSchema.infer

export const PathOptionsSchema = type({
  'LastModifiedDateCondition?': type(FilterExpressionSchema).and(
    type('unknown').describe(
      'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
    ),
  ),
  'FilesLimit?': type(FilesLimitSchema).and(
    type('unknown').describe(
      'If provided, this structure imposes a limit on a number of files that should be selected.',
    ),
  ),
  'Parameters?': type(PathParametersMapSchema).and(
    type('unknown').describe(
      'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
    ),
  ),
})
  .describe(
    'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
  )
  .configure({ ref: 'PathOptions' })

export type PathOptions = typeof PathOptionsSchema.infer

export const TagMapSchema = type({ '[string]': TagValueSchema }).configure({ ref: 'TagMap' })

export type TagMap = typeof TagMapSchema.infer

export const DescribeDatasetResponseSchema = type({
  'CreatedBy?': type(CreatedBySchema).and(
    type('unknown').describe('The identifier (user name) of the user who created the dataset.'),
  ),
  'CreateDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the dataset was created.'),
  ),
  Name: type(DatasetNameSchema).and(type('unknown').describe('The name of the dataset.')),
  'Format?': type(InputFormatSchema).and(
    type('unknown').describe(
      'The file format of a dataset that is created from an Amazon S3 file or folder.',
    ),
  ),
  'FormatOptions?': FormatOptionsSchema,
  Input: InputSchema,
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the dataset was last modified.'),
  ),
  'LastModifiedBy?': type(LastModifiedBySchema).and(
    type('unknown').describe(
      'The identifier (user name) of the user who last modified the dataset.',
    ),
  ),
  'Source?': type(SourceSchema).and(
    type('unknown').describe(
      'The location of the data for this dataset, Amazon S3 or the Glue Data Catalog.',
    ),
  ),
  'PathOptions?': type(PathOptionsSchema).and(
    type('unknown').describe(
      'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags associated with this dataset.'),
  ),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the dataset.'),
  ),
}).configure({ ref: 'DescribeDatasetResponse' })

export type DescribeDatasetResponse = typeof DescribeDatasetResponseSchema.infer

export const EncryptionKeyArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'EncryptionKeyArn' })

export type EncryptionKeyArn = typeof EncryptionKeyArnSchema.infer

export const EncryptionModeSchema = type("'SSE-KMS' | 'SSE-S3'").configure({
  ref: 'EncryptionMode',
})

export type EncryptionMode = typeof EncryptionModeSchema.infer

export const JobTypeSchema = type("'PROFILE' | 'RECIPE'").configure({ ref: 'JobType' })

export type JobType = typeof JobTypeSchema.infer

export const LogSubscriptionSchema = type("'ENABLE' | 'DISABLE'").configure({
  ref: 'LogSubscription',
})

export type LogSubscription = typeof LogSubscriptionSchema.infer

export const MaxCapacitySchema = type('number.integer').configure({ ref: 'MaxCapacity' })

export type MaxCapacity = typeof MaxCapacitySchema.infer

export const MaxRetriesSchema = type('number.integer >= 0').configure({ ref: 'MaxRetries' })

export type MaxRetries = typeof MaxRetriesSchema.infer

export const OutputListSchema = type(type(OutputSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'OutputList' })

export type OutputList = typeof OutputListSchema.infer

export const DataCatalogOutputListSchema = type(type(DataCatalogOutputSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'DataCatalogOutputList' })

export type DataCatalogOutputList = typeof DataCatalogOutputListSchema.infer

export const DatabaseOutputListSchema = type(type(DatabaseOutputSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'DatabaseOutputList' })

export type DatabaseOutputList = typeof DatabaseOutputListSchema.infer

export const ProfileConfigurationSchema = type({
  'DatasetStatisticsConfiguration?': type(StatisticsConfigurationSchema).and(
    type('unknown').describe(
      'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
    ),
  ),
  'ProfileColumns?': type(ColumnSelectorListSchema).and(
    type('unknown').describe(
      'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
    ),
  ),
  'ColumnStatisticsConfigurations?': type(ColumnStatisticsConfigurationListSchema).and(
    type('unknown').describe(
      'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
    ),
  ),
  'EntityDetectorConfiguration?': type(EntityDetectorConfigurationSchema).and(
    type('unknown').describe(
      'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
    ),
  ),
})
  .describe(
    'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
  )
  .configure({ ref: 'ProfileConfiguration' })

export type ProfileConfiguration = typeof ProfileConfigurationSchema.infer

export const ValidationConfigurationListSchema = type(type(ValidationConfigurationSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'ValidationConfigurationList' })

export type ValidationConfigurationList = typeof ValidationConfigurationListSchema.infer

export const RecipeReferenceSchema = type({
  Name: type(RecipeNameSchema).and(type('unknown').describe('The name of the recipe.')),
  'RecipeVersion?': type(RecipeVersionSchema).and(
    type('unknown').describe('The identifier for the version for the recipe. '),
  ),
})
  .describe('Represents the name and version of a DataBrew recipe.')
  .configure({ ref: 'RecipeReference' })

export type RecipeReference = typeof RecipeReferenceSchema.infer

export const TimeoutSchema = type('number.integer >= 0').configure({ ref: 'Timeout' })

export type Timeout = typeof TimeoutSchema.infer

export const JobSampleSchema = type({
  'Mode?': type(SampleModeSchema).and(
    type('unknown').describe(
      '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
    ),
  ),
  'Size?': type(JobSizeSchema).and(
    type('unknown').describe(
      '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
    ),
  ),
})
  .describe(
    "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
  )
  .configure({ ref: 'JobSample' })

export type JobSample = typeof JobSampleSchema.infer

export const DescribeJobResponseSchema = type({
  'CreateDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the job was created.'),
  ),
  'CreatedBy?': type(CreatedBySchema).and(
    type('unknown').describe(
      'The identifier (user name) of the user associated with the creation of the job.',
    ),
  ),
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe('The dataset that the job acts upon.'),
  ),
  'EncryptionKeyArn?': type(EncryptionKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
    ),
  ),
  'EncryptionMode?': type(EncryptionModeSchema).and(
    type('unknown').describe(
      '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
    ),
  ),
  Name: type(JobNameSchema).and(type('unknown').describe('The name of the job.')),
  'Type?': type(JobTypeSchema).and(
    type('unknown').describe(
      '<p>The job type, which must be one of the following:</p> <ul> <li> <p> <code>PROFILE</code> - The job analyzes the dataset to determine its size, data types, data distribution, and more.</p> </li> <li> <p> <code>RECIPE</code> - The job applies one or more transformations to a dataset.</p> </li> </ul>',
    ),
  ),
  'LastModifiedBy?': type(LastModifiedBySchema).and(
    type('unknown').describe('The identifier (user name) of the user who last modified the job.'),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the job was last modified.'),
  ),
  'LogSubscription?': type(LogSubscriptionSchema).and(
    type('unknown').describe(
      'Indicates whether Amazon CloudWatch logging is enabled for this job.',
    ),
  ),
  'MaxCapacity?': type(MaxCapacitySchema).and(
    type('unknown').describe(
      'The maximum number of compute nodes that DataBrew can consume when the job processes data.',
    ),
  ),
  'MaxRetries?': type(MaxRetriesSchema).and(
    type('unknown').describe('The maximum number of times to retry the job after a job run fails.'),
  ),
  'Outputs?': type(OutputListSchema).and(
    type('unknown').describe(
      'One or more artifacts that represent the output from running the job.',
    ),
  ),
  'DataCatalogOutputs?': type(DataCatalogOutputListSchema).and(
    type('unknown').describe(
      'One or more artifacts that represent the Glue Data Catalog output from running the job.',
    ),
  ),
  'DatabaseOutputs?': type(DatabaseOutputListSchema).and(
    type('unknown').describe(
      'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
    ),
  ),
  'ProjectName?': type(ProjectNameSchema).and(
    type('unknown').describe('The DataBrew project associated with this job.'),
  ),
  'ProfileConfiguration?': type(ProfileConfigurationSchema).and(
    type('unknown').describe(
      'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
    ),
  ),
  'ValidationConfigurations?': type(ValidationConfigurationListSchema).and(
    type('unknown').describe(
      'List of validation configurations that are applied to the profile job.',
    ),
  ),
  'RecipeReference?': RecipeReferenceSchema,
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the job.'),
  ),
  'RoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags associated with this job.'),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
    ),
  ),
  'JobSample?': type(JobSampleSchema).and(
    type('unknown').describe(
      'Sample configuration for profile jobs only. Determines the number of rows on which the profile job will be executed.',
    ),
  ),
}).configure({ ref: 'DescribeJobResponse' })

export type DescribeJobResponse = typeof DescribeJobResponseSchema.infer

export const AttemptSchema = type('number.integer').configure({ ref: 'Attempt' })

export type Attempt = typeof AttemptSchema.infer

export const JobRunErrorMessageSchema = type('string').configure({ ref: 'JobRunErrorMessage' })

export type JobRunErrorMessage = typeof JobRunErrorMessageSchema.infer

export const ExecutionTimeSchema = type('number.integer').configure({ ref: 'ExecutionTime' })

export type ExecutionTime = typeof ExecutionTimeSchema.infer

export const JobRunIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'JobRunId' })

export type JobRunId = typeof JobRunIdSchema.infer

export const JobRunStateSchema = type(
  "'STARTING' | 'RUNNING' | 'STOPPING' | 'STOPPED' | 'SUCCEEDED' | 'FAILED' | 'TIMEOUT'",
).configure({ ref: 'JobRunState' })

export type JobRunState = typeof JobRunStateSchema.infer

export const LogGroupNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'LogGroupName' })

export type LogGroupName = typeof LogGroupNameSchema.infer

export const StartedBySchema = type('string').configure({ ref: 'StartedBy' })

export type StartedBy = typeof StartedBySchema.infer

export const DescribeJobRunResponseSchema = type({
  'Attempt?': type(AttemptSchema).and(
    type('unknown').describe('The number of times that DataBrew has attempted to run the job.'),
  ),
  'CompletedOn?': type(DateSchema).and(
    type('unknown').describe('The date and time when the job completed processing.'),
  ),
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset for the job to process.'),
  ),
  'ErrorMessage?': type(JobRunErrorMessageSchema).and(
    type('unknown').describe(
      'A message indicating an error (if any) that was encountered when the job ran.',
    ),
  ),
  'ExecutionTime?': type(ExecutionTimeSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, during which the job run consumed resources.',
    ),
  ),
  JobName: type(JobNameSchema).and(
    type('unknown').describe('The name of the job being processed during this run.'),
  ),
  'ProfileConfiguration?': type(ProfileConfigurationSchema).and(
    type('unknown').describe(
      'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
    ),
  ),
  'ValidationConfigurations?': type(ValidationConfigurationListSchema).and(
    type('unknown').describe(
      'List of validation configurations that are applied to the profile job.',
    ),
  ),
  'RunId?': type(JobRunIdSchema).and(
    type('unknown').describe('The unique identifier of the job run.'),
  ),
  'State?': type(JobRunStateSchema).and(
    type('unknown').describe('The current state of the job run entity itself.'),
  ),
  'LogSubscription?': type(LogSubscriptionSchema).and(
    type('unknown').describe('The current status of Amazon CloudWatch logging for the job run.'),
  ),
  'LogGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe(
      'The name of an Amazon CloudWatch log group, where the job writes diagnostic messages when it runs.',
    ),
  ),
  'Outputs?': type(OutputListSchema).and(
    type('unknown').describe('One or more output artifacts from a job run.'),
  ),
  'DataCatalogOutputs?': type(DataCatalogOutputListSchema).and(
    type('unknown').describe(
      'One or more artifacts that represent the Glue Data Catalog output from running the job.',
    ),
  ),
  'DatabaseOutputs?': type(DatabaseOutputListSchema).and(
    type('unknown').describe(
      'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
    ),
  ),
  'RecipeReference?': RecipeReferenceSchema,
  'StartedBy?': type(StartedBySchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user who started the job run.'),
  ),
  'StartedOn?': type(DateSchema).and(
    type('unknown').describe('The date and time when the job run began.'),
  ),
  'JobSample?': type(JobSampleSchema).and(
    type('unknown').describe(
      'Sample configuration for profile jobs only. Determines the number of rows on which the profile job will be executed. If a JobSample value is not provided, the default value will be used. The default value is CUSTOM_ROWS for the mode parameter and 20000 for the size parameter.',
    ),
  ),
}).configure({ ref: 'DescribeJobRunResponse' })

export type DescribeJobRunResponse = typeof DescribeJobRunResponseSchema.infer

export const SampleSchema = type({
  'Size?': type(SampleSizeSchema).and(
    type('unknown').describe('The number of rows in the sample.'),
  ),
  Type: type(SampleTypeSchema).and(
    type('unknown').describe('The way in which DataBrew obtains rows from a dataset.'),
  ),
})
  .describe(
    'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
  )
  .configure({ ref: 'Sample' })

export type Sample = typeof SampleSchema.infer

export const SessionStatusSchema = type(
  "'ASSIGNED' | 'FAILED' | 'INITIALIZING' | 'PROVISIONING' | 'READY' | 'RECYCLING' | 'ROTATING' | 'TERMINATED' | 'TERMINATING' | 'UPDATING'",
).configure({ ref: 'SessionStatus' })

export type SessionStatus = typeof SessionStatusSchema.infer

export const OpenedBySchema = type('string').configure({ ref: 'OpenedBy' })

export type OpenedBy = typeof OpenedBySchema.infer

export const DescribeProjectResponseSchema = type({
  'CreateDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the project was created.'),
  ),
  'CreatedBy?': type(CreatedBySchema).and(
    type('unknown').describe('The identifier (user name) of the user who created the project.'),
  ),
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe('The dataset associated with the project.'),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the project was last modified.'),
  ),
  'LastModifiedBy?': type(LastModifiedBySchema).and(
    type('unknown').describe(
      'The identifier (user name) of the user who last modified the project.',
    ),
  ),
  Name: type(ProjectNameSchema).and(type('unknown').describe('The name of the project.')),
  'RecipeName?': type(RecipeNameSchema).and(
    type('unknown').describe('The recipe associated with this job.'),
  ),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the project.'),
  ),
  'Sample?': SampleSchema,
  'RoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The ARN of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags associated with this project.'),
  ),
  'SessionStatus?': type(SessionStatusSchema).and(
    type('unknown').describe(
      '<p>Describes the current state of the session:</p> <ul> <li> <p> <code>PROVISIONING</code> - allocating resources for the session.</p> </li> <li> <p> <code>INITIALIZING</code> - getting the session ready for first use.</p> </li> <li> <p> <code>ASSIGNED</code> - the session is ready for use.</p> </li> </ul>',
    ),
  ),
  'OpenedBy?': type(OpenedBySchema).and(
    type('unknown').describe(
      'The identifier (user name) of the user that opened the project for use. ',
    ),
  ),
  'OpenDate?': type(DateSchema).and(
    type('unknown').describe('The date and time when the project was opened. '),
  ),
}).configure({ ref: 'DescribeProjectResponse' })

export type DescribeProjectResponse = typeof DescribeProjectResponseSchema.infer

export const PublishedBySchema = type('string').configure({ ref: 'PublishedBy' })

export type PublishedBy = typeof PublishedBySchema.infer

export const RecipeDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'RecipeDescription' })

export type RecipeDescription = typeof RecipeDescriptionSchema.infer

export const RecipeStepListSchema = type(RecipeStepSchema)
  .array()
  .configure({ ref: 'RecipeStepList' })

export type RecipeStepList = typeof RecipeStepListSchema.infer

export const DescribeRecipeResponseSchema = type({
  'CreatedBy?': type(CreatedBySchema).and(
    type('unknown').describe('The identifier (user name) of the user who created the recipe.'),
  ),
  'CreateDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the recipe was created.'),
  ),
  'LastModifiedBy?': type(LastModifiedBySchema).and(
    type('unknown').describe(
      'The identifier (user name) of the user who last modified the recipe.',
    ),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the recipe was last modified.'),
  ),
  'ProjectName?': type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project associated with this recipe.'),
  ),
  'PublishedBy?': type(PublishedBySchema).and(
    type('unknown').describe(
      'The identifier (user name) of the user who last published the recipe.',
    ),
  ),
  'PublishedDate?': type(DateSchema).and(
    type('unknown').describe('The date and time when the recipe was last published.'),
  ),
  'Description?': type(RecipeDescriptionSchema).and(
    type('unknown').describe('The description of the recipe.'),
  ),
  Name: type(RecipeNameSchema).and(type('unknown').describe('The name of the recipe.')),
  'Steps?': type(RecipeStepListSchema).and(
    type('unknown').describe(
      'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags associated with this project.'),
  ),
  'ResourceArn?': type(ArnSchema).and(type('unknown').describe('The ARN of the recipe.')),
  'RecipeVersion?': type(RecipeVersionSchema).and(
    type('unknown').describe('The recipe version identifier.'),
  ),
}).configure({ ref: 'DescribeRecipeResponse' })

export type DescribeRecipeResponse = typeof DescribeRecipeResponseSchema.infer

export const RulesetDescriptionSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'RulesetDescription' })

export type RulesetDescription = typeof RulesetDescriptionSchema.infer

export const RuleListSchema = type(type(RuleSchema).array())
  .and(type('unknown[] >= 1'))
  .configure({ ref: 'RuleList' })

export type RuleList = typeof RuleListSchema.infer

export const DescribeRulesetResponseSchema = type({
  Name: type(RulesetNameSchema).and(type('unknown').describe('The name of the ruleset.')),
  'Description?': type(RulesetDescriptionSchema).and(
    type('unknown').describe('The description of the ruleset.'),
  ),
  'TargetArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
    ),
  ),
  'Rules?': type(RuleListSchema).and(
    type('unknown').describe(
      'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
    ),
  ),
  'CreateDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the ruleset was created.'),
  ),
  'CreatedBy?': type(CreatedBySchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user who created the ruleset.'),
  ),
  'LastModifiedBy?': type(LastModifiedBySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user who last modified the ruleset.',
    ),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The modification date and time of the ruleset.'),
  ),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the ruleset.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags that have been applied to the ruleset.'),
  ),
}).configure({ ref: 'DescribeRulesetResponse' })

export type DescribeRulesetResponse = typeof DescribeRulesetResponseSchema.infer

export const JobNameListSchema = type(type(JobNameSchema).array())
  .and(type('unknown[] <= 50'))
  .configure({ ref: 'JobNameList' })

export type JobNameList = typeof JobNameListSchema.infer

export const CronExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'CronExpression' })

export type CronExpression = typeof CronExpressionSchema.infer

export const DescribeScheduleResponseSchema = type({
  'CreateDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the schedule was created.'),
  ),
  'CreatedBy?': type(CreatedBySchema).and(
    type('unknown').describe('The identifier (user name) of the user who created the schedule. '),
  ),
  'JobNames?': type(JobNameListSchema).and(
    type('unknown').describe(
      'The name or names of one or more jobs to be run by using the schedule.',
    ),
  ),
  'LastModifiedBy?': type(LastModifiedBySchema).and(
    type('unknown').describe(
      'The identifier (user name) of the user who last modified the schedule.',
    ),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the schedule was last modified.'),
  ),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the schedule.'),
  ),
  'CronExpression?': type(CronExpressionSchema).and(
    type('unknown').describe(
      'The date or dates and time or times when the jobs are to be run for the schedule. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags associated with this schedule.'),
  ),
  Name: type(ScheduleNameSchema).and(type('unknown').describe('The name of the schedule.')),
}).configure({ ref: 'DescribeScheduleResponse' })

export type DescribeScheduleResponse = typeof DescribeScheduleResponseSchema.infer

export const AccountIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'AccountId' })

export type AccountId = typeof AccountIdSchema.infer

export const DatasetSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account that owns the dataset.'),
  ),
  'CreatedBy?': type(CreatedBySchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user who created the dataset.'),
  ),
  'CreateDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the dataset was created.'),
  ),
  Name: type(DatasetNameSchema).and(type('unknown').describe('The unique name of the dataset.')),
  'Format?': type(InputFormatSchema).and(
    type('unknown').describe(
      'The file format of a dataset that is created from an Amazon S3 file or folder.',
    ),
  ),
  'FormatOptions?': type(FormatOptionsSchema).and(
    type('unknown').describe(
      'A set of options that define how DataBrew interprets the data in the dataset.',
    ),
  ),
  Input: type(InputSchema).and(
    type('unknown').describe(
      'Information on how DataBrew can find the dataset, in either the Glue Data Catalog or Amazon S3.',
    ),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The last modification date and time of the dataset.'),
  ),
  'LastModifiedBy?': type(LastModifiedBySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user who last modified the dataset.',
    ),
  ),
  'Source?': type(SourceSchema).and(
    type('unknown').describe(
      'The location of the data for the dataset, either Amazon S3 or the Glue Data Catalog.',
    ),
  ),
  'PathOptions?': type(PathOptionsSchema).and(
    type('unknown').describe(
      'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags that have been applied to the dataset.'),
  ),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe('The unique Amazon Resource Name (ARN) for the dataset.'),
  ),
})
  .describe('Represents a dataset that can be processed by DataBrew.')
  .configure({ ref: 'Dataset' })

export type Dataset = typeof DatasetSchema.infer

export const DatasetListSchema = type(DatasetSchema).array().configure({ ref: 'DatasetList' })

export type DatasetList = typeof DatasetListSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
  .configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const ListDatasetsResponseSchema = type({
  Datasets: type(DatasetListSchema).and(
    type('unknown').describe('A list of datasets that are defined.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that you can use in a subsequent call to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListDatasetsResponse' })

export type ListDatasetsResponse = typeof ListDatasetsResponseSchema.infer

export const JobRunSchema = type({
  'Attempt?': type(AttemptSchema).and(
    type('unknown').describe('The number of times that DataBrew has attempted to run the job.'),
  ),
  'CompletedOn?': type(DateSchema).and(
    type('unknown').describe('The date and time when the job completed processing.'),
  ),
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset for the job to process.'),
  ),
  'ErrorMessage?': type(JobRunErrorMessageSchema).and(
    type('unknown').describe(
      'A message indicating an error (if any) that was encountered when the job ran.',
    ),
  ),
  'ExecutionTime?': type(ExecutionTimeSchema).and(
    type('unknown').describe(
      'The amount of time, in seconds, during which a job run consumed resources.',
    ),
  ),
  'JobName?': type(JobNameSchema).and(
    type('unknown').describe('The name of the job being processed during this run.'),
  ),
  'RunId?': type(JobRunIdSchema).and(
    type('unknown').describe('The unique identifier of the job run.'),
  ),
  'State?': type(JobRunStateSchema).and(
    type('unknown').describe('The current state of the job run entity itself.'),
  ),
  'LogSubscription?': type(LogSubscriptionSchema).and(
    type('unknown').describe('The current status of Amazon CloudWatch logging for the job run.'),
  ),
  'LogGroupName?': type(LogGroupNameSchema).and(
    type('unknown').describe(
      'The name of an Amazon CloudWatch log group, where the job writes diagnostic messages when it runs.',
    ),
  ),
  'Outputs?': type(OutputListSchema).and(
    type('unknown').describe('One or more output artifacts from a job run.'),
  ),
  'DataCatalogOutputs?': type(DataCatalogOutputListSchema).and(
    type('unknown').describe(
      'One or more artifacts that represent the Glue Data Catalog output from running the job.',
    ),
  ),
  'DatabaseOutputs?': type(DatabaseOutputListSchema).and(
    type('unknown').describe(
      'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
    ),
  ),
  'RecipeReference?': type(RecipeReferenceSchema).and(
    type('unknown').describe('The set of steps processed by the job.'),
  ),
  'StartedBy?': type(StartedBySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user who initiated the job run. ',
    ),
  ),
  'StartedOn?': type(DateSchema).and(
    type('unknown').describe('The date and time when the job run began. '),
  ),
  'JobSample?': type(JobSampleSchema).and(
    type('unknown').describe(
      "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
    ),
  ),
  'ValidationConfigurations?': type(ValidationConfigurationListSchema).and(
    type('unknown').describe(
      'List of validation configurations that are applied to the profile job run.',
    ),
  ),
})
  .describe('Represents one run of a DataBrew job.')
  .configure({ ref: 'JobRun' })

export type JobRun = typeof JobRunSchema.infer

export const JobRunListSchema = type(JobRunSchema).array().configure({ ref: 'JobRunList' })

export type JobRunList = typeof JobRunListSchema.infer

export const ListJobRunsResponseSchema = type({
  JobRuns: type(JobRunListSchema).and(
    type('unknown').describe('A list of job runs that have occurred for the specified job.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that you can use in a subsequent call to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListJobRunsResponse' })

export type ListJobRunsResponse = typeof ListJobRunsResponseSchema.infer

export const JobSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account that owns the job.'),
  ),
  'CreatedBy?': type(CreatedBySchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user who created the job.'),
  ),
  'CreateDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the job was created.'),
  ),
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe('A dataset that the job is to process.'),
  ),
  'EncryptionKeyArn?': type(EncryptionKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job output. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/encryption-security-configuration.html">Encrypting data written by DataBrew jobs</a> ',
    ),
  ),
  'EncryptionMode?': type(EncryptionModeSchema).and(
    type('unknown').describe(
      '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
    ),
  ),
  Name: type(JobNameSchema).and(type('unknown').describe('The unique name of the job.')),
  'Type?': type(JobTypeSchema).and(
    type('unknown').describe(
      '<p>The job type of the job, which must be one of the following:</p> <ul> <li> <p> <code>PROFILE</code> - A job to analyze a dataset, to determine its size, data types, data distribution, and more.</p> </li> <li> <p> <code>RECIPE</code> - A job to apply one or more transformations to a dataset.</p> </li> </ul>',
    ),
  ),
  'LastModifiedBy?': type(LastModifiedBySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user who last modified the job.',
    ),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The modification date and time of the job.'),
  ),
  'LogSubscription?': type(LogSubscriptionSchema).and(
    type('unknown').describe('The current status of Amazon CloudWatch logging for the job.'),
  ),
  'MaxCapacity?': type(MaxCapacitySchema).and(
    type('unknown').describe(
      'The maximum number of nodes that can be consumed when the job processes data.',
    ),
  ),
  'MaxRetries?': type(MaxRetriesSchema).and(
    type('unknown').describe('The maximum number of times to retry the job after a job run fails.'),
  ),
  'Outputs?': type(OutputListSchema).and(
    type('unknown').describe('One or more artifacts that represent output from running the job.'),
  ),
  'DataCatalogOutputs?': type(DataCatalogOutputListSchema).and(
    type('unknown').describe(
      'One or more artifacts that represent the Glue Data Catalog output from running the job.',
    ),
  ),
  'DatabaseOutputs?': type(DatabaseOutputListSchema).and(
    type('unknown').describe(
      'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
    ),
  ),
  'ProjectName?': type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project that the job is associated with.'),
  ),
  'RecipeReference?': type(RecipeReferenceSchema).and(
    type('unknown').describe('A set of steps that the job runs.'),
  ),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe('The unique Amazon Resource Name (ARN) for the job.'),
  ),
  'RoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role to be assumed for this job.',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags that have been applied to the job.'),
  ),
  'JobSample?': type(JobSampleSchema).and(
    type('unknown').describe(
      "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default value is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
    ),
  ),
  'ValidationConfigurations?': type(ValidationConfigurationListSchema).and(
    type('unknown').describe(
      'List of validation configurations that are applied to the profile job.',
    ),
  ),
})
  .describe('Represents all of the attributes of a DataBrew job.')
  .configure({ ref: 'Job' })

export type Job = typeof JobSchema.infer

export const JobListSchema = type(JobSchema).array().configure({ ref: 'JobList' })

export type JobList = typeof JobListSchema.infer

export const ListJobsResponseSchema = type({
  Jobs: type(JobListSchema).and(type('unknown').describe('A list of jobs that are defined.')),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that you can use in a subsequent call to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListJobsResponse' })

export type ListJobsResponse = typeof ListJobsResponseSchema.infer

export const ProjectSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account that owns the project.'),
  ),
  'CreateDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the project was created.'),
  ),
  'CreatedBy?': type(CreatedBySchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user who crated the project.'),
  ),
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe('The dataset that the project is to act upon.'),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The last modification date and time for the project.'),
  ),
  'LastModifiedBy?': type(LastModifiedBySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user who last modified the project.',
    ),
  ),
  Name: type(ProjectNameSchema).and(type('unknown').describe('The unique name of a project.')),
  RecipeName: type(RecipeNameSchema).and(
    type('unknown').describe(
      'The name of a recipe that will be developed during a project session.',
    ),
  ),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the project.'),
  ),
  'Sample?': type(SampleSchema).and(
    type('unknown').describe(
      "The sample size and sampling type to apply to the data. If this parameter isn't specified, then the sample consists of the first 500 rows from the dataset.",
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags that have been applied to the project.'),
  ),
  'RoleArn?': type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the role that will be assumed for this project.',
    ),
  ),
  'OpenedBy?': type(OpenedBySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user that opened the project for use.',
    ),
  ),
  'OpenDate?': type(DateSchema).and(
    type('unknown').describe('The date and time when the project was opened.'),
  ),
})
  .describe('Represents all of the attributes of a DataBrew project.')
  .configure({ ref: 'Project' })

export type Project = typeof ProjectSchema.infer

export const ProjectListSchema = type(ProjectSchema).array().configure({ ref: 'ProjectList' })

export type ProjectList = typeof ProjectListSchema.infer

export const ListProjectsResponseSchema = type({
  Projects: type(ProjectListSchema).and(
    type('unknown').describe('A list of projects that are defined .'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that you can use in a subsequent call to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListProjectsResponse' })

export type ListProjectsResponse = typeof ListProjectsResponseSchema.infer

export const RecipeSchema = type({
  'CreatedBy?': type(CreatedBySchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user who created the recipe.'),
  ),
  'CreateDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the recipe was created.'),
  ),
  'LastModifiedBy?': type(LastModifiedBySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user who last modified the recipe.',
    ),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The last modification date and time of the recipe.'),
  ),
  'ProjectName?': type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project that the recipe is associated with.'),
  ),
  'PublishedBy?': type(PublishedBySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user who published the recipe.',
    ),
  ),
  'PublishedDate?': type(DateSchema).and(
    type('unknown').describe('The date and time when the recipe was published.'),
  ),
  'Description?': type(RecipeDescriptionSchema).and(
    type('unknown').describe('The description of the recipe.'),
  ),
  Name: type(RecipeNameSchema).and(type('unknown').describe('The unique name for the recipe.')),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the recipe.'),
  ),
  'Steps?': type(RecipeStepListSchema).and(
    type('unknown').describe('A list of steps that are defined by the recipe.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags that have been applied to the recipe.'),
  ),
  'RecipeVersion?': type(RecipeVersionSchema).and(
    type('unknown').describe(
      '<p>The identifier for the version for the recipe. Must be one of the following:</p> <ul> <li> <p>Numeric version (<code>X.Y</code>) - <code>X</code> and <code>Y</code> stand for major and minor version numbers. The maximum length of each is 6 digits, and neither can be negative values. Both <code>X</code> and <code>Y</code> are required, and "0.0" isn\'t a valid version.</p> </li> <li> <p> <code>LATEST_WORKING</code> - the most recent valid version being developed in a DataBrew project.</p> </li> <li> <p> <code>LATEST_PUBLISHED</code> - the most recent published version.</p> </li> </ul>',
    ),
  ),
})
  .describe('Represents one or more actions to be performed on a DataBrew dataset.')
  .configure({ ref: 'Recipe' })

export type Recipe = typeof RecipeSchema.infer

export const RecipeListSchema = type(RecipeSchema).array().configure({ ref: 'RecipeList' })

export type RecipeList = typeof RecipeListSchema.infer

export const ListRecipeVersionsResponseSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that you can use in a subsequent call to retrieve the next set of results.',
    ),
  ),
  Recipes: type(RecipeListSchema).and(
    type('unknown').describe('A list of versions for the specified recipe.'),
  ),
}).configure({ ref: 'ListRecipeVersionsResponse' })

export type ListRecipeVersionsResponse = typeof ListRecipeVersionsResponseSchema.infer

export const ListRecipesResponseSchema = type({
  Recipes: type(RecipeListSchema).and(
    type('unknown').describe('A list of recipes that are defined.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that you can use in a subsequent call to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListRecipesResponse' })

export type ListRecipesResponse = typeof ListRecipesResponseSchema.infer

export const RuleCountSchema = type('number.integer >= 0').configure({ ref: 'RuleCount' })

export type RuleCount = typeof RuleCountSchema.infer

export const RulesetItemSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account that owns the ruleset.'),
  ),
  'CreatedBy?': type(CreatedBySchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the user who created the ruleset.'),
  ),
  'CreateDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the ruleset was created.'),
  ),
  'Description?': type(RulesetDescriptionSchema).and(
    type('unknown').describe('The description of the ruleset.'),
  ),
  'LastModifiedBy?': type(LastModifiedBySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user who last modified the ruleset.',
    ),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The modification date and time of the ruleset.'),
  ),
  Name: type(RulesetNameSchema).and(type('unknown').describe('The name of the ruleset.')),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) for the ruleset.'),
  ),
  'RuleCount?': type(RuleCountSchema).and(
    type('unknown').describe('The number of rules that are defined in the ruleset.'),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags that have been applied to the ruleset.'),
  ),
  TargetArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
    ),
  ),
})
  .describe('Contains metadata about the ruleset.')
  .configure({ ref: 'RulesetItem' })

export type RulesetItem = typeof RulesetItemSchema.infer

export const RulesetItemListSchema = type(RulesetItemSchema)
  .array()
  .configure({ ref: 'RulesetItemList' })

export type RulesetItemList = typeof RulesetItemListSchema.infer

export const ListRulesetsResponseSchema = type({
  Rulesets: type(RulesetItemListSchema).and(
    type('unknown').describe('A list of RulesetItem. RulesetItem contains meta data of a ruleset.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that you can use in a subsequent call to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListRulesetsResponse' })

export type ListRulesetsResponse = typeof ListRulesetsResponseSchema.infer

export const ScheduleSchema = type({
  'AccountId?': type(AccountIdSchema).and(
    type('unknown').describe('The ID of the Amazon Web Services account that owns the schedule.'),
  ),
  'CreatedBy?': type(CreatedBySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user who created the schedule.',
    ),
  ),
  'CreateDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the schedule was created.'),
  ),
  'JobNames?': type(JobNameListSchema).and(
    type('unknown').describe('A list of jobs to be run, according to the schedule.'),
  ),
  'LastModifiedBy?': type(LastModifiedBySchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the user who last modified the schedule.',
    ),
  ),
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The date and time when the schedule was last modified.'),
  ),
  'ResourceArn?': type(ArnSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the schedule.'),
  ),
  'CronExpression?': type(CronExpressionSchema).and(
    type('unknown').describe(
      'The dates and times when the job is to run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags that have been applied to the schedule.'),
  ),
  Name: type(ScheduleNameSchema).and(type('unknown').describe('The name of the schedule.')),
})
  .describe('Represents one or more dates and times when a job is to run.')
  .configure({ ref: 'Schedule' })

export type Schedule = typeof ScheduleSchema.infer

export const ScheduleListSchema = type(ScheduleSchema).array().configure({ ref: 'ScheduleList' })

export type ScheduleList = typeof ScheduleListSchema.infer

export const ListSchedulesResponseSchema = type({
  Schedules: type(ScheduleListSchema).and(
    type('unknown').describe('A list of schedules that are defined.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'A token that you can use in a subsequent call to retrieve the next set of results.',
    ),
  ),
}).configure({ ref: 'ListSchedulesResponse' })

export type ListSchedulesResponse = typeof ListSchedulesResponseSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('A list of tags associated with the DataBrew resource.'),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const PublishRecipeResponseSchema = type({
  Name: type(RecipeNameSchema).and(
    type('unknown').describe('The name of the recipe that you published.'),
  ),
}).configure({ ref: 'PublishRecipeResponse' })

export type PublishRecipeResponse = typeof PublishRecipeResponseSchema.infer

export const ResultSchema = type('string').configure({ ref: 'Result' })

export type Result = typeof ResultSchema.infer

export const ActionIdSchema = type('number.integer').configure({ ref: 'ActionId' })

export type ActionId = typeof ActionIdSchema.infer

export const SendProjectSessionActionResponseSchema = type({
  'Result?': type(ResultSchema).and(
    type('unknown').describe('A message indicating the result of performing the action.'),
  ),
  Name: type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project that was affected by the action.'),
  ),
  'ActionId?': type(ActionIdSchema).and(
    type('unknown').describe('A unique identifier for the action that was performed.'),
  ),
}).configure({ ref: 'SendProjectSessionActionResponse' })

export type SendProjectSessionActionResponse = typeof SendProjectSessionActionResponseSchema.infer

export const StartColumnIndexSchema = type('number.integer >= 0').configure({
  ref: 'StartColumnIndex',
})

export type StartColumnIndex = typeof StartColumnIndexSchema.infer

export const ColumnRangeSchema = type('number.integer >= 0 & number.integer <= 20').configure({
  ref: 'ColumnRange',
})

export type ColumnRange = typeof ColumnRangeSchema.infer

export const HiddenColumnListSchema = type(ColumnNameSchema)
  .array()
  .configure({ ref: 'HiddenColumnList' })

export type HiddenColumnList = typeof HiddenColumnListSchema.infer

export const StartRowIndexSchema = type('number.integer >= 0').configure({ ref: 'StartRowIndex' })

export type StartRowIndex = typeof StartRowIndexSchema.infer

export const RowRangeSchema = type('number.integer').configure({ ref: 'RowRange' })

export type RowRange = typeof RowRangeSchema.infer

export const AnalyticsModeSchema = type("'ENABLE' | 'DISABLE'").configure({ ref: 'AnalyticsMode' })

export type AnalyticsMode = typeof AnalyticsModeSchema.infer

export const StartJobRunResponseSchema = type({
  RunId: type(JobRunIdSchema).and(
    type('unknown').describe('A system-generated identifier for this particular job run.'),
  ),
}).configure({ ref: 'StartJobRunResponse' })

export type StartJobRunResponse = typeof StartJobRunResponseSchema.infer

export const ClientSessionIdSchema = type('string')
  .and(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ClientSessionId' })

export type ClientSessionId = typeof ClientSessionIdSchema.infer

export const StartProjectSessionResponseSchema = type({
  Name: type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project to be acted upon.'),
  ),
  'ClientSessionId?': type(ClientSessionIdSchema).and(
    type('unknown').describe('A system-generated identifier for the session.'),
  ),
}).configure({ ref: 'StartProjectSessionResponse' })

export type StartProjectSessionResponse = typeof StartProjectSessionResponseSchema.infer

export const StopJobRunResponseSchema = type({
  RunId: type(JobRunIdSchema).and(
    type('unknown').describe('The ID of the job run that you stopped.'),
  ),
}).configure({ ref: 'StopJobRunResponse' })

export type StopJobRunResponse = typeof StopJobRunResponseSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const UpdateDatasetResponseSchema = type({
  Name: type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset that you updated.'),
  ),
}).configure({ ref: 'UpdateDatasetResponse' })

export type UpdateDatasetResponse = typeof UpdateDatasetResponseSchema.infer

export const UpdateProfileJobResponseSchema = type({
  Name: type(JobNameSchema).and(type('unknown').describe('The name of the job that was updated.')),
}).configure({ ref: 'UpdateProfileJobResponse' })

export type UpdateProfileJobResponse = typeof UpdateProfileJobResponseSchema.infer

export const UpdateProjectResponseSchema = type({
  'LastModifiedDate?': type(DateSchema).and(
    type('unknown').describe('The date and time that the project was last modified.'),
  ),
  Name: type(ProjectNameSchema).and(
    type('unknown').describe('The name of the project that you updated.'),
  ),
}).configure({ ref: 'UpdateProjectResponse' })

export type UpdateProjectResponse = typeof UpdateProjectResponseSchema.infer

export const UpdateRecipeResponseSchema = type({
  Name: type(RecipeNameSchema).and(
    type('unknown').describe('The name of the recipe that was updated.'),
  ),
}).configure({ ref: 'UpdateRecipeResponse' })

export type UpdateRecipeResponse = typeof UpdateRecipeResponseSchema.infer

export const UpdateRecipeJobResponseSchema = type({
  Name: type(JobNameSchema).and(type('unknown').describe('The name of the job that you updated.')),
}).configure({ ref: 'UpdateRecipeJobResponse' })

export type UpdateRecipeJobResponse = typeof UpdateRecipeJobResponseSchema.infer

export const UpdateRulesetResponseSchema = type({
  Name: type(RulesetNameSchema).and(type('unknown').describe('The name of the updated ruleset.')),
}).configure({ ref: 'UpdateRulesetResponse' })

export type UpdateRulesetResponse = typeof UpdateRulesetResponseSchema.infer

export const UpdateScheduleResponseSchema = type({
  Name: type(ScheduleNameSchema).and(
    type('unknown').describe('The name of the schedule that was updated.'),
  ),
}).configure({ ref: 'UpdateScheduleResponse' })

export type UpdateScheduleResponse = typeof UpdateScheduleResponseSchema.infer

export const AssumeControlSchema = type('boolean').configure({ ref: 'AssumeControl' })

export type AssumeControl = typeof AssumeControlSchema.infer

export const RecipeVersionListSchema = type(type(RecipeVersionSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'RecipeVersionList' })

export type RecipeVersionList = typeof RecipeVersionListSchema.infer

export const BatchDeleteRecipeVersionRequestSchema = type({
  RecipeVersions: type(RecipeVersionListSchema).and(
    type('unknown').describe(
      'An array of version identifiers, for the recipe versions to be deleted. You can specify numeric versions (<code>X.Y</code>) or <code>LATEST_WORKING</code>. <code>LATEST_PUBLISHED</code> is not supported.',
    ),
  ),
}).configure({ ref: 'BatchDeleteRecipeVersionRequest' })

export type BatchDeleteRecipeVersionRequest = typeof BatchDeleteRecipeVersionRequestSchema.infer

export const CreateDatasetRequestSchema = type({
  Name: type(DatasetNameSchema).and(
    type('unknown').describe(
      'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
    ),
  ),
  'Format?': type(InputFormatSchema).and(
    type('unknown').describe(
      'The file format of a dataset that is created from an Amazon S3 file or folder.',
    ),
  ),
  'FormatOptions?': FormatOptionsSchema,
  Input: InputSchema,
  'PathOptions?': type(PathOptionsSchema).and(
    type('unknown').describe(
      'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags to apply to this dataset.'),
  ),
}).configure({ ref: 'CreateDatasetRequest' })

export type CreateDatasetRequest = typeof CreateDatasetRequestSchema.infer

export const CreateProfileJobRequestSchema = type({
  DatasetName: type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset that this job is to act upon.'),
  ),
  'EncryptionKeyArn?': type(EncryptionKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
    ),
  ),
  'EncryptionMode?': type(EncryptionModeSchema).and(
    type('unknown').describe(
      '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - <code>SSE-KMS</code> - Server-side encryption with KMS-managed keys.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
    ),
  ),
  Name: type(JobNameSchema).and(
    type('unknown').describe(
      'The name of the job to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
    ),
  ),
  'LogSubscription?': type(LogSubscriptionSchema).and(
    type('unknown').describe(
      'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
    ),
  ),
  'MaxCapacity?': type(MaxCapacitySchema).and(
    type('unknown').describe(
      'The maximum number of nodes that DataBrew can use when the job processes data.',
    ),
  ),
  'MaxRetries?': type(MaxRetriesSchema).and(
    type('unknown').describe('The maximum number of times to retry the job after a job run fails.'),
  ),
  OutputLocation: S3LocationSchema,
  'Configuration?': type(ProfileConfigurationSchema).and(
    type('unknown').describe(
      'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
    ),
  ),
  'ValidationConfigurations?': type(ValidationConfigurationListSchema).and(
    type('unknown').describe(
      'List of validation configurations that are applied to the profile job.',
    ),
  ),
  RoleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(type('unknown').describe('Metadata tags to apply to this job.')),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
    ),
  ),
  'JobSample?': type(JobSampleSchema).and(
    type('unknown').describe(
      'Sample configuration for profile jobs only. Determines the number of rows on which the profile job will be executed. If a JobSample value is not provided, the default value will be used. The default value is CUSTOM_ROWS for the mode parameter and 20000 for the size parameter.',
    ),
  ),
}).configure({ ref: 'CreateProfileJobRequest' })

export type CreateProfileJobRequest = typeof CreateProfileJobRequestSchema.infer

export const CreateProjectRequestSchema = type({
  DatasetName: type(DatasetNameSchema).and(
    type('unknown').describe('The name of an existing dataset to associate this project with.'),
  ),
  Name: type(ProjectNameSchema).and(
    type('unknown').describe(
      'A unique name for the new project. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
    ),
  ),
  RecipeName: type(RecipeNameSchema).and(
    type('unknown').describe('The name of an existing recipe to associate with the project.'),
  ),
  'Sample?': SampleSchema,
  RoleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed for this request.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags to apply to this project.'),
  ),
}).configure({ ref: 'CreateProjectRequest' })

export type CreateProjectRequest = typeof CreateProjectRequestSchema.infer

export const CreateRecipeJobRequestSchema = type({
  'DatasetName?': type(DatasetNameSchema).and(
    type('unknown').describe('The name of the dataset that this job processes.'),
  ),
  'EncryptionKeyArn?': type(EncryptionKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
    ),
  ),
  'EncryptionMode?': type(EncryptionModeSchema).and(
    type('unknown').describe(
      '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
    ),
  ),
  Name: type(JobNameSchema).and(
    type('unknown').describe(
      'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
    ),
  ),
  'LogSubscription?': type(LogSubscriptionSchema).and(
    type('unknown').describe(
      'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
    ),
  ),
  'MaxCapacity?': type(MaxCapacitySchema).and(
    type('unknown').describe(
      'The maximum number of nodes that DataBrew can consume when the job processes data.',
    ),
  ),
  'MaxRetries?': type(MaxRetriesSchema).and(
    type('unknown').describe('The maximum number of times to retry the job after a job run fails.'),
  ),
  'Outputs?': type(OutputListSchema).and(
    type('unknown').describe(
      'One or more artifacts that represent the output from running the job.',
    ),
  ),
  'DataCatalogOutputs?': type(DataCatalogOutputListSchema).and(
    type('unknown').describe(
      'One or more artifacts that represent the Glue Data Catalog output from running the job.',
    ),
  ),
  'DatabaseOutputs?': type(DatabaseOutputListSchema).and(
    type('unknown').describe(
      'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
    ),
  ),
  'ProjectName?': type(ProjectNameSchema).and(
    type('unknown').describe(
      'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
    ),
  ),
  'RecipeReference?': RecipeReferenceSchema,
  RoleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(type('unknown').describe('Metadata tags to apply to this job.')),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
    ),
  ),
}).configure({ ref: 'CreateRecipeJobRequest' })

export type CreateRecipeJobRequest = typeof CreateRecipeJobRequestSchema.infer

export const CreateRecipeRequestSchema = type({
  'Description?': type(RecipeDescriptionSchema).and(
    type('unknown').describe('A description for the recipe.'),
  ),
  Name: type(RecipeNameSchema).and(
    type('unknown').describe(
      'A unique name for the recipe. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
    ),
  ),
  Steps: type(RecipeStepListSchema).and(
    type('unknown').describe(
      'An array containing the steps to be performed by the recipe. Each recipe step consists of one recipe action and (optionally) an array of condition expressions.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags to apply to this recipe.'),
  ),
}).configure({ ref: 'CreateRecipeRequest' })

export type CreateRecipeRequest = typeof CreateRecipeRequestSchema.infer

export const CreateRulesetRequestSchema = type({
  Name: type(RulesetNameSchema).and(
    type('unknown').describe(
      'The name of the ruleset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
    ),
  ),
  'Description?': type(RulesetDescriptionSchema).and(
    type('unknown').describe('The description of the ruleset.'),
  ),
  TargetArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
    ),
  ),
  Rules: type(RuleListSchema).and(
    type('unknown').describe(
      'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags to apply to the ruleset.'),
  ),
}).configure({ ref: 'CreateRulesetRequest' })

export type CreateRulesetRequest = typeof CreateRulesetRequestSchema.infer

export const CreateScheduleRequestSchema = type({
  'JobNames?': type(JobNameListSchema).and(
    type('unknown').describe('The name or names of one or more jobs to be run.'),
  ),
  CronExpression: type(CronExpressionSchema).and(
    type('unknown').describe(
      'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
    ),
  ),
  'Tags?': type(TagMapSchema).and(
    type('unknown').describe('Metadata tags to apply to this schedule.'),
  ),
  Name: type(ScheduleNameSchema).and(
    type('unknown').describe(
      'A unique name for the schedule. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
    ),
  ),
}).configure({ ref: 'CreateScheduleRequest' })

export type CreateScheduleRequest = typeof CreateScheduleRequestSchema.infer

export const DeleteDatasetRequestSchema = type({}).configure({ ref: 'DeleteDatasetRequest' })

export type DeleteDatasetRequest = typeof DeleteDatasetRequestSchema.infer

export const DeleteJobRequestSchema = type({}).configure({ ref: 'DeleteJobRequest' })

export type DeleteJobRequest = typeof DeleteJobRequestSchema.infer

export const DeleteProjectRequestSchema = type({}).configure({ ref: 'DeleteProjectRequest' })

export type DeleteProjectRequest = typeof DeleteProjectRequestSchema.infer

export const DeleteRecipeVersionRequestSchema = type({}).configure({
  ref: 'DeleteRecipeVersionRequest',
})

export type DeleteRecipeVersionRequest = typeof DeleteRecipeVersionRequestSchema.infer

export const DeleteRulesetRequestSchema = type({}).configure({ ref: 'DeleteRulesetRequest' })

export type DeleteRulesetRequest = typeof DeleteRulesetRequestSchema.infer

export const DeleteScheduleRequestSchema = type({}).configure({ ref: 'DeleteScheduleRequest' })

export type DeleteScheduleRequest = typeof DeleteScheduleRequestSchema.infer

export const DescribeDatasetRequestSchema = type({}).configure({ ref: 'DescribeDatasetRequest' })

export type DescribeDatasetRequest = typeof DescribeDatasetRequestSchema.infer

export const DescribeJobRequestSchema = type({}).configure({ ref: 'DescribeJobRequest' })

export type DescribeJobRequest = typeof DescribeJobRequestSchema.infer

export const DescribeJobRunRequestSchema = type({}).configure({ ref: 'DescribeJobRunRequest' })

export type DescribeJobRunRequest = typeof DescribeJobRunRequestSchema.infer

export const DescribeProjectRequestSchema = type({}).configure({ ref: 'DescribeProjectRequest' })

export type DescribeProjectRequest = typeof DescribeProjectRequestSchema.infer

export const DescribeRecipeRequestSchema = type({}).configure({ ref: 'DescribeRecipeRequest' })

export type DescribeRecipeRequest = typeof DescribeRecipeRequestSchema.infer

export const DescribeRulesetRequestSchema = type({}).configure({ ref: 'DescribeRulesetRequest' })

export type DescribeRulesetRequest = typeof DescribeRulesetRequestSchema.infer

export const DescribeScheduleRequestSchema = type({}).configure({ ref: 'DescribeScheduleRequest' })

export type DescribeScheduleRequest = typeof DescribeScheduleRequestSchema.infer

export const MaxResults100Schema = type('number.integer >= 1 & number.integer <= 100').configure({
  ref: 'MaxResults100',
})

export type MaxResults100 = typeof MaxResults100Schema.infer

export const ListDatasetsRequestSchema = type({}).configure({ ref: 'ListDatasetsRequest' })

export type ListDatasetsRequest = typeof ListDatasetsRequestSchema.infer

export const ListJobRunsRequestSchema = type({}).configure({ ref: 'ListJobRunsRequest' })

export type ListJobRunsRequest = typeof ListJobRunsRequestSchema.infer

export const ListJobsRequestSchema = type({}).configure({ ref: 'ListJobsRequest' })

export type ListJobsRequest = typeof ListJobsRequestSchema.infer

export const ListProjectsRequestSchema = type({}).configure({ ref: 'ListProjectsRequest' })

export type ListProjectsRequest = typeof ListProjectsRequestSchema.infer

export const ListRecipeVersionsRequestSchema = type({}).configure({
  ref: 'ListRecipeVersionsRequest',
})

export type ListRecipeVersionsRequest = typeof ListRecipeVersionsRequestSchema.infer

export const ListRecipesRequestSchema = type({}).configure({ ref: 'ListRecipesRequest' })

export type ListRecipesRequest = typeof ListRecipesRequestSchema.infer

export const ListRulesetsRequestSchema = type({}).configure({ ref: 'ListRulesetsRequest' })

export type ListRulesetsRequest = typeof ListRulesetsRequestSchema.infer

export const ListSchedulesRequestSchema = type({}).configure({ ref: 'ListSchedulesRequest' })

export type ListSchedulesRequest = typeof ListSchedulesRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const ParameterNameSchema = type('string')
  .and(/^[A-Za-z0-9]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ParameterName' })

export type ParameterName = typeof ParameterNameSchema.infer

export const PreviewSchema = type('boolean').configure({ ref: 'Preview' })

export type Preview = typeof PreviewSchema.infer

export const PublishRecipeRequestSchema = type({
  'Description?': type(RecipeDescriptionSchema).and(
    type('unknown').describe(
      'A description of the recipe to be published, for this version of the recipe.',
    ),
  ),
}).configure({ ref: 'PublishRecipeRequest' })

export type PublishRecipeRequest = typeof PublishRecipeRequestSchema.infer

export const StepIndexSchema = type('number.integer >= 0').configure({ ref: 'StepIndex' })

export type StepIndex = typeof StepIndexSchema.infer

export const ViewFrameSchema = type({
  StartColumnIndex: type(StartColumnIndexSchema).and(
    type('unknown').describe(
      'The starting index for the range of columns to return in the view frame.',
    ),
  ),
  'ColumnRange?': type(ColumnRangeSchema).and(
    type('unknown').describe(
      'The number of columns to include in the view frame, beginning with the <code>StartColumnIndex</code> value and ignoring any columns in the <code>HiddenColumns</code> list.',
    ),
  ),
  'HiddenColumns?': type(HiddenColumnListSchema).and(
    type('unknown').describe('A list of columns to hide in the view frame.'),
  ),
  'StartRowIndex?': type(StartRowIndexSchema).and(
    type('unknown').describe(
      'The starting index for the range of rows to return in the view frame.',
    ),
  ),
  'RowRange?': type(RowRangeSchema).and(
    type('unknown').describe(
      'The number of rows to include in the view frame, beginning with the <code>StartRowIndex</code> value.',
    ),
  ),
  'Analytics?': type(AnalyticsModeSchema).and(
    type('unknown').describe(
      'Controls if analytics computation is enabled or disabled. Enabled by default.',
    ),
  ),
})
  .describe('Represents the data being transformed during an action.')
  .configure({ ref: 'ViewFrame' })

export type ViewFrame = typeof ViewFrameSchema.infer

export const SendProjectSessionActionRequestSchema = type({
  'Preview?': type(PreviewSchema).and(
    type('unknown').describe(
      'If true, the result of the recipe step will be returned, but not applied.',
    ),
  ),
  'RecipeStep?': RecipeStepSchema,
  'StepIndex?': type(StepIndexSchema).and(
    type('unknown').describe(
      'The index from which to preview a step. This index is used to preview the result of steps that have already been applied, so that the resulting view frame is from earlier in the view frame stack.',
    ),
  ),
  'ClientSessionId?': type(ClientSessionIdSchema).and(
    type('unknown').describe(
      "A unique identifier for an interactive session that's currently open and ready for work. The action will be performed on this session.",
    ),
  ),
  'ViewFrame?': ViewFrameSchema,
}).configure({ ref: 'SendProjectSessionActionRequest' })

export type SendProjectSessionActionRequest = typeof SendProjectSessionActionRequestSchema.infer

export const StartJobRunRequestSchema = type({}).configure({ ref: 'StartJobRunRequest' })

export type StartJobRunRequest = typeof StartJobRunRequestSchema.infer

export const StartProjectSessionRequestSchema = type({
  'AssumeControl?': type(AssumeControlSchema).and(
    type('unknown').describe(
      'A value that, if true, enables you to take control of a session, even if a different client is currently accessing the project.',
    ),
  ),
}).configure({ ref: 'StartProjectSessionRequest' })

export type StartProjectSessionRequest = typeof StartProjectSessionRequestSchema.infer

export const StopJobRunRequestSchema = type({}).configure({ ref: 'StopJobRunRequest' })

export type StopJobRunRequest = typeof StopJobRunRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 200'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagMapSchema).and(
    type('unknown').describe('One or more tags to be assigned to the resource.'),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateDatasetRequestSchema = type({
  'Format?': type(InputFormatSchema).and(
    type('unknown').describe(
      'The file format of a dataset that is created from an Amazon S3 file or folder.',
    ),
  ),
  'FormatOptions?': FormatOptionsSchema,
  Input: InputSchema,
  'PathOptions?': type(PathOptionsSchema).and(
    type('unknown').describe(
      'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
    ),
  ),
}).configure({ ref: 'UpdateDatasetRequest' })

export type UpdateDatasetRequest = typeof UpdateDatasetRequestSchema.infer

export const UpdateProfileJobRequestSchema = type({
  'Configuration?': type(ProfileConfigurationSchema).and(
    type('unknown').describe(
      'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
    ),
  ),
  'EncryptionKeyArn?': type(EncryptionKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
    ),
  ),
  'EncryptionMode?': type(EncryptionModeSchema).and(
    type('unknown').describe(
      '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
    ),
  ),
  'LogSubscription?': type(LogSubscriptionSchema).and(
    type('unknown').describe(
      'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
    ),
  ),
  'MaxCapacity?': type(MaxCapacitySchema).and(
    type('unknown').describe(
      'The maximum number of compute nodes that DataBrew can use when the job processes data.',
    ),
  ),
  'MaxRetries?': type(MaxRetriesSchema).and(
    type('unknown').describe('The maximum number of times to retry the job after a job run fails.'),
  ),
  OutputLocation: S3LocationSchema,
  'ValidationConfigurations?': type(ValidationConfigurationListSchema).and(
    type('unknown').describe(
      'List of validation configurations that are applied to the profile job.',
    ),
  ),
  RoleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
    ),
  ),
  'JobSample?': type(JobSampleSchema).and(
    type('unknown').describe(
      'Sample configuration for Profile Jobs only. Determines the number of rows on which the Profile job will be executed. If a JobSample value is not provided for profile jobs, the default value will be used. The default value is CUSTOM_ROWS for the mode parameter and 20000 for the size parameter.',
    ),
  ),
}).configure({ ref: 'UpdateProfileJobRequest' })

export type UpdateProfileJobRequest = typeof UpdateProfileJobRequestSchema.infer

export const UpdateProjectRequestSchema = type({
  'Sample?': SampleSchema,
  RoleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the IAM role to be assumed for this request.',
    ),
  ),
}).configure({ ref: 'UpdateProjectRequest' })

export type UpdateProjectRequest = typeof UpdateProjectRequestSchema.infer

export const UpdateRecipeJobRequestSchema = type({
  'EncryptionKeyArn?': type(EncryptionKeyArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
    ),
  ),
  'EncryptionMode?': type(EncryptionModeSchema).and(
    type('unknown').describe(
      '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
    ),
  ),
  'LogSubscription?': type(LogSubscriptionSchema).and(
    type('unknown').describe(
      'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
    ),
  ),
  'MaxCapacity?': type(MaxCapacitySchema).and(
    type('unknown').describe(
      'The maximum number of nodes that DataBrew can consume when the job processes data.',
    ),
  ),
  'MaxRetries?': type(MaxRetriesSchema).and(
    type('unknown').describe('The maximum number of times to retry the job after a job run fails.'),
  ),
  'Outputs?': type(OutputListSchema).and(
    type('unknown').describe(
      'One or more artifacts that represent the output from running the job. ',
    ),
  ),
  'DataCatalogOutputs?': type(DataCatalogOutputListSchema).and(
    type('unknown').describe(
      'One or more artifacts that represent the Glue Data Catalog output from running the job.',
    ),
  ),
  'DatabaseOutputs?': type(DatabaseOutputListSchema).and(
    type('unknown').describe(
      'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
    ),
  ),
  RoleArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
    ),
  ),
  'Timeout?': type(TimeoutSchema).and(
    type('unknown').describe(
      "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
    ),
  ),
}).configure({ ref: 'UpdateRecipeJobRequest' })

export type UpdateRecipeJobRequest = typeof UpdateRecipeJobRequestSchema.infer

export const UpdateRecipeRequestSchema = type({
  'Description?': type(RecipeDescriptionSchema).and(
    type('unknown').describe('A description of the recipe.'),
  ),
  'Steps?': type(RecipeStepListSchema).and(
    type('unknown').describe(
      'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
    ),
  ),
}).configure({ ref: 'UpdateRecipeRequest' })

export type UpdateRecipeRequest = typeof UpdateRecipeRequestSchema.infer

export const UpdateRulesetRequestSchema = type({
  'Description?': type(RulesetDescriptionSchema).and(
    type('unknown').describe('The description of the ruleset.'),
  ),
  Rules: type(RuleListSchema).and(
    type('unknown').describe(
      'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
    ),
  ),
}).configure({ ref: 'UpdateRulesetRequest' })

export type UpdateRulesetRequest = typeof UpdateRulesetRequestSchema.infer

export const UpdateScheduleRequestSchema = type({
  'JobNames?': type(JobNameListSchema).and(
    type('unknown').describe('The name or names of one or more jobs to be run for this schedule.'),
  ),
  CronExpression: type(CronExpressionSchema).and(
    type('unknown').describe(
      'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
    ),
  ),
}).configure({ ref: 'UpdateScheduleRequest' })

export type UpdateScheduleRequest = typeof UpdateScheduleRequestSchema.infer

export const ValueReferenceSchema = type('string')
  .and(/^:[A-Za-z0-9_]+$/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ValueReference' })

export type ValueReference = typeof ValueReferenceSchema.infer

export const XAmzContentSha256ParamsSchema = resolver(type('string'))
export const XAmzDateParamsSchema = resolver(type('string'))
export const XAmzAlgorithmParamsSchema = resolver(type('string'))
export const XAmzCredentialParamsSchema = resolver(type('string'))
export const XAmzSecurityTokenParamsSchema = resolver(type('string'))
export const XAmzSignatureParamsSchema = resolver(type('string'))
export const XAmzSignedHeadersParamsSchema = resolver(type('string'))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
