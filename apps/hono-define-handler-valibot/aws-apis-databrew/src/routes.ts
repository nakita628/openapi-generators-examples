import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const RecipeNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type RecipeName = v.InferOutput<typeof RecipeNameSchema>

export const ErrorCodeSchema = v.pipe(v.string(), v.regex(/^[1-5][0-9][0-9]$/))

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const RecipeErrorMessageSchema = v.string()

export type RecipeErrorMessage = v.InferOutput<typeof RecipeErrorMessageSchema>

export const RecipeVersionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16))

export type RecipeVersion = v.InferOutput<typeof RecipeVersionSchema>

export const RecipeVersionErrorDetailSchema = v.pipe(
  v.partial(
    v.object({
      ErrorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(v.any(), v.description('The HTTP status code for the error.')),
      ]),
      ErrorMessage: v.intersect([
        RecipeErrorMessageSchema,
        v.pipe(v.any(), v.description('The text of the error message.')),
      ]),
      RecipeVersion: v.intersect([
        RecipeVersionSchema,
        v.pipe(
          v.any(),
          v.description('The identifier for the recipe version associated with this error.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents any errors encountered when attempting to delete multiple recipe versions.',
  ),
)

export type RecipeVersionErrorDetail = v.InferOutput<typeof RecipeVersionErrorDetailSchema>

export const RecipeErrorListSchema = v.array(RecipeVersionErrorDetailSchema)

export type RecipeErrorList = v.InferOutput<typeof RecipeErrorListSchema>

export const BatchDeleteRecipeVersionResponseSchema = v.object({
  Name: v.intersect([
    RecipeNameSchema,
    v.pipe(v.any(), v.description('The name of the recipe that was modified.')),
  ]),
  Errors: v.optional(
    v.intersect([
      RecipeErrorListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Errors, if any, that occurred while attempting to delete the recipe versions.',
        ),
      ),
    ]),
  ),
})

export type BatchDeleteRecipeVersionResponse = v.InferOutput<
  typeof BatchDeleteRecipeVersionResponseSchema
>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ValidationExceptionSchema = v.any()

export type ValidationException = v.InferOutput<typeof ValidationExceptionSchema>

export const DatasetNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type DatasetName = v.InferOutput<typeof DatasetNameSchema>

export const CreateDatasetResponseSchema = v.object({
  Name: v.intersect([
    DatasetNameSchema,
    v.pipe(v.any(), v.description('The name of the dataset that you created.')),
  ]),
})

export type CreateDatasetResponse = v.InferOutput<typeof CreateDatasetResponseSchema>

export const MultiLineSchema = v.boolean()

export type MultiLine = v.InferOutput<typeof MultiLineSchema>

export const JsonOptionsSchema = v.pipe(
  v.partial(
    v.object({
      MultiLine: v.intersect([
        MultiLineSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies whether JSON input contains embedded new line characters.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents the JSON-specific options that define how input is to be interpreted by Glue DataBrew.',
  ),
)

export type JsonOptions = v.InferOutput<typeof JsonOptionsSchema>

export const SheetNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(31))

export type SheetName = v.InferOutput<typeof SheetNameSchema>

export const SheetNameListSchema = v.pipe(v.array(SheetNameSchema), v.length(1))

export type SheetNameList = v.InferOutput<typeof SheetNameListSchema>

export const SheetIndexSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(200))

export type SheetIndex = v.InferOutput<typeof SheetIndexSchema>

export const SheetIndexListSchema = v.pipe(v.array(SheetIndexSchema), v.length(1))

export type SheetIndexList = v.InferOutput<typeof SheetIndexListSchema>

export const HeaderRowSchema = v.boolean()

export type HeaderRow = v.InferOutput<typeof HeaderRowSchema>

export const ExcelOptionsSchema = v.pipe(
  v.partial(
    v.object({
      SheetNames: v.intersect([
        SheetNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more named sheets in the Excel file that will be included in the dataset.',
          ),
        ),
      ]),
      SheetIndexes: v.intersect([
        SheetIndexListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more sheet numbers in the Excel file that will be included in the dataset.',
          ),
        ),
      ]),
      HeaderRow: v.intersect([
        HeaderRowSchema,
        v.pipe(
          v.any(),
          v.description(
            'A variable that specifies whether the first row in the file is parsed as the header. If this value is false, column names are auto-generated.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a set of options that define how DataBrew will interpret a Microsoft Excel file when creating a dataset from that file.',
  ),
)

export type ExcelOptions = v.InferOutput<typeof ExcelOptionsSchema>

export const DelimiterSchema = v.pipe(v.string(), v.codePoints(1))

export type Delimiter = v.InferOutput<typeof DelimiterSchema>

export const CsvOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Delimiter: v.intersect([
        DelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A single character that specifies the delimiter being used in the CSV file.',
          ),
        ),
      ]),
      HeaderRow: v.intersect([
        HeaderRowSchema,
        v.pipe(
          v.any(),
          v.description(
            'A variable that specifies whether the first row in the file is parsed as the header. If this value is false, column names are auto-generated.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a set of options that define how DataBrew will read a comma-separated value (CSV) file when creating a dataset from that file.',
  ),
)

export type CsvOptions = v.InferOutput<typeof CsvOptionsSchema>

export const BucketSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(63))

export type Bucket = v.InferOutput<typeof BucketSchema>

export const KeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1280))

export type Key = v.InferOutput<typeof KeySchema>

export const BucketOwnerSchema = v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12))

export type BucketOwner = v.InferOutput<typeof BucketOwnerSchema>

export const S3LocationSchema = v.pipe(
  v.object({
    Bucket: v.intersect([
      BucketSchema,
      v.pipe(v.any(), v.description('The Amazon S3 bucket name.')),
    ]),
    Key: v.optional(
      v.intersect([
        KeySchema,
        v.pipe(v.any(), v.description('The unique name of the object in the bucket.')),
      ]),
    ),
    BucketOwner: v.optional(
      v.intersect([
        BucketOwnerSchema,
        v.pipe(v.any(), v.description('The Amazon Web Services account ID of the bucket owner.')),
      ]),
    ),
  }),
  v.description(
    'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
  ),
)

export type S3Location = v.InferOutput<typeof S3LocationSchema>

export const CatalogIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type CatalogId = v.InferOutput<typeof CatalogIdSchema>

export const DatabaseNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type DatabaseName = v.InferOutput<typeof DatabaseNameSchema>

export const TableNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type TableName = v.InferOutput<typeof TableNameSchema>

export const DataCatalogInputDefinitionSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the Amazon Web Services account that holds the Data Catalog that stores the data.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      DatabaseNameSchema,
      v.pipe(v.any(), v.description('The name of a database in the Data Catalog.')),
    ]),
    TableName: v.intersect([
      TableNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a database table in the Data Catalog. This table corresponds to a DataBrew dataset.',
        ),
      ),
    ]),
    TempDirectory: v.optional(
      v.intersect([
        S3LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents an Amazon location where DataBrew can store intermediate results.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents how metadata stored in the Glue Data Catalog is defined in a DataBrew dataset. ',
  ),
)

export type DataCatalogInputDefinition = v.InferOutput<typeof DataCatalogInputDefinitionSchema>

export const GlueConnectionNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type GlueConnectionName = v.InferOutput<typeof GlueConnectionNameSchema>

export const DatabaseTableNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type DatabaseTableName = v.InferOutput<typeof DatabaseTableNameSchema>

export const QueryStringSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000))

export type QueryString = v.InferOutput<typeof QueryStringSchema>

export const DatabaseInputDefinitionSchema = v.pipe(
  v.object({
    GlueConnectionName: v.intersect([
      GlueConnectionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Glue Connection that stores the connection information for the target database.',
        ),
      ),
    ]),
    DatabaseTableName: v.optional(
      v.intersect([
        DatabaseTableNameSchema,
        v.pipe(v.any(), v.description('The table within the target database.')),
      ]),
    ),
    TempDirectory: v.optional(S3LocationSchema),
    QueryString: v.optional(
      v.intersect([
        QueryStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Custom SQL to run against the provided Glue connection. This SQL will be used as the input for DataBrew projects and jobs.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Connection information for dataset input files stored in a database.'),
)

export type DatabaseInputDefinition = v.InferOutput<typeof DatabaseInputDefinitionSchema>

export const ArnSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type Arn = v.InferOutput<typeof ArnSchema>

export const MetadataSchema = v.pipe(
  v.partial(
    v.object({
      SourceArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) associated with the dataset. Currently, DataBrew only supports ARNs from Amazon AppFlow.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains additional resource information needed for specific datasets.'),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const ExpressionSchema = v.pipe(
  v.string(),
  v.regex(/^[<>0-9A-Za-z_.,:)(!= ]+$/),
  v.minCodePoints(4),
  v.maxCodePoints(1024),
)

export type Expression = v.InferOutput<typeof ExpressionSchema>

export const ConditionValueSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type ConditionValue = v.InferOutput<typeof ConditionValueSchema>

export const ValuesMapSchema = v.record(v.string(), ConditionValueSchema)

export type ValuesMap = v.InferOutput<typeof ValuesMapSchema>

export const FilterExpressionSchema = v.pipe(
  v.object({
    Expression: v.intersect([
      ExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The expression which includes condition names followed by substitution variables, possibly grouped and combined with other conditions. For example, "(starts_with :prefix1 or starts_with :prefix2) and (ends_with :suffix1 or ends_with :suffix2)". Substitution variables should start with \':\' symbol.',
        ),
      ),
    ]),
    ValuesMap: v.intersect([
      ValuesMapSchema,
      v.pipe(
        v.any(),
        v.description(
          'The map of substitution variable names to their values used in this filter expression.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents a structure for defining parameter conditions. Supported conditions are described here: <a href="https://docs.aws.amazon.com/databrew/latest/dg/datasets.multiple-files.html#conditions.for.dynamic.datasets">Supported conditions for dynamic datasets</a> in the <i>Glue DataBrew Developer Guide</i>.',
  ),
)

export type FilterExpression = v.InferOutput<typeof FilterExpressionSchema>

export const MaxFilesSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type MaxFiles = v.InferOutput<typeof MaxFilesSchema>

export const OrderedBySchema = v.literal('LAST_MODIFIED_DATE')

export type OrderedBy = v.InferOutput<typeof OrderedBySchema>

export const OrderSchema = v.picklist(['DESCENDING', 'ASCENDING'])

export type Order = v.InferOutput<typeof OrderSchema>

export const FilesLimitSchema = v.pipe(
  v.object({
    MaxFiles: v.intersect([
      MaxFilesSchema,
      v.pipe(v.any(), v.description('The number of Amazon S3 files to select.')),
    ]),
    OrderedBy: v.optional(
      v.intersect([
        OrderedBySchema,
        v.pipe(
          v.any(),
          v.description(
            "A criteria to use for Amazon S3 files sorting before their selection. By default uses LAST_MODIFIED_DATE as a sorting criteria. Currently it's the only allowed value.",
          ),
        ),
      ]),
    ),
    Order: v.optional(
      v.intersect([
        OrderSchema,
        v.pipe(
          v.any(),
          v.description(
            'A criteria to use for Amazon S3 files sorting before their selection. By default uses DESCENDING order, i.e. most recent files are selected first. Another possible value is ASCENDING.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a limit imposed on number of Amazon S3 files that should be selected for a dataset from a connected Amazon S3 path.',
  ),
)

export type FilesLimit = v.InferOutput<typeof FilesLimitSchema>

export const PathParameterNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type PathParameterName = v.InferOutput<typeof PathParameterNameSchema>

export const ParameterTypeSchema = v.picklist(['Datetime', 'Number', 'String'])

export type ParameterType = v.InferOutput<typeof ParameterTypeSchema>

export const DatetimeFormatSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100))

export type DatetimeFormat = v.InferOutput<typeof DatetimeFormatSchema>

export const TimezoneOffsetSchema = v.pipe(
  v.string(),
  v.regex(/^(Z|[-+](\d|\d{2}|\d{2}:?\d{2}))$/),
  v.minCodePoints(1),
  v.maxCodePoints(6),
)

export type TimezoneOffset = v.InferOutput<typeof TimezoneOffsetSchema>

export const LocaleCodeSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9_\.#@\-]+$/),
  v.minCodePoints(2),
  v.maxCodePoints(100),
)

export type LocaleCode = v.InferOutput<typeof LocaleCodeSchema>

export const DatetimeOptionsSchema = v.pipe(
  v.object({
    Format: v.intersect([
      DatetimeFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          'Required option, that defines the datetime format used for a date parameter in the Amazon S3 path. Should use only supported datetime specifiers and separation characters, all literal a-z or A-Z characters should be escaped with single quotes. E.g. "MM.dd.yyyy-\'at\'-HH:mm".',
        ),
      ),
    ]),
    TimezoneOffset: v.optional(
      v.intersect([
        TimezoneOffsetSchema,
        v.pipe(
          v.any(),
          v.description(
            "Optional value for a timezone offset of the datetime parameter value in the Amazon S3 path. Shouldn't be used if Format for this parameter includes timezone fields. If no offset specified, UTC is assumed.",
          ),
        ),
      ]),
    ),
    LocaleCode: v.optional(
      v.intersect([
        LocaleCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional value for a non-US locale code, needed for correct interpretation of some date formats.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents additional options for correct interpretation of datetime parameters used in the Amazon S3 path of a dataset.',
  ),
)

export type DatetimeOptions = v.InferOutput<typeof DatetimeOptionsSchema>

export const CreateColumnSchema = v.boolean()

export type CreateColumn = v.InferOutput<typeof CreateColumnSchema>

export const DatasetParameterSchema = v.pipe(
  v.object({
    Name: v.intersect([
      PathParameterNameSchema,
      v.pipe(
        v.any(),
        v.description("The name of the parameter that is used in the dataset's Amazon S3 path."),
      ),
    ]),
    Type: v.intersect([
      ParameterTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          "The type of the dataset parameter, can be one of a 'String', 'Number' or 'Datetime'.",
        ),
      ),
    ]),
    DatetimeOptions: v.optional(
      v.intersect([
        DatetimeOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Additional parameter options such as a format and a timezone. Required for datetime parameters.',
          ),
        ),
      ]),
    ),
    CreateColumn: v.optional(
      v.intersect([
        CreateColumnSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional boolean value that defines whether the captured value of this parameter should be used to create a new column in a dataset.',
          ),
        ),
      ]),
    ),
    Filter: v.optional(
      v.intersect([
        FilterExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The optional filter expression structure to apply additional matching criteria to the parameter.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a dataset parameter that defines type and conditions for a parameter in the Amazon S3 path of the dataset.',
  ),
)

export type DatasetParameter = v.InferOutput<typeof DatasetParameterSchema>

export const PathParametersMapSchema = v.pipe(
  v.record(v.string(), DatasetParameterSchema),
  v.description(
    'A structure that map names of parameters used in the Amazon S3 path of a dataset to their definitions. A definition includes parameter type and conditions.',
  ),
)

export type PathParametersMap = v.InferOutput<typeof PathParametersMapSchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ServiceQuotaExceededExceptionSchema = v.any()

export type ServiceQuotaExceededException = v.InferOutput<
  typeof ServiceQuotaExceededExceptionSchema
>

export const JobNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240))

export type JobName = v.InferOutput<typeof JobNameSchema>

export const CreateProfileJobResponseSchema = v.object({
  Name: v.intersect([
    JobNameSchema,
    v.pipe(v.any(), v.description('The name of the job that was created.')),
  ]),
})

export type CreateProfileJobResponse = v.InferOutput<typeof CreateProfileJobResponseSchema>

export const StatisticSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Z\_]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type Statistic = v.InferOutput<typeof StatisticSchema>

export const StatisticListSchema = v.pipe(v.array(StatisticSchema), v.minLength(1))

export type StatisticList = v.InferOutput<typeof StatisticListSchema>

export const ParameterValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768))

export type ParameterValue = v.InferOutput<typeof ParameterValueSchema>

export const ParameterMapSchema = v.record(v.string(), ParameterValueSchema)

export type ParameterMap = v.InferOutput<typeof ParameterMapSchema>

export const StatisticOverrideSchema = v.pipe(
  v.object({
    Statistic: v.intersect([
      StatisticSchema,
      v.pipe(v.any(), v.description('The name of an evaluation')),
    ]),
    Parameters: v.intersect([
      ParameterMapSchema,
      v.pipe(
        v.any(),
        v.description('A map that includes overrides of an evaluation’s parameters.'),
      ),
    ]),
  }),
  v.description('Override of a particular evaluation for a profile job. '),
)

export type StatisticOverride = v.InferOutput<typeof StatisticOverrideSchema>

export const StatisticOverrideListSchema = v.pipe(v.array(StatisticOverrideSchema), v.minLength(1))

export type StatisticOverrideList = v.InferOutput<typeof StatisticOverrideListSchema>

export const StatisticsConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      IncludedStatistics: v.intersect([
        StatisticListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of included evaluations. When the list is undefined, all supported evaluations will be included.',
          ),
        ),
      ]),
      Overrides: v.intersect([
        StatisticOverrideListSchema,
        v.pipe(v.any(), v.description('List of overrides for evaluations.')),
      ]),
    }),
  ),
  v.description(
    'Configuration of evaluations for a profile job. This configuration can be used to select evaluations and override the parameters of selected evaluations. ',
  ),
)

