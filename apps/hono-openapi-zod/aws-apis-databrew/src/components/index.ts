import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const RecipeNameSchema = z.string().min(1).max(255).meta({ ref: 'RecipeName' })

export type RecipeName = z.infer<typeof RecipeNameSchema>

export const ErrorCodeSchema = z
  .string()
  .regex(/^[1-5][0-9][0-9]$/)
  .meta({ ref: 'ErrorCode' })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const RecipeErrorMessageSchema = z.string().meta({ ref: 'RecipeErrorMessage' })

export type RecipeErrorMessage = z.infer<typeof RecipeErrorMessageSchema>

export const RecipeVersionSchema = z.string().min(1).max(16).meta({ ref: 'RecipeVersion' })

export type RecipeVersion = z.infer<typeof RecipeVersionSchema>

export const RecipeVersionErrorDetailSchema = z
  .object({
    ErrorCode: z
      .intersection(
        ErrorCodeSchema,
        z.any().meta({ description: 'The HTTP status code for the error.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        RecipeErrorMessageSchema,
        z.any().meta({ description: 'The text of the error message.' }),
      )
      .exactOptional(),
    RecipeVersion: z
      .intersection(
        RecipeVersionSchema,
        z
          .any()
          .meta({
            description: 'The identifier for the recipe version associated with this error.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents any errors encountered when attempting to delete multiple recipe versions.',
  })
  .meta({ ref: 'RecipeVersionErrorDetail' })

export type RecipeVersionErrorDetail = z.infer<typeof RecipeVersionErrorDetailSchema>

export const RecipeErrorListSchema = z
  .array(RecipeVersionErrorDetailSchema)
  .meta({ ref: 'RecipeErrorList' })

export type RecipeErrorList = z.infer<typeof RecipeErrorListSchema>

export const BatchDeleteRecipeVersionResponseSchema = z
  .object({
    Name: z.intersection(
      RecipeNameSchema,
      z.any().meta({ description: 'The name of the recipe that was modified.' }),
    ),
    Errors: z
      .intersection(
        RecipeErrorListSchema,
        z
          .any()
          .meta({
            description:
              'Errors, if any, that occurred while attempting to delete the recipe versions.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'BatchDeleteRecipeVersionResponse' })

export type BatchDeleteRecipeVersionResponse = z.infer<
  typeof BatchDeleteRecipeVersionResponseSchema
>

export const ConflictExceptionSchema = z.any().meta({ ref: 'ConflictException' })

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = z.any().meta({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = z.any().meta({ ref: 'ValidationException' })

export type ValidationException = z.infer<typeof ValidationExceptionSchema>

export const DatasetNameSchema = z.string().min(1).max(255).meta({ ref: 'DatasetName' })

export type DatasetName = z.infer<typeof DatasetNameSchema>

export const CreateDatasetResponseSchema = z
  .object({
    Name: z.intersection(
      DatasetNameSchema,
      z.any().meta({ description: 'The name of the dataset that you created.' }),
    ),
  })
  .meta({ ref: 'CreateDatasetResponse' })

export type CreateDatasetResponse = z.infer<typeof CreateDatasetResponseSchema>

export const MultiLineSchema = z.boolean().meta({ ref: 'MultiLine' })

export type MultiLine = z.infer<typeof MultiLineSchema>

export const JsonOptionsSchema = z
  .object({
    MultiLine: z
      .intersection(
        MultiLineSchema,
        z
          .any()
          .meta({
            description:
              'A value that specifies whether JSON input contains embedded new line characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents the JSON-specific options that define how input is to be interpreted by Glue DataBrew.',
  })
  .meta({ ref: 'JsonOptions' })

export type JsonOptions = z.infer<typeof JsonOptionsSchema>

export const SheetNameSchema = z.string().min(1).max(31).meta({ ref: 'SheetName' })

export type SheetName = z.infer<typeof SheetNameSchema>

export const SheetNameListSchema = z.array(SheetNameSchema).length(1).meta({ ref: 'SheetNameList' })

export type SheetNameList = z.infer<typeof SheetNameListSchema>

export const SheetIndexSchema = z.int().min(0).max(200).meta({ ref: 'SheetIndex' })

export type SheetIndex = z.infer<typeof SheetIndexSchema>

export const SheetIndexListSchema = z
  .array(SheetIndexSchema)
  .length(1)
  .meta({ ref: 'SheetIndexList' })

export type SheetIndexList = z.infer<typeof SheetIndexListSchema>

export const HeaderRowSchema = z.boolean().meta({ ref: 'HeaderRow' })

export type HeaderRow = z.infer<typeof HeaderRowSchema>

export const ExcelOptionsSchema = z
  .object({
    SheetNames: z
      .intersection(
        SheetNameListSchema,
        z
          .any()
          .meta({
            description:
              'One or more named sheets in the Excel file that will be included in the dataset.',
          }),
      )
      .exactOptional(),
    SheetIndexes: z
      .intersection(
        SheetIndexListSchema,
        z
          .any()
          .meta({
            description:
              'One or more sheet numbers in the Excel file that will be included in the dataset.',
          }),
      )
      .exactOptional(),
    HeaderRow: z
      .intersection(
        HeaderRowSchema,
        z
          .any()
          .meta({
            description:
              'A variable that specifies whether the first row in the file is parsed as the header. If this value is false, column names are auto-generated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a set of options that define how DataBrew will interpret a Microsoft Excel file when creating a dataset from that file.',
  })
  .meta({ ref: 'ExcelOptions' })

export type ExcelOptions = z.infer<typeof ExcelOptionsSchema>

export const DelimiterSchema = z.string().length(1).meta({ ref: 'Delimiter' })

export type Delimiter = z.infer<typeof DelimiterSchema>

export const CsvOptionsSchema = z
  .object({
    Delimiter: z
      .intersection(
        DelimiterSchema,
        z
          .any()
          .meta({
            description:
              'A single character that specifies the delimiter being used in the CSV file.',
          }),
      )
      .exactOptional(),
    HeaderRow: z
      .intersection(
        HeaderRowSchema,
        z
          .any()
          .meta({
            description:
              'A variable that specifies whether the first row in the file is parsed as the header. If this value is false, column names are auto-generated.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a set of options that define how DataBrew will read a comma-separated value (CSV) file when creating a dataset from that file.',
  })
  .meta({ ref: 'CsvOptions' })

export type CsvOptions = z.infer<typeof CsvOptionsSchema>

export const BucketSchema = z.string().min(3).max(63).meta({ ref: 'Bucket' })

export type Bucket = z.infer<typeof BucketSchema>

export const KeySchema = z.string().min(1).max(1280).meta({ ref: 'Key' })

export type Key = z.infer<typeof KeySchema>

export const BucketOwnerSchema = z
  .string()
  .regex(/^[0-9]{12}$/)
  .length(12)
  .meta({ ref: 'BucketOwner' })

export type BucketOwner = z.infer<typeof BucketOwnerSchema>

export const S3LocationSchema = z
  .object({
    Bucket: z.intersection(
      BucketSchema,
      z.any().meta({ description: 'The Amazon S3 bucket name.' }),
    ),
    Key: z
      .intersection(
        KeySchema,
        z.any().meta({ description: 'The unique name of the object in the bucket.' }),
      )
      .exactOptional(),
    BucketOwner: z
      .intersection(
        BucketOwnerSchema,
        z.any().meta({ description: 'The Amazon Web Services account ID of the bucket owner.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
  })
  .meta({ ref: 'S3Location' })

export type S3Location = z.infer<typeof S3LocationSchema>

export const CatalogIdSchema = z.string().min(1).max(255).meta({ ref: 'CatalogId' })

export type CatalogId = z.infer<typeof CatalogIdSchema>

export const DatabaseNameSchema = z.string().min(1).max(255).meta({ ref: 'DatabaseName' })

export type DatabaseName = z.infer<typeof DatabaseNameSchema>

export const TableNameSchema = z.string().min(1).max(255).meta({ ref: 'TableName' })

export type TableName = z.infer<typeof TableNameSchema>

export const DataCatalogInputDefinitionSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the Amazon Web Services account that holds the Data Catalog that stores the data.',
          }),
      )
      .exactOptional(),
    DatabaseName: z.intersection(
      DatabaseNameSchema,
      z.any().meta({ description: 'The name of a database in the Data Catalog.' }),
    ),
    TableName: z.intersection(
      TableNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of a database table in the Data Catalog. This table corresponds to a DataBrew dataset.',
        }),
    ),
    TempDirectory: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description:
              'Represents an Amazon location where DataBrew can store intermediate results.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents how metadata stored in the Glue Data Catalog is defined in a DataBrew dataset. ',
  })
  .meta({ ref: 'DataCatalogInputDefinition' })

export type DataCatalogInputDefinition = z.infer<typeof DataCatalogInputDefinitionSchema>

export const GlueConnectionNameSchema = z
  .string()
  .min(1)
  .max(255)
  .meta({ ref: 'GlueConnectionName' })

export type GlueConnectionName = z.infer<typeof GlueConnectionNameSchema>

export const DatabaseTableNameSchema = z.string().min(1).max(255).meta({ ref: 'DatabaseTableName' })

export type DatabaseTableName = z.infer<typeof DatabaseTableNameSchema>

export const QueryStringSchema = z.string().min(1).max(10000).meta({ ref: 'QueryString' })

export type QueryString = z.infer<typeof QueryStringSchema>

export const DatabaseInputDefinitionSchema = z
  .object({
    GlueConnectionName: z.intersection(
      GlueConnectionNameSchema,
      z
        .any()
        .meta({
          description:
            'The Glue Connection that stores the connection information for the target database.',
        }),
    ),
    DatabaseTableName: z
      .intersection(
        DatabaseTableNameSchema,
        z.any().meta({ description: 'The table within the target database.' }),
      )
      .exactOptional(),
    TempDirectory: S3LocationSchema.exactOptional(),
    QueryString: z
      .intersection(
        QueryStringSchema,
        z
          .any()
          .meta({
            description:
              'Custom SQL to run against the provided Glue connection. This SQL will be used as the input for DataBrew projects and jobs.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Connection information for dataset input files stored in a database.' })
  .meta({ ref: 'DatabaseInputDefinition' })

export type DatabaseInputDefinition = z.infer<typeof DatabaseInputDefinitionSchema>

export const ArnSchema = z.string().min(20).max(2048).meta({ ref: 'Arn' })

export type Arn = z.infer<typeof ArnSchema>

export const MetadataSchema = z
  .object({
    SourceArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) associated with the dataset. Currently, DataBrew only supports ARNs from Amazon AppFlow.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains additional resource information needed for specific datasets.' })
  .meta({ ref: 'Metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const ExpressionSchema = z
  .string()
  .regex(/^[<>0-9A-Za-z_.,:)(!= ]+$/)
  .min(4)
  .max(1024)
  .meta({ ref: 'Expression' })

export type Expression = z.infer<typeof ExpressionSchema>

export const ConditionValueSchema = z.string().max(1024).meta({ ref: 'ConditionValue' })

export type ConditionValue = z.infer<typeof ConditionValueSchema>

export const ValuesMapSchema = z.record(z.string(), ConditionValueSchema).meta({ ref: 'ValuesMap' })

export type ValuesMap = z.infer<typeof ValuesMapSchema>

export const FilterExpressionSchema = z
  .object({
    Expression: z.intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The expression which includes condition names followed by substitution variables, possibly grouped and combined with other conditions. For example, "(starts_with :prefix1 or starts_with :prefix2) and (ends_with :suffix1 or ends_with :suffix2)". Substitution variables should start with \':\' symbol.',
        }),
    ),
    ValuesMap: z.intersection(
      ValuesMapSchema,
      z
        .any()
        .meta({
          description:
            'The map of substitution variable names to their values used in this filter expression.',
        }),
    ),
  })
  .meta({
    description:
      'Represents a structure for defining parameter conditions. Supported conditions are described here: <a href="https://docs.aws.amazon.com/databrew/latest/dg/datasets.multiple-files.html#conditions.for.dynamic.datasets">Supported conditions for dynamic datasets</a> in the <i>Glue DataBrew Developer Guide</i>.',
  })
  .meta({ ref: 'FilterExpression' })

export type FilterExpression = z.infer<typeof FilterExpressionSchema>

export const MaxFilesSchema = z.int().min(1).meta({ ref: 'MaxFiles' })

export type MaxFiles = z.infer<typeof MaxFilesSchema>

export const OrderedBySchema = z.literal('LAST_MODIFIED_DATE').meta({ ref: 'OrderedBy' })

export type OrderedBy = z.infer<typeof OrderedBySchema>

export const OrderSchema = z.enum(['DESCENDING', 'ASCENDING']).meta({ ref: 'Order' })

export type Order = z.infer<typeof OrderSchema>

export const FilesLimitSchema = z
  .object({
    MaxFiles: z.intersection(
      MaxFilesSchema,
      z.any().meta({ description: 'The number of Amazon S3 files to select.' }),
    ),
    OrderedBy: z
      .intersection(
        OrderedBySchema,
        z
          .any()
          .meta({
            description:
              "A criteria to use for Amazon S3 files sorting before their selection. By default uses LAST_MODIFIED_DATE as a sorting criteria. Currently it's the only allowed value.",
          }),
      )
      .exactOptional(),
    Order: z
      .intersection(
        OrderSchema,
        z
          .any()
          .meta({
            description:
              'A criteria to use for Amazon S3 files sorting before their selection. By default uses DESCENDING order, i.e. most recent files are selected first. Another possible value is ASCENDING.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a limit imposed on number of Amazon S3 files that should be selected for a dataset from a connected Amazon S3 path.',
  })
  .meta({ ref: 'FilesLimit' })

export type FilesLimit = z.infer<typeof FilesLimitSchema>

export const PathParameterNameSchema = z.string().min(1).max(255).meta({ ref: 'PathParameterName' })

export type PathParameterName = z.infer<typeof PathParameterNameSchema>

export const ParameterTypeSchema = z
  .enum(['Datetime', 'Number', 'String'])
  .meta({ ref: 'ParameterType' })

export type ParameterType = z.infer<typeof ParameterTypeSchema>

export const DatetimeFormatSchema = z.string().min(2).max(100).meta({ ref: 'DatetimeFormat' })

export type DatetimeFormat = z.infer<typeof DatetimeFormatSchema>

export const TimezoneOffsetSchema = z
  .string()
  .regex(/^(Z|[-+](\d|\d{2}|\d{2}:?\d{2}))$/)
  .min(1)
  .max(6)
  .meta({ ref: 'TimezoneOffset' })

export type TimezoneOffset = z.infer<typeof TimezoneOffsetSchema>

export const LocaleCodeSchema = z
  .string()
  .regex(/^[A-Za-z0-9_\.#@\-]+$/)
  .min(2)
  .max(100)
  .meta({ ref: 'LocaleCode' })

export type LocaleCode = z.infer<typeof LocaleCodeSchema>

export const DatetimeOptionsSchema = z
  .object({
    Format: z.intersection(
      DatetimeFormatSchema,
      z
        .any()
        .meta({
          description:
            'Required option, that defines the datetime format used for a date parameter in the Amazon S3 path. Should use only supported datetime specifiers and separation characters, all literal a-z or A-Z characters should be escaped with single quotes. E.g. "MM.dd.yyyy-\'at\'-HH:mm".',
        }),
    ),
    TimezoneOffset: z
      .intersection(
        TimezoneOffsetSchema,
        z
          .any()
          .meta({
            description:
              "Optional value for a timezone offset of the datetime parameter value in the Amazon S3 path. Shouldn't be used if Format for this parameter includes timezone fields. If no offset specified, UTC is assumed.",
          }),
      )
      .exactOptional(),
    LocaleCode: z
      .intersection(
        LocaleCodeSchema,
        z
          .any()
          .meta({
            description:
              'Optional value for a non-US locale code, needed for correct interpretation of some date formats.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents additional options for correct interpretation of datetime parameters used in the Amazon S3 path of a dataset.',
  })
  .meta({ ref: 'DatetimeOptions' })

export type DatetimeOptions = z.infer<typeof DatetimeOptionsSchema>

export const CreateColumnSchema = z.boolean().meta({ ref: 'CreateColumn' })

export type CreateColumn = z.infer<typeof CreateColumnSchema>

export const DatasetParameterSchema = z
  .object({
    Name: z.intersection(
      PathParameterNameSchema,
      z
        .any()
        .meta({
          description: "The name of the parameter that is used in the dataset's Amazon S3 path.",
        }),
    ),
    Type: z.intersection(
      ParameterTypeSchema,
      z
        .any()
        .meta({
          description:
            "The type of the dataset parameter, can be one of a 'String', 'Number' or 'Datetime'.",
        }),
    ),
    DatetimeOptions: z
      .intersection(
        DatetimeOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Additional parameter options such as a format and a timezone. Required for datetime parameters.',
          }),
      )
      .exactOptional(),
    CreateColumn: z
      .intersection(
        CreateColumnSchema,
        z
          .any()
          .meta({
            description:
              'Optional boolean value that defines whether the captured value of this parameter should be used to create a new column in a dataset.',
          }),
      )
      .exactOptional(),
    Filter: z
      .intersection(
        FilterExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The optional filter expression structure to apply additional matching criteria to the parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a dataset parameter that defines type and conditions for a parameter in the Amazon S3 path of the dataset.',
  })
  .meta({ ref: 'DatasetParameter' })

export type DatasetParameter = z.infer<typeof DatasetParameterSchema>

export const PathParametersMapSchema = z
  .record(z.string(), DatasetParameterSchema)
  .meta({
    description:
      'A structure that map names of parameters used in the Amazon S3 path of a dataset to their definitions. A definition includes parameter type and conditions.',
  })
  .meta({ ref: 'PathParametersMap' })

export type PathParametersMap = z.infer<typeof PathParametersMapSchema>

export const TagValueSchema = z.string().max(256).meta({ ref: 'TagValue' })

export type TagValue = z.infer<typeof TagValueSchema>

export const AccessDeniedExceptionSchema = z.any().meta({ ref: 'AccessDeniedException' })

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = z
  .any()
  .meta({ ref: 'ServiceQuotaExceededException' })

export type ServiceQuotaExceededException = z.infer<typeof ServiceQuotaExceededExceptionSchema>

export const JobNameSchema = z.string().min(1).max(240).meta({ ref: 'JobName' })

export type JobName = z.infer<typeof JobNameSchema>

export const CreateProfileJobResponseSchema = z
  .object({
    Name: z.intersection(
      JobNameSchema,
      z.any().meta({ description: 'The name of the job that was created.' }),
    ),
  })
  .meta({ ref: 'CreateProfileJobResponse' })

export type CreateProfileJobResponse = z.infer<typeof CreateProfileJobResponseSchema>

export const StatisticSchema = z
  .string()
  .regex(/^[A-Z\_]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'Statistic' })

export type Statistic = z.infer<typeof StatisticSchema>

export const StatisticListSchema = z.array(StatisticSchema).min(1).meta({ ref: 'StatisticList' })

export type StatisticList = z.infer<typeof StatisticListSchema>

export const ParameterValueSchema = z.string().min(1).max(32768).meta({ ref: 'ParameterValue' })

export type ParameterValue = z.infer<typeof ParameterValueSchema>

export const ParameterMapSchema = z
  .record(z.string(), ParameterValueSchema)
  .meta({ ref: 'ParameterMap' })

export type ParameterMap = z.infer<typeof ParameterMapSchema>

export const StatisticOverrideSchema = z
  .object({
    Statistic: z.intersection(
      StatisticSchema,
      z.any().meta({ description: 'The name of an evaluation' }),
    ),
    Parameters: z.intersection(
      ParameterMapSchema,
      z.any().meta({ description: 'A map that includes overrides of an evaluation’s parameters.' }),
    ),
  })
  .meta({ description: 'Override of a particular evaluation for a profile job. ' })
  .meta({ ref: 'StatisticOverride' })

export type StatisticOverride = z.infer<typeof StatisticOverrideSchema>

export const StatisticOverrideListSchema = z
  .array(StatisticOverrideSchema)
  .min(1)
  .meta({ ref: 'StatisticOverrideList' })

export type StatisticOverrideList = z.infer<typeof StatisticOverrideListSchema>

export const StatisticsConfigurationSchema = z
  .object({
    IncludedStatistics: z
      .intersection(
        StatisticListSchema,
        z
          .any()
          .meta({
            description:
              'List of included evaluations. When the list is undefined, all supported evaluations will be included.',
          }),
      )
      .exactOptional(),
    Overrides: z
      .intersection(
        StatisticOverrideListSchema,
        z.any().meta({ description: 'List of overrides for evaluations.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration of evaluations for a profile job. This configuration can be used to select evaluations and override the parameters of selected evaluations. ',
  })
  .meta({ ref: 'StatisticsConfiguration' })

export type StatisticsConfiguration = z.infer<typeof StatisticsConfigurationSchema>

export const ColumnNameSchema = z.string().min(1).max(255).meta({ ref: 'ColumnName' })

export type ColumnName = z.infer<typeof ColumnNameSchema>

export const ColumnSelectorSchema = z
  .object({
    Regex: z
      .intersection(
        ColumnNameSchema,
        z
          .any()
          .meta({ description: 'A regular expression for selecting a column from a dataset.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        ColumnNameSchema,
        z.any().meta({ description: 'The name of a column from a dataset.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Selector of a column from a dataset for profile job configuration. One selector includes either a column name or a regular expression.',
  })
  .meta({ ref: 'ColumnSelector' })

export type ColumnSelector = z.infer<typeof ColumnSelectorSchema>

export const ColumnSelectorListSchema = z
  .array(ColumnSelectorSchema)
  .min(1)
  .meta({ ref: 'ColumnSelectorList' })

export type ColumnSelectorList = z.infer<typeof ColumnSelectorListSchema>

export const ColumnStatisticsConfigurationSchema = z
  .object({
    Selectors: z
      .intersection(
        ColumnSelectorListSchema,
        z
          .any()
          .meta({
            description:
              'List of column selectors. Selectors can be used to select columns from the dataset. When selectors are undefined, configuration will be applied to all supported columns. ',
          }),
      )
      .exactOptional(),
    Statistics: z.intersection(
      StatisticsConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration for evaluations. Statistics can be used to select evaluations and override parameters of evaluations. ',
        }),
    ),
  })
  .meta({
    description:
      'Configuration for column evaluations for a profile job. ColumnStatisticsConfiguration can be used to select evaluations and override parameters of evaluations for particular columns. ',
  })
  .meta({ ref: 'ColumnStatisticsConfiguration' })

export type ColumnStatisticsConfiguration = z.infer<typeof ColumnStatisticsConfigurationSchema>

export const ColumnStatisticsConfigurationListSchema = z
  .array(ColumnStatisticsConfigurationSchema)
  .min(1)
  .meta({ ref: 'ColumnStatisticsConfigurationList' })

export type ColumnStatisticsConfigurationList = z.infer<
  typeof ColumnStatisticsConfigurationListSchema
>

export const EntityTypeSchema = z
  .string()
  .regex(/^[A-Z_][A-Z\\d_]*$/)
  .min(1)
  .max(128)
  .meta({ ref: 'EntityType' })

export type EntityType = z.infer<typeof EntityTypeSchema>

export const EntityTypeListSchema = z.array(EntityTypeSchema).min(1).meta({ ref: 'EntityTypeList' })

export type EntityTypeList = z.infer<typeof EntityTypeListSchema>

export const AllowedStatisticsSchema = z
  .object({
    Statistics: z.intersection(
      StatisticListSchema,
      z
        .any()
        .meta({
          description:
            'One or more column statistics to allow for columns that contain detected entities.',
        }),
    ),
  })
  .meta({
    description:
      'Configuration of statistics that are allowed to be run on columns that contain detected entities. When undefined, no statistics will be computed on columns that contain detected entities.',
  })
  .meta({ ref: 'AllowedStatistics' })

export type AllowedStatistics = z.infer<typeof AllowedStatisticsSchema>

export const AllowedStatisticListSchema = z
  .array(AllowedStatisticsSchema)
  .min(1)
  .meta({ ref: 'AllowedStatisticList' })

export type AllowedStatisticList = z.infer<typeof AllowedStatisticListSchema>

export const EntityDetectorConfigurationSchema = z
  .object({
    EntityTypes: z.intersection(
      EntityTypeListSchema,
      z
        .any()
        .meta({
          description:
            '<p>Entity types to detect. Can be any of the following:</p> <ul> <li> <p>USA_SSN</p> </li> <li> <p>EMAIL</p> </li> <li> <p>USA_ITIN</p> </li> <li> <p>USA_PASSPORT_NUMBER</p> </li> <li> <p>PHONE_NUMBER</p> </li> <li> <p>USA_DRIVING_LICENSE</p> </li> <li> <p>BANK_ACCOUNT</p> </li> <li> <p>CREDIT_CARD</p> </li> <li> <p>IP_ADDRESS</p> </li> <li> <p>MAC_ADDRESS</p> </li> <li> <p>USA_DEA_NUMBER</p> </li> <li> <p>USA_HCPCS_CODE</p> </li> <li> <p>USA_NATIONAL_PROVIDER_IDENTIFIER</p> </li> <li> <p>USA_NATIONAL_DRUG_CODE</p> </li> <li> <p>USA_HEALTH_INSURANCE_CLAIM_NUMBER</p> </li> <li> <p>USA_MEDICARE_BENEFICIARY_IDENTIFIER</p> </li> <li> <p>USA_CPT_CODE</p> </li> <li> <p>PERSON_NAME</p> </li> <li> <p>DATE</p> </li> </ul> <p>The Entity type group USA_ALL is also supported, and includes all of the above entity types except PERSON_NAME and DATE.</p>',
        }),
    ),
    AllowedStatistics: z
      .intersection(
        AllowedStatisticListSchema,
        z
          .any()
          .meta({
            description:
              'Configuration of statistics that are allowed to be run on columns that contain detected entities. When undefined, no statistics will be computed on columns that contain detected entities.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
  })
  .meta({ ref: 'EntityDetectorConfiguration' })

export type EntityDetectorConfiguration = z.infer<typeof EntityDetectorConfigurationSchema>

export const ValidationModeSchema = z.literal('CHECK_ALL').meta({ ref: 'ValidationMode' })

export type ValidationMode = z.infer<typeof ValidationModeSchema>

export const ValidationConfigurationSchema = z
  .object({
    RulesetArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) for the ruleset to be validated in the profile job. The TargetArn of the selected ruleset should be the same as the Amazon Resource Name (ARN) of the dataset that is associated with the profile job.',
        }),
    ),
    ValidationMode: z
      .intersection(
        ValidationModeSchema,
        z
          .any()
          .meta({
            description:
              'Mode of data quality validation. Default mode is “CHECK_ALL” which verifies all rules defined in the selected ruleset.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for data quality validation. Used to select the Rulesets and Validation Mode to be used in the profile job. When ValidationConfiguration is null, the profile job will run without data quality validation.',
  })
  .meta({ ref: 'ValidationConfiguration' })

export type ValidationConfiguration = z.infer<typeof ValidationConfigurationSchema>

export const SampleModeSchema = z.enum(['FULL_DATASET', 'CUSTOM_ROWS']).meta({ ref: 'SampleMode' })

export type SampleMode = z.infer<typeof SampleModeSchema>

export const JobSizeSchema = z.int().meta({ ref: 'JobSize' })

export type JobSize = z.infer<typeof JobSizeSchema>

export const ProjectNameSchema = z.string().min(1).max(255).meta({ ref: 'ProjectName' })

export type ProjectName = z.infer<typeof ProjectNameSchema>

export const CreateProjectResponseSchema = z
  .object({
    Name: z.intersection(
      ProjectNameSchema,
      z.any().meta({ description: 'The name of the project that you created.' }),
    ),
  })
  .meta({ ref: 'CreateProjectResponse' })

export type CreateProjectResponse = z.infer<typeof CreateProjectResponseSchema>

export const SampleSizeSchema = z.int().min(1).max(5000).meta({ ref: 'SampleSize' })

export type SampleSize = z.infer<typeof SampleSizeSchema>

export const SampleTypeSchema = z.enum(['FIRST_N', 'LAST_N', 'RANDOM']).meta({ ref: 'SampleType' })

export type SampleType = z.infer<typeof SampleTypeSchema>

export const InternalServerExceptionSchema = z.any().meta({ ref: 'InternalServerException' })

export type InternalServerException = z.infer<typeof InternalServerExceptionSchema>

export const CreateRecipeResponseSchema = z
  .object({
    Name: z.intersection(
      RecipeNameSchema,
      z.any().meta({ description: 'The name of the recipe that you created.' }),
    ),
  })
  .meta({ ref: 'CreateRecipeResponse' })

export type CreateRecipeResponse = z.infer<typeof CreateRecipeResponseSchema>

export const OperationSchema = z
  .string()
  .regex(/^[A-Z\_]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'Operation' })

export type Operation = z.infer<typeof OperationSchema>

export const RecipeActionSchema = z
  .object({
    Operation: z.intersection(
      OperationSchema,
      z
        .any()
        .meta({
          description: 'The name of a valid DataBrew transformation to be performed on the data.',
        }),
    ),
    Parameters: z
      .intersection(
        ParameterMapSchema,
        z.any().meta({ description: 'Contextual parameters for the transformation.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a transformation and associated parameters that are used to apply a change to a DataBrew dataset. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions-reference.html">Recipe actions reference</a>.',
  })
  .meta({ ref: 'RecipeAction' })

export type RecipeAction = z.infer<typeof RecipeActionSchema>

export const ConditionSchema = z
  .string()
  .regex(/^[A-Z\_]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'Condition' })

export type Condition = z.infer<typeof ConditionSchema>

export const TargetColumnSchema = z.string().min(1).max(1024).meta({ ref: 'TargetColumn' })

export type TargetColumn = z.infer<typeof TargetColumnSchema>

export const ConditionExpressionSchema = z
  .object({
    Condition: z.intersection(
      ConditionSchema,
      z
        .any()
        .meta({
          description:
            'A specific condition to apply to a recipe action. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/recipes.html#recipes.structure">Recipe structure</a> in the <i>Glue DataBrew Developer Guide</i>.',
        }),
    ),
    Value: z
      .intersection(
        ConditionValueSchema,
        z
          .any()
          .meta({
            description:
              'A value that the condition must evaluate to for the condition to succeed.',
          }),
      )
      .exactOptional(),
    TargetColumn: z.intersection(
      TargetColumnSchema,
      z.any().meta({ description: 'A column to apply this condition to.' }),
    ),
  })
  .meta({
    description:
      '<p>Represents an individual condition that evaluates to true or false.</p> <p>Conditions are used with recipe actions. The action is only performed for column values where the condition evaluates to true.</p> <p>If a recipe requires more than one condition, then the recipe must specify multiple <code>ConditionExpression</code> elements. Each condition is applied to the rows in a dataset first, before the recipe action is performed.</p>',
  })
  .meta({ ref: 'ConditionExpression' })

export type ConditionExpression = z.infer<typeof ConditionExpressionSchema>

export const ConditionExpressionListSchema = z
  .array(ConditionExpressionSchema)
  .meta({ ref: 'ConditionExpressionList' })

export type ConditionExpressionList = z.infer<typeof ConditionExpressionListSchema>

export const RecipeStepSchema = z
  .object({
    Action: z.intersection(
      RecipeActionSchema,
      z.any().meta({ description: 'The particular action to be performed in the recipe step.' }),
    ),
    ConditionExpressions: z
      .intersection(
        ConditionExpressionListSchema,
        z
          .any()
          .meta({
            description:
              '<p>One or more conditions that must be met for the recipe step to succeed.</p> <note> <p>All of the conditions in the array must be met. In other words, all of the conditions must be combined using a logical AND operation.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a single step from a DataBrew recipe to be performed.' })
  .meta({ ref: 'RecipeStep' })

export type RecipeStep = z.infer<typeof RecipeStepSchema>

export const CreateRecipeJobResponseSchema = z
  .object({
    Name: z.intersection(
      JobNameSchema,
      z.any().meta({ description: 'The name of the job that you created.' }),
    ),
  })
  .meta({ ref: 'CreateRecipeJobResponse' })

export type CreateRecipeJobResponse = z.infer<typeof CreateRecipeJobResponseSchema>

export const CompressionFormatSchema = z
  .enum(['GZIP', 'LZ4', 'SNAPPY', 'BZIP2', 'DEFLATE', 'LZO', 'BROTLI', 'ZSTD', 'ZLIB'])
  .meta({ ref: 'CompressionFormat' })

export type CompressionFormat = z.infer<typeof CompressionFormatSchema>

export const OutputFormatSchema = z
  .enum(['CSV', 'JSON', 'PARQUET', 'GLUEPARQUET', 'AVRO', 'ORC', 'XML', 'TABLEAUHYPER'])
  .meta({ ref: 'OutputFormat' })

export type OutputFormat = z.infer<typeof OutputFormatSchema>

export const ColumnNameListSchema = z
  .array(ColumnNameSchema)
  .max(200)
  .meta({ ref: 'ColumnNameList' })

export type ColumnNameList = z.infer<typeof ColumnNameListSchema>

export const OverwriteOutputSchema = z.boolean().meta({ ref: 'OverwriteOutput' })

export type OverwriteOutput = z.infer<typeof OverwriteOutputSchema>

export const CsvOutputOptionsSchema = z
  .object({
    Delimiter: z
      .intersection(
        DelimiterSchema,
        z
          .any()
          .meta({
            description:
              'A single character that specifies the delimiter used to create CSV job output.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a set of options that define how DataBrew will write a comma-separated value (CSV) file.',
  })
  .meta({ ref: 'CsvOutputOptions' })

export type CsvOutputOptions = z.infer<typeof CsvOutputOptionsSchema>

export const OutputFormatOptionsSchema = z
  .object({
    Csv: z
      .intersection(
        CsvOutputOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Represents a set of options that define the structure of comma-separated value (CSV) job output.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a set of options that define the structure of comma-separated (CSV) job output.',
  })
  .meta({ ref: 'OutputFormatOptions' })

export type OutputFormatOptions = z.infer<typeof OutputFormatOptionsSchema>

export const MaxOutputFilesSchema = z.int().min(1).max(999).meta({ ref: 'MaxOutputFiles' })

export type MaxOutputFiles = z.infer<typeof MaxOutputFilesSchema>

export const OutputSchema = z
  .object({
    CompressionFormat: z
      .intersection(
        CompressionFormatSchema,
        z
          .any()
          .meta({
            description: 'The compression algorithm used to compress the output text of the job.',
          }),
      )
      .exactOptional(),
    Format: z
      .intersection(
        OutputFormatSchema,
        z.any().meta({ description: 'The data format of the output of the job.' }),
      )
      .exactOptional(),
    PartitionColumns: z
      .intersection(
        ColumnNameListSchema,
        z
          .any()
          .meta({
            description: 'The names of one or more partition columns for the output of the job.',
          }),
      )
      .exactOptional(),
    Location: z.intersection(
      S3LocationSchema,
      z.any().meta({ description: 'The location in Amazon S3 where the job writes its output.' }),
    ),
    Overwrite: z
      .intersection(
        OverwriteOutputSchema,
        z
          .any()
          .meta({
            description:
              'A value that, if true, means that any data in the location specified for output is overwritten with new output.',
          }),
      )
      .exactOptional(),
    FormatOptions: z
      .intersection(
        OutputFormatOptionsSchema,
        z
          .any()
          .meta({
            description: 'Represents options that define how DataBrew formats job output files.',
          }),
      )
      .exactOptional(),
    MaxOutputFiles: z
      .intersection(
        MaxOutputFilesSchema,
        z
          .any()
          .meta({
            description:
              'Maximum number of files to be generated by the job and written to the output folder. For output partitioned by column(s), the MaxOutputFiles value is the maximum number of files per partition.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents options that specify how and where in Amazon S3 DataBrew writes the output generated by recipe jobs or profile jobs.',
  })
  .meta({ ref: 'Output' })

export type Output = z.infer<typeof OutputSchema>

export const S3TableOutputOptionsSchema = z
  .object({
    Location: z.intersection(
      S3LocationSchema,
      z
        .any()
        .meta({
          description:
            'Represents an Amazon S3 location (bucket name and object key) where DataBrew can write output from a job.',
        }),
    ),
  })
  .meta({
    description:
      'Represents options that specify how and where DataBrew writes the Amazon S3 output generated by recipe jobs.',
  })
  .meta({ ref: 'S3TableOutputOptions' })

export type S3TableOutputOptions = z.infer<typeof S3TableOutputOptionsSchema>

export const DatabaseTableOutputOptionsSchema = z
  .object({
    TempDirectory: z
      .intersection(
        S3LocationSchema,
        z
          .any()
          .meta({
            description:
              'Represents an Amazon S3 location (bucket name and object key) where DataBrew can store intermediate results.',
          }),
      )
      .exactOptional(),
    TableName: z.intersection(
      DatabaseTableNameSchema,
      z
        .any()
        .meta({
          description: 'A prefix for the name of a table DataBrew will create in the database.',
        }),
    ),
  })
  .meta({
    description:
      'Represents options that specify how and where DataBrew writes the database output generated by recipe jobs.',
  })
  .meta({ ref: 'DatabaseTableOutputOptions' })

export type DatabaseTableOutputOptions = z.infer<typeof DatabaseTableOutputOptionsSchema>

export const DataCatalogOutputSchema = z
  .object({
    CatalogId: z
      .intersection(
        CatalogIdSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the Amazon Web Services account that holds the Data Catalog that stores the data.',
          }),
      )
      .exactOptional(),
    DatabaseName: z.intersection(
      DatabaseNameSchema,
      z.any().meta({ description: 'The name of a database in the Data Catalog.' }),
    ),
    TableName: z.intersection(
      TableNameSchema,
      z.any().meta({ description: 'The name of a table in the Data Catalog.' }),
    ),
    S3Options: z
      .intersection(
        S3TableOutputOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Represents options that specify how and where DataBrew writes the Amazon S3 output generated by recipe jobs.',
          }),
      )
      .exactOptional(),
    DatabaseOptions: z
      .intersection(
        DatabaseTableOutputOptionsSchema,
        z
          .any()
          .meta({
            description:
              'Represents options that specify how and where DataBrew writes the database output generated by recipe jobs.',
          }),
      )
      .exactOptional(),
    Overwrite: z
      .intersection(
        OverwriteOutputSchema,
        z
          .any()
          .meta({
            description:
              'A value that, if true, means that any data in the location specified for output is overwritten with new output. Not supported with DatabaseOptions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents options that specify how and where in the Glue Data Catalog DataBrew writes the output generated by recipe jobs.',
  })
  .meta({ ref: 'DataCatalogOutput' })

export type DataCatalogOutput = z.infer<typeof DataCatalogOutputSchema>

export const DatabaseOutputModeSchema = z.literal('NEW_TABLE').meta({ ref: 'DatabaseOutputMode' })

export type DatabaseOutputMode = z.infer<typeof DatabaseOutputModeSchema>

export const DatabaseOutputSchema = z
  .object({
    GlueConnectionName: z.intersection(
      GlueConnectionNameSchema,
      z
        .any()
        .meta({
          description:
            'The Glue connection that stores the connection information for the target database.',
        }),
    ),
    DatabaseOptions: z.intersection(
      DatabaseTableOutputOptionsSchema,
      z
        .any()
        .meta({
          description:
            'Represents options that specify how and where DataBrew writes the database output generated by recipe jobs.',
        }),
    ),
    DatabaseOutputMode: z
      .intersection(
        DatabaseOutputModeSchema,
        z
          .any()
          .meta({
            description:
              'The output mode to write into the database. Currently supported option: NEW_TABLE.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a JDBC database output object which defines the output destination for a DataBrew recipe job to write into.',
  })
  .meta({ ref: 'DatabaseOutput' })

export type DatabaseOutput = z.infer<typeof DatabaseOutputSchema>

export const RulesetNameSchema = z.string().min(1).max(255).meta({ ref: 'RulesetName' })

export type RulesetName = z.infer<typeof RulesetNameSchema>

export const CreateRulesetResponseSchema = z
  .object({
    Name: z.intersection(
      RulesetNameSchema,
      z.any().meta({ description: 'The unique name of the created ruleset.' }),
    ),
  })
  .meta({ ref: 'CreateRulesetResponse' })

export type CreateRulesetResponse = z.infer<typeof CreateRulesetResponseSchema>

export const RuleNameSchema = z.string().min(1).max(128).meta({ ref: 'RuleName' })

export type RuleName = z.infer<typeof RuleNameSchema>

export const DisabledSchema = z.boolean().meta({ ref: 'Disabled' })

export type Disabled = z.infer<typeof DisabledSchema>

export const ThresholdValueSchema = z.number().min(0).meta({ ref: 'ThresholdValue' })

export type ThresholdValue = z.infer<typeof ThresholdValueSchema>

export const ThresholdTypeSchema = z
  .enum(['GREATER_THAN_OR_EQUAL', 'LESS_THAN_OR_EQUAL', 'GREATER_THAN', 'LESS_THAN'])
  .meta({ ref: 'ThresholdType' })

export type ThresholdType = z.infer<typeof ThresholdTypeSchema>

export const ThresholdUnitSchema = z.enum(['COUNT', 'PERCENTAGE']).meta({ ref: 'ThresholdUnit' })

export type ThresholdUnit = z.infer<typeof ThresholdUnitSchema>

export const ThresholdSchema = z
  .object({
    Value: z.intersection(
      ThresholdValueSchema,
      z.any().meta({ description: 'The value of a threshold.' }),
    ),
    Type: z
      .intersection(
        ThresholdTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of a threshold. Used for comparison of an actual count of rows that satisfy the rule to the threshold value.',
          }),
      )
      .exactOptional(),
    Unit: z
      .intersection(
        ThresholdUnitSchema,
        z
          .any()
          .meta({
            description:
              'Unit of threshold value. Can be either a COUNT or PERCENTAGE of the full sample size used for validation.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The threshold used with a non-aggregate check expression. The non-aggregate check expression will be applied to each row in a specific column. Then the threshold will be used to determine whether the validation succeeds.',
  })
  .meta({ ref: 'Threshold' })

export type Threshold = z.infer<typeof ThresholdSchema>

export const RuleSchema = z
  .object({
    Name: z.intersection(RuleNameSchema, z.any().meta({ description: 'The name of the rule.' })),
    Disabled: z
      .intersection(
        DisabledSchema,
        z
          .any()
          .meta({
            description:
              'A value that specifies whether the rule is disabled. Once a rule is disabled, a profile job will not validate it during a job run. Default value is false.',
          }),
      )
      .exactOptional(),
    CheckExpression: z.intersection(
      ExpressionSchema,
      z
        .any()
        .meta({
          description:
            "<p>The expression which includes column references, condition names followed by variable references, possibly grouped and combined with other conditions. For example, <code>(:col1 starts_with :prefix1 or :col1 starts_with :prefix2) and (:col1 ends_with :suffix1 or :col1 ends_with :suffix2)</code>. Column and value references are substitution variables that should start with the ':' symbol. Depending on the context, substitution variables' values can be either an actual value or a column name. These values are defined in the SubstitutionMap. If a CheckExpression starts with a column reference, then ColumnSelectors in the rule should be null. If ColumnSelectors has been defined, then there should be no column reference in the left side of a condition, for example, <code>is_between :val1 and :val2</code>.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-available-checks.html\">Available checks</a> </p>",
        }),
    ),
    SubstitutionMap: z
      .intersection(
        ValuesMapSchema,
        z
          .any()
          .meta({
            description:
              'The map of substitution variable names to their values used in a check expression. Variable names should start with a \':\' (colon). Variable values can either be actual values or column names. To differentiate between the two, column names should be enclosed in backticks, for example, <code>":col1": "`Column A`".</code> ',
          }),
      )
      .exactOptional(),
    Threshold: z
      .intersection(
        ThresholdSchema,
        z
          .any()
          .meta({
            description:
              'The threshold used with a non-aggregate check expression. Non-aggregate check expressions will be applied to each row in a specific column, and the threshold will be used to determine whether the validation succeeds.',
          }),
      )
      .exactOptional(),
    ColumnSelectors: z
      .intersection(
        ColumnSelectorListSchema,
        z
          .any()
          .meta({
            description:
              'List of column selectors. Selectors can be used to select columns using a name or regular expression from the dataset. Rule will be applied to selected columns.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a single data quality requirement that should be validated in the scope of this dataset.',
  })
  .meta({ ref: 'Rule' })

export type Rule = z.infer<typeof RuleSchema>

export const ScheduleNameSchema = z.string().min(1).max(255).meta({ ref: 'ScheduleName' })

export type ScheduleName = z.infer<typeof ScheduleNameSchema>

export const CreateScheduleResponseSchema = z
  .object({
    Name: z.intersection(
      ScheduleNameSchema,
      z.any().meta({ description: 'The name of the schedule that was created.' }),
    ),
  })
  .meta({ ref: 'CreateScheduleResponse' })

export type CreateScheduleResponse = z.infer<typeof CreateScheduleResponseSchema>

export const DeleteDatasetResponseSchema = z
  .object({
    Name: z.intersection(
      DatasetNameSchema,
      z.any().meta({ description: 'The name of the dataset that you deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteDatasetResponse' })

export type DeleteDatasetResponse = z.infer<typeof DeleteDatasetResponseSchema>

export const DeleteJobResponseSchema = z
  .object({
    Name: z.intersection(
      JobNameSchema,
      z.any().meta({ description: 'The name of the job that you deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteJobResponse' })

export type DeleteJobResponse = z.infer<typeof DeleteJobResponseSchema>

export const DeleteProjectResponseSchema = z
  .object({
    Name: z.intersection(
      ProjectNameSchema,
      z.any().meta({ description: 'The name of the project that you deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteProjectResponse' })

export type DeleteProjectResponse = z.infer<typeof DeleteProjectResponseSchema>

export const DeleteRecipeVersionResponseSchema = z
  .object({
    Name: z.intersection(
      RecipeNameSchema,
      z.any().meta({ description: 'The name of the recipe that was deleted.' }),
    ),
    RecipeVersion: z.intersection(
      RecipeVersionSchema,
      z.any().meta({ description: 'The version of the recipe that was deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteRecipeVersionResponse' })

export type DeleteRecipeVersionResponse = z.infer<typeof DeleteRecipeVersionResponseSchema>

export const DeleteRulesetResponseSchema = z
  .object({
    Name: z.intersection(
      RulesetNameSchema,
      z.any().meta({ description: 'The name of the deleted ruleset.' }),
    ),
  })
  .meta({ ref: 'DeleteRulesetResponse' })

export type DeleteRulesetResponse = z.infer<typeof DeleteRulesetResponseSchema>

export const DeleteScheduleResponseSchema = z
  .object({
    Name: z.intersection(
      ScheduleNameSchema,
      z.any().meta({ description: 'The name of the schedule that was deleted.' }),
    ),
  })
  .meta({ ref: 'DeleteScheduleResponse' })

export type DeleteScheduleResponse = z.infer<typeof DeleteScheduleResponseSchema>

export const CreatedBySchema = z.string().meta({ ref: 'CreatedBy' })

export type CreatedBy = z.infer<typeof CreatedBySchema>

export const DateSchema = z.iso.datetime({ offset: true }).meta({ ref: 'Date' })

export type Date = z.infer<typeof DateSchema>

export const InputFormatSchema = z
  .enum(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC'])
  .meta({ ref: 'InputFormat' })

export type InputFormat = z.infer<typeof InputFormatSchema>

export const FormatOptionsSchema = z
  .object({
    Json: z
      .intersection(
        JsonOptionsSchema,
        z
          .any()
          .meta({
            description: 'Options that define how JSON input is to be interpreted by DataBrew.',
          }),
      )
      .exactOptional(),
    Excel: z
      .intersection(
        ExcelOptionsSchema,
        z
          .any()
          .meta({
            description: 'Options that define how Excel input is to be interpreted by DataBrew.',
          }),
      )
      .exactOptional(),
    Csv: z
      .intersection(
        CsvOptionsSchema,
        z
          .any()
          .meta({
            description: 'Options that define how CSV input is to be interpreted by DataBrew.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
  })
  .meta({ ref: 'FormatOptions' })

export type FormatOptions = z.infer<typeof FormatOptionsSchema>

export const InputSchema = z
  .object({
    S3InputDefinition: z
      .intersection(
        S3LocationSchema,
        z.any().meta({ description: 'The Amazon S3 location where the data is stored.' }),
      )
      .exactOptional(),
    DataCatalogInputDefinition: z
      .intersection(
        DataCatalogInputDefinitionSchema,
        z.any().meta({ description: 'The Glue Data Catalog parameters for the data.' }),
      )
      .exactOptional(),
    DatabaseInputDefinition: z
      .intersection(
        DatabaseInputDefinitionSchema,
        z
          .any()
          .meta({
            description: 'Connection information for dataset input files stored in a database.',
          }),
      )
      .exactOptional(),
    Metadata: z
      .intersection(
        MetadataSchema,
        z
          .any()
          .meta({
            description: 'Contains additional resource information needed for specific datasets.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
  })
  .meta({ ref: 'Input' })

export type Input = z.infer<typeof InputSchema>

export const LastModifiedBySchema = z.string().meta({ ref: 'LastModifiedBy' })

export type LastModifiedBy = z.infer<typeof LastModifiedBySchema>

export const SourceSchema = z.enum(['S3', 'DATA-CATALOG', 'DATABASE']).meta({ ref: 'Source' })

export type Source = z.infer<typeof SourceSchema>

export const PathOptionsSchema = z
  .object({
    LastModifiedDateCondition: z
      .intersection(
        FilterExpressionSchema,
        z
          .any()
          .meta({
            description:
              'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
          }),
      )
      .exactOptional(),
    FilesLimit: z
      .intersection(
        FilesLimitSchema,
        z
          .any()
          .meta({
            description:
              'If provided, this structure imposes a limit on a number of files that should be selected.',
          }),
      )
      .exactOptional(),
    Parameters: z
      .intersection(
        PathParametersMapSchema,
        z
          .any()
          .meta({
            description:
              'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
  })
  .meta({ ref: 'PathOptions' })

export type PathOptions = z.infer<typeof PathOptionsSchema>

export const TagMapSchema = z.record(z.string(), TagValueSchema).meta({ ref: 'TagMap' })

export type TagMap = z.infer<typeof TagMapSchema>

export const DescribeDatasetResponseSchema = z
  .object({
    CreatedBy: z
      .intersection(
        CreatedBySchema,
        z
          .any()
          .meta({ description: 'The identifier (user name) of the user who created the dataset.' }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the dataset was created.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      DatasetNameSchema,
      z.any().meta({ description: 'The name of the dataset.' }),
    ),
    Format: z
      .intersection(
        InputFormatSchema,
        z
          .any()
          .meta({
            description:
              'The file format of a dataset that is created from an Amazon S3 file or folder.',
          }),
      )
      .exactOptional(),
    FormatOptions: FormatOptionsSchema.exactOptional(),
    Input: InputSchema,
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the dataset was last modified.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        LastModifiedBySchema,
        z
          .any()
          .meta({
            description: 'The identifier (user name) of the user who last modified the dataset.',
          }),
      )
      .exactOptional(),
    Source: z
      .intersection(
        SourceSchema,
        z
          .any()
          .meta({
            description:
              'The location of the data for this dataset, Amazon S3 or the Glue Data Catalog.',
          }),
      )
      .exactOptional(),
    PathOptions: z
      .intersection(
        PathOptionsSchema,
        z
          .any()
          .meta({
            description:
              'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags associated with this dataset.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeDatasetResponse' })

export type DescribeDatasetResponse = z.infer<typeof DescribeDatasetResponseSchema>

export const EncryptionKeyArnSchema = z.string().min(20).max(2048).meta({ ref: 'EncryptionKeyArn' })

export type EncryptionKeyArn = z.infer<typeof EncryptionKeyArnSchema>

export const EncryptionModeSchema = z.enum(['SSE-KMS', 'SSE-S3']).meta({ ref: 'EncryptionMode' })

export type EncryptionMode = z.infer<typeof EncryptionModeSchema>

export const JobTypeSchema = z.enum(['PROFILE', 'RECIPE']).meta({ ref: 'JobType' })

export type JobType = z.infer<typeof JobTypeSchema>

export const LogSubscriptionSchema = z.enum(['ENABLE', 'DISABLE']).meta({ ref: 'LogSubscription' })

export type LogSubscription = z.infer<typeof LogSubscriptionSchema>

export const MaxCapacitySchema = z.int().meta({ ref: 'MaxCapacity' })

export type MaxCapacity = z.infer<typeof MaxCapacitySchema>

export const MaxRetriesSchema = z.int().min(0).meta({ ref: 'MaxRetries' })

export type MaxRetries = z.infer<typeof MaxRetriesSchema>

export const OutputListSchema = z.array(OutputSchema).min(1).meta({ ref: 'OutputList' })

export type OutputList = z.infer<typeof OutputListSchema>

export const DataCatalogOutputListSchema = z
  .array(DataCatalogOutputSchema)
  .min(1)
  .meta({ ref: 'DataCatalogOutputList' })

export type DataCatalogOutputList = z.infer<typeof DataCatalogOutputListSchema>

export const DatabaseOutputListSchema = z
  .array(DatabaseOutputSchema)
  .min(1)
  .meta({ ref: 'DatabaseOutputList' })

export type DatabaseOutputList = z.infer<typeof DatabaseOutputListSchema>

export const ProfileConfigurationSchema = z
  .object({
    DatasetStatisticsConfiguration: z
      .intersection(
        StatisticsConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
          }),
      )
      .exactOptional(),
    ProfileColumns: z
      .intersection(
        ColumnSelectorListSchema,
        z
          .any()
          .meta({
            description:
              'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
          }),
      )
      .exactOptional(),
    ColumnStatisticsConfigurations: z
      .intersection(
        ColumnStatisticsConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
          }),
      )
      .exactOptional(),
    EntityDetectorConfiguration: z
      .intersection(
        EntityDetectorConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
  })
  .meta({ ref: 'ProfileConfiguration' })

export type ProfileConfiguration = z.infer<typeof ProfileConfigurationSchema>

export const ValidationConfigurationListSchema = z
  .array(ValidationConfigurationSchema)
  .min(1)
  .meta({ ref: 'ValidationConfigurationList' })

export type ValidationConfigurationList = z.infer<typeof ValidationConfigurationListSchema>

export const RecipeReferenceSchema = z
  .object({
    Name: z.intersection(
      RecipeNameSchema,
      z.any().meta({ description: 'The name of the recipe.' }),
    ),
    RecipeVersion: z
      .intersection(
        RecipeVersionSchema,
        z.any().meta({ description: 'The identifier for the version for the recipe. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the name and version of a DataBrew recipe.' })
  .meta({ ref: 'RecipeReference' })

export type RecipeReference = z.infer<typeof RecipeReferenceSchema>

export const TimeoutSchema = z.int().min(0).meta({ ref: 'Timeout' })

export type Timeout = z.infer<typeof TimeoutSchema>

export const JobSampleSchema = z
  .object({
    Mode: z
      .intersection(
        SampleModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Size: z
      .intersection(
        JobSizeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
  })
  .meta({ ref: 'JobSample' })

export type JobSample = z.infer<typeof JobSampleSchema>

export const DescribeJobResponseSchema = z
  .object({
    CreateDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the job was created.' }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        CreatedBySchema,
        z
          .any()
          .meta({
            description:
              'The identifier (user name) of the user associated with the creation of the job.',
          }),
      )
      .exactOptional(),
    DatasetName: z
      .intersection(
        DatasetNameSchema,
        z.any().meta({ description: 'The dataset that the job acts upon.' }),
      )
      .exactOptional(),
    EncryptionKeyArn: z
      .intersection(
        EncryptionKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          }),
      )
      .exactOptional(),
    EncryptionMode: z
      .intersection(
        EncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Name: z.intersection(JobNameSchema, z.any().meta({ description: 'The name of the job.' })),
    Type: z
      .intersection(
        JobTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The job type, which must be one of the following:</p> <ul> <li> <p> <code>PROFILE</code> - The job analyzes the dataset to determine its size, data types, data distribution, and more.</p> </li> <li> <p> <code>RECIPE</code> - The job applies one or more transformations to a dataset.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        LastModifiedBySchema,
        z
          .any()
          .meta({
            description: 'The identifier (user name) of the user who last modified the job.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the job was last modified.' }),
      )
      .exactOptional(),
    LogSubscription: z
      .intersection(
        LogSubscriptionSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether Amazon CloudWatch logging is enabled for this job.',
          }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        MaxCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of compute nodes that DataBrew can consume when the job processes data.',
          }),
      )
      .exactOptional(),
    MaxRetries: z
      .intersection(
        MaxRetriesSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of times to retry the job after a job run fails.',
          }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        OutputListSchema,
        z
          .any()
          .meta({
            description: 'One or more artifacts that represent the output from running the job.',
          }),
      )
      .exactOptional(),
    DataCatalogOutputs: z
      .intersection(
        DataCatalogOutputListSchema,
        z
          .any()
          .meta({
            description:
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          }),
      )
      .exactOptional(),
    DatabaseOutputs: z
      .intersection(
        DatabaseOutputListSchema,
        z
          .any()
          .meta({
            description:
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
          }),
      )
      .exactOptional(),
    ProjectName: z
      .intersection(
        ProjectNameSchema,
        z.any().meta({ description: 'The DataBrew project associated with this job.' }),
      )
      .exactOptional(),
    ProfileConfiguration: z
      .intersection(
        ProfileConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
          }),
      )
      .exactOptional(),
    ValidationConfigurations: z
      .intersection(
        ValidationConfigurationListSchema,
        z
          .any()
          .meta({
            description: 'List of validation configurations that are applied to the profile job.',
          }),
      )
      .exactOptional(),
    RecipeReference: RecipeReferenceSchema.exactOptional(),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the job.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags associated with this job.' }),
      )
      .exactOptional(),
    Timeout: z
      .intersection(
        TimeoutSchema,
        z
          .any()
          .meta({
            description:
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          }),
      )
      .exactOptional(),
    JobSample: z
      .intersection(
        JobSampleSchema,
        z
          .any()
          .meta({
            description:
              'Sample configuration for profile jobs only. Determines the number of rows on which the profile job will be executed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeJobResponse' })

export type DescribeJobResponse = z.infer<typeof DescribeJobResponseSchema>

export const AttemptSchema = z.int().meta({ ref: 'Attempt' })

export type Attempt = z.infer<typeof AttemptSchema>

export const JobRunErrorMessageSchema = z.string().meta({ ref: 'JobRunErrorMessage' })

export type JobRunErrorMessage = z.infer<typeof JobRunErrorMessageSchema>

export const ExecutionTimeSchema = z.int().meta({ ref: 'ExecutionTime' })

export type ExecutionTime = z.infer<typeof ExecutionTimeSchema>

export const JobRunIdSchema = z.string().min(1).max(255).meta({ ref: 'JobRunId' })

export type JobRunId = z.infer<typeof JobRunIdSchema>

export const JobRunStateSchema = z
  .enum(['STARTING', 'RUNNING', 'STOPPING', 'STOPPED', 'SUCCEEDED', 'FAILED', 'TIMEOUT'])
  .meta({ ref: 'JobRunState' })

export type JobRunState = z.infer<typeof JobRunStateSchema>

export const LogGroupNameSchema = z.string().min(1).max(512).meta({ ref: 'LogGroupName' })

export type LogGroupName = z.infer<typeof LogGroupNameSchema>

export const StartedBySchema = z.string().meta({ ref: 'StartedBy' })

export type StartedBy = z.infer<typeof StartedBySchema>

export const DescribeJobRunResponseSchema = z
  .object({
    Attempt: z
      .intersection(
        AttemptSchema,
        z
          .any()
          .meta({ description: 'The number of times that DataBrew has attempted to run the job.' }),
      )
      .exactOptional(),
    CompletedOn: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the job completed processing.' }),
      )
      .exactOptional(),
    DatasetName: z
      .intersection(
        DatasetNameSchema,
        z.any().meta({ description: 'The name of the dataset for the job to process.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        JobRunErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'A message indicating an error (if any) that was encountered when the job ran.',
          }),
      )
      .exactOptional(),
    ExecutionTime: z
      .intersection(
        ExecutionTimeSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time, in seconds, during which the job run consumed resources.',
          }),
      )
      .exactOptional(),
    JobName: z.intersection(
      JobNameSchema,
      z.any().meta({ description: 'The name of the job being processed during this run.' }),
    ),
    ProfileConfiguration: z
      .intersection(
        ProfileConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
          }),
      )
      .exactOptional(),
    ValidationConfigurations: z
      .intersection(
        ValidationConfigurationListSchema,
        z
          .any()
          .meta({
            description: 'List of validation configurations that are applied to the profile job.',
          }),
      )
      .exactOptional(),
    RunId: z
      .intersection(
        JobRunIdSchema,
        z.any().meta({ description: 'The unique identifier of the job run.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        JobRunStateSchema,
        z.any().meta({ description: 'The current state of the job run entity itself.' }),
      )
      .exactOptional(),
    LogSubscription: z
      .intersection(
        LogSubscriptionSchema,
        z
          .any()
          .meta({
            description: 'The current status of Amazon CloudWatch logging for the job run.',
          }),
      )
      .exactOptional(),
    LogGroupName: z
      .intersection(
        LogGroupNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of an Amazon CloudWatch log group, where the job writes diagnostic messages when it runs.',
          }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        OutputListSchema,
        z.any().meta({ description: 'One or more output artifacts from a job run.' }),
      )
      .exactOptional(),
    DataCatalogOutputs: z
      .intersection(
        DataCatalogOutputListSchema,
        z
          .any()
          .meta({
            description:
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          }),
      )
      .exactOptional(),
    DatabaseOutputs: z
      .intersection(
        DatabaseOutputListSchema,
        z
          .any()
          .meta({
            description:
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
          }),
      )
      .exactOptional(),
    RecipeReference: RecipeReferenceSchema.exactOptional(),
    StartedBy: z
      .intersection(
        StartedBySchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the user who started the job run.',
          }),
      )
      .exactOptional(),
    StartedOn: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the job run began.' }),
      )
      .exactOptional(),
    JobSample: z
      .intersection(
        JobSampleSchema,
        z
          .any()
          .meta({
            description:
              'Sample configuration for profile jobs only. Determines the number of rows on which the profile job will be executed. If a JobSample value is not provided, the default value will be used. The default value is CUSTOM_ROWS for the mode parameter and 20000 for the size parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeJobRunResponse' })

export type DescribeJobRunResponse = z.infer<typeof DescribeJobRunResponseSchema>

export const SampleSchema = z
  .object({
    Size: z
      .intersection(
        SampleSizeSchema,
        z.any().meta({ description: 'The number of rows in the sample.' }),
      )
      .exactOptional(),
    Type: z.intersection(
      SampleTypeSchema,
      z.any().meta({ description: 'The way in which DataBrew obtains rows from a dataset.' }),
    ),
  })
  .meta({
    description:
      'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
  })
  .meta({ ref: 'Sample' })

export type Sample = z.infer<typeof SampleSchema>

export const SessionStatusSchema = z
  .enum([
    'ASSIGNED',
    'FAILED',
    'INITIALIZING',
    'PROVISIONING',
    'READY',
    'RECYCLING',
    'ROTATING',
    'TERMINATED',
    'TERMINATING',
    'UPDATING',
  ])
  .meta({ ref: 'SessionStatus' })

export type SessionStatus = z.infer<typeof SessionStatusSchema>

export const OpenedBySchema = z.string().meta({ ref: 'OpenedBy' })

export type OpenedBy = z.infer<typeof OpenedBySchema>

export const DescribeProjectResponseSchema = z
  .object({
    CreateDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the project was created.' }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        CreatedBySchema,
        z
          .any()
          .meta({ description: 'The identifier (user name) of the user who created the project.' }),
      )
      .exactOptional(),
    DatasetName: z
      .intersection(
        DatasetNameSchema,
        z.any().meta({ description: 'The dataset associated with the project.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the project was last modified.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        LastModifiedBySchema,
        z
          .any()
          .meta({
            description: 'The identifier (user name) of the user who last modified the project.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      ProjectNameSchema,
      z.any().meta({ description: 'The name of the project.' }),
    ),
    RecipeName: z
      .intersection(
        RecipeNameSchema,
        z.any().meta({ description: 'The recipe associated with this job.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the project.' }),
      )
      .exactOptional(),
    Sample: SampleSchema.exactOptional(),
    RoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags associated with this project.' }),
      )
      .exactOptional(),
    SessionStatus: z
      .intersection(
        SessionStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>Describes the current state of the session:</p> <ul> <li> <p> <code>PROVISIONING</code> - allocating resources for the session.</p> </li> <li> <p> <code>INITIALIZING</code> - getting the session ready for first use.</p> </li> <li> <p> <code>ASSIGNED</code> - the session is ready for use.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OpenedBy: z
      .intersection(
        OpenedBySchema,
        z
          .any()
          .meta({
            description: 'The identifier (user name) of the user that opened the project for use. ',
          }),
      )
      .exactOptional(),
    OpenDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the project was opened. ' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeProjectResponse' })

export type DescribeProjectResponse = z.infer<typeof DescribeProjectResponseSchema>

export const PublishedBySchema = z.string().meta({ ref: 'PublishedBy' })

export type PublishedBy = z.infer<typeof PublishedBySchema>

export const RecipeDescriptionSchema = z.string().max(1024).meta({ ref: 'RecipeDescription' })

export type RecipeDescription = z.infer<typeof RecipeDescriptionSchema>

export const RecipeStepListSchema = z.array(RecipeStepSchema).meta({ ref: 'RecipeStepList' })

export type RecipeStepList = z.infer<typeof RecipeStepListSchema>

export const DescribeRecipeResponseSchema = z
  .object({
    CreatedBy: z
      .intersection(
        CreatedBySchema,
        z
          .any()
          .meta({ description: 'The identifier (user name) of the user who created the recipe.' }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the recipe was created.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        LastModifiedBySchema,
        z
          .any()
          .meta({
            description: 'The identifier (user name) of the user who last modified the recipe.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the recipe was last modified.' }),
      )
      .exactOptional(),
    ProjectName: z
      .intersection(
        ProjectNameSchema,
        z.any().meta({ description: 'The name of the project associated with this recipe.' }),
      )
      .exactOptional(),
    PublishedBy: z
      .intersection(
        PublishedBySchema,
        z
          .any()
          .meta({
            description: 'The identifier (user name) of the user who last published the recipe.',
          }),
      )
      .exactOptional(),
    PublishedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the recipe was last published.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        RecipeDescriptionSchema,
        z.any().meta({ description: 'The description of the recipe.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      RecipeNameSchema,
      z.any().meta({ description: 'The name of the recipe.' }),
    ),
    Steps: z
      .intersection(
        RecipeStepListSchema,
        z
          .any()
          .meta({
            description:
              'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags associated with this project.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(ArnSchema, z.any().meta({ description: 'The ARN of the recipe.' }))
      .exactOptional(),
    RecipeVersion: z
      .intersection(
        RecipeVersionSchema,
        z.any().meta({ description: 'The recipe version identifier.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeRecipeResponse' })

export type DescribeRecipeResponse = z.infer<typeof DescribeRecipeResponseSchema>

export const RulesetDescriptionSchema = z.string().max(1024).meta({ ref: 'RulesetDescription' })

export type RulesetDescription = z.infer<typeof RulesetDescriptionSchema>

export const RuleListSchema = z.array(RuleSchema).min(1).meta({ ref: 'RuleList' })

export type RuleList = z.infer<typeof RuleListSchema>

export const DescribeRulesetResponseSchema = z
  .object({
    Name: z.intersection(
      RulesetNameSchema,
      z.any().meta({ description: 'The name of the ruleset.' }),
    ),
    Description: z
      .intersection(
        RulesetDescriptionSchema,
        z.any().meta({ description: 'The description of the ruleset.' }),
      )
      .exactOptional(),
    TargetArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
          }),
      )
      .exactOptional(),
    Rules: z
      .intersection(
        RuleListSchema,
        z
          .any()
          .meta({
            description:
              'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the ruleset was created.' }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        CreatedBySchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the user who created the ruleset.',
          }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        LastModifiedBySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the user who last modified the ruleset.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The modification date and time of the ruleset.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the ruleset.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags that have been applied to the ruleset.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'DescribeRulesetResponse' })

export type DescribeRulesetResponse = z.infer<typeof DescribeRulesetResponseSchema>

export const JobNameListSchema = z.array(JobNameSchema).max(50).meta({ ref: 'JobNameList' })

export type JobNameList = z.infer<typeof JobNameListSchema>

export const CronExpressionSchema = z.string().min(1).max(512).meta({ ref: 'CronExpression' })

export type CronExpression = z.infer<typeof CronExpressionSchema>

export const DescribeScheduleResponseSchema = z
  .object({
    CreateDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the schedule was created.' }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        CreatedBySchema,
        z
          .any()
          .meta({
            description: 'The identifier (user name) of the user who created the schedule. ',
          }),
      )
      .exactOptional(),
    JobNames: z
      .intersection(
        JobNameListSchema,
        z
          .any()
          .meta({
            description: 'The name or names of one or more jobs to be run by using the schedule.',
          }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        LastModifiedBySchema,
        z
          .any()
          .meta({
            description: 'The identifier (user name) of the user who last modified the schedule.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the schedule was last modified.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the schedule.' }),
      )
      .exactOptional(),
    CronExpression: z
      .intersection(
        CronExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The date or dates and time or times when the jobs are to be run for the schedule. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags associated with this schedule.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      ScheduleNameSchema,
      z.any().meta({ description: 'The name of the schedule.' }),
    ),
  })
  .meta({ ref: 'DescribeScheduleResponse' })

export type DescribeScheduleResponse = z.infer<typeof DescribeScheduleResponseSchema>

export const AccountIdSchema = z.string().max(255).meta({ ref: 'AccountId' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const DatasetSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon Web Services account that owns the dataset.',
          }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        CreatedBySchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the user who created the dataset.',
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the dataset was created.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      DatasetNameSchema,
      z.any().meta({ description: 'The unique name of the dataset.' }),
    ),
    Format: z
      .intersection(
        InputFormatSchema,
        z
          .any()
          .meta({
            description:
              'The file format of a dataset that is created from an Amazon S3 file or folder.',
          }),
      )
      .exactOptional(),
    FormatOptions: z
      .intersection(
        FormatOptionsSchema,
        z
          .any()
          .meta({
            description:
              'A set of options that define how DataBrew interprets the data in the dataset.',
          }),
      )
      .exactOptional(),
    Input: z.intersection(
      InputSchema,
      z
        .any()
        .meta({
          description:
            'Information on how DataBrew can find the dataset, in either the Glue Data Catalog or Amazon S3.',
        }),
    ),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The last modification date and time of the dataset.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        LastModifiedBySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the user who last modified the dataset.',
          }),
      )
      .exactOptional(),
    Source: z
      .intersection(
        SourceSchema,
        z
          .any()
          .meta({
            description:
              'The location of the data for the dataset, either Amazon S3 or the Glue Data Catalog.',
          }),
      )
      .exactOptional(),
    PathOptions: z
      .intersection(
        PathOptionsSchema,
        z
          .any()
          .meta({
            description:
              'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags that have been applied to the dataset.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The unique Amazon Resource Name (ARN) for the dataset.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents a dataset that can be processed by DataBrew.' })
  .meta({ ref: 'Dataset' })

export type Dataset = z.infer<typeof DatasetSchema>

export const DatasetListSchema = z.array(DatasetSchema).meta({ ref: 'DatasetList' })

export type DatasetList = z.infer<typeof DatasetListSchema>

export const NextTokenSchema = z.string().min(1).max(2000).meta({ ref: 'NextToken' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListDatasetsResponseSchema = z
  .object({
    Datasets: z.intersection(
      DatasetListSchema,
      z.any().meta({ description: 'A list of datasets that are defined.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that you can use in a subsequent call to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListDatasetsResponse' })

export type ListDatasetsResponse = z.infer<typeof ListDatasetsResponseSchema>

export const JobRunSchema = z
  .object({
    Attempt: z
      .intersection(
        AttemptSchema,
        z
          .any()
          .meta({ description: 'The number of times that DataBrew has attempted to run the job.' }),
      )
      .exactOptional(),
    CompletedOn: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the job completed processing.' }),
      )
      .exactOptional(),
    DatasetName: z
      .intersection(
        DatasetNameSchema,
        z.any().meta({ description: 'The name of the dataset for the job to process.' }),
      )
      .exactOptional(),
    ErrorMessage: z
      .intersection(
        JobRunErrorMessageSchema,
        z
          .any()
          .meta({
            description:
              'A message indicating an error (if any) that was encountered when the job ran.',
          }),
      )
      .exactOptional(),
    ExecutionTime: z
      .intersection(
        ExecutionTimeSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time, in seconds, during which a job run consumed resources.',
          }),
      )
      .exactOptional(),
    JobName: z
      .intersection(
        JobNameSchema,
        z.any().meta({ description: 'The name of the job being processed during this run.' }),
      )
      .exactOptional(),
    RunId: z
      .intersection(
        JobRunIdSchema,
        z.any().meta({ description: 'The unique identifier of the job run.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        JobRunStateSchema,
        z.any().meta({ description: 'The current state of the job run entity itself.' }),
      )
      .exactOptional(),
    LogSubscription: z
      .intersection(
        LogSubscriptionSchema,
        z
          .any()
          .meta({
            description: 'The current status of Amazon CloudWatch logging for the job run.',
          }),
      )
      .exactOptional(),
    LogGroupName: z
      .intersection(
        LogGroupNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of an Amazon CloudWatch log group, where the job writes diagnostic messages when it runs.',
          }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        OutputListSchema,
        z.any().meta({ description: 'One or more output artifacts from a job run.' }),
      )
      .exactOptional(),
    DataCatalogOutputs: z
      .intersection(
        DataCatalogOutputListSchema,
        z
          .any()
          .meta({
            description:
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          }),
      )
      .exactOptional(),
    DatabaseOutputs: z
      .intersection(
        DatabaseOutputListSchema,
        z
          .any()
          .meta({
            description:
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
          }),
      )
      .exactOptional(),
    RecipeReference: z
      .intersection(
        RecipeReferenceSchema,
        z.any().meta({ description: 'The set of steps processed by the job.' }),
      )
      .exactOptional(),
    StartedBy: z
      .intersection(
        StartedBySchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the user who initiated the job run. ',
          }),
      )
      .exactOptional(),
    StartedOn: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the job run began. ' }),
      )
      .exactOptional(),
    JobSample: z
      .intersection(
        JobSampleSchema,
        z
          .any()
          .meta({
            description:
              "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
          }),
      )
      .exactOptional(),
    ValidationConfigurations: z
      .intersection(
        ValidationConfigurationListSchema,
        z
          .any()
          .meta({
            description:
              'List of validation configurations that are applied to the profile job run.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents one run of a DataBrew job.' })
  .meta({ ref: 'JobRun' })

export type JobRun = z.infer<typeof JobRunSchema>

export const JobRunListSchema = z.array(JobRunSchema).meta({ ref: 'JobRunList' })

export type JobRunList = z.infer<typeof JobRunListSchema>

export const ListJobRunsResponseSchema = z
  .object({
    JobRuns: z.intersection(
      JobRunListSchema,
      z.any().meta({ description: 'A list of job runs that have occurred for the specified job.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that you can use in a subsequent call to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListJobRunsResponse' })

export type ListJobRunsResponse = z.infer<typeof ListJobRunsResponseSchema>

export const JobSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({ description: 'The ID of the Amazon Web Services account that owns the job.' }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        CreatedBySchema,
        z
          .any()
          .meta({ description: 'The Amazon Resource Name (ARN) of the user who created the job.' }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the job was created.' }),
      )
      .exactOptional(),
    DatasetName: z
      .intersection(
        DatasetNameSchema,
        z.any().meta({ description: 'A dataset that the job is to process.' }),
      )
      .exactOptional(),
    EncryptionKeyArn: z
      .intersection(
        EncryptionKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job output. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/encryption-security-configuration.html">Encrypting data written by DataBrew jobs</a> ',
          }),
      )
      .exactOptional(),
    EncryptionMode: z
      .intersection(
        EncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      JobNameSchema,
      z.any().meta({ description: 'The unique name of the job.' }),
    ),
    Type: z
      .intersection(
        JobTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The job type of the job, which must be one of the following:</p> <ul> <li> <p> <code>PROFILE</code> - A job to analyze a dataset, to determine its size, data types, data distribution, and more.</p> </li> <li> <p> <code>RECIPE</code> - A job to apply one or more transformations to a dataset.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        LastModifiedBySchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the user who last modified the job.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The modification date and time of the job.' }),
      )
      .exactOptional(),
    LogSubscription: z
      .intersection(
        LogSubscriptionSchema,
        z
          .any()
          .meta({ description: 'The current status of Amazon CloudWatch logging for the job.' }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        MaxCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of nodes that can be consumed when the job processes data.',
          }),
      )
      .exactOptional(),
    MaxRetries: z
      .intersection(
        MaxRetriesSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of times to retry the job after a job run fails.',
          }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        OutputListSchema,
        z
          .any()
          .meta({
            description: 'One or more artifacts that represent output from running the job.',
          }),
      )
      .exactOptional(),
    DataCatalogOutputs: z
      .intersection(
        DataCatalogOutputListSchema,
        z
          .any()
          .meta({
            description:
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          }),
      )
      .exactOptional(),
    DatabaseOutputs: z
      .intersection(
        DatabaseOutputListSchema,
        z
          .any()
          .meta({
            description:
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
          }),
      )
      .exactOptional(),
    ProjectName: z
      .intersection(
        ProjectNameSchema,
        z.any().meta({ description: 'The name of the project that the job is associated with.' }),
      )
      .exactOptional(),
    RecipeReference: z
      .intersection(
        RecipeReferenceSchema,
        z.any().meta({ description: 'A set of steps that the job runs.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The unique Amazon Resource Name (ARN) for the job.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the role to be assumed for this job.',
          }),
      )
      .exactOptional(),
    Timeout: z
      .intersection(
        TimeoutSchema,
        z
          .any()
          .meta({
            description:
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags that have been applied to the job.' }),
      )
      .exactOptional(),
    JobSample: z
      .intersection(
        JobSampleSchema,
        z
          .any()
          .meta({
            description:
              "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default value is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
          }),
      )
      .exactOptional(),
    ValidationConfigurations: z
      .intersection(
        ValidationConfigurationListSchema,
        z
          .any()
          .meta({
            description: 'List of validation configurations that are applied to the profile job.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents all of the attributes of a DataBrew job.' })
  .meta({ ref: 'Job' })

export type Job = z.infer<typeof JobSchema>

export const JobListSchema = z.array(JobSchema).meta({ ref: 'JobList' })

export type JobList = z.infer<typeof JobListSchema>

export const ListJobsResponseSchema = z
  .object({
    Jobs: z.intersection(
      JobListSchema,
      z.any().meta({ description: 'A list of jobs that are defined.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that you can use in a subsequent call to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListJobsResponse' })

export type ListJobsResponse = z.infer<typeof ListJobsResponseSchema>

export const ProjectSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon Web Services account that owns the project.',
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the project was created.' }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        CreatedBySchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the user who crated the project.',
          }),
      )
      .exactOptional(),
    DatasetName: z
      .intersection(
        DatasetNameSchema,
        z.any().meta({ description: 'The dataset that the project is to act upon.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The last modification date and time for the project.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        LastModifiedBySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the user who last modified the project.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      ProjectNameSchema,
      z.any().meta({ description: 'The unique name of a project.' }),
    ),
    RecipeName: z.intersection(
      RecipeNameSchema,
      z
        .any()
        .meta({
          description: 'The name of a recipe that will be developed during a project session.',
        }),
    ),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the project.' }),
      )
      .exactOptional(),
    Sample: z
      .intersection(
        SampleSchema,
        z
          .any()
          .meta({
            description:
              "The sample size and sampling type to apply to the data. If this parameter isn't specified, then the sample consists of the first 500 rows from the dataset.",
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags that have been applied to the project.' }),
      )
      .exactOptional(),
    RoleArn: z
      .intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the role that will be assumed for this project.',
          }),
      )
      .exactOptional(),
    OpenedBy: z
      .intersection(
        OpenedBySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the user that opened the project for use.',
          }),
      )
      .exactOptional(),
    OpenDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the project was opened.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents all of the attributes of a DataBrew project.' })
  .meta({ ref: 'Project' })

export type Project = z.infer<typeof ProjectSchema>

export const ProjectListSchema = z.array(ProjectSchema).meta({ ref: 'ProjectList' })

export type ProjectList = z.infer<typeof ProjectListSchema>

export const ListProjectsResponseSchema = z
  .object({
    Projects: z.intersection(
      ProjectListSchema,
      z.any().meta({ description: 'A list of projects that are defined .' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that you can use in a subsequent call to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListProjectsResponse' })

export type ListProjectsResponse = z.infer<typeof ListProjectsResponseSchema>

export const RecipeSchema = z
  .object({
    CreatedBy: z
      .intersection(
        CreatedBySchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the user who created the recipe.',
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the recipe was created.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        LastModifiedBySchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the user who last modified the recipe.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The last modification date and time of the recipe.' }),
      )
      .exactOptional(),
    ProjectName: z
      .intersection(
        ProjectNameSchema,
        z
          .any()
          .meta({ description: 'The name of the project that the recipe is associated with.' }),
      )
      .exactOptional(),
    PublishedBy: z
      .intersection(
        PublishedBySchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the user who published the recipe.',
          }),
      )
      .exactOptional(),
    PublishedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the recipe was published.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        RecipeDescriptionSchema,
        z.any().meta({ description: 'The description of the recipe.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      RecipeNameSchema,
      z.any().meta({ description: 'The unique name for the recipe.' }),
    ),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the recipe.' }),
      )
      .exactOptional(),
    Steps: z
      .intersection(
        RecipeStepListSchema,
        z.any().meta({ description: 'A list of steps that are defined by the recipe.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags that have been applied to the recipe.' }),
      )
      .exactOptional(),
    RecipeVersion: z
      .intersection(
        RecipeVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The identifier for the version for the recipe. Must be one of the following:</p> <ul> <li> <p>Numeric version (<code>X.Y</code>) - <code>X</code> and <code>Y</code> stand for major and minor version numbers. The maximum length of each is 6 digits, and neither can be negative values. Both <code>X</code> and <code>Y</code> are required, and "0.0" isn\'t a valid version.</p> </li> <li> <p> <code>LATEST_WORKING</code> - the most recent valid version being developed in a DataBrew project.</p> </li> <li> <p> <code>LATEST_PUBLISHED</code> - the most recent published version.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents one or more actions to be performed on a DataBrew dataset.' })
  .meta({ ref: 'Recipe' })

export type Recipe = z.infer<typeof RecipeSchema>

export const RecipeListSchema = z.array(RecipeSchema).meta({ ref: 'RecipeList' })

export type RecipeList = z.infer<typeof RecipeListSchema>

export const ListRecipeVersionsResponseSchema = z
  .object({
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that you can use in a subsequent call to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
    Recipes: z.intersection(
      RecipeListSchema,
      z.any().meta({ description: 'A list of versions for the specified recipe.' }),
    ),
  })
  .meta({ ref: 'ListRecipeVersionsResponse' })

export type ListRecipeVersionsResponse = z.infer<typeof ListRecipeVersionsResponseSchema>

export const ListRecipesResponseSchema = z
  .object({
    Recipes: z.intersection(
      RecipeListSchema,
      z.any().meta({ description: 'A list of recipes that are defined.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that you can use in a subsequent call to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRecipesResponse' })

export type ListRecipesResponse = z.infer<typeof ListRecipesResponseSchema>

export const RuleCountSchema = z.int().min(0).meta({ ref: 'RuleCount' })

export type RuleCount = z.infer<typeof RuleCountSchema>

export const RulesetItemSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon Web Services account that owns the ruleset.',
          }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        CreatedBySchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the user who created the ruleset.',
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the ruleset was created.' }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        RulesetDescriptionSchema,
        z.any().meta({ description: 'The description of the ruleset.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        LastModifiedBySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the user who last modified the ruleset.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The modification date and time of the ruleset.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      RulesetNameSchema,
      z.any().meta({ description: 'The name of the ruleset.' }),
    ),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) for the ruleset.' }),
      )
      .exactOptional(),
    RuleCount: z
      .intersection(
        RuleCountSchema,
        z.any().meta({ description: 'The number of rules that are defined in the ruleset.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags that have been applied to the ruleset.' }),
      )
      .exactOptional(),
    TargetArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
        }),
    ),
  })
  .meta({ description: 'Contains metadata about the ruleset.' })
  .meta({ ref: 'RulesetItem' })

export type RulesetItem = z.infer<typeof RulesetItemSchema>

export const RulesetItemListSchema = z.array(RulesetItemSchema).meta({ ref: 'RulesetItemList' })

export type RulesetItemList = z.infer<typeof RulesetItemListSchema>

export const ListRulesetsResponseSchema = z
  .object({
    Rulesets: z.intersection(
      RulesetItemListSchema,
      z
        .any()
        .meta({
          description: 'A list of RulesetItem. RulesetItem contains meta data of a ruleset.',
        }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that you can use in a subsequent call to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListRulesetsResponse' })

export type ListRulesetsResponse = z.infer<typeof ListRulesetsResponseSchema>

export const ScheduleSchema = z
  .object({
    AccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the Amazon Web Services account that owns the schedule.',
          }),
      )
      .exactOptional(),
    CreatedBy: z
      .intersection(
        CreatedBySchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the user who created the schedule.',
          }),
      )
      .exactOptional(),
    CreateDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the schedule was created.' }),
      )
      .exactOptional(),
    JobNames: z
      .intersection(
        JobNameListSchema,
        z.any().meta({ description: 'A list of jobs to be run, according to the schedule.' }),
      )
      .exactOptional(),
    LastModifiedBy: z
      .intersection(
        LastModifiedBySchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the user who last modified the schedule.',
          }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time when the schedule was last modified.' }),
      )
      .exactOptional(),
    ResourceArn: z
      .intersection(
        ArnSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the schedule.' }),
      )
      .exactOptional(),
    CronExpression: z
      .intersection(
        CronExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The dates and times when the job is to run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags that have been applied to the schedule.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      ScheduleNameSchema,
      z.any().meta({ description: 'The name of the schedule.' }),
    ),
  })
  .meta({ description: 'Represents one or more dates and times when a job is to run.' })
  .meta({ ref: 'Schedule' })

export type Schedule = z.infer<typeof ScheduleSchema>

export const ScheduleListSchema = z.array(ScheduleSchema).meta({ ref: 'ScheduleList' })

export type ScheduleList = z.infer<typeof ScheduleListSchema>

export const ListSchedulesResponseSchema = z
  .object({
    Schedules: z.intersection(
      ScheduleListSchema,
      z.any().meta({ description: 'A list of schedules that are defined.' }),
    ),
    NextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              'A token that you can use in a subsequent call to retrieve the next set of results.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListSchedulesResponse' })

export type ListSchedulesResponse = z.infer<typeof ListSchedulesResponseSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'A list of tags associated with the DataBrew resource.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const PublishRecipeResponseSchema = z
  .object({
    Name: z.intersection(
      RecipeNameSchema,
      z.any().meta({ description: 'The name of the recipe that you published.' }),
    ),
  })
  .meta({ ref: 'PublishRecipeResponse' })

export type PublishRecipeResponse = z.infer<typeof PublishRecipeResponseSchema>

export const ResultSchema = z.string().meta({ ref: 'Result' })

export type Result = z.infer<typeof ResultSchema>

export const ActionIdSchema = z.int().meta({ ref: 'ActionId' })

export type ActionId = z.infer<typeof ActionIdSchema>

export const SendProjectSessionActionResponseSchema = z
  .object({
    Result: z
      .intersection(
        ResultSchema,
        z.any().meta({ description: 'A message indicating the result of performing the action.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      ProjectNameSchema,
      z.any().meta({ description: 'The name of the project that was affected by the action.' }),
    ),
    ActionId: z
      .intersection(
        ActionIdSchema,
        z.any().meta({ description: 'A unique identifier for the action that was performed.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'SendProjectSessionActionResponse' })

export type SendProjectSessionActionResponse = z.infer<
  typeof SendProjectSessionActionResponseSchema
>

export const StartColumnIndexSchema = z.int().min(0).meta({ ref: 'StartColumnIndex' })

export type StartColumnIndex = z.infer<typeof StartColumnIndexSchema>

export const ColumnRangeSchema = z.int().min(0).max(20).meta({ ref: 'ColumnRange' })

export type ColumnRange = z.infer<typeof ColumnRangeSchema>

export const HiddenColumnListSchema = z.array(ColumnNameSchema).meta({ ref: 'HiddenColumnList' })

export type HiddenColumnList = z.infer<typeof HiddenColumnListSchema>

export const StartRowIndexSchema = z.int().min(0).meta({ ref: 'StartRowIndex' })

export type StartRowIndex = z.infer<typeof StartRowIndexSchema>

export const RowRangeSchema = z.int().meta({ ref: 'RowRange' })

export type RowRange = z.infer<typeof RowRangeSchema>

export const AnalyticsModeSchema = z.enum(['ENABLE', 'DISABLE']).meta({ ref: 'AnalyticsMode' })

export type AnalyticsMode = z.infer<typeof AnalyticsModeSchema>

export const StartJobRunResponseSchema = z
  .object({
    RunId: z.intersection(
      JobRunIdSchema,
      z.any().meta({ description: 'A system-generated identifier for this particular job run.' }),
    ),
  })
  .meta({ ref: 'StartJobRunResponse' })

export type StartJobRunResponse = z.infer<typeof StartJobRunResponseSchema>

export const ClientSessionIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/)
  .min(1)
  .max(255)
  .meta({ ref: 'ClientSessionId' })

export type ClientSessionId = z.infer<typeof ClientSessionIdSchema>

export const StartProjectSessionResponseSchema = z
  .object({
    Name: z.intersection(
      ProjectNameSchema,
      z.any().meta({ description: 'The name of the project to be acted upon.' }),
    ),
    ClientSessionId: z
      .intersection(
        ClientSessionIdSchema,
        z.any().meta({ description: 'A system-generated identifier for the session.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartProjectSessionResponse' })

export type StartProjectSessionResponse = z.infer<typeof StartProjectSessionResponseSchema>

export const StopJobRunResponseSchema = z
  .object({
    RunId: z.intersection(
      JobRunIdSchema,
      z.any().meta({ description: 'The ID of the job run that you stopped.' }),
    ),
  })
  .meta({ ref: 'StopJobRunResponse' })

export type StopJobRunResponse = z.infer<typeof StopJobRunResponseSchema>

export const TagResourceResponseSchema = z.object({}).meta({ ref: 'TagResourceResponse' })

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({}).meta({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeySchema = z.string().min(1).max(128).meta({ ref: 'TagKey' })

export type TagKey = z.infer<typeof TagKeySchema>

export const UpdateDatasetResponseSchema = z
  .object({
    Name: z.intersection(
      DatasetNameSchema,
      z.any().meta({ description: 'The name of the dataset that you updated.' }),
    ),
  })
  .meta({ ref: 'UpdateDatasetResponse' })

export type UpdateDatasetResponse = z.infer<typeof UpdateDatasetResponseSchema>

export const UpdateProfileJobResponseSchema = z
  .object({
    Name: z.intersection(
      JobNameSchema,
      z.any().meta({ description: 'The name of the job that was updated.' }),
    ),
  })
  .meta({ ref: 'UpdateProfileJobResponse' })

export type UpdateProfileJobResponse = z.infer<typeof UpdateProfileJobResponseSchema>

export const UpdateProjectResponseSchema = z
  .object({
    LastModifiedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: 'The date and time that the project was last modified.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      ProjectNameSchema,
      z.any().meta({ description: 'The name of the project that you updated.' }),
    ),
  })
  .meta({ ref: 'UpdateProjectResponse' })

export type UpdateProjectResponse = z.infer<typeof UpdateProjectResponseSchema>

export const UpdateRecipeResponseSchema = z
  .object({
    Name: z.intersection(
      RecipeNameSchema,
      z.any().meta({ description: 'The name of the recipe that was updated.' }),
    ),
  })
  .meta({ ref: 'UpdateRecipeResponse' })

export type UpdateRecipeResponse = z.infer<typeof UpdateRecipeResponseSchema>

export const UpdateRecipeJobResponseSchema = z
  .object({
    Name: z.intersection(
      JobNameSchema,
      z.any().meta({ description: 'The name of the job that you updated.' }),
    ),
  })
  .meta({ ref: 'UpdateRecipeJobResponse' })

export type UpdateRecipeJobResponse = z.infer<typeof UpdateRecipeJobResponseSchema>

export const UpdateRulesetResponseSchema = z
  .object({
    Name: z.intersection(
      RulesetNameSchema,
      z.any().meta({ description: 'The name of the updated ruleset.' }),
    ),
  })
  .meta({ ref: 'UpdateRulesetResponse' })

export type UpdateRulesetResponse = z.infer<typeof UpdateRulesetResponseSchema>

export const UpdateScheduleResponseSchema = z
  .object({
    Name: z.intersection(
      ScheduleNameSchema,
      z.any().meta({ description: 'The name of the schedule that was updated.' }),
    ),
  })
  .meta({ ref: 'UpdateScheduleResponse' })

export type UpdateScheduleResponse = z.infer<typeof UpdateScheduleResponseSchema>

export const AssumeControlSchema = z.boolean().meta({ ref: 'AssumeControl' })

export type AssumeControl = z.infer<typeof AssumeControlSchema>

export const RecipeVersionListSchema = z
  .array(RecipeVersionSchema)
  .min(1)
  .max(50)
  .meta({ ref: 'RecipeVersionList' })

export type RecipeVersionList = z.infer<typeof RecipeVersionListSchema>

export const BatchDeleteRecipeVersionRequestSchema = z
  .object({
    RecipeVersions: z.intersection(
      RecipeVersionListSchema,
      z
        .any()
        .meta({
          description:
            'An array of version identifiers, for the recipe versions to be deleted. You can specify numeric versions (<code>X.Y</code>) or <code>LATEST_WORKING</code>. <code>LATEST_PUBLISHED</code> is not supported.',
        }),
    ),
  })
  .meta({ ref: 'BatchDeleteRecipeVersionRequest' })

export type BatchDeleteRecipeVersionRequest = z.infer<typeof BatchDeleteRecipeVersionRequestSchema>

export const CreateDatasetRequestSchema = z
  .object({
    Name: z.intersection(
      DatasetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
        }),
    ),
    Format: z
      .intersection(
        InputFormatSchema,
        z
          .any()
          .meta({
            description:
              'The file format of a dataset that is created from an Amazon S3 file or folder.',
          }),
      )
      .exactOptional(),
    FormatOptions: FormatOptionsSchema.exactOptional(),
    Input: InputSchema,
    PathOptions: z
      .intersection(
        PathOptionsSchema,
        z
          .any()
          .meta({
            description:
              'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
          }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags to apply to this dataset.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateDatasetRequest' })

export type CreateDatasetRequest = z.infer<typeof CreateDatasetRequestSchema>

export const CreateProfileJobRequestSchema = z
  .object({
    DatasetName: z.intersection(
      DatasetNameSchema,
      z.any().meta({ description: 'The name of the dataset that this job is to act upon.' }),
    ),
    EncryptionKeyArn: z
      .intersection(
        EncryptionKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          }),
      )
      .exactOptional(),
    EncryptionMode: z
      .intersection(
        EncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - <code>SSE-KMS</code> - Server-side encryption with KMS-managed keys.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      JobNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the job to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
        }),
    ),
    LogSubscription: z
      .intersection(
        LogSubscriptionSchema,
        z
          .any()
          .meta({
            description:
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
          }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        MaxCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of nodes that DataBrew can use when the job processes data.',
          }),
      )
      .exactOptional(),
    MaxRetries: z
      .intersection(
        MaxRetriesSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of times to retry the job after a job run fails.',
          }),
      )
      .exactOptional(),
    OutputLocation: S3LocationSchema,
    Configuration: z
      .intersection(
        ProfileConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
          }),
      )
      .exactOptional(),
    ValidationConfigurations: z
      .intersection(
        ValidationConfigurationListSchema,
        z
          .any()
          .meta({
            description: 'List of validation configurations that are applied to the profile job.',
          }),
      )
      .exactOptional(),
    RoleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
        }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags to apply to this job.' }),
      )
      .exactOptional(),
    Timeout: z
      .intersection(
        TimeoutSchema,
        z
          .any()
          .meta({
            description:
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          }),
      )
      .exactOptional(),
    JobSample: z
      .intersection(
        JobSampleSchema,
        z
          .any()
          .meta({
            description:
              'Sample configuration for profile jobs only. Determines the number of rows on which the profile job will be executed. If a JobSample value is not provided, the default value will be used. The default value is CUSTOM_ROWS for the mode parameter and 20000 for the size parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateProfileJobRequest' })

export type CreateProfileJobRequest = z.infer<typeof CreateProfileJobRequestSchema>

export const CreateProjectRequestSchema = z
  .object({
    DatasetName: z.intersection(
      DatasetNameSchema,
      z
        .any()
        .meta({ description: 'The name of an existing dataset to associate this project with.' }),
    ),
    Name: z.intersection(
      ProjectNameSchema,
      z
        .any()
        .meta({
          description:
            'A unique name for the new project. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
        }),
    ),
    RecipeName: z.intersection(
      RecipeNameSchema,
      z
        .any()
        .meta({ description: 'The name of an existing recipe to associate with the project.' }),
    ),
    Sample: SampleSchema.exactOptional(),
    RoleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed for this request.',
        }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags to apply to this project.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateProjectRequest' })

export type CreateProjectRequest = z.infer<typeof CreateProjectRequestSchema>

export const CreateRecipeJobRequestSchema = z
  .object({
    DatasetName: z
      .intersection(
        DatasetNameSchema,
        z.any().meta({ description: 'The name of the dataset that this job processes.' }),
      )
      .exactOptional(),
    EncryptionKeyArn: z
      .intersection(
        EncryptionKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          }),
      )
      .exactOptional(),
    EncryptionMode: z
      .intersection(
        EncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      JobNameSchema,
      z
        .any()
        .meta({
          description:
            'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
        }),
    ),
    LogSubscription: z
      .intersection(
        LogSubscriptionSchema,
        z
          .any()
          .meta({
            description:
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
          }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        MaxCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of nodes that DataBrew can consume when the job processes data.',
          }),
      )
      .exactOptional(),
    MaxRetries: z
      .intersection(
        MaxRetriesSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of times to retry the job after a job run fails.',
          }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        OutputListSchema,
        z
          .any()
          .meta({
            description: 'One or more artifacts that represent the output from running the job.',
          }),
      )
      .exactOptional(),
    DataCatalogOutputs: z
      .intersection(
        DataCatalogOutputListSchema,
        z
          .any()
          .meta({
            description:
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          }),
      )
      .exactOptional(),
    DatabaseOutputs: z
      .intersection(
        DatabaseOutputListSchema,
        z
          .any()
          .meta({
            description:
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
          }),
      )
      .exactOptional(),
    ProjectName: z
      .intersection(
        ProjectNameSchema,
        z
          .any()
          .meta({
            description:
              'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
          }),
      )
      .exactOptional(),
    RecipeReference: RecipeReferenceSchema.exactOptional(),
    RoleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
        }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags to apply to this job.' }),
      )
      .exactOptional(),
    Timeout: z
      .intersection(
        TimeoutSchema,
        z
          .any()
          .meta({
            description:
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateRecipeJobRequest' })

export type CreateRecipeJobRequest = z.infer<typeof CreateRecipeJobRequestSchema>

export const CreateRecipeRequestSchema = z
  .object({
    Description: z
      .intersection(
        RecipeDescriptionSchema,
        z.any().meta({ description: 'A description for the recipe.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      RecipeNameSchema,
      z
        .any()
        .meta({
          description:
            'A unique name for the recipe. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
        }),
    ),
    Steps: z.intersection(
      RecipeStepListSchema,
      z
        .any()
        .meta({
          description:
            'An array containing the steps to be performed by the recipe. Each recipe step consists of one recipe action and (optionally) an array of condition expressions.',
        }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags to apply to this recipe.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateRecipeRequest' })

export type CreateRecipeRequest = z.infer<typeof CreateRecipeRequestSchema>

export const CreateRulesetRequestSchema = z
  .object({
    Name: z.intersection(
      RulesetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the ruleset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
        }),
    ),
    Description: z
      .intersection(
        RulesetDescriptionSchema,
        z.any().meta({ description: 'The description of the ruleset.' }),
      )
      .exactOptional(),
    TargetArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
        }),
    ),
    Rules: z.intersection(
      RuleListSchema,
      z
        .any()
        .meta({
          description:
            'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
        }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags to apply to the ruleset.' }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'CreateRulesetRequest' })

export type CreateRulesetRequest = z.infer<typeof CreateRulesetRequestSchema>

export const CreateScheduleRequestSchema = z
  .object({
    JobNames: z
      .intersection(
        JobNameListSchema,
        z.any().meta({ description: 'The name or names of one or more jobs to be run.' }),
      )
      .exactOptional(),
    CronExpression: z.intersection(
      CronExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
        }),
    ),
    Tags: z
      .intersection(
        TagMapSchema,
        z.any().meta({ description: 'Metadata tags to apply to this schedule.' }),
      )
      .exactOptional(),
    Name: z.intersection(
      ScheduleNameSchema,
      z
        .any()
        .meta({
          description:
            'A unique name for the schedule. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
        }),
    ),
  })
  .meta({ ref: 'CreateScheduleRequest' })

export type CreateScheduleRequest = z.infer<typeof CreateScheduleRequestSchema>

export const DeleteDatasetRequestSchema = z.object({}).meta({ ref: 'DeleteDatasetRequest' })

export type DeleteDatasetRequest = z.infer<typeof DeleteDatasetRequestSchema>

export const DeleteJobRequestSchema = z.object({}).meta({ ref: 'DeleteJobRequest' })

export type DeleteJobRequest = z.infer<typeof DeleteJobRequestSchema>

export const DeleteProjectRequestSchema = z.object({}).meta({ ref: 'DeleteProjectRequest' })

export type DeleteProjectRequest = z.infer<typeof DeleteProjectRequestSchema>

export const DeleteRecipeVersionRequestSchema = z
  .object({})
  .meta({ ref: 'DeleteRecipeVersionRequest' })

export type DeleteRecipeVersionRequest = z.infer<typeof DeleteRecipeVersionRequestSchema>

export const DeleteRulesetRequestSchema = z.object({}).meta({ ref: 'DeleteRulesetRequest' })

export type DeleteRulesetRequest = z.infer<typeof DeleteRulesetRequestSchema>

export const DeleteScheduleRequestSchema = z.object({}).meta({ ref: 'DeleteScheduleRequest' })

export type DeleteScheduleRequest = z.infer<typeof DeleteScheduleRequestSchema>

export const DescribeDatasetRequestSchema = z.object({}).meta({ ref: 'DescribeDatasetRequest' })

export type DescribeDatasetRequest = z.infer<typeof DescribeDatasetRequestSchema>

export const DescribeJobRequestSchema = z.object({}).meta({ ref: 'DescribeJobRequest' })

export type DescribeJobRequest = z.infer<typeof DescribeJobRequestSchema>

export const DescribeJobRunRequestSchema = z.object({}).meta({ ref: 'DescribeJobRunRequest' })

export type DescribeJobRunRequest = z.infer<typeof DescribeJobRunRequestSchema>

export const DescribeProjectRequestSchema = z.object({}).meta({ ref: 'DescribeProjectRequest' })

export type DescribeProjectRequest = z.infer<typeof DescribeProjectRequestSchema>

export const DescribeRecipeRequestSchema = z.object({}).meta({ ref: 'DescribeRecipeRequest' })

export type DescribeRecipeRequest = z.infer<typeof DescribeRecipeRequestSchema>

export const DescribeRulesetRequestSchema = z.object({}).meta({ ref: 'DescribeRulesetRequest' })

export type DescribeRulesetRequest = z.infer<typeof DescribeRulesetRequestSchema>

export const DescribeScheduleRequestSchema = z.object({}).meta({ ref: 'DescribeScheduleRequest' })

export type DescribeScheduleRequest = z.infer<typeof DescribeScheduleRequestSchema>

export const MaxResults100Schema = z.int().min(1).max(100).meta({ ref: 'MaxResults100' })

export type MaxResults100 = z.infer<typeof MaxResults100Schema>

export const ListDatasetsRequestSchema = z.object({}).meta({ ref: 'ListDatasetsRequest' })

export type ListDatasetsRequest = z.infer<typeof ListDatasetsRequestSchema>

export const ListJobRunsRequestSchema = z.object({}).meta({ ref: 'ListJobRunsRequest' })

export type ListJobRunsRequest = z.infer<typeof ListJobRunsRequestSchema>

export const ListJobsRequestSchema = z.object({}).meta({ ref: 'ListJobsRequest' })

export type ListJobsRequest = z.infer<typeof ListJobsRequestSchema>

export const ListProjectsRequestSchema = z.object({}).meta({ ref: 'ListProjectsRequest' })

export type ListProjectsRequest = z.infer<typeof ListProjectsRequestSchema>

export const ListRecipeVersionsRequestSchema = z
  .object({})
  .meta({ ref: 'ListRecipeVersionsRequest' })

export type ListRecipeVersionsRequest = z.infer<typeof ListRecipeVersionsRequestSchema>

export const ListRecipesRequestSchema = z.object({}).meta({ ref: 'ListRecipesRequest' })

export type ListRecipesRequest = z.infer<typeof ListRecipesRequestSchema>

export const ListRulesetsRequestSchema = z.object({}).meta({ ref: 'ListRulesetsRequest' })

export type ListRulesetsRequest = z.infer<typeof ListRulesetsRequestSchema>

export const ListSchedulesRequestSchema = z.object({}).meta({ ref: 'ListSchedulesRequest' })

export type ListSchedulesRequest = z.infer<typeof ListSchedulesRequestSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ ref: 'ListTagsForResourceRequest' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ParameterNameSchema = z
  .string()
  .regex(/^[A-Za-z0-9]+$/)
  .min(1)
  .max(128)
  .meta({ ref: 'ParameterName' })

export type ParameterName = z.infer<typeof ParameterNameSchema>

export const PreviewSchema = z.boolean().meta({ ref: 'Preview' })

export type Preview = z.infer<typeof PreviewSchema>

export const PublishRecipeRequestSchema = z
  .object({
    Description: z
      .intersection(
        RecipeDescriptionSchema,
        z
          .any()
          .meta({
            description:
              'A description of the recipe to be published, for this version of the recipe.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'PublishRecipeRequest' })

export type PublishRecipeRequest = z.infer<typeof PublishRecipeRequestSchema>

export const StepIndexSchema = z.int().min(0).meta({ ref: 'StepIndex' })

export type StepIndex = z.infer<typeof StepIndexSchema>

export const ViewFrameSchema = z
  .object({
    StartColumnIndex: z.intersection(
      StartColumnIndexSchema,
      z
        .any()
        .meta({
          description: 'The starting index for the range of columns to return in the view frame.',
        }),
    ),
    ColumnRange: z
      .intersection(
        ColumnRangeSchema,
        z
          .any()
          .meta({
            description:
              'The number of columns to include in the view frame, beginning with the <code>StartColumnIndex</code> value and ignoring any columns in the <code>HiddenColumns</code> list.',
          }),
      )
      .exactOptional(),
    HiddenColumns: z
      .intersection(
        HiddenColumnListSchema,
        z.any().meta({ description: 'A list of columns to hide in the view frame.' }),
      )
      .exactOptional(),
    StartRowIndex: z
      .intersection(
        StartRowIndexSchema,
        z
          .any()
          .meta({
            description: 'The starting index for the range of rows to return in the view frame.',
          }),
      )
      .exactOptional(),
    RowRange: z
      .intersection(
        RowRangeSchema,
        z
          .any()
          .meta({
            description:
              'The number of rows to include in the view frame, beginning with the <code>StartRowIndex</code> value.',
          }),
      )
      .exactOptional(),
    Analytics: z
      .intersection(
        AnalyticsModeSchema,
        z
          .any()
          .meta({
            description:
              'Controls if analytics computation is enabled or disabled. Enabled by default.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Represents the data being transformed during an action.' })
  .meta({ ref: 'ViewFrame' })

export type ViewFrame = z.infer<typeof ViewFrameSchema>

export const SendProjectSessionActionRequestSchema = z
  .object({
    Preview: z
      .intersection(
        PreviewSchema,
        z
          .any()
          .meta({
            description:
              'If true, the result of the recipe step will be returned, but not applied.',
          }),
      )
      .exactOptional(),
    RecipeStep: RecipeStepSchema.exactOptional(),
    StepIndex: z
      .intersection(
        StepIndexSchema,
        z
          .any()
          .meta({
            description:
              'The index from which to preview a step. This index is used to preview the result of steps that have already been applied, so that the resulting view frame is from earlier in the view frame stack.',
          }),
      )
      .exactOptional(),
    ClientSessionId: z
      .intersection(
        ClientSessionIdSchema,
        z
          .any()
          .meta({
            description:
              "A unique identifier for an interactive session that's currently open and ready for work. The action will be performed on this session.",
          }),
      )
      .exactOptional(),
    ViewFrame: ViewFrameSchema.exactOptional(),
  })
  .meta({ ref: 'SendProjectSessionActionRequest' })

export type SendProjectSessionActionRequest = z.infer<typeof SendProjectSessionActionRequestSchema>

export const StartJobRunRequestSchema = z.object({}).meta({ ref: 'StartJobRunRequest' })

export type StartJobRunRequest = z.infer<typeof StartJobRunRequestSchema>

export const StartProjectSessionRequestSchema = z
  .object({
    AssumeControl: z
      .intersection(
        AssumeControlSchema,
        z
          .any()
          .meta({
            description:
              'A value that, if true, enables you to take control of a session, even if a different client is currently accessing the project.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'StartProjectSessionRequest' })

export type StartProjectSessionRequest = z.infer<typeof StartProjectSessionRequestSchema>

export const StopJobRunRequestSchema = z.object({}).meta({ ref: 'StopJobRunRequest' })

export type StopJobRunRequest = z.infer<typeof StopJobRunRequestSchema>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(200).meta({ ref: 'TagKeyList' })

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z
  .object({
    Tags: z.intersection(
      TagMapSchema,
      z.any().meta({ description: 'One or more tags to be assigned to the resource.' }),
    ),
  })
  .meta({ ref: 'TagResourceRequest' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({}).meta({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateDatasetRequestSchema = z
  .object({
    Format: z
      .intersection(
        InputFormatSchema,
        z
          .any()
          .meta({
            description:
              'The file format of a dataset that is created from an Amazon S3 file or folder.',
          }),
      )
      .exactOptional(),
    FormatOptions: FormatOptionsSchema.exactOptional(),
    Input: InputSchema,
    PathOptions: z
      .intersection(
        PathOptionsSchema,
        z
          .any()
          .meta({
            description:
              'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateDatasetRequest' })

export type UpdateDatasetRequest = z.infer<typeof UpdateDatasetRequestSchema>

export const UpdateProfileJobRequestSchema = z
  .object({
    Configuration: z
      .intersection(
        ProfileConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
          }),
      )
      .exactOptional(),
    EncryptionKeyArn: z
      .intersection(
        EncryptionKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          }),
      )
      .exactOptional(),
    EncryptionMode: z
      .intersection(
        EncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LogSubscription: z
      .intersection(
        LogSubscriptionSchema,
        z
          .any()
          .meta({
            description:
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
          }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        MaxCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of compute nodes that DataBrew can use when the job processes data.',
          }),
      )
      .exactOptional(),
    MaxRetries: z
      .intersection(
        MaxRetriesSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of times to retry the job after a job run fails.',
          }),
      )
      .exactOptional(),
    OutputLocation: S3LocationSchema,
    ValidationConfigurations: z
      .intersection(
        ValidationConfigurationListSchema,
        z
          .any()
          .meta({
            description: 'List of validation configurations that are applied to the profile job.',
          }),
      )
      .exactOptional(),
    RoleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
        }),
    ),
    Timeout: z
      .intersection(
        TimeoutSchema,
        z
          .any()
          .meta({
            description:
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          }),
      )
      .exactOptional(),
    JobSample: z
      .intersection(
        JobSampleSchema,
        z
          .any()
          .meta({
            description:
              'Sample configuration for Profile Jobs only. Determines the number of rows on which the Profile job will be executed. If a JobSample value is not provided for profile jobs, the default value will be used. The default value is CUSTOM_ROWS for the mode parameter and 20000 for the size parameter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateProfileJobRequest' })

export type UpdateProfileJobRequest = z.infer<typeof UpdateProfileJobRequestSchema>

export const UpdateProjectRequestSchema = z
  .object({
    Sample: SampleSchema.exactOptional(),
    RoleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role to be assumed for this request.',
        }),
    ),
  })
  .meta({ ref: 'UpdateProjectRequest' })

export type UpdateProjectRequest = z.infer<typeof UpdateProjectRequestSchema>

export const UpdateRecipeJobRequestSchema = z
  .object({
    EncryptionKeyArn: z
      .intersection(
        EncryptionKeyArnSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
          }),
      )
      .exactOptional(),
    EncryptionMode: z
      .intersection(
        EncryptionModeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LogSubscription: z
      .intersection(
        LogSubscriptionSchema,
        z
          .any()
          .meta({
            description:
              'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
          }),
      )
      .exactOptional(),
    MaxCapacity: z
      .intersection(
        MaxCapacitySchema,
        z
          .any()
          .meta({
            description:
              'The maximum number of nodes that DataBrew can consume when the job processes data.',
          }),
      )
      .exactOptional(),
    MaxRetries: z
      .intersection(
        MaxRetriesSchema,
        z
          .any()
          .meta({
            description: 'The maximum number of times to retry the job after a job run fails.',
          }),
      )
      .exactOptional(),
    Outputs: z
      .intersection(
        OutputListSchema,
        z
          .any()
          .meta({
            description: 'One or more artifacts that represent the output from running the job. ',
          }),
      )
      .exactOptional(),
    DataCatalogOutputs: z
      .intersection(
        DataCatalogOutputListSchema,
        z
          .any()
          .meta({
            description:
              'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          }),
      )
      .exactOptional(),
    DatabaseOutputs: z
      .intersection(
        DatabaseOutputListSchema,
        z
          .any()
          .meta({
            description:
              'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
          }),
      )
      .exactOptional(),
    RoleArn: z.intersection(
      ArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
        }),
    ),
    Timeout: z
      .intersection(
        TimeoutSchema,
        z
          .any()
          .meta({
            description:
              "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateRecipeJobRequest' })

export type UpdateRecipeJobRequest = z.infer<typeof UpdateRecipeJobRequestSchema>

export const UpdateRecipeRequestSchema = z
  .object({
    Description: z
      .intersection(
        RecipeDescriptionSchema,
        z.any().meta({ description: 'A description of the recipe.' }),
      )
      .exactOptional(),
    Steps: z
      .intersection(
        RecipeStepListSchema,
        z
          .any()
          .meta({
            description:
              'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
          }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'UpdateRecipeRequest' })

export type UpdateRecipeRequest = z.infer<typeof UpdateRecipeRequestSchema>

export const UpdateRulesetRequestSchema = z
  .object({
    Description: z
      .intersection(
        RulesetDescriptionSchema,
        z.any().meta({ description: 'The description of the ruleset.' }),
      )
      .exactOptional(),
    Rules: z.intersection(
      RuleListSchema,
      z
        .any()
        .meta({
          description:
            'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
        }),
    ),
  })
  .meta({ ref: 'UpdateRulesetRequest' })

export type UpdateRulesetRequest = z.infer<typeof UpdateRulesetRequestSchema>

export const UpdateScheduleRequestSchema = z
  .object({
    JobNames: z
      .intersection(
        JobNameListSchema,
        z
          .any()
          .meta({
            description: 'The name or names of one or more jobs to be run for this schedule.',
          }),
      )
      .exactOptional(),
    CronExpression: z.intersection(
      CronExpressionSchema,
      z
        .any()
        .meta({
          description:
            'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
        }),
    ),
  })
  .meta({ ref: 'UpdateScheduleRequest' })

export type UpdateScheduleRequest = z.infer<typeof UpdateScheduleRequestSchema>

export const ValueReferenceSchema = z
  .string()
  .regex(/^:[A-Za-z0-9_]+$/)
  .min(2)
  .max(128)
  .meta({ ref: 'ValueReference' })

export type ValueReference = z.infer<typeof ValueReferenceSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
