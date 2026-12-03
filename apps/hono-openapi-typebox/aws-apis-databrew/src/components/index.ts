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

export const RecipeNameSchema = Type.String({ ref: 'RecipeName', minLength: 1, maxLength: 255 })

export type RecipeName = Static<typeof RecipeNameSchema>

export const ErrorCodeSchema = Type.String({ ref: 'ErrorCode', pattern: '^[1-5][0-9][0-9]$' })

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const RecipeErrorMessageSchema = Type.String({ ref: 'RecipeErrorMessage' })

export type RecipeErrorMessage = Static<typeof RecipeErrorMessageSchema>

export const RecipeVersionSchema = Type.String({
  ref: 'RecipeVersion',
  minLength: 1,
  maxLength: 16,
})

export type RecipeVersion = Static<typeof RecipeVersionSchema>

export const RecipeVersionErrorDetailSchema = Type.Object(
  {
    ErrorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({ description: 'The HTTP status code for the error.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        RecipeErrorMessageSchema,
        Type.Any({ description: 'The text of the error message.' }),
      ]),
    ),
    RecipeVersion: Type.Optional(
      Type.Intersect([
        RecipeVersionSchema,
        Type.Any({
          description: 'The identifier for the recipe version associated with this error.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecipeVersionErrorDetail',
    description:
      'Represents any errors encountered when attempting to delete multiple recipe versions.',
  },
)

export type RecipeVersionErrorDetail = Static<typeof RecipeVersionErrorDetailSchema>

export const RecipeErrorListSchema = Type.Array(RecipeVersionErrorDetailSchema, {
  ref: 'RecipeErrorList',
})

export type RecipeErrorList = Static<typeof RecipeErrorListSchema>

export const BatchDeleteRecipeVersionResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      RecipeNameSchema,
      Type.Any({ description: 'The name of the recipe that was modified.' }),
    ]),
    Errors: Type.Optional(
      Type.Intersect([
        RecipeErrorListSchema,
        Type.Any({
          description:
            'Errors, if any, that occurred while attempting to delete the recipe versions.',
        }),
      ]),
    ),
  },
  { ref: 'BatchDeleteRecipeVersionResponse' },
)

export type BatchDeleteRecipeVersionResponse = Static<typeof BatchDeleteRecipeVersionResponseSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = Type.Any({ ref: 'ValidationException' })

export type ValidationException = Static<typeof ValidationExceptionSchema>

export const DatasetNameSchema = Type.String({ ref: 'DatasetName', minLength: 1, maxLength: 255 })

export type DatasetName = Static<typeof DatasetNameSchema>

export const CreateDatasetResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      DatasetNameSchema,
      Type.Any({ description: 'The name of the dataset that you created.' }),
    ]),
  },
  { ref: 'CreateDatasetResponse' },
)

export type CreateDatasetResponse = Static<typeof CreateDatasetResponseSchema>

export const MultiLineSchema = Type.Boolean({ ref: 'MultiLine' })

export type MultiLine = Static<typeof MultiLineSchema>

export const JsonOptionsSchema = Type.Object(
  {
    MultiLine: Type.Optional(
      Type.Intersect([
        MultiLineSchema,
        Type.Any({
          description:
            'A value that specifies whether JSON input contains embedded new line characters.',
        }),
      ]),
    ),
  },
  {
    ref: 'JsonOptions',
    description:
      'Represents the JSON-specific options that define how input is to be interpreted by Glue DataBrew.',
  },
)

export type JsonOptions = Static<typeof JsonOptionsSchema>

export const SheetNameSchema = Type.String({ ref: 'SheetName', minLength: 1, maxLength: 31 })

export type SheetName = Static<typeof SheetNameSchema>

export const SheetNameListSchema = Type.Array(SheetNameSchema, {
  ref: 'SheetNameList',
  minItems: 1,
  maxItems: 1,
})

export type SheetNameList = Static<typeof SheetNameListSchema>

export const SheetIndexSchema = Type.Integer({ ref: 'SheetIndex', minimum: 0, maximum: 200 })

export type SheetIndex = Static<typeof SheetIndexSchema>

export const SheetIndexListSchema = Type.Array(SheetIndexSchema, {
  ref: 'SheetIndexList',
  minItems: 1,
  maxItems: 1,
})

export type SheetIndexList = Static<typeof SheetIndexListSchema>

export const HeaderRowSchema = Type.Boolean({ ref: 'HeaderRow' })

export type HeaderRow = Static<typeof HeaderRowSchema>

export const ExcelOptionsSchema = Type.Object(
  {
    SheetNames: Type.Optional(
      Type.Intersect([
        SheetNameListSchema,
        Type.Any({
          description:
            'One or more named sheets in the Excel file that will be included in the dataset.',
        }),
      ]),
    ),
    SheetIndexes: Type.Optional(
      Type.Intersect([
        SheetIndexListSchema,
        Type.Any({
          description:
            'One or more sheet numbers in the Excel file that will be included in the dataset.',
        }),
      ]),
    ),
    HeaderRow: Type.Optional(
      Type.Intersect([
        HeaderRowSchema,
        Type.Any({
          description:
            'A variable that specifies whether the first row in the file is parsed as the header. If this value is false, column names are auto-generated.',
        }),
      ]),
    ),
  },
  {
    ref: 'ExcelOptions',
    description:
      'Represents a set of options that define how DataBrew will interpret a Microsoft Excel file when creating a dataset from that file.',
  },
)

export type ExcelOptions = Static<typeof ExcelOptionsSchema>

export const DelimiterSchema = Type.String({ ref: 'Delimiter', minLength: 1, maxLength: 1 })

export type Delimiter = Static<typeof DelimiterSchema>

export const CsvOptionsSchema = Type.Object(
  {
    Delimiter: Type.Optional(
      Type.Intersect([
        DelimiterSchema,
        Type.Any({
          description:
            'A single character that specifies the delimiter being used in the CSV file.',
        }),
      ]),
    ),
    HeaderRow: Type.Optional(
      Type.Intersect([
        HeaderRowSchema,
        Type.Any({
          description:
            'A variable that specifies whether the first row in the file is parsed as the header. If this value is false, column names are auto-generated.',
        }),
      ]),
    ),
  },
  {
    ref: 'CsvOptions',
    description:
      'Represents a set of options that define how DataBrew will read a comma-separated value (CSV) file when creating a dataset from that file.',
  },
)

export type CsvOptions = Static<typeof CsvOptionsSchema>

export const BucketSchema = Type.String({ ref: 'Bucket', minLength: 3, maxLength: 63 })

export type Bucket = Static<typeof BucketSchema>

export const KeySchema = Type.String({ ref: 'Key', minLength: 1, maxLength: 1280 })

export type Key = Static<typeof KeySchema>

export const BucketOwnerSchema = Type.String({
  ref: 'BucketOwner',
  pattern: '^[0-9]{12}$',
  minLength: 12,
  maxLength: 12,
})

export type BucketOwner = Static<typeof BucketOwnerSchema>

export const S3LocationSchema = Type.Object(
  {
    Bucket: Type.Intersect([BucketSchema, Type.Any({ description: 'The Amazon S3 bucket name.' })]),
    Key: Type.Optional(
      Type.Intersect([
        KeySchema,
        Type.Any({ description: 'The unique name of the object in the bucket.' }),
      ]),
    ),
    BucketOwner: Type.Optional(
      Type.Intersect([
        BucketOwnerSchema,
        Type.Any({ description: 'The Amazon Web Services account ID of the bucket owner.' }),
      ]),
    ),
  },
  {
    ref: 'S3Location',
    description:
      'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
  },
)

export type S3Location = Static<typeof S3LocationSchema>

export const CatalogIdSchema = Type.String({ ref: 'CatalogId', minLength: 1, maxLength: 255 })

export type CatalogId = Static<typeof CatalogIdSchema>

export const DatabaseNameSchema = Type.String({ ref: 'DatabaseName', minLength: 1, maxLength: 255 })

export type DatabaseName = Static<typeof DatabaseNameSchema>

export const TableNameSchema = Type.String({ ref: 'TableName', minLength: 1, maxLength: 255 })

export type TableName = Static<typeof TableNameSchema>

export const DataCatalogInputDefinitionSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdSchema,
        Type.Any({
          description:
            'The unique identifier of the Amazon Web Services account that holds the Data Catalog that stores the data.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      DatabaseNameSchema,
      Type.Any({ description: 'The name of a database in the Data Catalog.' }),
    ]),
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({
        description:
          'The name of a database table in the Data Catalog. This table corresponds to a DataBrew dataset.',
      }),
    ]),
    TempDirectory: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description:
            'Represents an Amazon location where DataBrew can store intermediate results.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataCatalogInputDefinition',
    description:
      'Represents how metadata stored in the Glue Data Catalog is defined in a DataBrew dataset. ',
  },
)

export type DataCatalogInputDefinition = Static<typeof DataCatalogInputDefinitionSchema>

export const GlueConnectionNameSchema = Type.String({
  ref: 'GlueConnectionName',
  minLength: 1,
  maxLength: 255,
})

export type GlueConnectionName = Static<typeof GlueConnectionNameSchema>

export const DatabaseTableNameSchema = Type.String({
  ref: 'DatabaseTableName',
  minLength: 1,
  maxLength: 255,
})

export type DatabaseTableName = Static<typeof DatabaseTableNameSchema>

export const QueryStringSchema = Type.String({ ref: 'QueryString', minLength: 1, maxLength: 10000 })

export type QueryString = Static<typeof QueryStringSchema>

export const DatabaseInputDefinitionSchema = Type.Object(
  {
    GlueConnectionName: Type.Intersect([
      GlueConnectionNameSchema,
      Type.Any({
        description:
          'The Glue Connection that stores the connection information for the target database.',
      }),
    ]),
    DatabaseTableName: Type.Optional(
      Type.Intersect([
        DatabaseTableNameSchema,
        Type.Any({ description: 'The table within the target database.' }),
      ]),
    ),
    TempDirectory: Type.Optional(S3LocationSchema),
    QueryString: Type.Optional(
      Type.Intersect([
        QueryStringSchema,
        Type.Any({
          description:
            'Custom SQL to run against the provided Glue connection. This SQL will be used as the input for DataBrew projects and jobs.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatabaseInputDefinition',
    description: 'Connection information for dataset input files stored in a database.',
  },
)

export type DatabaseInputDefinition = Static<typeof DatabaseInputDefinitionSchema>

export const ArnSchema = Type.String({ ref: 'Arn', minLength: 20, maxLength: 2048 })

export type Arn = Static<typeof ArnSchema>

export const MetadataSchema = Type.Object(
  {
    SourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) associated with the dataset. Currently, DataBrew only supports ARNs from Amazon AppFlow.',
        }),
      ]),
    ),
  },
  {
    ref: 'Metadata',
    description: 'Contains additional resource information needed for specific datasets.',
  },
)

export type Metadata = Static<typeof MetadataSchema>

export const ExpressionSchema = Type.String({
  ref: 'Expression',
  pattern: '^[<>0-9A-Za-z_.,:)(!= ]+$',
  minLength: 4,
  maxLength: 1024,
})

export type Expression = Static<typeof ExpressionSchema>

export const ConditionValueSchema = Type.String({ ref: 'ConditionValue', maxLength: 1024 })

export type ConditionValue = Static<typeof ConditionValueSchema>

export const ValuesMapSchema = Type.Record(Type.String(), ConditionValueSchema, {
  ref: 'ValuesMap',
})

export type ValuesMap = Static<typeof ValuesMapSchema>

export const FilterExpressionSchema = Type.Object(
  {
    Expression: Type.Intersect([
      ExpressionSchema,
      Type.Any({
        description:
          'The expression which includes condition names followed by substitution variables, possibly grouped and combined with other conditions. For example, "(starts_with :prefix1 or starts_with :prefix2) and (ends_with :suffix1 or ends_with :suffix2)". Substitution variables should start with \':\' symbol.',
      }),
    ]),
    ValuesMap: Type.Intersect([
      ValuesMapSchema,
      Type.Any({
        description:
          'The map of substitution variable names to their values used in this filter expression.',
      }),
    ]),
  },
  {
    ref: 'FilterExpression',
    description:
      'Represents a structure for defining parameter conditions. Supported conditions are described here: <a href="https://docs.aws.amazon.com/databrew/latest/dg/datasets.multiple-files.html#conditions.for.dynamic.datasets">Supported conditions for dynamic datasets</a> in the <i>Glue DataBrew Developer Guide</i>.',
  },
)

export type FilterExpression = Static<typeof FilterExpressionSchema>

export const MaxFilesSchema = Type.Integer({ ref: 'MaxFiles', minimum: 1 })

export type MaxFiles = Static<typeof MaxFilesSchema>

export const OrderedBySchema = Type.Literal('LAST_MODIFIED_DATE', { ref: 'OrderedBy' })

export type OrderedBy = Static<typeof OrderedBySchema>

export const OrderSchema = Type.Union([Type.Literal('DESCENDING'), Type.Literal('ASCENDING')], {
  ref: 'Order',
})

export type Order = Static<typeof OrderSchema>

export const FilesLimitSchema = Type.Object(
  {
    MaxFiles: Type.Intersect([
      MaxFilesSchema,
      Type.Any({ description: 'The number of Amazon S3 files to select.' }),
    ]),
    OrderedBy: Type.Optional(
      Type.Intersect([
        OrderedBySchema,
        Type.Any({
          description:
            "A criteria to use for Amazon S3 files sorting before their selection. By default uses LAST_MODIFIED_DATE as a sorting criteria. Currently it's the only allowed value.",
        }),
      ]),
    ),
    Order: Type.Optional(
      Type.Intersect([
        OrderSchema,
        Type.Any({
          description:
            'A criteria to use for Amazon S3 files sorting before their selection. By default uses DESCENDING order, i.e. most recent files are selected first. Another possible value is ASCENDING.',
        }),
      ]),
    ),
  },
  {
    ref: 'FilesLimit',
    description:
      'Represents a limit imposed on number of Amazon S3 files that should be selected for a dataset from a connected Amazon S3 path.',
  },
)

export type FilesLimit = Static<typeof FilesLimitSchema>

export const PathParameterNameSchema = Type.String({
  ref: 'PathParameterName',
  minLength: 1,
  maxLength: 255,
})

export type PathParameterName = Static<typeof PathParameterNameSchema>

export const ParameterTypeSchema = Type.Union(
  [Type.Literal('Datetime'), Type.Literal('Number'), Type.Literal('String')],
  { ref: 'ParameterType' },
)

export type ParameterType = Static<typeof ParameterTypeSchema>

export const DatetimeFormatSchema = Type.String({
  ref: 'DatetimeFormat',
  minLength: 2,
  maxLength: 100,
})

export type DatetimeFormat = Static<typeof DatetimeFormatSchema>

export const TimezoneOffsetSchema = Type.String({
  ref: 'TimezoneOffset',
  pattern: '^(Z|[-+](\\d|\\d{2}|\\d{2}:?\\d{2}))$',
  minLength: 1,
  maxLength: 6,
})

export type TimezoneOffset = Static<typeof TimezoneOffsetSchema>