export type StatisticsConfiguration = v.InferOutput<typeof StatisticsConfigurationSchema>

export const ColumnNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type ColumnName = v.InferOutput<typeof ColumnNameSchema>

export const ColumnSelectorSchema = v.pipe(
  v.partial(
    v.object({
      Regex: v.intersect([
        ColumnNameSchema,
        v.pipe(
          v.any(),
          v.description('A regular expression for selecting a column from a dataset.'),
        ),
      ]),
      Name: v.intersect([
        ColumnNameSchema,
        v.pipe(v.any(), v.description('The name of a column from a dataset.')),
      ]),
    }),
  ),
  v.description(
    'Selector of a column from a dataset for profile job configuration. One selector includes either a column name or a regular expression.',
  ),
)

export type ColumnSelector = v.InferOutput<typeof ColumnSelectorSchema>

export const ColumnSelectorListSchema = v.pipe(v.array(ColumnSelectorSchema), v.minLength(1))

export type ColumnSelectorList = v.InferOutput<typeof ColumnSelectorListSchema>

export const ColumnStatisticsConfigurationSchema = v.pipe(
  v.object({
    Selectors: v.optional(
      v.intersect([
        ColumnSelectorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of column selectors. Selectors can be used to select columns from the dataset. When selectors are undefined, configuration will be applied to all supported columns. ',
          ),
        ),
      ]),
    ),
    Statistics: v.intersect([
      StatisticsConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration for evaluations. Statistics can be used to select evaluations and override parameters of evaluations. ',
        ),
      ),
    ]),
  }),
  v.description(
    'Configuration for column evaluations for a profile job. ColumnStatisticsConfiguration can be used to select evaluations and override parameters of evaluations for particular columns. ',
  ),
)

export type ColumnStatisticsConfiguration = v.InferOutput<
  typeof ColumnStatisticsConfigurationSchema
>

export const ColumnStatisticsConfigurationListSchema = v.pipe(
  v.array(ColumnStatisticsConfigurationSchema),
  v.minLength(1),
)

export type ColumnStatisticsConfigurationList = v.InferOutput<
  typeof ColumnStatisticsConfigurationListSchema
>

export const EntityTypeSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Z_][A-Z\\d_]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type EntityType = v.InferOutput<typeof EntityTypeSchema>

export const EntityTypeListSchema = v.pipe(v.array(EntityTypeSchema), v.minLength(1))

export type EntityTypeList = v.InferOutput<typeof EntityTypeListSchema>

export const AllowedStatisticsSchema = v.pipe(
  v.object({
    Statistics: v.intersect([
      StatisticListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more column statistics to allow for columns that contain detected entities.',
        ),
      ),
    ]),
  }),
  v.description(
    'Configuration of statistics that are allowed to be run on columns that contain detected entities. When undefined, no statistics will be computed on columns that contain detected entities.',
  ),
)

export type AllowedStatistics = v.InferOutput<typeof AllowedStatisticsSchema>

export const AllowedStatisticListSchema = v.pipe(v.array(AllowedStatisticsSchema), v.minLength(1))

export type AllowedStatisticList = v.InferOutput<typeof AllowedStatisticListSchema>

export const EntityDetectorConfigurationSchema = v.pipe(
  v.object({
    EntityTypes: v.intersect([
      EntityTypeListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Entity types to detect. Can be any of the following:</p> <ul> <li> <p>USA_SSN</p> </li> <li> <p>EMAIL</p> </li> <li> <p>USA_ITIN</p> </li> <li> <p>USA_PASSPORT_NUMBER</p> </li> <li> <p>PHONE_NUMBER</p> </li> <li> <p>USA_DRIVING_LICENSE</p> </li> <li> <p>BANK_ACCOUNT</p> </li> <li> <p>CREDIT_CARD</p> </li> <li> <p>IP_ADDRESS</p> </li> <li> <p>MAC_ADDRESS</p> </li> <li> <p>USA_DEA_NUMBER</p> </li> <li> <p>USA_HCPCS_CODE</p> </li> <li> <p>USA_NATIONAL_PROVIDER_IDENTIFIER</p> </li> <li> <p>USA_NATIONAL_DRUG_CODE</p> </li> <li> <p>USA_HEALTH_INSURANCE_CLAIM_NUMBER</p> </li> <li> <p>USA_MEDICARE_BENEFICIARY_IDENTIFIER</p> </li> <li> <p>USA_CPT_CODE</p> </li> <li> <p>PERSON_NAME</p> </li> <li> <p>DATE</p> </li> </ul> <p>The Entity type group USA_ALL is also supported, and includes all of the above entity types except PERSON_NAME and DATE.</p>',
        ),
      ),
    ]),
    AllowedStatistics: v.optional(
      v.intersect([
        AllowedStatisticListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration of statistics that are allowed to be run on columns that contain detected entities. When undefined, no statistics will be computed on columns that contain detected entities.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
  ),
)

export type EntityDetectorConfiguration = v.InferOutput<typeof EntityDetectorConfigurationSchema>

export const ValidationModeSchema = v.literal('CHECK_ALL')

export type ValidationMode = v.InferOutput<typeof ValidationModeSchema>

export const ValidationConfigurationSchema = v.pipe(
  v.object({
    RulesetArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) for the ruleset to be validated in the profile job. The TargetArn of the selected ruleset should be the same as the Amazon Resource Name (ARN) of the dataset that is associated with the profile job.',
        ),
      ),
    ]),
    ValidationMode: v.optional(
      v.intersect([
        ValidationModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Mode of data quality validation. Default mode is “CHECK_ALL” which verifies all rules defined in the selected ruleset.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Configuration for data quality validation. Used to select the Rulesets and Validation Mode to be used in the profile job. When ValidationConfiguration is null, the profile job will run without data quality validation.',
  ),
)

export type ValidationConfiguration = v.InferOutput<typeof ValidationConfigurationSchema>

export const SampleModeSchema = v.picklist(['FULL_DATASET', 'CUSTOM_ROWS'])

export type SampleMode = v.InferOutput<typeof SampleModeSchema>

export const JobSizeSchema = v.pipe(v.number(), v.integer())

export type JobSize = v.InferOutput<typeof JobSizeSchema>

export const ProjectNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type ProjectName = v.InferOutput<typeof ProjectNameSchema>

export const CreateProjectResponseSchema = v.object({
  Name: v.intersect([
    ProjectNameSchema,
    v.pipe(v.any(), v.description('The name of the project that you created.')),
  ]),
})

export type CreateProjectResponse = v.InferOutput<typeof CreateProjectResponseSchema>

export const SampleSizeSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5000))

export type SampleSize = v.InferOutput<typeof SampleSizeSchema>

export const SampleTypeSchema = v.picklist(['FIRST_N', 'LAST_N', 'RANDOM'])

export type SampleType = v.InferOutput<typeof SampleTypeSchema>

export const InternalServerExceptionSchema = v.any()

export type InternalServerException = v.InferOutput<typeof InternalServerExceptionSchema>

export const CreateRecipeResponseSchema = v.object({
  Name: v.intersect([
    RecipeNameSchema,
    v.pipe(v.any(), v.description('The name of the recipe that you created.')),
  ]),
})

export type CreateRecipeResponse = v.InferOutput<typeof CreateRecipeResponseSchema>

export const OperationSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Z\_]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type Operation = v.InferOutput<typeof OperationSchema>

export const RecipeActionSchema = v.pipe(
  v.object({
    Operation: v.intersect([
      OperationSchema,
      v.pipe(
        v.any(),
        v.description('The name of a valid DataBrew transformation to be performed on the data.'),
      ),
    ]),
    Parameters: v.optional(
      v.intersect([
        ParameterMapSchema,
        v.pipe(v.any(), v.description('Contextual parameters for the transformation.')),
      ]),
    ),
  }),
  v.description(
    'Represents a transformation and associated parameters that are used to apply a change to a DataBrew dataset. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions-reference.html">Recipe actions reference</a>.',
  ),
)

export type RecipeAction = v.InferOutput<typeof RecipeActionSchema>

export const ConditionSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Z\_]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const TargetColumnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type TargetColumn = v.InferOutput<typeof TargetColumnSchema>

export const ConditionExpressionSchema = v.pipe(
  v.object({
    Condition: v.intersect([
      ConditionSchema,
      v.pipe(
        v.any(),
        v.description(
          'A specific condition to apply to a recipe action. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/recipes.html#recipes.structure">Recipe structure</a> in the <i>Glue DataBrew Developer Guide</i>.',
        ),
      ),
    ]),
    Value: v.optional(
      v.intersect([
        ConditionValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that the condition must evaluate to for the condition to succeed.',
          ),
        ),
      ]),
    ),
    TargetColumn: v.intersect([
      TargetColumnSchema,
      v.pipe(v.any(), v.description('A column to apply this condition to.')),
    ]),
  }),
  v.description(
    '<p>Represents an individual condition that evaluates to true or false.</p> <p>Conditions are used with recipe actions. The action is only performed for column values where the condition evaluates to true.</p> <p>If a recipe requires more than one condition, then the recipe must specify multiple <code>ConditionExpression</code> elements. Each condition is applied to the rows in a dataset first, before the recipe action is performed.</p>',
  ),
)

export type ConditionExpression = v.InferOutput<typeof ConditionExpressionSchema>

export const ConditionExpressionListSchema = v.array(ConditionExpressionSchema)

export type ConditionExpressionList = v.InferOutput<typeof ConditionExpressionListSchema>

