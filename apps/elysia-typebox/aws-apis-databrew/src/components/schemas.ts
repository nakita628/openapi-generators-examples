import { t } from 'elysia'

export const RecipeNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const ErrorCodeSchema = t.String({ pattern: '^[1-5][0-9][0-9]$' })

export const RecipeErrorMessageSchema = t.String()

export const RecipeVersionSchema = t.String({ minLength: 1, maxLength: 16 })

export const RecipeVersionErrorDetailSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([RecipeErrorMessageSchema, t.Unknown()])),
    RecipeVersion: t.Optional(t.Intersect([RecipeVersionSchema, t.Unknown()])),
  },
  {
    description:
      'Represents any errors encountered when attempting to delete multiple recipe versions.',
  },
)

export const RecipeErrorListSchema = t.Array(RecipeVersionErrorDetailSchema)

export const BatchDeleteRecipeVersionResponseSchema = t.Object({
  Name: t.Intersect([RecipeNameSchema, t.Unknown()]),
  Errors: t.Optional(t.Intersect([RecipeErrorListSchema, t.Unknown()])),
})

export const ConflictExceptionSchema = t.Unknown()

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ValidationExceptionSchema = t.Unknown()

export const DatasetNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const CreateDatasetResponseSchema = t.Object({
  Name: t.Intersect([DatasetNameSchema, t.Unknown()]),
})

export const MultiLineSchema = t.Boolean()

export const JsonOptionsSchema = t.Object(
  { MultiLine: t.Optional(t.Intersect([MultiLineSchema, t.Unknown()])) },
  {
    description:
      'Represents the JSON-specific options that define how input is to be interpreted by Glue DataBrew.',
  },
)

export const SheetNameSchema = t.String({ minLength: 1, maxLength: 31 })

export const SheetNameListSchema = t.Array(SheetNameSchema, { minItems: 1, maxItems: 1 })

export const SheetIndexSchema = t.Integer({ minimum: 0, maximum: 200 })

export const SheetIndexListSchema = t.Array(SheetIndexSchema, { minItems: 1, maxItems: 1 })

export const HeaderRowSchema = t.Boolean()

export const ExcelOptionsSchema = t.Object(
  {
    SheetNames: t.Optional(t.Intersect([SheetNameListSchema, t.Unknown()])),
    SheetIndexes: t.Optional(t.Intersect([SheetIndexListSchema, t.Unknown()])),
    HeaderRow: t.Optional(t.Intersect([HeaderRowSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a set of options that define how DataBrew will interpret a Microsoft Excel file when creating a dataset from that file.',
  },
)

export const DelimiterSchema = t.String({ minLength: 1, maxLength: 1 })

export const CsvOptionsSchema = t.Object(
  {
    Delimiter: t.Optional(t.Intersect([DelimiterSchema, t.Unknown()])),
    HeaderRow: t.Optional(t.Intersect([HeaderRowSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a set of options that define how DataBrew will read a comma-separated value (CSV) file when creating a dataset from that file.',
  },
)

export const BucketSchema = t.String({ minLength: 3, maxLength: 63 })

export const KeySchema = t.String({ minLength: 1, maxLength: 1280 })

export const BucketOwnerSchema = t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 })

export const S3LocationSchema = t.Object(
  {
    Bucket: t.Intersect([BucketSchema, t.Unknown()]),
    Key: t.Optional(t.Intersect([KeySchema, t.Unknown()])),
    BucketOwner: t.Optional(t.Intersect([BucketOwnerSchema, t.Unknown()])),
  },
  {
    description:
      'Represents an Amazon S3 location (bucket name, bucket owner, and object key) where DataBrew can read input data, or write output from a job.',
  },
)

export const CatalogIdSchema = t.String({ minLength: 1, maxLength: 255 })

export const DatabaseNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const TableNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const DataCatalogInputDefinitionSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdSchema, t.Unknown()])),
    DatabaseName: t.Intersect([DatabaseNameSchema, t.Unknown()]),
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    TempDirectory: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
  },
  {
    description:
      'Represents how metadata stored in the Glue Data Catalog is defined in a DataBrew dataset. ',
  },
)

export const GlueConnectionNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const DatabaseTableNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const QueryStringSchema = t.String({ minLength: 1, maxLength: 10000 })

export const DatabaseInputDefinitionSchema = t.Object(
  {
    GlueConnectionName: t.Intersect([GlueConnectionNameSchema, t.Unknown()]),
    DatabaseTableName: t.Optional(t.Intersect([DatabaseTableNameSchema, t.Unknown()])),
    TempDirectory: t.Optional(S3LocationSchema),
    QueryString: t.Optional(t.Intersect([QueryStringSchema, t.Unknown()])),
  },
  { description: 'Connection information for dataset input files stored in a database.' },
)

export const ArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const MetadataSchema = t.Object(
  { SourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])) },
  { description: 'Contains additional resource information needed for specific datasets.' },
)

export const ExpressionSchema = t.String({
  pattern: '^[<>0-9A-Za-z_.,:)(!= ]+$',
  minLength: 4,
  maxLength: 1024,
})

export const ConditionValueSchema = t.String({ maxLength: 1024 })

export const ValuesMapSchema = t.Record(t.String(), ConditionValueSchema)

export const FilterExpressionSchema = t.Object(
  {
    Expression: t.Intersect([ExpressionSchema, t.Unknown()]),
    ValuesMap: t.Intersect([ValuesMapSchema, t.Unknown()]),
  },
  {
    description:
      'Represents a structure for defining parameter conditions. Supported conditions are described here: <a href="https://docs.aws.amazon.com/databrew/latest/dg/datasets.multiple-files.html#conditions.for.dynamic.datasets">Supported conditions for dynamic datasets</a> in the <i>Glue DataBrew Developer Guide</i>.',
  },
)

export const MaxFilesSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const OrderedBySchema = t.Literal('LAST_MODIFIED_DATE')

export const OrderSchema = t.UnionEnum(['DESCENDING', 'ASCENDING'], { default: undefined })