export const LocaleCodeSchema = Type.String({
  ref: 'LocaleCode',
  pattern: '^[A-Za-z0-9_\\.#@\\-]+$',
  minLength: 2,
  maxLength: 100,
})

export type LocaleCode = Static<typeof LocaleCodeSchema>

export const DatetimeOptionsSchema = Type.Object(
  {
    Format: Type.Intersect([
      DatetimeFormatSchema,
      Type.Any({
        description:
          'Required option, that defines the datetime format used for a date parameter in the Amazon S3 path. Should use only supported datetime specifiers and separation characters, all literal a-z or A-Z characters should be escaped with single quotes. E.g. "MM.dd.yyyy-\'at\'-HH:mm".',
      }),
    ]),
    TimezoneOffset: Type.Optional(
      Type.Intersect([
        TimezoneOffsetSchema,
        Type.Any({
          description:
            "Optional value for a timezone offset of the datetime parameter value in the Amazon S3 path. Shouldn't be used if Format for this parameter includes timezone fields. If no offset specified, UTC is assumed.",
        }),
      ]),
    ),
    LocaleCode: Type.Optional(
      Type.Intersect([
        LocaleCodeSchema,
        Type.Any({
          description:
            'Optional value for a non-US locale code, needed for correct interpretation of some date formats.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatetimeOptions',
    description:
      'Represents additional options for correct interpretation of datetime parameters used in the Amazon S3 path of a dataset.',
  },
)

export type DatetimeOptions = Static<typeof DatetimeOptionsSchema>

export const CreateColumnSchema = Type.Boolean({ ref: 'CreateColumn' })

export type CreateColumn = Static<typeof CreateColumnSchema>

export const DatasetParameterSchema = Type.Object(
  {
    Name: Type.Intersect([
      PathParameterNameSchema,
      Type.Any({
        description: "The name of the parameter that is used in the dataset's Amazon S3 path.",
      }),
    ]),
    Type: Type.Intersect([
      ParameterTypeSchema,
      Type.Any({
        description:
          "The type of the dataset parameter, can be one of a 'String', 'Number' or 'Datetime'.",
      }),
    ]),
    DatetimeOptions: Type.Optional(
      Type.Intersect([
        DatetimeOptionsSchema,
        Type.Any({
          description:
            'Additional parameter options such as a format and a timezone. Required for datetime parameters.',
        }),
      ]),
    ),
    CreateColumn: Type.Optional(
      Type.Intersect([
        CreateColumnSchema,
        Type.Any({
          description:
            'Optional boolean value that defines whether the captured value of this parameter should be used to create a new column in a dataset.',
        }),
      ]),
    ),
    Filter: Type.Optional(
      Type.Intersect([
        FilterExpressionSchema,
        Type.Any({
          description:
            'The optional filter expression structure to apply additional matching criteria to the parameter.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatasetParameter',
    description:
      'Represents a dataset parameter that defines type and conditions for a parameter in the Amazon S3 path of the dataset.',
  },
)

export type DatasetParameter = Static<typeof DatasetParameterSchema>

export const PathParametersMapSchema = Type.Record(Type.String(), DatasetParameterSchema, {
  ref: 'PathParametersMap',
  minProperties: 1,
  maxProperties: 10,
  description:
    'A structure that map names of parameters used in the Amazon S3 path of a dataset to their definitions. A definition includes parameter type and conditions.',
})

export type PathParametersMap = Static<typeof PathParametersMapSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = Type.Any({
  ref: 'ServiceQuotaExceededException',
})

export type ServiceQuotaExceededException = Static<typeof ServiceQuotaExceededExceptionSchema>

export const JobNameSchema = Type.String({ ref: 'JobName', minLength: 1, maxLength: 240 })

export type JobName = Static<typeof JobNameSchema>

export const CreateProfileJobResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      JobNameSchema,
      Type.Any({ description: 'The name of the job that was created.' }),
    ]),
  },
  { ref: 'CreateProfileJobResponse' },
)

export type CreateProfileJobResponse = Static<typeof CreateProfileJobResponseSchema>

export const StatisticSchema = Type.String({
  ref: 'Statistic',
  pattern: '^[A-Z\\_]+$',
  minLength: 1,
  maxLength: 128,
})

export type Statistic = Static<typeof StatisticSchema>

export const StatisticListSchema = Type.Array(StatisticSchema, {
  ref: 'StatisticList',
  minItems: 1,
})

export type StatisticList = Static<typeof StatisticListSchema>

export const ParameterValueSchema = Type.String({
  ref: 'ParameterValue',
  minLength: 1,
  maxLength: 32768,
})

export type ParameterValue = Static<typeof ParameterValueSchema>

export const ParameterMapSchema = Type.Record(Type.String(), ParameterValueSchema, {
  ref: 'ParameterMap',
})

export type ParameterMap = Static<typeof ParameterMapSchema>

export const StatisticOverrideSchema = Type.Object(
  {
    Statistic: Type.Intersect([
      StatisticSchema,
      Type.Any({ description: 'The name of an evaluation' }),
    ]),
    Parameters: Type.Intersect([
      ParameterMapSchema,
      Type.Any({ description: 'A map that includes overrides of an evaluation’s parameters.' }),
    ]),
  },
  {
    ref: 'StatisticOverride',
    description: 'Override of a particular evaluation for a profile job. ',
  },
)

export type StatisticOverride = Static<typeof StatisticOverrideSchema>

export const StatisticOverrideListSchema = Type.Array(StatisticOverrideSchema, {
  ref: 'StatisticOverrideList',
  minItems: 1,
})

export type StatisticOverrideList = Static<typeof StatisticOverrideListSchema>

export const StatisticsConfigurationSchema = Type.Object(
  {
    IncludedStatistics: Type.Optional(
      Type.Intersect([
        StatisticListSchema,
        Type.Any({
          description:
            'List of included evaluations. When the list is undefined, all supported evaluations will be included.',
        }),
      ]),
    ),
    Overrides: Type.Optional(
      Type.Intersect([
        StatisticOverrideListSchema,
        Type.Any({ description: 'List of overrides for evaluations.' }),
      ]),
    ),
  },
  {
    ref: 'StatisticsConfiguration',
    description:
      'Configuration of evaluations for a profile job. This configuration can be used to select evaluations and override the parameters of selected evaluations. ',
  },
)

export type StatisticsConfiguration = Static<typeof StatisticsConfigurationSchema>

export const ColumnNameSchema = Type.String({ ref: 'ColumnName', minLength: 1, maxLength: 255 })

export type ColumnName = Static<typeof ColumnNameSchema>

export const ColumnSelectorSchema = Type.Object(
  {
    Regex: Type.Optional(
      Type.Intersect([
        ColumnNameSchema,
        Type.Any({ description: 'A regular expression for selecting a column from a dataset.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        ColumnNameSchema,
        Type.Any({ description: 'The name of a column from a dataset.' }),
      ]),
    ),
  },
  {
    ref: 'ColumnSelector',
    description:
      'Selector of a column from a dataset for profile job configuration. One selector includes either a column name or a regular expression.',
  },
)

export type ColumnSelector = Static<typeof ColumnSelectorSchema>

export const ColumnSelectorListSchema = Type.Array(ColumnSelectorSchema, {
  ref: 'ColumnSelectorList',
  minItems: 1,
})

export type ColumnSelectorList = Static<typeof ColumnSelectorListSchema>

export const ColumnStatisticsConfigurationSchema = Type.Object(
  {
    Selectors: Type.Optional(
      Type.Intersect([
        ColumnSelectorListSchema,
        Type.Any({
          description:
            'List of column selectors. Selectors can be used to select columns from the dataset. When selectors are undefined, configuration will be applied to all supported columns. ',
        }),
      ]),
    ),
    Statistics: Type.Intersect([
      StatisticsConfigurationSchema,
      Type.Any({
        description:
          'Configuration for evaluations. Statistics can be used to select evaluations and override parameters of evaluations. ',
      }),
    ]),
  },
  {
    ref: 'ColumnStatisticsConfiguration',
    description:
      'Configuration for column evaluations for a profile job. ColumnStatisticsConfiguration can be used to select evaluations and override parameters of evaluations for particular columns. ',
  },
)

export type ColumnStatisticsConfiguration = Static<typeof ColumnStatisticsConfigurationSchema>

export const ColumnStatisticsConfigurationListSchema = Type.Array(
  ColumnStatisticsConfigurationSchema,
  { ref: 'ColumnStatisticsConfigurationList', minItems: 1 },
)

export type ColumnStatisticsConfigurationList = Static<
  typeof ColumnStatisticsConfigurationListSchema
>

export const EntityTypeSchema = Type.String({
  ref: 'EntityType',
  pattern: '^[A-Z_][A-Z\\\\d_]*$',
  minLength: 1,
  maxLength: 128,
})

export type EntityType = Static<typeof EntityTypeSchema>

export const EntityTypeListSchema = Type.Array(EntityTypeSchema, {
  ref: 'EntityTypeList',
  minItems: 1,
})

export type EntityTypeList = Static<typeof EntityTypeListSchema>

export const AllowedStatisticsSchema = Type.Object(
  {
    Statistics: Type.Intersect([
      StatisticListSchema,
      Type.Any({
        description:
          'One or more column statistics to allow for columns that contain detected entities.',
      }),
    ]),
  },
  {
    ref: 'AllowedStatistics',
    description:
      'Configuration of statistics that are allowed to be run on columns that contain detected entities. When undefined, no statistics will be computed on columns that contain detected entities.',
  },
)

export type AllowedStatistics = Static<typeof AllowedStatisticsSchema>

export const AllowedStatisticListSchema = Type.Array(AllowedStatisticsSchema, {
  ref: 'AllowedStatisticList',
  minItems: 1,
})

export type AllowedStatisticList = Static<typeof AllowedStatisticListSchema>

export const EntityDetectorConfigurationSchema = Type.Object(
  {
    EntityTypes: Type.Intersect([
      EntityTypeListSchema,
      Type.Any({
        description:
          '<p>Entity types to detect. Can be any of the following:</p> <ul> <li> <p>USA_SSN</p> </li> <li> <p>EMAIL</p> </li> <li> <p>USA_ITIN</p> </li> <li> <p>USA_PASSPORT_NUMBER</p> </li> <li> <p>PHONE_NUMBER</p> </li> <li> <p>USA_DRIVING_LICENSE</p> </li> <li> <p>BANK_ACCOUNT</p> </li> <li> <p>CREDIT_CARD</p> </li> <li> <p>IP_ADDRESS</p> </li> <li> <p>MAC_ADDRESS</p> </li> <li> <p>USA_DEA_NUMBER</p> </li> <li> <p>USA_HCPCS_CODE</p> </li> <li> <p>USA_NATIONAL_PROVIDER_IDENTIFIER</p> </li> <li> <p>USA_NATIONAL_DRUG_CODE</p> </li> <li> <p>USA_HEALTH_INSURANCE_CLAIM_NUMBER</p> </li> <li> <p>USA_MEDICARE_BENEFICIARY_IDENTIFIER</p> </li> <li> <p>USA_CPT_CODE</p> </li> <li> <p>PERSON_NAME</p> </li> <li> <p>DATE</p> </li> </ul> <p>The Entity type group USA_ALL is also supported, and includes all of the above entity types except PERSON_NAME and DATE.</p>',
      }),
    ]),
    AllowedStatistics: Type.Optional(
      Type.Intersect([
        AllowedStatisticListSchema,
        Type.Any({
          description:
            'Configuration of statistics that are allowed to be run on columns that contain detected entities. When undefined, no statistics will be computed on columns that contain detected entities.',
        }),
      ]),
    ),
  },
  {
    ref: 'EntityDetectorConfiguration',
    description:
      'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
  },
)

export type EntityDetectorConfiguration = Static<typeof EntityDetectorConfigurationSchema>

export const ValidationModeSchema = Type.Literal('CHECK_ALL', { ref: 'ValidationMode' })

export type ValidationMode = Static<typeof ValidationModeSchema>

export const ValidationConfigurationSchema = Type.Object(
  {
    RulesetArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) for the ruleset to be validated in the profile job. The TargetArn of the selected ruleset should be the same as the Amazon Resource Name (ARN) of the dataset that is associated with the profile job.',
      }),
    ]),
    ValidationMode: Type.Optional(
      Type.Intersect([
        ValidationModeSchema,
        Type.Any({
          description:
            'Mode of data quality validation. Default mode is “CHECK_ALL” which verifies all rules defined in the selected ruleset.',
        }),
      ]),
    ),
  },
  {
    ref: 'ValidationConfiguration',
    description:
      'Configuration for data quality validation. Used to select the Rulesets and Validation Mode to be used in the profile job. When ValidationConfiguration is null, the profile job will run without data quality validation.',
  },
)

export type ValidationConfiguration = Static<typeof ValidationConfigurationSchema>

export const SampleModeSchema = Type.Union(
  [Type.Literal('FULL_DATASET'), Type.Literal('CUSTOM_ROWS')],
  { ref: 'SampleMode' },
)

export type SampleMode = Static<typeof SampleModeSchema>

export const JobSizeSchema = Type.Integer({ ref: 'JobSize' })

export type JobSize = Static<typeof JobSizeSchema>

export const ProjectNameSchema = Type.String({ ref: 'ProjectName', minLength: 1, maxLength: 255 })

export type ProjectName = Static<typeof ProjectNameSchema>

export const CreateProjectResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the project that you created.' }),
    ]),
  },
  { ref: 'CreateProjectResponse' },
)

export type CreateProjectResponse = Static<typeof CreateProjectResponseSchema>

export const SampleSizeSchema = Type.Integer({ ref: 'SampleSize', minimum: 1, maximum: 5000 })

export type SampleSize = Static<typeof SampleSizeSchema>

export const SampleTypeSchema = Type.Union(
  [Type.Literal('FIRST_N'), Type.Literal('LAST_N'), Type.Literal('RANDOM')],
  { ref: 'SampleType' },
)

export type SampleType = Static<typeof SampleTypeSchema>

export const InternalServerExceptionSchema = Type.Any({ ref: 'InternalServerException' })

export type InternalServerException = Static<typeof InternalServerExceptionSchema>

export const CreateRecipeResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      RecipeNameSchema,
      Type.Any({ description: 'The name of the recipe that you created.' }),
    ]),
  },
  { ref: 'CreateRecipeResponse' },
)

export type CreateRecipeResponse = Static<typeof CreateRecipeResponseSchema>

export const OperationSchema = Type.String({
  ref: 'Operation',
  pattern: '^[A-Z\\_]+$',
  minLength: 1,
  maxLength: 128,
})

export type Operation = Static<typeof OperationSchema>

export const RecipeActionSchema = Type.Object(
  {
    Operation: Type.Intersect([
      OperationSchema,
      Type.Any({
        description: 'The name of a valid DataBrew transformation to be performed on the data.',
      }),
    ]),
    Parameters: Type.Optional(
      Type.Intersect([
        ParameterMapSchema,
        Type.Any({ description: 'Contextual parameters for the transformation.' }),
      ]),
    ),
  },
  {
    ref: 'RecipeAction',
    description:
      'Represents a transformation and associated parameters that are used to apply a change to a DataBrew dataset. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions-reference.html">Recipe actions reference</a>.',
  },
)

export type RecipeAction = Static<typeof RecipeActionSchema>