export const RecipeStepSchema = v.pipe(
  v.object({
    Action: v.intersect([
      RecipeActionSchema,
      v.pipe(v.any(), v.description('The particular action to be performed in the recipe step.')),
    ]),
    ConditionExpressions: v.optional(
      v.intersect([
        ConditionExpressionListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>One or more conditions that must be met for the recipe step to succeed.</p> <note> <p>All of the conditions in the array must be met. In other words, all of the conditions must be combined using a logical AND operation.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents a single step from a DataBrew recipe to be performed.'),
)

export type RecipeStep = v.InferOutput<typeof RecipeStepSchema>

export const CreateRecipeJobResponseSchema = v.object({
  Name: v.intersect([
    JobNameSchema,
    v.pipe(v.any(), v.description('The name of the job that you created.')),
  ]),
})

export type CreateRecipeJobResponse = v.InferOutput<typeof CreateRecipeJobResponseSchema>

export const CompressionFormatSchema = v.picklist([
  'GZIP',
  'LZ4',
  'SNAPPY',
  'BZIP2',
  'DEFLATE',
  'LZO',
  'BROTLI',
  'ZSTD',
  'ZLIB',
])

export type CompressionFormat = v.InferOutput<typeof CompressionFormatSchema>

export const OutputFormatSchema = v.picklist([
  'CSV',
  'JSON',
  'PARQUET',
  'GLUEPARQUET',
  'AVRO',
  'ORC',
  'XML',
  'TABLEAUHYPER',
])

export type OutputFormat = v.InferOutput<typeof OutputFormatSchema>

export const ColumnNameListSchema = v.pipe(v.array(ColumnNameSchema), v.maxLength(200))

export type ColumnNameList = v.InferOutput<typeof ColumnNameListSchema>

export const OverwriteOutputSchema = v.boolean()

export type OverwriteOutput = v.InferOutput<typeof OverwriteOutputSchema>

export const CsvOutputOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Delimiter: v.intersect([
        DelimiterSchema,
        v.pipe(
          v.any(),
          v.description(
            'A single character that specifies the delimiter used to create CSV job output.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a set of options that define how DataBrew will write a comma-separated value (CSV) file.',
  ),
)

export type CsvOutputOptions = v.InferOutput<typeof CsvOutputOptionsSchema>

export const OutputFormatOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Csv: v.intersect([
        CsvOutputOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a set of options that define the structure of comma-separated value (CSV) job output.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a set of options that define the structure of comma-separated (CSV) job output.',
  ),
)

export type OutputFormatOptions = v.InferOutput<typeof OutputFormatOptionsSchema>

export const MaxOutputFilesSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(999))

export type MaxOutputFiles = v.InferOutput<typeof MaxOutputFilesSchema>

export const OutputSchema = v.pipe(
  v.object({
    CompressionFormat: v.optional(
      v.intersect([
        CompressionFormatSchema,
        v.pipe(
          v.any(),
          v.description('The compression algorithm used to compress the output text of the job.'),
        ),
      ]),
    ),
    Format: v.optional(
      v.intersect([
        OutputFormatSchema,
        v.pipe(v.any(), v.description('The data format of the output of the job.')),
      ]),
    ),
    PartitionColumns: v.optional(
      v.intersect([
        ColumnNameListSchema,
        v.pipe(
          v.any(),
          v.description('The names of one or more partition columns for the output of the job.'),
        ),
      ]),
    ),
    Location: v.intersect([
      S3LocationSchema,
      v.pipe(v.any(), v.description('The location in Amazon S3 where the job writes its output.')),
    ]),
    Overwrite: v.optional(
      v.intersect([
        OverwriteOutputSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that, if true, means that any data in the location specified for output is overwritten with new output.',
          ),
        ),
      ]),
    ),
    FormatOptions: v.optional(
      v.intersect([
        OutputFormatOptionsSchema,
        v.pipe(
          v.any(),
          v.description('Represents options that define how DataBrew formats job output files.'),
        ),
      ]),
    ),
    MaxOutputFiles: v.optional(
      v.intersect([
        MaxOutputFilesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Maximum number of files to be generated by the job and written to the output folder. For output partitioned by column(s), the MaxOutputFiles value is the maximum number of files per partition.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents options that specify how and where in Amazon S3 DataBrew writes the output generated by recipe jobs or profile jobs.',
  ),
)

export type Output = v.InferOutput<typeof OutputSchema>

export const S3TableOutputOptionsSchema = v.pipe(
  v.object({
    Location: v.intersect([
      S3LocationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents an Amazon S3 location (bucket name and object key) where DataBrew can write output from a job.',
        ),
      ),
    ]),
  }),
  v.description(
    'Represents options that specify how and where DataBrew writes the Amazon S3 output generated by recipe jobs.',
  ),
)

export type S3TableOutputOptions = v.InferOutput<typeof S3TableOutputOptionsSchema>

export const DatabaseTableOutputOptionsSchema = v.pipe(
  v.object({
    TempDirectory: v.optional(
      v.intersect([
        S3LocationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents an Amazon S3 location (bucket name and object key) where DataBrew can store intermediate results.',
          ),
        ),
      ]),
    ),
    TableName: v.intersect([
      DatabaseTableNameSchema,
      v.pipe(
        v.any(),
        v.description('A prefix for the name of a table DataBrew will create in the database.'),
      ),
    ]),
  }),
  v.description(
    'Represents options that specify how and where DataBrew writes the database output generated by recipe jobs.',
  ),
)

export type DatabaseTableOutputOptions = v.InferOutput<typeof DatabaseTableOutputOptionsSchema>

export const DataCatalogOutputSchema = v.pipe(
  v.object({
    CatalogId: v.optional(
      v.intersect([
        CatalogIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The unique identifier of the Amazon Web Services account that holds the Data Catalog that stores the data.',
          ),
        ),
      ]),
    ),
    DatabaseName: v.intersect([
      DatabaseNameSchema,
      v.pipe(v.any(), v.description('The name of a database in the Data Catalog.')),
    ]),
    TableName: v.intersect([
      TableNameSchema,
      v.pipe(v.any(), v.description('The name of a table in the Data Catalog.')),
    ]),
    S3Options: v.optional(
      v.intersect([
        S3TableOutputOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents options that specify how and where DataBrew writes the Amazon S3 output generated by recipe jobs.',
          ),
        ),
      ]),
    ),
    DatabaseOptions: v.optional(
      v.intersect([
        DatabaseTableOutputOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents options that specify how and where DataBrew writes the database output generated by recipe jobs.',
          ),
        ),
      ]),
    ),
    Overwrite: v.optional(
      v.intersect([
        OverwriteOutputSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that, if true, means that any data in the location specified for output is overwritten with new output. Not supported with DatabaseOptions.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents options that specify how and where in the Glue Data Catalog DataBrew writes the output generated by recipe jobs.',
  ),
)

export type DataCatalogOutput = v.InferOutput<typeof DataCatalogOutputSchema>

export const DatabaseOutputModeSchema = v.literal('NEW_TABLE')

export type DatabaseOutputMode = v.InferOutput<typeof DatabaseOutputModeSchema>

export const DatabaseOutputSchema = v.pipe(
  v.object({
    GlueConnectionName: v.intersect([
      GlueConnectionNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Glue connection that stores the connection information for the target database.',
        ),
      ),
    ]),
    DatabaseOptions: v.intersect([
      DatabaseTableOutputOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents options that specify how and where DataBrew writes the database output generated by recipe jobs.',
        ),
      ),
    ]),
    DatabaseOutputMode: v.optional(
      v.intersect([
        DatabaseOutputModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The output mode to write into the database. Currently supported option: NEW_TABLE.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a JDBC database output object which defines the output destination for a DataBrew recipe job to write into.',
  ),
)

export type DatabaseOutput = v.InferOutput<typeof DatabaseOutputSchema>

export const RulesetNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type RulesetName = v.InferOutput<typeof RulesetNameSchema>

export const CreateRulesetResponseSchema = v.object({
  Name: v.intersect([
    RulesetNameSchema,
    v.pipe(v.any(), v.description('The unique name of the created ruleset.')),
  ]),
})

export type CreateRulesetResponse = v.InferOutput<typeof CreateRulesetResponseSchema>

export const RuleNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type RuleName = v.InferOutput<typeof RuleNameSchema>

export const DisabledSchema = v.boolean()

export type Disabled = v.InferOutput<typeof DisabledSchema>

export const ThresholdValueSchema = v.pipe(v.number(), v.minValue(0))

export type ThresholdValue = v.InferOutput<typeof ThresholdValueSchema>

export const ThresholdTypeSchema = v.picklist([
  'GREATER_THAN_OR_EQUAL',
  'LESS_THAN_OR_EQUAL',
  'GREATER_THAN',
  'LESS_THAN',
])

export type ThresholdType = v.InferOutput<typeof ThresholdTypeSchema>

export const ThresholdUnitSchema = v.picklist(['COUNT', 'PERCENTAGE'])

export type ThresholdUnit = v.InferOutput<typeof ThresholdUnitSchema>

export const ThresholdSchema = v.pipe(
  v.object({
    Value: v.intersect([
      ThresholdValueSchema,
      v.pipe(v.any(), v.description('The value of a threshold.')),
    ]),
    Type: v.optional(
      v.intersect([
        ThresholdTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of a threshold. Used for comparison of an actual count of rows that satisfy the rule to the threshold value.',
          ),
        ),
      ]),
    ),
    Unit: v.optional(
      v.intersect([
        ThresholdUnitSchema,
        v.pipe(
          v.any(),
          v.description(
            'Unit of threshold value. Can be either a COUNT or PERCENTAGE of the full sample size used for validation.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'The threshold used with a non-aggregate check expression. The non-aggregate check expression will be applied to each row in a specific column. Then the threshold will be used to determine whether the validation succeeds.',
  ),
)

export type Threshold = v.InferOutput<typeof ThresholdSchema>

export const RuleSchema = v.pipe(
  v.object({
    Name: v.intersect([RuleNameSchema, v.pipe(v.any(), v.description('The name of the rule.'))]),
    Disabled: v.optional(
      v.intersect([
        DisabledSchema,
        v.pipe(
          v.any(),
          v.description(
            'A value that specifies whether the rule is disabled. Once a rule is disabled, a profile job will not validate it during a job run. Default value is false.',
          ),
        ),
      ]),
    ),
    CheckExpression: v.intersect([
      ExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The expression which includes column references, condition names followed by variable references, possibly grouped and combined with other conditions. For example, <code>(:col1 starts_with :prefix1 or :col1 starts_with :prefix2) and (:col1 ends_with :suffix1 or :col1 ends_with :suffix2)</code>. Column and value references are substitution variables that should start with the ':' symbol. Depending on the context, substitution variables' values can be either an actual value or a column name. These values are defined in the SubstitutionMap. If a CheckExpression starts with a column reference, then ColumnSelectors in the rule should be null. If ColumnSelectors has been defined, then there should be no column reference in the left side of a condition, for example, <code>is_between :val1 and :val2</code>.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/databrew/latest/dg/profile.data-quality-available-checks.html\">Available checks</a> </p>",
        ),
      ),
    ]),
    SubstitutionMap: v.optional(
      v.intersect([
        ValuesMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'The map of substitution variable names to their values used in a check expression. Variable names should start with a \':\' (colon). Variable values can either be actual values or column names. To differentiate between the two, column names should be enclosed in backticks, for example, <code>":col1": "`Column A`".</code> ',
          ),
        ),
      ]),
    ),
    Threshold: v.optional(
      v.intersect([
        ThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The threshold used with a non-aggregate check expression. Non-aggregate check expressions will be applied to each row in a specific column, and the threshold will be used to determine whether the validation succeeds.',
          ),
        ),
      ]),
    ),
    ColumnSelectors: v.optional(
      v.intersect([
        ColumnSelectorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of column selectors. Selectors can be used to select columns using a name or regular expression from the dataset. Rule will be applied to selected columns.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents a single data quality requirement that should be validated in the scope of this dataset.',
  ),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const ScheduleNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type ScheduleName = v.InferOutput<typeof ScheduleNameSchema>

export const CreateScheduleResponseSchema = v.object({
  Name: v.intersect([
    ScheduleNameSchema,
    v.pipe(v.any(), v.description('The name of the schedule that was created.')),
  ]),
})

export type CreateScheduleResponse = v.InferOutput<typeof CreateScheduleResponseSchema>

export const DeleteDatasetResponseSchema = v.object({
  Name: v.intersect([
    DatasetNameSchema,
    v.pipe(v.any(), v.description('The name of the dataset that you deleted.')),
  ]),
})

export type DeleteDatasetResponse = v.InferOutput<typeof DeleteDatasetResponseSchema>

export const DeleteJobResponseSchema = v.object({
  Name: v.intersect([
    JobNameSchema,
    v.pipe(v.any(), v.description('The name of the job that you deleted.')),
  ]),
})

export type DeleteJobResponse = v.InferOutput<typeof DeleteJobResponseSchema>

export const DeleteProjectResponseSchema = v.object({
  Name: v.intersect([
    ProjectNameSchema,
    v.pipe(v.any(), v.description('The name of the project that you deleted.')),
  ]),
})

export type DeleteProjectResponse = v.InferOutput<typeof DeleteProjectResponseSchema>

export const DeleteRecipeVersionResponseSchema = v.object({
  Name: v.intersect([
    RecipeNameSchema,
    v.pipe(v.any(), v.description('The name of the recipe that was deleted.')),
  ]),
  RecipeVersion: v.intersect([
    RecipeVersionSchema,
    v.pipe(v.any(), v.description('The version of the recipe that was deleted.')),
  ]),
})

export type DeleteRecipeVersionResponse = v.InferOutput<typeof DeleteRecipeVersionResponseSchema>

export const DeleteRulesetResponseSchema = v.object({
  Name: v.intersect([
    RulesetNameSchema,
    v.pipe(v.any(), v.description('The name of the deleted ruleset.')),
  ]),
})

export type DeleteRulesetResponse = v.InferOutput<typeof DeleteRulesetResponseSchema>

export const DeleteScheduleResponseSchema = v.object({
  Name: v.intersect([
    ScheduleNameSchema,
    v.pipe(v.any(), v.description('The name of the schedule that was deleted.')),
  ]),
})

export type DeleteScheduleResponse = v.InferOutput<typeof DeleteScheduleResponseSchema>

export const CreatedBySchema = v.string()

export type CreatedBy = v.InferOutput<typeof CreatedBySchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const InputFormatSchema = v.picklist(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC'])

export type InputFormat = v.InferOutput<typeof InputFormatSchema>

export const FormatOptionsSchema = v.pipe(
  v.partial(
    v.object({
      Json: v.intersect([
        JsonOptionsSchema,
        v.pipe(
          v.any(),
          v.description('Options that define how JSON input is to be interpreted by DataBrew.'),
        ),
      ]),
      Excel: v.intersect([
        ExcelOptionsSchema,
        v.pipe(
          v.any(),
          v.description('Options that define how Excel input is to be interpreted by DataBrew.'),
        ),
      ]),
      Csv: v.intersect([
        CsvOptionsSchema,
        v.pipe(
          v.any(),
          v.description('Options that define how CSV input is to be interpreted by DataBrew.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
  ),
)

export type FormatOptions = v.InferOutput<typeof FormatOptionsSchema>

export const InputSchema = v.pipe(
  v.partial(
    v.object({
      S3InputDefinition: v.intersect([
        S3LocationSchema,
        v.pipe(v.any(), v.description('The Amazon S3 location where the data is stored.')),
      ]),
      DataCatalogInputDefinition: v.intersect([
        DataCatalogInputDefinitionSchema,
        v.pipe(v.any(), v.description('The Glue Data Catalog parameters for the data.')),
      ]),
      DatabaseInputDefinition: v.intersect([
        DatabaseInputDefinitionSchema,
        v.pipe(
          v.any(),
          v.description('Connection information for dataset input files stored in a database.'),
        ),
      ]),
      Metadata: v.intersect([
        MetadataSchema,
        v.pipe(
          v.any(),
          v.description('Contains additional resource information needed for specific datasets.'),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
  ),
)

export type Input = v.InferOutput<typeof InputSchema>

export const LastModifiedBySchema = v.string()

export type LastModifiedBy = v.InferOutput<typeof LastModifiedBySchema>

export const SourceSchema = v.picklist(['S3', 'DATA-CATALOG', 'DATABASE'])

export type Source = v.InferOutput<typeof SourceSchema>

export const PathOptionsSchema = v.pipe(
  v.partial(
    v.object({
      LastModifiedDateCondition: v.intersect([
        FilterExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
          ),
        ),
      ]),
      FilesLimit: v.intersect([
        FilesLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'If provided, this structure imposes a limit on a number of files that should be selected.',
          ),
        ),
      ]),
      Parameters: v.intersect([
        PathParametersMapSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
  ),
)

export type PathOptions = v.InferOutput<typeof PathOptionsSchema>

export const TagMapSchema = v.record(v.string(), TagValueSchema)

export type TagMap = v.InferOutput<typeof TagMapSchema>

export const DescribeDatasetResponseSchema = v.object({
  CreatedBy: v.optional(
    v.intersect([
      CreatedBySchema,
      v.pipe(
        v.any(),
        v.description('The identifier (user name) of the user who created the dataset.'),
      ),
    ]),
  ),
  CreateDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time that the dataset was created.')),
    ]),
  ),
  Name: v.intersect([
    DatasetNameSchema,
    v.pipe(v.any(), v.description('The name of the dataset.')),
  ]),
  Format: v.optional(
    v.intersect([
      InputFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          'The file format of a dataset that is created from an Amazon S3 file or folder.',
        ),
      ),
    ]),
  ),
  FormatOptions: v.optional(FormatOptionsSchema),
  Input: InputSchema,
  LastModifiedDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time that the dataset was last modified.')),
    ]),
  ),
  LastModifiedBy: v.optional(
    v.intersect([
      LastModifiedBySchema,
      v.pipe(
        v.any(),
        v.description('The identifier (user name) of the user who last modified the dataset.'),
      ),
    ]),
  ),
  Source: v.optional(
    v.intersect([
      SourceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The location of the data for this dataset, Amazon S3 or the Glue Data Catalog.',
        ),
      ),
    ]),
  ),
  PathOptions: v.optional(
    v.intersect([
      PathOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Metadata tags associated with this dataset.')),
    ]),
  ),
  ResourceArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the dataset.')),
    ]),
  ),
})

export type DescribeDatasetResponse = v.InferOutput<typeof DescribeDatasetResponseSchema>

export const EncryptionKeyArnSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type EncryptionKeyArn = v.InferOutput<typeof EncryptionKeyArnSchema>

export const EncryptionModeSchema = v.picklist(['SSE-KMS', 'SSE-S3'])

export type EncryptionMode = v.InferOutput<typeof EncryptionModeSchema>

export const JobTypeSchema = v.picklist(['PROFILE', 'RECIPE'])

export type JobType = v.InferOutput<typeof JobTypeSchema>

export const LogSubscriptionSchema = v.picklist(['ENABLE', 'DISABLE'])

export type LogSubscription = v.InferOutput<typeof LogSubscriptionSchema>

export const MaxCapacitySchema = v.pipe(v.number(), v.integer())

export type MaxCapacity = v.InferOutput<typeof MaxCapacitySchema>

export const MaxRetriesSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type MaxRetries = v.InferOutput<typeof MaxRetriesSchema>

export const OutputListSchema = v.pipe(v.array(OutputSchema), v.minLength(1))

export type OutputList = v.InferOutput<typeof OutputListSchema>

export const DataCatalogOutputListSchema = v.pipe(v.array(DataCatalogOutputSchema), v.minLength(1))

export type DataCatalogOutputList = v.InferOutput<typeof DataCatalogOutputListSchema>

export const DatabaseOutputListSchema = v.pipe(v.array(DatabaseOutputSchema), v.minLength(1))

export type DatabaseOutputList = v.InferOutput<typeof DatabaseOutputListSchema>

export const ProfileConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      DatasetStatisticsConfiguration: v.intersect([
        StatisticsConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
          ),
        ),
      ]),
      ProfileColumns: v.intersect([
        ColumnSelectorListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
          ),
        ),
      ]),
      ColumnStatisticsConfigurations: v.intersect([
        ColumnStatisticsConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
          ),
        ),
      ]),
      EntityDetectorConfiguration: v.intersect([
        EntityDetectorConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
  ),
)

export type ProfileConfiguration = v.InferOutput<typeof ProfileConfigurationSchema>

export const ValidationConfigurationListSchema = v.pipe(
  v.array(ValidationConfigurationSchema),
  v.minLength(1),
)

export type ValidationConfigurationList = v.InferOutput<typeof ValidationConfigurationListSchema>

export const RecipeReferenceSchema = v.pipe(
  v.object({
    Name: v.intersect([
      RecipeNameSchema,
      v.pipe(v.any(), v.description('The name of the recipe.')),
    ]),
    RecipeVersion: v.optional(
      v.intersect([
        RecipeVersionSchema,
        v.pipe(v.any(), v.description('The identifier for the version for the recipe. ')),
      ]),
    ),
  }),
  v.description('Represents the name and version of a DataBrew recipe.'),
)

export type RecipeReference = v.InferOutput<typeof RecipeReferenceSchema>

export const TimeoutSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type Timeout = v.InferOutput<typeof TimeoutSchema>

export const JobSampleSchema = v.pipe(
  v.partial(
    v.object({
      Mode: v.intersect([
        SampleModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
          ),
        ),
      ]),
      Size: v.intersect([
        JobSizeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
  ),
)

export type JobSample = v.InferOutput<typeof JobSampleSchema>

export const DescribeJobResponseSchema = v.object({
  CreateDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time that the job was created.')),
    ]),
  ),
  CreatedBy: v.optional(
    v.intersect([
      CreatedBySchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier (user name) of the user associated with the creation of the job.',
        ),
      ),
    ]),
  ),
  DatasetName: v.optional(
    v.intersect([
      DatasetNameSchema,
      v.pipe(v.any(), v.description('The dataset that the job acts upon.')),
    ]),
  ),
  EncryptionKeyArn: v.optional(
    v.intersect([
      EncryptionKeyArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
        ),
      ),
    ]),
  ),
  EncryptionMode: v.optional(
    v.intersect([
      EncryptionModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  Name: v.intersect([JobNameSchema, v.pipe(v.any(), v.description('The name of the job.'))]),
  Type: v.optional(
    v.intersect([
      JobTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The job type, which must be one of the following:</p> <ul> <li> <p> <code>PROFILE</code> - The job analyzes the dataset to determine its size, data types, data distribution, and more.</p> </li> <li> <p> <code>RECIPE</code> - The job applies one or more transformations to a dataset.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  LastModifiedBy: v.optional(
    v.intersect([
      LastModifiedBySchema,
      v.pipe(
        v.any(),
        v.description('The identifier (user name) of the user who last modified the job.'),
      ),
    ]),
  ),
  LastModifiedDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time that the job was last modified.')),
    ]),
  ),
  LogSubscription: v.optional(
    v.intersect([
      LogSubscriptionSchema,
      v.pipe(
        v.any(),
        v.description('Indicates whether Amazon CloudWatch logging is enabled for this job.'),
      ),
    ]),
  ),
  MaxCapacity: v.optional(
    v.intersect([
      MaxCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of compute nodes that DataBrew can consume when the job processes data.',
        ),
      ),
    ]),
  ),
  MaxRetries: v.optional(
    v.intersect([
      MaxRetriesSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of times to retry the job after a job run fails.'),
      ),
    ]),
  ),
  Outputs: v.optional(
    v.intersect([
      OutputListSchema,
      v.pipe(
        v.any(),
        v.description('One or more artifacts that represent the output from running the job.'),
      ),
    ]),
  ),
  DataCatalogOutputs: v.optional(
    v.intersect([
      DataCatalogOutputListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more artifacts that represent the Glue Data Catalog output from running the job.',
        ),
      ),
    ]),
  ),
  DatabaseOutputs: v.optional(
    v.intersect([
      DatabaseOutputListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
        ),
      ),
    ]),
  ),
  ProjectName: v.optional(
    v.intersect([
      ProjectNameSchema,
      v.pipe(v.any(), v.description('The DataBrew project associated with this job.')),
    ]),
  ),
  ProfileConfiguration: v.optional(
    v.intersect([
      ProfileConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
        ),
      ),
    ]),
  ),
  ValidationConfigurations: v.optional(
    v.intersect([
      ValidationConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description('List of validation configurations that are applied to the profile job.'),
      ),
    ]),
  ),
  RecipeReference: v.optional(RecipeReferenceSchema),
  ResourceArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the job.')),
    ]),
  ),
  RoleArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Metadata tags associated with this job.')),
    ]),
  ),
  Timeout: v.optional(
    v.intersect([
      TimeoutSchema,
      v.pipe(
        v.any(),
        v.description(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
      ),
    ]),
  ),
  JobSample: v.optional(
    v.intersect([
      JobSampleSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sample configuration for profile jobs only. Determines the number of rows on which the profile job will be executed.',
        ),
      ),
    ]),
  ),
})