export const FilesLimitSchema = t.Object(
  {
    MaxFiles: t.Intersect([MaxFilesSchema, t.Unknown()]),
    OrderedBy: t.Optional(t.Intersect([OrderedBySchema, t.Unknown()])),
    Order: t.Optional(t.Intersect([OrderSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a limit imposed on number of Amazon S3 files that should be selected for a dataset from a connected Amazon S3 path.',
  },
)

export const PathParameterNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const ParameterTypeSchema = t.UnionEnum(['Datetime', 'Number', 'String'], {
  default: undefined,
})

export const DatetimeFormatSchema = t.String({ minLength: 2, maxLength: 100 })

export const TimezoneOffsetSchema = t.String({
  pattern: '^(Z|[-+](\\d|\\d{2}|\\d{2}:?\\d{2}))$',
  minLength: 1,
  maxLength: 6,
})

export const LocaleCodeSchema = t.String({
  pattern: '^[A-Za-z0-9_\\.#@\\-]+$',
  minLength: 2,
  maxLength: 100,
})

export const DatetimeOptionsSchema = t.Object(
  {
    Format: t.Intersect([DatetimeFormatSchema, t.Unknown()]),
    TimezoneOffset: t.Optional(t.Intersect([TimezoneOffsetSchema, t.Unknown()])),
    LocaleCode: t.Optional(t.Intersect([LocaleCodeSchema, t.Unknown()])),
  },
  {
    description:
      'Represents additional options for correct interpretation of datetime parameters used in the Amazon S3 path of a dataset.',
  },
)

export const CreateColumnSchema = t.Boolean()

export const DatasetParameterSchema = t.Object(
  {
    Name: t.Intersect([PathParameterNameSchema, t.Unknown()]),
    Type: t.Intersect([ParameterTypeSchema, t.Unknown()]),
    DatetimeOptions: t.Optional(t.Intersect([DatetimeOptionsSchema, t.Unknown()])),
    CreateColumn: t.Optional(t.Intersect([CreateColumnSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([FilterExpressionSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a dataset parameter that defines type and conditions for a parameter in the Amazon S3 path of the dataset.',
  },
)

export const PathParametersMapSchema = t.Record(t.String(), DatasetParameterSchema, {
  minProperties: 1,
  maxProperties: 10,
  description:
    'A structure that map names of parameters used in the Amazon S3 path of a dataset to their definitions. A definition includes parameter type and conditions.',
})

export const TagValueSchema = t.String({ maxLength: 256 })

export const AccessDeniedExceptionSchema = t.Unknown()

export const ServiceQuotaExceededExceptionSchema = t.Unknown()

export const JobNameSchema = t.String({ minLength: 1, maxLength: 240 })

export const CreateProfileJobResponseSchema = t.Object({
  Name: t.Intersect([JobNameSchema, t.Unknown()]),
})

export const StatisticSchema = t.String({ pattern: '^[A-Z\\_]+$', minLength: 1, maxLength: 128 })

export const StatisticListSchema = t.Array(StatisticSchema, { minItems: 1 })

export const ParameterValueSchema = t.String({ minLength: 1, maxLength: 32768 })

export const ParameterMapSchema = t.Record(t.String(), ParameterValueSchema)

export const StatisticOverrideSchema = t.Object(
  {
    Statistic: t.Intersect([StatisticSchema, t.Unknown()]),
    Parameters: t.Intersect([ParameterMapSchema, t.Unknown()]),
  },
  { description: 'Override of a particular evaluation for a profile job. ' },
)

export const StatisticOverrideListSchema = t.Array(StatisticOverrideSchema, { minItems: 1 })

export const StatisticsConfigurationSchema = t.Object(
  {
    IncludedStatistics: t.Optional(t.Intersect([StatisticListSchema, t.Unknown()])),
    Overrides: t.Optional(t.Intersect([StatisticOverrideListSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration of evaluations for a profile job. This configuration can be used to select evaluations and override the parameters of selected evaluations. ',
  },
)

export const ColumnNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const ColumnSelectorSchema = t.Object(
  {
    Regex: t.Optional(t.Intersect([ColumnNameSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([ColumnNameSchema, t.Unknown()])),
  },
  {
    description:
      'Selector of a column from a dataset for profile job configuration. One selector includes either a column name or a regular expression.',
  },
)

export const ColumnSelectorListSchema = t.Array(ColumnSelectorSchema, { minItems: 1 })

export const ColumnStatisticsConfigurationSchema = t.Object(
  {
    Selectors: t.Optional(t.Intersect([ColumnSelectorListSchema, t.Unknown()])),
    Statistics: t.Intersect([StatisticsConfigurationSchema, t.Unknown()]),
  },
  {
    description:
      'Configuration for column evaluations for a profile job. ColumnStatisticsConfiguration can be used to select evaluations and override parameters of evaluations for particular columns. ',
  },
)

export const ColumnStatisticsConfigurationListSchema = t.Array(
  ColumnStatisticsConfigurationSchema,
  { minItems: 1 },
)

export const EntityTypeSchema = t.String({
  pattern: '^[A-Z_][A-Z\\\\d_]*$',
  minLength: 1,
  maxLength: 128,
})

export const EntityTypeListSchema = t.Array(EntityTypeSchema, { minItems: 1 })

export const AllowedStatisticsSchema = t.Object(
  { Statistics: t.Intersect([StatisticListSchema, t.Unknown()]) },
  {
    description:
      'Configuration of statistics that are allowed to be run on columns that contain detected entities. When undefined, no statistics will be computed on columns that contain detected entities.',
  },
)

export const AllowedStatisticListSchema = t.Array(AllowedStatisticsSchema, { minItems: 1 })

export const EntityDetectorConfigurationSchema = t.Object(
  {
    EntityTypes: t.Intersect([EntityTypeListSchema, t.Unknown()]),
    AllowedStatistics: t.Optional(t.Intersect([AllowedStatisticListSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration of entity detection for a profile job. When undefined, entity detection is disabled.',
  },
)

export const ValidationModeSchema = t.Literal('CHECK_ALL')

export const ValidationConfigurationSchema = t.Object(
  {
    RulesetArn: t.Intersect([ArnSchema, t.Unknown()]),
    ValidationMode: t.Optional(t.Intersect([ValidationModeSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration for data quality validation. Used to select the Rulesets and Validation Mode to be used in the profile job. When ValidationConfiguration is null, the profile job will run without data quality validation.',
  },
)

export const SampleModeSchema = t.UnionEnum(['FULL_DATASET', 'CUSTOM_ROWS'], { default: undefined })

export const JobSizeSchema = t.Integer({ maximum: 9007199254740991 })

export const ProjectNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const CreateProjectResponseSchema = t.Object({
  Name: t.Intersect([ProjectNameSchema, t.Unknown()]),
})

export const SampleSizeSchema = t.Integer({ minimum: 1, maximum: 5000 })

export const SampleTypeSchema = t.UnionEnum(['FIRST_N', 'LAST_N', 'RANDOM'], { default: undefined })

export const InternalServerExceptionSchema = t.Unknown()

export const CreateRecipeResponseSchema = t.Object({
  Name: t.Intersect([RecipeNameSchema, t.Unknown()]),
})

export const OperationSchema = t.String({ pattern: '^[A-Z\\_]+$', minLength: 1, maxLength: 128 })

export const RecipeActionSchema = t.Object(
  {
    Operation: t.Intersect([OperationSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([ParameterMapSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a transformation and associated parameters that are used to apply a change to a DataBrew dataset. For more information, see <a href="https://docs.aws.amazon.com/databrew/latest/dg/recipe-actions-reference.html">Recipe actions reference</a>.',
  },
)

export const ConditionSchema = t.String({ pattern: '^[A-Z\\_]+$', minLength: 1, maxLength: 128 })

export const TargetColumnSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ConditionExpressionSchema = t.Object(
  {
    Condition: t.Intersect([ConditionSchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([ConditionValueSchema, t.Unknown()])),
    TargetColumn: t.Intersect([TargetColumnSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Represents an individual condition that evaluates to true or false.</p> <p>Conditions are used with recipe actions. The action is only performed for column values where the condition evaluates to true.</p> <p>If a recipe requires more than one condition, then the recipe must specify multiple <code>ConditionExpression</code> elements. Each condition is applied to the rows in a dataset first, before the recipe action is performed.</p>',
  },
)

export const ConditionExpressionListSchema = t.Array(ConditionExpressionSchema)

export const RecipeStepSchema = t.Object(
  {
    Action: t.Intersect([RecipeActionSchema, t.Unknown()]),
    ConditionExpressions: t.Optional(t.Intersect([ConditionExpressionListSchema, t.Unknown()])),
  },
  { description: 'Represents a single step from a DataBrew recipe to be performed.' },
)

export const CreateRecipeJobResponseSchema = t.Object({
  Name: t.Intersect([JobNameSchema, t.Unknown()]),
})

export const CompressionFormatSchema = t.UnionEnum(
  ['GZIP', 'LZ4', 'SNAPPY', 'BZIP2', 'DEFLATE', 'LZO', 'BROTLI', 'ZSTD', 'ZLIB'],
  { default: undefined },
)

export const OutputFormatSchema = t.UnionEnum(
  ['CSV', 'JSON', 'PARQUET', 'GLUEPARQUET', 'AVRO', 'ORC', 'XML', 'TABLEAUHYPER'],
  { default: undefined },
)

export const ColumnNameListSchema = t.Array(ColumnNameSchema, { maxItems: 200 })

export const OverwriteOutputSchema = t.Boolean()

export const CsvOutputOptionsSchema = t.Object(
  { Delimiter: t.Optional(t.Intersect([DelimiterSchema, t.Unknown()])) },
  {
    description:
      'Represents a set of options that define how DataBrew will write a comma-separated value (CSV) file.',
  },
)

export const OutputFormatOptionsSchema = t.Object(
  { Csv: t.Optional(t.Intersect([CsvOutputOptionsSchema, t.Unknown()])) },
  {
    description:
      'Represents a set of options that define the structure of comma-separated (CSV) job output.',
  },
)

export const MaxOutputFilesSchema = t.Integer({ minimum: 1, maximum: 999 })

export const OutputSchema = t.Object(
  {
    CompressionFormat: t.Optional(t.Intersect([CompressionFormatSchema, t.Unknown()])),
    Format: t.Optional(t.Intersect([OutputFormatSchema, t.Unknown()])),
    PartitionColumns: t.Optional(t.Intersect([ColumnNameListSchema, t.Unknown()])),
    Location: t.Intersect([S3LocationSchema, t.Unknown()]),
    Overwrite: t.Optional(t.Intersect([OverwriteOutputSchema, t.Unknown()])),
    FormatOptions: t.Optional(t.Intersect([OutputFormatOptionsSchema, t.Unknown()])),
    MaxOutputFiles: t.Optional(t.Intersect([MaxOutputFilesSchema, t.Unknown()])),
  },
  {
    description:
      'Represents options that specify how and where in Amazon S3 DataBrew writes the output generated by recipe jobs or profile jobs.',
  },
)

export const S3TableOutputOptionsSchema = t.Object(
  { Location: t.Intersect([S3LocationSchema, t.Unknown()]) },
  {
    description:
      'Represents options that specify how and where DataBrew writes the Amazon S3 output generated by recipe jobs.',
  },
)

export const DatabaseTableOutputOptionsSchema = t.Object(
  {
    TempDirectory: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
    TableName: t.Intersect([DatabaseTableNameSchema, t.Unknown()]),
  },
  {
    description:
      'Represents options that specify how and where DataBrew writes the database output generated by recipe jobs.',
  },
)

export const DataCatalogOutputSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdSchema, t.Unknown()])),
    DatabaseName: t.Intersect([DatabaseNameSchema, t.Unknown()]),
    TableName: t.Intersect([TableNameSchema, t.Unknown()]),
    S3Options: t.Optional(t.Intersect([S3TableOutputOptionsSchema, t.Unknown()])),
    DatabaseOptions: t.Optional(t.Intersect([DatabaseTableOutputOptionsSchema, t.Unknown()])),
    Overwrite: t.Optional(t.Intersect([OverwriteOutputSchema, t.Unknown()])),
  },
  {
    description:
      'Represents options that specify how and where in the Glue Data Catalog DataBrew writes the output generated by recipe jobs.',
  },
)

export const DatabaseOutputModeSchema = t.Literal('NEW_TABLE')

export const DatabaseOutputSchema = t.Object(
  {
    GlueConnectionName: t.Intersect([GlueConnectionNameSchema, t.Unknown()]),
    DatabaseOptions: t.Intersect([DatabaseTableOutputOptionsSchema, t.Unknown()]),
    DatabaseOutputMode: t.Optional(t.Intersect([DatabaseOutputModeSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a JDBC database output object which defines the output destination for a DataBrew recipe job to write into.',
  },
)

export const RulesetNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const CreateRulesetResponseSchema = t.Object({
  Name: t.Intersect([RulesetNameSchema, t.Unknown()]),
})

export const RuleNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const DisabledSchema = t.Boolean()

export const ThresholdValueSchema = t.Number({ format: 'double', minimum: 0 })

export const ThresholdTypeSchema = t.UnionEnum(
  ['GREATER_THAN_OR_EQUAL', 'LESS_THAN_OR_EQUAL', 'GREATER_THAN', 'LESS_THAN'],
  { default: undefined },
)

export const ThresholdUnitSchema = t.UnionEnum(['COUNT', 'PERCENTAGE'], { default: undefined })

export const ThresholdSchema = t.Object(
  {
    Value: t.Intersect([ThresholdValueSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([ThresholdTypeSchema, t.Unknown()])),
    Unit: t.Optional(t.Intersect([ThresholdUnitSchema, t.Unknown()])),
  },
  {
    description:
      'The threshold used with a non-aggregate check expression. The non-aggregate check expression will be applied to each row in a specific column. Then the threshold will be used to determine whether the validation succeeds.',
  },
)

export const RuleSchema = t.Object(
  {
    Name: t.Intersect([RuleNameSchema, t.Unknown()]),
    Disabled: t.Optional(t.Intersect([DisabledSchema, t.Unknown()])),
    CheckExpression: t.Intersect([ExpressionSchema, t.Unknown()]),
    SubstitutionMap: t.Optional(t.Intersect([ValuesMapSchema, t.Unknown()])),
    Threshold: t.Optional(t.Intersect([ThresholdSchema, t.Unknown()])),
    ColumnSelectors: t.Optional(t.Intersect([ColumnSelectorListSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a single data quality requirement that should be validated in the scope of this dataset.',
  },
)

export const ScheduleNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const CreateScheduleResponseSchema = t.Object({
  Name: t.Intersect([ScheduleNameSchema, t.Unknown()]),
})

export const DeleteDatasetResponseSchema = t.Object({
  Name: t.Intersect([DatasetNameSchema, t.Unknown()]),
})

export const DeleteJobResponseSchema = t.Object({ Name: t.Intersect([JobNameSchema, t.Unknown()]) })

export const DeleteProjectResponseSchema = t.Object({
  Name: t.Intersect([ProjectNameSchema, t.Unknown()]),
})

export const DeleteRecipeVersionResponseSchema = t.Object({
  Name: t.Intersect([RecipeNameSchema, t.Unknown()]),
  RecipeVersion: t.Intersect([RecipeVersionSchema, t.Unknown()]),
})

export const DeleteRulesetResponseSchema = t.Object({
  Name: t.Intersect([RulesetNameSchema, t.Unknown()]),
})

export const DeleteScheduleResponseSchema = t.Object({
  Name: t.Intersect([ScheduleNameSchema, t.Unknown()]),
})

export const CreatedBySchema = t.String()

export const DateSchema = t.Date()

export const InputFormatSchema = t.UnionEnum(['CSV', 'JSON', 'PARQUET', 'EXCEL', 'ORC'], {
  default: undefined,
})

export const FormatOptionsSchema = t.Object(
  {
    Json: t.Optional(t.Intersect([JsonOptionsSchema, t.Unknown()])),
    Excel: t.Optional(t.Intersect([ExcelOptionsSchema, t.Unknown()])),
    Csv: t.Optional(t.Intersect([CsvOptionsSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a set of options that define the structure of either comma-separated value (CSV), Excel, or JSON input.',
  },
)

export const InputSchema = t.Object(
  {
    S3InputDefinition: t.Optional(t.Intersect([S3LocationSchema, t.Unknown()])),
    DataCatalogInputDefinition: t.Optional(
      t.Intersect([DataCatalogInputDefinitionSchema, t.Unknown()]),
    ),
    DatabaseInputDefinition: t.Optional(t.Intersect([DatabaseInputDefinitionSchema, t.Unknown()])),
    Metadata: t.Optional(t.Intersect([MetadataSchema, t.Unknown()])),
  },
  {
    description:
      'Represents information on how DataBrew can find data, in either the Glue Data Catalog or Amazon S3.',
  },
)

export const LastModifiedBySchema = t.String()

export const SourceSchema = t.UnionEnum(['S3', 'DATA-CATALOG', 'DATABASE'], { default: undefined })

export const PathOptionsSchema = t.Object(
  {
    LastModifiedDateCondition: t.Optional(t.Intersect([FilterExpressionSchema, t.Unknown()])),
    FilesLimit: t.Optional(t.Intersect([FilesLimitSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([PathParametersMapSchema, t.Unknown()])),
  },
  {
    description:
      'Represents a set of options that define how DataBrew selects files for a given Amazon S3 path in a dataset.',
  },
)

export const TagMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 200,
})

export const DescribeDatasetResponseSchema = t.Object({
  CreatedBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
  CreateDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  Name: t.Intersect([DatasetNameSchema, t.Unknown()]),
  Format: t.Optional(t.Intersect([InputFormatSchema, t.Unknown()])),
  FormatOptions: t.Optional(FormatOptionsSchema),
  Input: InputSchema,
  LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(t.Intersect([LastModifiedBySchema, t.Unknown()])),
  Source: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
  PathOptions: t.Optional(t.Intersect([PathOptionsSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
})

export const EncryptionKeyArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const EncryptionModeSchema = t.UnionEnum(['SSE-KMS', 'SSE-S3'], { default: undefined })

export const JobTypeSchema = t.UnionEnum(['PROFILE', 'RECIPE'], { default: undefined })

export const LogSubscriptionSchema = t.UnionEnum(['ENABLE', 'DISABLE'], { default: undefined })

export const MaxCapacitySchema = t.Integer({ maximum: 9007199254740991 })

export const MaxRetriesSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const OutputListSchema = t.Array(OutputSchema, { minItems: 1 })

export const DataCatalogOutputListSchema = t.Array(DataCatalogOutputSchema, { minItems: 1 })

export const DatabaseOutputListSchema = t.Array(DatabaseOutputSchema, { minItems: 1 })

export const ProfileConfigurationSchema = t.Object(
  {
    DatasetStatisticsConfiguration: t.Optional(
      t.Intersect([StatisticsConfigurationSchema, t.Unknown()]),
    ),
    ProfileColumns: t.Optional(t.Intersect([ColumnSelectorListSchema, t.Unknown()])),
    ColumnStatisticsConfigurations: t.Optional(
      t.Intersect([ColumnStatisticsConfigurationListSchema, t.Unknown()]),
    ),
    EntityDetectorConfiguration: t.Optional(
      t.Intersect([EntityDetectorConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Configuration for profile jobs. Configuration can be used to select columns, do evaluations, and override default parameters of evaluations. When configuration is undefined, the profile job will apply default settings to all supported columns. ',
  },
)

export const ValidationConfigurationListSchema = t.Array(ValidationConfigurationSchema, {
  minItems: 1,
})

export const RecipeReferenceSchema = t.Object(
  {
    Name: t.Intersect([RecipeNameSchema, t.Unknown()]),
    RecipeVersion: t.Optional(t.Intersect([RecipeVersionSchema, t.Unknown()])),
  },
  { description: 'Represents the name and version of a DataBrew recipe.' },
)

export const TimeoutSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const JobSampleSchema = t.Object(
  {
    Mode: t.Optional(t.Intersect([SampleModeSchema, t.Unknown()])),
    Size: t.Optional(t.Intersect([JobSizeSchema, t.Unknown()])),
  },
  {
    description:
      "A sample configuration for profile jobs only, which determines the number of rows on which the profile job is run. If a <code>JobSample</code> value isn't provided, the default is used. The default value is CUSTOM_ROWS for the mode parameter and 20,000 for the size parameter.",
  },
)

export const DescribeJobResponseSchema = t.Object({
  CreateDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  CreatedBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
  DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
  EncryptionKeyArn: t.Optional(t.Intersect([EncryptionKeyArnSchema, t.Unknown()])),
  EncryptionMode: t.Optional(t.Intersect([EncryptionModeSchema, t.Unknown()])),
  Name: t.Intersect([JobNameSchema, t.Unknown()]),
  Type: t.Optional(t.Intersect([JobTypeSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(t.Intersect([LastModifiedBySchema, t.Unknown()])),
  LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  LogSubscription: t.Optional(t.Intersect([LogSubscriptionSchema, t.Unknown()])),
  MaxCapacity: t.Optional(t.Intersect([MaxCapacitySchema, t.Unknown()])),
  MaxRetries: t.Optional(t.Intersect([MaxRetriesSchema, t.Unknown()])),
  Outputs: t.Optional(t.Intersect([OutputListSchema, t.Unknown()])),
  DataCatalogOutputs: t.Optional(t.Intersect([DataCatalogOutputListSchema, t.Unknown()])),
  DatabaseOutputs: t.Optional(t.Intersect([DatabaseOutputListSchema, t.Unknown()])),
  ProjectName: t.Optional(t.Intersect([ProjectNameSchema, t.Unknown()])),
  ProfileConfiguration: t.Optional(t.Intersect([ProfileConfigurationSchema, t.Unknown()])),
  ValidationConfigurations: t.Optional(
    t.Intersect([ValidationConfigurationListSchema, t.Unknown()]),
  ),
  RecipeReference: t.Optional(RecipeReferenceSchema),
  ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
  JobSample: t.Optional(t.Intersect([JobSampleSchema, t.Unknown()])),
})

export const AttemptSchema = t.Integer({ maximum: 9007199254740991 })

export const JobRunErrorMessageSchema = t.String()

export const ExecutionTimeSchema = t.Integer({ maximum: 9007199254740991 })

export const JobRunIdSchema = t.String({ minLength: 1, maxLength: 255 })

export const JobRunStateSchema = t.UnionEnum(
  ['STARTING', 'RUNNING', 'STOPPING', 'STOPPED', 'SUCCEEDED', 'FAILED', 'TIMEOUT'],
  { default: undefined },
)

export const LogGroupNameSchema = t.String({ minLength: 1, maxLength: 512 })

export const StartedBySchema = t.String()

export const DescribeJobRunResponseSchema = t.Object({
  Attempt: t.Optional(t.Intersect([AttemptSchema, t.Unknown()])),
  CompletedOn: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
  ErrorMessage: t.Optional(t.Intersect([JobRunErrorMessageSchema, t.Unknown()])),
  ExecutionTime: t.Optional(t.Intersect([ExecutionTimeSchema, t.Unknown()])),
  JobName: t.Intersect([JobNameSchema, t.Unknown()]),
  ProfileConfiguration: t.Optional(t.Intersect([ProfileConfigurationSchema, t.Unknown()])),
  ValidationConfigurations: t.Optional(
    t.Intersect([ValidationConfigurationListSchema, t.Unknown()]),
  ),
  RunId: t.Optional(t.Intersect([JobRunIdSchema, t.Unknown()])),
  State: t.Optional(t.Intersect([JobRunStateSchema, t.Unknown()])),
  LogSubscription: t.Optional(t.Intersect([LogSubscriptionSchema, t.Unknown()])),
  LogGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
  Outputs: t.Optional(t.Intersect([OutputListSchema, t.Unknown()])),
  DataCatalogOutputs: t.Optional(t.Intersect([DataCatalogOutputListSchema, t.Unknown()])),
  DatabaseOutputs: t.Optional(t.Intersect([DatabaseOutputListSchema, t.Unknown()])),
  RecipeReference: t.Optional(RecipeReferenceSchema),
  StartedBy: t.Optional(t.Intersect([StartedBySchema, t.Unknown()])),
  StartedOn: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  JobSample: t.Optional(t.Intersect([JobSampleSchema, t.Unknown()])),
})

export const SampleSchema = t.Object(
  {
    Size: t.Optional(t.Intersect([SampleSizeSchema, t.Unknown()])),
    Type: t.Intersect([SampleTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Represents the sample size and sampling type for DataBrew to use for interactive data analysis.',
  },
)

export const SessionStatusSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const OpenedBySchema = t.String()

export const DescribeProjectResponseSchema = t.Object({
  CreateDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  CreatedBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
  DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
  LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(t.Intersect([LastModifiedBySchema, t.Unknown()])),
  Name: t.Intersect([ProjectNameSchema, t.Unknown()]),
  RecipeName: t.Optional(t.Intersect([RecipeNameSchema, t.Unknown()])),
  ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Sample: t.Optional(SampleSchema),
  RoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  SessionStatus: t.Optional(t.Intersect([SessionStatusSchema, t.Unknown()])),
  OpenedBy: t.Optional(t.Intersect([OpenedBySchema, t.Unknown()])),
  OpenDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
})

export const PublishedBySchema = t.String()

export const RecipeDescriptionSchema = t.String({ maxLength: 1024 })

export const RecipeStepListSchema = t.Array(RecipeStepSchema)

export const DescribeRecipeResponseSchema = t.Object({
  CreatedBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
  CreateDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(t.Intersect([LastModifiedBySchema, t.Unknown()])),
  LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  ProjectName: t.Optional(t.Intersect([ProjectNameSchema, t.Unknown()])),
  PublishedBy: t.Optional(t.Intersect([PublishedBySchema, t.Unknown()])),
  PublishedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([RecipeDescriptionSchema, t.Unknown()])),
  Name: t.Intersect([RecipeNameSchema, t.Unknown()]),
  Steps: t.Optional(t.Intersect([RecipeStepListSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  RecipeVersion: t.Optional(t.Intersect([RecipeVersionSchema, t.Unknown()])),
})

export const RulesetDescriptionSchema = t.String({ maxLength: 1024 })

export const RuleListSchema = t.Array(RuleSchema, { minItems: 1 })

export const DescribeRulesetResponseSchema = t.Object({
  Name: t.Intersect([RulesetNameSchema, t.Unknown()]),
  Description: t.Optional(t.Intersect([RulesetDescriptionSchema, t.Unknown()])),
  TargetArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Rules: t.Optional(t.Intersect([RuleListSchema, t.Unknown()])),
  CreateDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  CreatedBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
  LastModifiedBy: t.Optional(t.Intersect([LastModifiedBySchema, t.Unknown()])),
  LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const JobNameListSchema = t.Array(JobNameSchema, { maxItems: 50 })

export const CronExpressionSchema = t.String({ minLength: 1, maxLength: 512 })

export const DescribeScheduleResponseSchema = t.Object({
  CreateDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  CreatedBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
  JobNames: t.Optional(t.Intersect([JobNameListSchema, t.Unknown()])),
  LastModifiedBy: t.Optional(t.Intersect([LastModifiedBySchema, t.Unknown()])),
  LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  CronExpression: t.Optional(t.Intersect([CronExpressionSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  Name: t.Intersect([ScheduleNameSchema, t.Unknown()]),
})

export const AccountIdSchema = t.String({ maxLength: 255 })

export const DatasetSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    Name: t.Intersect([DatasetNameSchema, t.Unknown()]),
    Format: t.Optional(t.Intersect([InputFormatSchema, t.Unknown()])),
    FormatOptions: t.Optional(t.Intersect([FormatOptionsSchema, t.Unknown()])),
    Input: t.Intersect([InputSchema, t.Unknown()]),
    LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([LastModifiedBySchema, t.Unknown()])),
    Source: t.Optional(t.Intersect([SourceSchema, t.Unknown()])),
    PathOptions: t.Optional(t.Intersect([PathOptionsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
  },
  { description: 'Represents a dataset that can be processed by DataBrew.' },
)

export const DatasetListSchema = t.Array(DatasetSchema)

export const NextTokenSchema = t.String({ minLength: 1, maxLength: 2000 })

export const ListDatasetsResponseSchema = t.Object({
  Datasets: t.Intersect([DatasetListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const JobRunSchema = t.Object(
  {
    Attempt: t.Optional(t.Intersect([AttemptSchema, t.Unknown()])),
    CompletedOn: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([JobRunErrorMessageSchema, t.Unknown()])),
    ExecutionTime: t.Optional(t.Intersect([ExecutionTimeSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    RunId: t.Optional(t.Intersect([JobRunIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([JobRunStateSchema, t.Unknown()])),
    LogSubscription: t.Optional(t.Intersect([LogSubscriptionSchema, t.Unknown()])),
    LogGroupName: t.Optional(t.Intersect([LogGroupNameSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([OutputListSchema, t.Unknown()])),
    DataCatalogOutputs: t.Optional(t.Intersect([DataCatalogOutputListSchema, t.Unknown()])),
    DatabaseOutputs: t.Optional(t.Intersect([DatabaseOutputListSchema, t.Unknown()])),
    RecipeReference: t.Optional(t.Intersect([RecipeReferenceSchema, t.Unknown()])),
    StartedBy: t.Optional(t.Intersect([StartedBySchema, t.Unknown()])),
    StartedOn: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    JobSample: t.Optional(t.Intersect([JobSampleSchema, t.Unknown()])),
    ValidationConfigurations: t.Optional(
      t.Intersect([ValidationConfigurationListSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents one run of a DataBrew job.' },
)

export const JobRunListSchema = t.Array(JobRunSchema)

export const ListJobRunsResponseSchema = t.Object({
  JobRuns: t.Intersect([JobRunListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const JobSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
    EncryptionKeyArn: t.Optional(t.Intersect([EncryptionKeyArnSchema, t.Unknown()])),
    EncryptionMode: t.Optional(t.Intersect([EncryptionModeSchema, t.Unknown()])),
    Name: t.Intersect([JobNameSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([JobTypeSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([LastModifiedBySchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LogSubscription: t.Optional(t.Intersect([LogSubscriptionSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([MaxCapacitySchema, t.Unknown()])),
    MaxRetries: t.Optional(t.Intersect([MaxRetriesSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([OutputListSchema, t.Unknown()])),
    DataCatalogOutputs: t.Optional(t.Intersect([DataCatalogOutputListSchema, t.Unknown()])),
    DatabaseOutputs: t.Optional(t.Intersect([DatabaseOutputListSchema, t.Unknown()])),
    ProjectName: t.Optional(t.Intersect([ProjectNameSchema, t.Unknown()])),
    RecipeReference: t.Optional(t.Intersect([RecipeReferenceSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    JobSample: t.Optional(t.Intersect([JobSampleSchema, t.Unknown()])),
    ValidationConfigurations: t.Optional(
      t.Intersect([ValidationConfigurationListSchema, t.Unknown()]),
    ),
  },
  { description: 'Represents all of the attributes of a DataBrew job.' },
)

export const JobListSchema = t.Array(JobSchema)

export const ListJobsResponseSchema = t.Object({
  Jobs: t.Intersect([JobListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ProjectSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
    DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([LastModifiedBySchema, t.Unknown()])),
    Name: t.Intersect([ProjectNameSchema, t.Unknown()]),
    RecipeName: t.Intersect([RecipeNameSchema, t.Unknown()]),
    ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Sample: t.Optional(t.Intersect([SampleSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    OpenedBy: t.Optional(t.Intersect([OpenedBySchema, t.Unknown()])),
    OpenDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  },
  { description: 'Represents all of the attributes of a DataBrew project.' },
)

export const ProjectListSchema = t.Array(ProjectSchema)

export const ListProjectsResponseSchema = t.Object({
  Projects: t.Intersect([ProjectListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const RecipeSchema = t.Object(
  {
    CreatedBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([LastModifiedBySchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ProjectName: t.Optional(t.Intersect([ProjectNameSchema, t.Unknown()])),
    PublishedBy: t.Optional(t.Intersect([PublishedBySchema, t.Unknown()])),
    PublishedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([RecipeDescriptionSchema, t.Unknown()])),
    Name: t.Intersect([RecipeNameSchema, t.Unknown()]),
    ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    Steps: t.Optional(t.Intersect([RecipeStepListSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    RecipeVersion: t.Optional(t.Intersect([RecipeVersionSchema, t.Unknown()])),
  },
  { description: 'Represents one or more actions to be performed on a DataBrew dataset.' },
)

export const RecipeListSchema = t.Array(RecipeSchema)

export const ListRecipeVersionsResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Recipes: t.Intersect([RecipeListSchema, t.Unknown()]),
})

export const ListRecipesResponseSchema = t.Object({
  Recipes: t.Intersect([RecipeListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const RuleCountSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const RulesetItemSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([RulesetDescriptionSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([LastModifiedBySchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    Name: t.Intersect([RulesetNameSchema, t.Unknown()]),
    ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    RuleCount: t.Optional(t.Intersect([RuleCountSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    TargetArn: t.Intersect([ArnSchema, t.Unknown()]),
  },
  { description: 'Contains metadata about the ruleset.' },
)

export const RulesetItemListSchema = t.Array(RulesetItemSchema)

export const ListRulesetsResponseSchema = t.Object({
  Rulesets: t.Intersect([RulesetItemListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ScheduleSchema = t.Object(
  {
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([CreatedBySchema, t.Unknown()])),
    CreateDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    JobNames: t.Optional(t.Intersect([JobNameListSchema, t.Unknown()])),
    LastModifiedBy: t.Optional(t.Intersect([LastModifiedBySchema, t.Unknown()])),
    LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([ArnSchema, t.Unknown()])),
    CronExpression: t.Optional(t.Intersect([CronExpressionSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    Name: t.Intersect([ScheduleNameSchema, t.Unknown()]),
  },
  { description: 'Represents one or more dates and times when a job is to run.' },
)

export const ScheduleListSchema = t.Array(ScheduleSchema)

export const ListSchedulesResponseSchema = t.Object({
  Schedules: t.Intersect([ScheduleListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
})

export const PublishRecipeResponseSchema = t.Object({
  Name: t.Intersect([RecipeNameSchema, t.Unknown()]),
})

export const ResultSchema = t.String()

export const ActionIdSchema = t.Integer({ maximum: 9007199254740991 })

export const SendProjectSessionActionResponseSchema = t.Object({
  Result: t.Optional(t.Intersect([ResultSchema, t.Unknown()])),
  Name: t.Intersect([ProjectNameSchema, t.Unknown()]),
  ActionId: t.Optional(t.Intersect([ActionIdSchema, t.Unknown()])),
})

export const StartColumnIndexSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ColumnRangeSchema = t.Integer({ minimum: 0, maximum: 20 })

export const HiddenColumnListSchema = t.Array(ColumnNameSchema)

export const StartRowIndexSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const RowRangeSchema = t.Integer({ maximum: 9007199254740991 })

export const AnalyticsModeSchema = t.UnionEnum(['ENABLE', 'DISABLE'], { default: undefined })

export const StartJobRunResponseSchema = t.Object({
  RunId: t.Intersect([JobRunIdSchema, t.Unknown()]),
})

export const ClientSessionIdSchema = t.String({
  pattern: '^[a-zA-Z0-9][a-zA-Z0-9-]*$',
  minLength: 1,
  maxLength: 255,
})

export const StartProjectSessionResponseSchema = t.Object({
  Name: t.Intersect([ProjectNameSchema, t.Unknown()]),
  ClientSessionId: t.Optional(t.Intersect([ClientSessionIdSchema, t.Unknown()])),
})

export const StopJobRunResponseSchema = t.Object({
  RunId: t.Intersect([JobRunIdSchema, t.Unknown()]),
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const UpdateDatasetResponseSchema = t.Object({
  Name: t.Intersect([DatasetNameSchema, t.Unknown()]),
})

export const UpdateProfileJobResponseSchema = t.Object({
  Name: t.Intersect([JobNameSchema, t.Unknown()]),
})

export const UpdateProjectResponseSchema = t.Object({
  LastModifiedDate: t.Optional(t.Intersect([DateSchema, t.Unknown()])),
  Name: t.Intersect([ProjectNameSchema, t.Unknown()]),
})

export const UpdateRecipeResponseSchema = t.Object({
  Name: t.Intersect([RecipeNameSchema, t.Unknown()]),
})

export const UpdateRecipeJobResponseSchema = t.Object({
  Name: t.Intersect([JobNameSchema, t.Unknown()]),
})

export const UpdateRulesetResponseSchema = t.Object({
  Name: t.Intersect([RulesetNameSchema, t.Unknown()]),
})

export const UpdateScheduleResponseSchema = t.Object({
  Name: t.Intersect([ScheduleNameSchema, t.Unknown()]),
})

export const AssumeControlSchema = t.Boolean()

export const RecipeVersionListSchema = t.Array(RecipeVersionSchema, { minItems: 1, maxItems: 50 })

export const BatchDeleteRecipeVersionRequestSchema = t.Object(
  { RecipeVersions: t.Intersect([RecipeVersionListSchema, t.Unknown()]) },
  { title: 'BatchDeleteRecipeVersionRequest' },
)

export const CreateDatasetRequestSchema = t.Object(
  {
    Name: t.Intersect([DatasetNameSchema, t.Unknown()]),
    Format: t.Optional(t.Intersect([InputFormatSchema, t.Unknown()])),
    FormatOptions: t.Optional(FormatOptionsSchema),
    Input: InputSchema,
    PathOptions: t.Optional(t.Intersect([PathOptionsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateDatasetRequest' },
)

export const CreateProfileJobRequestSchema = t.Object(
  {
    DatasetName: t.Intersect([DatasetNameSchema, t.Unknown()]),
    EncryptionKeyArn: t.Optional(t.Intersect([EncryptionKeyArnSchema, t.Unknown()])),
    EncryptionMode: t.Optional(t.Intersect([EncryptionModeSchema, t.Unknown()])),
    Name: t.Intersect([JobNameSchema, t.Unknown()]),
    LogSubscription: t.Optional(t.Intersect([LogSubscriptionSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([MaxCapacitySchema, t.Unknown()])),
    MaxRetries: t.Optional(t.Intersect([MaxRetriesSchema, t.Unknown()])),
    OutputLocation: S3LocationSchema,
    Configuration: t.Optional(t.Intersect([ProfileConfigurationSchema, t.Unknown()])),
    ValidationConfigurations: t.Optional(
      t.Intersect([ValidationConfigurationListSchema, t.Unknown()]),
    ),
    RoleArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    JobSample: t.Optional(t.Intersect([JobSampleSchema, t.Unknown()])),
  },
  { title: 'CreateProfileJobRequest' },
)

export const CreateProjectRequestSchema = t.Object(
  {
    DatasetName: t.Intersect([DatasetNameSchema, t.Unknown()]),
    Name: t.Intersect([ProjectNameSchema, t.Unknown()]),
    RecipeName: t.Intersect([RecipeNameSchema, t.Unknown()]),
    Sample: t.Optional(SampleSchema),
    RoleArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateProjectRequest' },
)

export const CreateRecipeJobRequestSchema = t.Object(
  {
    DatasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
    EncryptionKeyArn: t.Optional(t.Intersect([EncryptionKeyArnSchema, t.Unknown()])),
    EncryptionMode: t.Optional(t.Intersect([EncryptionModeSchema, t.Unknown()])),
    Name: t.Intersect([JobNameSchema, t.Unknown()]),
    LogSubscription: t.Optional(t.Intersect([LogSubscriptionSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([MaxCapacitySchema, t.Unknown()])),
    MaxRetries: t.Optional(t.Intersect([MaxRetriesSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([OutputListSchema, t.Unknown()])),
    DataCatalogOutputs: t.Optional(t.Intersect([DataCatalogOutputListSchema, t.Unknown()])),
    DatabaseOutputs: t.Optional(t.Intersect([DatabaseOutputListSchema, t.Unknown()])),
    ProjectName: t.Optional(t.Intersect([ProjectNameSchema, t.Unknown()])),
    RecipeReference: t.Optional(RecipeReferenceSchema),
    RoleArn: t.Intersect([ArnSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
  },
  { title: 'CreateRecipeJobRequest' },
)

export const CreateRecipeRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([RecipeDescriptionSchema, t.Unknown()])),
    Name: t.Intersect([RecipeNameSchema, t.Unknown()]),
    Steps: t.Intersect([RecipeStepListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateRecipeRequest' },
)

export const CreateRulesetRequestSchema = t.Object(
  {
    Name: t.Intersect([RulesetNameSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([RulesetDescriptionSchema, t.Unknown()])),
    TargetArn: t.Intersect([ArnSchema, t.Unknown()]),
    Rules: t.Intersect([RuleListSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
  },
  { title: 'CreateRulesetRequest' },
)

export const CreateScheduleRequestSchema = t.Object(
  {
    JobNames: t.Optional(t.Intersect([JobNameListSchema, t.Unknown()])),
    CronExpression: t.Intersect([CronExpressionSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagMapSchema, t.Unknown()])),
    Name: t.Intersect([ScheduleNameSchema, t.Unknown()]),
  },
  { title: 'CreateScheduleRequest' },
)

export const DeleteDatasetRequestSchema = t.Object({}, { title: 'DeleteDatasetRequest' })

export const DeleteJobRequestSchema = t.Object({}, { title: 'DeleteJobRequest' })

export const DeleteProjectRequestSchema = t.Object({}, { title: 'DeleteProjectRequest' })

export const DeleteRecipeVersionRequestSchema = t.Object(
  {},
  { title: 'DeleteRecipeVersionRequest' },
)

export const DeleteRulesetRequestSchema = t.Object({}, { title: 'DeleteRulesetRequest' })

export const DeleteScheduleRequestSchema = t.Object({}, { title: 'DeleteScheduleRequest' })

export const DescribeDatasetRequestSchema = t.Object({}, { title: 'DescribeDatasetRequest' })

export const DescribeJobRequestSchema = t.Object({}, { title: 'DescribeJobRequest' })

export const DescribeJobRunRequestSchema = t.Object({}, { title: 'DescribeJobRunRequest' })

export const DescribeProjectRequestSchema = t.Object({}, { title: 'DescribeProjectRequest' })

export const DescribeRecipeRequestSchema = t.Object({}, { title: 'DescribeRecipeRequest' })

export const DescribeRulesetRequestSchema = t.Object({}, { title: 'DescribeRulesetRequest' })

export const DescribeScheduleRequestSchema = t.Object({}, { title: 'DescribeScheduleRequest' })

export const MaxResults100Schema = t.Integer({ minimum: 1, maximum: 100 })

export const ListDatasetsRequestSchema = t.Object({}, { title: 'ListDatasetsRequest' })

export const ListJobRunsRequestSchema = t.Object({}, { title: 'ListJobRunsRequest' })

export const ListJobsRequestSchema = t.Object({}, { title: 'ListJobsRequest' })

export const ListProjectsRequestSchema = t.Object({}, { title: 'ListProjectsRequest' })

export const ListRecipeVersionsRequestSchema = t.Object({}, { title: 'ListRecipeVersionsRequest' })

export const ListRecipesRequestSchema = t.Object({}, { title: 'ListRecipesRequest' })

export const ListRulesetsRequestSchema = t.Object({}, { title: 'ListRulesetsRequest' })

export const ListSchedulesRequestSchema = t.Object({}, { title: 'ListSchedulesRequest' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ParameterNameSchema = t.String({
  pattern: '^[A-Za-z0-9]+$',
  minLength: 1,
  maxLength: 128,
})

export const PreviewSchema = t.Boolean()

export const PublishRecipeRequestSchema = t.Object(
  { Description: t.Optional(t.Intersect([RecipeDescriptionSchema, t.Unknown()])) },
  { title: 'PublishRecipeRequest' },
)

export const StepIndexSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ViewFrameSchema = t.Object(
  {
    StartColumnIndex: t.Intersect([StartColumnIndexSchema, t.Unknown()]),
    ColumnRange: t.Optional(t.Intersect([ColumnRangeSchema, t.Unknown()])),
    HiddenColumns: t.Optional(t.Intersect([HiddenColumnListSchema, t.Unknown()])),
    StartRowIndex: t.Optional(t.Intersect([StartRowIndexSchema, t.Unknown()])),
    RowRange: t.Optional(t.Intersect([RowRangeSchema, t.Unknown()])),
    Analytics: t.Optional(t.Intersect([AnalyticsModeSchema, t.Unknown()])),
  },
  { description: 'Represents the data being transformed during an action.' },
)

export const SendProjectSessionActionRequestSchema = t.Object(
  {
    Preview: t.Optional(t.Intersect([PreviewSchema, t.Unknown()])),
    RecipeStep: t.Optional(RecipeStepSchema),
    StepIndex: t.Optional(t.Intersect([StepIndexSchema, t.Unknown()])),
    ClientSessionId: t.Optional(t.Intersect([ClientSessionIdSchema, t.Unknown()])),
    ViewFrame: t.Optional(ViewFrameSchema),
  },
  { title: 'SendProjectSessionActionRequest' },
)

export const StartJobRunRequestSchema = t.Object({}, { title: 'StartJobRunRequest' })

export const StartProjectSessionRequestSchema = t.Object(
  { AssumeControl: t.Optional(t.Intersect([AssumeControlSchema, t.Unknown()])) },
  { title: 'StartProjectSessionRequest' },
)

export const StopJobRunRequestSchema = t.Object({}, { title: 'StopJobRunRequest' })

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 200 })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagMapSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateDatasetRequestSchema = t.Object(
  {
    Format: t.Optional(t.Intersect([InputFormatSchema, t.Unknown()])),
    FormatOptions: t.Optional(FormatOptionsSchema),
    Input: InputSchema,
    PathOptions: t.Optional(t.Intersect([PathOptionsSchema, t.Unknown()])),
  },
  { title: 'UpdateDatasetRequest' },
)

export const UpdateProfileJobRequestSchema = t.Object(
  {
    Configuration: t.Optional(t.Intersect([ProfileConfigurationSchema, t.Unknown()])),
    EncryptionKeyArn: t.Optional(t.Intersect([EncryptionKeyArnSchema, t.Unknown()])),
    EncryptionMode: t.Optional(t.Intersect([EncryptionModeSchema, t.Unknown()])),
    LogSubscription: t.Optional(t.Intersect([LogSubscriptionSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([MaxCapacitySchema, t.Unknown()])),
    MaxRetries: t.Optional(t.Intersect([MaxRetriesSchema, t.Unknown()])),
    OutputLocation: S3LocationSchema,
    ValidationConfigurations: t.Optional(
      t.Intersect([ValidationConfigurationListSchema, t.Unknown()]),
    ),
    RoleArn: t.Intersect([ArnSchema, t.Unknown()]),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    JobSample: t.Optional(t.Intersect([JobSampleSchema, t.Unknown()])),
  },
  { title: 'UpdateProfileJobRequest' },
)

export const UpdateProjectRequestSchema = t.Object(
  { Sample: t.Optional(SampleSchema), RoleArn: t.Intersect([ArnSchema, t.Unknown()]) },
  { title: 'UpdateProjectRequest' },
)

export const UpdateRecipeJobRequestSchema = t.Object(
  {
    EncryptionKeyArn: t.Optional(t.Intersect([EncryptionKeyArnSchema, t.Unknown()])),
    EncryptionMode: t.Optional(t.Intersect([EncryptionModeSchema, t.Unknown()])),
    LogSubscription: t.Optional(t.Intersect([LogSubscriptionSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([MaxCapacitySchema, t.Unknown()])),
    MaxRetries: t.Optional(t.Intersect([MaxRetriesSchema, t.Unknown()])),
    Outputs: t.Optional(t.Intersect([OutputListSchema, t.Unknown()])),
    DataCatalogOutputs: t.Optional(t.Intersect([DataCatalogOutputListSchema, t.Unknown()])),
    DatabaseOutputs: t.Optional(t.Intersect([DatabaseOutputListSchema, t.Unknown()])),
    RoleArn: t.Intersect([ArnSchema, t.Unknown()]),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
  },
  { title: 'UpdateRecipeJobRequest' },
)

export const UpdateRecipeRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([RecipeDescriptionSchema, t.Unknown()])),
    Steps: t.Optional(t.Intersect([RecipeStepListSchema, t.Unknown()])),
  },
  { title: 'UpdateRecipeRequest' },
)

export const UpdateRulesetRequestSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([RulesetDescriptionSchema, t.Unknown()])),
    Rules: t.Intersect([RuleListSchema, t.Unknown()]),
  },
  { title: 'UpdateRulesetRequest' },
)

export const UpdateScheduleRequestSchema = t.Object(
  {
    JobNames: t.Optional(t.Intersect([JobNameListSchema, t.Unknown()])),
    CronExpression: t.Intersect([CronExpressionSchema, t.Unknown()]),
  },
  { title: 'UpdateScheduleRequest' },
)

export const ValueReferenceSchema = t.String({
  pattern: '^:[A-Za-z0-9_]+$',
  minLength: 2,
  maxLength: 128,
})