export const ConditionSchema = Type.String({
  ref: 'Condition',
  pattern: '^[A-Z\\_]+$',
  minLength: 1,
  maxLength: 128,
})

export type Condition = Static<typeof ConditionSchema>

export const TargetColumnSchema = Type.String({
  ref: 'TargetColumn',
  minLength: 1,
  maxLength: 1024,
})

export type TargetColumn = Static<typeof TargetColumnSchema>

export const ConditionExpressionSchema = Type.Object(
  {
    Condition: Type.Intersect([
      ConditionSchema,
      Type.Any({
        description:
          'A specific condition to apply to a recipe action. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/recipes.html#recipes.structure">Recipe structure</a> in the <i>Glue DataBrew Developer Guide</i>.',
      }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        ConditionValueSchema,
        Type.Any({
          description: 'A value that the condition must evaluate to for the condition to succeed.',
        }),
      ]),
    ),
    TargetColumn: Type.Intersect([
      TargetColumnSchema,
      Type.Any({ description: 'A column to apply this condition to.' }),
    ]),
  },
  {
    ref: 'ConditionExpression',
    description:
      '<p>Represents an individual condition that evaluates to true or false.</p> <p>Conditions are used with recipe actions. The action is only performed for column values where the condition evaluates to true.</p> <p>If a recipe requires more than one condition, then the recipe must specify multiple <code>ConditionExpression</code> elements. Each condition is applied to the rows in a dataset first, before the recipe action is performed.</p>',
  },
)

export type ConditionExpression = Static<typeof ConditionExpressionSchema>

export const ConditionExpressionListSchema = Type.Array(ConditionExpressionSchema, {
  ref: 'ConditionExpressionList',
})

export type ConditionExpressionList = Static<typeof ConditionExpressionListSchema>

export const RecipeStepSchema = Type.Object(
  {
    Action: Type.Intersect([
      RecipeActionSchema,
      Type.Any({ description: 'The particular action to be performed in the recipe step.' }),
    ]),
    ConditionExpressions: Type.Optional(
      Type.Intersect([
        ConditionExpressionListSchema,
        Type.Any({
          description:
            '<p>One or more conditions that must be met for the recipe step to succeed.</p> <note> <p>All of the conditions in the array must be met. In other words, all of the conditions must be combined using a logical AND operation.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'RecipeStep',
    description: 'Represents a single step from a DataBrew recipe to be performed.',
  },
)

export type RecipeStep = Static<typeof RecipeStepSchema>

export const CreateRecipeJobResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      JobNameSchema,
      Type.Any({ description: 'The name of the job that you created.' }),
    ]),
  },
  { ref: 'CreateRecipeJobResponse' },
)

export type CreateRecipeJobResponse = Static<typeof CreateRecipeJobResponseSchema>

export const CompressionFormatSchema = Type.Union(
  [
    Type.Literal('GZIP'),
    Type.Literal('LZ4'),
    Type.Literal('SNAPPY'),
    Type.Literal('BZIP2'),
    Type.Literal('DEFLATE'),
    Type.Literal('LZO'),
    Type.Literal('BROTLI'),
    Type.Literal('ZSTD'),
    Type.Literal('ZLIB'),
  ],
  { ref: 'CompressionFormat' },
)

export type CompressionFormat = Static<typeof CompressionFormatSchema>

export const OutputFormatSchema = Type.Union(
  [
    Type.Literal('CSV'),
    Type.Literal('JSON'),
    Type.Literal('PARQUET'),
    Type.Literal('GLUEPARQUET'),
    Type.Literal('AVRO'),
    Type.Literal('ORC'),
    Type.Literal('XML'),
    Type.Literal('TABLEAUHYPER'),
  ],
  { ref: 'OutputFormat' },
)

export type OutputFormat = Static<typeof OutputFormatSchema>

export const ColumnNameListSchema = Type.Array(ColumnNameSchema, {
  ref: 'ColumnNameList',
  maxItems: 200,
})

export type ColumnNameList = Static<typeof ColumnNameListSchema>

export const OverwriteOutputSchema = Type.Boolean({ ref: 'OverwriteOutput' })

export type OverwriteOutput = Static<typeof OverwriteOutputSchema>

export const CsvOutputOptionsSchema = Type.Object(
  {
    Delimiter: Type.Optional(
      Type.Intersect([
        DelimiterSchema,
        Type.Any({
          description:
            'A single character that specifies the delimiter used to create CSV job output.',
        }),
      ]),
    ),
  },
  {
    ref: 'CsvOutputOptions',
    description:
      'Represents a set of options that define how DataBrew will write a comma-separated value (CSV) file.',
  },
)

export type CsvOutputOptions = Static<typeof CsvOutputOptionsSchema>

export const OutputFormatOptionsSchema = Type.Object(
  {
    Csv: Type.Optional(
      Type.Intersect([
        CsvOutputOptionsSchema,
        Type.Any({
          description:
            'Represents a set of options that define the structure of comma-separated value (CSV) job output.',
        }),
      ]),
    ),
  },
  {
    ref: 'OutputFormatOptions',
    description:
      'Represents a set of options that define the structure of comma-separated (CSV) job output.',
  },
)

export type OutputFormatOptions = Static<typeof OutputFormatOptionsSchema>

export const MaxOutputFilesSchema = Type.Integer({
  ref: 'MaxOutputFiles',
  minimum: 1,
  maximum: 999,
})

export type MaxOutputFiles = Static<typeof MaxOutputFilesSchema>

export const OutputSchema = Type.Object(
  {
    CompressionFormat: Type.Optional(
      Type.Intersect([
        CompressionFormatSchema,
        Type.Any({
          description: 'The compression algorithm used to compress the output text of the job.',
        }),
      ]),
    ),
    Format: Type.Optional(
      Type.Intersect([
        OutputFormatSchema,
        Type.Any({ description: 'The data format of the output of the job.' }),
      ]),
    ),
    PartitionColumns: Type.Optional(
      Type.Intersect([
        ColumnNameListSchema,
        Type.Any({
          description: 'The names of one or more partition columns for the output of the job.',
        }),
      ]),
    ),
    Location: Type.Intersect([
      S3LocationSchema,
      Type.Any({ description: 'The location in Amazon S3 where the job writes its output.' }),
    ]),
    Overwrite: Type.Optional(
      Type.Intersect([
        OverwriteOutputSchema,
        Type.Any({
          description:
            'A value that, if true, means that any data in the location specified for output is overwritten with new output.',
        }),
      ]),
    ),
    FormatOptions: Type.Optional(
      Type.Intersect([
        OutputFormatOptionsSchema,
        Type.Any({
          description: 'Represents options that define how DataBrew formats job output files.',
        }),
      ]),
    ),
    MaxOutputFiles: Type.Optional(
      Type.Intersect([
        MaxOutputFilesSchema,
        Type.Any({
          description:
            'Maximum number of files to be generated by the job and written to the output folder. For output partitioned by column(s), the MaxOutputFiles value is the maximum number of files per partition.',
        }),
      ]),
    ),
  },
  {
    ref: 'Output',
    description:
      'Represents options that specify how and where in Amazon S3 DataBrew writes the output generated by recipe jobs or profile jobs.',
  },
)

export type Output = Static<typeof OutputSchema>

export const S3TableOutputOptionsSchema = Type.Object(
  {
    Location: Type.Intersect([
      S3LocationSchema,
      Type.Any({
        description:
          'Represents an Amazon S3 location (bucket name and object key) where DataBrew can write output from a job.',
      }),
    ]),
  },
  {
    ref: 'S3TableOutputOptions',
    description:
      'Represents options that specify how and where DataBrew writes the Amazon S3 output generated by recipe jobs.',
  },
)

export type S3TableOutputOptions = Static<typeof S3TableOutputOptionsSchema>

export const DatabaseTableOutputOptionsSchema = Type.Object(
  {
    TempDirectory: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({
          description:
            'Represents an Amazon S3 location (bucket name and object key) where DataBrew can store intermediate results.',
        }),
      ]),
    ),
    TableName: Type.Intersect([
      DatabaseTableNameSchema,
      Type.Any({
        description: 'A prefix for the name of a table DataBrew will create in the database.',
      }),
    ]),
  },
  {
    ref: 'DatabaseTableOutputOptions',
    description:
      'Represents options that specify how and where DataBrew writes the database output generated by recipe jobs.',
  },
)

export type DatabaseTableOutputOptions = Static<typeof DatabaseTableOutputOptionsSchema>

export const DataCatalogOutputSchema = Type.Object(
  {
    CatalogId: Type.Optional(
      Type.Intersect([
        CatalogIdSchema,
        Type.Any({
          description:
            'The unique identifier of the Amazon Web Services account that holds the Data Catalog that stores the data.',
        }),
      ]),
    ),
    DatabaseName: Type.Intersect([
      DatabaseNameSchema,
      Type.Any({ description: 'The name of a database in the Data Catalog.' }),
    ]),
    TableName: Type.Intersect([
      TableNameSchema,
      Type.Any({ description: 'The name of a table in the Data Catalog.' }),
    ]),
    S3Options: Type.Optional(
      Type.Intersect([
        S3TableOutputOptionsSchema,
        Type.Any({
          description:
            'Represents options that specify how and where DataBrew writes the Amazon S3 output generated by recipe jobs.',
        }),
      ]),
    ),
    DatabaseOptions: Type.Optional(
      Type.Intersect([
        DatabaseTableOutputOptionsSchema,
        Type.Any({
          description:
            'Represents options that specify how and where DataBrew writes the database output generated by recipe jobs.',
        }),
      ]),
    ),
    Overwrite: Type.Optional(
      Type.Intersect([
        OverwriteOutputSchema,
        Type.Any({
          description:
            'A value that, if true, means that any data in the location specified for output is overwritten with new output. Not supported with DatabaseOptions.',
        }),
      ]),
    ),
  },
  {
    ref: 'DataCatalogOutput',
    description:
      'Represents options that specify how and where in the Glue Data Catalog DataBrew writes the output generated by recipe jobs.',
  },
)

export type DataCatalogOutput = Static<typeof DataCatalogOutputSchema>

export const DatabaseOutputModeSchema = Type.Literal('NEW_TABLE', { ref: 'DatabaseOutputMode' })

export type DatabaseOutputMode = Static<typeof DatabaseOutputModeSchema>

export const DatabaseOutputSchema = Type.Object(
  {
    GlueConnectionName: Type.Intersect([
      GlueConnectionNameSchema,
      Type.Any({
        description:
          'The Glue connection that stores the connection information for the target database.',
      }),
    ]),
    DatabaseOptions: Type.Intersect([
      DatabaseTableOutputOptionsSchema,
      Type.Any({
        description:
          'Represents options that specify how and where DataBrew writes the database output generated by recipe jobs.',
      }),
    ]),
    DatabaseOutputMode: Type.Optional(
      Type.Intersect([
        DatabaseOutputModeSchema,
        Type.Any({
          description:
            'The output mode to write into the database. Currently supported option: NEW_TABLE.',
        }),
      ]),
    ),
  },
  {
    ref: 'DatabaseOutput',
    description:
      'Represents a JDBC database output object which defines the output destination for a DataBrew recipe job to write into.',
  },
)

export type DatabaseOutput = Static<typeof DatabaseOutputSchema>

export const RulesetNameSchema = Type.String({ ref: 'RulesetName', minLength: 1, maxLength: 255 })

export type RulesetName = Static<typeof RulesetNameSchema>

export const CreateRulesetResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      RulesetNameSchema,
      Type.Any({ description: 'The unique name of the created ruleset.' }),
    ]),
  },
  { ref: 'CreateRulesetResponse' },
)

export type CreateRulesetResponse = Static<typeof CreateRulesetResponseSchema>

export const RuleNameSchema = Type.String({ ref: 'RuleName', minLength: 1, maxLength: 128 })

export type RuleName = Static<typeof RuleNameSchema>

export const DisabledSchema = Type.Boolean({ ref: 'Disabled' })

export type Disabled = Static<typeof DisabledSchema>

export const ThresholdValueSchema = Type.Number({ ref: 'ThresholdValue', minimum: 0 })

export type ThresholdValue = Static<typeof ThresholdValueSchema>

export const ThresholdTypeSchema = Type.Union(
  [
    Type.Literal('GREATER_THAN_OR_EQUAL'),
    Type.Literal('LESS_THAN_OR_EQUAL'),
    Type.Literal('GREATER_THAN'),
    Type.Literal('LESS_THAN'),
  ],
  { ref: 'ThresholdType' },
)

export type ThresholdType = Static<typeof ThresholdTypeSchema>

export const ThresholdUnitSchema = Type.Union([Type.Literal('COUNT'), Type.Literal('PERCENTAGE')], {
  ref: 'ThresholdUnit',
})

export type ThresholdUnit = Static<typeof ThresholdUnitSchema>

export const ThresholdSchema = Type.Object(
  {
    Value: Type.Intersect([
      ThresholdValueSchema,
      Type.Any({ description: 'The value of a threshold.' }),
    ]),
    Type: Type.Optional(
      Type.Intersect([
        ThresholdTypeSchema,
        Type.Any({
          description:
            'The type of a threshold. Used for comparison of an actual count of rows that satisfy the rule to the threshold value.',
        }),
      ]),
    ),
    Unit: Type.Optional(
      Type.Intersect([
        ThresholdUnitSchema,
        Type.Any({
          description:
            'Unit of threshold value. Can be either a COUNT or PERCENTAGE of the full sample size used for validation.',
        }),
      ]),
    ),
  },
  {
    ref: 'Threshold',
    description:
      'The threshold used with a non-aggregate check expression. The non-aggregate check expression will be applied to each row in a specific column. Then the threshold will be used to determine whether the validation succeeds.',
  },
)

export type Threshold = Static<typeof ThresholdSchema>

export const RuleSchema = Type.Object(
  {
    Name: Type.Intersect([RuleNameSchema, Type.Any({ description: 'The name of the rule.' })]),
    Disabled: Type.Optional(
      Type.Intersect([
        DisabledSchema,
        Type.Any({
          description:
            'A value that specifies whether the rule is disabled. Once a rule is disabled, a profile job will not validate it during a job run. Default value is false.',
        }),
      ]),
    ),
    CheckExpression: Type.Intersect([
      ExpressionSchema,
      Type.Any({
        description:
          "<p>The expression which includes column references, condition names followed by variable references, possibly grouped and combined with other conditions. For example, <code>(:col1 starts_with :prefix1 or :col1 starts_with :prefix2) and (:col1 ends_with :suffix1 or :col1 ends_with :suffix2)</code>. Column and value references are substitution variables that should start with the ':' symbol. Depending on the context, substitution variables' values can be either an actual value or a column name. These values are defined in the SubstitutionMap. If a CheckExpression starts with a column reference, then ColumnSelectors in the rule should be null. If ColumnSelectors has been defined, then there should be no column reference in the left side of a condition, for example, <code>is_between :val1 and :val2</code>.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-available-checks.html\">Available checks</a> </p>",
      }),
    ]),
    SubstitutionMap: Type.Optional(
      Type.Intersect([
        ValuesMapSchema,
        Type.Any({
          description:
            'The map of substitution variable names to their values used in a check expression. Variable names should start with a \':\' (colon). Variable values can either be actual values or column names. To differentiate between the two, column names should be enclosed in backticks, for example, <code>":col1": "`Column A`".</code> ',
        }),
      ]),
    ),
    Threshold: Type.Optional(
      Type.Intersect([
        ThresholdSchema,
        Type.Any({
          description:
            'The threshold used with a non-aggregate check expression. Non-aggregate check expressions will be applied to each row in a specific column, and the threshold will be used to determine whether the validation succeeds.',
        }),
      ]),
    ),
    ColumnSelectors: Type.Optional(
      Type.Intersect([
        ColumnSelectorListSchema,
        Type.Any({
          description:
            'List of column selectors. Selectors can be used to select columns using a name or regular expression from the dataset. Rule will be applied to selected columns.',
        }),
      ]),
    ),
  },
  {
    ref: 'Rule',
    description:
      'Represents a single data quality requirement that should be validated in the scope of this dataset.',
  },
)