export type DescribeJobResponse = v.InferOutput<typeof DescribeJobResponseSchema>

export const AttemptSchema = v.pipe(v.number(), v.integer())

export type Attempt = v.InferOutput<typeof AttemptSchema>

export const JobRunErrorMessageSchema = v.string()

export type JobRunErrorMessage = v.InferOutput<typeof JobRunErrorMessageSchema>

export const ExecutionTimeSchema = v.pipe(v.number(), v.integer())

export type ExecutionTime = v.InferOutput<typeof ExecutionTimeSchema>

export const JobRunIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type JobRunId = v.InferOutput<typeof JobRunIdSchema>

export const JobRunStateSchema = v.picklist([
  'STARTING',
  'RUNNING',
  'STOPPING',
  'STOPPED',
  'SUCCEEDED',
  'FAILED',
  'TIMEOUT',
])

export type JobRunState = v.InferOutput<typeof JobRunStateSchema>

export const LogGroupNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type LogGroupName = v.InferOutput<typeof LogGroupNameSchema>

export const StartedBySchema = v.string()

export type StartedBy = v.InferOutput<typeof StartedBySchema>

export const DescribeJobRunResponseSchema = v.object({
  Attempt: v.optional(
    v.intersect([
      AttemptSchema,
      v.pipe(
        v.any(),
        v.description('The number of times that DataBrew has attempted to run the job.'),
      ),
    ]),
  ),
  CompletedOn: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time when the job completed processing.')),
    ]),
  ),
  DatasetName: v.optional(
    v.intersect([
      DatasetNameSchema,
      v.pipe(v.any(), v.description('The name of the dataset for the job to process.')),
    ]),
  ),
  ErrorMessage: v.optional(
    v.intersect([
      JobRunErrorMessageSchema,
      v.pipe(
        v.any(),
        v.description(
          'A message indicating an error (if any) that was encountered when the job ran.',
        ),
      ),
    ]),
  ),
  ExecutionTime: v.optional(
    v.intersect([
      ExecutionTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The amount of time, in seconds, during which the job run consumed resources.',
        ),
      ),
    ]),
  ),
  JobName: v.intersect([
    JobNameSchema,
    v.pipe(v.any(), v.description('The name of the job being processed during this run.')),
  ]),
  ProfileConfiguration: v.optional(
    v.intersect([
      ProfileConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
        ),
      ),
    ]),
  ),
  ValidationConfigurations: v.optional(
    v.intersect([
      ValidationConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description('List of validation configurations that are applied to the profile job.'),
      ),
    ]),
  ),
  RunId: v.optional(
    v.intersect([
      JobRunIdSchema,
      v.pipe(v.any(), v.description('The unique identifier of the job run.')),
    ]),
  ),
  State: v.optional(
    v.intersect([
      JobRunStateSchema,
      v.pipe(v.any(), v.description('The current state of the job run entity itself.')),
    ]),
  ),
  LogSubscription: v.optional(
    v.intersect([
      LogSubscriptionSchema,
      v.pipe(
        v.any(),
        v.description('The current status of Amazon CloudWatch logging for the job run.'),
      ),
    ]),
  ),
  LogGroupName: v.optional(
    v.intersect([
      LogGroupNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of an Amazon CloudWatch log group, where the job writes diagnostic messages when it runs.',
        ),
      ),
    ]),
  ),
  Outputs: v.optional(
    v.intersect([
      OutputListSchema,
      v.pipe(v.any(), v.description('One or more output artifacts from a job run.')),
    ]),
  ),
  DataCatalogOutputs: v.optional(
    v.intersect([
      DataCatalogOutputListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more artifacts that represent the Glue Data Catalog output from running the job.',
        ),
      ),
    ]),
  ),
  DatabaseOutputs: v.optional(
    v.intersect([
      DatabaseOutputListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
        ),
      ),
    ]),
  ),
  RecipeReference: v.optional(RecipeReferenceSchema),
  StartedBy: v.optional(
    v.intersect([
      StartedBySchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the user who started the job run.'),
      ),
    ]),
  ),
  StartedOn: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time when the job run began.')),
    ]),
  ),
  JobSample: v.optional(
    v.intersect([
      JobSampleSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sample configuration for profile jobs only. Determines the number of rows on which the profile job will be executed. If a JobSample value is not provided, the default value will be used. The default value is CUSTOM_ROWS for the mode parameter and 20000 for the size parameter.',
        ),
      ),
    ]),
  ),
})

export type DescribeJobRunResponse = v.InferOutput<typeof DescribeJobRunResponseSchema>

export const SampleSchema = v.pipe(
  v.object({
    Size: v.optional(
      v.intersect([
        SampleSizeSchema,
        v.pipe(v.any(), v.description('The number of rows in the sample.')),
      ]),
    ),
    Type: v.intersect([
      SampleTypeSchema,
      v.pipe(v.any(), v.description('The way in which DataBrew obtains rows from a dataset.')),
    ]),
  }),
  v.description(
    'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
  ),
)

export type Sample = v.InferOutput<typeof SampleSchema>

export const SessionStatusSchema = v.picklist([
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

export type SessionStatus = v.InferOutput<typeof SessionStatusSchema>

export const OpenedBySchema = v.string()

export type OpenedBy = v.InferOutput<typeof OpenedBySchema>

export const DescribeProjectResponseSchema = v.object({
  CreateDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time that the project was created.')),
    ]),
  ),
  CreatedBy: v.optional(
    v.intersect([
      CreatedBySchema,
      v.pipe(
        v.any(),
        v.description('The identifier (user name) of the user who created the project.'),
      ),
    ]),
  ),
  DatasetName: v.optional(
    v.intersect([
      DatasetNameSchema,
      v.pipe(v.any(), v.description('The dataset associated with the project.')),
    ]),
  ),
  LastModifiedDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time that the project was last modified.')),
    ]),
  ),
  LastModifiedBy: v.optional(
    v.intersect([
      LastModifiedBySchema,
      v.pipe(
        v.any(),
        v.description('The identifier (user name) of the user who last modified the project.'),
      ),
    ]),
  ),
  Name: v.intersect([
    ProjectNameSchema,
    v.pipe(v.any(), v.description('The name of the project.')),
  ]),
  RecipeName: v.optional(
    v.intersect([
      RecipeNameSchema,
      v.pipe(v.any(), v.description('The recipe associated with this job.')),
    ]),
  ),
  ResourceArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the project.')),
    ]),
  ),
  Sample: v.optional(SampleSchema),
  RoleArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Metadata tags associated with this project.')),
    ]),
  ),
  SessionStatus: v.optional(
    v.intersect([
      SessionStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Describes the current state of the session:</p> <ul> <li> <p> <code>PROVISIONING</code> - allocating resources for the session.</p> </li> <li> <p> <code>INITIALIZING</code> - getting the session ready for first use.</p> </li> <li> <p> <code>ASSIGNED</code> - the session is ready for use.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  OpenedBy: v.optional(
    v.intersect([
      OpenedBySchema,
      v.pipe(
        v.any(),
        v.description('The identifier (user name) of the user that opened the project for use. '),
      ),
    ]),
  ),
  OpenDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time when the project was opened. ')),
    ]),
  ),
})

export type DescribeProjectResponse = v.InferOutput<typeof DescribeProjectResponseSchema>

export const PublishedBySchema = v.string()

export type PublishedBy = v.InferOutput<typeof PublishedBySchema>

export const RecipeDescriptionSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type RecipeDescription = v.InferOutput<typeof RecipeDescriptionSchema>

export const RecipeStepListSchema = v.array(RecipeStepSchema)

export type RecipeStepList = v.InferOutput<typeof RecipeStepListSchema>

export const DescribeRecipeResponseSchema = v.object({
  CreatedBy: v.optional(
    v.intersect([
      CreatedBySchema,
      v.pipe(
        v.any(),
        v.description('The identifier (user name) of the user who created the recipe.'),
      ),
    ]),
  ),
  CreateDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time that the recipe was created.')),
    ]),
  ),
  LastModifiedBy: v.optional(
    v.intersect([
      LastModifiedBySchema,
      v.pipe(
        v.any(),
        v.description('The identifier (user name) of the user who last modified the recipe.'),
      ),
    ]),
  ),
  LastModifiedDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time that the recipe was last modified.')),
    ]),
  ),
  ProjectName: v.optional(
    v.intersect([
      ProjectNameSchema,
      v.pipe(v.any(), v.description('The name of the project associated with this recipe.')),
    ]),
  ),
  PublishedBy: v.optional(
    v.intersect([
      PublishedBySchema,
      v.pipe(
        v.any(),
        v.description('The identifier (user name) of the user who last published the recipe.'),
      ),
    ]),
  ),
  PublishedDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time when the recipe was last published.')),
    ]),
  ),
  Description: v.optional(
    v.intersect([
      RecipeDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the recipe.')),
    ]),
  ),
  Name: v.intersect([RecipeNameSchema, v.pipe(v.any(), v.description('The name of the recipe.'))]),
  Steps: v.optional(
    v.intersect([
      RecipeStepListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Metadata tags associated with this project.')),
    ]),
  ),
  ResourceArn: v.optional(
    v.intersect([ArnSchema, v.pipe(v.any(), v.description('The ARN of the recipe.'))]),
  ),
  RecipeVersion: v.optional(
    v.intersect([
      RecipeVersionSchema,
      v.pipe(v.any(), v.description('The recipe version identifier.')),
    ]),
  ),
})

export type DescribeRecipeResponse = v.InferOutput<typeof DescribeRecipeResponseSchema>

export const RulesetDescriptionSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type RulesetDescription = v.InferOutput<typeof RulesetDescriptionSchema>

export const RuleListSchema = v.pipe(v.array(RuleSchema), v.minLength(1))

export type RuleList = v.InferOutput<typeof RuleListSchema>

export const DescribeRulesetResponseSchema = v.object({
  Name: v.intersect([
    RulesetNameSchema,
    v.pipe(v.any(), v.description('The name of the ruleset.')),
  ]),
  Description: v.optional(
    v.intersect([
      RulesetDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the ruleset.')),
    ]),
  ),
  TargetArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
        ),
      ),
    ]),
  ),
  Rules: v.optional(
    v.intersect([
      RuleListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
        ),
      ),
    ]),
  ),
  CreateDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time that the ruleset was created.')),
    ]),
  ),
  CreatedBy: v.optional(
    v.intersect([
      CreatedBySchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the user who created the ruleset.'),
      ),
    ]),
  ),
  LastModifiedBy: v.optional(
    v.intersect([
      LastModifiedBySchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the user who last modified the ruleset.'),
      ),
    ]),
  ),
  LastModifiedDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The modification date and time of the ruleset.')),
    ]),
  ),
  ResourceArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the ruleset.')),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Metadata tags that have been applied to the ruleset.')),
    ]),
  ),
})

export type DescribeRulesetResponse = v.InferOutput<typeof DescribeRulesetResponseSchema>

export const JobNameListSchema = v.pipe(v.array(JobNameSchema), v.maxLength(50))

export type JobNameList = v.InferOutput<typeof JobNameListSchema>

export const CronExpressionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))

export type CronExpression = v.InferOutput<typeof CronExpressionSchema>

export const DescribeScheduleResponseSchema = v.object({
  CreateDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time that the schedule was created.')),
    ]),
  ),
  CreatedBy: v.optional(
    v.intersect([
      CreatedBySchema,
      v.pipe(
        v.any(),
        v.description('The identifier (user name) of the user who created the schedule. '),
      ),
    ]),
  ),
  JobNames: v.optional(
    v.intersect([
      JobNameListSchema,
      v.pipe(
        v.any(),
        v.description('The name or names of one or more jobs to be run by using the schedule.'),
      ),
    ]),
  ),
  LastModifiedBy: v.optional(
    v.intersect([
      LastModifiedBySchema,
      v.pipe(
        v.any(),
        v.description('The identifier (user name) of the user who last modified the schedule.'),
      ),
    ]),
  ),
  LastModifiedDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time that the schedule was last modified.')),
    ]),
  ),
  ResourceArn: v.optional(
    v.intersect([
      ArnSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the schedule.')),
    ]),
  ),
  CronExpression: v.optional(
    v.intersect([
      CronExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date or dates and time or times when the jobs are to be run for the schedule. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Metadata tags associated with this schedule.')),
    ]),
  ),
  Name: v.intersect([
    ScheduleNameSchema,
    v.pipe(v.any(), v.description('The name of the schedule.')),
  ]),
})

export type DescribeScheduleResponse = v.InferOutput<typeof DescribeScheduleResponseSchema>

export const AccountIdSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const DatasetSchema = v.pipe(
  v.object({
    AccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Web Services account that owns the dataset.'),
        ),
      ]),
    ),
    CreatedBy: v.optional(
      v.intersect([
        CreatedBySchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the user who created the dataset.'),
        ),
      ]),
    ),
    CreateDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time that the dataset was created.')),
      ]),
    ),
    Name: v.intersect([
      DatasetNameSchema,
      v.pipe(v.any(), v.description('The unique name of the dataset.')),
    ]),
    Format: v.optional(
      v.intersect([
        InputFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The file format of a dataset that is created from an Amazon S3 file or folder.',
          ),
        ),
      ]),
    ),
    FormatOptions: v.optional(
      v.intersect([
        FormatOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of options that define how DataBrew interprets the data in the dataset.',
          ),
        ),
      ]),
    ),
    Input: v.intersect([
      InputSchema,
      v.pipe(
        v.any(),
        v.description(
          'Information on how DataBrew can find the dataset, in either the Glue Data Catalog or Amazon S3.',
        ),
      ),
    ]),
    LastModifiedDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The last modification date and time of the dataset.')),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        LastModifiedBySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the user who last modified the dataset.',
          ),
        ),
      ]),
    ),
    Source: v.optional(
      v.intersect([
        SourceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The location of the data for the dataset, either Amazon S3 or the Glue Data Catalog.',
          ),
        ),
      ]),
    ),
    PathOptions: v.optional(
      v.intersect([
        PathOptionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('Metadata tags that have been applied to the dataset.')),
      ]),
    ),
    ResourceArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The unique Amazon Resource Name (ARN) for the dataset.')),
      ]),
    ),
  }),
  v.description('Represents a dataset that can be processed by DataBrew.'),
)

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const DatasetListSchema = v.array(DatasetSchema)

export type DatasetList = v.InferOutput<typeof DatasetListSchema>

export const NextTokenSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListDatasetsResponseSchema = v.object({
  Datasets: v.intersect([
    DatasetListSchema,
    v.pipe(v.any(), v.description('A list of datasets that are defined.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that you can use in a subsequent call to retrieve the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListDatasetsResponse = v.InferOutput<typeof ListDatasetsResponseSchema>

export const JobRunSchema = v.pipe(
  v.partial(
    v.object({
      Attempt: v.intersect([
        AttemptSchema,
        v.pipe(
          v.any(),
          v.description('The number of times that DataBrew has attempted to run the job.'),
        ),
      ]),
      CompletedOn: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time when the job completed processing.')),
      ]),
      DatasetName: v.intersect([
        DatasetNameSchema,
        v.pipe(v.any(), v.description('The name of the dataset for the job to process.')),
      ]),
      ErrorMessage: v.intersect([
        JobRunErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'A message indicating an error (if any) that was encountered when the job ran.',
          ),
        ),
      ]),
      ExecutionTime: v.intersect([
        ExecutionTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The amount of time, in seconds, during which a job run consumed resources.',
          ),
        ),
      ]),
      JobName: v.intersect([
        JobNameSchema,
        v.pipe(v.any(), v.description('The name of the job being processed during this run.')),
      ]),
      RunId: v.intersect([
        JobRunIdSchema,
        v.pipe(v.any(), v.description('The unique identifier of the job run.')),
      ]),
      State: v.intersect([
        JobRunStateSchema,
        v.pipe(v.any(), v.description('The current state of the job run entity itself.')),
      ]),
      LogSubscription: v.intersect([
        LogSubscriptionSchema,
        v.pipe(
          v.any(),
          v.description('The current status of Amazon CloudWatch logging for the job run.'),
        ),
      ]),
      LogGroupName: v.intersect([
        LogGroupNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of an Amazon CloudWatch log group, where the job writes diagnostic messages when it runs.',
          ),
        ),
      ]),
      Outputs: v.intersect([
        OutputListSchema,
        v.pipe(v.any(), v.description('One or more output artifacts from a job run.')),
      ]),
      DataCatalogOutputs: v.intersect([
        DataCatalogOutputListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          ),
        ),
      ]),
      DatabaseOutputs: v.intersect([
        DatabaseOutputListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
          ),
        ),
      ]),
      RecipeReference: v.intersect([
        RecipeReferenceSchema,
        v.pipe(v.any(), v.description('The set of steps processed by the job.')),
      ]),
      StartedBy: v.intersect([
        StartedBySchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the user who initiated the job run. '),
        ),
      ]),
      StartedOn: v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time when the job run began. ')),
      ]),
      JobSample: v.intersect([
        JobSampleSchema,
        v.pipe(
          v.any(),
          v.description(
            "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
          ),
        ),
      ]),
      ValidationConfigurations: v.intersect([
        ValidationConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'List of validation configurations that are applied to the profile job run.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Represents one run of a DataBrew job.'),
)

export type JobRun = v.InferOutput<typeof JobRunSchema>

export const JobRunListSchema = v.array(JobRunSchema)

export type JobRunList = v.InferOutput<typeof JobRunListSchema>

export const ListJobRunsResponseSchema = v.object({
  JobRuns: v.intersect([
    JobRunListSchema,
    v.pipe(v.any(), v.description('A list of job runs that have occurred for the specified job.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that you can use in a subsequent call to retrieve the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListJobRunsResponse = v.InferOutput<typeof ListJobRunsResponseSchema>

export const JobSchema = v.pipe(
  v.object({
    AccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Web Services account that owns the job.'),
        ),
      ]),
    ),
    CreatedBy: v.optional(
      v.intersect([
        CreatedBySchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the user who created the job.'),
        ),
      ]),
    ),
    CreateDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time that the job was created.')),
      ]),
    ),
    DatasetName: v.optional(
      v.intersect([
        DatasetNameSchema,
        v.pipe(v.any(), v.description('A dataset that the job is to process.')),
      ]),
    ),
    EncryptionKeyArn: v.optional(
      v.intersect([
        EncryptionKeyArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job output. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/encryption-security-configuration.html">Encrypting data written by DataBrew jobs</a> ',
          ),
        ),
      ]),
    ),
    EncryptionMode: v.optional(
      v.intersect([
        EncryptionModeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      JobNameSchema,
      v.pipe(v.any(), v.description('The unique name of the job.')),
    ]),
    Type: v.optional(
      v.intersect([
        JobTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The job type of the job, which must be one of the following:</p> <ul> <li> <p> <code>PROFILE</code> - A job to analyze a dataset, to determine its size, data types, data distribution, and more.</p> </li> <li> <p> <code>RECIPE</code> - A job to apply one or more transformations to a dataset.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        LastModifiedBySchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the user who last modified the job.'),
        ),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The modification date and time of the job.')),
      ]),
    ),
    LogSubscription: v.optional(
      v.intersect([
        LogSubscriptionSchema,
        v.pipe(
          v.any(),
          v.description('The current status of Amazon CloudWatch logging for the job.'),
        ),
      ]),
    ),
    MaxCapacity: v.optional(
      v.intersect([
        MaxCapacitySchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of nodes that can be consumed when the job processes data.',
          ),
        ),
      ]),
    ),
    MaxRetries: v.optional(
      v.intersect([
        MaxRetriesSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of times to retry the job after a job run fails.'),
        ),
      ]),
    ),
    Outputs: v.optional(
      v.intersect([
        OutputListSchema,
        v.pipe(
          v.any(),
          v.description('One or more artifacts that represent output from running the job.'),
        ),
      ]),
    ),
    DataCatalogOutputs: v.optional(
      v.intersect([
        DataCatalogOutputListSchema,
        v.pipe(
          v.any(),
          v.description(
            'One or more artifacts that represent the Glue Data Catalog output from running the job.',
          ),
        ),
      ]),
    ),
    DatabaseOutputs: v.optional(
      v.intersect([
        DatabaseOutputListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
          ),
        ),
      ]),
    ),
    ProjectName: v.optional(
      v.intersect([
        ProjectNameSchema,
        v.pipe(v.any(), v.description('The name of the project that the job is associated with.')),
      ]),
    ),
    RecipeReference: v.optional(
      v.intersect([
        RecipeReferenceSchema,
        v.pipe(v.any(), v.description('A set of steps that the job runs.')),
      ]),
    ),
    ResourceArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The unique Amazon Resource Name (ARN) for the job.')),
      ]),
    ),
    RoleArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the role to be assumed for this job.'),
        ),
      ]),
    ),
    Timeout: v.optional(
      v.intersect([
        TimeoutSchema,
        v.pipe(
          v.any(),
          v.description(
            "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('Metadata tags that have been applied to the job.')),
      ]),
    ),
    JobSample: v.optional(
      v.intersect([
        JobSampleSchema,
        v.pipe(
          v.any(),
          v.description(
            "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default value is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
          ),
        ),
      ]),
    ),
    ValidationConfigurations: v.optional(
      v.intersect([
        ValidationConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description('List of validation configurations that are applied to the profile job.'),
        ),
      ]),
    ),
  }),
  v.description('Represents all of the attributes of a DataBrew job.'),
)

export type Job = v.InferOutput<typeof JobSchema>

export const JobListSchema = v.array(JobSchema)

export type JobList = v.InferOutput<typeof JobListSchema>

export const ListJobsResponseSchema = v.object({
  Jobs: v.intersect([
    JobListSchema,
    v.pipe(v.any(), v.description('A list of jobs that are defined.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that you can use in a subsequent call to retrieve the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListJobsResponse = v.InferOutput<typeof ListJobsResponseSchema>

export const ProjectSchema = v.pipe(
  v.object({
    AccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Web Services account that owns the project.'),
        ),
      ]),
    ),
    CreateDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time that the project was created.')),
      ]),
    ),
    CreatedBy: v.optional(
      v.intersect([
        CreatedBySchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the user who crated the project.'),
        ),
      ]),
    ),
    DatasetName: v.optional(
      v.intersect([
        DatasetNameSchema,
        v.pipe(v.any(), v.description('The dataset that the project is to act upon.')),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The last modification date and time for the project.')),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        LastModifiedBySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the user who last modified the project.',
          ),
        ),
      ]),
    ),
    Name: v.intersect([
      ProjectNameSchema,
      v.pipe(v.any(), v.description('The unique name of a project.')),
    ]),
    RecipeName: v.intersect([
      RecipeNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of a recipe that will be developed during a project session.'),
      ),
    ]),
    ResourceArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the project.')),
      ]),
    ),
    Sample: v.optional(
      v.intersect([
        SampleSchema,
        v.pipe(
          v.any(),
          v.description(
            "The sample size and sampling type to apply to the data. If this parameter isn't specified, then the sample consists of the first 500 rows from the dataset.",
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('Metadata tags that have been applied to the project.')),
      ]),
    ),
    RoleArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the role that will be assumed for this project.',
          ),
        ),
      ]),
    ),
    OpenedBy: v.optional(
      v.intersect([
        OpenedBySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the user that opened the project for use.',
          ),
        ),
      ]),
    ),
    OpenDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time when the project was opened.')),
      ]),
    ),
  }),
  v.description('Represents all of the attributes of a DataBrew project.'),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const ProjectListSchema = v.array(ProjectSchema)

export type ProjectList = v.InferOutput<typeof ProjectListSchema>

export const ListProjectsResponseSchema = v.object({
  Projects: v.intersect([
    ProjectListSchema,
    v.pipe(v.any(), v.description('A list of projects that are defined .')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that you can use in a subsequent call to retrieve the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListProjectsResponse = v.InferOutput<typeof ListProjectsResponseSchema>

export const RecipeSchema = v.pipe(
  v.object({
    CreatedBy: v.optional(
      v.intersect([
        CreatedBySchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the user who created the recipe.'),
        ),
      ]),
    ),
    CreateDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time that the recipe was created.')),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        LastModifiedBySchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the user who last modified the recipe.'),
        ),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The last modification date and time of the recipe.')),
      ]),
    ),
    ProjectName: v.optional(
      v.intersect([
        ProjectNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the project that the recipe is associated with.'),
        ),
      ]),
    ),
    PublishedBy: v.optional(
      v.intersect([
        PublishedBySchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the user who published the recipe.'),
        ),
      ]),
    ),
    PublishedDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time when the recipe was published.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        RecipeDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the recipe.')),
      ]),
    ),
    Name: v.intersect([
      RecipeNameSchema,
      v.pipe(v.any(), v.description('The unique name for the recipe.')),
    ]),
    ResourceArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the recipe.')),
      ]),
    ),
    Steps: v.optional(
      v.intersect([
        RecipeStepListSchema,
        v.pipe(v.any(), v.description('A list of steps that are defined by the recipe.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('Metadata tags that have been applied to the recipe.')),
      ]),
    ),
    RecipeVersion: v.optional(
      v.intersect([
        RecipeVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The identifier for the version for the recipe. Must be one of the following:</p> <ul> <li> <p>Numeric version (<code>X.Y</code>) - <code>X</code> and <code>Y</code> stand for major and minor version numbers. The maximum length of each is 6 digits, and neither can be negative values. Both <code>X</code> and <code>Y</code> are required, and "0.0" isn\'t a valid version.</p> </li> <li> <p> <code>LATEST_WORKING</code> - the most recent valid version being developed in a DataBrew project.</p> </li> <li> <p> <code>LATEST_PUBLISHED</code> - the most recent published version.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents one or more actions to be performed on a DataBrew dataset.'),
)

export type Recipe = v.InferOutput<typeof RecipeSchema>

export const RecipeListSchema = v.array(RecipeSchema)

export type RecipeList = v.InferOutput<typeof RecipeListSchema>

export const ListRecipeVersionsResponseSchema = v.object({
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that you can use in a subsequent call to retrieve the next set of results.',
        ),
      ),
    ]),
  ),
  Recipes: v.intersect([
    RecipeListSchema,
    v.pipe(v.any(), v.description('A list of versions for the specified recipe.')),
  ]),
})

export type ListRecipeVersionsResponse = v.InferOutput<typeof ListRecipeVersionsResponseSchema>

export const ListRecipesResponseSchema = v.object({
  Recipes: v.intersect([
    RecipeListSchema,
    v.pipe(v.any(), v.description('A list of recipes that are defined.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that you can use in a subsequent call to retrieve the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListRecipesResponse = v.InferOutput<typeof ListRecipesResponseSchema>

export const RuleCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type RuleCount = v.InferOutput<typeof RuleCountSchema>

export const RulesetItemSchema = v.pipe(
  v.object({
    AccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Web Services account that owns the ruleset.'),
        ),
      ]),
    ),
    CreatedBy: v.optional(
      v.intersect([
        CreatedBySchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the user who created the ruleset.'),
        ),
      ]),
    ),
    CreateDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time that the ruleset was created.')),
      ]),
    ),
    Description: v.optional(
      v.intersect([
        RulesetDescriptionSchema,
        v.pipe(v.any(), v.description('The description of the ruleset.')),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        LastModifiedBySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the user who last modified the ruleset.',
          ),
        ),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The modification date and time of the ruleset.')),
      ]),
    ),
    Name: v.intersect([
      RulesetNameSchema,
      v.pipe(v.any(), v.description('The name of the ruleset.')),
    ]),
    ResourceArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) for the ruleset.')),
      ]),
    ),
    RuleCount: v.optional(
      v.intersect([
        RuleCountSchema,
        v.pipe(v.any(), v.description('The number of rules that are defined in the ruleset.')),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('Metadata tags that have been applied to the ruleset.')),
      ]),
    ),
    TargetArn: v.intersect([
      ArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
        ),
      ),
    ]),
  }),
  v.description('Contains metadata about the ruleset.'),
)

export type RulesetItem = v.InferOutput<typeof RulesetItemSchema>

export const RulesetItemListSchema = v.array(RulesetItemSchema)

export type RulesetItemList = v.InferOutput<typeof RulesetItemListSchema>

export const ListRulesetsResponseSchema = v.object({
  Rulesets: v.intersect([
    RulesetItemListSchema,
    v.pipe(
      v.any(),
      v.description('A list of RulesetItem. RulesetItem contains meta data of a ruleset.'),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that you can use in a subsequent call to retrieve the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListRulesetsResponse = v.InferOutput<typeof ListRulesetsResponseSchema>

export const ScheduleSchema = v.pipe(
  v.object({
    AccountId: v.optional(
      v.intersect([
        AccountIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the Amazon Web Services account that owns the schedule.'),
        ),
      ]),
    ),
    CreatedBy: v.optional(
      v.intersect([
        CreatedBySchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of the user who created the schedule.'),
        ),
      ]),
    ),
    CreateDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time that the schedule was created.')),
      ]),
    ),
    JobNames: v.optional(
      v.intersect([
        JobNameListSchema,
        v.pipe(v.any(), v.description('A list of jobs to be run, according to the schedule.')),
      ]),
    ),
    LastModifiedBy: v.optional(
      v.intersect([
        LastModifiedBySchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the user who last modified the schedule.',
          ),
        ),
      ]),
    ),
    LastModifiedDate: v.optional(
      v.intersect([
        DateSchema,
        v.pipe(v.any(), v.description('The date and time when the schedule was last modified.')),
      ]),
    ),
    ResourceArn: v.optional(
      v.intersect([
        ArnSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the schedule.')),
      ]),
    ),
    CronExpression: v.optional(
      v.intersect([
        CronExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The dates and times when the job is to run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagMapSchema,
        v.pipe(v.any(), v.description('Metadata tags that have been applied to the schedule.')),
      ]),
    ),
    Name: v.intersect([
      ScheduleNameSchema,
      v.pipe(v.any(), v.description('The name of the schedule.')),
    ]),
  }),
  v.description('Represents one or more dates and times when a job is to run.'),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const ScheduleListSchema = v.array(ScheduleSchema)

export type ScheduleList = v.InferOutput<typeof ScheduleListSchema>

export const ListSchedulesResponseSchema = v.object({
  Schedules: v.intersect([
    ScheduleListSchema,
    v.pipe(v.any(), v.description('A list of schedules that are defined.')),
  ]),
  NextToken: v.optional(
    v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A token that you can use in a subsequent call to retrieve the next set of results.',
        ),
      ),
    ]),
  ),
})

export type ListSchedulesResponse = v.InferOutput<typeof ListSchedulesResponseSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('A list of tags associated with the DataBrew resource.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const PublishRecipeResponseSchema = v.object({
  Name: v.intersect([
    RecipeNameSchema,
    v.pipe(v.any(), v.description('The name of the recipe that you published.')),
  ]),
})

export type PublishRecipeResponse = v.InferOutput<typeof PublishRecipeResponseSchema>

export const ResultSchema = v.string()

export type Result = v.InferOutput<typeof ResultSchema>

export const ActionIdSchema = v.pipe(v.number(), v.integer())

export type ActionId = v.InferOutput<typeof ActionIdSchema>

export const SendProjectSessionActionResponseSchema = v.object({
  Result: v.optional(
    v.intersect([
      ResultSchema,
      v.pipe(v.any(), v.description('A message indicating the result of performing the action.')),
    ]),
  ),
  Name: v.intersect([
    ProjectNameSchema,
    v.pipe(v.any(), v.description('The name of the project that was affected by the action.')),
  ]),
  ActionId: v.optional(
    v.intersect([
      ActionIdSchema,
      v.pipe(v.any(), v.description('A unique identifier for the action that was performed.')),
    ]),
  ),
})

export type SendProjectSessionActionResponse = v.InferOutput<
  typeof SendProjectSessionActionResponseSchema
>

export const StartColumnIndexSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type StartColumnIndex = v.InferOutput<typeof StartColumnIndexSchema>

export const ColumnRangeSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(20))

export type ColumnRange = v.InferOutput<typeof ColumnRangeSchema>

export const HiddenColumnListSchema = v.array(ColumnNameSchema)

export type HiddenColumnList = v.InferOutput<typeof HiddenColumnListSchema>