export type Rule = Static<typeof RuleSchema>

export const ScheduleNameSchema = Type.String({ ref: 'ScheduleName', minLength: 1, maxLength: 255 })

export type ScheduleName = Static<typeof ScheduleNameSchema>

export const CreateScheduleResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      ScheduleNameSchema,
      Type.Any({ description: 'The name of the schedule that was created.' }),
    ]),
  },
  { ref: 'CreateScheduleResponse' },
)

export type CreateScheduleResponse = Static<typeof CreateScheduleResponseSchema>

export const DeleteDatasetResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      DatasetNameSchema,
      Type.Any({ description: 'The name of the dataset that you deleted.' }),
    ]),
  },
  { ref: 'DeleteDatasetResponse' },
)

export type DeleteDatasetResponse = Static<typeof DeleteDatasetResponseSchema>

export const DeleteJobResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      JobNameSchema,
      Type.Any({ description: 'The name of the job that you deleted.' }),
    ]),
  },
  { ref: 'DeleteJobResponse' },
)

export type DeleteJobResponse = Static<typeof DeleteJobResponseSchema>

export const DeleteProjectResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the project that you deleted.' }),
    ]),
  },
  { ref: 'DeleteProjectResponse' },
)

export type DeleteProjectResponse = Static<typeof DeleteProjectResponseSchema>

export const DeleteRecipeVersionResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      RecipeNameSchema,
      Type.Any({ description: 'The name of the recipe that was deleted.' }),
    ]),
    RecipeVersion: Type.Intersect([
      RecipeVersionSchema,
      Type.Any({ description: 'The version of the recipe that was deleted.' }),
    ]),
  },
  { ref: 'DeleteRecipeVersionResponse' },
)

export type DeleteRecipeVersionResponse = Static<typeof DeleteRecipeVersionResponseSchema>

export const DeleteRulesetResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      RulesetNameSchema,
      Type.Any({ description: 'The name of the deleted ruleset.' }),
    ]),
  },
  { ref: 'DeleteRulesetResponse' },
)

export type DeleteRulesetResponse = Static<typeof DeleteRulesetResponseSchema>

export const DeleteScheduleResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      ScheduleNameSchema,
      Type.Any({ description: 'The name of the schedule that was deleted.' }),
    ]),
  },
  { ref: 'DeleteScheduleResponse' },
)

export type DeleteScheduleResponse = Static<typeof DeleteScheduleResponseSchema>

export const CreatedBySchema = Type.String({ ref: 'CreatedBy' })

export type CreatedBy = Static<typeof CreatedBySchema>

export const DateSchema = Type.String({ ref: 'Date', format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const InputFormatSchema = Type.Union(
  [
    Type.Literal('CSV'),
    Type.Literal('JSON'),
    Type.Literal('PARQUET'),
    Type.Literal('EXCEL'),
    Type.Literal('ORC'),
  ],
  { ref: 'InputFormat' },
)

export type InputFormat = Static<typeof InputFormatSchema>

export const FormatOptionsSchema = Type.Object(
  {
    Json: Type.Optional(
      Type.Intersect([
        JsonOptionsSchema,
        Type.Any({
          description: 'Options that define how JSON input is to be interpreted by DataBrew.',
        }),
      ]),
    ),
    Excel: Type.Optional(
      Type.Intersect([
        ExcelOptionsSchema,
        Type.Any({
          description: 'Options that define how Excel input is to be interpreted by DataBrew.',
        }),
      ]),
    ),
    Csv: Type.Optional(
      Type.Intersect([
        CsvOptionsSchema,
        Type.Any({
          description: 'Options that define how CSV input is to be interpreted by DataBrew.',
        }),
      ]),
    ),
  },
  {
    ref: 'FormatOptions',
    description:
      'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
  },
)

export type FormatOptions = Static<typeof FormatOptionsSchema>

export const InputSchema = Type.Object(
  {
    S3InputDefinition: Type.Optional(
      Type.Intersect([
        S3LocationSchema,
        Type.Any({ description: 'The Amazon S3 location where the data is stored.' }),
      ]),
    ),
    DataCatalogInputDefinition: Type.Optional(
      Type.Intersect([
        DataCatalogInputDefinitionSchema,
        Type.Any({ description: 'The Glue Data Catalog parameters for the data.' }),
      ]),
    ),
    DatabaseInputDefinition: Type.Optional(
      Type.Intersect([
        DatabaseInputDefinitionSchema,
        Type.Any({
          description: 'Connection information for dataset input files stored in a database.',
        }),
      ]),
    ),
    Metadata: Type.Optional(
      Type.Intersect([
        MetadataSchema,
        Type.Any({
          description: 'Contains additional resource information needed for specific datasets.',
        }),
      ]),
    ),
  },
  {
    ref: 'Input',
    description:
      'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
  },
)

export type Input = Static<typeof InputSchema>

export const LastModifiedBySchema = Type.String({ ref: 'LastModifiedBy' })

export type LastModifiedBy = Static<typeof LastModifiedBySchema>

export const SourceSchema = Type.Union(
  [Type.Literal('S3'), Type.Literal('DATA-CATALOG'), Type.Literal('DATABASE')],
  { ref: 'Source' },
)

export type Source = Static<typeof SourceSchema>

export const PathOptionsSchema = Type.Object(
  {
    LastModifiedDateCondition: Type.Optional(
      Type.Intersect([
        FilterExpressionSchema,
        Type.Any({
          description:
            'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
        }),
      ]),
    ),
    FilesLimit: Type.Optional(
      Type.Intersect([
        FilesLimitSchema,
        Type.Any({
          description:
            'If provided, this structure imposes a limit on a number of files that should be selected.',
        }),
      ]),
    ),
    Parameters: Type.Optional(
      Type.Intersect([
        PathParametersMapSchema,
        Type.Any({
          description:
            'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
        }),
      ]),
    ),
  },
  {
    ref: 'PathOptions',
    description:
      'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
  },
)

export type PathOptions = Static<typeof PathOptionsSchema>

export const TagMapSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'TagMap',
  minProperties: 1,
  maxProperties: 200,
})

export type TagMap = Static<typeof TagMapSchema>

export const DescribeDatasetResponseSchema = Type.Object(
  {
    CreatedBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({
          description: 'The identifier (user name) of the user who created the dataset.',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the dataset was created.' }),
      ]),
    ),
    Name: Type.Intersect([
      DatasetNameSchema,
      Type.Any({ description: 'The name of the dataset.' }),
    ]),
    Format: Type.Optional(
      Type.Intersect([
        InputFormatSchema,
        Type.Any({
          description:
            'The file format of a dataset that is created from an Amazon S3 file or folder.',
        }),
      ]),
    ),
    FormatOptions: Type.Optional(FormatOptionsSchema),
    Input: InputSchema,
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the dataset was last modified.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        LastModifiedBySchema,
        Type.Any({
          description: 'The identifier (user name) of the user who last modified the dataset.',
        }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({
          description:
            'The location of the data for this dataset, Amazon S3 or the Glue Data Catalog.',
        }),
      ]),
    ),
    PathOptions: Type.Optional(
      Type.Intersect([
        PathOptionsSchema,
        Type.Any({
          description:
            'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags associated with this dataset.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      ]),
    ),
  },
  { ref: 'DescribeDatasetResponse' },
)

export type DescribeDatasetResponse = Static<typeof DescribeDatasetResponseSchema>

export const EncryptionKeyArnSchema = Type.String({
  ref: 'EncryptionKeyArn',
  minLength: 20,
  maxLength: 2048,
})

export type EncryptionKeyArn = Static<typeof EncryptionKeyArnSchema>

export const EncryptionModeSchema = Type.Union([Type.Literal('SSE-KMS'), Type.Literal('SSE-S3')], {
  ref: 'EncryptionMode',
})

export type EncryptionMode = Static<typeof EncryptionModeSchema>

export const JobTypeSchema = Type.Union([Type.Literal('PROFILE'), Type.Literal('RECIPE')], {
  ref: 'JobType',
})

export type JobType = Static<typeof JobTypeSchema>

export const LogSubscriptionSchema = Type.Union([Type.Literal('ENABLE'), Type.Literal('DISABLE')], {
  ref: 'LogSubscription',
})

export type LogSubscription = Static<typeof LogSubscriptionSchema>

export const MaxCapacitySchema = Type.Integer({ ref: 'MaxCapacity' })

export type MaxCapacity = Static<typeof MaxCapacitySchema>

export const MaxRetriesSchema = Type.Integer({ ref: 'MaxRetries', minimum: 0 })

export type MaxRetries = Static<typeof MaxRetriesSchema>

export const OutputListSchema = Type.Array(OutputSchema, { ref: 'OutputList', minItems: 1 })

export type OutputList = Static<typeof OutputListSchema>

export const DataCatalogOutputListSchema = Type.Array(DataCatalogOutputSchema, {
  ref: 'DataCatalogOutputList',
  minItems: 1,
})

export type DataCatalogOutputList = Static<typeof DataCatalogOutputListSchema>

export const DatabaseOutputListSchema = Type.Array(DatabaseOutputSchema, {
  ref: 'DatabaseOutputList',
  minItems: 1,
})

export type DatabaseOutputList = Static<typeof DatabaseOutputListSchema>

export const ProfileConfigurationSchema = Type.Object(
  {
    DatasetStatisticsConfiguration: Type.Optional(
      Type.Intersect([
        StatisticsConfigurationSchema,
        Type.Any({
          description:
            'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
        }),
      ]),
    ),
    ProfileColumns: Type.Optional(
      Type.Intersect([
        ColumnSelectorListSchema,
        Type.Any({
          description:
            'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
        }),
      ]),
    ),
    ColumnStatisticsConfigurations: Type.Optional(
      Type.Intersect([
        ColumnStatisticsConfigurationListSchema,
        Type.Any({
          description:
            'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
        }),
      ]),
    ),
    EntityDetectorConfiguration: Type.Optional(
      Type.Intersect([
        EntityDetectorConfigurationSchema,
        Type.Any({
          description:
            'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
        }),
      ]),
    ),
  },
  {
    ref: 'ProfileConfiguration',
    description:
      'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
  },
)

export type ProfileConfiguration = Static<typeof ProfileConfigurationSchema>

export const ValidationConfigurationListSchema = Type.Array(ValidationConfigurationSchema, {
  ref: 'ValidationConfigurationList',
  minItems: 1,
})

export type ValidationConfigurationList = Static<typeof ValidationConfigurationListSchema>

export const RecipeReferenceSchema = Type.Object(
  {
    Name: Type.Intersect([RecipeNameSchema, Type.Any({ description: 'The name of the recipe.' })]),
    RecipeVersion: Type.Optional(
      Type.Intersect([
        RecipeVersionSchema,
        Type.Any({ description: 'The identifier for the version for the recipe. ' }),
      ]),
    ),
  },
  { ref: 'RecipeReference', description: 'Represents the name and version of a DataBrew recipe.' },
)

export type RecipeReference = Static<typeof RecipeReferenceSchema>

export const TimeoutSchema = Type.Integer({ ref: 'Timeout', minimum: 0 })

export type Timeout = Static<typeof TimeoutSchema>

export const JobSampleSchema = Type.Object(
  {
    Mode: Type.Optional(
      Type.Intersect([
        SampleModeSchema,
        Type.Any({
          description:
            '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
        }),
      ]),
    ),
    Size: Type.Optional(
      Type.Intersect([
        JobSizeSchema,
        Type.Any({
          description:
            '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'JobSample',
    description:
      "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
  },
)

export type JobSample = Static<typeof JobSampleSchema>

export const DescribeJobResponseSchema = Type.Object(
  {
    CreateDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the job was created.' }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({
          description:
            'The identifier (user name) of the user associated with the creation of the job.',
        }),
      ]),
    ),
    DatasetName: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({ description: 'The dataset that the job acts upon.' }),
      ]),
    ),
    EncryptionKeyArn: Type.Optional(
      Type.Intersect([
        EncryptionKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
        }),
      ]),
    ),
    EncryptionMode: Type.Optional(
      Type.Intersect([
        EncryptionModeSchema,
        Type.Any({
          description:
            '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        }),
      ]),
    ),
    Name: Type.Intersect([JobNameSchema, Type.Any({ description: 'The name of the job.' })]),
    Type: Type.Optional(
      Type.Intersect([
        JobTypeSchema,
        Type.Any({
          description:
            '<p>The job type, which must be one of the following:</p> <ul> <li> <p> <code>PROFILE</code> - The job analyzes the dataset to determine its size, data types, data distribution, and more.</p> </li> <li> <p> <code>RECIPE</code> - The job applies one or more transformations to a dataset.</p> </li> </ul>',
        }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        LastModifiedBySchema,
        Type.Any({
          description: 'The identifier (user name) of the user who last modified the job.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the job was last modified.' }),
      ]),
    ),
    LogSubscription: Type.Optional(
      Type.Intersect([
        LogSubscriptionSchema,
        Type.Any({
          description: 'Indicates whether Amazon CloudWatch logging is enabled for this job.',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        MaxCapacitySchema,
        Type.Any({
          description:
            'The maximum number of compute nodes that DataBrew can consume when the job processes data.',
        }),
      ]),
    ),
    MaxRetries: Type.Optional(
      Type.Intersect([
        MaxRetriesSchema,
        Type.Any({
          description: 'The maximum number of times to retry the job after a job run fails.',
        }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        OutputListSchema,
        Type.Any({
          description: 'One or more artifacts that represent the output from running the job.',
        }),
      ]),
    ),
    DataCatalogOutputs: Type.Optional(
      Type.Intersect([
        DataCatalogOutputListSchema,
        Type.Any({
          description:
            'One or more artifacts that represent the Glue Data Catalog output from running the job.',
        }),
      ]),
    ),
    DatabaseOutputs: Type.Optional(
      Type.Intersect([
        DatabaseOutputListSchema,
        Type.Any({
          description:
            'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
        }),
      ]),
    ),
    ProjectName: Type.Optional(
      Type.Intersect([
        ProjectNameSchema,
        Type.Any({ description: 'The DataBrew project associated with this job.' }),
      ]),
    ),
    ProfileConfiguration: Type.Optional(
      Type.Intersect([
        ProfileConfigurationSchema,
        Type.Any({
          description:
            'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
        }),
      ]),
    ),
    ValidationConfigurations: Type.Optional(
      Type.Intersect([
        ValidationConfigurationListSchema,
        Type.Any({
          description: 'List of validation configurations that are applied to the profile job.',
        }),
      ]),
    ),
    RecipeReference: Type.Optional(RecipeReferenceSchema),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the job.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags associated with this job.' }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        }),
      ]),
    ),
    JobSample: Type.Optional(
      Type.Intersect([
        JobSampleSchema,
        Type.Any({
          description:
            'Sample configuration for profile jobs only. Determines the number of rows on which the profile job will be executed.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeJobResponse' },
)

export type DescribeJobResponse = Static<typeof DescribeJobResponseSchema>

export const AttemptSchema = Type.Integer({ ref: 'Attempt' })

export type Attempt = Static<typeof AttemptSchema>

export const JobRunErrorMessageSchema = Type.String({ ref: 'JobRunErrorMessage' })

export type JobRunErrorMessage = Static<typeof JobRunErrorMessageSchema>

export const ExecutionTimeSchema = Type.Integer({ ref: 'ExecutionTime' })

export type ExecutionTime = Static<typeof ExecutionTimeSchema>

export const JobRunIdSchema = Type.String({ ref: 'JobRunId', minLength: 1, maxLength: 255 })

export type JobRunId = Static<typeof JobRunIdSchema>

export const JobRunStateSchema = Type.Union(
  [
    Type.Literal('STARTING'),
    Type.Literal('RUNNING'),
    Type.Literal('STOPPING'),
    Type.Literal('STOPPED'),
    Type.Literal('SUCCEEDED'),
    Type.Literal('FAILED'),
    Type.Literal('TIMEOUT'),
  ],
  { ref: 'JobRunState' },
)

export type JobRunState = Static<typeof JobRunStateSchema>

export const LogGroupNameSchema = Type.String({ ref: 'LogGroupName', minLength: 1, maxLength: 512 })

export type LogGroupName = Static<typeof LogGroupNameSchema>

export const StartedBySchema = Type.String({ ref: 'StartedBy' })

export type StartedBy = Static<typeof StartedBySchema>

export const DescribeJobRunResponseSchema = Type.Object(
  {
    Attempt: Type.Optional(
      Type.Intersect([
        AttemptSchema,
        Type.Any({
          description: 'The number of times that DataBrew has attempted to run the job.',
        }),
      ]),
    ),
    CompletedOn: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the job completed processing.' }),
      ]),
    ),
    DatasetName: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({ description: 'The name of the dataset for the job to process.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        JobRunErrorMessageSchema,
        Type.Any({
          description:
            'A message indicating an error (if any) that was encountered when the job ran.',
        }),
      ]),
    ),
    ExecutionTime: Type.Optional(
      Type.Intersect([
        ExecutionTimeSchema,
        Type.Any({
          description:
            'The amount of time, in seconds, during which the job run consumed resources.',
        }),
      ]),
    ),
    JobName: Type.Intersect([
      JobNameSchema,
      Type.Any({ description: 'The name of the job being processed during this run.' }),
    ]),
    ProfileConfiguration: Type.Optional(
      Type.Intersect([
        ProfileConfigurationSchema,
        Type.Any({
          description:
            'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
        }),
      ]),
    ),
    ValidationConfigurations: Type.Optional(
      Type.Intersect([
        ValidationConfigurationListSchema,
        Type.Any({
          description: 'List of validation configurations that are applied to the profile job.',
        }),
      ]),
    ),
    RunId: Type.Optional(
      Type.Intersect([
        JobRunIdSchema,
        Type.Any({ description: 'The unique identifier of the job run.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        JobRunStateSchema,
        Type.Any({ description: 'The current state of the job run entity itself.' }),
      ]),
    ),
    LogSubscription: Type.Optional(
      Type.Intersect([
        LogSubscriptionSchema,
        Type.Any({
          description: 'The current status of Amazon CloudWatch logging for the job run.',
        }),
      ]),
    ),
    LogGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({
          description:
            'The name of an Amazon CloudWatch log group, where the job writes diagnostic messages when it runs.',
        }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        OutputListSchema,
        Type.Any({ description: 'One or more output artifacts from a job run.' }),
      ]),
    ),
    DataCatalogOutputs: Type.Optional(
      Type.Intersect([
        DataCatalogOutputListSchema,
        Type.Any({
          description:
            'One or more artifacts that represent the Glue Data Catalog output from running the job.',
        }),
      ]),
    ),
    DatabaseOutputs: Type.Optional(
      Type.Intersect([
        DatabaseOutputListSchema,
        Type.Any({
          description:
            'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
        }),
      ]),
    ),
    RecipeReference: Type.Optional(RecipeReferenceSchema),
    StartedBy: Type.Optional(
      Type.Intersect([
        StartedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who started the job run.',
        }),
      ]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the job run began.' }),
      ]),
    ),
    JobSample: Type.Optional(
      Type.Intersect([
        JobSampleSchema,
        Type.Any({
          description:
            'Sample configuration for profile jobs only. Determines the number of rows on which the profile job will be executed. If a JobSample value is not provided, the default value will be used. The default value is CUSTOM_ROWS for the mode parameter and 20000 for the size parameter.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeJobRunResponse' },
)

export type DescribeJobRunResponse = Static<typeof DescribeJobRunResponseSchema>

export const SampleSchema = Type.Object(
  {
    Size: Type.Optional(
      Type.Intersect([
        SampleSizeSchema,
        Type.Any({ description: 'The number of rows in the sample.' }),
      ]),
    ),
    Type: Type.Intersect([
      SampleTypeSchema,
      Type.Any({ description: 'The way in which DataBrew obtains rows from a dataset.' }),
    ]),
  },
  {
    ref: 'Sample',
    description:
      'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
  },
)

export type Sample = Static<typeof SampleSchema>

export const SessionStatusSchema = Type.Union(
  [
    Type.Literal('ASSIGNED'),
    Type.Literal('FAILED'),
    Type.Literal('INITIALIZING'),
    Type.Literal('PROVISIONING'),
    Type.Literal('READY'),
    Type.Literal('RECYCLING'),
    Type.Literal('ROTATING'),
    Type.Literal('TERMINATED'),
    Type.Literal('TERMINATING'),
    Type.Literal('UPDATING'),
  ],
  { ref: 'SessionStatus' },
)

export type SessionStatus = Static<typeof SessionStatusSchema>

export const OpenedBySchema = Type.String({ ref: 'OpenedBy' })

export type OpenedBy = Static<typeof OpenedBySchema>

export const DescribeProjectResponseSchema = Type.Object(
  {
    CreateDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the project was created.' }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({
          description: 'The identifier (user name) of the user who created the project.',
        }),
      ]),
    ),
    DatasetName: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({ description: 'The dataset associated with the project.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the project was last modified.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        LastModifiedBySchema,
        Type.Any({
          description: 'The identifier (user name) of the user who last modified the project.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the project.' }),
    ]),
    RecipeName: Type.Optional(
      Type.Intersect([
        RecipeNameSchema,
        Type.Any({ description: 'The recipe associated with this job.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the project.' }),
      ]),
    ),
    Sample: Type.Optional(SampleSchema),
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The ARN of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags associated with this project.' }),
      ]),
    ),
    SessionStatus: Type.Optional(
      Type.Intersect([
        SessionStatusSchema,
        Type.Any({
          description:
            '<p>Describes the current state of the session:</p> <ul> <li> <p> <code>PROVISIONING</code> - allocating resources for the session.</p> </li> <li> <p> <code>INITIALIZING</code> - getting the session ready for first use.</p> </li> <li> <p> <code>ASSIGNED</code> - the session is ready for use.</p> </li> </ul>',
        }),
      ]),
    ),
    OpenedBy: Type.Optional(
      Type.Intersect([
        OpenedBySchema,
        Type.Any({
          description: 'The identifier (user name) of the user that opened the project for use. ',
        }),
      ]),
    ),
    OpenDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the project was opened. ' }),
      ]),
    ),
  },
  { ref: 'DescribeProjectResponse' },
)