export const StartRowIndexSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type StartRowIndex = v.InferOutput<typeof StartRowIndexSchema>

export const RowRangeSchema = v.pipe(v.number(), v.integer())

export type RowRange = v.InferOutput<typeof RowRangeSchema>

export const AnalyticsModeSchema = v.picklist(['ENABLE', 'DISABLE'])

export type AnalyticsMode = v.InferOutput<typeof AnalyticsModeSchema>

export const StartJobRunResponseSchema = v.object({
  RunId: v.intersect([
    JobRunIdSchema,
    v.pipe(v.any(), v.description('A system-generated identifier for this particular job run.')),
  ]),
})

export type StartJobRunResponse = v.InferOutput<typeof StartJobRunResponseSchema>

export const ClientSessionIdSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ClientSessionId = v.InferOutput<typeof ClientSessionIdSchema>

export const StartProjectSessionResponseSchema = v.object({
  Name: v.intersect([
    ProjectNameSchema,
    v.pipe(v.any(), v.description('The name of the project to be acted upon.')),
  ]),
  ClientSessionId: v.optional(
    v.intersect([
      ClientSessionIdSchema,
      v.pipe(v.any(), v.description('A system-generated identifier for the session.')),
    ]),
  ),
})

export type StartProjectSessionResponse = v.InferOutput<typeof StartProjectSessionResponseSchema>

export const StopJobRunResponseSchema = v.object({
  RunId: v.intersect([
    JobRunIdSchema,
    v.pipe(v.any(), v.description('The ID of the job run that you stopped.')),
  ]),
})

export type StopJobRunResponse = v.InferOutput<typeof StopJobRunResponseSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const UpdateDatasetResponseSchema = v.object({
  Name: v.intersect([
    DatasetNameSchema,
    v.pipe(v.any(), v.description('The name of the dataset that you updated.')),
  ]),
})

export type UpdateDatasetResponse = v.InferOutput<typeof UpdateDatasetResponseSchema>

export const UpdateProfileJobResponseSchema = v.object({
  Name: v.intersect([
    JobNameSchema,
    v.pipe(v.any(), v.description('The name of the job that was updated.')),
  ]),
})

export type UpdateProfileJobResponse = v.InferOutput<typeof UpdateProfileJobResponseSchema>

export const UpdateProjectResponseSchema = v.object({
  LastModifiedDate: v.optional(
    v.intersect([
      DateSchema,
      v.pipe(v.any(), v.description('The date and time that the project was last modified.')),
    ]),
  ),
  Name: v.intersect([
    ProjectNameSchema,
    v.pipe(v.any(), v.description('The name of the project that you updated.')),
  ]),
})

export type UpdateProjectResponse = v.InferOutput<typeof UpdateProjectResponseSchema>

export const UpdateRecipeResponseSchema = v.object({
  Name: v.intersect([
    RecipeNameSchema,
    v.pipe(v.any(), v.description('The name of the recipe that was updated.')),
  ]),
})

export type UpdateRecipeResponse = v.InferOutput<typeof UpdateRecipeResponseSchema>

export const UpdateRecipeJobResponseSchema = v.object({
  Name: v.intersect([
    JobNameSchema,
    v.pipe(v.any(), v.description('The name of the job that you updated.')),
  ]),
})

export type UpdateRecipeJobResponse = v.InferOutput<typeof UpdateRecipeJobResponseSchema>

export const UpdateRulesetResponseSchema = v.object({
  Name: v.intersect([
    RulesetNameSchema,
    v.pipe(v.any(), v.description('The name of the updated ruleset.')),
  ]),
})

export type UpdateRulesetResponse = v.InferOutput<typeof UpdateRulesetResponseSchema>

export const UpdateScheduleResponseSchema = v.object({
  Name: v.intersect([
    ScheduleNameSchema,
    v.pipe(v.any(), v.description('The name of the schedule that was updated.')),
  ]),
})

export type UpdateScheduleResponse = v.InferOutput<typeof UpdateScheduleResponseSchema>

export const AssumeControlSchema = v.boolean()

export type AssumeControl = v.InferOutput<typeof AssumeControlSchema>

export const RecipeVersionListSchema = v.pipe(
  v.array(RecipeVersionSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type RecipeVersionList = v.InferOutput<typeof RecipeVersionListSchema>

export const BatchDeleteRecipeVersionRequestSchema = v.object({
  RecipeVersions: v.intersect([
    RecipeVersionListSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array of version identifiers, for the recipe versions to be deleted. You can specify numeric versions (<code>X.Y</code>) or <code>LATEST_WORKING</code>. <code>LATEST_PUBLISHED</code> is not supported.',
      ),
    ),
  ]),
})

export type BatchDeleteRecipeVersionRequest = v.InferOutput<
  typeof BatchDeleteRecipeVersionRequestSchema
>

export const CreateDatasetRequestSchema = v.object({
  Name: v.intersect([
    DatasetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      ),
    ),
  ]),
  Format: v.optional(
    v.intersect([
      InputFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          'The file format of a dataset that is created from an Amazon S3 file or folder.',
        ),
      ),
    ]),
  ),
  FormatOptions: v.optional(FormatOptionsSchema),
  Input: InputSchema,
  PathOptions: v.optional(
    v.intersect([
      PathOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
        ),
      ),
    ]),
  ),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Metadata tags to apply to this dataset.')),
    ]),
  ),
})

export type CreateDatasetRequest = v.InferOutput<typeof CreateDatasetRequestSchema>

export const CreateProfileJobRequestSchema = v.object({
  DatasetName: v.intersect([
    DatasetNameSchema,
    v.pipe(v.any(), v.description('The name of the dataset that this job is to act upon.')),
  ]),
  EncryptionKeyArn: v.optional(
    v.intersect([
      EncryptionKeyArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
        ),
      ),
    ]),
  ),
  EncryptionMode: v.optional(
    v.intersect([
      EncryptionModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - <code>SSE-KMS</code> - Server-side encryption with KMS-managed keys.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  Name: v.intersect([
    JobNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the job to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      ),
    ),
  ]),
  LogSubscription: v.optional(
    v.intersect([
      LogSubscriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
      ),
    ]),
  ),
  MaxCapacity: v.optional(
    v.intersect([
      MaxCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of nodes that DataBrew can use when the job processes data.',
        ),
      ),
    ]),
  ),
  MaxRetries: v.optional(
    v.intersect([
      MaxRetriesSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of times to retry the job after a job run fails.'),
      ),
    ]),
  ),
  OutputLocation: S3LocationSchema,
  Configuration: v.optional(
    v.intersect([
      ProfileConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
        ),
      ),
    ]),
  ),
  ValidationConfigurations: v.optional(
    v.intersect([
      ValidationConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description('List of validation configurations that are applied to the profile job.'),
      ),
    ]),
  ),
  RoleArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Metadata tags to apply to this job.')),
    ]),
  ),
  Timeout: v.optional(
    v.intersect([
      TimeoutSchema,
      v.pipe(
        v.any(),
        v.description(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
      ),
    ]),
  ),
  JobSample: v.optional(
    v.intersect([
      JobSampleSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sample configuration for profile jobs only. Determines the number of rows on which the profile job will be executed. If a JobSample value is not provided, the default value will be used. The default value is CUSTOM_ROWS for the mode parameter and 20000 for the size parameter.',
        ),
      ),
    ]),
  ),
})

export type CreateProfileJobRequest = v.InferOutput<typeof CreateProfileJobRequestSchema>

export const CreateProjectRequestSchema = v.object({
  DatasetName: v.intersect([
    DatasetNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of an existing dataset to associate this project with.'),
    ),
  ]),
  Name: v.intersect([
    ProjectNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique name for the new project. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      ),
    ),
  ]),
  RecipeName: v.intersect([
    RecipeNameSchema,
    v.pipe(v.any(), v.description('The name of an existing recipe to associate with the project.')),
  ]),
  Sample: v.optional(SampleSchema),
  RoleArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed for this request.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Metadata tags to apply to this project.')),
    ]),
  ),
})

export type CreateProjectRequest = v.InferOutput<typeof CreateProjectRequestSchema>

export const CreateRecipeJobRequestSchema = v.object({
  DatasetName: v.optional(
    v.intersect([
      DatasetNameSchema,
      v.pipe(v.any(), v.description('The name of the dataset that this job processes.')),
    ]),
  ),
  EncryptionKeyArn: v.optional(
    v.intersect([
      EncryptionKeyArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
        ),
      ),
    ]),
  ),
  EncryptionMode: v.optional(
    v.intersect([
      EncryptionModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  Name: v.intersect([
    JobNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      ),
    ),
  ]),
  LogSubscription: v.optional(
    v.intersect([
      LogSubscriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
      ),
    ]),
  ),
  MaxCapacity: v.optional(
    v.intersect([
      MaxCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of nodes that DataBrew can consume when the job processes data.',
        ),
      ),
    ]),
  ),
  MaxRetries: v.optional(
    v.intersect([
      MaxRetriesSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of times to retry the job after a job run fails.'),
      ),
    ]),
  ),
  Outputs: v.optional(
    v.intersect([
      OutputListSchema,
      v.pipe(
        v.any(),
        v.description('One or more artifacts that represent the output from running the job.'),
      ),
    ]),
  ),
  DataCatalogOutputs: v.optional(
    v.intersect([
      DataCatalogOutputListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more artifacts that represent the Glue Data Catalog output from running the job.',
        ),
      ),
    ]),
  ),
  DatabaseOutputs: v.optional(
    v.intersect([
      DatabaseOutputListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
        ),
      ),
    ]),
  ),
  ProjectName: v.optional(
    v.intersect([
      ProjectNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
        ),
      ),
    ]),
  ),
  RecipeReference: v.optional(RecipeReferenceSchema),
  RoleArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Metadata tags to apply to this job.')),
    ]),
  ),
  Timeout: v.optional(
    v.intersect([
      TimeoutSchema,
      v.pipe(
        v.any(),
        v.description(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
      ),
    ]),
  ),
})

export type CreateRecipeJobRequest = v.InferOutput<typeof CreateRecipeJobRequestSchema>

export const CreateRecipeRequestSchema = v.object({
  Description: v.optional(
    v.intersect([
      RecipeDescriptionSchema,
      v.pipe(v.any(), v.description('A description for the recipe.')),
    ]),
  ),
  Name: v.intersect([
    RecipeNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique name for the recipe. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      ),
    ),
  ]),
  Steps: v.intersect([
    RecipeStepListSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array containing the steps to be performed by the recipe. Each recipe step consists of one recipe action and (optionally) an array of condition expressions.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Metadata tags to apply to this recipe.')),
    ]),
  ),
})

export type CreateRecipeRequest = v.InferOutput<typeof CreateRecipeRequestSchema>

export const CreateRulesetRequestSchema = v.object({
  Name: v.intersect([
    RulesetNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'The name of the ruleset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      ),
    ),
  ]),
  Description: v.optional(
    v.intersect([
      RulesetDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the ruleset.')),
    ]),
  ),
  TargetArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
      ),
    ),
  ]),
  Rules: v.intersect([
    RuleListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Metadata tags to apply to the ruleset.')),
    ]),
  ),
})

export type CreateRulesetRequest = v.InferOutput<typeof CreateRulesetRequestSchema>

export const CreateScheduleRequestSchema = v.object({
  JobNames: v.optional(
    v.intersect([
      JobNameListSchema,
      v.pipe(v.any(), v.description('The name or names of one or more jobs to be run.')),
    ]),
  ),
  CronExpression: v.intersect([
    CronExpressionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
      ),
    ),
  ]),
  Tags: v.optional(
    v.intersect([
      TagMapSchema,
      v.pipe(v.any(), v.description('Metadata tags to apply to this schedule.')),
    ]),
  ),
  Name: v.intersect([
    ScheduleNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique name for the schedule. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      ),
    ),
  ]),
})

export type CreateScheduleRequest = v.InferOutput<typeof CreateScheduleRequestSchema>

export const DeleteDatasetRequestSchema = v.partial(v.object({}))

export type DeleteDatasetRequest = v.InferOutput<typeof DeleteDatasetRequestSchema>

export const DeleteJobRequestSchema = v.partial(v.object({}))

export type DeleteJobRequest = v.InferOutput<typeof DeleteJobRequestSchema>

export const DeleteProjectRequestSchema = v.partial(v.object({}))

export type DeleteProjectRequest = v.InferOutput<typeof DeleteProjectRequestSchema>

export const DeleteRecipeVersionRequestSchema = v.partial(v.object({}))

export type DeleteRecipeVersionRequest = v.InferOutput<typeof DeleteRecipeVersionRequestSchema>

export const DeleteRulesetRequestSchema = v.partial(v.object({}))

export type DeleteRulesetRequest = v.InferOutput<typeof DeleteRulesetRequestSchema>

export const DeleteScheduleRequestSchema = v.partial(v.object({}))

export type DeleteScheduleRequest = v.InferOutput<typeof DeleteScheduleRequestSchema>

export const DescribeDatasetRequestSchema = v.partial(v.object({}))

export type DescribeDatasetRequest = v.InferOutput<typeof DescribeDatasetRequestSchema>

export const DescribeJobRequestSchema = v.partial(v.object({}))

export type DescribeJobRequest = v.InferOutput<typeof DescribeJobRequestSchema>

export const DescribeJobRunRequestSchema = v.partial(v.object({}))

export type DescribeJobRunRequest = v.InferOutput<typeof DescribeJobRunRequestSchema>

export const DescribeProjectRequestSchema = v.partial(v.object({}))

export type DescribeProjectRequest = v.InferOutput<typeof DescribeProjectRequestSchema>

export const DescribeRecipeRequestSchema = v.partial(v.object({}))

export type DescribeRecipeRequest = v.InferOutput<typeof DescribeRecipeRequestSchema>

export const DescribeRulesetRequestSchema = v.partial(v.object({}))

export type DescribeRulesetRequest = v.InferOutput<typeof DescribeRulesetRequestSchema>

export const DescribeScheduleRequestSchema = v.partial(v.object({}))

export type DescribeScheduleRequest = v.InferOutput<typeof DescribeScheduleRequestSchema>

export const MaxResults100Schema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults100 = v.InferOutput<typeof MaxResults100Schema>

export const ListDatasetsRequestSchema = v.partial(v.object({}))

export type ListDatasetsRequest = v.InferOutput<typeof ListDatasetsRequestSchema>

export const ListJobRunsRequestSchema = v.partial(v.object({}))

export type ListJobRunsRequest = v.InferOutput<typeof ListJobRunsRequestSchema>

export const ListJobsRequestSchema = v.partial(v.object({}))

export type ListJobsRequest = v.InferOutput<typeof ListJobsRequestSchema>

export const ListProjectsRequestSchema = v.partial(v.object({}))

export type ListProjectsRequest = v.InferOutput<typeof ListProjectsRequestSchema>

export const ListRecipeVersionsRequestSchema = v.partial(v.object({}))

export type ListRecipeVersionsRequest = v.InferOutput<typeof ListRecipeVersionsRequestSchema>

export const ListRecipesRequestSchema = v.partial(v.object({}))

export type ListRecipesRequest = v.InferOutput<typeof ListRecipesRequestSchema>

export const ListRulesetsRequestSchema = v.partial(v.object({}))

export type ListRulesetsRequest = v.InferOutput<typeof ListRulesetsRequestSchema>

export const ListSchedulesRequestSchema = v.partial(v.object({}))

export type ListSchedulesRequest = v.InferOutput<typeof ListSchedulesRequestSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ParameterNameSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z0-9]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ParameterName = v.InferOutput<typeof ParameterNameSchema>

export const PreviewSchema = v.boolean()

export type Preview = v.InferOutput<typeof PreviewSchema>

export const PublishRecipeRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      RecipeDescriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'A description of the recipe to be published, for this version of the recipe.',
        ),
      ),
    ]),
  }),
)

export type PublishRecipeRequest = v.InferOutput<typeof PublishRecipeRequestSchema>

export const StepIndexSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type StepIndex = v.InferOutput<typeof StepIndexSchema>

export const ViewFrameSchema = v.pipe(
  v.object({
    StartColumnIndex: v.intersect([
      StartColumnIndexSchema,
      v.pipe(
        v.any(),
        v.description('The starting index for the range of columns to return in the view frame.'),
      ),
    ]),
    ColumnRange: v.optional(
      v.intersect([
        ColumnRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of columns to include in the view frame, beginning with the <code>StartColumnIndex</code> value and ignoring any columns in the <code>HiddenColumns</code> list.',
          ),
        ),
      ]),
    ),
    HiddenColumns: v.optional(
      v.intersect([
        HiddenColumnListSchema,
        v.pipe(v.any(), v.description('A list of columns to hide in the view frame.')),
      ]),
    ),
    StartRowIndex: v.optional(
      v.intersect([
        StartRowIndexSchema,
        v.pipe(
          v.any(),
          v.description('The starting index for the range of rows to return in the view frame.'),
        ),
      ]),
    ),
    RowRange: v.optional(
      v.intersect([
        RowRangeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of rows to include in the view frame, beginning with the <code>StartRowIndex</code> value.',
          ),
        ),
      ]),
    ),
    Analytics: v.optional(
      v.intersect([
        AnalyticsModeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Controls if analytics computation is enabled or disabled. Enabled by default.',
          ),
        ),
      ]),
    ),
  }),
  v.description('Represents the data being transformed during an action.'),
)