export type DescribeProjectResponse = Static<typeof DescribeProjectResponseSchema>

export const PublishedBySchema = Type.String({ ref: 'PublishedBy' })

export type PublishedBy = Static<typeof PublishedBySchema>

export const RecipeDescriptionSchema = Type.String({ ref: 'RecipeDescription', maxLength: 1024 })

export type RecipeDescription = Static<typeof RecipeDescriptionSchema>

export const RecipeStepListSchema = Type.Array(RecipeStepSchema, { ref: 'RecipeStepList' })

export type RecipeStepList = Static<typeof RecipeStepListSchema>

export const DescribeRecipeResponseSchema = Type.Object(
  {
    CreatedBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({ description: 'The identifier (user name) of the user who created the recipe.' }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the recipe was created.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        LastModifiedBySchema,
        Type.Any({
          description: 'The identifier (user name) of the user who last modified the recipe.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the recipe was last modified.' }),
      ]),
    ),
    ProjectName: Type.Optional(
      Type.Intersect([
        ProjectNameSchema,
        Type.Any({ description: 'The name of the project associated with this recipe.' }),
      ]),
    ),
    PublishedBy: Type.Optional(
      Type.Intersect([
        PublishedBySchema,
        Type.Any({
          description: 'The identifier (user name) of the user who last published the recipe.',
        }),
      ]),
    ),
    PublishedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the recipe was last published.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        RecipeDescriptionSchema,
        Type.Any({ description: 'The description of the recipe.' }),
      ]),
    ),
    Name: Type.Intersect([RecipeNameSchema, Type.Any({ description: 'The name of the recipe.' })]),
    Steps: Type.Optional(
      Type.Intersect([
        RecipeStepListSchema,
        Type.Any({
          description:
            'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags associated with this project.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([ArnSchema, Type.Any({ description: 'The ARN of the recipe.' })]),
    ),
    RecipeVersion: Type.Optional(
      Type.Intersect([
        RecipeVersionSchema,
        Type.Any({ description: 'The recipe version identifier.' }),
      ]),
    ),
  },
  { ref: 'DescribeRecipeResponse' },
)

export type DescribeRecipeResponse = Static<typeof DescribeRecipeResponseSchema>

export const RulesetDescriptionSchema = Type.String({ ref: 'RulesetDescription', maxLength: 1024 })

export type RulesetDescription = Static<typeof RulesetDescriptionSchema>

export const RuleListSchema = Type.Array(RuleSchema, { ref: 'RuleList', minItems: 1 })

export type RuleList = Static<typeof RuleListSchema>

export const DescribeRulesetResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      RulesetNameSchema,
      Type.Any({ description: 'The name of the ruleset.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        RulesetDescriptionSchema,
        Type.Any({ description: 'The description of the ruleset.' }),
      ]),
    ),
    TargetArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
        }),
      ]),
    ),
    Rules: Type.Optional(
      Type.Intersect([
        RuleListSchema,
        Type.Any({
          description:
            'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the ruleset was created.' }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who created the ruleset.',
        }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        LastModifiedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who last modified the ruleset.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The modification date and time of the ruleset.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the ruleset.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags that have been applied to the ruleset.' }),
      ]),
    ),
  },
  { ref: 'DescribeRulesetResponse' },
)

export type DescribeRulesetResponse = Static<typeof DescribeRulesetResponseSchema>

export const JobNameListSchema = Type.Array(JobNameSchema, { ref: 'JobNameList', maxItems: 50 })

export type JobNameList = Static<typeof JobNameListSchema>

export const CronExpressionSchema = Type.String({
  ref: 'CronExpression',
  minLength: 1,
  maxLength: 512,
})

export type CronExpression = Static<typeof CronExpressionSchema>

export const DescribeScheduleResponseSchema = Type.Object(
  {
    CreateDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the schedule was created.' }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({
          description: 'The identifier (user name) of the user who created the schedule. ',
        }),
      ]),
    ),
    JobNames: Type.Optional(
      Type.Intersect([
        JobNameListSchema,
        Type.Any({
          description: 'The name or names of one or more jobs to be run by using the schedule.',
        }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        LastModifiedBySchema,
        Type.Any({
          description: 'The identifier (user name) of the user who last modified the schedule.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the schedule was last modified.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the schedule.' }),
      ]),
    ),
    CronExpression: Type.Optional(
      Type.Intersect([
        CronExpressionSchema,
        Type.Any({
          description:
            'The date or dates and time or times when the jobs are to be run for the schedule. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags associated with this schedule.' }),
      ]),
    ),
    Name: Type.Intersect([
      ScheduleNameSchema,
      Type.Any({ description: 'The name of the schedule.' }),
    ]),
  },
  { ref: 'DescribeScheduleResponse' },
)

export type DescribeScheduleResponse = Static<typeof DescribeScheduleResponseSchema>

export const AccountIdSchema = Type.String({ ref: 'AccountId', maxLength: 255 })

export type AccountId = Static<typeof AccountIdSchema>

export const DatasetSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services account that owns the dataset.',
        }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who created the dataset.',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the dataset was created.' }),
      ]),
    ),
    Name: Type.Intersect([
      DatasetNameSchema,
      Type.Any({ description: 'The unique name of the dataset.' }),
    ]),
    Format: Type.Optional(
      Type.Intersect([
        InputFormatSchema,
        Type.Any({
          description:
            'The file format of a dataset that is created from an Amazon S3 file or folder.',
        }),
      ]),
    ),
    FormatOptions: Type.Optional(
      Type.Intersect([
        FormatOptionsSchema,
        Type.Any({
          description:
            'A set of options that define how DataBrew interprets the data in the dataset.',
        }),
      ]),
    ),
    Input: Type.Intersect([
      InputSchema,
      Type.Any({
        description:
          'Information on how DataBrew can find the dataset, in either the Glue Data Catalog or Amazon S3.',
      }),
    ]),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The last modification date and time of the dataset.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        LastModifiedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who last modified the dataset.',
        }),
      ]),
    ),
    Source: Type.Optional(
      Type.Intersect([
        SourceSchema,
        Type.Any({
          description:
            'The location of the data for the dataset, either Amazon S3 or the Glue Data Catalog.',
        }),
      ]),
    ),
    PathOptions: Type.Optional(
      Type.Intersect([
        PathOptionsSchema,
        Type.Any({
          description:
            'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags that have been applied to the dataset.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The unique Amazon Resource Name (ARN) for the dataset.' }),
      ]),
    ),
  },
  { ref: 'Dataset', description: 'Represents a dataset that can be processed by DataBrew.' },
)

export type Dataset = Static<typeof DatasetSchema>

export const DatasetListSchema = Type.Array(DatasetSchema, { ref: 'DatasetList' })

export type DatasetList = Static<typeof DatasetListSchema>

export const NextTokenSchema = Type.String({ ref: 'NextToken', minLength: 1, maxLength: 2000 })

export type NextToken = Static<typeof NextTokenSchema>

export const ListDatasetsResponseSchema = Type.Object(
  {
    Datasets: Type.Intersect([
      DatasetListSchema,
      Type.Any({ description: 'A list of datasets that are defined.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that you can use in a subsequent call to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListDatasetsResponse' },
)

export type ListDatasetsResponse = Static<typeof ListDatasetsResponseSchema>

export const JobRunSchema = Type.Object(
  {
    Attempt: Type.Optional(
      Type.Intersect([
        AttemptSchema,
        Type.Any({
          description: 'The number of times that DataBrew has attempted to run the job.',
        }),
      ]),
    ),
    CompletedOn: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the job completed processing.' }),
      ]),
    ),
    DatasetName: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({ description: 'The name of the dataset for the job to process.' }),
      ]),
    ),
    ErrorMessage: Type.Optional(
      Type.Intersect([
        JobRunErrorMessageSchema,
        Type.Any({
          description:
            'A message indicating an error (if any) that was encountered when the job ran.',
        }),
      ]),
    ),
    ExecutionTime: Type.Optional(
      Type.Intersect([
        ExecutionTimeSchema,
        Type.Any({
          description: 'The amount of time, in seconds, during which a job run consumed resources.',
        }),
      ]),
    ),
    JobName: Type.Optional(
      Type.Intersect([
        JobNameSchema,
        Type.Any({ description: 'The name of the job being processed during this run.' }),
      ]),
    ),
    RunId: Type.Optional(
      Type.Intersect([
        JobRunIdSchema,
        Type.Any({ description: 'The unique identifier of the job run.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        JobRunStateSchema,
        Type.Any({ description: 'The current state of the job run entity itself.' }),
      ]),
    ),
    LogSubscription: Type.Optional(
      Type.Intersect([
        LogSubscriptionSchema,
        Type.Any({
          description: 'The current status of Amazon CloudWatch logging for the job run.',
        }),
      ]),
    ),
    LogGroupName: Type.Optional(
      Type.Intersect([
        LogGroupNameSchema,
        Type.Any({
          description:
            'The name of an Amazon CloudWatch log group, where the job writes diagnostic messages when it runs.',
        }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        OutputListSchema,
        Type.Any({ description: 'One or more output artifacts from a job run.' }),
      ]),
    ),
    DataCatalogOutputs: Type.Optional(
      Type.Intersect([
        DataCatalogOutputListSchema,
        Type.Any({
          description:
            'One or more artifacts that represent the Glue Data Catalog output from running the job.',
        }),
      ]),
    ),
    DatabaseOutputs: Type.Optional(
      Type.Intersect([
        DatabaseOutputListSchema,
        Type.Any({
          description:
            'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
        }),
      ]),
    ),
    RecipeReference: Type.Optional(
      Type.Intersect([
        RecipeReferenceSchema,
        Type.Any({ description: 'The set of steps processed by the job.' }),
      ]),
    ),
    StartedBy: Type.Optional(
      Type.Intersect([
        StartedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who initiated the job run. ',
        }),
      ]),
    ),
    StartedOn: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the job run began. ' }),
      ]),
    ),
    JobSample: Type.Optional(
      Type.Intersect([
        JobSampleSchema,
        Type.Any({
          description:
            "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
        }),
      ]),
    ),
    ValidationConfigurations: Type.Optional(
      Type.Intersect([
        ValidationConfigurationListSchema,
        Type.Any({
          description: 'List of validation configurations that are applied to the profile job run.',
        }),
      ]),
    ),
  },
  { ref: 'JobRun', description: 'Represents one run of a DataBrew job.' },
)

export type JobRun = Static<typeof JobRunSchema>

export const JobRunListSchema = Type.Array(JobRunSchema, { ref: 'JobRunList' })

export type JobRunList = Static<typeof JobRunListSchema>

export const ListJobRunsResponseSchema = Type.Object(
  {
    JobRuns: Type.Intersect([
      JobRunListSchema,
      Type.Any({ description: 'A list of job runs that have occurred for the specified job.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that you can use in a subsequent call to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListJobRunsResponse' },
)

export type ListJobRunsResponse = Static<typeof ListJobRunsResponseSchema>

export const JobSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({ description: 'The ID of the Amazon Web Services account that owns the job.' }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who created the job.',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the job was created.' }),
      ]),
    ),
    DatasetName: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({ description: 'A dataset that the job is to process.' }),
      ]),
    ),
    EncryptionKeyArn: Type.Optional(
      Type.Intersect([
        EncryptionKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job output. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/encryption-security-configuration.html">Encrypting data written by DataBrew jobs</a> ',
        }),
      ]),
    ),
    EncryptionMode: Type.Optional(
      Type.Intersect([
        EncryptionModeSchema,
        Type.Any({
          description:
            '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        }),
      ]),
    ),
    Name: Type.Intersect([JobNameSchema, Type.Any({ description: 'The unique name of the job.' })]),
    Type: Type.Optional(
      Type.Intersect([
        JobTypeSchema,
        Type.Any({
          description:
            '<p>The job type of the job, which must be one of the following:</p> <ul> <li> <p> <code>PROFILE</code> - A job to analyze a dataset, to determine its size, data types, data distribution, and more.</p> </li> <li> <p> <code>RECIPE</code> - A job to apply one or more transformations to a dataset.</p> </li> </ul>',
        }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        LastModifiedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who last modified the job.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The modification date and time of the job.' }),
      ]),
    ),
    LogSubscription: Type.Optional(
      Type.Intersect([
        LogSubscriptionSchema,
        Type.Any({ description: 'The current status of Amazon CloudWatch logging for the job.' }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        MaxCapacitySchema,
        Type.Any({
          description:
            'The maximum number of nodes that can be consumed when the job processes data.',
        }),
      ]),
    ),
    MaxRetries: Type.Optional(
      Type.Intersect([
        MaxRetriesSchema,
        Type.Any({
          description: 'The maximum number of times to retry the job after a job run fails.',
        }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        OutputListSchema,
        Type.Any({
          description: 'One or more artifacts that represent output from running the job.',
        }),
      ]),
    ),
    DataCatalogOutputs: Type.Optional(
      Type.Intersect([
        DataCatalogOutputListSchema,
        Type.Any({
          description:
            'One or more artifacts that represent the Glue Data Catalog output from running the job.',
        }),
      ]),
    ),
    DatabaseOutputs: Type.Optional(
      Type.Intersect([
        DatabaseOutputListSchema,
        Type.Any({
          description:
            'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
        }),
      ]),
    ),
    ProjectName: Type.Optional(
      Type.Intersect([
        ProjectNameSchema,
        Type.Any({ description: 'The name of the project that the job is associated with.' }),
      ]),
    ),
    RecipeReference: Type.Optional(
      Type.Intersect([
        RecipeReferenceSchema,
        Type.Any({ description: 'A set of steps that the job runs.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The unique Amazon Resource Name (ARN) for the job.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the role to be assumed for this job.',
        }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags that have been applied to the job.' }),
      ]),
    ),
    JobSample: Type.Optional(
      Type.Intersect([
        JobSampleSchema,
        Type.Any({
          description:
            "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default value is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
        }),
      ]),
    ),
    ValidationConfigurations: Type.Optional(
      Type.Intersect([
        ValidationConfigurationListSchema,
        Type.Any({
          description: 'List of validation configurations that are applied to the profile job.',
        }),
      ]),
    ),
  },
  { ref: 'Job', description: 'Represents all of the attributes of a DataBrew job.' },
)

export type Job = Static<typeof JobSchema>

export const JobListSchema = Type.Array(JobSchema, { ref: 'JobList' })

export type JobList = Static<typeof JobListSchema>

export const ListJobsResponseSchema = Type.Object(
  {
    Jobs: Type.Intersect([
      JobListSchema,
      Type.Any({ description: 'A list of jobs that are defined.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that you can use in a subsequent call to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListJobsResponse' },
)

export type ListJobsResponse = Static<typeof ListJobsResponseSchema>

export const ProjectSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services account that owns the project.',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the project was created.' }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who crated the project.',
        }),
      ]),
    ),
    DatasetName: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({ description: 'The dataset that the project is to act upon.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The last modification date and time for the project.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        LastModifiedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who last modified the project.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The unique name of a project.' }),
    ]),
    RecipeName: Type.Intersect([
      RecipeNameSchema,
      Type.Any({
        description: 'The name of a recipe that will be developed during a project session.',
      }),
    ]),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the project.' }),
      ]),
    ),
    Sample: Type.Optional(
      Type.Intersect([
        SampleSchema,
        Type.Any({
          description:
            "The sample size and sampling type to apply to the data. If this parameter isn't specified, then the sample consists of the first 500 rows from the dataset.",
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags that have been applied to the project.' }),
      ]),
    ),
    RoleArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the role that will be assumed for this project.',
        }),
      ]),
    ),
    OpenedBy: Type.Optional(
      Type.Intersect([
        OpenedBySchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the user that opened the project for use.',
        }),
      ]),
    ),
    OpenDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the project was opened.' }),
      ]),
    ),
  },
  { ref: 'Project', description: 'Represents all of the attributes of a DataBrew project.' },
)

export type Project = Static<typeof ProjectSchema>

export const ProjectListSchema = Type.Array(ProjectSchema, { ref: 'ProjectList' })

export type ProjectList = Static<typeof ProjectListSchema>

export const ListProjectsResponseSchema = Type.Object(
  {
    Projects: Type.Intersect([
      ProjectListSchema,
      Type.Any({ description: 'A list of projects that are defined .' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that you can use in a subsequent call to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListProjectsResponse' },
)

export type ListProjectsResponse = Static<typeof ListProjectsResponseSchema>

export const RecipeSchema = Type.Object(
  {
    CreatedBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who created the recipe.',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the recipe was created.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        LastModifiedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who last modified the recipe.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The last modification date and time of the recipe.' }),
      ]),
    ),
    ProjectName: Type.Optional(
      Type.Intersect([
        ProjectNameSchema,
        Type.Any({ description: 'The name of the project that the recipe is associated with.' }),
      ]),
    ),
    PublishedBy: Type.Optional(
      Type.Intersect([
        PublishedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who published the recipe.',
        }),
      ]),
    ),
    PublishedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the recipe was published.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        RecipeDescriptionSchema,
        Type.Any({ description: 'The description of the recipe.' }),
      ]),
    ),
    Name: Type.Intersect([
      RecipeNameSchema,
      Type.Any({ description: 'The unique name for the recipe.' }),
    ]),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the recipe.' }),
      ]),
    ),
    Steps: Type.Optional(
      Type.Intersect([
        RecipeStepListSchema,
        Type.Any({ description: 'A list of steps that are defined by the recipe.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags that have been applied to the recipe.' }),
      ]),
    ),
    RecipeVersion: Type.Optional(
      Type.Intersect([
        RecipeVersionSchema,
        Type.Any({
          description:
            '<p>The identifier for the version for the recipe. Must be one of the following:</p> <ul> <li> <p>Numeric version (<code>X.Y</code>) - <code>X</code> and <code>Y</code> stand for major and minor version numbers. The maximum length of each is 6 digits, and neither can be negative values. Both <code>X</code> and <code>Y</code> are required, and "0.0" isn\'t a valid version.</p> </li> <li> <p> <code>LATEST_WORKING</code> - the most recent valid version being developed in a DataBrew project.</p> </li> <li> <p> <code>LATEST_PUBLISHED</code> - the most recent published version.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'Recipe',
    description: 'Represents one or more actions to be performed on a DataBrew dataset.',
  },
)

export type Recipe = Static<typeof RecipeSchema>

export const RecipeListSchema = Type.Array(RecipeSchema, { ref: 'RecipeList' })

export type RecipeList = Static<typeof RecipeListSchema>

export const ListRecipeVersionsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that you can use in a subsequent call to retrieve the next set of results.',
        }),
      ]),
    ),
    Recipes: Type.Intersect([
      RecipeListSchema,
      Type.Any({ description: 'A list of versions for the specified recipe.' }),
    ]),
  },
  { ref: 'ListRecipeVersionsResponse' },
)

export type ListRecipeVersionsResponse = Static<typeof ListRecipeVersionsResponseSchema>

export const ListRecipesResponseSchema = Type.Object(
  {
    Recipes: Type.Intersect([
      RecipeListSchema,
      Type.Any({ description: 'A list of recipes that are defined.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that you can use in a subsequent call to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListRecipesResponse' },
)

export type ListRecipesResponse = Static<typeof ListRecipesResponseSchema>

export const RuleCountSchema = Type.Integer({ ref: 'RuleCount', minimum: 0 })

export type RuleCount = Static<typeof RuleCountSchema>

export const RulesetItemSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services account that owns the ruleset.',
        }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who created the ruleset.',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the ruleset was created.' }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        RulesetDescriptionSchema,
        Type.Any({ description: 'The description of the ruleset.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        LastModifiedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who last modified the ruleset.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The modification date and time of the ruleset.' }),
      ]),
    ),
    Name: Type.Intersect([
      RulesetNameSchema,
      Type.Any({ description: 'The name of the ruleset.' }),
    ]),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) for the ruleset.' }),
      ]),
    ),
    RuleCount: Type.Optional(
      Type.Intersect([
        RuleCountSchema,
        Type.Any({ description: 'The number of rules that are defined in the ruleset.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags that have been applied to the ruleset.' }),
      ]),
    ),
    TargetArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
      }),
    ]),
  },
  { ref: 'RulesetItem', description: 'Contains metadata about the ruleset.' },
)

export type RulesetItem = Static<typeof RulesetItemSchema>

export const RulesetItemListSchema = Type.Array(RulesetItemSchema, { ref: 'RulesetItemList' })

export type RulesetItemList = Static<typeof RulesetItemListSchema>

export const ListRulesetsResponseSchema = Type.Object(
  {
    Rulesets: Type.Intersect([
      RulesetItemListSchema,
      Type.Any({
        description: 'A list of RulesetItem. RulesetItem contains meta data of a ruleset.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that you can use in a subsequent call to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListRulesetsResponse' },
)

export type ListRulesetsResponse = Static<typeof ListRulesetsResponseSchema>

export const ScheduleSchema = Type.Object(
  {
    AccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description: 'The ID of the Amazon Web Services account that owns the schedule.',
        }),
      ]),
    ),
    CreatedBy: Type.Optional(
      Type.Intersect([
        CreatedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who created the schedule.',
        }),
      ]),
    ),
    CreateDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the schedule was created.' }),
      ]),
    ),
    JobNames: Type.Optional(
      Type.Intersect([
        JobNameListSchema,
        Type.Any({ description: 'A list of jobs to be run, according to the schedule.' }),
      ]),
    ),
    LastModifiedBy: Type.Optional(
      Type.Intersect([
        LastModifiedBySchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the user who last modified the schedule.',
        }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time when the schedule was last modified.' }),
      ]),
    ),
    ResourceArn: Type.Optional(
      Type.Intersect([
        ArnSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the schedule.' }),
      ]),
    ),
    CronExpression: Type.Optional(
      Type.Intersect([
        CronExpressionSchema,
        Type.Any({
          description:
            'The dates and times when the job is to run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags that have been applied to the schedule.' }),
      ]),
    ),
    Name: Type.Intersect([
      ScheduleNameSchema,
      Type.Any({ description: 'The name of the schedule.' }),
    ]),
  },
  { ref: 'Schedule', description: 'Represents one or more dates and times when a job is to run.' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const ScheduleListSchema = Type.Array(ScheduleSchema, { ref: 'ScheduleList' })

export type ScheduleList = Static<typeof ScheduleListSchema>

export const ListSchedulesResponseSchema = Type.Object(
  {
    Schedules: Type.Intersect([
      ScheduleListSchema,
      Type.Any({ description: 'A list of schedules that are defined.' }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'A token that you can use in a subsequent call to retrieve the next set of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListSchedulesResponse' },
)

export type ListSchedulesResponse = Static<typeof ListSchedulesResponseSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'A list of tags associated with the DataBrew resource.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const PublishRecipeResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      RecipeNameSchema,
      Type.Any({ description: 'The name of the recipe that you published.' }),
    ]),
  },
  { ref: 'PublishRecipeResponse' },
)