export type ViewFrame = v.InferOutput<typeof ViewFrameSchema>

export const SendProjectSessionActionRequestSchema = v.partial(
  v.object({
    Preview: v.intersect([
      PreviewSchema,
      v.pipe(
        v.any(),
        v.description('If true, the result of the recipe step will be returned, but not applied.'),
      ),
    ]),
    RecipeStep: RecipeStepSchema,
    StepIndex: v.intersect([
      StepIndexSchema,
      v.pipe(
        v.any(),
        v.description(
          'The index from which to preview a step. This index is used to preview the result of steps that have already been applied, so that the resulting view frame is from earlier in the view frame stack.',
        ),
      ),
    ]),
    ClientSessionId: v.intersect([
      ClientSessionIdSchema,
      v.pipe(
        v.any(),
        v.description(
          "A unique identifier for an interactive session that's currently open and ready for work. The action will be performed on this session.",
        ),
      ),
    ]),
    ViewFrame: ViewFrameSchema,
  }),
)

export type SendProjectSessionActionRequest = v.InferOutput<
  typeof SendProjectSessionActionRequestSchema
>

export const StartJobRunRequestSchema = v.partial(v.object({}))

export type StartJobRunRequest = v.InferOutput<typeof StartJobRunRequestSchema>

export const StartProjectSessionRequestSchema = v.partial(
  v.object({
    AssumeControl: v.intersect([
      AssumeControlSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that, if true, enables you to take control of a session, even if a different client is currently accessing the project.',
        ),
      ),
    ]),
  }),
)

export type StartProjectSessionRequest = v.InferOutput<typeof StartProjectSessionRequestSchema>

export const StopJobRunRequestSchema = v.partial(v.object({}))

export type StopJobRunRequest = v.InferOutput<typeof StopJobRunRequestSchema>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(200))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  Tags: v.intersect([
    TagMapSchema,
    v.pipe(v.any(), v.description('One or more tags to be assigned to the resource.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateDatasetRequestSchema = v.object({
  Format: v.optional(
    v.intersect([
      InputFormatSchema,
      v.pipe(
        v.any(),
        v.description(
          'The file format of a dataset that is created from an Amazon S3 file or folder.',
        ),
      ),
    ]),
  ),
  FormatOptions: v.optional(FormatOptionsSchema),
  Input: InputSchema,
  PathOptions: v.optional(
    v.intersect([
      PathOptionsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A set of options that defines how DataBrew interprets an Amazon S3 path of the dataset.',
        ),
      ),
    ]),
  ),
})

export type UpdateDatasetRequest = v.InferOutput<typeof UpdateDatasetRequestSchema>

export const UpdateProfileJobRequestSchema = v.object({
  Configuration: v.optional(
    v.intersect([
      ProfileConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration for profile jobs. Used to select columns, do evaluations, and override default parameters of evaluations. When configuration is null, the profile job will run with default settings.',
        ),
      ),
    ]),
  ),
  EncryptionKeyArn: v.optional(
    v.intersect([
      EncryptionKeyArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
        ),
      ),
    ]),
  ),
  EncryptionMode: v.optional(
    v.intersect([
      EncryptionModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  LogSubscription: v.optional(
    v.intersect([
      LogSubscriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
      ),
    ]),
  ),
  MaxCapacity: v.optional(
    v.intersect([
      MaxCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of compute nodes that DataBrew can use when the job processes data.',
        ),
      ),
    ]),
  ),
  MaxRetries: v.optional(
    v.intersect([
      MaxRetriesSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of times to retry the job after a job run fails.'),
      ),
    ]),
  ),
  OutputLocation: S3LocationSchema,
  ValidationConfigurations: v.optional(
    v.intersect([
      ValidationConfigurationListSchema,
      v.pipe(
        v.any(),
        v.description('List of validation configurations that are applied to the profile job.'),
      ),
    ]),
  ),
  RoleArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
      ),
    ),
  ]),
  Timeout: v.optional(
    v.intersect([
      TimeoutSchema,
      v.pipe(
        v.any(),
        v.description(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
      ),
    ]),
  ),
  JobSample: v.optional(
    v.intersect([
      JobSampleSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sample configuration for Profile Jobs only. Determines the number of rows on which the Profile job will be executed. If a JobSample value is not provided for profile jobs, the default value will be used. The default value is CUSTOM_ROWS for the mode parameter and 20000 for the size parameter.',
        ),
      ),
    ]),
  ),
})

export type UpdateProfileJobRequest = v.InferOutput<typeof UpdateProfileJobRequestSchema>

export const UpdateProjectRequestSchema = v.object({
  Sample: v.optional(SampleSchema),
  RoleArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role to be assumed for this request.',
      ),
    ),
  ]),
})

export type UpdateProjectRequest = v.InferOutput<typeof UpdateProjectRequestSchema>

export const UpdateRecipeJobRequestSchema = v.object({
  EncryptionKeyArn: v.optional(
    v.intersect([
      EncryptionKeyArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
        ),
      ),
    ]),
  ),
  EncryptionMode: v.optional(
    v.intersect([
      EncryptionModeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
      ),
    ]),
  ),
  LogSubscription: v.optional(
    v.intersect([
      LogSubscriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
      ),
    ]),
  ),
  MaxCapacity: v.optional(
    v.intersect([
      MaxCapacitySchema,
      v.pipe(
        v.any(),
        v.description(
          'The maximum number of nodes that DataBrew can consume when the job processes data.',
        ),
      ),
    ]),
  ),
  MaxRetries: v.optional(
    v.intersect([
      MaxRetriesSchema,
      v.pipe(
        v.any(),
        v.description('The maximum number of times to retry the job after a job run fails.'),
      ),
    ]),
  ),
  Outputs: v.optional(
    v.intersect([
      OutputListSchema,
      v.pipe(
        v.any(),
        v.description('One or more artifacts that represent the output from running the job. '),
      ),
    ]),
  ),
  DataCatalogOutputs: v.optional(
    v.intersect([
      DataCatalogOutputListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more artifacts that represent the Glue Data Catalog output from running the job.',
        ),
      ),
    ]),
  ),
  DatabaseOutputs: v.optional(
    v.intersect([
      DatabaseOutputListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
        ),
      ),
    ]),
  ),
  RoleArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
      ),
    ),
  ]),
  Timeout: v.optional(
    v.intersect([
      TimeoutSchema,
      v.pipe(
        v.any(),
        v.description(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
      ),
    ]),
  ),
})

export type UpdateRecipeJobRequest = v.InferOutput<typeof UpdateRecipeJobRequestSchema>

export const UpdateRecipeRequestSchema = v.partial(
  v.object({
    Description: v.intersect([
      RecipeDescriptionSchema,
      v.pipe(v.any(), v.description('A description of the recipe.')),
    ]),
    Steps: v.intersect([
      RecipeStepListSchema,
      v.pipe(
        v.any(),
        v.description(
          'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
        ),
      ),
    ]),
  }),
)

export type UpdateRecipeRequest = v.InferOutput<typeof UpdateRecipeRequestSchema>

export const UpdateRulesetRequestSchema = v.object({
  Description: v.optional(
    v.intersect([
      RulesetDescriptionSchema,
      v.pipe(v.any(), v.description('The description of the ruleset.')),
    ]),
  ),
  Rules: v.intersect([
    RuleListSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
      ),
    ),
  ]),
})

export type UpdateRulesetRequest = v.InferOutput<typeof UpdateRulesetRequestSchema>

export const UpdateScheduleRequestSchema = v.object({
  JobNames: v.optional(
    v.intersect([
      JobNameListSchema,
      v.pipe(
        v.any(),
        v.description('The name or names of one or more jobs to be run for this schedule.'),
      ),
    ]),
  ),
  CronExpression: v.intersect([
    CronExpressionSchema,
    v.pipe(
      v.any(),
      v.description(
        'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
      ),
    ),
  ]),
})

export type UpdateScheduleRequest = v.InferOutput<typeof UpdateScheduleRequestSchema>

export const ValueReferenceSchema = v.pipe(
  v.string(),
  v.regex(/^:[A-Za-z0-9_]+$/),
  v.minCodePoints(2),
  v.maxCodePoints(128),
)

export type ValueReference = v.InferOutput<typeof ValueReferenceSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postRecipesNameBatchDeleteRecipeVersionHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    RecipeVersions: v.pipe(
      v.pipe(v.array(RecipeVersionSchema), v.minLength(1), v.maxLength(50)),
      v.description(
        'An array of version identifiers, for the recipe versions to be deleted. You can specify numeric versions (<code>X.Y</code>) or <code>LATEST_WORKING</code>. <code>LATEST_PUBLISHED</code> is not supported.',
      ),
    ),
  }),
  response: BatchDeleteRecipeVersionResponseSchema,
})

export const getRecipesHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
      recipeVersion: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListRecipesResponseSchema,
})

export const postRecipesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('A description for the recipe.'),
      ),
    ),
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        'A unique name for the recipe. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      ),
    ),
    Steps: v.pipe(
      v.array(RecipeStepSchema),
      v.description(
        'An array containing the steps to be performed by the recipe. Each recipe step consists of one recipe action and (optionally) an array of condition expressions.',
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('Metadata tags to apply to this recipe.'),
      ),
    ),
  }),
  response: CreateRecipeResponseSchema,
})

export const deleteRecipesNameRecipeVersionRecipeVersionHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    recipeVersion: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteRecipeVersionResponseSchema,
})

export const getRecipesNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  query: v.partial(
    v.object({ recipeVersion: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)) }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeRecipeResponseSchema,
})

export const putRecipesNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('A description of the recipe.'),
      ),
      Steps: v.pipe(
        v.array(RecipeStepSchema),
        v.description(
          'One or more steps to be performed by the recipe. Each step consists of an action, and the conditions under which the action should succeed.',
        ),
      ),
    }),
  ),
  response: UpdateRecipeResponseSchema,
})

export const postRecipesNamePublishRecipeHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description(
          'A description of the recipe to be published, for this version of the recipe.',
        ),
      ),
    }),
  ),
  response: PublishRecipeResponseSchema,
})

export const getDatasetsHandler = defineHandler({
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListDatasetsResponseSchema,
})

export const postDatasetsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        'The name of the dataset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      ),
    ),
    Format: v.optional(
      v.pipe(
        v.picklist(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC']),
        v.description(
          'The file format of a dataset that is created from an Amazon S3 file or folder.',
        ),
      ),
    ),
    FormatOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Json: v.intersect([
              JsonOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Options that define how JSON input is to be interpreted by DataBrew.',
                ),
              ),
            ]),
            Excel: v.intersect([
              ExcelOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Options that define how Excel input is to be interpreted by DataBrew.',
                ),
              ),
            ]),
            Csv: v.intersect([
              CsvOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Options that define how CSV input is to be interpreted by DataBrew.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
        ),
      ),
    ),
    Input: v.pipe(
      v.partial(
        v.object({
          S3InputDefinition: v.intersect([
            S3LocationSchema,
            v.pipe(v.any(), v.description('The Amazon S3 location where the data is stored.')),
          ]),
          DataCatalogInputDefinition: v.intersect([
            DataCatalogInputDefinitionSchema,
            v.pipe(v.any(), v.description('The Glue Data Catalog parameters for the data.')),
          ]),
          DatabaseInputDefinition: v.intersect([
            DatabaseInputDefinitionSchema,
            v.pipe(
              v.any(),
              v.description('Connection information for dataset input files stored in a database.'),
            ),
          ]),
          Metadata: v.intersect([
            MetadataSchema,
            v.pipe(
              v.any(),
              v.description(
                'Contains additional resource information needed for specific datasets.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
      ),
    ),
    PathOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            LastModifiedDateCondition: v.intersect([
              FilterExpressionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                ),
              ),
            ]),
            FilesLimit: v.intersect([
              FilesLimitSchema,
              v.pipe(
                v.any(),
                v.description(
                  'If provided, this structure imposes a limit on a number of files that should be selected.',
                ),
              ),
            ]),
            Parameters: v.intersect([
              PathParametersMapSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
        ),
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('Metadata tags to apply to this dataset.'),
      ),
    ),
  }),
  response: CreateDatasetResponseSchema,
})

export const getDatasetsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeDatasetResponseSchema,
})

export const putDatasetsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Format: v.optional(
      v.pipe(
        v.picklist(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC']),
        v.description(
          'The file format of a dataset that is created from an Amazon S3 file or folder.',
        ),
      ),
    ),
    FormatOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Json: v.intersect([
              JsonOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Options that define how JSON input is to be interpreted by DataBrew.',
                ),
              ),
            ]),
            Excel: v.intersect([
              ExcelOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Options that define how Excel input is to be interpreted by DataBrew.',
                ),
              ),
            ]),
            Csv: v.intersect([
              CsvOptionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Options that define how CSV input is to be interpreted by DataBrew.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
        ),
      ),
    ),
    Input: v.pipe(
      v.partial(
        v.object({
          S3InputDefinition: v.intersect([
            S3LocationSchema,
            v.pipe(v.any(), v.description('The Amazon S3 location where the data is stored.')),
          ]),
          DataCatalogInputDefinition: v.intersect([
            DataCatalogInputDefinitionSchema,
            v.pipe(v.any(), v.description('The Glue Data Catalog parameters for the data.')),
          ]),
          DatabaseInputDefinition: v.intersect([
            DatabaseInputDefinitionSchema,
            v.pipe(
              v.any(),
              v.description('Connection information for dataset input files stored in a database.'),
            ),
          ]),
          Metadata: v.intersect([
            MetadataSchema,
            v.pipe(
              v.any(),
              v.description(
                'Contains additional resource information needed for specific datasets.',
              ),
            ),
          ]),
        }),
      ),
      v.description(
        'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
      ),
    ),
    PathOptions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            LastModifiedDateCondition: v.intersect([
              FilterExpressionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'If provided, this structure defines a date range for matching Amazon S3 objects based on their LastModifiedDate attribute in Amazon S3.',
                ),
              ),
            ]),
            FilesLimit: v.intersect([
              FilesLimitSchema,
              v.pipe(
                v.any(),
                v.description(
                  'If provided, this structure imposes a limit on a number of files that should be selected.',
                ),
              ),
            ]),
            Parameters: v.intersect([
              PathParametersMapSchema,
              v.pipe(
                v.any(),
                v.description(
                  'A structure that maps names of parameters used in the Amazon S3 path of a dataset to their definitions.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
        ),
      ),
    ),
  }),
  response: UpdateDatasetResponseSchema,
})

export const deleteDatasetsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteDatasetResponseSchema,
})

export const postProfileJobsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    DatasetName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name of the dataset that this job is to act upon.'),
    ),
    EncryptionKeyArn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description(
          'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
        ),
      ),
    ),
    EncryptionMode: v.optional(
      v.pipe(
        v.picklist(['SSE-KMS', 'SSE-S3']),
        v.description(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - <code>SSE-KMS</code> - Server-side encryption with KMS-managed keys.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
      ),
    ),
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
      v.description(
        'The name of the job to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      ),
    ),
    LogSubscription: v.optional(
      v.pipe(
        v.picklist(['ENABLE', 'DISABLE']),
        v.description(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
      ),
    ),
    MaxCapacity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum number of nodes that DataBrew can use when the job processes data.',
        ),
      ),
    ),
    MaxRetries: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The maximum number of times to retry the job after a job run fails.'),
      ),
    ),
    OutputLocation: v.pipe(
      v.partial(
        v.object({
          Bucket: v.intersect([
            BucketSchema,
            v.pipe(v.any(), v.description('The Amazon S3 bucket name.')),
          ]),
          Key: v.intersect([
            KeySchema,
            v.pipe(v.any(), v.description('The unique name of the object in the bucket.')),
          ]),
          BucketOwner: v.intersect([
            BucketOwnerSchema,
            v.pipe(
              v.any(),
              v.description('The Amazon Web Services account ID of the bucket owner.'),
            ),
          ]),
        }),
      ),
      v.description(
        'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
      ),
    ),
    Configuration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            DatasetStatisticsConfiguration: v.intersect([
              StatisticsConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
                ),
              ),
            ]),
            ProfileColumns: v.intersect([
              ColumnSelectorListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
                ),
              ),
            ]),
            ColumnStatisticsConfigurations: v.intersect([
              ColumnStatisticsConfigurationListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
                ),
              ),
            ]),
            EntityDetectorConfiguration: v.intersect([
              EntityDetectorConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
        ),
      ),
    ),
    ValidationConfigurations: v.optional(
      v.pipe(
        v.pipe(v.array(ValidationConfigurationSchema), v.minLength(1)),
        v.description('List of validation configurations that are applied to the profile job.'),
      ),
    ),
    RoleArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('Metadata tags to apply to this job.'),
      ),
    ),
    Timeout: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
      ),
    ),
    JobSample: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Mode: v.intersect([
              SampleModeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
                ),
              ),
            ]),
            Size: v.intersect([
              JobSizeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
        ),
      ),
    ),
  }),
  response: CreateProfileJobResponseSchema,
})