export type PublishRecipeResponse = Static<typeof PublishRecipeResponseSchema>

export const ResultSchema = Type.String({ ref: 'Result' })

export type Result = Static<typeof ResultSchema>

export const ActionIdSchema = Type.Integer({ ref: 'ActionId' })

export type ActionId = Static<typeof ActionIdSchema>

export const SendProjectSessionActionResponseSchema = Type.Object(
  {
    Result: Type.Optional(
      Type.Intersect([
        ResultSchema,
        Type.Any({ description: 'A message indicating the result of performing the action.' }),
      ]),
    ),
    Name: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the project that was affected by the action.' }),
    ]),
    ActionId: Type.Optional(
      Type.Intersect([
        ActionIdSchema,
        Type.Any({ description: 'A unique identifier for the action that was performed.' }),
      ]),
    ),
  },
  { ref: 'SendProjectSessionActionResponse' },
)

export type SendProjectSessionActionResponse = Static<typeof SendProjectSessionActionResponseSchema>

export const StartColumnIndexSchema = Type.Integer({ ref: 'StartColumnIndex', minimum: 0 })

export type StartColumnIndex = Static<typeof StartColumnIndexSchema>

export const ColumnRangeSchema = Type.Integer({ ref: 'ColumnRange', minimum: 0, maximum: 20 })

export type ColumnRange = Static<typeof ColumnRangeSchema>

export const HiddenColumnListSchema = Type.Array(ColumnNameSchema, { ref: 'HiddenColumnList' })

export type HiddenColumnList = Static<typeof HiddenColumnListSchema>

export const StartRowIndexSchema = Type.Integer({ ref: 'StartRowIndex', minimum: 0 })

export type StartRowIndex = Static<typeof StartRowIndexSchema>

export const RowRangeSchema = Type.Integer({ ref: 'RowRange' })

export type RowRange = Static<typeof RowRangeSchema>

export const AnalyticsModeSchema = Type.Union([Type.Literal('ENABLE'), Type.Literal('DISABLE')], {
  ref: 'AnalyticsMode',
})

export type AnalyticsMode = Static<typeof AnalyticsModeSchema>

export const StartJobRunResponseSchema = Type.Object(
  {
    RunId: Type.Intersect([
      JobRunIdSchema,
      Type.Any({ description: 'A system-generated identifier for this particular job run.' }),
    ]),
  },
  { ref: 'StartJobRunResponse' },
)

export type StartJobRunResponse = Static<typeof StartJobRunResponseSchema>

export const ClientSessionIdSchema = Type.String({
  ref: 'ClientSessionId',
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$',
  minLength: 1,
  maxLength: 255,
})

export type ClientSessionId = Static<typeof ClientSessionIdSchema>

export const StartProjectSessionResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the project to be acted upon.' }),
    ]),
    ClientSessionId: Type.Optional(
      Type.Intersect([
        ClientSessionIdSchema,
        Type.Any({ description: 'A system-generated identifier for the session.' }),
      ]),
    ),
  },
  { ref: 'StartProjectSessionResponse' },
)

export type StartProjectSessionResponse = Static<typeof StartProjectSessionResponseSchema>

export const StopJobRunResponseSchema = Type.Object(
  {
    RunId: Type.Intersect([
      JobRunIdSchema,
      Type.Any({ description: 'The ID of the job run that you stopped.' }),
    ]),
  },
  { ref: 'StopJobRunResponse' },
)

export type StopJobRunResponse = Static<typeof StopJobRunResponseSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const UpdateDatasetResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      DatasetNameSchema,
      Type.Any({ description: 'The name of the dataset that you updated.' }),
    ]),
  },
  { ref: 'UpdateDatasetResponse' },
)

export type UpdateDatasetResponse = Static<typeof UpdateDatasetResponseSchema>

export const UpdateProfileJobResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      JobNameSchema,
      Type.Any({ description: 'The name of the job that was updated.' }),
    ]),
  },
  { ref: 'UpdateProfileJobResponse' },
)

export type UpdateProfileJobResponse = Static<typeof UpdateProfileJobResponseSchema>

export const UpdateProjectResponseSchema = Type.Object(
  {
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        DateSchema,
        Type.Any({ description: 'The date and time that the project was last modified.' }),
      ]),
    ),
    Name: Type.Intersect([
      ProjectNameSchema,
      Type.Any({ description: 'The name of the project that you updated.' }),
    ]),
  },
  { ref: 'UpdateProjectResponse' },
)

export type UpdateProjectResponse = Static<typeof UpdateProjectResponseSchema>

export const UpdateRecipeResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      RecipeNameSchema,
      Type.Any({ description: 'The name of the recipe that was updated.' }),
    ]),
  },
  { ref: 'UpdateRecipeResponse' },
)

export type UpdateRecipeResponse = Static<typeof UpdateRecipeResponseSchema>

export const UpdateRecipeJobResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      JobNameSchema,
      Type.Any({ description: 'The name of the job that you updated.' }),
    ]),
  },
  { ref: 'UpdateRecipeJobResponse' },
)

export type UpdateRecipeJobResponse = Static<typeof UpdateRecipeJobResponseSchema>

export const UpdateRulesetResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      RulesetNameSchema,
      Type.Any({ description: 'The name of the updated ruleset.' }),
    ]),
  },
  { ref: 'UpdateRulesetResponse' },
)

export type UpdateRulesetResponse = Static<typeof UpdateRulesetResponseSchema>

export const UpdateScheduleResponseSchema = Type.Object(
  {
    Name: Type.Intersect([
      ScheduleNameSchema,
      Type.Any({ description: 'The name of the schedule that was updated.' }),
    ]),
  },
  { ref: 'UpdateScheduleResponse' },
)

export type UpdateScheduleResponse = Static<typeof UpdateScheduleResponseSchema>

export const AssumeControlSchema = Type.Boolean({ ref: 'AssumeControl' })

export type AssumeControl = Static<typeof AssumeControlSchema>

export const RecipeVersionListSchema = Type.Array(RecipeVersionSchema, {
  ref: 'RecipeVersionList',
  minItems: 1,
  maxItems: 50,
})

export type RecipeVersionList = Static<typeof RecipeVersionListSchema>

export const BatchDeleteRecipeVersionRequestSchema = Type.Object(
  {
    RecipeVersions: Type.Intersect([
      RecipeVersionListSchema,
      Type.Any({
        description:
          'An array of version identifiers, for the recipe versions to be deleted. You can specify numeric versions (<code>X.Y</code>) or <code>LATEST_WORKING</code>. <code>LATEST_PUBLISHED</code> is not supported.',
      }),
    ]),
  },
  { ref: 'BatchDeleteRecipeVersionRequest' },
)

export type BatchDeleteRecipeVersionRequest = Static<typeof BatchDeleteRecipeVersionRequestSchema>

export const CreateDatasetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DatasetNameSchema,
      Type.Any({
        description:
          'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      }),
    ]),
    Format: Type.Optional(
      Type.Intersect([
        InputFormatSchema,
        Type.Any({
          description:
            'The file format of a dataset that is created from an Amazon S3 file or folder.',
        }),
      ]),
    ),
    FormatOptions: Type.Optional(FormatOptionsSchema),
    Input: InputSchema,
    PathOptions: Type.Optional(
      Type.Intersect([
        PathOptionsSchema,
        Type.Any({
          description:
            'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags to apply to this dataset.' }),
      ]),
    ),
  },
  { ref: 'CreateDatasetRequest' },
)

export type CreateDatasetRequest = Static<typeof CreateDatasetRequestSchema>

export const CreateProfileJobRequestSchema = Type.Object(
  {
    DatasetName: Type.Intersect([
      DatasetNameSchema,
      Type.Any({ description: 'The name of the dataset that this job is to act upon.' }),
    ]),
    EncryptionKeyArn: Type.Optional(
      Type.Intersect([
        EncryptionKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
        }),
      ]),
    ),
    EncryptionMode: Type.Optional(
      Type.Intersect([
        EncryptionModeSchema,
        Type.Any({
          description:
            '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - <code>SSE-KMS</code> - Server-side encryption with KMS-managed keys.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        }),
      ]),
    ),
    Name: Type.Intersect([
      JobNameSchema,
      Type.Any({
        description:
          'The name of the job to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      }),
    ]),
    LogSubscription: Type.Optional(
      Type.Intersect([
        LogSubscriptionSchema,
        Type.Any({
          description:
            'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        MaxCapacitySchema,
        Type.Any({
          description:
            'The maximum number of nodes that DataBrew can use when the job processes data.',
        }),
      ]),
    ),
    MaxRetries: Type.Optional(
      Type.Intersect([
        MaxRetriesSchema,
        Type.Any({
          description: 'The maximum number of times to retry the job after a job run fails.',
        }),
      ]),
    ),
    OutputLocation: S3LocationSchema,
    Configuration: Type.Optional(
      Type.Intersect([
        ProfileConfigurationSchema,
        Type.Any({
          description:
            'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
        }),
      ]),
    ),
    ValidationConfigurations: Type.Optional(
      Type.Intersect([
        ValidationConfigurationListSchema,
        Type.Any({
          description: 'List of validation configurations that are applied to the profile job.',
        }),
      ]),
    ),
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags to apply to this job.' }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        }),
      ]),
    ),
    JobSample: Type.Optional(
      Type.Intersect([
        JobSampleSchema,
        Type.Any({
          description:
            'Sample configuration for profile jobs only. Determines the number of rows on which the profile job will be executed. If a JobSample value is not provided, the default value will be used. The default value is CUSTOM_ROWS for the mode parameter and 20000 for the size parameter.',
        }),
      ]),
    ),
  },
  { ref: 'CreateProfileJobRequest' },
)

export type CreateProfileJobRequest = Static<typeof CreateProfileJobRequestSchema>

export const CreateProjectRequestSchema = Type.Object(
  {
    DatasetName: Type.Intersect([
      DatasetNameSchema,
      Type.Any({ description: 'The name of an existing dataset to associate this project with.' }),
    ]),
    Name: Type.Intersect([
      ProjectNameSchema,
      Type.Any({
        description:
          'A unique name for the new project. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      }),
    ]),
    RecipeName: Type.Intersect([
      RecipeNameSchema,
      Type.Any({ description: 'The name of an existing recipe to associate with the project.' }),
    ]),
    Sample: Type.Optional(SampleSchema),
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed for this request.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags to apply to this project.' }),
      ]),
    ),
  },
  { ref: 'CreateProjectRequest' },
)

export type CreateProjectRequest = Static<typeof CreateProjectRequestSchema>

export const CreateRecipeJobRequestSchema = Type.Object(
  {
    DatasetName: Type.Optional(
      Type.Intersect([
        DatasetNameSchema,
        Type.Any({ description: 'The name of the dataset that this job processes.' }),
      ]),
    ),
    EncryptionKeyArn: Type.Optional(
      Type.Intersect([
        EncryptionKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
        }),
      ]),
    ),
    EncryptionMode: Type.Optional(
      Type.Intersect([
        EncryptionModeSchema,
        Type.Any({
          description:
            '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        }),
      ]),
    ),
    Name: Type.Intersect([
      JobNameSchema,
      Type.Any({
        description:
          'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      }),
    ]),
    LogSubscription: Type.Optional(
      Type.Intersect([
        LogSubscriptionSchema,
        Type.Any({
          description:
            'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        MaxCapacitySchema,
        Type.Any({
          description:
            'The maximum number of nodes that DataBrew can consume when the job processes data.',
        }),
      ]),
    ),
    MaxRetries: Type.Optional(
      Type.Intersect([
        MaxRetriesSchema,
        Type.Any({
          description: 'The maximum number of times to retry the job after a job run fails.',
        }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        OutputListSchema,
        Type.Any({
          description: 'One or more artifacts that represent the output from running the job.',
        }),
      ]),
    ),
    DataCatalogOutputs: Type.Optional(
      Type.Intersect([
        DataCatalogOutputListSchema,
        Type.Any({
          description:
            'One or more artifacts that represent the Glue Data Catalog output from running the job.',
        }),
      ]),
    ),
    DatabaseOutputs: Type.Optional(
      Type.Intersect([
        DatabaseOutputListSchema,
        Type.Any({
          description:
            'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
        }),
      ]),
    ),
    ProjectName: Type.Optional(
      Type.Intersect([
        ProjectNameSchema,
        Type.Any({
          description:
            'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
        }),
      ]),
    ),
    RecipeReference: Type.Optional(RecipeReferenceSchema),
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags to apply to this job.' }),
      ]),
    ),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        }),
      ]),
    ),
  },
  { ref: 'CreateRecipeJobRequest' },
)

export type CreateRecipeJobRequest = Static<typeof CreateRecipeJobRequestSchema>

export const CreateRecipeRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        RecipeDescriptionSchema,
        Type.Any({ description: 'A description for the recipe.' }),
      ]),
    ),
    Name: Type.Intersect([
      RecipeNameSchema,
      Type.Any({
        description:
          'A unique name for the recipe. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      }),
    ]),
    Steps: Type.Intersect([
      RecipeStepListSchema,
      Type.Any({
        description:
          'An array containing the steps to be performed by the recipe. Each recipe step consists of one recipe action and (optionally) an array of condition expressions.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags to apply to this recipe.' }),
      ]),
    ),
  },
  { ref: 'CreateRecipeRequest' },
)

export type CreateRecipeRequest = Static<typeof CreateRecipeRequestSchema>

export const CreateRulesetRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      RulesetNameSchema,
      Type.Any({
        description:
          'The name of the ruleset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        RulesetDescriptionSchema,
        Type.Any({ description: 'The description of the ruleset.' }),
      ]),
    ),
    TargetArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
      }),
    ]),
    Rules: Type.Intersect([
      RuleListSchema,
      Type.Any({
        description:
          'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags to apply to the ruleset.' }),
      ]),
    ),
  },
  { ref: 'CreateRulesetRequest' },
)

export type CreateRulesetRequest = Static<typeof CreateRulesetRequestSchema>