export const putProfileJobsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Configuration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            DatasetStatisticsConfiguration: v.intersect([
              StatisticsConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Configuration for inter-column evaluations. Configuration can be used to select evaluations and override parameters of evaluations. When configuration is undefined, the profile job will run all supported inter-column evaluations. ',
                ),
              ),
            ]),
            ProfileColumns: v.intersect([
              ColumnSelectorListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'List of column selectors. ProfileColumns can be used to select columns from the dataset. When ProfileColumns is undefined, the profile job will profile all supported columns. ',
                ),
              ),
            ]),
            ColumnStatisticsConfigurations: v.intersect([
              ColumnStatisticsConfigurationListSchema,
              v.pipe(
                v.any(),
                v.description(
                  'List of configurations for column evaluations. ColumnStatisticsConfigurations are used to select evaluations and override parameters of evaluations for particular columns. When ColumnStatisticsConfigurations is undefined, the profile job will profile all supported columns and run all supported evaluations. ',
                ),
              ),
            ]),
            EntityDetectorConfiguration: v.intersect([
              EntityDetectorConfigurationSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
        ),
      ),
    ),
    EncryptionKeyArn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description(
          'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
        ),
      ),
    ),
    EncryptionMode: v.optional(
      v.pipe(
        v.picklist(['SSE-KMS', 'SSE-S3']),
        v.description(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
      ),
    ),
    LogSubscription: v.optional(
      v.pipe(
        v.picklist(['ENABLE', 'DISABLE']),
        v.description(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
      ),
    ),
    MaxCapacity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum number of compute nodes that DataBrew can use when the job processes data.',
        ),
      ),
    ),
    MaxRetries: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The maximum number of times to retry the job after a job run fails.'),
      ),
    ),
    OutputLocation: v.pipe(
      v.partial(
        v.object({
          Bucket: v.intersect([
            BucketSchema,
            v.pipe(v.any(), v.description('The Amazon S3 bucket name.')),
          ]),
          Key: v.intersect([
            KeySchema,
            v.pipe(v.any(), v.description('The unique name of the object in the bucket.')),
          ]),
          BucketOwner: v.intersect([
            BucketOwnerSchema,
            v.pipe(
              v.any(),
              v.description('The Amazon Web Services account ID of the bucket owner.'),
            ),
          ]),
        }),
      ),
      v.description(
        'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
      ),
    ),
    ValidationConfigurations: v.optional(
      v.pipe(
        v.pipe(v.array(ValidationConfigurationSchema), v.minLength(1)),
        v.description('List of validation configurations that are applied to the profile job.'),
      ),
    ),
    RoleArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
      ),
    ),
    Timeout: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
      ),
    ),
    JobSample: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Mode: v.intersect([
              SampleModeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>A value that determines whether the profile job is run on the entire dataset or a specified number of rows. This value must be one of the following:</p> <ul> <li> <p>FULL_DATASET - The profile job is run on the entire dataset.</p> </li> <li> <p>CUSTOM_ROWS - The profile job is run on the number of rows specified in the <code>Size</code> parameter.</p> </li> </ul>',
                ),
              ),
            ]),
            Size: v.intersect([
              JobSizeSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>The <code>Size</code> parameter is only required when the mode is CUSTOM_ROWS. The profile job is run on the specified number of rows. The maximum value for size is Long.MAX_VALUE.</p> <p>Long.MAX_VALUE = 9223372036854775807</p>',
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
        ),
      ),
    ),
  }),
  response: UpdateProfileJobResponseSchema,
})

export const getProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListProjectsResponseSchema,
})

export const postProjectsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    DatasetName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name of an existing dataset to associate this project with.'),
    ),
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        'A unique name for the new project. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      ),
    ),
    RecipeName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('The name of an existing recipe to associate with the project.'),
    ),
    Sample: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Size: v.intersect([
              SampleSizeSchema,
              v.pipe(v.any(), v.description('The number of rows in the sample.')),
            ]),
            Type: v.intersect([
              SampleTypeSchema,
              v.pipe(
                v.any(),
                v.description('The way in which DataBrew obtains rows from a dataset.'),
              ),
            ]),
          }),
        ),
        v.description(
          'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
        ),
      ),
    ),
    RoleArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed for this request.',
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('Metadata tags to apply to this project.'),
      ),
    ),
  }),
  response: CreateProjectResponseSchema,
})

export const getProjectsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeProjectResponseSchema,
})

export const putProjectsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Sample: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Size: v.intersect([
              SampleSizeSchema,
              v.pipe(v.any(), v.description('The number of rows in the sample.')),
            ]),
            Type: v.intersect([
              SampleTypeSchema,
              v.pipe(
                v.any(),
                v.description('The way in which DataBrew obtains rows from a dataset.'),
              ),
            ]),
          }),
        ),
        v.description(
          'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
        ),
      ),
    ),
    RoleArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        'The Amazon Resource Name (ARN) of the IAM role to be assumed for this request.',
      ),
    ),
  }),
  response: UpdateProjectResponseSchema,
})

export const deleteProjectsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteProjectResponseSchema,
})

export const putProjectsNameSendProjectSessionActionHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      Preview: v.pipe(
        v.boolean(),
        v.description('If true, the result of the recipe step will be returned, but not applied.'),
      ),
      RecipeStep: v.pipe(
        v.partial(
          v.object({
            Action: v.intersect([
              RecipeActionSchema,
              v.pipe(
                v.any(),
                v.description('The particular action to be performed in the recipe step.'),
              ),
            ]),
            ConditionExpressions: v.intersect([
              ConditionExpressionListSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>One or more conditions that must be met for the recipe step to succeed.</p> <note> <p>All of the conditions in the array must be met. In other words, all of the conditions must be combined using a logical AND operation.</p> </note>',
                ),
              ),
            ]),
          }),
        ),
        v.description('Represents a single step from a DataBrew recipe to be performed.'),
      ),
      StepIndex: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'The index from which to preview a step. This index is used to preview the result of steps that have already been applied, so that the resulting view frame is from earlier in the view frame stack.',
        ),
      ),
      ClientSessionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9][a-zA-Z0-9-]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        v.description(
          "A unique identifier for an interactive session that's currently open and ready for work. The action will be performed on this session.",
        ),
      ),
      ViewFrame: v.pipe(
        v.partial(
          v.object({
            StartColumnIndex: v.intersect([
              StartColumnIndexSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The starting index for the range of columns to return in the view frame.',
                ),
              ),
            ]),
            ColumnRange: v.intersect([
              ColumnRangeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of columns to include in the view frame, beginning with the <code>StartColumnIndex</code> value and ignoring any columns in the <code>HiddenColumns</code> list.',
                ),
              ),
            ]),
            HiddenColumns: v.intersect([
              HiddenColumnListSchema,
              v.pipe(v.any(), v.description('A list of columns to hide in the view frame.')),
            ]),
            StartRowIndex: v.intersect([
              StartRowIndexSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The starting index for the range of rows to return in the view frame.',
                ),
              ),
            ]),
            RowRange: v.intersect([
              RowRangeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of rows to include in the view frame, beginning with the <code>StartRowIndex</code> value.',
                ),
              ),
            ]),
            Analytics: v.intersect([
              AnalyticsModeSchema,
              v.pipe(
                v.any(),
                v.description(
                  'Controls if analytics computation is enabled or disabled. Enabled by default.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Represents the data being transformed during an action.'),
      ),
    }),
  ),
  response: SendProjectSessionActionResponseSchema,
})

export const putProjectsNameStartProjectSessionHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.partial(
    v.object({
      AssumeControl: v.pipe(
        v.boolean(),
        v.description(
          'A value that, if true, enables you to take control of a session, even if a different client is currently accessing the project.',
        ),
      ),
    }),
  ),
  response: StartProjectSessionResponseSchema,
})

export const postRecipeJobsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    DatasetName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the dataset that this job processes.'),
      ),
    ),
    EncryptionKeyArn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description(
          'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
        ),
      ),
    ),
    EncryptionMode: v.optional(
      v.pipe(
        v.picklist(['SSE-KMS', 'SSE-S3']),
        v.description(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
      ),
    ),
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
      v.description(
        'A unique name for the job. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      ),
    ),
    LogSubscription: v.optional(
      v.pipe(
        v.picklist(['ENABLE', 'DISABLE']),
        v.description(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
      ),
    ),
    MaxCapacity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum number of nodes that DataBrew can consume when the job processes data.',
        ),
      ),
    ),
    MaxRetries: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The maximum number of times to retry the job after a job run fails.'),
      ),
    ),
    Outputs: v.optional(
      v.pipe(
        v.pipe(v.array(OutputSchema), v.minLength(1)),
        v.description('One or more artifacts that represent the output from running the job.'),
      ),
    ),
    DataCatalogOutputs: v.optional(
      v.pipe(
        v.pipe(v.array(DataCatalogOutputSchema), v.minLength(1)),
        v.description(
          'One or more artifacts that represent the Glue Data Catalog output from running the job.',
        ),
      ),
    ),
    DatabaseOutputs: v.optional(
      v.pipe(
        v.pipe(v.array(DatabaseOutputSchema), v.minLength(1)),
        v.description(
          'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write to. ',
        ),
      ),
    ),
    ProjectName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description(
          'Either the name of an existing project, or a combination of a recipe and a dataset to associate with the recipe.',
        ),
      ),
    ),
    RecipeReference: v.optional(
      v.pipe(
        v.partial(
          v.object({
            Name: v.intersect([
              RecipeNameSchema,
              v.pipe(v.any(), v.description('The name of the recipe.')),
            ]),
            RecipeVersion: v.intersect([
              RecipeVersionSchema,
              v.pipe(v.any(), v.description('The identifier for the version for the recipe. ')),
            ]),
          }),
        ),
        v.description('Represents the name and version of a DataBrew recipe.'),
      ),
    ),
    RoleArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('Metadata tags to apply to this job.'),
      ),
    ),
    Timeout: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
      ),
    ),
  }),
  response: CreateRecipeJobResponseSchema,
})

export const putRecipeJobsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    EncryptionKeyArn: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description(
          'The Amazon Resource Name (ARN) of an encryption key that is used to protect the job.',
        ),
      ),
    ),
    EncryptionMode: v.optional(
      v.pipe(
        v.picklist(['SSE-KMS', 'SSE-S3']),
        v.description(
          '<p>The encryption mode for the job, which can be one of the following:</p> <ul> <li> <p> <code>SSE-KMS</code> - Server-side encryption with keys managed by KMS.</p> </li> <li> <p> <code>SSE-S3</code> - Server-side encryption with keys managed by Amazon S3.</p> </li> </ul>',
        ),
      ),
    ),
    LogSubscription: v.optional(
      v.pipe(
        v.picklist(['ENABLE', 'DISABLE']),
        v.description(
          'Enables or disables Amazon CloudWatch logging for the job. If logging is enabled, CloudWatch writes one log stream for each job run.',
        ),
      ),
    ),
    MaxCapacity: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum number of nodes that DataBrew can consume when the job processes data.',
        ),
      ),
    ),
    MaxRetries: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('The maximum number of times to retry the job after a job run fails.'),
      ),
    ),
    Outputs: v.optional(
      v.pipe(
        v.pipe(v.array(OutputSchema), v.minLength(1)),
        v.description('One or more artifacts that represent the output from running the job. '),
      ),
    ),
    DataCatalogOutputs: v.optional(
      v.pipe(
        v.pipe(v.array(DataCatalogOutputSchema), v.minLength(1)),
        v.description(
          'One or more artifacts that represent the Glue Data Catalog output from running the job.',
        ),
      ),
    ),
    DatabaseOutputs: v.optional(
      v.pipe(
        v.pipe(v.array(DatabaseOutputSchema), v.minLength(1)),
        v.description(
          'Represents a list of JDBC database output objects which defines the output destination for a DataBrew recipe job to write into.',
        ),
      ),
    ),
    RoleArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        'The Amazon Resource Name (ARN) of the Identity and Access Management (IAM) role to be assumed when DataBrew runs the job.',
      ),
    ),
    Timeout: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          "The job's timeout in minutes. A job that attempts to run longer than this timeout period ends with a status of <code>TIMEOUT</code>.",
        ),
      ),
    ),
  }),
  response: UpdateRecipeJobResponseSchema,
})

export const getRulesetsHandler = defineHandler({
  query: v.partial(
    v.object({
      targetArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListRulesetsResponseSchema,
})

export const postRulesetsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        'The name of the ruleset to be created. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      ),
    ),
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('The description of the ruleset.'),
      ),
    ),
    TargetArn: v.pipe(
      v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
      v.description(
        'The Amazon Resource Name (ARN) of a resource (dataset) that the ruleset is associated with.',
      ),
    ),
    Rules: v.pipe(
      v.pipe(v.array(RuleSchema), v.minLength(1)),
      v.description(
        'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('Metadata tags to apply to the ruleset.'),
      ),
    ),
  }),
  response: CreateRulesetResponseSchema,
})

export const getRulesetsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeRulesetResponseSchema,
})

export const putRulesetsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Description: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('The description of the ruleset.'),
      ),
    ),
    Rules: v.pipe(
      v.pipe(v.array(RuleSchema), v.minLength(1)),
      v.description(
        'A list of rules that are defined with the ruleset. A rule includes one or more checks to be validated on a DataBrew dataset.',
      ),
    ),
  }),
  response: UpdateRulesetResponseSchema,
})

export const deleteRulesetsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteRulesetResponseSchema,
})

export const getSchedulesHandler = defineHandler({
  query: v.partial(
    v.object({
      jobName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListSchedulesResponseSchema,
})

export const postSchedulesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    JobNames: v.optional(
      v.pipe(
        v.pipe(v.array(JobNameSchema), v.maxLength(50)),
        v.description('The name or names of one or more jobs to be run.'),
      ),
    ),
    CronExpression: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
      v.description(
        'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
      ),
    ),
    Tags: v.optional(
      v.pipe(
        v.record(v.string(), TagValueSchema),
        v.description('Metadata tags to apply to this schedule.'),
      ),
    ),
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description(
        'A unique name for the schedule. Valid characters are alphanumeric (A-Z, a-z, 0-9), hyphen (-), period (.), and space.',
      ),
    ),
  }),
  response: CreateScheduleResponseSchema,
})

export const getSchedulesNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeScheduleResponseSchema,
})

export const putSchedulesNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    JobNames: v.optional(
      v.pipe(
        v.pipe(v.array(JobNameSchema), v.maxLength(50)),
        v.description('The name or names of one or more jobs to be run for this schedule.'),
      ),
    ),
    CronExpression: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
      v.description(
        'The date or dates and time or times when the jobs are to be run. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/jobs.cron.html">Cron expressions</a> in the <i>Glue DataBrew Developer Guide</i>.',
      ),
    ),
  }),
  response: UpdateScheduleResponseSchema,
})

export const deleteSchedulesNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteScheduleResponseSchema,
})

export const getJobsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeJobResponseSchema,
})

export const deleteJobsNameHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DeleteJobResponseSchema,
})

export const getJobsNameJobRunRunIdHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
    runId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: DescribeJobRunResponseSchema,
})

export const getJobsNameJobRunsHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)) }),
  query: v.partial(
    v.object({
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListJobRunsResponseSchema,
})

export const getJobsHandler = defineHandler({
  query: v.partial(
    v.object({
      datasetName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
      nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
      projectName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListJobsResponseSchema,
})

export const postJobsNameStartJobRunHandler = defineHandler({
  param: v.object({ name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: StartJobRunResponseSchema,
})

export const postJobsNameJobRunRunIdStopJobRunHandler = defineHandler({
  param: v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(240)),
    runId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: StopJobRunResponseSchema,
})

export const getRecipeVersionsNameHandler = defineHandler({
  query: v.object({
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(100),
      ),
    ),
    nextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000))),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    MaxResults: v.optional(v.string()),
    NextToken: v.optional(v.string()),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListRecipeVersionsResponseSchema,
})

export const getTagsResourceArnHandler = defineHandler({
  param: v.object({ ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  param: v.object({ ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    Tags: v.pipe(
      v.record(v.string(), TagValueSchema),
      v.description('One or more tags to be assigned to the resource.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  param: v.object({ ResourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
  query: v.object({
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(1),
      v.maxLength(200),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  response: UntagResourceResponseSchema,
})