export const CreateScheduleRequestSchema = Type.Object(
  {
    JobNames: Type.Optional(
      Type.Intersect([
        JobNameListSchema,
        Type.Any({ description: 'The name or names of one or more jobs to be run.' }),
      ]),
    ),
    CronExpression: Type.Intersect([
      CronExpressionSchema,
      Type.Any({
        description:
          'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagMapSchema,
        Type.Any({ description: 'Metadata tags to apply to this schedule.' }),
      ]),
    ),
    Name: Type.Intersect([
      ScheduleNameSchema,
      Type.Any({
        description:
          'A unique name for the schedule. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      }),
    ]),
  },
  { ref: 'CreateScheduleRequest' },
)

export type CreateScheduleRequest = Static<typeof CreateScheduleRequestSchema>

export const DeleteDatasetRequestSchema = Type.Object({}, { ref: 'DeleteDatasetRequest' })

export type DeleteDatasetRequest = Static<typeof DeleteDatasetRequestSchema>

export const DeleteJobRequestSchema = Type.Object({}, { ref: 'DeleteJobRequest' })

export type DeleteJobRequest = Static<typeof DeleteJobRequestSchema>

export const DeleteProjectRequestSchema = Type.Object({}, { ref: 'DeleteProjectRequest' })

export type DeleteProjectRequest = Static<typeof DeleteProjectRequestSchema>

export const DeleteRecipeVersionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteRecipeVersionRequest' },
)

export type DeleteRecipeVersionRequest = Static<typeof DeleteRecipeVersionRequestSchema>

export const DeleteRulesetRequestSchema = Type.Object({}, { ref: 'DeleteRulesetRequest' })

export type DeleteRulesetRequest = Static<typeof DeleteRulesetRequestSchema>

export const DeleteScheduleRequestSchema = Type.Object({}, { ref: 'DeleteScheduleRequest' })

export type DeleteScheduleRequest = Static<typeof DeleteScheduleRequestSchema>

export const DescribeDatasetRequestSchema = Type.Object({}, { ref: 'DescribeDatasetRequest' })

export type DescribeDatasetRequest = Static<typeof DescribeDatasetRequestSchema>

export const DescribeJobRequestSchema = Type.Object({}, { ref: 'DescribeJobRequest' })

export type DescribeJobRequest = Static<typeof DescribeJobRequestSchema>

export const DescribeJobRunRequestSchema = Type.Object({}, { ref: 'DescribeJobRunRequest' })

export type DescribeJobRunRequest = Static<typeof DescribeJobRunRequestSchema>

export const DescribeProjectRequestSchema = Type.Object({}, { ref: 'DescribeProjectRequest' })

export type DescribeProjectRequest = Static<typeof DescribeProjectRequestSchema>

export const DescribeRecipeRequestSchema = Type.Object({}, { ref: 'DescribeRecipeRequest' })

export type DescribeRecipeRequest = Static<typeof DescribeRecipeRequestSchema>

export const DescribeRulesetRequestSchema = Type.Object({}, { ref: 'DescribeRulesetRequest' })

export type DescribeRulesetRequest = Static<typeof DescribeRulesetRequestSchema>

export const DescribeScheduleRequestSchema = Type.Object({}, { ref: 'DescribeScheduleRequest' })

export type DescribeScheduleRequest = Static<typeof DescribeScheduleRequestSchema>

export const MaxResults100Schema = Type.Integer({ ref: 'MaxResults100', minimum: 1, maximum: 100 })

export type MaxResults100 = Static<typeof MaxResults100Schema>

export const ListDatasetsRequestSchema = Type.Object({}, { ref: 'ListDatasetsRequest' })

export type ListDatasetsRequest = Static<typeof ListDatasetsRequestSchema>

export const ListJobRunsRequestSchema = Type.Object({}, { ref: 'ListJobRunsRequest' })

export type ListJobRunsRequest = Static<typeof ListJobRunsRequestSchema>

export const ListJobsRequestSchema = Type.Object({}, { ref: 'ListJobsRequest' })

export type ListJobsRequest = Static<typeof ListJobsRequestSchema>

export const ListProjectsRequestSchema = Type.Object({}, { ref: 'ListProjectsRequest' })

export type ListProjectsRequest = Static<typeof ListProjectsRequestSchema>

export const ListRecipeVersionsRequestSchema = Type.Object({}, { ref: 'ListRecipeVersionsRequest' })

export type ListRecipeVersionsRequest = Static<typeof ListRecipeVersionsRequestSchema>

export const ListRecipesRequestSchema = Type.Object({}, { ref: 'ListRecipesRequest' })

export type ListRecipesRequest = Static<typeof ListRecipesRequestSchema>

export const ListRulesetsRequestSchema = Type.Object({}, { ref: 'ListRulesetsRequest' })

export type ListRulesetsRequest = Static<typeof ListRulesetsRequestSchema>

export const ListSchedulesRequestSchema = Type.Object({}, { ref: 'ListSchedulesRequest' })

export type ListSchedulesRequest = Static<typeof ListSchedulesRequestSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ParameterNameSchema = Type.String({
  ref: 'ParameterName',
  pattern: '^[A-Za-z0-9]+$',
  minLength: 1,
  maxLength: 128,
})

export type ParameterName = Static<typeof ParameterNameSchema>

export const PreviewSchema = Type.Boolean({ ref: 'Preview' })

export type Preview = Static<typeof PreviewSchema>

export const PublishRecipeRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        RecipeDescriptionSchema,
        Type.Any({
          description:
            'A description of the recipe to be published, for this version of the recipe.',
        }),
      ]),
    ),
  },
  { ref: 'PublishRecipeRequest' },
)

export type PublishRecipeRequest = Static<typeof PublishRecipeRequestSchema>

export const StepIndexSchema = Type.Integer({ ref: 'StepIndex', minimum: 0 })

export type StepIndex = Static<typeof StepIndexSchema>

export const ViewFrameSchema = Type.Object(
  {
    StartColumnIndex: Type.Intersect([
      StartColumnIndexSchema,
      Type.Any({
        description: 'The starting index for the range of columns to return in the view frame.',
      }),
    ]),
    ColumnRange: Type.Optional(
      Type.Intersect([
        ColumnRangeSchema,
        Type.Any({
          description:
            'The number of columns to include in the view frame, beginning with the <code>StartColumnIndex</code> value and ignoring any columns in the <code>HiddenColumns</code> list.',
        }),
      ]),
    ),
    HiddenColumns: Type.Optional(
      Type.Intersect([
        HiddenColumnListSchema,
        Type.Any({ description: 'A list of columns to hide in the view frame.' }),
      ]),
    ),
    StartRowIndex: Type.Optional(
      Type.Intersect([
        StartRowIndexSchema,
        Type.Any({
          description: 'The starting index for the range of rows to return in the view frame.',
        }),
      ]),
    ),
    RowRange: Type.Optional(
      Type.Intersect([
        RowRangeSchema,
        Type.Any({
          description:
            'The number of rows to include in the view frame, beginning with the <code>StartRowIndex</code> value.',
        }),
      ]),
    ),
    Analytics: Type.Optional(
      Type.Intersect([
        AnalyticsModeSchema,
        Type.Any({
          description:
            'Controls if analytics computation is enabled or disabled. Enabled by default.',
        }),
      ]),
    ),
  },
  { ref: 'ViewFrame', description: 'Represents the data being transformed during an action.' },
)

export type ViewFrame = Static<typeof ViewFrameSchema>

export const SendProjectSessionActionRequestSchema = Type.Object(
  {
    Preview: Type.Optional(
      Type.Intersect([
        PreviewSchema,
        Type.Any({
          description: 'If true, the result of the recipe step will be returned, but not applied.',
        }),
      ]),
    ),
    RecipeStep: Type.Optional(RecipeStepSchema),
    StepIndex: Type.Optional(
      Type.Intersect([
        StepIndexSchema,
        Type.Any({
          description:
            'The index from which to preview a step. This index is used to preview the result of steps that have already been applied, so that the resulting view frame is from earlier in the view frame stack.',
        }),
      ]),
    ),
    ClientSessionId: Type.Optional(
      Type.Intersect([
        ClientSessionIdSchema,
        Type.Any({
          description:
            "A unique identifier for an interactive session that's currently open and ready for work. The action will be performed on this session.",
        }),
      ]),
    ),
    ViewFrame: Type.Optional(ViewFrameSchema),
  },
  { ref: 'SendProjectSessionActionRequest' },
)

export type SendProjectSessionActionRequest = Static<typeof SendProjectSessionActionRequestSchema>

export const StartJobRunRequestSchema = Type.Object({}, { ref: 'StartJobRunRequest' })

export type StartJobRunRequest = Static<typeof StartJobRunRequestSchema>

export const StartProjectSessionRequestSchema = Type.Object(
  {
    AssumeControl: Type.Optional(
      Type.Intersect([
        AssumeControlSchema,
        Type.Any({
          description:
            'A value that, if true, enables you to take control of a session, even if a different client is currently accessing the project.',
        }),
      ]),
    ),
  },
  { ref: 'StartProjectSessionRequest' },
)

export type StartProjectSessionRequest = Static<typeof StartProjectSessionRequestSchema>

export const StopJobRunRequestSchema = Type.Object({}, { ref: 'StopJobRunRequest' })

export type StopJobRunRequest = Static<typeof StopJobRunRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 200,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagMapSchema,
      Type.Any({ description: 'One or more tags to be assigned to the resource.' }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({}, { ref: 'UntagResourceRequest' })

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateDatasetRequestSchema = Type.Object(
  {
    Format: Type.Optional(
      Type.Intersect([
        InputFormatSchema,
        Type.Any({
          description:
            'The file format of a dataset that is created from an Amazon S3 file or folder.',
        }),
      ]),
    ),
    FormatOptions: Type.Optional(FormatOptionsSchema),
    Input: InputSchema,
    PathOptions: Type.Optional(
      Type.Intersect([
        PathOptionsSchema,
        Type.Any({
          description:
            'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateDatasetRequest' },
)

export type UpdateDatasetRequest = Static<typeof UpdateDatasetRequestSchema>

export const UpdateProfileJobRequestSchema = Type.Object(
  {
    Configuration: Type.Optional(
      Type.Intersect([
        ProfileConfigurationSchema,
        Type.Any({
          description:
            'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
        }),
      ]),
    ),
    EncryptionKeyArn: Type.Optional(
      Type.Intersect([
        EncryptionKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
        }),
      ]),
    ),
    EncryptionMode: Type.Optional(
      Type.Intersect([
        EncryptionModeSchema,
        Type.Any({
          description:
            '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        }),
      ]),
    ),
    LogSubscription: Type.Optional(
      Type.Intersect([
        LogSubscriptionSchema,
        Type.Any({
          description:
            'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        MaxCapacitySchema,
        Type.Any({
          description:
            'The maximum number of compute nodes that DataBrew can use when the job processes data.',
        }),
      ]),
    ),
    MaxRetries: Type.Optional(
      Type.Intersect([
        MaxRetriesSchema,
        Type.Any({
          description: 'The maximum number of times to retry the job after a job run fails.',
        }),
      ]),
    ),
    OutputLocation: S3LocationSchema,
    ValidationConfigurations: Type.Optional(
      Type.Intersect([
        ValidationConfigurationListSchema,
        Type.Any({
          description: 'List of validation configurations that are applied to the profile job.',
        }),
      ]),
    ),
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
      }),
    ]),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        }),
      ]),
    ),
    JobSample: Type.Optional(
      Type.Intersect([
        JobSampleSchema,
        Type.Any({
          description:
            'Sample configuration for Profile Jobs only. Determines the number of rows on which the Profile job will be executed. If a JobSample value is not provided for profile jobs, the default value will be used. The default value is CUSTOM_ROWS for the mode parameter and 20000 for the size parameter.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateProfileJobRequest' },
)

export type UpdateProfileJobRequest = Static<typeof UpdateProfileJobRequestSchema>

export const UpdateProjectRequestSchema = Type.Object(
  {
    Sample: Type.Optional(SampleSchema),
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the IAM role to be assumed for this request.',
      }),
    ]),
  },
  { ref: 'UpdateProjectRequest' },
)

export type UpdateProjectRequest = Static<typeof UpdateProjectRequestSchema>

export const UpdateRecipeJobRequestSchema = Type.Object(
  {
    EncryptionKeyArn: Type.Optional(
      Type.Intersect([
        EncryptionKeyArnSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
        }),
      ]),
    ),
    EncryptionMode: Type.Optional(
      Type.Intersect([
        EncryptionModeSchema,
        Type.Any({
          description:
            '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        }),
      ]),
    ),
    LogSubscription: Type.Optional(
      Type.Intersect([
        LogSubscriptionSchema,
        Type.Any({
          description:
            'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        }),
      ]),
    ),
    MaxCapacity: Type.Optional(
      Type.Intersect([
        MaxCapacitySchema,
        Type.Any({
          description:
            'The maximum number of nodes that DataBrew can consume when the job processes data.',
        }),
      ]),
    ),
    MaxRetries: Type.Optional(
      Type.Intersect([
        MaxRetriesSchema,
        Type.Any({
          description: 'The maximum number of times to retry the job after a job run fails.',
        }),
      ]),
    ),
    Outputs: Type.Optional(
      Type.Intersect([
        OutputListSchema,
        Type.Any({
          description: 'One or more artifacts that represent the output from running the job. ',
        }),
      ]),
    ),
    DataCatalogOutputs: Type.Optional(
      Type.Intersect([
        DataCatalogOutputListSchema,
        Type.Any({
          description:
            'One or more artifacts that represent the Glue Data Catalog output from running the job.',
        }),
      ]),
    ),
    DatabaseOutputs: Type.Optional(
      Type.Intersect([
        DatabaseOutputListSchema,
        Type.Any({
          description:
            'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
        }),
      ]),
    ),
    RoleArn: Type.Intersect([
      ArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
      }),
    ]),
    Timeout: Type.Optional(
      Type.Intersect([
        TimeoutSchema,
        Type.Any({
          description:
            "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        }),
      ]),
    ),
  },
  { ref: 'UpdateRecipeJobRequest' },
)

export type UpdateRecipeJobRequest = Static<typeof UpdateRecipeJobRequestSchema>

export const UpdateRecipeRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        RecipeDescriptionSchema,
        Type.Any({ description: 'A description of the recipe.' }),
      ]),
    ),
    Steps: Type.Optional(
      Type.Intersect([
        RecipeStepListSchema,
        Type.Any({
          description:
            'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRecipeRequest' },
)

export type UpdateRecipeRequest = Static<typeof UpdateRecipeRequestSchema>

export const UpdateRulesetRequestSchema = Type.Object(
  {
    Description: Type.Optional(
      Type.Intersect([
        RulesetDescriptionSchema,
        Type.Any({ description: 'The description of the ruleset.' }),
      ]),
    ),
    Rules: Type.Intersect([
      RuleListSchema,
      Type.Any({
        description:
          'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
      }),
    ]),
  },
  { ref: 'UpdateRulesetRequest' },
)

export type UpdateRulesetRequest = Static<typeof UpdateRulesetRequestSchema>

export const UpdateScheduleRequestSchema = Type.Object(
  {
    JobNames: Type.Optional(
      Type.Intersect([
        JobNameListSchema,
        Type.Any({
          description: 'The name or names of one or more jobs to be run for this schedule.',
        }),
      ]),
    ),
    CronExpression: Type.Intersect([
      CronExpressionSchema,
      Type.Any({
        description:
          'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
      }),
    ]),
  },
  { ref: 'UpdateScheduleRequest' },
)

export type UpdateScheduleRequest = Static<typeof UpdateScheduleRequestSchema>

export const ValueReferenceSchema = Type.String({
  ref: 'ValueReference',
  pattern: '^:[A-Za-z0-9_]+$',
  minLength: 2,
  maxLength: 128,
})

export type ValueReference = Static<typeof ValueReferenceSchema>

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
