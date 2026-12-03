import { t } from 'elysia'

export const ValueStringSchema = t.String({ maxLength: 1024 })

export const ValueStringListSchema = t.Array(ValueStringSchema)

export const NameStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const DescriptionStringSchema = t.String({ minLength: 0, maxLength: 2048 })

export const ErrorDetailSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  },
  { description: 'Contains details about an error.' },
)

export const PartitionErrorSchema = t.Object(
  {
    PartitionValues: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    ErrorDetail: t.Optional(t.Intersect([ErrorDetailSchema, t.Unknown()])),
  },
  { description: 'Contains information about a partition error.' },
)

export const PartitionErrorsSchema = t.Array(PartitionErrorSchema)

export const BatchCreatePartitionResponseSchema = t.Object({
  Errors: t.Optional(t.Intersect([PartitionErrorsSchema, t.Unknown()])),
})

export const CatalogIdStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const TimestampSchema = t.Date()

export const ColumnTypeStringSchema = t.String({ minLength: 0, maxLength: 131072 })

export const CommentStringSchema = t.String({ minLength: 0, maxLength: 255 })

export const ParametersMapValueSchema = t.String({ maxLength: 512000 })

export const ParametersMapSchema = t.Record(t.String(), ParametersMapValueSchema)

export const ColumnSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([ColumnTypeStringSchema, t.Unknown()])),
    Comment: t.Optional(t.Intersect([CommentStringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
  },
  { description: 'A column in a <code>Table</code>.' },
)

export const ColumnListSchema = t.Array(ColumnSchema)

export const LocationStringSchema = t.String({ maxLength: 2056 })

export const LocationStringListSchema = t.Array(LocationStringSchema)

export const FormatStringSchema = t.String({ maxLength: 128 })

export const BooleanSchema = t.Boolean()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const SerDeInfoSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    SerializationLibrary: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
  },
  {
    description:
      'Information about a serialization/deserialization program (SerDe) that serves as an extractor and loader.',
  },
)

export const NameStringListSchema = t.Array(NameStringSchema)

export const IntegerFlagSchema = t.Integer({ minimum: 0, maximum: 1 })

export const OrderSchema = t.Object(
  {
    Column: t.Intersect([NameStringSchema, t.Unknown()]),
    SortOrder: t.Intersect([IntegerFlagSchema, t.Unknown()]),
  },
  { description: 'Specifies the sort order of a sorted column.' },
)

export const OrderListSchema = t.Array(OrderSchema)

export const ColumnValuesStringSchema = t.String()

export const ColumnValueStringListSchema = t.Array(ColumnValuesStringSchema)

export const LocationMapSchema = t.Record(t.String(), ColumnValuesStringSchema)

export const SkewedInfoSchema = t.Object(
  {
    SkewedColumnNames: t.Optional(t.Intersect([NameStringListSchema, t.Unknown()])),
    SkewedColumnValues: t.Optional(t.Intersect([ColumnValueStringListSchema, t.Unknown()])),
    SkewedColumnValueLocationMaps: t.Optional(t.Intersect([LocationMapSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies skewed values in a table. Skewed values are those that occur with very high frequency.',
  },
)

export const GlueResourceArnSchema = t.String({
  pattern: 'arn:(aws|aws-us-gov|aws-cn):glue:.*',
  minLength: 1,
  maxLength: 10240,
})

export const SchemaRegistryNameStringSchema = t.String({
  pattern: '[a-zA-Z0-9-_$#.]+',
  minLength: 1,
  maxLength: 255,
})

export const SchemaIdSchema = t.Object(
  {
    SchemaArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
    SchemaName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
    RegistryName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  },
  { description: 'The unique ID of the schema in the Glue schema registry.' },
)

export const SchemaVersionIdStringSchema = t.String({
  pattern: '[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}',
  minLength: 36,
  maxLength: 36,
})

export const VersionLongNumberSchema = t.Integer({ minimum: 1, maximum: 100000 })

export const SchemaReferenceSchema = t.Object(
  {
    SchemaId: t.Optional(t.Intersect([SchemaIdSchema, t.Unknown()])),
    SchemaVersionId: t.Optional(t.Intersect([SchemaVersionIdStringSchema, t.Unknown()])),
    SchemaVersionNumber: t.Optional(t.Intersect([VersionLongNumberSchema, t.Unknown()])),
  },
  { description: 'An object that references a schema stored in the Glue Schema Registry.' },
)

export const StorageDescriptorSchema = t.Object(
  {
    Columns: t.Optional(t.Intersect([ColumnListSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationStringSchema, t.Unknown()])),
    AdditionalLocations: t.Optional(t.Intersect([LocationStringListSchema, t.Unknown()])),
    InputFormat: t.Optional(t.Intersect([FormatStringSchema, t.Unknown()])),
    OutputFormat: t.Optional(t.Intersect([FormatStringSchema, t.Unknown()])),
    Compressed: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NumberOfBuckets: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SerdeInfo: t.Optional(t.Intersect([SerDeInfoSchema, t.Unknown()])),
    BucketColumns: t.Optional(t.Intersect([NameStringListSchema, t.Unknown()])),
    SortColumns: t.Optional(t.Intersect([OrderListSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
    SkewedInfo: t.Optional(t.Intersect([SkewedInfoSchema, t.Unknown()])),
    StoredAsSubDirectories: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    SchemaReference: t.Optional(t.Intersect([SchemaReferenceSchema, t.Unknown()])),
  },
  { description: 'Describes the physical storage of table data.' },
)

export const PartitionInputSchema = t.Object(
  {
    Values: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    LastAccessTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StorageDescriptor: t.Optional(t.Intersect([StorageDescriptorSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
    LastAnalyzedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The structure used to create and update a partition.' },
)

export const PartitionInputListSchema = t.Array(PartitionInputSchema, {
  minItems: 0,
  maxItems: 100,
})

export const BatchCreatePartitionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    PartitionInputList: t.Intersect([PartitionInputListSchema, t.Unknown()]),
  },
  { title: 'BatchCreatePartitionRequest' },
)

export const InvalidInputExceptionSchema = t.Unknown()

export const AlreadyExistsExceptionSchema = t.Unknown()

export const ResourceNumberLimitExceededExceptionSchema = t.Unknown()

export const InternalServiceExceptionSchema = t.Unknown()

export const EntityNotFoundExceptionSchema = t.Unknown()

export const OperationTimeoutExceptionSchema = t.Unknown()

export const GlueEncryptionExceptionSchema = t.Unknown()

export const ErrorByNameSchema = t.Record(t.String(), ErrorDetailSchema)

export const BatchDeleteConnectionResponseSchema = t.Object({
  Succeeded: t.Optional(t.Intersect([NameStringListSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([ErrorByNameSchema, t.Unknown()])),
})

export const DeleteConnectionNameListSchema = t.Array(NameStringSchema, {
  minItems: 0,
  maxItems: 25,
})

export const BatchDeleteConnectionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    ConnectionNameList: t.Intersect([DeleteConnectionNameListSchema, t.Unknown()]),
  },
  { title: 'BatchDeleteConnectionRequest' },
)

export const BatchDeletePartitionResponseSchema = t.Object({
  Errors: t.Optional(t.Intersect([PartitionErrorsSchema, t.Unknown()])),
})

export const PartitionValueListSchema = t.Object(
  { Values: t.Intersect([ValueStringListSchema, t.Unknown()]) },
  { description: 'Contains a list of values defining partitions.' },
)

export const BatchDeletePartitionValueListSchema = t.Array(PartitionValueListSchema, {
  minItems: 0,
  maxItems: 25,
})

export const BatchDeletePartitionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    PartitionsToDelete: t.Intersect([BatchDeletePartitionValueListSchema, t.Unknown()]),
  },
  { title: 'BatchDeletePartitionRequest' },
)

export const TableErrorSchema = t.Object(
  {
    TableName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    ErrorDetail: t.Optional(t.Intersect([ErrorDetailSchema, t.Unknown()])),
  },
  { description: 'An error record for table operations.' },
)

export const TableErrorsSchema = t.Array(TableErrorSchema)

export const BatchDeleteTableResponseSchema = t.Object({
  Errors: t.Optional(t.Intersect([TableErrorsSchema, t.Unknown()])),
})

export const BatchDeleteTableNameListSchema = t.Array(NameStringSchema, {
  minItems: 0,
  maxItems: 100,
})

export const TransactionIdStringSchema = t.String({
  pattern: '[\\p{L}\\p{N}\\p{P}]*',
  minLength: 1,
  maxLength: 255,
})

export const BatchDeleteTableRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TablesToDelete: t.Intersect([BatchDeleteTableNameListSchema, t.Unknown()]),
    TransactionId: t.Optional(t.Intersect([TransactionIdStringSchema, t.Unknown()])),
  },
  { title: 'BatchDeleteTableRequest' },
)

export const ResourceNotReadyExceptionSchema = t.Unknown()

export const VersionStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const TableVersionErrorSchema = t.Object(
  {
    TableName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([VersionStringSchema, t.Unknown()])),
    ErrorDetail: t.Optional(t.Intersect([ErrorDetailSchema, t.Unknown()])),
  },
  { description: 'An error record for table-version operations.' },
)

export const TableVersionErrorsSchema = t.Array(TableVersionErrorSchema)

export const BatchDeleteTableVersionResponseSchema = t.Object({
  Errors: t.Optional(t.Intersect([TableVersionErrorsSchema, t.Unknown()])),
})

export const BatchDeleteTableVersionListSchema = t.Array(VersionStringSchema, {
  minItems: 0,
  maxItems: 100,
})

export const BatchDeleteTableVersionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    VersionIds: t.Intersect([BatchDeleteTableVersionListSchema, t.Unknown()]),
  },
  { title: 'BatchDeleteTableVersionRequest' },
)

export const OrchestrationNameStringSchema = t.String({
  pattern: '[\\.\\-_A-Za-z0-9]+',
  minLength: 1,
  maxLength: 128,
})

export const Generic512CharStringSchema = t.String({ minLength: 1, maxLength: 512 })

export const TimestampValueSchema = t.Date()

export const BlueprintParameterSpecSchema = t.String({ minLength: 1, maxLength: 131072 })

export const GenericStringSchema = t.String()

export const BlueprintStatusSchema = t.UnionEnum(['CREATING', 'ACTIVE', 'UPDATING', 'FAILED'], {
  default: undefined,
})

export const ErrorStringSchema = t.String()

export const LastActiveDefinitionSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([Generic512CharStringSchema, t.Unknown()])),
    LastModifiedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    ParameterSpec: t.Optional(t.Intersect([BlueprintParameterSpecSchema, t.Unknown()])),
    BlueprintLocation: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    BlueprintServiceLocation: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  {
    description:
      'When there are multiple versions of a blueprint and the latest version has some errors, this attribute indicates the last successful blueprint definition that is available with the service.',
  },
)

export const BlueprintSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([OrchestrationNameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([Generic512CharStringSchema, t.Unknown()])),
    CreatedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    LastModifiedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    ParameterSpec: t.Optional(t.Intersect([BlueprintParameterSpecSchema, t.Unknown()])),
    BlueprintLocation: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    BlueprintServiceLocation: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([BlueprintStatusSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorStringSchema, t.Unknown()])),
    LastActiveDefinition: t.Optional(t.Intersect([LastActiveDefinitionSchema, t.Unknown()])),
  },
  { description: 'The details of a blueprint.' },
)

export const BlueprintsSchema = t.Array(BlueprintSchema)

export const BlueprintNamesSchema = t.Array(OrchestrationNameStringSchema)

export const BatchGetBlueprintsResponseSchema = t.Object({
  Blueprints: t.Optional(t.Intersect([BlueprintsSchema, t.Unknown()])),
  MissingBlueprints: t.Optional(t.Intersect([BlueprintNamesSchema, t.Unknown()])),
})

export const BatchGetBlueprintNamesSchema = t.Array(OrchestrationNameStringSchema, {
  minItems: 1,
  maxItems: 25,
})

export const NullableBooleanSchema = t.Boolean()

export const BatchGetBlueprintsRequestSchema = t.Object(
  {
    Names: t.Intersect([BatchGetBlueprintNamesSchema, t.Unknown()]),
    IncludeBlueprint: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    IncludeParameterSpec: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'BatchGetBlueprintsRequest' },
)

export const RoleSchema = t.String()

export const PathSchema = t.String()

export const PathListSchema = t.Array(PathSchema)

export const ConnectionNameSchema = t.String()

export const NullableIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const EventQueueArnSchema = t.String()

export const S3TargetSchema = t.Object(
  {
    Path: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    Exclusions: t.Optional(t.Intersect([PathListSchema, t.Unknown()])),
    ConnectionName: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    SampleSize: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    EventQueueArn: t.Optional(t.Intersect([EventQueueArnSchema, t.Unknown()])),
    DlqEventQueueArn: t.Optional(t.Intersect([EventQueueArnSchema, t.Unknown()])),
  },
  { description: 'Specifies a data store in Amazon Simple Storage Service (Amazon S3).' },
)

export const S3TargetListSchema = t.Array(S3TargetSchema)

export const JdbcMetadataEntrySchema = t.UnionEnum(['COMMENTS', 'RAWTYPES'], { default: undefined })

export const EnableAdditionalMetadataSchema = t.Array(JdbcMetadataEntrySchema)

export const JdbcTargetSchema = t.Object(
  {
    ConnectionName: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    Exclusions: t.Optional(t.Intersect([PathListSchema, t.Unknown()])),
    EnableAdditionalMetadata: t.Optional(
      t.Intersect([EnableAdditionalMetadataSchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies a JDBC data store to crawl.' },
)

export const JdbcTargetListSchema = t.Array(JdbcTargetSchema)

export const MongoDBTargetSchema = t.Object(
  {
    ConnectionName: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    Path: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    ScanAll: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { description: 'Specifies an Amazon DocumentDB or MongoDB data store to crawl.' },
)

export const MongoDBTargetListSchema = t.Array(MongoDBTargetSchema)

export const NullableDoubleSchema = t.Number({ format: 'double' })

export const DynamoDBTargetSchema = t.Object(
  {
    Path: t.Optional(t.Intersect([PathSchema, t.Unknown()])),
    scanAll: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    scanRate: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
  },
  { description: 'Specifies an Amazon DynamoDB table to crawl.' },
)

export const DynamoDBTargetListSchema = t.Array(DynamoDBTargetSchema)

export const CatalogTablesListSchema = t.Array(NameStringSchema, { minItems: 1 })

export const CatalogTargetSchema = t.Object(
  {
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    Tables: t.Intersect([CatalogTablesListSchema, t.Unknown()]),
    ConnectionName: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    EventQueueArn: t.Optional(t.Intersect([EventQueueArnSchema, t.Unknown()])),
    DlqEventQueueArn: t.Optional(t.Intersect([EventQueueArnSchema, t.Unknown()])),
  },
  { description: 'Specifies an Glue Data Catalog target.' },
)

export const CatalogTargetListSchema = t.Array(CatalogTargetSchema)

export const DeltaTargetSchema = t.Object(
  {
    DeltaTables: t.Optional(t.Intersect([PathListSchema, t.Unknown()])),
    ConnectionName: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    WriteManifest: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    CreateNativeDeltaTable: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { description: 'Specifies a Delta data store to crawl one or more Delta tables.' },
)

export const DeltaTargetListSchema = t.Array(DeltaTargetSchema)

export const IcebergTargetSchema = t.Object(
  {
    Paths: t.Optional(t.Intersect([PathListSchema, t.Unknown()])),
    ConnectionName: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    Exclusions: t.Optional(t.Intersect([PathListSchema, t.Unknown()])),
    MaximumTraversalDepth: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies an Apache Iceberg data source where Iceberg tables are stored in Amazon S3.',
  },
)

export const IcebergTargetListSchema = t.Array(IcebergTargetSchema)

export const HudiTargetSchema = t.Object(
  {
    Paths: t.Optional(t.Intersect([PathListSchema, t.Unknown()])),
    ConnectionName: t.Optional(t.Intersect([ConnectionNameSchema, t.Unknown()])),
    Exclusions: t.Optional(t.Intersect([PathListSchema, t.Unknown()])),
    MaximumTraversalDepth: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  },
  { description: 'Specifies an Apache Hudi data source.' },
)

export const HudiTargetListSchema = t.Array(HudiTargetSchema)

export const CrawlerTargetsSchema = t.Object(
  {
    S3Targets: t.Optional(t.Intersect([S3TargetListSchema, t.Unknown()])),
    JdbcTargets: t.Optional(t.Intersect([JdbcTargetListSchema, t.Unknown()])),
    MongoDBTargets: t.Optional(t.Intersect([MongoDBTargetListSchema, t.Unknown()])),
    DynamoDBTargets: t.Optional(t.Intersect([DynamoDBTargetListSchema, t.Unknown()])),
    CatalogTargets: t.Optional(t.Intersect([CatalogTargetListSchema, t.Unknown()])),
    DeltaTargets: t.Optional(t.Intersect([DeltaTargetListSchema, t.Unknown()])),
    IcebergTargets: t.Optional(t.Intersect([IcebergTargetListSchema, t.Unknown()])),
    HudiTargets: t.Optional(t.Intersect([HudiTargetListSchema, t.Unknown()])),
  },
  { description: 'Specifies data stores to crawl.' },
)

export const DatabaseNameSchema = t.String()

export const ClassifierNameListSchema = t.Array(NameStringSchema)

export const RecrawlBehaviorSchema = t.UnionEnum(
  ['CRAWL_EVERYTHING', 'CRAWL_NEW_FOLDERS_ONLY', 'CRAWL_EVENT_MODE'],
  { default: undefined },
)

export const RecrawlPolicySchema = t.Object(
  { RecrawlBehavior: t.Optional(t.Intersect([RecrawlBehaviorSchema, t.Unknown()])) },
  {
    description:
      'When crawling an Amazon S3 data source after the first crawl is complete, specifies whether to crawl the entire dataset again or to crawl only folders that were added since the last crawler run. For more information, see <a href="https://docs.aws.amazon.com/glue/latest/dg/incremental-crawls.html">Incremental Crawls in Glue</a> in the developer guide.',
  },
)

export const UpdateBehaviorSchema = t.UnionEnum(['LOG', 'UPDATE_IN_DATABASE'], {
  default: undefined,
})

export const DeleteBehaviorSchema = t.UnionEnum(
  ['LOG', 'DELETE_FROM_DATABASE', 'DEPRECATE_IN_DATABASE'],
  { default: undefined },
)

export const SchemaChangePolicySchema = t.Object(
  {
    UpdateBehavior: t.Optional(t.Intersect([UpdateBehaviorSchema, t.Unknown()])),
    DeleteBehavior: t.Optional(t.Intersect([DeleteBehaviorSchema, t.Unknown()])),
  },
  { description: 'A policy that specifies update and deletion behaviors for the crawler.' },
)

export const CrawlerLineageSettingsSchema = t.UnionEnum(['ENABLE', 'DISABLE'], {
  default: undefined,
})

export const LineageConfigurationSchema = t.Object(
  { CrawlerLineageSettings: t.Optional(t.Intersect([CrawlerLineageSettingsSchema, t.Unknown()])) },
  { description: 'Specifies data lineage configuration settings for the crawler.' },
)

export const CrawlerStateSchema = t.UnionEnum(['READY', 'RUNNING', 'STOPPING'], {
  default: undefined,
})

export const TablePrefixSchema = t.String({ minLength: 0, maxLength: 128 })

export const CronExpressionSchema = t.String()

export const ScheduleStateSchema = t.UnionEnum(['SCHEDULED', 'NOT_SCHEDULED', 'TRANSITIONING'], {
  default: undefined,
})

export const ScheduleSchema = t.Object(
  {
    ScheduleExpression: t.Optional(t.Intersect([CronExpressionSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ScheduleStateSchema, t.Unknown()])),
  },
  { description: 'A scheduling object using a <code>cron</code> statement to schedule an event.' },
)

export const MillisecondsCountSchema = t.Integer({ maximum: 9007199254740991 })

export const LastCrawlStatusSchema = t.UnionEnum(['SUCCEEDED', 'CANCELLED', 'FAILED'], {
  default: undefined,
})

export const LogGroupSchema = t.String({
  pattern: '[\\.\\-_/#A-Za-z0-9]+',
  minLength: 1,
  maxLength: 512,
})

export const LogStreamSchema = t.String({ pattern: '[^:*]*', minLength: 1, maxLength: 512 })

export const MessagePrefixSchema = t.String({ minLength: 1, maxLength: 255 })

export const LastCrawlInfoSchema = t.Object(
  {
    Status: t.Optional(t.Intersect([LastCrawlStatusSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    LogGroup: t.Optional(t.Intersect([LogGroupSchema, t.Unknown()])),
    LogStream: t.Optional(t.Intersect([LogStreamSchema, t.Unknown()])),
    MessagePrefix: t.Optional(t.Intersect([MessagePrefixSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Status and error information about the most recent crawl.' },
)

export const VersionIdSchema = t.Integer({ maximum: 9007199254740991 })

export const CrawlerConfigurationSchema = t.String()

export const CrawlerSecurityConfigurationSchema = t.String({ minLength: 0, maxLength: 128 })

export const AccountIdSchema = t.String({ minLength: 0, maxLength: 12 })

export const LakeFormationConfigurationSchema = t.Object(
  {
    UseLakeFormationCredentials: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  { description: 'Specifies Lake Formation configuration settings for the crawler.' },
)

export const CrawlerSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([CrawlerTargetsSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([DatabaseNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Classifiers: t.Optional(t.Intersect([ClassifierNameListSchema, t.Unknown()])),
    RecrawlPolicy: t.Optional(t.Intersect([RecrawlPolicySchema, t.Unknown()])),
    SchemaChangePolicy: t.Optional(t.Intersect([SchemaChangePolicySchema, t.Unknown()])),
    LineageConfiguration: t.Optional(t.Intersect([LineageConfigurationSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CrawlerStateSchema, t.Unknown()])),
    TablePrefix: t.Optional(t.Intersect([TablePrefixSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([ScheduleSchema, t.Unknown()])),
    CrawlElapsedTime: t.Optional(t.Intersect([MillisecondsCountSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastCrawl: t.Optional(t.Intersect([LastCrawlInfoSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([VersionIdSchema, t.Unknown()])),
    Configuration: t.Optional(t.Intersect([CrawlerConfigurationSchema, t.Unknown()])),
    CrawlerSecurityConfiguration: t.Optional(
      t.Intersect([CrawlerSecurityConfigurationSchema, t.Unknown()]),
    ),
    LakeFormationConfiguration: t.Optional(
      t.Intersect([LakeFormationConfigurationSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Specifies a crawler program that examines a data source and uses classifiers to try to determine its schema. If successful, the crawler records metadata concerning the data source in the Glue Data Catalog.',
  },
)

export const CrawlerListSchema = t.Array(CrawlerSchema)

export const CrawlerNameListSchema = t.Array(NameStringSchema, { minItems: 0, maxItems: 100 })

export const BatchGetCrawlersResponseSchema = t.Object({
  Crawlers: t.Optional(t.Intersect([CrawlerListSchema, t.Unknown()])),
  CrawlersNotFound: t.Optional(t.Intersect([CrawlerNameListSchema, t.Unknown()])),
})

export const BatchGetCrawlersRequestSchema = t.Object(
  { CrawlerNames: t.Intersect([CrawlerNameListSchema, t.Unknown()]) },
  { title: 'BatchGetCrawlersRequest' },
)

export const ContextWordsSchema = t.Array(NameStringSchema, { minItems: 1, maxItems: 20 })

export const CustomEntityTypeSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    RegexString: t.Intersect([NameStringSchema, t.Unknown()]),
    ContextWords: t.Optional(t.Intersect([ContextWordsSchema, t.Unknown()])),
  },
  {
    description:
      'An object representing a custom pattern for detecting sensitive data across the columns and rows of your structured data.',
  },
)

export const CustomEntityTypesSchema = t.Array(CustomEntityTypeSchema)

export const CustomEntityTypeNamesSchema = t.Array(NameStringSchema, { minItems: 1, maxItems: 50 })

export const BatchGetCustomEntityTypesResponseSchema = t.Object({
  CustomEntityTypes: t.Optional(t.Intersect([CustomEntityTypesSchema, t.Unknown()])),
  CustomEntityTypesNotFound: t.Optional(t.Intersect([CustomEntityTypeNamesSchema, t.Unknown()])),
})

export const BatchGetCustomEntityTypesRequestSchema = t.Object(
  { Names: t.Intersect([CustomEntityTypeNamesSchema, t.Unknown()]) },
  { title: 'BatchGetCustomEntityTypesRequest' },
)

export const HashStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const GenericBoundedDoubleSchema = t.Number({ format: 'double', minimum: 0, maximum: 1 })

export const GlueTableAdditionalOptionsSchema = t.Record(t.String(), DescriptionStringSchema, {
  minProperties: 1,
  maxProperties: 10,
})

export const GlueTableSchema = t.Object(
  {
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    CatalogId: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    ConnectionName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    AdditionalOptions: t.Optional(t.Intersect([GlueTableAdditionalOptionsSchema, t.Unknown()])),
  },
  {
    description:
      'The database and table in the Glue Data Catalog that is used for input or output data.',
  },
)

export const DataSourceSchema = t.Object(
  { GlueTable: t.Intersect([GlueTableSchema, t.Unknown()]) },
  { description: 'A data source (an Glue table) for which you want data quality results.' },
)

export const DataQualityRuleResultStatusSchema = t.UnionEnum(['PASS', 'FAIL', 'ERROR'], {
  default: undefined,
})

export const EvaluatedMetricsMapSchema = t.Record(t.String(), NullableDoubleSchema)

export const DataQualityRuleResultSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    EvaluationMessage: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Result: t.Optional(t.Intersect([DataQualityRuleResultStatusSchema, t.Unknown()])),
    EvaluatedMetrics: t.Optional(t.Intersect([EvaluatedMetricsMapSchema, t.Unknown()])),
  },
  { description: 'Describes the result of the evaluation of a data quality rule.' },
)

export const DataQualityRuleResultsSchema = t.Array(DataQualityRuleResultSchema, {
  minItems: 1,
  maxItems: 2000,
})

export const DataQualityResultSchema = t.Object(
  {
    ResultId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    Score: t.Optional(t.Intersect([GenericBoundedDoubleSchema, t.Unknown()])),
    DataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
    RulesetName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    EvaluationContext: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    StartedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CompletedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    JobRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    RulesetEvaluationRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    RuleResults: t.Optional(t.Intersect([DataQualityRuleResultsSchema, t.Unknown()])),
  },
  { description: 'Describes a data quality result.' },
)

export const DataQualityResultsListSchema = t.Array(DataQualityResultSchema)

export const DataQualityResultIdsSchema = t.Array(HashStringSchema, { minItems: 1, maxItems: 100 })

export const BatchGetDataQualityResultResponseSchema = t.Object({
  Results: t.Intersect([DataQualityResultsListSchema, t.Unknown()]),
  ResultsNotFound: t.Optional(t.Intersect([DataQualityResultIdsSchema, t.Unknown()])),
})

export const BatchGetDataQualityResultRequestSchema = t.Object(
  { ResultIds: t.Intersect([DataQualityResultIdsSchema, t.Unknown()]) },
  { title: 'BatchGetDataQualityResultRequest' },
)

export const RoleArnSchema = t.String({ pattern: 'arn:aws:iam::\\d{12}:role/.*' })

export const StringListSchema = t.Array(GenericStringSchema)

export const IntegerValueSchema = t.Integer({ maximum: 9007199254740991 })

export const WorkerTypeSchema = t.UnionEnum(
  ['Standard', 'G.1X', 'G.2X', 'G.025X', 'G.4X', 'G.8X', 'Z.2X'],
  { default: undefined },
)

export const GlueVersionStringSchema = t.String({
  pattern: '^\\w+\\.\\w+$',
  minLength: 1,
  maxLength: 255,
})

export const PublicKeysListSchema = t.Array(GenericStringSchema, { maxItems: 5 })

export const MapValueSchema = t.Record(t.String(), GenericStringSchema, {
  minProperties: 0,
  maxProperties: 100,
})

export const DevEndpointSchema = t.Object(
  {
    EndpointName: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
    SecurityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    YarnEndpointAddress: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    PrivateAddress: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    ZeppelinRemoteSparkInterpreterPort: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    PublicAddress: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    WorkerType: t.Optional(t.Intersect([WorkerTypeSchema, t.Unknown()])),
    GlueVersion: t.Optional(t.Intersect([GlueVersionStringSchema, t.Unknown()])),
    NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    NumberOfNodes: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    VpcId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    ExtraPythonLibsS3Path: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    ExtraJarsS3Path: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    FailureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    LastUpdateStatus: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CreatedTimestamp: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    LastModifiedTimestamp: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    PublicKey: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    PublicKeys: t.Optional(t.Intersect([PublicKeysListSchema, t.Unknown()])),
    SecurityConfiguration: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Arguments: t.Optional(t.Intersect([MapValueSchema, t.Unknown()])),
  },
  {
    description:
      'A development endpoint where a developer can remotely debug extract, transform, and load (ETL) scripts.',
  },
)

export const DevEndpointListSchema = t.Array(DevEndpointSchema)

export const DevEndpointNamesSchema = t.Array(GenericStringSchema, { minItems: 1, maxItems: 25 })

export const BatchGetDevEndpointsResponseSchema = t.Object({
  DevEndpoints: t.Optional(t.Intersect([DevEndpointListSchema, t.Unknown()])),
  DevEndpointsNotFound: t.Optional(t.Intersect([DevEndpointNamesSchema, t.Unknown()])),
})

export const BatchGetDevEndpointsRequestSchema = t.Object(
  { DevEndpointNames: t.Intersect([DevEndpointNamesSchema, t.Unknown()]) },
  { title: 'BatchGetDevEndpointsRequest' },
)

export const AccessDeniedExceptionSchema = t.Unknown()

export const UriStringSchema = t.String()

export const RoleStringSchema = t.String()

export const MaxConcurrentRunsSchema = t.Integer({ maximum: 9007199254740991 })

export const ExecutionPropertySchema = t.Object(
  { MaxConcurrentRuns: t.Optional(t.Intersect([MaxConcurrentRunsSchema, t.Unknown()])) },
  { description: 'An execution property of a job.' },
)

export const ScriptLocationStringSchema = t.String({ maxLength: 400000 })

export const PythonVersionStringSchema = t.String({ pattern: '^([2-3]|3[.]9)$' })

export const RuntimeNameStringSchema = t.String({ pattern: '.*', maxLength: 64 })

export const JobCommandSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    ScriptLocation: t.Optional(t.Intersect([ScriptLocationStringSchema, t.Unknown()])),
    PythonVersion: t.Optional(t.Intersect([PythonVersionStringSchema, t.Unknown()])),
    Runtime: t.Optional(t.Intersect([RuntimeNameStringSchema, t.Unknown()])),
  },
  { description: 'Specifies code that runs when a job is run.' },
)

export const GenericMapSchema = t.Record(t.String(), GenericStringSchema)

export const OrchestrationStringListSchema = t.Array(GenericStringSchema)

export const ConnectionsListSchema = t.Object(
  { Connections: t.Optional(t.Intersect([OrchestrationStringListSchema, t.Unknown()])) },
  { description: 'Specifies the connections used by a job.' },
)

export const MaxRetriesSchema = t.Integer({ maximum: 9007199254740991 })

export const TimeoutSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const NotifyDelayAfterSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const NotificationPropertySchema = t.Object(
  { NotifyDelayAfter: t.Optional(t.Intersect([NotifyDelayAfterSchema, t.Unknown()])) },
  { description: 'Specifies configuration properties of a notification.' },
)

export const NodeNameSchema = t.String()

export const EnclosedInStringPropertySchema = t.String()

export const EnclosedInStringPropertyWithQuoteSchema = t.String()

export const GlueStudioColumnNameStringSchema = t.String({ minLength: 0, maxLength: 1024 })

export const GlueStudioSchemaColumnSchema = t.Object(
  {
    Name: t.Intersect([GlueStudioColumnNameStringSchema, t.Unknown()]),
    Type: t.Optional(t.Intersect([ColumnTypeStringSchema, t.Unknown()])),
  },
  { description: 'Specifies a single column in a Glue schema definition.' },
)

export const GlueStudioSchemaColumnListSchema = t.Array(GlueStudioSchemaColumnSchema)

export const GlueSchemaSchema = t.Object(
  { Columns: t.Optional(t.Intersect([GlueStudioSchemaColumnListSchema, t.Unknown()])) },
  { description: 'Specifies a user-defined schema when a schema cannot be determined by Glue.' },
)

export const GlueSchemasSchema = t.Array(GlueSchemaSchema)

export const AthenaConnectorSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    ConnectionName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    ConnectorName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    ConnectionType: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    ConnectionTable: t.Optional(
      t.Intersect([EnclosedInStringPropertyWithQuoteSchema, t.Unknown()]),
    ),
    SchemaName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  { description: 'Specifies a connector to an Amazon Athena data source.' },
)

export const BoxedNonNegativeLongSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const EnclosedInStringPropertiesSchema = t.Array(EnclosedInStringPropertySchema)

export const GlueRecordTypeSchema = t.UnionEnum(
  ['DATE', 'STRING', 'TIMESTAMP', 'INT', 'FLOAT', 'LONG', 'BIGDECIMAL', 'BYTE', 'SHORT', 'DOUBLE'],
  { default: undefined },
)

export const JDBCDataTypeMappingSchema = t.Record(t.String(), GlueRecordTypeSchema)

export const JDBCConnectorOptionsSchema = t.Object(
  {
    FilterPredicate: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    PartitionColumn: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    LowerBound: t.Optional(t.Intersect([BoxedNonNegativeLongSchema, t.Unknown()])),
    UpperBound: t.Optional(t.Intersect([BoxedNonNegativeLongSchema, t.Unknown()])),
    NumPartitions: t.Optional(t.Intersect([BoxedNonNegativeLongSchema, t.Unknown()])),
    JobBookmarkKeys: t.Optional(t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()])),
    JobBookmarkKeysSortOrder: t.Optional(
      t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    ),
    DataTypeMapping: t.Optional(t.Intersect([JDBCDataTypeMappingSchema, t.Unknown()])),
  },
  { description: 'Additional connection options for the connector.' },
)

export const SqlQuerySchema = t.String()

export const JDBCConnectorSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    ConnectionName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    ConnectorName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    ConnectionType: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    AdditionalOptions: t.Optional(t.Intersect([JDBCConnectorOptionsSchema, t.Unknown()])),
    ConnectionTable: t.Optional(
      t.Intersect([EnclosedInStringPropertyWithQuoteSchema, t.Unknown()]),
    ),
    Query: t.Optional(t.Intersect([SqlQuerySchema, t.Unknown()])),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  { description: 'Specifies a connector to a JDBC data source.' },
)

export const AdditionalOptionsSchema = t.Record(t.String(), EnclosedInStringPropertySchema)

export const SparkConnectorSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    ConnectionName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    ConnectorName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    ConnectionType: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    AdditionalOptions: t.Optional(t.Intersect([AdditionalOptionsSchema, t.Unknown()])),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  { description: 'Specifies a connector to an Apache Spark data source.' },
)

export const CatalogSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
  },
  { description: 'Specifies a data store in the Glue Data Catalog.' },
)

export const RedshiftSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    RedshiftTmpDir: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    TmpDirIAMRole: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
  },
  { description: 'Specifies an Amazon Redshift data store.' },
)

export const BoxedLongSchema = t.Integer({ maximum: 9007199254740991 })

export const S3SourceAdditionalOptionsSchema = t.Object(
  {
    BoundedSize: t.Optional(t.Intersect([BoxedLongSchema, t.Unknown()])),
    BoundedFiles: t.Optional(t.Intersect([BoxedLongSchema, t.Unknown()])),
  },
  { description: 'Specifies additional connection options for the Amazon S3 data store.' },
)

export const S3CatalogSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    PartitionPredicate: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    AdditionalOptions: t.Optional(t.Intersect([S3SourceAdditionalOptionsSchema, t.Unknown()])),
  },
  { description: 'Specifies an Amazon S3 data store in the Glue Data Catalog.' },
)

export const CompressionTypeSchema = t.UnionEnum(['gzip', 'bzip2'], { default: undefined })

export const BoxedBooleanSchema = t.Boolean()

export const BoxedNonNegativeIntSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const S3DirectSourceAdditionalOptionsSchema = t.Object(
  {
    BoundedSize: t.Optional(t.Intersect([BoxedLongSchema, t.Unknown()])),
    BoundedFiles: t.Optional(t.Intersect([BoxedLongSchema, t.Unknown()])),
    EnableSamplePath: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    SamplePath: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
  },
  { description: 'Specifies additional connection options for the Amazon S3 data store.' },
)

export const SeparatorSchema = t.UnionEnum(['comma', 'ctrla', 'pipe', 'semicolon', 'tab'], {
  default: undefined,
})

export const QuoteCharSchema = t.UnionEnum(['quote', 'quillemet', 'single_quote', 'disabled'], {
  default: undefined,
})

export const BooleanValueSchema = t.Boolean()

export const S3CsvSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Paths: t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()]),
    CompressionType: t.Optional(t.Intersect([CompressionTypeSchema, t.Unknown()])),
    Exclusions: t.Optional(t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()])),
    GroupSize: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    GroupFiles: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    Recurse: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    MaxBand: t.Optional(t.Intersect([BoxedNonNegativeIntSchema, t.Unknown()])),
    MaxFilesInBand: t.Optional(t.Intersect([BoxedNonNegativeIntSchema, t.Unknown()])),
    AdditionalOptions: t.Optional(
      t.Intersect([S3DirectSourceAdditionalOptionsSchema, t.Unknown()]),
    ),
    Separator: t.Intersect([SeparatorSchema, t.Unknown()]),
    Escaper: t.Optional(t.Intersect([EnclosedInStringPropertyWithQuoteSchema, t.Unknown()])),
    QuoteChar: t.Intersect([QuoteCharSchema, t.Unknown()]),
    Multiline: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    WithHeader: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    WriteHeader: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    SkipFirst: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    OptimizePerformance: t.Optional(t.Intersect([BooleanValueSchema, t.Unknown()])),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  { description: 'Specifies a command-separated value (CSV) data store stored in Amazon S3.' },
)

export const S3JsonSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Paths: t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()]),
    CompressionType: t.Optional(t.Intersect([CompressionTypeSchema, t.Unknown()])),
    Exclusions: t.Optional(t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()])),
    GroupSize: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    GroupFiles: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    Recurse: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    MaxBand: t.Optional(t.Intersect([BoxedNonNegativeIntSchema, t.Unknown()])),
    MaxFilesInBand: t.Optional(t.Intersect([BoxedNonNegativeIntSchema, t.Unknown()])),
    AdditionalOptions: t.Optional(
      t.Intersect([S3DirectSourceAdditionalOptionsSchema, t.Unknown()]),
    ),
    JsonPath: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    Multiline: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  { description: 'Specifies a JSON data store stored in Amazon S3.' },
)

export const ParquetCompressionTypeSchema = t.UnionEnum(
  ['snappy', 'lzo', 'gzip', 'uncompressed', 'none'],
  { default: undefined },
)

export const S3ParquetSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Paths: t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()]),
    CompressionType: t.Optional(t.Intersect([ParquetCompressionTypeSchema, t.Unknown()])),
    Exclusions: t.Optional(t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()])),
    GroupSize: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    GroupFiles: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    Recurse: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    MaxBand: t.Optional(t.Intersect([BoxedNonNegativeIntSchema, t.Unknown()])),
    MaxFilesInBand: t.Optional(t.Intersect([BoxedNonNegativeIntSchema, t.Unknown()])),
    AdditionalOptions: t.Optional(
      t.Intersect([S3DirectSourceAdditionalOptionsSchema, t.Unknown()]),
    ),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  { description: 'Specifies an Apache Parquet data store stored in Amazon S3.' },
)

export const RelationalCatalogSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
  },
  { description: 'Specifies a Relational database data source in the Glue Data Catalog.' },
)

export const DynamoDBCatalogSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
  },
  { description: 'Specifies a DynamoDB data source in the Glue Data Catalog.' },
)

export const NodeIdSchema = t.String({ pattern: '[A-Za-z0-9_-]*' })

export const OneInputSchema = t.Array(NodeIdSchema, { minItems: 1, maxItems: 1 })

export const JDBCConnectorTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    ConnectionName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    ConnectionTable: t.Intersect([EnclosedInStringPropertyWithQuoteSchema, t.Unknown()]),
    ConnectorName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    ConnectionType: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    AdditionalOptions: t.Optional(t.Intersect([AdditionalOptionsSchema, t.Unknown()])),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
  },
)

export const SparkConnectorTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    ConnectionName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    ConnectorName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    ConnectionType: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    AdditionalOptions: t.Optional(t.Intersect([AdditionalOptionsSchema, t.Unknown()])),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  { description: 'Specifies a target that uses an Apache Spark connector.' },
)

export const BasicCatalogTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
  },
  { description: 'Specifies a target that uses a Glue Data Catalog table.' },
)

export const EnclosedInStringPropertiesMinOneSchema = t.Array(EnclosedInStringPropertySchema)

export const UpsertRedshiftTargetOptionsSchema = t.Object(
  {
    TableLocation: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    ConnectionName: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    UpsertKeys: t.Optional(t.Intersect([EnclosedInStringPropertiesMinOneSchema, t.Unknown()])),
  },
  {
    description: 'The options to configure an upsert operation when writing to a Redshift target .',
  },
)

export const RedshiftTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    RedshiftTmpDir: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    TmpDirIAMRole: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    UpsertRedshiftOptions: t.Optional(
      t.Intersect([UpsertRedshiftTargetOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies a target that uses Amazon Redshift.' },
)

export const GlueStudioPathListSchema = t.Array(EnclosedInStringPropertiesSchema)

export const UpdateCatalogBehaviorSchema = t.UnionEnum(['UPDATE_IN_DATABASE', 'LOG'], {
  default: undefined,
})

export const CatalogSchemaChangePolicySchema = t.Object(
  {
    EnableUpdateCatalog: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    UpdateBehavior: t.Optional(t.Intersect([UpdateCatalogBehaviorSchema, t.Unknown()])),
  },
  { description: 'A policy that specifies update behavior for the crawler.' },
)

export const S3CatalogTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    PartitionKeys: t.Optional(t.Intersect([GlueStudioPathListSchema, t.Unknown()])),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    SchemaChangePolicy: t.Optional(t.Intersect([CatalogSchemaChangePolicySchema, t.Unknown()])),
  },
  { description: 'Specifies a data target that writes to Amazon S3 using the Glue Data Catalog.' },
)

export const DirectSchemaChangePolicySchema = t.Object(
  {
    EnableUpdateCatalog: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    UpdateBehavior: t.Optional(t.Intersect([UpdateCatalogBehaviorSchema, t.Unknown()])),
    Table: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    Database: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
  },
  { description: 'A policy that specifies update behavior for the crawler.' },
)

export const S3GlueParquetTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    PartitionKeys: t.Optional(t.Intersect([GlueStudioPathListSchema, t.Unknown()])),
    Path: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Compression: t.Optional(t.Intersect([ParquetCompressionTypeSchema, t.Unknown()])),
    SchemaChangePolicy: t.Optional(t.Intersect([DirectSchemaChangePolicySchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a data target that writes to Amazon S3 in Apache Parquet columnar storage.',
  },
)

export const TargetFormatSchema = t.UnionEnum(
  ['json', 'csv', 'avro', 'orc', 'parquet', 'hudi', 'delta'],
  { default: undefined },
)

export const S3DirectTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    PartitionKeys: t.Optional(t.Intersect([GlueStudioPathListSchema, t.Unknown()])),
    Path: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Compression: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    Format: t.Intersect([TargetFormatSchema, t.Unknown()]),
    SchemaChangePolicy: t.Optional(t.Intersect([DirectSchemaChangePolicySchema, t.Unknown()])),
  },
  { description: 'Specifies a data target that writes to Amazon S3.' },
)

export const MappingSchema = t.Recursive((Self) =>
  t.Object(
    {
      ToKey: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
      FromPath: t.Optional(t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()])),
      FromType: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
      ToType: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
      Dropped: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
      Children: t.Optional(t.Intersect([t.Array(Self), t.Unknown()])),
    },
    { description: 'Specifies the mapping of data property keys.' },
  ),
)

export const MappingsSchema = t.Array(MappingSchema)

export const ApplyMappingSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Mapping: t.Intersect([MappingsSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies a transform that maps data property keys in the data source to data property keys in the data target. You can rename keys, modify the data types for keys, and choose which keys to drop from the dataset.',
  },
)

export const SelectFieldsSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Paths: t.Intersect([GlueStudioPathListSchema, t.Unknown()]),
  },
  {
    description: 'Specifies a transform that chooses the data property keys that you want to keep.',
  },
)

export const DropFieldsSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Paths: t.Intersect([GlueStudioPathListSchema, t.Unknown()]),
  },
  {
    description: 'Specifies a transform that chooses the data property keys that you want to drop.',
  },
)

export const RenameFieldSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    SourcePath: t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()]),
    TargetPath: t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()]),
  },
  { description: 'Specifies a transform that renames a single data property key.' },
)

export const TopkSchema = t.Integer({ minimum: 0, maximum: 100 })

export const ProbSchema = t.Number({ format: 'double', minimum: 0, maximum: 1 })

export const SpigotSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Path: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Topk: t.Optional(t.Intersect([TopkSchema, t.Unknown()])),
    Prob: t.Optional(t.Intersect([ProbSchema, t.Unknown()])),
  },
  { description: 'Specifies a transform that writes samples of the data to an Amazon S3 bucket.' },
)

export const TwoInputsSchema = t.Array(NodeIdSchema, { minItems: 2, maxItems: 2 })

export const JoinTypeSchema = t.UnionEnum(
  ['equijoin', 'left', 'right', 'outer', 'leftsemi', 'leftanti'],
  { default: undefined },
)

export const JoinColumnSchema = t.Object(
  {
    From: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Keys: t.Intersect([GlueStudioPathListSchema, t.Unknown()]),
  },
  { description: 'Specifies a column to be joined.' },
)

export const JoinColumnsSchema = t.Array(JoinColumnSchema, { minItems: 2, maxItems: 2 })

export const JoinSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([TwoInputsSchema, t.Unknown()]),
    JoinType: t.Intersect([JoinTypeSchema, t.Unknown()]),
    Columns: t.Intersect([JoinColumnsSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies a transform that joins two datasets into one dataset using a comparison phrase on the specified data property keys. You can use inner, outer, left, right, left semi, and left anti joins.',
  },
)

export const SplitFieldsSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Paths: t.Intersect([GlueStudioPathListSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies a transform that splits data property keys into two <code>DynamicFrames</code>. The output is a collection of <code>DynamicFrames</code>: one with selected data property keys, and one with the remaining data property keys.',
  },
)

export const NonNegativeIntSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const SelectFromCollectionSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Index: t.Intersect([NonNegativeIntSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies a transform that chooses one <code>DynamicFrame</code> from a collection of <code>DynamicFrames</code>. The output is the selected <code>DynamicFrame</code> ',
  },
)

export const FillMissingValuesSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    ImputedPath: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    FilledPath: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a transform that locates records in the dataset that have missing values and adds a new field with a value determined by imputation. The input data set is used to train the machine learning model that determines what the missing value should be.',
  },
)

export const FilterLogicalOperatorSchema = t.UnionEnum(['AND', 'OR'], { default: undefined })

export const FilterOperationSchema = t.UnionEnum(
  ['EQ', 'LT', 'GT', 'LTE', 'GTE', 'REGEX', 'ISNULL'],
  { default: undefined },
)

export const FilterValueTypeSchema = t.UnionEnum(['COLUMNEXTRACTED', 'CONSTANT'], {
  default: undefined,
})

export const FilterValueSchema = t.Object(
  {
    Type: t.Intersect([FilterValueTypeSchema, t.Unknown()]),
    Value: t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()]),
  },
  {
    description:
      'Represents a single entry in the list of values for a <code>FilterExpression</code>. ',
  },
)

export const FilterValuesSchema = t.Array(FilterValueSchema)

export const FilterExpressionSchema = t.Object(
  {
    Operation: t.Intersect([FilterOperationSchema, t.Unknown()]),
    Negated: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    Values: t.Intersect([FilterValuesSchema, t.Unknown()]),
  },
  { description: 'Specifies a filter expression.' },
)

export const FilterExpressionsSchema = t.Array(FilterExpressionSchema)

export const FilterSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    LogicalOperator: t.Intersect([FilterLogicalOperatorSchema, t.Unknown()]),
    Filters: t.Intersect([FilterExpressionsSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies a transform that splits a dataset into two, based on a filter condition.',
  },
)

export const ManyInputsSchema = t.Array(NodeIdSchema, { minItems: 1 })

export const ExtendedStringSchema = t.String({ pattern: '[\\s\\S]*' })

export const CustomCodeSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([ManyInputsSchema, t.Unknown()]),
    Code: t.Intersect([ExtendedStringSchema, t.Unknown()]),
    ClassName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a transform that uses custom code you provide to perform the data transformation. The output is a collection of DynamicFrames.',
  },
)

export const SqlAliasSchema = t.Object(
  {
    From: t.Intersect([NodeIdSchema, t.Unknown()]),
    Alias: t.Intersect([EnclosedInStringPropertyWithQuoteSchema, t.Unknown()]),
  },
  { description: 'Represents a single entry in the list of values for <code>SqlAliases</code>. ' },
)

export const SqlAliasesSchema = t.Array(SqlAliasSchema)

export const SparkSQLSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([ManyInputsSchema, t.Unknown()]),
    SqlQuery: t.Intersect([SqlQuerySchema, t.Unknown()]),
    SqlAliases: t.Intersect([SqlAliasesSchema, t.Unknown()]),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a transform where you enter a SQL query using Spark SQL syntax to transform the data. The output is a single <code>DynamicFrame</code>.',
  },
)

export const BoxedPositiveIntSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const StartingPositionSchema = t.UnionEnum(
  ['latest', 'trim_horizon', 'earliest', 'timestamp'],
  { default: undefined },
)

export const Iso8601DateTimeSchema = t.Date()

export const KinesisStreamingSourceOptionsSchema = t.Object(
  {
    EndpointUrl: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    StreamName: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    Classification: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    Delimiter: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    StartingPosition: t.Optional(t.Intersect([StartingPositionSchema, t.Unknown()])),
    MaxFetchTimeInMs: t.Optional(t.Intersect([BoxedNonNegativeLongSchema, t.Unknown()])),
    MaxFetchRecordsPerShard: t.Optional(t.Intersect([BoxedNonNegativeLongSchema, t.Unknown()])),
    MaxRecordPerRead: t.Optional(t.Intersect([BoxedNonNegativeLongSchema, t.Unknown()])),
    AddIdleTimeBetweenReads: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    IdleTimeBetweenReadsInMs: t.Optional(t.Intersect([BoxedNonNegativeLongSchema, t.Unknown()])),
    DescribeShardInterval: t.Optional(t.Intersect([BoxedNonNegativeLongSchema, t.Unknown()])),
    NumRetries: t.Optional(t.Intersect([BoxedNonNegativeIntSchema, t.Unknown()])),
    RetryIntervalMs: t.Optional(t.Intersect([BoxedNonNegativeLongSchema, t.Unknown()])),
    MaxRetryIntervalMs: t.Optional(t.Intersect([BoxedNonNegativeLongSchema, t.Unknown()])),
    AvoidEmptyBatches: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    StreamArn: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    RoleSessionName: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    AddRecordTimestamp: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    EmitConsumerLagMetrics: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    StartingTimestamp: t.Optional(t.Intersect([Iso8601DateTimeSchema, t.Unknown()])),
  },
  { description: 'Additional options for the Amazon Kinesis streaming data source.' },
)

export const PollingTimeSchema = t.Integer({ minimum: 10, maximum: 9007199254740991 })

export const PositiveLongSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const StreamingDataPreviewOptionsSchema = t.Object(
  {
    PollingTime: t.Optional(t.Intersect([PollingTimeSchema, t.Unknown()])),
    RecordPollingLimit: t.Optional(t.Intersect([PositiveLongSchema, t.Unknown()])),
  },
  { description: 'Specifies options related to data preview for viewing a sample of your data.' },
)

export const DirectKinesisSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    WindowSize: t.Optional(t.Intersect([BoxedPositiveIntSchema, t.Unknown()])),
    DetectSchema: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    StreamingOptions: t.Optional(t.Intersect([KinesisStreamingSourceOptionsSchema, t.Unknown()])),
    DataPreviewOptions: t.Optional(t.Intersect([StreamingDataPreviewOptionsSchema, t.Unknown()])),
  },
  { description: 'Specifies a direct Amazon Kinesis data source.' },
)

export const KafkaStreamingSourceOptionsSchema = t.Object(
  {
    BootstrapServers: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    SecurityProtocol: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    ConnectionName: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    TopicName: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    Assign: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    SubscribePattern: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    Classification: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    Delimiter: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    StartingOffsets: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    EndingOffsets: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    PollTimeoutMs: t.Optional(t.Intersect([BoxedNonNegativeLongSchema, t.Unknown()])),
    NumRetries: t.Optional(t.Intersect([BoxedNonNegativeIntSchema, t.Unknown()])),
    RetryIntervalMs: t.Optional(t.Intersect([BoxedNonNegativeLongSchema, t.Unknown()])),
    MaxOffsetsPerTrigger: t.Optional(t.Intersect([BoxedNonNegativeLongSchema, t.Unknown()])),
    MinPartitions: t.Optional(t.Intersect([BoxedNonNegativeIntSchema, t.Unknown()])),
    IncludeHeaders: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    AddRecordTimestamp: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    EmitConsumerLagMetrics: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    StartingTimestamp: t.Optional(t.Intersect([Iso8601DateTimeSchema, t.Unknown()])),
  },
  { description: 'Additional options for streaming.' },
)

export const DirectKafkaSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    StreamingOptions: t.Optional(t.Intersect([KafkaStreamingSourceOptionsSchema, t.Unknown()])),
    WindowSize: t.Optional(t.Intersect([BoxedPositiveIntSchema, t.Unknown()])),
    DetectSchema: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    DataPreviewOptions: t.Optional(t.Intersect([StreamingDataPreviewOptionsSchema, t.Unknown()])),
  },
  { description: 'Specifies an Apache Kafka data store.' },
)

export const CatalogKinesisSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    WindowSize: t.Optional(t.Intersect([BoxedPositiveIntSchema, t.Unknown()])),
    DetectSchema: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    StreamingOptions: t.Optional(t.Intersect([KinesisStreamingSourceOptionsSchema, t.Unknown()])),
    DataPreviewOptions: t.Optional(t.Intersect([StreamingDataPreviewOptionsSchema, t.Unknown()])),
  },
  { description: 'Specifies a Kinesis data source in the Glue Data Catalog.' },
)

export const CatalogKafkaSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    WindowSize: t.Optional(t.Intersect([BoxedPositiveIntSchema, t.Unknown()])),
    DetectSchema: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    StreamingOptions: t.Optional(t.Intersect([KafkaStreamingSourceOptionsSchema, t.Unknown()])),
    DataPreviewOptions: t.Optional(t.Intersect([StreamingDataPreviewOptionsSchema, t.Unknown()])),
  },
  { description: 'Specifies an Apache Kafka data store in the Data Catalog.' },
)

export const NullCheckBoxListSchema = t.Object(
  {
    IsEmpty: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    IsNullString: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    IsNegOne: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  { description: 'Represents whether certain values are recognized as null values for removal.' },
)

export const GenericLimitedStringSchema = t.String({ pattern: '[A-Za-z0-9_-]*' })

export const DatatypeSchema = t.Object(
  {
    Id: t.Intersect([GenericLimitedStringSchema, t.Unknown()]),
    Label: t.Intersect([GenericLimitedStringSchema, t.Unknown()]),
  },
  { description: 'A structure representing the datatype of the value.' },
)

export const NullValueFieldSchema = t.Object(
  {
    Value: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Datatype: t.Intersect([DatatypeSchema, t.Unknown()]),
  },
  {
    description:
      'Represents a custom null value such as a zeros or other value being used as a null placeholder unique to the dataset.',
  },
)

export const NullValueFieldsSchema = t.Array(NullValueFieldSchema, { minItems: 0, maxItems: 50 })

export const DropNullFieldsSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    NullCheckBoxList: t.Optional(t.Intersect([NullCheckBoxListSchema, t.Unknown()])),
    NullTextList: t.Optional(t.Intersect([NullValueFieldsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a transform that removes columns from the dataset if all values in the column are \'null\'. By default, Glue Studio will recognize null objects, but some values such as empty strings, strings that are "null", -1 integers or other placeholders such as zeros, are not automatically recognized as nulls.',
  },
)

export const MergeSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([TwoInputsSchema, t.Unknown()]),
    Source: t.Intersect([NodeIdSchema, t.Unknown()]),
    PrimaryKeys: t.Intersect([GlueStudioPathListSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies a transform that merges a <code>DynamicFrame</code> with a staging <code>DynamicFrame</code> based on the specified primary keys to identify records. Duplicate records (records with the same primary keys) are not de-duplicated. ',
  },
)

export const UnionTypeSchema = t.UnionEnum(['ALL', 'DISTINCT'], { default: undefined })

export const UnionSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([TwoInputsSchema, t.Unknown()]),
    UnionType: t.Intersect([UnionTypeSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies a transform that combines the rows from two or more datasets into a single result.',
  },
)

export const PiiTypeSchema = t.UnionEnum(
  ['RowAudit', 'RowMasking', 'ColumnAudit', 'ColumnMasking'],
  { default: undefined },
)

export const BoxedDoubleFractionSchema = t.Number({ format: 'double', minimum: 0, maximum: 1 })

export const MaskValueSchema = t.String({
  pattern: '[*A-Za-z0-9_-]*',
  minLength: 0,
  maxLength: 256,
})

export const PIIDetectionSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    PiiType: t.Intersect([PiiTypeSchema, t.Unknown()]),
    EntityTypesToDetect: t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()]),
    OutputColumnName: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    SampleFraction: t.Optional(t.Intersect([BoxedDoubleFractionSchema, t.Unknown()])),
    ThresholdFraction: t.Optional(t.Intersect([BoxedDoubleFractionSchema, t.Unknown()])),
    MaskValue: t.Optional(t.Intersect([MaskValueSchema, t.Unknown()])),
  },
  { description: 'Specifies a transform that identifies, removes or masks PII data.' },
)

export const AggFunctionSchema = t.UnionEnum(
  [
    'avg',
    'countDistinct',
    'count',
    'first',
    'last',
    'kurtosis',
    'max',
    'min',
    'skewness',
    'stddev_samp',
    'stddev_pop',
    'sum',
    'sumDistinct',
    'var_samp',
    'var_pop',
  ],
  { default: undefined },
)

export const AggregateOperationSchema = t.Object(
  {
    Column: t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()]),
    AggFunc: t.Intersect([AggFunctionSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies the set of parameters needed to perform aggregation in the aggregate transform.',
  },
)

export const AggregateOperationsSchema = t.Array(AggregateOperationSchema, {
  minItems: 1,
  maxItems: 30,
})

export const AggregateSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Groups: t.Intersect([GlueStudioPathListSchema, t.Unknown()]),
    Aggs: t.Intersect([AggregateOperationsSchema, t.Unknown()]),
  },
  {
    description:
      'Specifies a transform that groups rows by chosen fields and computes the aggregated value by specified function.',
  },
)

export const LimitedStringListSchema = t.Array(GenericLimitedStringSchema)

export const LimitedPathListSchema = t.Array(LimitedStringListSchema)

export const DropDuplicatesSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Columns: t.Optional(t.Intersect([LimitedPathListSchema, t.Unknown()])),
  },
  { description: 'Specifies a transform that removes rows of repeating data from a data set. ' },
)

export const GovernedCatalogTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    PartitionKeys: t.Optional(t.Intersect([GlueStudioPathListSchema, t.Unknown()])),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    SchemaChangePolicy: t.Optional(t.Intersect([CatalogSchemaChangePolicySchema, t.Unknown()])),
  },
  { description: 'Specifies a data target that writes to Amazon S3 using the Glue Data Catalog.' },
)

export const GovernedCatalogSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    PartitionPredicate: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    AdditionalOptions: t.Optional(t.Intersect([S3SourceAdditionalOptionsSchema, t.Unknown()])),
  },
  { description: 'Specifies the data store in the governed Glue Data Catalog.' },
)

export const MicrosoftSQLServerCatalogSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
  },
  { description: 'Specifies a Microsoft SQL server data source in the Glue Data Catalog.' },
)

export const MySQLCatalogSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
  },
  { description: 'Specifies a MySQL data source in the Glue Data Catalog.' },
)

export const OracleSQLCatalogSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
  },
  { description: 'Specifies an Oracle data source in the Glue Data Catalog.' },
)

export const PostgreSQLCatalogSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
  },
  { description: 'Specifies a PostgresSQL data source in the Glue Data Catalog.' },
)

export const MicrosoftSQLServerCatalogTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
  },
  { description: 'Specifies a target that uses Microsoft SQL.' },
)

export const MySQLCatalogTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
  },
  { description: 'Specifies a target that uses MySQL.' },
)

export const OracleSQLCatalogTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
  },
  { description: 'Specifies a target that uses Oracle SQL.' },
)

export const PostgreSQLCatalogTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
  },
  { description: 'Specifies a target that uses Postgres SQL.' },
)

export const ParamTypeSchema = t.UnionEnum(
  ['str', 'int', 'float', 'complex', 'bool', 'list', 'null'],
  { default: undefined },
)

export const TransformConfigParameterSchema = t.Object(
  {
    Name: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Type: t.Intersect([ParamTypeSchema, t.Unknown()]),
    ValidationRule: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    ValidationMessage: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()])),
    ListType: t.Optional(t.Intersect([ParamTypeSchema, t.Unknown()])),
    IsOptional: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  { description: 'Specifies the parameters in the config file of the dynamic transform.' },
)

export const TransformConfigParameterListSchema = t.Array(TransformConfigParameterSchema)

export const DynamicTransformSchema = t.Object(
  {
    Name: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    TransformName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([TransformConfigParameterListSchema, t.Unknown()])),
    FunctionName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Path: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  { description: 'Specifies the set of parameters needed to perform the dynamic transform.' },
)

export const DQDLStringSchema = t.String({
  pattern: '([\\u0020-\\u007E\\r\\s\\n])*',
  minLength: 1,
  maxLength: 65536,
})

export const DQTransformOutputSchema = t.UnionEnum(['PrimaryInput', 'EvaluationResults'], {
  default: undefined,
})

export const DQResultsPublishingOptionsSchema = t.Object(
  {
    EvaluationContext: t.Optional(t.Intersect([GenericLimitedStringSchema, t.Unknown()])),
    ResultsS3Prefix: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    CloudWatchMetricsEnabled: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
    ResultsPublishingEnabled: t.Optional(t.Intersect([BoxedBooleanSchema, t.Unknown()])),
  },
  { description: 'Options to configure how your data quality evaluation results are published.' },
)

export const DQStopJobOnFailureTimingSchema = t.UnionEnum(['Immediate', 'AfterDataLoad'], {
  default: undefined,
})

export const DQStopJobOnFailureOptionsSchema = t.Object(
  {
    StopJobOnFailureTiming: t.Optional(t.Intersect([DQStopJobOnFailureTimingSchema, t.Unknown()])),
  },
  {
    description:
      'Options to configure how your job will stop if your data quality evaluation fails.',
  },
)

export const EvaluateDataQualitySchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Ruleset: t.Intersect([DQDLStringSchema, t.Unknown()]),
    Output: t.Optional(t.Intersect([DQTransformOutputSchema, t.Unknown()])),
    PublishingOptions: t.Optional(t.Intersect([DQResultsPublishingOptionsSchema, t.Unknown()])),
    StopJobOnFailureOptions: t.Optional(
      t.Intersect([DQStopJobOnFailureOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies your data quality evaluation criteria.' },
)

export const S3CatalogHudiSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    AdditionalHudiOptions: t.Optional(t.Intersect([AdditionalOptionsSchema, t.Unknown()])),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a Hudi data source that is registered in the Glue Data Catalog. The Hudi data source must be stored in Amazon S3.',
  },
)

export const CatalogHudiSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    AdditionalHudiOptions: t.Optional(t.Intersect([AdditionalOptionsSchema, t.Unknown()])),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  { description: 'Specifies a Hudi data source that is registered in the Glue Data Catalog.' },
)

export const S3HudiSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Paths: t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()]),
    AdditionalHudiOptions: t.Optional(t.Intersect([AdditionalOptionsSchema, t.Unknown()])),
    AdditionalOptions: t.Optional(
      t.Intersect([S3DirectSourceAdditionalOptionsSchema, t.Unknown()]),
    ),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  { description: 'Specifies a Hudi data source stored in Amazon S3.' },
)

export const S3HudiCatalogTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    PartitionKeys: t.Optional(t.Intersect([GlueStudioPathListSchema, t.Unknown()])),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    AdditionalOptions: t.Intersect([AdditionalOptionsSchema, t.Unknown()]),
    SchemaChangePolicy: t.Optional(t.Intersect([CatalogSchemaChangePolicySchema, t.Unknown()])),
  },
  { description: 'Specifies a target that writes to a Hudi data source in the Glue Data Catalog.' },
)

export const HudiTargetCompressionTypeSchema = t.UnionEnum(
  ['gzip', 'lzo', 'uncompressed', 'snappy'],
  { default: undefined },
)

export const S3HudiDirectTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    Path: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Compression: t.Intersect([HudiTargetCompressionTypeSchema, t.Unknown()]),
    PartitionKeys: t.Optional(t.Intersect([GlueStudioPathListSchema, t.Unknown()])),
    Format: t.Intersect([TargetFormatSchema, t.Unknown()]),
    AdditionalOptions: t.Intersect([AdditionalOptionsSchema, t.Unknown()]),
    SchemaChangePolicy: t.Optional(t.Intersect([DirectSchemaChangePolicySchema, t.Unknown()])),
  },
  { description: 'Specifies a target that writes to a Hudi data source in Amazon S3.' },
)

export const JDBCConnectionTypeSchema = t.UnionEnum(
  ['sqlserver', 'mysql', 'oracle', 'postgresql', 'redshift'],
  { default: undefined },
)

export const DirectJDBCSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    ConnectionName: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    ConnectionType: t.Intersect([JDBCConnectionTypeSchema, t.Unknown()]),
    RedshiftTmpDir: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
  },
  { description: 'Specifies the direct JDBC source connection.' },
)

export const S3CatalogDeltaSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    AdditionalDeltaOptions: t.Optional(t.Intersect([AdditionalOptionsSchema, t.Unknown()])),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a Delta Lake data source that is registered in the Glue Data Catalog. The data source must be stored in Amazon S3.',
  },
)

export const CatalogDeltaSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    AdditionalDeltaOptions: t.Optional(t.Intersect([AdditionalOptionsSchema, t.Unknown()])),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  {
    description: 'Specifies a Delta Lake data source that is registered in the Glue Data Catalog.',
  },
)

export const S3DeltaSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Paths: t.Intersect([EnclosedInStringPropertiesSchema, t.Unknown()]),
    AdditionalDeltaOptions: t.Optional(t.Intersect([AdditionalOptionsSchema, t.Unknown()])),
    AdditionalOptions: t.Optional(
      t.Intersect([S3DirectSourceAdditionalOptionsSchema, t.Unknown()]),
    ),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  { description: 'Specifies a Delta Lake data source stored in Amazon S3.' },
)

export const S3DeltaCatalogTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    PartitionKeys: t.Optional(t.Intersect([GlueStudioPathListSchema, t.Unknown()])),
    Table: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Database: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    AdditionalOptions: t.Optional(t.Intersect([AdditionalOptionsSchema, t.Unknown()])),
    SchemaChangePolicy: t.Optional(t.Intersect([CatalogSchemaChangePolicySchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a target that writes to a Delta Lake data source in the Glue Data Catalog.',
  },
)

export const DeltaTargetCompressionTypeSchema = t.UnionEnum(['uncompressed', 'snappy'], {
  default: undefined,
})

export const S3DeltaDirectTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    PartitionKeys: t.Optional(t.Intersect([GlueStudioPathListSchema, t.Unknown()])),
    Path: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    Compression: t.Intersect([DeltaTargetCompressionTypeSchema, t.Unknown()]),
    Format: t.Intersect([TargetFormatSchema, t.Unknown()]),
    AdditionalOptions: t.Optional(t.Intersect([AdditionalOptionsSchema, t.Unknown()])),
    SchemaChangePolicy: t.Optional(t.Intersect([DirectSchemaChangePolicySchema, t.Unknown()])),
  },
  { description: 'Specifies a target that writes to a Delta Lake data source in Amazon S3.' },
)

export const OptionSchema = t.Object(
  {
    Value: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    Label: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
  },
  { description: 'Specifies an option value.' },
)

export const AmazonRedshiftAdvancedOptionSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'Specifies an optional value when connecting to the Redshift cluster.' },
)

export const AmazonRedshiftAdvancedOptionsSchema = t.Array(AmazonRedshiftAdvancedOptionSchema)

export const OptionListSchema = t.Array(OptionSchema)

export const AmazonRedshiftNodeDataSchema = t.Object(
  {
    AccessType: t.Optional(t.Intersect([GenericLimitedStringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([GenericLimitedStringSchema, t.Unknown()])),
    Connection: t.Optional(t.Intersect([OptionSchema, t.Unknown()])),
    Schema: t.Optional(t.Intersect([OptionSchema, t.Unknown()])),
    Table: t.Optional(t.Intersect([OptionSchema, t.Unknown()])),
    CatalogDatabase: t.Optional(t.Intersect([OptionSchema, t.Unknown()])),
    CatalogTable: t.Optional(t.Intersect([OptionSchema, t.Unknown()])),
    CatalogRedshiftSchema: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CatalogRedshiftTable: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    TempDir: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    IamRole: t.Optional(t.Intersect([OptionSchema, t.Unknown()])),
    AdvancedOptions: t.Optional(t.Intersect([AmazonRedshiftAdvancedOptionsSchema, t.Unknown()])),
    SampleQuery: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    PreAction: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    PostAction: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    TablePrefix: t.Optional(t.Intersect([GenericLimitedStringSchema, t.Unknown()])),
    Upsert: t.Optional(t.Intersect([BooleanValueSchema, t.Unknown()])),
    MergeAction: t.Optional(t.Intersect([GenericLimitedStringSchema, t.Unknown()])),
    MergeWhenMatched: t.Optional(t.Intersect([GenericLimitedStringSchema, t.Unknown()])),
    MergeWhenNotMatched: t.Optional(t.Intersect([GenericLimitedStringSchema, t.Unknown()])),
    MergeClause: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    CrawlerConnection: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    TableSchema: t.Optional(t.Intersect([OptionListSchema, t.Unknown()])),
    StagingTable: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    SelectedColumns: t.Optional(t.Intersect([OptionListSchema, t.Unknown()])),
  },
  { description: 'Specifies an Amazon Redshift node.' },
)

export const AmazonRedshiftSourceSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NodeNameSchema, t.Unknown()])),
    Data: t.Optional(t.Intersect([AmazonRedshiftNodeDataSchema, t.Unknown()])),
  },
  { description: 'Specifies an Amazon Redshift source.' },
)

export const AmazonRedshiftTargetSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NodeNameSchema, t.Unknown()])),
    Data: t.Optional(t.Intersect([AmazonRedshiftNodeDataSchema, t.Unknown()])),
    Inputs: t.Optional(t.Intersect([OneInputSchema, t.Unknown()])),
  },
  { description: 'Specifies an Amazon Redshift target.' },
)

export const DQDLAliasesSchema = t.Record(t.String(), EnclosedInStringPropertySchema)

export const DQAdditionalOptionsSchema = t.Record(t.String(), GenericStringSchema)

export const EvaluateDataQualityMultiFrameSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([ManyInputsSchema, t.Unknown()]),
    AdditionalDataSources: t.Optional(t.Intersect([DQDLAliasesSchema, t.Unknown()])),
    Ruleset: t.Intersect([DQDLStringSchema, t.Unknown()]),
    PublishingOptions: t.Optional(t.Intersect([DQResultsPublishingOptionsSchema, t.Unknown()])),
    AdditionalOptions: t.Optional(t.Intersect([DQAdditionalOptionsSchema, t.Unknown()])),
    StopJobOnFailureOptions: t.Optional(
      t.Intersect([DQStopJobOnFailureOptionsSchema, t.Unknown()]),
    ),
  },
  { description: 'Specifies your data quality evaluation criteria.' },
)

export const RecipeVersionSchema = t.String({ minLength: 1, maxLength: 16 })

export const RecipeReferenceSchema = t.Object(
  {
    RecipeArn: t.Intersect([EnclosedInStringPropertySchema, t.Unknown()]),
    RecipeVersion: t.Intersect([RecipeVersionSchema, t.Unknown()]),
  },
  { description: 'A reference to a Glue DataBrew recipe.' },
)

export const RecipeSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Inputs: t.Intersect([OneInputSchema, t.Unknown()]),
    RecipeReference: t.Intersect([RecipeReferenceSchema, t.Unknown()]),
  },
  { description: 'A Glue Studio node that uses a Glue DataBrew recipe in Glue jobs.' },
)

export const SnowflakeNodeDataSchema = t.Object(
  {
    SourceType: t.Optional(t.Intersect([GenericLimitedStringSchema, t.Unknown()])),
    Connection: t.Optional(t.Intersect([OptionSchema, t.Unknown()])),
    Schema: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Table: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Database: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    TempDir: t.Optional(t.Intersect([EnclosedInStringPropertySchema, t.Unknown()])),
    IamRole: t.Optional(t.Intersect([OptionSchema, t.Unknown()])),
    AdditionalOptions: t.Optional(t.Intersect([AdditionalOptionsSchema, t.Unknown()])),
    SampleQuery: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    PreAction: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    PostAction: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Action: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Upsert: t.Optional(t.Intersect([BooleanValueSchema, t.Unknown()])),
    MergeAction: t.Optional(t.Intersect([GenericLimitedStringSchema, t.Unknown()])),
    MergeWhenMatched: t.Optional(t.Intersect([GenericLimitedStringSchema, t.Unknown()])),
    MergeWhenNotMatched: t.Optional(t.Intersect([GenericLimitedStringSchema, t.Unknown()])),
    MergeClause: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    StagingTable: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    SelectedColumns: t.Optional(t.Intersect([OptionListSchema, t.Unknown()])),
    AutoPushdown: t.Optional(t.Intersect([BooleanValueSchema, t.Unknown()])),
    TableSchema: t.Optional(t.Intersect([OptionListSchema, t.Unknown()])),
  },
  { description: 'Specifies configuration for Snowflake nodes in Glue Studio.' },
)

export const SnowflakeSourceSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Data: t.Intersect([SnowflakeNodeDataSchema, t.Unknown()]),
    OutputSchemas: t.Optional(t.Intersect([GlueSchemasSchema, t.Unknown()])),
  },
  { description: 'Specifies a Snowflake data source.' },
)

export const SnowflakeTargetSchema = t.Object(
  {
    Name: t.Intersect([NodeNameSchema, t.Unknown()]),
    Data: t.Intersect([SnowflakeNodeDataSchema, t.Unknown()]),
    Inputs: t.Optional(t.Intersect([OneInputSchema, t.Unknown()])),
  },
  { description: 'Specifies a Snowflake target.' },
)

export const CodeGenConfigurationNodeSchema = t.Object(
  {
    AthenaConnectorSource: t.Optional(t.Intersect([AthenaConnectorSourceSchema, t.Unknown()])),
    JDBCConnectorSource: t.Optional(t.Intersect([JDBCConnectorSourceSchema, t.Unknown()])),
    SparkConnectorSource: t.Optional(t.Intersect([SparkConnectorSourceSchema, t.Unknown()])),
    CatalogSource: t.Optional(t.Intersect([CatalogSourceSchema, t.Unknown()])),
    RedshiftSource: t.Optional(t.Intersect([RedshiftSourceSchema, t.Unknown()])),
    S3CatalogSource: t.Optional(t.Intersect([S3CatalogSourceSchema, t.Unknown()])),
    S3CsvSource: t.Optional(t.Intersect([S3CsvSourceSchema, t.Unknown()])),
    S3JsonSource: t.Optional(t.Intersect([S3JsonSourceSchema, t.Unknown()])),
    S3ParquetSource: t.Optional(t.Intersect([S3ParquetSourceSchema, t.Unknown()])),
    RelationalCatalogSource: t.Optional(t.Intersect([RelationalCatalogSourceSchema, t.Unknown()])),
    DynamoDBCatalogSource: t.Optional(t.Intersect([DynamoDBCatalogSourceSchema, t.Unknown()])),
    JDBCConnectorTarget: t.Optional(t.Intersect([JDBCConnectorTargetSchema, t.Unknown()])),
    SparkConnectorTarget: t.Optional(t.Intersect([SparkConnectorTargetSchema, t.Unknown()])),
    CatalogTarget: t.Optional(t.Intersect([BasicCatalogTargetSchema, t.Unknown()])),
    RedshiftTarget: t.Optional(t.Intersect([RedshiftTargetSchema, t.Unknown()])),
    S3CatalogTarget: t.Optional(t.Intersect([S3CatalogTargetSchema, t.Unknown()])),
    S3GlueParquetTarget: t.Optional(t.Intersect([S3GlueParquetTargetSchema, t.Unknown()])),
    S3DirectTarget: t.Optional(t.Intersect([S3DirectTargetSchema, t.Unknown()])),
    ApplyMapping: t.Optional(t.Intersect([ApplyMappingSchema, t.Unknown()])),
    SelectFields: t.Optional(t.Intersect([SelectFieldsSchema, t.Unknown()])),
    DropFields: t.Optional(t.Intersect([DropFieldsSchema, t.Unknown()])),
    RenameField: t.Optional(t.Intersect([RenameFieldSchema, t.Unknown()])),
    Spigot: t.Optional(t.Intersect([SpigotSchema, t.Unknown()])),
    Join: t.Optional(t.Intersect([JoinSchema, t.Unknown()])),
    SplitFields: t.Optional(t.Intersect([SplitFieldsSchema, t.Unknown()])),
    SelectFromCollection: t.Optional(t.Intersect([SelectFromCollectionSchema, t.Unknown()])),
    FillMissingValues: t.Optional(t.Intersect([FillMissingValuesSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([FilterSchema, t.Unknown()])),
    CustomCode: t.Optional(t.Intersect([CustomCodeSchema, t.Unknown()])),
    SparkSQL: t.Optional(t.Intersect([SparkSQLSchema, t.Unknown()])),
    DirectKinesisSource: t.Optional(t.Intersect([DirectKinesisSourceSchema, t.Unknown()])),
    DirectKafkaSource: t.Optional(t.Intersect([DirectKafkaSourceSchema, t.Unknown()])),
    CatalogKinesisSource: t.Optional(t.Intersect([CatalogKinesisSourceSchema, t.Unknown()])),
    CatalogKafkaSource: t.Optional(t.Intersect([CatalogKafkaSourceSchema, t.Unknown()])),
    DropNullFields: t.Optional(t.Intersect([DropNullFieldsSchema, t.Unknown()])),
    Merge: t.Optional(t.Intersect([MergeSchema, t.Unknown()])),
    Union: t.Optional(t.Intersect([UnionSchema, t.Unknown()])),
    PIIDetection: t.Optional(t.Intersect([PIIDetectionSchema, t.Unknown()])),
    Aggregate: t.Optional(t.Intersect([AggregateSchema, t.Unknown()])),
    DropDuplicates: t.Optional(t.Intersect([DropDuplicatesSchema, t.Unknown()])),
    GovernedCatalogTarget: t.Optional(t.Intersect([GovernedCatalogTargetSchema, t.Unknown()])),
    GovernedCatalogSource: t.Optional(t.Intersect([GovernedCatalogSourceSchema, t.Unknown()])),
    MicrosoftSQLServerCatalogSource: t.Optional(
      t.Intersect([MicrosoftSQLServerCatalogSourceSchema, t.Unknown()]),
    ),
    MySQLCatalogSource: t.Optional(t.Intersect([MySQLCatalogSourceSchema, t.Unknown()])),
    OracleSQLCatalogSource: t.Optional(t.Intersect([OracleSQLCatalogSourceSchema, t.Unknown()])),
    PostgreSQLCatalogSource: t.Optional(t.Intersect([PostgreSQLCatalogSourceSchema, t.Unknown()])),
    MicrosoftSQLServerCatalogTarget: t.Optional(
      t.Intersect([MicrosoftSQLServerCatalogTargetSchema, t.Unknown()]),
    ),
    MySQLCatalogTarget: t.Optional(t.Intersect([MySQLCatalogTargetSchema, t.Unknown()])),
    OracleSQLCatalogTarget: t.Optional(t.Intersect([OracleSQLCatalogTargetSchema, t.Unknown()])),
    PostgreSQLCatalogTarget: t.Optional(t.Intersect([PostgreSQLCatalogTargetSchema, t.Unknown()])),
    DynamicTransform: t.Optional(t.Intersect([DynamicTransformSchema, t.Unknown()])),
    EvaluateDataQuality: t.Optional(t.Intersect([EvaluateDataQualitySchema, t.Unknown()])),
    S3CatalogHudiSource: t.Optional(t.Intersect([S3CatalogHudiSourceSchema, t.Unknown()])),
    CatalogHudiSource: t.Optional(t.Intersect([CatalogHudiSourceSchema, t.Unknown()])),
    S3HudiSource: t.Optional(t.Intersect([S3HudiSourceSchema, t.Unknown()])),
    S3HudiCatalogTarget: t.Optional(t.Intersect([S3HudiCatalogTargetSchema, t.Unknown()])),
    S3HudiDirectTarget: t.Optional(t.Intersect([S3HudiDirectTargetSchema, t.Unknown()])),
    DirectJDBCSource: t.Optional(DirectJDBCSourceSchema),
    S3CatalogDeltaSource: t.Optional(t.Intersect([S3CatalogDeltaSourceSchema, t.Unknown()])),
    CatalogDeltaSource: t.Optional(t.Intersect([CatalogDeltaSourceSchema, t.Unknown()])),
    S3DeltaSource: t.Optional(t.Intersect([S3DeltaSourceSchema, t.Unknown()])),
    S3DeltaCatalogTarget: t.Optional(t.Intersect([S3DeltaCatalogTargetSchema, t.Unknown()])),
    S3DeltaDirectTarget: t.Optional(t.Intersect([S3DeltaDirectTargetSchema, t.Unknown()])),
    AmazonRedshiftSource: t.Optional(t.Intersect([AmazonRedshiftSourceSchema, t.Unknown()])),
    AmazonRedshiftTarget: t.Optional(t.Intersect([AmazonRedshiftTargetSchema, t.Unknown()])),
    EvaluateDataQualityMultiFrame: t.Optional(
      t.Intersect([EvaluateDataQualityMultiFrameSchema, t.Unknown()]),
    ),
    Recipe: t.Optional(t.Intersect([RecipeSchema, t.Unknown()])),
    SnowflakeSource: t.Optional(t.Intersect([SnowflakeSourceSchema, t.Unknown()])),
    SnowflakeTarget: t.Optional(t.Intersect([SnowflakeTargetSchema, t.Unknown()])),
  },
  {
    description:
      ' <code>CodeGenConfigurationNode</code> enumerates all valid Node types. One and only one of its member variables can be populated.',
  },
)

export const CodeGenConfigurationNodesSchema = t.Record(t.String(), CodeGenConfigurationNodeSchema)

export const ExecutionClassSchema = t.UnionEnum(['FLEX', 'STANDARD'], { default: undefined })

export const SourceControlProviderSchema = t.UnionEnum(['GITHUB', 'AWS_CODE_COMMIT'], {
  default: undefined,
})

export const SourceControlAuthStrategySchema = t.UnionEnum(
  ['PERSONAL_ACCESS_TOKEN', 'AWS_SECRETS_MANAGER'],
  { default: undefined },
)

export const SourceControlDetailsSchema = t.Object(
  {
    Provider: t.Optional(t.Intersect([SourceControlProviderSchema, t.Unknown()])),
    Repository: t.Optional(t.Intersect([Generic512CharStringSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([Generic512CharStringSchema, t.Unknown()])),
    Branch: t.Optional(t.Intersect([Generic512CharStringSchema, t.Unknown()])),
    Folder: t.Optional(t.Intersect([Generic512CharStringSchema, t.Unknown()])),
    LastCommitId: t.Optional(t.Intersect([Generic512CharStringSchema, t.Unknown()])),
    AuthStrategy: t.Optional(t.Intersect([SourceControlAuthStrategySchema, t.Unknown()])),
    AuthToken: t.Optional(t.Intersect([Generic512CharStringSchema, t.Unknown()])),
  },
  {
    description:
      'The details for a source control configuration for a job, allowing synchronization of job artifacts to or from a remote repository.',
  },
)

export const JobSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    LogUri: t.Optional(t.Intersect([UriStringSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleStringSchema, t.Unknown()])),
    CreatedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    LastModifiedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    ExecutionProperty: t.Optional(t.Intersect([ExecutionPropertySchema, t.Unknown()])),
    Command: t.Optional(t.Intersect([JobCommandSchema, t.Unknown()])),
    DefaultArguments: t.Optional(t.Intersect([GenericMapSchema, t.Unknown()])),
    NonOverridableArguments: t.Optional(t.Intersect([GenericMapSchema, t.Unknown()])),
    Connections: t.Optional(t.Intersect([ConnectionsListSchema, t.Unknown()])),
    MaxRetries: t.Optional(t.Intersect([MaxRetriesSchema, t.Unknown()])),
    AllocatedCapacity: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    WorkerType: t.Optional(t.Intersect([WorkerTypeSchema, t.Unknown()])),
    NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    SecurityConfiguration: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    NotificationProperty: t.Optional(t.Intersect([NotificationPropertySchema, t.Unknown()])),
    GlueVersion: t.Optional(t.Intersect([GlueVersionStringSchema, t.Unknown()])),
    CodeGenConfigurationNodes: t.Optional(
      t.Intersect([CodeGenConfigurationNodesSchema, t.Unknown()]),
    ),
    ExecutionClass: t.Optional(t.Intersect([ExecutionClassSchema, t.Unknown()])),
    SourceControlDetails: t.Optional(t.Intersect([SourceControlDetailsSchema, t.Unknown()])),
  },
  { description: 'Specifies a job definition.' },
)

export const JobListSchema = t.Array(JobSchema)

export const JobNameListSchema = t.Array(NameStringSchema)

export const BatchGetJobsResponseSchema = t.Object({
  Jobs: t.Optional(t.Intersect([JobListSchema, t.Unknown()])),
  JobsNotFound: t.Optional(t.Intersect([JobNameListSchema, t.Unknown()])),
})

export const BatchGetJobsRequestSchema = t.Object(
  { JobNames: t.Intersect([JobNameListSchema, t.Unknown()]) },
  { title: 'BatchGetJobsRequest' },
)

export const PartitionSchema = t.Object(
  {
    Values: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    TableName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastAccessTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StorageDescriptor: t.Optional(t.Intersect([StorageDescriptorSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
    LastAnalyzedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
  },
  { description: 'Represents a slice of table data.' },
)

export const PartitionListSchema = t.Array(PartitionSchema)

export const BatchGetPartitionValueListSchema = t.Array(PartitionValueListSchema, {
  minItems: 0,
  maxItems: 1000,
})

export const BatchGetPartitionResponseSchema = t.Object({
  Partitions: t.Optional(t.Intersect([PartitionListSchema, t.Unknown()])),
  UnprocessedKeys: t.Optional(t.Intersect([BatchGetPartitionValueListSchema, t.Unknown()])),
})

export const BatchGetPartitionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    PartitionsToGet: t.Intersect([BatchGetPartitionValueListSchema, t.Unknown()]),
  },
  { title: 'BatchGetPartitionRequest' },
)

export const InvalidStateExceptionSchema = t.Unknown()

export const FederationSourceExceptionSchema = t.Unknown()

export const FederationSourceRetryableExceptionSchema = t.Unknown()

export const IdStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const TriggerTypeSchema = t.UnionEnum(['SCHEDULED', 'CONDITIONAL', 'ON_DEMAND', 'EVENT'], {
  default: undefined,
})

export const TriggerStateSchema = t.UnionEnum(
  [
    'CREATING',
    'CREATED',
    'ACTIVATING',
    'ACTIVATED',
    'DEACTIVATING',
    'DEACTIVATED',
    'DELETING',
    'UPDATING',
  ],
  { default: undefined },
)

export const ActionSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Arguments: t.Optional(t.Intersect([GenericMapSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    SecurityConfiguration: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    NotificationProperty: t.Optional(t.Intersect([NotificationPropertySchema, t.Unknown()])),
    CrawlerName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  { description: 'Defines an action to be initiated by a trigger.' },
)

export const ActionListSchema = t.Array(ActionSchema)

export const LogicalSchema = t.UnionEnum(['AND', 'ANY'], { default: undefined })

export const LogicalOperatorSchema = t.Literal('EQUALS')

export const JobRunStateSchema = t.UnionEnum(
  [
    'STARTING',
    'RUNNING',
    'STOPPING',
    'STOPPED',
    'SUCCEEDED',
    'FAILED',
    'TIMEOUT',
    'ERROR',
    'WAITING',
  ],
  { default: undefined },
)

export const CrawlStateSchema = t.UnionEnum(
  ['RUNNING', 'CANCELLING', 'CANCELLED', 'SUCCEEDED', 'FAILED', 'ERROR'],
  { default: undefined },
)

export const ConditionSchema = t.Object(
  {
    LogicalOperator: t.Optional(t.Intersect([LogicalOperatorSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([JobRunStateSchema, t.Unknown()])),
    CrawlerName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    CrawlState: t.Optional(t.Intersect([CrawlStateSchema, t.Unknown()])),
  },
  { description: 'Defines a condition under which a trigger fires.' },
)

export const ConditionListSchema = t.Array(ConditionSchema)

export const PredicateSchema = t.Object(
  {
    Logical: t.Optional(t.Intersect([LogicalSchema, t.Unknown()])),
    Conditions: t.Optional(t.Intersect([ConditionListSchema, t.Unknown()])),
  },
  { description: 'Defines the predicate of the trigger, which determines when it fires.' },
)

export const BatchSizeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const BatchWindowSchema = t.Integer({ minimum: 1, maximum: 900 })

export const EventBatchingConditionSchema = t.Object(
  {
    BatchSize: t.Intersect([BatchSizeSchema, t.Unknown()]),
    BatchWindow: t.Optional(t.Intersect([BatchWindowSchema, t.Unknown()])),
  },
  {
    description:
      'Batch condition that must be met (specified number of events received or batch time window expired) before EventBridge event trigger fires.',
  },
)

export const TriggerSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    WorkflowName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([TriggerTypeSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([TriggerStateSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([ActionListSchema, t.Unknown()])),
    Predicate: t.Optional(t.Intersect([PredicateSchema, t.Unknown()])),
    EventBatchingCondition: t.Optional(t.Intersect([EventBatchingConditionSchema, t.Unknown()])),
  },
  { description: 'Information about a specific trigger.' },
)

export const TriggerListSchema = t.Array(TriggerSchema)

export const TriggerNameListSchema = t.Array(NameStringSchema)

export const BatchGetTriggersResponseSchema = t.Object({
  Triggers: t.Optional(t.Intersect([TriggerListSchema, t.Unknown()])),
  TriggersNotFound: t.Optional(t.Intersect([TriggerNameListSchema, t.Unknown()])),
})

export const BatchGetTriggersRequestSchema = t.Object(
  { TriggerNames: t.Intersect([TriggerNameListSchema, t.Unknown()]) },
  { title: 'BatchGetTriggersRequest' },
)

export const WorkflowRunPropertiesSchema = t.Record(t.String(), GenericStringSchema)

export const WorkflowRunStatusSchema = t.UnionEnum(
  ['RUNNING', 'COMPLETED', 'STOPPING', 'STOPPED', 'ERROR'],
  { default: undefined },
)

export const WorkflowRunStatisticsSchema = t.Object(
  {
    TotalActions: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    TimeoutActions: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    FailedActions: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    StoppedActions: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    SucceededActions: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    RunningActions: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    ErroredActions: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    WaitingActions: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
  },
  { description: 'Workflow run statistics provides statistics about the workflow run.' },
)

export const NodeTypeSchema = t.UnionEnum(['CRAWLER', 'JOB', 'TRIGGER'], { default: undefined })

export const TriggerNodeDetailsSchema = t.Object(
  { Trigger: t.Optional(t.Intersect([TriggerSchema, t.Unknown()])) },
  { description: 'The details of a Trigger node present in the workflow.' },
)

export const AttemptCountSchema = t.Integer({ maximum: 9007199254740991 })

export const PredecessorSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    RunId: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
  },
  {
    description:
      'A job run that was used in the predicate of a conditional trigger that triggered this job run.',
  },
)

export const PredecessorListSchema = t.Array(PredecessorSchema)

export const ExecutionTimeSchema = t.Integer({ maximum: 9007199254740991 })

export const JobRunSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
    Attempt: t.Optional(t.Intersect([AttemptCountSchema, t.Unknown()])),
    PreviousRunId: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
    TriggerName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    StartedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    LastModifiedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    CompletedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    JobRunState: t.Optional(t.Intersect([JobRunStateSchema, t.Unknown()])),
    Arguments: t.Optional(t.Intersect([GenericMapSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorStringSchema, t.Unknown()])),
    PredecessorRuns: t.Optional(t.Intersect([PredecessorListSchema, t.Unknown()])),
    AllocatedCapacity: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    ExecutionTime: t.Optional(t.Intersect([ExecutionTimeSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    WorkerType: t.Optional(t.Intersect([WorkerTypeSchema, t.Unknown()])),
    NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    SecurityConfiguration: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    LogGroupName: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    NotificationProperty: t.Optional(t.Intersect([NotificationPropertySchema, t.Unknown()])),
    GlueVersion: t.Optional(t.Intersect([GlueVersionStringSchema, t.Unknown()])),
    DPUSeconds: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    ExecutionClass: t.Optional(t.Intersect([ExecutionClassSchema, t.Unknown()])),
  },
  { description: 'Contains information about a job run.' },
)

export const JobRunListSchema = t.Array(JobRunSchema)

export const JobNodeDetailsSchema = t.Object(
  { JobRuns: t.Optional(t.Intersect([JobRunListSchema, t.Unknown()])) },
  { description: 'The details of a Job node present in the workflow.' },
)

export const CrawlSchema = t.Object(
  {
    State: t.Optional(t.Intersect([CrawlStateSchema, t.Unknown()])),
    StartedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    CompletedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    LogGroup: t.Optional(t.Intersect([LogGroupSchema, t.Unknown()])),
    LogStream: t.Optional(t.Intersect([LogStreamSchema, t.Unknown()])),
  },
  { description: 'The details of a crawl in the workflow.' },
)

export const CrawlListSchema = t.Array(CrawlSchema)

export const CrawlerNodeDetailsSchema = t.Object(
  { Crawls: t.Optional(t.Intersect([CrawlListSchema, t.Unknown()])) },
  { description: 'The details of a Crawler node present in the workflow.' },
)

export const NodeSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([NodeTypeSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    UniqueId: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    TriggerDetails: t.Optional(t.Intersect([TriggerNodeDetailsSchema, t.Unknown()])),
    JobDetails: t.Optional(t.Intersect([JobNodeDetailsSchema, t.Unknown()])),
    CrawlerDetails: t.Optional(t.Intersect([CrawlerNodeDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'A node represents an Glue component (trigger, crawler, or job) on a workflow graph.',
  },
)

export const NodeListSchema = t.Array(NodeSchema)

export const EdgeSchema = t.Object(
  {
    SourceId: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    DestinationId: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  {
    description:
      'An edge represents a directed connection between two Glue components that are part of the workflow the edge belongs to.',
  },
)

export const EdgeListSchema = t.Array(EdgeSchema)

export const WorkflowGraphSchema = t.Object(
  {
    Nodes: t.Optional(t.Intersect([NodeListSchema, t.Unknown()])),
    Edges: t.Optional(t.Intersect([EdgeListSchema, t.Unknown()])),
  },
  {
    description:
      'A workflow graph represents the complete workflow containing all the Glue components present in the workflow and all the directed connections between them.',
  },
)

export const StartingEventBatchConditionSchema = t.Object(
  {
    BatchSize: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    BatchWindow: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  },
  {
    description:
      'The batch condition that started the workflow run. Either the number of events in the batch size arrived, in which case the BatchSize member is non-zero, or the batch window expired, in which case the BatchWindow member is non-zero.',
  },
)

export const WorkflowRunSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    WorkflowRunId: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
    PreviousRunId: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
    WorkflowRunProperties: t.Optional(t.Intersect([WorkflowRunPropertiesSchema, t.Unknown()])),
    StartedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    CompletedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([WorkflowRunStatusSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorStringSchema, t.Unknown()])),
    Statistics: t.Optional(t.Intersect([WorkflowRunStatisticsSchema, t.Unknown()])),
    Graph: t.Optional(t.Intersect([WorkflowGraphSchema, t.Unknown()])),
    StartingEventBatchCondition: t.Optional(
      t.Intersect([StartingEventBatchConditionSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A workflow run is an execution of a workflow providing all the runtime information.',
  },
)

export const BlueprintDetailsSchema = t.Object(
  {
    BlueprintName: t.Optional(t.Intersect([OrchestrationNameStringSchema, t.Unknown()])),
    RunId: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
  },
  { description: 'The details of a blueprint.' },
)

export const WorkflowSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DefaultRunProperties: t.Optional(t.Intersect([WorkflowRunPropertiesSchema, t.Unknown()])),
    CreatedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    LastModifiedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    LastRun: t.Optional(t.Intersect([WorkflowRunSchema, t.Unknown()])),
    Graph: t.Optional(t.Intersect([WorkflowGraphSchema, t.Unknown()])),
    MaxConcurrentRuns: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    BlueprintDetails: t.Optional(t.Intersect([BlueprintDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'A workflow is a collection of multiple dependent Glue jobs and crawlers that are run to complete a complex ETL task. A workflow manages the execution and monitoring of all its jobs and crawlers.',
  },
)

export const WorkflowsSchema = t.Array(WorkflowSchema, { minItems: 1, maxItems: 25 })

export const WorkflowNamesSchema = t.Array(NameStringSchema, { minItems: 1, maxItems: 25 })

export const BatchGetWorkflowsResponseSchema = t.Object({
  Workflows: t.Optional(t.Intersect([WorkflowsSchema, t.Unknown()])),
  MissingWorkflows: t.Optional(t.Intersect([WorkflowNamesSchema, t.Unknown()])),
})

export const BatchGetWorkflowsRequestSchema = t.Object(
  {
    Names: t.Intersect([WorkflowNamesSchema, t.Unknown()]),
    IncludeGraph: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'BatchGetWorkflowsRequest' },
)

export const BatchStopJobRunSuccessfulSubmissionSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    JobRunId: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
  },
  { description: 'Records a successful request to stop a specified <code>JobRun</code>.' },
)

export const BatchStopJobRunSuccessfulSubmissionListSchema = t.Array(
  BatchStopJobRunSuccessfulSubmissionSchema,
)

export const BatchStopJobRunErrorSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    JobRunId: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
    ErrorDetail: t.Optional(t.Intersect([ErrorDetailSchema, t.Unknown()])),
  },
  { description: 'Records an error that occurred when attempting to stop a specified job run.' },
)

export const BatchStopJobRunErrorListSchema = t.Array(BatchStopJobRunErrorSchema)

export const BatchStopJobRunResponseSchema = t.Object({
  SuccessfulSubmissions: t.Optional(
    t.Intersect([BatchStopJobRunSuccessfulSubmissionListSchema, t.Unknown()]),
  ),
  Errors: t.Optional(t.Intersect([BatchStopJobRunErrorListSchema, t.Unknown()])),
})

export const BatchStopJobRunJobRunIdListSchema = t.Array(IdStringSchema, {
  minItems: 1,
  maxItems: 25,
})

export const BatchStopJobRunRequestSchema = t.Object(
  {
    JobName: t.Intersect([NameStringSchema, t.Unknown()]),
    JobRunIds: t.Intersect([BatchStopJobRunJobRunIdListSchema, t.Unknown()]),
  },
  { title: 'BatchStopJobRunRequest' },
)

export const BoundedPartitionValueListSchema = t.Array(ValueStringSchema, {
  minItems: 0,
  maxItems: 100,
})

export const BatchUpdatePartitionFailureEntrySchema = t.Object(
  {
    PartitionValueList: t.Optional(t.Intersect([BoundedPartitionValueListSchema, t.Unknown()])),
    ErrorDetail: t.Optional(t.Intersect([ErrorDetailSchema, t.Unknown()])),
  },
  { description: 'Contains information about a batch update partition error.' },
)

export const BatchUpdatePartitionFailureListSchema = t.Array(BatchUpdatePartitionFailureEntrySchema)

export const BatchUpdatePartitionResponseSchema = t.Object({
  Errors: t.Optional(t.Intersect([BatchUpdatePartitionFailureListSchema, t.Unknown()])),
})

export const BatchUpdatePartitionRequestEntrySchema = t.Object(
  {
    PartitionValueList: t.Intersect([BoundedPartitionValueListSchema, t.Unknown()]),
    PartitionInput: t.Intersect([PartitionInputSchema, t.Unknown()]),
  },
  { description: 'A structure that contains the values and structure used to update a partition.' },
)

export const BatchUpdatePartitionRequestEntryListSchema = t.Array(
  BatchUpdatePartitionRequestEntrySchema,
  { minItems: 1, maxItems: 100 },
)

export const BatchUpdatePartitionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    Entries: t.Intersect([BatchUpdatePartitionRequestEntryListSchema, t.Unknown()]),
  },
  { title: 'BatchUpdatePartitionRequest' },
)

export const CancelDataQualityRuleRecommendationRunResponseSchema = t.Object({})

export const CancelDataQualityRuleRecommendationRunRequestSchema = t.Object(
  { RunId: t.Intersect([HashStringSchema, t.Unknown()]) },
  { title: 'CancelDataQualityRuleRecommendationRunRequest' },
)

export const CancelDataQualityRulesetEvaluationRunResponseSchema = t.Object({})

export const CancelDataQualityRulesetEvaluationRunRequestSchema = t.Object(
  { RunId: t.Intersect([HashStringSchema, t.Unknown()]) },
  { title: 'CancelDataQualityRulesetEvaluationRunRequest' },
)

export const TaskStatusTypeSchema = t.UnionEnum(
  ['STARTING', 'RUNNING', 'STOPPING', 'STOPPED', 'SUCCEEDED', 'FAILED', 'TIMEOUT'],
  { default: undefined },
)

export const CancelMLTaskRunResponseSchema = t.Object({
  TransformId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
  TaskRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([TaskStatusTypeSchema, t.Unknown()])),
})

export const CancelMLTaskRunRequestSchema = t.Object(
  {
    TransformId: t.Intersect([HashStringSchema, t.Unknown()]),
    TaskRunId: t.Intersect([HashStringSchema, t.Unknown()]),
  },
  { title: 'CancelMLTaskRunRequest' },
)

export const CancelStatementResponseSchema = t.Object({})

export const CancelStatementRequestSchema = t.Object(
  {
    SessionId: t.Intersect([NameStringSchema, t.Unknown()]),
    Id: t.Intersect([IntegerValueSchema, t.Unknown()]),
    RequestOrigin: t.Optional(t.Intersect([OrchestrationNameStringSchema, t.Unknown()])),
  },
  { title: 'CancelStatementRequest' },
)

export const IllegalSessionStateExceptionSchema = t.Unknown()

export const IsVersionValidSchema = t.Boolean()

export const SchemaValidationErrorSchema = t.String({ minLength: 1, maxLength: 5000 })

export const CheckSchemaVersionValidityResponseSchema = t.Object({
  Valid: t.Optional(t.Intersect([IsVersionValidSchema, t.Unknown()])),
  Error: t.Optional(t.Intersect([SchemaValidationErrorSchema, t.Unknown()])),
})

export const DataFormatSchema = t.UnionEnum(['AVRO', 'JSON', 'PROTOBUF'], { default: undefined })

export const SchemaDefinitionStringSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 170000,
})

export const CheckSchemaVersionValidityInputSchema = t.Object(
  {
    DataFormat: t.Intersect([DataFormatSchema, t.Unknown()]),
    SchemaDefinition: t.Intersect([SchemaDefinitionStringSchema, t.Unknown()]),
  },
  { title: 'CheckSchemaVersionValidityInput' },
)

export const CreateBlueprintResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const OrchestrationS3LocationSchema = t.String({
  pattern: '^s3://([^/]+)/([^/]+/)*([^/]+)$',
  minLength: 1,
  maxLength: 8192,
})

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagsMapSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 0,
  maxProperties: 50,
})

export const CreateBlueprintRequestSchema = t.Object(
  {
    Name: t.Intersect([OrchestrationNameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([Generic512CharStringSchema, t.Unknown()])),
    BlueprintLocation: t.Intersect([OrchestrationS3LocationSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'CreateBlueprintRequest' },
)

export const CreateClassifierResponseSchema = t.Object({})

export const ClassificationSchema = t.String()

export const GrokPatternSchema = t.String({ minLength: 1, maxLength: 2048 })

export const CustomPatternsSchema = t.String({ minLength: 0, maxLength: 16000 })

export const CreateGrokClassifierRequestSchema = t.Object(
  {
    Classification: t.Intersect([ClassificationSchema, t.Unknown()]),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    GrokPattern: t.Intersect([GrokPatternSchema, t.Unknown()]),
    CustomPatterns: t.Optional(t.Intersect([CustomPatternsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a <code>grok</code> classifier for <code>CreateClassifier</code> to create.',
  },
)

export const RowTagSchema = t.String()

export const CreateXMLClassifierRequestSchema = t.Object(
  {
    Classification: t.Intersect([ClassificationSchema, t.Unknown()]),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    RowTag: t.Optional(t.Intersect([RowTagSchema, t.Unknown()])),
  },
  { description: 'Specifies an XML classifier for <code>CreateClassifier</code> to create.' },
)

export const JsonPathSchema = t.String()

export const CreateJsonClassifierRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    JsonPath: t.Intersect([JsonPathSchema, t.Unknown()]),
  },
  { description: 'Specifies a JSON classifier for <code>CreateClassifier</code> to create.' },
)

export const CsvColumnDelimiterSchema = t.String({
  pattern: '[^\\r\\n]',
  minLength: 1,
  maxLength: 1,
})

export const CsvQuoteSymbolSchema = t.String({ pattern: '[^\\r\\n]', minLength: 1, maxLength: 1 })

export const CsvHeaderOptionSchema = t.UnionEnum(['UNKNOWN', 'PRESENT', 'ABSENT'], {
  default: undefined,
})

export const CsvHeaderSchema = t.Array(NameStringSchema)

export const CustomDatatypesSchema = t.Array(NameStringSchema)

export const CreateCsvClassifierRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Delimiter: t.Optional(t.Intersect([CsvColumnDelimiterSchema, t.Unknown()])),
    QuoteSymbol: t.Optional(t.Intersect([CsvQuoteSymbolSchema, t.Unknown()])),
    ContainsHeader: t.Optional(t.Intersect([CsvHeaderOptionSchema, t.Unknown()])),
    Header: t.Optional(t.Intersect([CsvHeaderSchema, t.Unknown()])),
    DisableValueTrimming: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    AllowSingleColumn: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    CustomDatatypeConfigured: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    CustomDatatypes: t.Optional(t.Intersect([CustomDatatypesSchema, t.Unknown()])),
  },
  { description: 'Specifies a custom CSV classifier for <code>CreateClassifier</code> to create.' },
)

export const CreateClassifierRequestSchema = t.Object(
  {
    GrokClassifier: t.Optional(t.Intersect([CreateGrokClassifierRequestSchema, t.Unknown()])),
    XMLClassifier: t.Optional(t.Intersect([CreateXMLClassifierRequestSchema, t.Unknown()])),
    JsonClassifier: t.Optional(t.Intersect([CreateJsonClassifierRequestSchema, t.Unknown()])),
    CsvClassifier: t.Optional(t.Intersect([CreateCsvClassifierRequestSchema, t.Unknown()])),
  },
  { title: 'CreateClassifierRequest' },
)

export const CreateConnectionResponseSchema = t.Object({})

export const ConnectionTypeSchema = t.UnionEnum(
  ['JDBC', 'SFTP', 'MONGODB', 'KAFKA', 'NETWORK', 'MARKETPLACE', 'CUSTOM'],
  { default: undefined },
)

export const MatchCriteriaSchema = t.Array(NameStringSchema, { minItems: 0, maxItems: 10 })

export const ConnectionPropertiesSchema = t.Record(t.String(), ValueStringSchema, {
  minProperties: 0,
  maxProperties: 100,
})

export const SecurityGroupIdListSchema = t.Array(NameStringSchema, { minItems: 0, maxItems: 50 })

export const PhysicalConnectionRequirementsSchema = t.Object(
  {
    SubnetId: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    SecurityGroupIdList: t.Optional(t.Intersect([SecurityGroupIdListSchema, t.Unknown()])),
    AvailabilityZone: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  { description: 'Specifies the physical requirements for a connection.' },
)

export const ConnectionInputSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    ConnectionType: t.Intersect([ConnectionTypeSchema, t.Unknown()]),
    MatchCriteria: t.Optional(t.Intersect([MatchCriteriaSchema, t.Unknown()])),
    ConnectionProperties: t.Intersect([ConnectionPropertiesSchema, t.Unknown()]),
    PhysicalConnectionRequirements: t.Optional(
      t.Intersect([PhysicalConnectionRequirementsSchema, t.Unknown()]),
    ),
  },
  { description: 'A structure that is used to specify a connection to create or update.' },
)

export const CreateConnectionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    ConnectionInput: t.Intersect([ConnectionInputSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'CreateConnectionRequest' },
)

export const CreateCrawlerResponseSchema = t.Object({})

export const CreateCrawlerRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Role: t.Intersect([RoleSchema, t.Unknown()]),
    DatabaseName: t.Optional(t.Intersect([DatabaseNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Targets: t.Intersect([CrawlerTargetsSchema, t.Unknown()]),
    Schedule: t.Optional(t.Intersect([CronExpressionSchema, t.Unknown()])),
    Classifiers: t.Optional(t.Intersect([ClassifierNameListSchema, t.Unknown()])),
    TablePrefix: t.Optional(t.Intersect([TablePrefixSchema, t.Unknown()])),
    SchemaChangePolicy: t.Optional(t.Intersect([SchemaChangePolicySchema, t.Unknown()])),
    RecrawlPolicy: t.Optional(t.Intersect([RecrawlPolicySchema, t.Unknown()])),
    LineageConfiguration: t.Optional(t.Intersect([LineageConfigurationSchema, t.Unknown()])),
    LakeFormationConfiguration: t.Optional(
      t.Intersect([LakeFormationConfigurationSchema, t.Unknown()]),
    ),
    Configuration: t.Optional(t.Intersect([CrawlerConfigurationSchema, t.Unknown()])),
    CrawlerSecurityConfiguration: t.Optional(
      t.Intersect([CrawlerSecurityConfigurationSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'CreateCrawlerRequest' },
)

export const CreateCustomEntityTypeResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const CreateCustomEntityTypeRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    RegexString: t.Intersect([NameStringSchema, t.Unknown()]),
    ContextWords: t.Optional(t.Intersect([ContextWordsSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'CreateCustomEntityTypeRequest' },
)

export const IdempotentParameterMismatchExceptionSchema = t.Unknown()

export const CreateDataQualityRulesetResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const DataQualityRulesetStringSchema = t.String({ minLength: 1, maxLength: 65536 })

export const DataQualityTargetTableSchema = t.Object(
  {
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    CatalogId: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  { description: 'An object representing an Glue table.' },
)

export const CreateDataQualityRulesetRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Ruleset: t.Intersect([DataQualityRulesetStringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    TargetTable: t.Optional(t.Intersect([DataQualityTargetTableSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
  },
  { title: 'CreateDataQualityRulesetRequest' },
)

export const CreateDatabaseResponseSchema = t.Object({})

export const URISchema = t.String({ minLength: 1, maxLength: 1024 })

export const DataLakePrincipalStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const DataLakePrincipalSchema = t.Object(
  {
    DataLakePrincipalIdentifier: t.Optional(
      t.Intersect([DataLakePrincipalStringSchema, t.Unknown()]),
    ),
  },
  { description: 'The Lake Formation principal.' },
)

export const PermissionSchema = t.UnionEnum(
  [
    'ALL',
    'SELECT',
    'ALTER',
    'DROP',
    'DELETE',
    'INSERT',
    'CREATE_DATABASE',
    'CREATE_TABLE',
    'DATA_LOCATION_ACCESS',
  ],
  { default: undefined },
)

export const PermissionListSchema = t.Array(PermissionSchema)

export const PrincipalPermissionsSchema = t.Object(
  {
    Principal: t.Optional(t.Intersect([DataLakePrincipalSchema, t.Unknown()])),
    Permissions: t.Optional(t.Intersect([PermissionListSchema, t.Unknown()])),
  },
  { description: 'Permissions granted to a principal.' },
)

export const PrincipalPermissionsListSchema = t.Array(PrincipalPermissionsSchema)

export const DatabaseIdentifierSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  { description: 'A structure that describes a target database for resource linking.' },
)

export const FederationIdentifierSchema = t.String({ minLength: 1, maxLength: 512 })

export const FederatedDatabaseSchema = t.Object(
  {
    Identifier: t.Optional(t.Intersect([FederationIdentifierSchema, t.Unknown()])),
    ConnectionName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  { description: 'A database that points to an entity outside the Glue Data Catalog.' },
)

export const DatabaseInputSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    LocationUri: t.Optional(t.Intersect([URISchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
    CreateTableDefaultPermissions: t.Optional(
      t.Intersect([PrincipalPermissionsListSchema, t.Unknown()]),
    ),
    TargetDatabase: t.Optional(t.Intersect([DatabaseIdentifierSchema, t.Unknown()])),
    FederatedDatabase: t.Optional(t.Intersect([FederatedDatabaseSchema, t.Unknown()])),
  },
  { description: 'The structure used to create or update a database.' },
)

export const CreateDatabaseRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseInput: t.Intersect([DatabaseInputSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'CreateDatabaseRequest' },
)

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const FederatedResourceAlreadyExistsExceptionSchema = t.Unknown()

export const CreateDevEndpointResponseSchema = t.Object({
  EndpointName: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  SecurityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
  SubnetId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  RoleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  YarnEndpointAddress: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  ZeppelinRemoteSparkInterpreterPort: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
  NumberOfNodes: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
  WorkerType: t.Optional(t.Intersect([WorkerTypeSchema, t.Unknown()])),
  GlueVersion: t.Optional(t.Intersect([GlueVersionStringSchema, t.Unknown()])),
  NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  AvailabilityZone: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  VpcId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  ExtraPythonLibsS3Path: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  ExtraJarsS3Path: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  FailureReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  SecurityConfiguration: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  CreatedTimestamp: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
  Arguments: t.Optional(t.Intersect([MapValueSchema, t.Unknown()])),
})

export const CreateDevEndpointRequestSchema = t.Object(
  {
    EndpointName: t.Intersect([GenericStringSchema, t.Unknown()]),
    RoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    SecurityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    SubnetId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    PublicKey: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    PublicKeys: t.Optional(t.Intersect([PublicKeysListSchema, t.Unknown()])),
    NumberOfNodes: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    WorkerType: t.Optional(t.Intersect([WorkerTypeSchema, t.Unknown()])),
    GlueVersion: t.Optional(t.Intersect([GlueVersionStringSchema, t.Unknown()])),
    NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    ExtraPythonLibsS3Path: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    ExtraJarsS3Path: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    SecurityConfiguration: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    Arguments: t.Optional(t.Intersect([MapValueSchema, t.Unknown()])),
  },
  { title: 'CreateDevEndpointRequest' },
)

export const ValidationExceptionSchema = t.Unknown()

export const CreateJobResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const CreateJobRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    LogUri: t.Optional(t.Intersect([UriStringSchema, t.Unknown()])),
    Role: t.Intersect([RoleStringSchema, t.Unknown()]),
    ExecutionProperty: t.Optional(t.Intersect([ExecutionPropertySchema, t.Unknown()])),
    Command: t.Intersect([JobCommandSchema, t.Unknown()]),
    DefaultArguments: t.Optional(t.Intersect([GenericMapSchema, t.Unknown()])),
    NonOverridableArguments: t.Optional(t.Intersect([GenericMapSchema, t.Unknown()])),
    Connections: t.Optional(t.Intersect([ConnectionsListSchema, t.Unknown()])),
    MaxRetries: t.Optional(t.Intersect([MaxRetriesSchema, t.Unknown()])),
    AllocatedCapacity: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    SecurityConfiguration: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    NotificationProperty: t.Optional(t.Intersect([NotificationPropertySchema, t.Unknown()])),
    GlueVersion: t.Optional(t.Intersect([GlueVersionStringSchema, t.Unknown()])),
    NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    WorkerType: t.Optional(t.Intersect([WorkerTypeSchema, t.Unknown()])),
    CodeGenConfigurationNodes: t.Optional(
      t.Intersect([CodeGenConfigurationNodesSchema, t.Unknown()]),
    ),
    ExecutionClass: t.Optional(t.Intersect([ExecutionClassSchema, t.Unknown()])),
    SourceControlDetails: t.Optional(t.Intersect([SourceControlDetailsSchema, t.Unknown()])),
  },
  { title: 'CreateJobRequest' },
)

export const CreateMLTransformResponseSchema = t.Object({
  TransformId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
})

export const GlueTablesSchema = t.Array(GlueTableSchema, { minItems: 0, maxItems: 10 })

export const TransformTypeSchema = t.Literal('FIND_MATCHES')

export const ColumnNameStringSchema = t.String({ minLength: 1, maxLength: 1024 })

export const FindMatchesParametersSchema = t.Object(
  {
    PrimaryKeyColumnName: t.Optional(t.Intersect([ColumnNameStringSchema, t.Unknown()])),
    PrecisionRecallTradeoff: t.Optional(t.Intersect([GenericBoundedDoubleSchema, t.Unknown()])),
    AccuracyCostTradeoff: t.Optional(t.Intersect([GenericBoundedDoubleSchema, t.Unknown()])),
    EnforceProvidedLabels: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { description: 'The parameters to configure the find matches transform.' },
)

export const TransformParametersSchema = t.Object(
  {
    TransformType: t.Intersect([TransformTypeSchema, t.Unknown()]),
    FindMatchesParameters: t.Optional(t.Intersect([FindMatchesParametersSchema, t.Unknown()])),
  },
  {
    description:
      'The algorithm-specific parameters that are associated with the machine learning transform.',
  },
)

export const MLUserDataEncryptionModeStringSchema = t.UnionEnum(['DISABLED', 'SSE-KMS'], {
  default: undefined,
})

export const MLUserDataEncryptionSchema = t.Object(
  {
    MlUserDataEncryptionMode: t.Intersect([MLUserDataEncryptionModeStringSchema, t.Unknown()]),
    KmsKeyId: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  {
    description:
      'The encryption-at-rest settings of the transform that apply to accessing user data.',
  },
)

export const TransformEncryptionSchema = t.Object(
  {
    MlUserDataEncryption: t.Optional(t.Intersect([MLUserDataEncryptionSchema, t.Unknown()])),
    TaskRunSecurityConfigurationName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The encryption-at-rest settings of the transform that apply to accessing user data. Machine learning transforms can access user data encrypted in Amazon S3 using KMS.</p> <p>Additionally, imported labels and trained transforms can now be encrypted using a customer provided KMS key.</p>',
  },
)

export const CreateMLTransformRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    InputRecordTables: t.Intersect([GlueTablesSchema, t.Unknown()]),
    Parameters: t.Intersect([TransformParametersSchema, t.Unknown()]),
    Role: t.Intersect([RoleStringSchema, t.Unknown()]),
    GlueVersion: t.Optional(t.Intersect([GlueVersionStringSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    WorkerType: t.Optional(t.Intersect([WorkerTypeSchema, t.Unknown()])),
    NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    MaxRetries: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    TransformEncryption: t.Optional(t.Intersect([TransformEncryptionSchema, t.Unknown()])),
  },
  { title: 'CreateMLTransformRequest' },
)

export const CreatePartitionResponseSchema = t.Object({})

export const CreatePartitionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    PartitionInput: t.Intersect([PartitionInputSchema, t.Unknown()]),
  },
  { title: 'CreatePartitionRequest' },
)

export const CreatePartitionIndexResponseSchema = t.Object({})

export const KeyListSchema = t.Array(NameStringSchema, { minItems: 1 })

export const PartitionIndexSchema = t.Object(
  {
    Keys: t.Intersect([KeyListSchema, t.Unknown()]),
    IndexName: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { description: 'A structure for a partition index.' },
)

export const CreatePartitionIndexRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    PartitionIndex: t.Intersect([PartitionIndexSchema, t.Unknown()]),
  },
  { title: 'CreatePartitionIndexRequest' },
)

export const CreateRegistryResponseSchema = t.Object({
  RegistryArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  RegistryName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
})

export const CreateRegistryInputSchema = t.Object(
  {
    RegistryName: t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'CreateRegistryInput' },
)

export const CompatibilitySchema = t.UnionEnum(
  ['NONE', 'DISABLED', 'BACKWARD', 'BACKWARD_ALL', 'FORWARD', 'FORWARD_ALL', 'FULL', 'FULL_ALL'],
  { default: undefined },
)

export const SchemaCheckpointNumberSchema = t.Integer({ minimum: 1, maximum: 100000 })

export const SchemaStatusSchema = t.UnionEnum(['AVAILABLE', 'PENDING', 'DELETING'], {
  default: undefined,
})

export const SchemaVersionStatusSchema = t.UnionEnum(
  ['AVAILABLE', 'PENDING', 'FAILURE', 'DELETING'],
  { default: undefined },
)

export const CreateSchemaResponseSchema = t.Object({
  RegistryName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  RegistryArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  SchemaName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  SchemaArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  DataFormat: t.Optional(t.Intersect([DataFormatSchema, t.Unknown()])),
  Compatibility: t.Optional(t.Intersect([CompatibilitySchema, t.Unknown()])),
  SchemaCheckpoint: t.Optional(t.Intersect([SchemaCheckpointNumberSchema, t.Unknown()])),
  LatestSchemaVersion: t.Optional(t.Intersect([VersionLongNumberSchema, t.Unknown()])),
  NextSchemaVersion: t.Optional(t.Intersect([VersionLongNumberSchema, t.Unknown()])),
  SchemaStatus: t.Optional(t.Intersect([SchemaStatusSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  SchemaVersionId: t.Optional(t.Intersect([SchemaVersionIdStringSchema, t.Unknown()])),
  SchemaVersionStatus: t.Optional(t.Intersect([SchemaVersionStatusSchema, t.Unknown()])),
})

export const RegistryIdSchema = t.Object(
  {
    RegistryName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
    RegistryArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  },
  {
    description:
      'A wrapper structure that may contain the registry name and Amazon Resource Name (ARN).',
  },
)

export const CreateSchemaInputSchema = t.Object(
  {
    RegistryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    SchemaName: t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()]),
    DataFormat: t.Intersect([DataFormatSchema, t.Unknown()]),
    Compatibility: t.Optional(t.Intersect([CompatibilitySchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    SchemaDefinition: t.Optional(t.Intersect([SchemaDefinitionStringSchema, t.Unknown()])),
  },
  { title: 'CreateSchemaInput' },
)

export const PythonScriptSchema = t.String()

export const ScalaCodeSchema = t.String()

export const CreateScriptResponseSchema = t.Object({
  PythonScript: t.Optional(t.Intersect([PythonScriptSchema, t.Unknown()])),
  ScalaCode: t.Optional(t.Intersect([ScalaCodeSchema, t.Unknown()])),
})

export const CodeGenIdentifierSchema = t.String({
  pattern: '[A-Za-z_][A-Za-z0-9_]*',
  minLength: 1,
  maxLength: 255,
})

export const CodeGenNodeTypeSchema = t.String()

export const CodeGenArgNameSchema = t.String()

export const CodeGenArgValueSchema = t.String()

export const CodeGenNodeArgSchema = t.Object(
  {
    Name: t.Intersect([CodeGenArgNameSchema, t.Unknown()]),
    Value: t.Intersect([CodeGenArgValueSchema, t.Unknown()]),
    Param: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'An argument or property of a node.' },
)

export const CodeGenNodeArgsSchema = t.Array(CodeGenNodeArgSchema, { minItems: 0, maxItems: 50 })

export const CodeGenNodeSchema = t.Object(
  {
    Id: t.Intersect([CodeGenIdentifierSchema, t.Unknown()]),
    NodeType: t.Intersect([CodeGenNodeTypeSchema, t.Unknown()]),
    Args: t.Intersect([CodeGenNodeArgsSchema, t.Unknown()]),
    LineNumber: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Represents a node in a directed acyclic graph (DAG)' },
)

export const DagNodesSchema = t.Array(CodeGenNodeSchema)

export const CodeGenEdgeSchema = t.Object(
  {
    Source: t.Intersect([CodeGenIdentifierSchema, t.Unknown()]),
    Target: t.Intersect([CodeGenIdentifierSchema, t.Unknown()]),
    TargetParameter: t.Optional(t.Intersect([CodeGenArgNameSchema, t.Unknown()])),
  },
  { description: 'Represents a directional edge in a directed acyclic graph (DAG).' },
)

export const DagEdgesSchema = t.Array(CodeGenEdgeSchema)

export const LanguageSchema = t.UnionEnum(['PYTHON', 'SCALA'], { default: undefined })

export const CreateScriptRequestSchema = t.Object(
  {
    DagNodes: t.Optional(t.Intersect([DagNodesSchema, t.Unknown()])),
    DagEdges: t.Optional(t.Intersect([DagEdgesSchema, t.Unknown()])),
    Language: t.Optional(t.Intersect([LanguageSchema, t.Unknown()])),
  },
  { title: 'CreateScriptRequest' },
)

export const CreateSecurityConfigurationResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  CreatedTimestamp: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
})

export const S3EncryptionModeSchema = t.UnionEnum(['DISABLED', 'SSE-KMS', 'SSE-S3'], {
  default: undefined,
})

export const KmsKeyArnSchema = t.String({ pattern: 'arn:aws:kms:.*' })

export const S3EncryptionSchema = t.Object(
  {
    S3EncryptionMode: t.Optional(t.Intersect([S3EncryptionModeSchema, t.Unknown()])),
    KmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies how Amazon Simple Storage Service (Amazon S3) data should be encrypted.',
  },
)

export const S3EncryptionListSchema = t.Array(S3EncryptionSchema)

export const CloudWatchEncryptionModeSchema = t.UnionEnum(['DISABLED', 'SSE-KMS'], {
  default: undefined,
})

export const CloudWatchEncryptionSchema = t.Object(
  {
    CloudWatchEncryptionMode: t.Optional(
      t.Intersect([CloudWatchEncryptionModeSchema, t.Unknown()]),
    ),
    KmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
  },
  { description: 'Specifies how Amazon CloudWatch data should be encrypted.' },
)

export const JobBookmarksEncryptionModeSchema = t.UnionEnum(['DISABLED', 'CSE-KMS'], {
  default: undefined,
})

export const JobBookmarksEncryptionSchema = t.Object(
  {
    JobBookmarksEncryptionMode: t.Optional(
      t.Intersect([JobBookmarksEncryptionModeSchema, t.Unknown()]),
    ),
    KmsKeyArn: t.Optional(t.Intersect([KmsKeyArnSchema, t.Unknown()])),
  },
  { description: 'Specifies how job bookmark data should be encrypted.' },
)

export const EncryptionConfigurationSchema = t.Object(
  {
    S3Encryption: t.Optional(t.Intersect([S3EncryptionListSchema, t.Unknown()])),
    CloudWatchEncryption: t.Optional(t.Intersect([CloudWatchEncryptionSchema, t.Unknown()])),
    JobBookmarksEncryption: t.Optional(t.Intersect([JobBookmarksEncryptionSchema, t.Unknown()])),
  },
  { description: 'Specifies an encryption configuration.' },
)

export const CreateSecurityConfigurationRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    EncryptionConfiguration: t.Intersect([EncryptionConfigurationSchema, t.Unknown()]),
  },
  { title: 'CreateSecurityConfigurationRequest' },
)

export const SessionStatusSchema = t.UnionEnum(
  ['PROVISIONING', 'READY', 'FAILED', 'TIMEOUT', 'STOPPING', 'STOPPED'],
  { default: undefined },
)

export const OrchestrationRoleArnSchema = t.String({
  pattern: 'arn:aws[^:]*:iam::[0-9]*:role/.+',
  minLength: 20,
  maxLength: 2048,
})

export const SessionCommandSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    PythonVersion: t.Optional(t.Intersect([PythonVersionStringSchema, t.Unknown()])),
  },
  { description: 'The <code>SessionCommand</code> that runs the job.' },
)

export const OrchestrationArgumentsValueSchema = t.String({ minLength: 0, maxLength: 4096 })

export const OrchestrationArgumentsMapSchema = t.Record(
  t.String(),
  OrchestrationArgumentsValueSchema,
  { minProperties: 0, maxProperties: 75 },
)

export const DoubleValueSchema = t.Number({ format: 'double' })

export const SessionSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    CreatedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([SessionStatusSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([OrchestrationRoleArnSchema, t.Unknown()])),
    Command: t.Optional(t.Intersect([SessionCommandSchema, t.Unknown()])),
    DefaultArguments: t.Optional(t.Intersect([OrchestrationArgumentsMapSchema, t.Unknown()])),
    Connections: t.Optional(t.Intersect([ConnectionsListSchema, t.Unknown()])),
    Progress: t.Optional(t.Intersect([DoubleValueSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    SecurityConfiguration: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    GlueVersion: t.Optional(t.Intersect([GlueVersionStringSchema, t.Unknown()])),
  },
  { description: 'The period in which a remote Spark runtime environment is running.' },
)

export const CreateSessionResponseSchema = t.Object({
  Session: t.Optional(t.Intersect([SessionSchema, t.Unknown()])),
})

export const CreateSessionRequestSchema = t.Object(
  {
    Id: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Role: t.Intersect([OrchestrationRoleArnSchema, t.Unknown()]),
    Command: t.Intersect([SessionCommandSchema, t.Unknown()]),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    IdleTimeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    DefaultArguments: t.Optional(t.Intersect([OrchestrationArgumentsMapSchema, t.Unknown()])),
    Connections: t.Optional(t.Intersect([ConnectionsListSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    WorkerType: t.Optional(t.Intersect([WorkerTypeSchema, t.Unknown()])),
    SecurityConfiguration: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    GlueVersion: t.Optional(t.Intersect([GlueVersionStringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    RequestOrigin: t.Optional(t.Intersect([OrchestrationNameStringSchema, t.Unknown()])),
  },
  { title: 'CreateSessionRequest', description: 'Request to create a new session.' },
)

export const CreateTableResponseSchema = t.Object({})

export const NonNegativeIntegerSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ViewTextStringSchema = t.String({ maxLength: 409600 })

export const TableTypeStringSchema = t.String({ maxLength: 255 })

export const TableIdentifierSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Region: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  { description: 'A structure that describes a target table for resource linking.' },
)

export const TableInputSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    LastAccessTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastAnalyzedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Retention: t.Optional(t.Intersect([NonNegativeIntegerSchema, t.Unknown()])),
    StorageDescriptor: t.Optional(t.Intersect([StorageDescriptorSchema, t.Unknown()])),
    PartitionKeys: t.Optional(t.Intersect([ColumnListSchema, t.Unknown()])),
    ViewOriginalText: t.Optional(t.Intersect([ViewTextStringSchema, t.Unknown()])),
    ViewExpandedText: t.Optional(t.Intersect([ViewTextStringSchema, t.Unknown()])),
    TableType: t.Optional(t.Intersect([TableTypeStringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
    TargetTable: t.Optional(t.Intersect([TableIdentifierSchema, t.Unknown()])),
  },
  { description: 'A structure used to define a table.' },
)

export const PartitionIndexListSchema = t.Array(PartitionIndexSchema, { maxItems: 3 })

export const MetadataOperationSchema = t.Literal('CREATE')

export const IcebergInputSchema = t.Object(
  {
    MetadataOperation: t.Intersect([MetadataOperationSchema, t.Unknown()]),
    Version: t.Optional(t.Intersect([VersionStringSchema, t.Unknown()])),
  },
  {
    description:
      'A structure that defines an Apache Iceberg metadata table to create in the catalog.',
  },
)

export const OpenTableFormatInputSchema = t.Object(
  { IcebergInput: t.Optional(t.Intersect([IcebergInputSchema, t.Unknown()])) },
  { description: 'A structure representing an open format table.' },
)

export const CreateTableRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableInput: t.Intersect([TableInputSchema, t.Unknown()]),
    PartitionIndexes: t.Optional(t.Intersect([PartitionIndexListSchema, t.Unknown()])),
    TransactionId: t.Optional(t.Intersect([TransactionIdStringSchema, t.Unknown()])),
    OpenTableFormatInput: t.Optional(t.Intersect([OpenTableFormatInputSchema, t.Unknown()])),
  },
  { title: 'CreateTableRequest' },
)

export const CreateTriggerResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const CreateTriggerRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    WorkflowName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Type: t.Intersect([TriggerTypeSchema, t.Unknown()]),
    Schedule: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Predicate: t.Optional(t.Intersect([PredicateSchema, t.Unknown()])),
    Actions: t.Intersect([ActionListSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    StartOnCreation: t.Optional(t.Intersect([BooleanValueSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    EventBatchingCondition: t.Optional(t.Intersect([EventBatchingConditionSchema, t.Unknown()])),
  },
  { title: 'CreateTriggerRequest' },
)

export const CreateUserDefinedFunctionResponseSchema = t.Object({})

export const PrincipalTypeSchema = t.UnionEnum(['USER', 'ROLE', 'GROUP'], { default: undefined })

export const ResourceTypeSchema = t.UnionEnum(['JAR', 'FILE', 'ARCHIVE'], { default: undefined })

export const ResourceUriSchema = t.Object(
  {
    ResourceType: t.Optional(t.Intersect([ResourceTypeSchema, t.Unknown()])),
    Uri: t.Optional(t.Intersect([URISchema, t.Unknown()])),
  },
  { description: 'The URIs for function resources.' },
)

export const ResourceUriListSchema = t.Array(ResourceUriSchema, { minItems: 0, maxItems: 1000 })

export const UserDefinedFunctionInputSchema = t.Object(
  {
    FunctionName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    ClassName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    OwnerName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    OwnerType: t.Optional(t.Intersect([PrincipalTypeSchema, t.Unknown()])),
    ResourceUris: t.Optional(t.Intersect([ResourceUriListSchema, t.Unknown()])),
  },
  { description: 'A structure used to create or update a user-defined function.' },
)

export const CreateUserDefinedFunctionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    FunctionInput: t.Intersect([UserDefinedFunctionInputSchema, t.Unknown()]),
  },
  { title: 'CreateUserDefinedFunctionRequest' },
)

export const CreateWorkflowResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const CreateWorkflowRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DefaultRunProperties: t.Optional(t.Intersect([WorkflowRunPropertiesSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    MaxConcurrentRuns: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  },
  { title: 'CreateWorkflowRequest' },
)

export const DeleteBlueprintResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const DeleteBlueprintRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'DeleteBlueprintRequest' },
)

export const DeleteClassifierResponseSchema = t.Object({})

export const DeleteClassifierRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'DeleteClassifierRequest' },
)

export const DeleteColumnStatisticsForPartitionResponseSchema = t.Object({})

export const DeleteColumnStatisticsForPartitionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    PartitionValues: t.Intersect([ValueStringListSchema, t.Unknown()]),
    ColumnName: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { title: 'DeleteColumnStatisticsForPartitionRequest' },
)

export const DeleteColumnStatisticsForTableResponseSchema = t.Object({})

export const DeleteColumnStatisticsForTableRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    ColumnName: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { title: 'DeleteColumnStatisticsForTableRequest' },
)

export const DeleteConnectionResponseSchema = t.Object({})

export const DeleteConnectionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    ConnectionName: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { title: 'DeleteConnectionRequest' },
)

export const DeleteCrawlerResponseSchema = t.Object({})

export const DeleteCrawlerRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'DeleteCrawlerRequest' },
)

export const CrawlerRunningExceptionSchema = t.Unknown()

export const SchedulerTransitioningExceptionSchema = t.Unknown()

export const DeleteCustomEntityTypeResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const DeleteCustomEntityTypeRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'DeleteCustomEntityTypeRequest' },
)

export const DeleteDataQualityRulesetResponseSchema = t.Object({})

export const DeleteDataQualityRulesetRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'DeleteDataQualityRulesetRequest' },
)

export const DeleteDatabaseResponseSchema = t.Object({})

export const DeleteDatabaseRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { title: 'DeleteDatabaseRequest' },
)

export const DeleteDevEndpointResponseSchema = t.Object({})

export const DeleteDevEndpointRequestSchema = t.Object(
  { EndpointName: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DeleteDevEndpointRequest' },
)

export const DeleteJobResponseSchema = t.Object({
  JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const DeleteJobRequestSchema = t.Object(
  { JobName: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'DeleteJobRequest' },
)

export const DeleteMLTransformResponseSchema = t.Object({
  TransformId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
})

export const DeleteMLTransformRequestSchema = t.Object(
  { TransformId: t.Intersect([HashStringSchema, t.Unknown()]) },
  { title: 'DeleteMLTransformRequest' },
)

export const DeletePartitionResponseSchema = t.Object({})

export const DeletePartitionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    PartitionValues: t.Intersect([ValueStringListSchema, t.Unknown()]),
  },
  { title: 'DeletePartitionRequest' },
)

export const DeletePartitionIndexResponseSchema = t.Object({})

export const DeletePartitionIndexRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    IndexName: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { title: 'DeletePartitionIndexRequest' },
)

export const ConflictExceptionSchema = t.Unknown()

export const RegistryStatusSchema = t.UnionEnum(['AVAILABLE', 'DELETING'], { default: undefined })

export const DeleteRegistryResponseSchema = t.Object({
  RegistryName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  RegistryArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([RegistryStatusSchema, t.Unknown()])),
})

export const DeleteRegistryInputSchema = t.Object(
  { RegistryId: t.Intersect([RegistryIdSchema, t.Unknown()]) },
  { title: 'DeleteRegistryInput' },
)

export const DeleteResourcePolicyResponseSchema = t.Object({})

export const DeleteResourcePolicyRequestSchema = t.Object(
  {
    PolicyHashCondition: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    ResourceArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  },
  { title: 'DeleteResourcePolicyRequest' },
)

export const ConditionCheckFailureExceptionSchema = t.Unknown()

export const DeleteSchemaResponseSchema = t.Object({
  SchemaArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  SchemaName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([SchemaStatusSchema, t.Unknown()])),
})

export const DeleteSchemaInputSchema = t.Object(
  { SchemaId: t.Intersect([SchemaIdSchema, t.Unknown()]) },
  { title: 'DeleteSchemaInput' },
)

export const ErrorCodeStringSchema = t.String()

export const ErrorMessageStringSchema = t.String()

export const ErrorDetailsSchema = t.Object(
  {
    ErrorCode: t.Optional(t.Intersect([ErrorCodeStringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([ErrorMessageStringSchema, t.Unknown()])),
  },
  { description: 'An object containing error details.' },
)

export const SchemaVersionErrorItemSchema = t.Object(
  {
    VersionNumber: t.Optional(t.Intersect([VersionLongNumberSchema, t.Unknown()])),
    ErrorDetails: t.Optional(t.Intersect([ErrorDetailsSchema, t.Unknown()])),
  },
  {
    description: 'An object that contains the error details for an operation on a schema version.',
  },
)

export const SchemaVersionErrorListSchema = t.Array(SchemaVersionErrorItemSchema)

export const DeleteSchemaVersionsResponseSchema = t.Object({
  SchemaVersionErrors: t.Optional(t.Intersect([SchemaVersionErrorListSchema, t.Unknown()])),
})

export const VersionsStringSchema = t.String({
  pattern: '[1-9][0-9]*|[1-9][0-9]*-[1-9][0-9]*',
  minLength: 1,
  maxLength: 100000,
})

export const DeleteSchemaVersionsInputSchema = t.Object(
  {
    SchemaId: t.Intersect([SchemaIdSchema, t.Unknown()]),
    Versions: t.Intersect([VersionsStringSchema, t.Unknown()]),
  },
  { title: 'DeleteSchemaVersionsInput' },
)

export const DeleteSecurityConfigurationResponseSchema = t.Object({})

export const DeleteSecurityConfigurationRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'DeleteSecurityConfigurationRequest' },
)

export const DeleteSessionResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const DeleteSessionRequestSchema = t.Object(
  {
    Id: t.Intersect([NameStringSchema, t.Unknown()]),
    RequestOrigin: t.Optional(t.Intersect([OrchestrationNameStringSchema, t.Unknown()])),
  },
  { title: 'DeleteSessionRequest' },
)

export const DeleteTableResponseSchema = t.Object({})

export const DeleteTableRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    TransactionId: t.Optional(t.Intersect([TransactionIdStringSchema, t.Unknown()])),
  },
  { title: 'DeleteTableRequest' },
)

export const DeleteTableVersionResponseSchema = t.Object({})

export const DeleteTableVersionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    VersionId: t.Intersect([VersionStringSchema, t.Unknown()]),
  },
  { title: 'DeleteTableVersionRequest' },
)

export const DeleteTriggerResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const DeleteTriggerRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'DeleteTriggerRequest' },
)

export const DeleteUserDefinedFunctionResponseSchema = t.Object({})

export const DeleteUserDefinedFunctionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    FunctionName: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { title: 'DeleteUserDefinedFunctionRequest' },
)

export const DeleteWorkflowResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const DeleteWorkflowRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'DeleteWorkflowRequest' },
)

export const GetBlueprintResponseSchema = t.Object({
  Blueprint: t.Optional(t.Intersect([BlueprintSchema, t.Unknown()])),
})

export const GetBlueprintRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    IncludeBlueprint: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    IncludeParameterSpec: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'GetBlueprintRequest' },
)

export const BlueprintRunStateSchema = t.UnionEnum(
  ['RUNNING', 'SUCCEEDED', 'FAILED', 'ROLLING_BACK'],
  { default: undefined },
)

export const MessageStringSchema = t.String()

export const BlueprintParametersSchema = t.String({ minLength: 1, maxLength: 131072 })

export const OrchestrationIAMRoleArnSchema = t.String({
  pattern: 'arn:aws[^:]*:iam::[0-9]*:role/.+',
  minLength: 1,
  maxLength: 1024,
})

export const BlueprintRunSchema = t.Object(
  {
    BlueprintName: t.Optional(t.Intersect([OrchestrationNameStringSchema, t.Unknown()])),
    RunId: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
    WorkflowName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([BlueprintRunStateSchema, t.Unknown()])),
    StartedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    CompletedOn: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([MessageStringSchema, t.Unknown()])),
    RollbackErrorMessage: t.Optional(t.Intersect([MessageStringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([BlueprintParametersSchema, t.Unknown()])),
    RoleArn: t.Optional(t.Intersect([OrchestrationIAMRoleArnSchema, t.Unknown()])),
  },
  { description: 'The details of a blueprint run.' },
)

export const GetBlueprintRunResponseSchema = t.Object({
  BlueprintRun: t.Optional(t.Intersect([BlueprintRunSchema, t.Unknown()])),
})

export const GetBlueprintRunRequestSchema = t.Object(
  {
    BlueprintName: t.Intersect([OrchestrationNameStringSchema, t.Unknown()]),
    RunId: t.Intersect([IdStringSchema, t.Unknown()]),
  },
  { title: 'GetBlueprintRunRequest' },
)

export const BlueprintRunsSchema = t.Array(BlueprintRunSchema)

export const GetBlueprintRunsResponseSchema = t.Object({
  BlueprintRuns: t.Optional(t.Intersect([BlueprintRunsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const PageSizeSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const GetBlueprintRunsRequestSchema = t.Object(
  {
    BlueprintName: t.Intersect([NameStringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'GetBlueprintRunsRequest' },
)

export const CatalogImportStatusSchema = t.Object(
  {
    ImportCompleted: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ImportTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ImportedBy: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  { description: 'A structure containing migration status information.' },
)

export const GetCatalogImportStatusResponseSchema = t.Object({
  ImportStatus: t.Optional(t.Intersect([CatalogImportStatusSchema, t.Unknown()])),
})

export const GetCatalogImportStatusRequestSchema = t.Object(
  { CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])) },
  { title: 'GetCatalogImportStatusRequest' },
)

export const GrokClassifierSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Classification: t.Intersect([ClassificationSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([VersionIdSchema, t.Unknown()])),
    GrokPattern: t.Intersect([GrokPatternSchema, t.Unknown()]),
    CustomPatterns: t.Optional(t.Intersect([CustomPatternsSchema, t.Unknown()])),
  },
  { description: 'A classifier that uses <code>grok</code> patterns.' },
)

export const XMLClassifierSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Classification: t.Intersect([ClassificationSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([VersionIdSchema, t.Unknown()])),
    RowTag: t.Optional(t.Intersect([RowTagSchema, t.Unknown()])),
  },
  { description: 'A classifier for <code>XML</code> content.' },
)

export const JsonClassifierSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([VersionIdSchema, t.Unknown()])),
    JsonPath: t.Intersect([JsonPathSchema, t.Unknown()]),
  },
  { description: 'A classifier for <code>JSON</code> content.' },
)

export const CsvClassifierSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdated: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([VersionIdSchema, t.Unknown()])),
    Delimiter: t.Optional(t.Intersect([CsvColumnDelimiterSchema, t.Unknown()])),
    QuoteSymbol: t.Optional(t.Intersect([CsvQuoteSymbolSchema, t.Unknown()])),
    ContainsHeader: t.Optional(t.Intersect([CsvHeaderOptionSchema, t.Unknown()])),
    Header: t.Optional(t.Intersect([CsvHeaderSchema, t.Unknown()])),
    DisableValueTrimming: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    AllowSingleColumn: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    CustomDatatypeConfigured: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    CustomDatatypes: t.Optional(t.Intersect([CustomDatatypesSchema, t.Unknown()])),
  },
  { description: 'A classifier for custom <code>CSV</code> content.' },
)

export const ClassifierSchema = t.Object(
  {
    GrokClassifier: t.Optional(t.Intersect([GrokClassifierSchema, t.Unknown()])),
    XMLClassifier: t.Optional(t.Intersect([XMLClassifierSchema, t.Unknown()])),
    JsonClassifier: t.Optional(t.Intersect([JsonClassifierSchema, t.Unknown()])),
    CsvClassifier: t.Optional(t.Intersect([CsvClassifierSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Classifiers are triggered during a crawl task. A classifier checks whether a given file is in a format it can handle. If it is, the classifier creates a schema in the form of a <code>StructType</code> object that matches that data format.</p> <p>You can use the standard classifiers that Glue provides, or you can write your own classifiers to best categorize your data sources and specify the appropriate schemas to use for them. A classifier can be a <code>grok</code> classifier, an <code>XML</code> classifier, a <code>JSON</code> classifier, or a custom <code>CSV</code> classifier, as specified in one of the fields in the <code>Classifier</code> object.</p>',
  },
)

export const GetClassifierResponseSchema = t.Object({
  Classifier: t.Optional(t.Intersect([ClassifierSchema, t.Unknown()])),
})

export const GetClassifierRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'GetClassifierRequest' },
)

export const ClassifierListSchema = t.Array(ClassifierSchema)

export const TokenSchema = t.String()

export const GetClassifiersResponseSchema = t.Object({
  Classifiers: t.Optional(t.Intersect([ClassifierListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const GetClassifiersRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'GetClassifiersRequest' },
)

export const TypeStringSchema = t.String({ minLength: 0, maxLength: 20000 })

export const ColumnStatisticsTypeSchema = t.UnionEnum(
  ['BOOLEAN', 'DATE', 'DECIMAL', 'DOUBLE', 'LONG', 'STRING', 'BINARY'],
  { default: undefined },
)

export const NonNegativeLongSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const BooleanColumnStatisticsDataSchema = t.Object(
  {
    NumberOfTrues: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
    NumberOfFalses: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
    NumberOfNulls: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
  },
  { description: 'Defines column statistics supported for Boolean data columns.' },
)

export const DateColumnStatisticsDataSchema = t.Object(
  {
    MinimumValue: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    MaximumValue: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    NumberOfNulls: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
    NumberOfDistinctValues: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
  },
  { description: 'Defines column statistics supported for timestamp data columns.' },
)

export const BlobSchema = t.String()

export const DecimalNumberSchema = t.Object(
  {
    UnscaledValue: t.Intersect([BlobSchema, t.Unknown()]),
    Scale: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  { description: 'Contains a numeric value in decimal format.' },
)

export const DecimalColumnStatisticsDataSchema = t.Object(
  {
    MinimumValue: t.Optional(t.Intersect([DecimalNumberSchema, t.Unknown()])),
    MaximumValue: t.Optional(t.Intersect([DecimalNumberSchema, t.Unknown()])),
    NumberOfNulls: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
    NumberOfDistinctValues: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
  },
  { description: 'Defines column statistics supported for fixed-point number data columns.' },
)

export const DoubleSchema = t.Number({ format: 'double' })

export const DoubleColumnStatisticsDataSchema = t.Object(
  {
    MinimumValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    MaximumValue: t.Optional(t.Intersect([DoubleSchema, t.Unknown()])),
    NumberOfNulls: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
    NumberOfDistinctValues: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
  },
  { description: 'Defines column statistics supported for floating-point number data columns.' },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const LongColumnStatisticsDataSchema = t.Object(
  {
    MinimumValue: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    MaximumValue: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    NumberOfNulls: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
    NumberOfDistinctValues: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
  },
  { description: 'Defines column statistics supported for integer data columns.' },
)

export const NonNegativeDoubleSchema = t.Number({ format: 'double', minimum: 0 })

export const StringColumnStatisticsDataSchema = t.Object(
  {
    MaximumLength: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
    AverageLength: t.Intersect([NonNegativeDoubleSchema, t.Unknown()]),
    NumberOfNulls: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
    NumberOfDistinctValues: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
  },
  { description: 'Defines column statistics supported for character sequence data values.' },
)

export const BinaryColumnStatisticsDataSchema = t.Object(
  {
    MaximumLength: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
    AverageLength: t.Intersect([NonNegativeDoubleSchema, t.Unknown()]),
    NumberOfNulls: t.Intersect([NonNegativeLongSchema, t.Unknown()]),
  },
  { description: 'Defines column statistics supported for bit sequence data values.' },
)

export const ColumnStatisticsDataSchema = t.Object(
  {
    Type: t.Intersect([ColumnStatisticsTypeSchema, t.Unknown()]),
    BooleanColumnStatisticsData: t.Optional(
      t.Intersect([BooleanColumnStatisticsDataSchema, t.Unknown()]),
    ),
    DateColumnStatisticsData: t.Optional(
      t.Intersect([DateColumnStatisticsDataSchema, t.Unknown()]),
    ),
    DecimalColumnStatisticsData: t.Optional(
      t.Intersect([DecimalColumnStatisticsDataSchema, t.Unknown()]),
    ),
    DoubleColumnStatisticsData: t.Optional(
      t.Intersect([DoubleColumnStatisticsDataSchema, t.Unknown()]),
    ),
    LongColumnStatisticsData: t.Optional(
      t.Intersect([LongColumnStatisticsDataSchema, t.Unknown()]),
    ),
    StringColumnStatisticsData: t.Optional(
      t.Intersect([StringColumnStatisticsDataSchema, t.Unknown()]),
    ),
    BinaryColumnStatisticsData: t.Optional(
      t.Intersect([BinaryColumnStatisticsDataSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Contains the individual types of column statistics data. Only one data object should be set and indicated by the <code>Type</code> attribute.',
  },
)

export const ColumnStatisticsSchema = t.Object(
  {
    ColumnName: t.Intersect([NameStringSchema, t.Unknown()]),
    ColumnType: t.Intersect([TypeStringSchema, t.Unknown()]),
    AnalyzedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    StatisticsData: t.Intersect([ColumnStatisticsDataSchema, t.Unknown()]),
  },
  { description: 'Represents the generated column-level statistics for a table or partition.' },
)

export const ColumnStatisticsListSchema = t.Array(ColumnStatisticsSchema)

export const ColumnErrorSchema = t.Object(
  {
    ColumnName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([ErrorDetailSchema, t.Unknown()])),
  },
  { description: 'Encapsulates a column name that failed and the reason for failure.' },
)

export const ColumnErrorsSchema = t.Array(ColumnErrorSchema)

export const GetColumnStatisticsForPartitionResponseSchema = t.Object({
  ColumnStatisticsList: t.Optional(t.Intersect([ColumnStatisticsListSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([ColumnErrorsSchema, t.Unknown()])),
})

export const GetColumnNamesListSchema = t.Array(NameStringSchema, { minItems: 0, maxItems: 100 })

export const GetColumnStatisticsForPartitionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    PartitionValues: t.Intersect([ValueStringListSchema, t.Unknown()]),
    ColumnNames: t.Intersect([GetColumnNamesListSchema, t.Unknown()]),
  },
  { title: 'GetColumnStatisticsForPartitionRequest' },
)

export const GetColumnStatisticsForTableResponseSchema = t.Object({
  ColumnStatisticsList: t.Optional(t.Intersect([ColumnStatisticsListSchema, t.Unknown()])),
  Errors: t.Optional(t.Intersect([ColumnErrorsSchema, t.Unknown()])),
})

export const GetColumnStatisticsForTableRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    ColumnNames: t.Intersect([GetColumnNamesListSchema, t.Unknown()]),
  },
  { title: 'GetColumnStatisticsForTableRequest' },
)

export const ConnectionSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    ConnectionType: t.Optional(t.Intersect([ConnectionTypeSchema, t.Unknown()])),
    MatchCriteria: t.Optional(t.Intersect([MatchCriteriaSchema, t.Unknown()])),
    ConnectionProperties: t.Optional(t.Intersect([ConnectionPropertiesSchema, t.Unknown()])),
    PhysicalConnectionRequirements: t.Optional(
      t.Intersect([PhysicalConnectionRequirementsSchema, t.Unknown()]),
    ),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedBy: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  { description: 'Defines a connection to a data source.' },
)

export const GetConnectionResponseSchema = t.Object({
  Connection: t.Optional(t.Intersect([ConnectionSchema, t.Unknown()])),
})

export const GetConnectionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    HidePassword: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'GetConnectionRequest' },
)

export const ConnectionListSchema = t.Array(ConnectionSchema)

export const GetConnectionsResponseSchema = t.Object({
  ConnectionList: t.Optional(t.Intersect([ConnectionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const GetConnectionsFilterSchema = t.Object(
  {
    MatchCriteria: t.Optional(t.Intersect([MatchCriteriaSchema, t.Unknown()])),
    ConnectionType: t.Optional(t.Intersect([ConnectionTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Filters the connection definitions that are returned by the <code>GetConnections</code> API operation.',
  },
)

export const GetConnectionsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([GetConnectionsFilterSchema, t.Unknown()])),
    HidePassword: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'GetConnectionsRequest' },
)

export const GetCrawlerResponseSchema = t.Object({
  Crawler: t.Optional(t.Intersect([CrawlerSchema, t.Unknown()])),
})

export const GetCrawlerRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'GetCrawlerRequest' },
)

export const CrawlerMetricsSchema = t.Object(
  {
    CrawlerName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    TimeLeftSeconds: t.Optional(t.Intersect([NonNegativeDoubleSchema, t.Unknown()])),
    StillEstimating: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LastRuntimeSeconds: t.Optional(t.Intersect([NonNegativeDoubleSchema, t.Unknown()])),
    MedianRuntimeSeconds: t.Optional(t.Intersect([NonNegativeDoubleSchema, t.Unknown()])),
    TablesCreated: t.Optional(t.Intersect([NonNegativeIntegerSchema, t.Unknown()])),
    TablesUpdated: t.Optional(t.Intersect([NonNegativeIntegerSchema, t.Unknown()])),
    TablesDeleted: t.Optional(t.Intersect([NonNegativeIntegerSchema, t.Unknown()])),
  },
  { description: 'Metrics for a specified crawler.' },
)

export const CrawlerMetricsListSchema = t.Array(CrawlerMetricsSchema)

export const GetCrawlerMetricsResponseSchema = t.Object({
  CrawlerMetricsList: t.Optional(t.Intersect([CrawlerMetricsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const GetCrawlerMetricsRequestSchema = t.Object(
  {
    CrawlerNameList: t.Optional(t.Intersect([CrawlerNameListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'GetCrawlerMetricsRequest' },
)

export const GetCrawlersResponseSchema = t.Object({
  Crawlers: t.Optional(t.Intersect([CrawlerListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const GetCrawlersRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'GetCrawlersRequest' },
)

export const GetCustomEntityTypeResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  RegexString: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  ContextWords: t.Optional(t.Intersect([ContextWordsSchema, t.Unknown()])),
})

export const GetCustomEntityTypeRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'GetCustomEntityTypeRequest' },
)

export const CatalogEncryptionModeSchema = t.UnionEnum(['DISABLED', 'SSE-KMS'], {
  default: undefined,
})

export const EncryptionAtRestSchema = t.Object(
  {
    CatalogEncryptionMode: t.Intersect([CatalogEncryptionModeSchema, t.Unknown()]),
    SseAwsKmsKeyId: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  { description: 'Specifies the encryption-at-rest configuration for the Data Catalog.' },
)

export const ConnectionPasswordEncryptionSchema = t.Object(
  {
    ReturnConnectionPasswordEncrypted: t.Intersect([BooleanSchema, t.Unknown()]),
    AwsKmsKeyId: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The data structure used by the Data Catalog to encrypt the password as part of <code>CreateConnection</code> or <code>UpdateConnection</code> and store it in the <code>ENCRYPTED_PASSWORD</code> field in the connection properties. You can enable catalog encryption or only password encryption.</p> <p>When a <code>CreationConnection</code> request arrives containing a password, the Data Catalog first encrypts the password using your KMS key. It then encrypts the whole connection object again if catalog encryption is also enabled.</p> <p>This encryption requires that you set KMS key permissions to enable or restrict access on the password key according to your security requirements. For example, you might want only administrators to have decrypt permission on the password key.</p>',
  },
)

export const DataCatalogEncryptionSettingsSchema = t.Object(
  {
    EncryptionAtRest: t.Optional(t.Intersect([EncryptionAtRestSchema, t.Unknown()])),
    ConnectionPasswordEncryption: t.Optional(
      t.Intersect([ConnectionPasswordEncryptionSchema, t.Unknown()]),
    ),
  },
  { description: 'Contains configuration information for maintaining Data Catalog security.' },
)

export const GetDataCatalogEncryptionSettingsResponseSchema = t.Object({
  DataCatalogEncryptionSettings: t.Optional(
    t.Intersect([DataCatalogEncryptionSettingsSchema, t.Unknown()]),
  ),
})

export const GetDataCatalogEncryptionSettingsRequestSchema = t.Object(
  { CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])) },
  { title: 'GetDataCatalogEncryptionSettingsRequest' },
)

export const GetDataQualityResultResponseSchema = t.Object({
  ResultId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
  Score: t.Optional(t.Intersect([GenericBoundedDoubleSchema, t.Unknown()])),
  DataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
  RulesetName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  EvaluationContext: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  StartedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CompletedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  JobRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
  RulesetEvaluationRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
  RuleResults: t.Optional(t.Intersect([DataQualityRuleResultsSchema, t.Unknown()])),
})

export const GetDataQualityResultRequestSchema = t.Object(
  { ResultId: t.Intersect([HashStringSchema, t.Unknown()]) },
  { title: 'GetDataQualityResultRequest' },
)

export const GetDataQualityRuleRecommendationRunResponseSchema = t.Object({
  RunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
  DataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
  Role: t.Optional(t.Intersect([RoleStringSchema, t.Unknown()])),
  NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([TaskStatusTypeSchema, t.Unknown()])),
  ErrorString: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  StartedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CompletedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ExecutionTime: t.Optional(t.Intersect([ExecutionTimeSchema, t.Unknown()])),
  RecommendedRuleset: t.Optional(t.Intersect([DataQualityRulesetStringSchema, t.Unknown()])),
  CreatedRulesetName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const GetDataQualityRuleRecommendationRunRequestSchema = t.Object(
  { RunId: t.Intersect([HashStringSchema, t.Unknown()]) },
  { title: 'GetDataQualityRuleRecommendationRunRequest' },
)

export const GetDataQualityRulesetResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  Ruleset: t.Optional(t.Intersect([DataQualityRulesetStringSchema, t.Unknown()])),
  TargetTable: t.Optional(t.Intersect([DataQualityTargetTableSchema, t.Unknown()])),
  CreatedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  RecommendationRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
})

export const GetDataQualityRulesetRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'GetDataQualityRulesetRequest' },
)

export const DataQualityEvaluationRunAdditionalRunOptionsSchema = t.Object(
  {
    CloudWatchMetricsEnabled: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    ResultsS3Prefix: t.Optional(t.Intersect([UriStringSchema, t.Unknown()])),
  },
  { description: 'Additional run options you can specify for an evaluation run.' },
)

export const RulesetNamesSchema = t.Array(NameStringSchema, { minItems: 1, maxItems: 10 })

export const DataQualityResultIdListSchema = t.Array(HashStringSchema, {
  minItems: 1,
  maxItems: 10,
})

export const DataSourceMapSchema = t.Record(t.String(), DataSourceSchema)

export const GetDataQualityRulesetEvaluationRunResponseSchema = t.Object({
  RunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
  DataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
  Role: t.Optional(t.Intersect([RoleStringSchema, t.Unknown()])),
  NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
  AdditionalRunOptions: t.Optional(
    t.Intersect([DataQualityEvaluationRunAdditionalRunOptionsSchema, t.Unknown()]),
  ),
  Status: t.Optional(t.Intersect([TaskStatusTypeSchema, t.Unknown()])),
  ErrorString: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  StartedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CompletedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ExecutionTime: t.Optional(t.Intersect([ExecutionTimeSchema, t.Unknown()])),
  RulesetNames: t.Optional(t.Intersect([RulesetNamesSchema, t.Unknown()])),
  ResultIds: t.Optional(t.Intersect([DataQualityResultIdListSchema, t.Unknown()])),
  AdditionalDataSources: t.Optional(t.Intersect([DataSourceMapSchema, t.Unknown()])),
})

export const GetDataQualityRulesetEvaluationRunRequestSchema = t.Object(
  { RunId: t.Intersect([HashStringSchema, t.Unknown()]) },
  { title: 'GetDataQualityRulesetEvaluationRunRequest' },
)

export const DatabaseSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    LocationUri: t.Optional(t.Intersect([URISchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreateTableDefaultPermissions: t.Optional(
      t.Intersect([PrincipalPermissionsListSchema, t.Unknown()]),
    ),
    TargetDatabase: t.Optional(t.Intersect([DatabaseIdentifierSchema, t.Unknown()])),
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    FederatedDatabase: t.Optional(t.Intersect([FederatedDatabaseSchema, t.Unknown()])),
  },
  {
    description:
      'The <code>Database</code> object represents a logical grouping of tables that might reside in a Hive metastore or an RDBMS.',
  },
)

export const GetDatabaseResponseSchema = t.Object({
  Database: t.Optional(t.Intersect([DatabaseSchema, t.Unknown()])),
})

export const GetDatabaseRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { title: 'GetDatabaseRequest' },
)

export const DatabaseListSchema = t.Array(DatabaseSchema)

export const GetDatabasesResponseSchema = t.Object({
  DatabaseList: t.Intersect([DatabaseListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const CatalogGetterPageSizeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ResourceShareTypeSchema = t.UnionEnum(['FOREIGN', 'ALL', 'FEDERATED'], {
  default: undefined,
})

export const GetDatabasesRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([CatalogGetterPageSizeSchema, t.Unknown()])),
    ResourceShareType: t.Optional(t.Intersect([ResourceShareTypeSchema, t.Unknown()])),
  },
  { title: 'GetDatabasesRequest' },
)

export const GetDataflowGraphResponseSchema = t.Object({
  DagNodes: t.Optional(t.Intersect([DagNodesSchema, t.Unknown()])),
  DagEdges: t.Optional(t.Intersect([DagEdgesSchema, t.Unknown()])),
})

export const GetDataflowGraphRequestSchema = t.Object(
  { PythonScript: t.Optional(t.Intersect([PythonScriptSchema, t.Unknown()])) },
  { title: 'GetDataflowGraphRequest' },
)

export const GetDevEndpointResponseSchema = t.Object({
  DevEndpoint: t.Optional(t.Intersect([DevEndpointSchema, t.Unknown()])),
})

export const GetDevEndpointRequestSchema = t.Object(
  { EndpointName: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'GetDevEndpointRequest' },
)

export const GetDevEndpointsResponseSchema = t.Object({
  DevEndpoints: t.Optional(t.Intersect([DevEndpointListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const GetDevEndpointsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'GetDevEndpointsRequest' },
)

export const GetJobResponseSchema = t.Object({
  Job: t.Optional(t.Intersect([JobSchema, t.Unknown()])),
})

export const GetJobRequestSchema = t.Object(
  { JobName: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'GetJobRequest' },
)

export const JobNameSchema = t.String()

export const RunIdSchema = t.String()

export const JsonValueSchema = t.String()

export const JobBookmarkEntrySchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([JobNameSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    Run: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    Attempt: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    PreviousRunId: t.Optional(t.Intersect([RunIdSchema, t.Unknown()])),
    RunId: t.Optional(t.Intersect([RunIdSchema, t.Unknown()])),
    JobBookmark: t.Optional(t.Intersect([JsonValueSchema, t.Unknown()])),
  },
  { description: 'Defines a point that a job can resume processing.' },
)

export const GetJobBookmarkResponseSchema = t.Object({
  JobBookmarkEntry: t.Optional(t.Intersect([JobBookmarkEntrySchema, t.Unknown()])),
})

export const GetJobBookmarkRequestSchema = t.Object(
  {
    JobName: t.Intersect([JobNameSchema, t.Unknown()]),
    RunId: t.Optional(t.Intersect([RunIdSchema, t.Unknown()])),
  },
  { title: 'GetJobBookmarkRequest' },
)

export const GetJobRunResponseSchema = t.Object({
  JobRun: t.Optional(t.Intersect([JobRunSchema, t.Unknown()])),
})

export const GetJobRunRequestSchema = t.Object(
  {
    JobName: t.Intersect([NameStringSchema, t.Unknown()]),
    RunId: t.Intersect([IdStringSchema, t.Unknown()]),
    PredecessorsIncluded: t.Optional(t.Intersect([BooleanValueSchema, t.Unknown()])),
  },
  { title: 'GetJobRunRequest' },
)

export const GetJobRunsResponseSchema = t.Object({
  JobRuns: t.Optional(t.Intersect([JobRunListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const GetJobRunsRequestSchema = t.Object(
  {
    JobName: t.Intersect([NameStringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'GetJobRunsRequest' },
)

export const GetJobsResponseSchema = t.Object({
  Jobs: t.Optional(t.Intersect([JobListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const GetJobsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'GetJobsRequest' },
)

export const TaskTypeSchema = t.UnionEnum(
  ['EVALUATION', 'LABELING_SET_GENERATION', 'IMPORT_LABELS', 'EXPORT_LABELS', 'FIND_MATCHES'],
  { default: undefined },
)

export const ReplaceBooleanSchema = t.Boolean()

export const ImportLabelsTaskRunPropertiesSchema = t.Object(
  {
    InputS3Path: t.Optional(t.Intersect([UriStringSchema, t.Unknown()])),
    Replace: t.Optional(t.Intersect([ReplaceBooleanSchema, t.Unknown()])),
  },
  { description: 'Specifies configuration properties for an importing labels task run.' },
)

export const ExportLabelsTaskRunPropertiesSchema = t.Object(
  { OutputS3Path: t.Optional(t.Intersect([UriStringSchema, t.Unknown()])) },
  { description: 'Specifies configuration properties for an exporting labels task run.' },
)

export const LabelingSetGenerationTaskRunPropertiesSchema = t.Object(
  { OutputS3Path: t.Optional(t.Intersect([UriStringSchema, t.Unknown()])) },
  { description: 'Specifies configuration properties for a labeling set generation task run.' },
)

export const FindMatchesTaskRunPropertiesSchema = t.Object(
  {
    JobId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    JobRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
  },
  { description: 'Specifies configuration properties for a Find Matches task run.' },
)

export const TaskRunPropertiesSchema = t.Object(
  {
    TaskType: t.Optional(t.Intersect([TaskTypeSchema, t.Unknown()])),
    ImportLabelsTaskRunProperties: t.Optional(
      t.Intersect([ImportLabelsTaskRunPropertiesSchema, t.Unknown()]),
    ),
    ExportLabelsTaskRunProperties: t.Optional(
      t.Intersect([ExportLabelsTaskRunPropertiesSchema, t.Unknown()]),
    ),
    LabelingSetGenerationTaskRunProperties: t.Optional(
      t.Intersect([LabelingSetGenerationTaskRunPropertiesSchema, t.Unknown()]),
    ),
    FindMatchesTaskRunProperties: t.Optional(
      t.Intersect([FindMatchesTaskRunPropertiesSchema, t.Unknown()]),
    ),
  },
  { description: 'The configuration properties for the task run.' },
)

export const GetMLTaskRunResponseSchema = t.Object({
  TransformId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
  TaskRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([TaskStatusTypeSchema, t.Unknown()])),
  LogGroupName: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  Properties: t.Optional(t.Intersect([TaskRunPropertiesSchema, t.Unknown()])),
  ErrorString: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  StartedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  CompletedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  ExecutionTime: t.Optional(t.Intersect([ExecutionTimeSchema, t.Unknown()])),
})

export const GetMLTaskRunRequestSchema = t.Object(
  {
    TransformId: t.Intersect([HashStringSchema, t.Unknown()]),
    TaskRunId: t.Intersect([HashStringSchema, t.Unknown()]),
  },
  { title: 'GetMLTaskRunRequest' },
)

export const TaskRunSchema = t.Object(
  {
    TransformId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    TaskRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TaskStatusTypeSchema, t.Unknown()])),
    LogGroupName: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Properties: t.Optional(t.Intersect([TaskRunPropertiesSchema, t.Unknown()])),
    ErrorString: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    StartedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CompletedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ExecutionTime: t.Optional(t.Intersect([ExecutionTimeSchema, t.Unknown()])),
  },
  {
    description: 'The sampling parameters that are associated with the machine learning transform.',
  },
)

export const TaskRunListSchema = t.Array(TaskRunSchema)

export const PaginationTokenSchema = t.String()

export const GetMLTaskRunsResponseSchema = t.Object({
  TaskRuns: t.Optional(t.Intersect([TaskRunListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const TaskRunFilterCriteriaSchema = t.Object(
  {
    TaskRunType: t.Optional(t.Intersect([TaskTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TaskStatusTypeSchema, t.Unknown()])),
    StartedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StartedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'The criteria that are used to filter the task runs for the machine learning transform.',
  },
)

export const TaskRunSortColumnTypeSchema = t.UnionEnum(['TASK_RUN_TYPE', 'STATUS', 'STARTED'], {
  default: undefined,
})

export const SortDirectionTypeSchema = t.UnionEnum(['DESCENDING', 'ASCENDING'], {
  default: undefined,
})

export const TaskRunSortCriteriaSchema = t.Object(
  {
    Column: t.Intersect([TaskRunSortColumnTypeSchema, t.Unknown()]),
    SortDirection: t.Intersect([SortDirectionTypeSchema, t.Unknown()]),
  },
  {
    description:
      'The sorting criteria that are used to sort the list of task runs for the machine learning transform.',
  },
)

export const GetMLTaskRunsRequestSchema = t.Object(
  {
    TransformId: t.Intersect([HashStringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([TaskRunFilterCriteriaSchema, t.Unknown()])),
    Sort: t.Optional(t.Intersect([TaskRunSortCriteriaSchema, t.Unknown()])),
  },
  { title: 'GetMLTaskRunsRequest' },
)

export const TransformStatusTypeSchema = t.UnionEnum(['NOT_READY', 'READY', 'DELETING'], {
  default: undefined,
})

export const RecordsCountSchema = t.Integer({ maximum: 9007199254740991 })

export const ConfusionMatrixSchema = t.Object(
  {
    NumTruePositives: t.Optional(t.Intersect([RecordsCountSchema, t.Unknown()])),
    NumFalsePositives: t.Optional(t.Intersect([RecordsCountSchema, t.Unknown()])),
    NumTrueNegatives: t.Optional(t.Intersect([RecordsCountSchema, t.Unknown()])),
    NumFalseNegatives: t.Optional(t.Intersect([RecordsCountSchema, t.Unknown()])),
  },
  {
    description:
      '<p>The confusion matrix shows you what your transform is predicting accurately and what types of errors it is making.</p> <p>For more information, see <a href="https://en.wikipedia.org/wiki/Confusion_matrix">Confusion matrix</a> in Wikipedia.</p>',
  },
)

export const ColumnImportanceSchema = t.Object(
  {
    ColumnName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Importance: t.Optional(t.Intersect([GenericBoundedDoubleSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A structure containing the column name and column importance score for a column. </p> <p>Column importance helps you understand how columns contribute to your model, by identifying which columns in your records are more important than others.</p>',
  },
)

export const ColumnImportanceListSchema = t.Array(ColumnImportanceSchema, {
  minItems: 0,
  maxItems: 100,
})

export const FindMatchesMetricsSchema = t.Object(
  {
    AreaUnderPRCurve: t.Optional(t.Intersect([GenericBoundedDoubleSchema, t.Unknown()])),
    Precision: t.Optional(t.Intersect([GenericBoundedDoubleSchema, t.Unknown()])),
    Recall: t.Optional(t.Intersect([GenericBoundedDoubleSchema, t.Unknown()])),
    F1: t.Optional(t.Intersect([GenericBoundedDoubleSchema, t.Unknown()])),
    ConfusionMatrix: t.Optional(t.Intersect([ConfusionMatrixSchema, t.Unknown()])),
    ColumnImportances: t.Optional(t.Intersect([ColumnImportanceListSchema, t.Unknown()])),
  },
  {
    description:
      'The evaluation metrics for the find matches algorithm. The quality of your machine learning transform is measured by getting your transform to predict some matches and comparing the results to known matches from the same dataset. The quality metrics are based on a subset of your data, so they are not precise.',
  },
)

export const EvaluationMetricsSchema = t.Object(
  {
    TransformType: t.Intersect([TransformTypeSchema, t.Unknown()]),
    FindMatchesMetrics: t.Optional(t.Intersect([FindMatchesMetricsSchema, t.Unknown()])),
  },
  {
    description:
      'Evaluation metrics provide an estimate of the quality of your machine learning transform.',
  },
)

export const LabelCountSchema = t.Integer({ maximum: 9007199254740991 })

export const SchemaColumnSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ColumnNameStringSchema, t.Unknown()])),
    DataType: t.Optional(t.Intersect([ColumnTypeStringSchema, t.Unknown()])),
  },
  {
    description:
      'A key-value pair representing a column and data type that this transform can run against. The <code>Schema</code> parameter of the <code>MLTransform</code> may contain up to 100 of these structures.',
  },
)

export const TransformSchemaSchema = t.Array(SchemaColumnSchema, { maxItems: 100 })

export const GetMLTransformResponseSchema = t.Object({
  TransformId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([TransformStatusTypeSchema, t.Unknown()])),
  CreatedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastModifiedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  InputRecordTables: t.Optional(t.Intersect([GlueTablesSchema, t.Unknown()])),
  Parameters: t.Optional(t.Intersect([TransformParametersSchema, t.Unknown()])),
  EvaluationMetrics: t.Optional(t.Intersect([EvaluationMetricsSchema, t.Unknown()])),
  LabelCount: t.Optional(t.Intersect([LabelCountSchema, t.Unknown()])),
  Schema: t.Optional(t.Intersect([TransformSchemaSchema, t.Unknown()])),
  Role: t.Optional(t.Intersect([RoleStringSchema, t.Unknown()])),
  GlueVersion: t.Optional(t.Intersect([GlueVersionStringSchema, t.Unknown()])),
  MaxCapacity: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
  WorkerType: t.Optional(t.Intersect([WorkerTypeSchema, t.Unknown()])),
  NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
  MaxRetries: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  TransformEncryption: t.Optional(t.Intersect([TransformEncryptionSchema, t.Unknown()])),
})

export const GetMLTransformRequestSchema = t.Object(
  { TransformId: t.Intersect([HashStringSchema, t.Unknown()]) },
  { title: 'GetMLTransformRequest' },
)

export const MLTransformSchema = t.Object(
  {
    TransformId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TransformStatusTypeSchema, t.Unknown()])),
    CreatedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    InputRecordTables: t.Optional(t.Intersect([GlueTablesSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([TransformParametersSchema, t.Unknown()])),
    EvaluationMetrics: t.Optional(t.Intersect([EvaluationMetricsSchema, t.Unknown()])),
    LabelCount: t.Optional(t.Intersect([LabelCountSchema, t.Unknown()])),
    Schema: t.Optional(t.Intersect([TransformSchemaSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleStringSchema, t.Unknown()])),
    GlueVersion: t.Optional(t.Intersect([GlueVersionStringSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    WorkerType: t.Optional(t.Intersect([WorkerTypeSchema, t.Unknown()])),
    NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    MaxRetries: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    TransformEncryption: t.Optional(t.Intersect([TransformEncryptionSchema, t.Unknown()])),
  },
  { description: 'A structure for a machine learning transform.' },
)

export const TransformListSchema = t.Array(MLTransformSchema)

export const GetMLTransformsResponseSchema = t.Object({
  Transforms: t.Intersect([TransformListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const TransformFilterCriteriaSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    TransformType: t.Optional(t.Intersect([TransformTypeSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TransformStatusTypeSchema, t.Unknown()])),
    GlueVersion: t.Optional(t.Intersect([GlueVersionStringSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Schema: t.Optional(t.Intersect([TransformSchemaSchema, t.Unknown()])),
  },
  { description: 'The criteria used to filter the machine learning transforms.' },
)

export const TransformSortColumnTypeSchema = t.UnionEnum(
  ['NAME', 'TRANSFORM_TYPE', 'STATUS', 'CREATED', 'LAST_MODIFIED'],
  { default: undefined },
)

export const TransformSortCriteriaSchema = t.Object(
  {
    Column: t.Intersect([TransformSortColumnTypeSchema, t.Unknown()]),
    SortDirection: t.Intersect([SortDirectionTypeSchema, t.Unknown()]),
  },
  { description: 'The sorting criteria that are associated with the machine learning transform.' },
)

export const GetMLTransformsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([TransformFilterCriteriaSchema, t.Unknown()])),
    Sort: t.Optional(t.Intersect([TransformSortCriteriaSchema, t.Unknown()])),
  },
  { title: 'GetMLTransformsRequest' },
)

export const TableNameSchema = t.String()

export const SchemaPathStringSchema = t.String()

export const FieldTypeSchema = t.String()

export const MappingEntrySchema = t.Object(
  {
    SourceTable: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    SourcePath: t.Optional(t.Intersect([SchemaPathStringSchema, t.Unknown()])),
    SourceType: t.Optional(t.Intersect([FieldTypeSchema, t.Unknown()])),
    TargetTable: t.Optional(t.Intersect([TableNameSchema, t.Unknown()])),
    TargetPath: t.Optional(t.Intersect([SchemaPathStringSchema, t.Unknown()])),
    TargetType: t.Optional(t.Intersect([FieldTypeSchema, t.Unknown()])),
  },
  { description: 'Defines a mapping.' },
)

export const MappingListSchema = t.Array(MappingEntrySchema)

export const GetMappingResponseSchema = t.Object({
  Mapping: t.Intersect([MappingListSchema, t.Unknown()]),
})

export const CatalogEntrySchema = t.Object(
  {
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { description: 'Specifies a table definition in the Glue Data Catalog.' },
)

export const CatalogEntriesSchema = t.Array(CatalogEntrySchema)

export const LocationSchema = t.Object(
  {
    Jdbc: t.Optional(t.Intersect([CodeGenNodeArgsSchema, t.Unknown()])),
    S3: t.Optional(t.Intersect([CodeGenNodeArgsSchema, t.Unknown()])),
    DynamoDB: t.Optional(t.Intersect([CodeGenNodeArgsSchema, t.Unknown()])),
  },
  { description: 'The location of resources.' },
)

export const GetMappingRequestSchema = t.Object(
  {
    Source: t.Intersect([CatalogEntrySchema, t.Unknown()]),
    Sinks: t.Optional(t.Intersect([CatalogEntriesSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
  },
  { title: 'GetMappingRequest' },
)

export const GetPartitionResponseSchema = t.Object({
  Partition: t.Optional(t.Intersect([PartitionSchema, t.Unknown()])),
})

export const GetPartitionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    PartitionValues: t.Intersect([ValueStringListSchema, t.Unknown()]),
  },
  { title: 'GetPartitionRequest' },
)

export const KeySchemaElementSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Type: t.Intersect([ColumnTypeStringSchema, t.Unknown()]),
  },
  { description: 'A partition key pair consisting of a name and a type.' },
)

export const KeySchemaElementListSchema = t.Array(KeySchemaElementSchema, { minItems: 1 })

export const PartitionIndexStatusSchema = t.UnionEnum(
  ['CREATING', 'ACTIVE', 'DELETING', 'FAILED'],
  { default: undefined },
)

export const BackfillErrorCodeSchema = t.UnionEnum(
  [
    'ENCRYPTED_PARTITION_ERROR',
    'INTERNAL_ERROR',
    'INVALID_PARTITION_TYPE_DATA_ERROR',
    'MISSING_PARTITION_VALUE_ERROR',
    'UNSUPPORTED_PARTITION_CHARACTER_ERROR',
  ],
  { default: undefined },
)

export const BackfillErroredPartitionsListSchema = t.Array(PartitionValueListSchema)

export const BackfillErrorSchema = t.Object(
  {
    Code: t.Optional(t.Intersect([BackfillErrorCodeSchema, t.Unknown()])),
    Partitions: t.Optional(t.Intersect([BackfillErroredPartitionsListSchema, t.Unknown()])),
  },
  {
    description:
      "<p>A list of errors that can occur when registering partition indexes for an existing table.</p> <p>These errors give the details about why an index registration failed and provide a limited number of partitions in the response, so that you can fix the partitions at fault and try registering the index again. The most common set of errors that can occur are categorized as follows:</p> <ul> <li> <p>EncryptedPartitionError: The partitions are encrypted.</p> </li> <li> <p>InvalidPartitionTypeDataError: The partition value doesn't match the data type for that partition column.</p> </li> <li> <p>MissingPartitionValueError: The partitions are encrypted.</p> </li> <li> <p>UnsupportedPartitionCharacterError: Characters inside the partition value are not supported. For example: U+0000 , U+0001, U+0002.</p> </li> <li> <p>InternalError: Any error which does not belong to other error codes.</p> </li> </ul>",
  },
)

export const BackfillErrorsSchema = t.Array(BackfillErrorSchema)

export const PartitionIndexDescriptorSchema = t.Object(
  {
    IndexName: t.Intersect([NameStringSchema, t.Unknown()]),
    Keys: t.Intersect([KeySchemaElementListSchema, t.Unknown()]),
    IndexStatus: t.Intersect([PartitionIndexStatusSchema, t.Unknown()]),
    BackfillErrors: t.Optional(t.Intersect([BackfillErrorsSchema, t.Unknown()])),
  },
  { description: 'A descriptor for a partition index in a table.' },
)

export const PartitionIndexDescriptorListSchema = t.Array(PartitionIndexDescriptorSchema)

export const GetPartitionIndexesResponseSchema = t.Object({
  PartitionIndexDescriptorList: t.Optional(
    t.Intersect([PartitionIndexDescriptorListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const GetPartitionIndexesRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'GetPartitionIndexesRequest' },
)

export const GetPartitionsResponseSchema = t.Object({
  Partitions: t.Optional(t.Intersect([PartitionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const PredicateStringSchema = t.String({ minLength: 0, maxLength: 2048 })

export const TotalSegmentsIntegerSchema = t.Integer({ minimum: 1, maximum: 10 })

export const SegmentSchema = t.Object(
  {
    SegmentNumber: t.Intersect([NonNegativeIntegerSchema, t.Unknown()]),
    TotalSegments: t.Intersect([TotalSegmentsIntegerSchema, t.Unknown()]),
  },
  {
    description:
      "Defines a non-overlapping region of a table's partitions, allowing multiple requests to be run in parallel.",
  },
)

export const BooleanNullableSchema = t.Boolean()

export const GetPartitionsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    Expression: t.Optional(t.Intersect([PredicateStringSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    Segment: t.Optional(t.Intersect([SegmentSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    ExcludeColumnSchema: t.Optional(t.Intersect([BooleanNullableSchema, t.Unknown()])),
    TransactionId: t.Optional(t.Intersect([TransactionIdStringSchema, t.Unknown()])),
    QueryAsOfTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'GetPartitionsRequest' },
)

export const GetPlanResponseSchema = t.Object({
  PythonScript: t.Optional(t.Intersect([PythonScriptSchema, t.Unknown()])),
  ScalaCode: t.Optional(t.Intersect([ScalaCodeSchema, t.Unknown()])),
})

export const AdditionalPlanOptionsMapSchema = t.Record(t.String(), GenericStringSchema)

export const GetPlanRequestSchema = t.Object(
  {
    Mapping: t.Intersect([MappingListSchema, t.Unknown()]),
    Source: t.Intersect([CatalogEntrySchema, t.Unknown()]),
    Sinks: t.Optional(t.Intersect([CatalogEntriesSchema, t.Unknown()])),
    Location: t.Optional(t.Intersect([LocationSchema, t.Unknown()])),
    Language: t.Optional(t.Intersect([LanguageSchema, t.Unknown()])),
    AdditionalPlanOptionsMap: t.Optional(
      t.Intersect([AdditionalPlanOptionsMapSchema, t.Unknown()]),
    ),
  },
  { title: 'GetPlanRequest' },
)

export const CreatedTimestampSchema = t.String()

export const UpdatedTimestampSchema = t.String()

export const GetRegistryResponseSchema = t.Object({
  RegistryName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  RegistryArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([RegistryStatusSchema, t.Unknown()])),
  CreatedTime: t.Optional(t.Intersect([CreatedTimestampSchema, t.Unknown()])),
  UpdatedTime: t.Optional(t.Intersect([UpdatedTimestampSchema, t.Unknown()])),
})

export const GetRegistryInputSchema = t.Object(
  { RegistryId: t.Intersect([RegistryIdSchema, t.Unknown()]) },
  { title: 'GetRegistryInput' },
)

export const PolicyJsonStringSchema = t.String({ minLength: 2 })

export const GluePolicySchema = t.Object(
  {
    PolicyInJson: t.Optional(t.Intersect([PolicyJsonStringSchema, t.Unknown()])),
    PolicyHash: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A structure for returning a resource policy.' },
)

export const GetResourcePoliciesResponseListSchema = t.Array(GluePolicySchema)

export const GetResourcePoliciesResponseSchema = t.Object({
  GetResourcePoliciesResponseList: t.Optional(
    t.Intersect([GetResourcePoliciesResponseListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const GetResourcePoliciesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'GetResourcePoliciesRequest' },
)

export const GetResourcePolicyResponseSchema = t.Object({
  PolicyInJson: t.Optional(t.Intersect([PolicyJsonStringSchema, t.Unknown()])),
  PolicyHash: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
  CreateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  UpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
})

export const GetResourcePolicyRequestSchema = t.Object(
  { ResourceArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])) },
  { title: 'GetResourcePolicyRequest' },
)

export const GetSchemaResponseSchema = t.Object({
  RegistryName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  RegistryArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  SchemaName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  SchemaArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  DataFormat: t.Optional(t.Intersect([DataFormatSchema, t.Unknown()])),
  Compatibility: t.Optional(t.Intersect([CompatibilitySchema, t.Unknown()])),
  SchemaCheckpoint: t.Optional(t.Intersect([SchemaCheckpointNumberSchema, t.Unknown()])),
  LatestSchemaVersion: t.Optional(t.Intersect([VersionLongNumberSchema, t.Unknown()])),
  NextSchemaVersion: t.Optional(t.Intersect([VersionLongNumberSchema, t.Unknown()])),
  SchemaStatus: t.Optional(t.Intersect([SchemaStatusSchema, t.Unknown()])),
  CreatedTime: t.Optional(t.Intersect([CreatedTimestampSchema, t.Unknown()])),
  UpdatedTime: t.Optional(t.Intersect([UpdatedTimestampSchema, t.Unknown()])),
})

export const GetSchemaInputSchema = t.Object(
  { SchemaId: t.Intersect([SchemaIdSchema, t.Unknown()]) },
  { title: 'GetSchemaInput' },
)

export const GetSchemaByDefinitionResponseSchema = t.Object({
  SchemaVersionId: t.Optional(t.Intersect([SchemaVersionIdStringSchema, t.Unknown()])),
  SchemaArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  DataFormat: t.Optional(t.Intersect([DataFormatSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([SchemaVersionStatusSchema, t.Unknown()])),
  CreatedTime: t.Optional(t.Intersect([CreatedTimestampSchema, t.Unknown()])),
})

export const GetSchemaByDefinitionInputSchema = t.Object(
  {
    SchemaId: t.Intersect([SchemaIdSchema, t.Unknown()]),
    SchemaDefinition: t.Intersect([SchemaDefinitionStringSchema, t.Unknown()]),
  },
  { title: 'GetSchemaByDefinitionInput' },
)

export const GetSchemaVersionResponseSchema = t.Object({
  SchemaVersionId: t.Optional(t.Intersect([SchemaVersionIdStringSchema, t.Unknown()])),
  SchemaDefinition: t.Optional(t.Intersect([SchemaDefinitionStringSchema, t.Unknown()])),
  DataFormat: t.Optional(t.Intersect([DataFormatSchema, t.Unknown()])),
  SchemaArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  VersionNumber: t.Optional(t.Intersect([VersionLongNumberSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([SchemaVersionStatusSchema, t.Unknown()])),
  CreatedTime: t.Optional(t.Intersect([CreatedTimestampSchema, t.Unknown()])),
})

export const LatestSchemaVersionBooleanSchema = t.Boolean()

export const SchemaVersionNumberSchema = t.Object(
  {
    LatestVersion: t.Optional(t.Intersect([LatestSchemaVersionBooleanSchema, t.Unknown()])),
    VersionNumber: t.Optional(t.Intersect([VersionLongNumberSchema, t.Unknown()])),
  },
  { description: 'A structure containing the schema version information.' },
)

export const GetSchemaVersionInputSchema = t.Object(
  {
    SchemaId: t.Optional(t.Intersect([SchemaIdSchema, t.Unknown()])),
    SchemaVersionId: t.Optional(t.Intersect([SchemaVersionIdStringSchema, t.Unknown()])),
    SchemaVersionNumber: t.Optional(t.Intersect([SchemaVersionNumberSchema, t.Unknown()])),
  },
  { title: 'GetSchemaVersionInput' },
)

export const SchemaDefinitionDiffSchema = t.String({
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 340000,
})

export const GetSchemaVersionsDiffResponseSchema = t.Object({
  Diff: t.Optional(t.Intersect([SchemaDefinitionDiffSchema, t.Unknown()])),
})

export const SchemaDiffTypeSchema = t.Literal('SYNTAX_DIFF')

export const GetSchemaVersionsDiffInputSchema = t.Object(
  {
    SchemaId: t.Intersect([SchemaIdSchema, t.Unknown()]),
    FirstSchemaVersionNumber: t.Intersect([SchemaVersionNumberSchema, t.Unknown()]),
    SecondSchemaVersionNumber: t.Intersect([SchemaVersionNumberSchema, t.Unknown()]),
    SchemaDiffType: t.Intersect([SchemaDiffTypeSchema, t.Unknown()]),
  },
  { title: 'GetSchemaVersionsDiffInput' },
)

export const SecurityConfigurationSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    CreatedTimeStamp: t.Optional(t.Intersect([TimestampValueSchema, t.Unknown()])),
    EncryptionConfiguration: t.Optional(t.Intersect([EncryptionConfigurationSchema, t.Unknown()])),
  },
  { description: 'Specifies a security configuration.' },
)

export const GetSecurityConfigurationResponseSchema = t.Object({
  SecurityConfiguration: t.Optional(t.Intersect([SecurityConfigurationSchema, t.Unknown()])),
})

export const GetSecurityConfigurationRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'GetSecurityConfigurationRequest' },
)

export const SecurityConfigurationListSchema = t.Array(SecurityConfigurationSchema)

export const GetSecurityConfigurationsResponseSchema = t.Object({
  SecurityConfigurations: t.Optional(t.Intersect([SecurityConfigurationListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const GetSecurityConfigurationsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'GetSecurityConfigurationsRequest' },
)

export const GetSessionResponseSchema = t.Object({
  Session: t.Optional(t.Intersect([SessionSchema, t.Unknown()])),
})

export const GetSessionRequestSchema = t.Object(
  {
    Id: t.Intersect([NameStringSchema, t.Unknown()]),
    RequestOrigin: t.Optional(t.Intersect([OrchestrationNameStringSchema, t.Unknown()])),
  },
  { title: 'GetSessionRequest' },
)

export const StatementStateSchema = t.UnionEnum(
  ['WAITING', 'RUNNING', 'AVAILABLE', 'CANCELLING', 'CANCELLED', 'ERROR'],
  { default: undefined },
)

export const StatementOutputDataSchema = t.Object(
  { TextPlain: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])) },
  { description: 'The code execution output in JSON format.' },
)

export const StatementOutputSchema = t.Object(
  {
    Data: t.Optional(t.Intersect([StatementOutputDataSchema, t.Unknown()])),
    ExecutionCount: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatementStateSchema, t.Unknown()])),
    ErrorName: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    ErrorValue: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Traceback: t.Optional(t.Intersect([OrchestrationStringListSchema, t.Unknown()])),
  },
  { description: 'The code execution output in JSON format.' },
)

export const LongValueSchema = t.Integer({ maximum: 9007199254740991 })

export const StatementSchema = t.Object(
  {
    Id: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    Code: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StatementStateSchema, t.Unknown()])),
    Output: t.Optional(t.Intersect([StatementOutputSchema, t.Unknown()])),
    Progress: t.Optional(t.Intersect([DoubleValueSchema, t.Unknown()])),
    StartedOn: t.Optional(t.Intersect([LongValueSchema, t.Unknown()])),
    CompletedOn: t.Optional(t.Intersect([LongValueSchema, t.Unknown()])),
  },
  { description: 'The statement or request for a particular action to occur in a session.' },
)

export const GetStatementResponseSchema = t.Object({
  Statement: t.Optional(t.Intersect([StatementSchema, t.Unknown()])),
})

export const GetStatementRequestSchema = t.Object(
  {
    SessionId: t.Intersect([NameStringSchema, t.Unknown()]),
    Id: t.Intersect([IntegerValueSchema, t.Unknown()]),
    RequestOrigin: t.Optional(t.Intersect([OrchestrationNameStringSchema, t.Unknown()])),
  },
  { title: 'GetStatementRequest' },
)

export const FederatedTableSchema = t.Object(
  {
    Identifier: t.Optional(t.Intersect([FederationIdentifierSchema, t.Unknown()])),
    DatabaseIdentifier: t.Optional(t.Intersect([FederationIdentifierSchema, t.Unknown()])),
    ConnectionName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  },
  { description: 'A table that points to an entity outside the Glue Data Catalog.' },
)

export const TableSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    DatabaseName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Owner: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastAccessTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastAnalyzedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Retention: t.Optional(t.Intersect([NonNegativeIntegerSchema, t.Unknown()])),
    StorageDescriptor: t.Optional(t.Intersect([StorageDescriptorSchema, t.Unknown()])),
    PartitionKeys: t.Optional(t.Intersect([ColumnListSchema, t.Unknown()])),
    ViewOriginalText: t.Optional(t.Intersect([ViewTextStringSchema, t.Unknown()])),
    ViewExpandedText: t.Optional(t.Intersect([ViewTextStringSchema, t.Unknown()])),
    TableType: t.Optional(t.Intersect([TableTypeStringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([ParametersMapSchema, t.Unknown()])),
    CreatedBy: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    IsRegisteredWithLakeFormation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TargetTable: t.Optional(t.Intersect([TableIdentifierSchema, t.Unknown()])),
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([VersionStringSchema, t.Unknown()])),
    FederatedTable: t.Optional(t.Intersect([FederatedTableSchema, t.Unknown()])),
  },
  { description: 'Represents a collection of related data organized in columns and rows.' },
)

export const GetTableResponseSchema = t.Object({
  Table: t.Optional(t.Intersect([TableSchema, t.Unknown()])),
})

export const GetTableRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    TransactionId: t.Optional(t.Intersect([TransactionIdStringSchema, t.Unknown()])),
    QueryAsOfTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'GetTableRequest' },
)

export const TableVersionSchema = t.Object(
  {
    Table: t.Optional(t.Intersect([TableSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([VersionStringSchema, t.Unknown()])),
  },
  { description: 'Specifies a version of a table.' },
)

export const GetTableVersionResponseSchema = t.Object({
  TableVersion: t.Optional(t.Intersect([TableVersionSchema, t.Unknown()])),
})

export const GetTableVersionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    VersionId: t.Optional(t.Intersect([VersionStringSchema, t.Unknown()])),
  },
  { title: 'GetTableVersionRequest' },
)

export const GetTableVersionsListSchema = t.Array(TableVersionSchema)

export const GetTableVersionsResponseSchema = t.Object({
  TableVersions: t.Optional(t.Intersect([GetTableVersionsListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const GetTableVersionsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([CatalogGetterPageSizeSchema, t.Unknown()])),
  },
  { title: 'GetTableVersionsRequest' },
)

export const TableListSchema = t.Array(TableSchema)

export const GetTablesResponseSchema = t.Object({
  TableList: t.Optional(t.Intersect([TableListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const FilterStringSchema = t.String({ minLength: 0, maxLength: 2048 })

export const GetTablesRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    Expression: t.Optional(t.Intersect([FilterStringSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([CatalogGetterPageSizeSchema, t.Unknown()])),
    TransactionId: t.Optional(t.Intersect([TransactionIdStringSchema, t.Unknown()])),
    QueryAsOfTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { title: 'GetTablesRequest' },
)

export const GetTagsResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
})

export const GetTagsRequestSchema = t.Object(
  { ResourceArn: t.Intersect([GlueResourceArnSchema, t.Unknown()]) },
  { title: 'GetTagsRequest' },
)

export const GetTriggerResponseSchema = t.Object({
  Trigger: t.Optional(t.Intersect([TriggerSchema, t.Unknown()])),
})

export const GetTriggerRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'GetTriggerRequest' },
)

export const GetTriggersResponseSchema = t.Object({
  Triggers: t.Optional(t.Intersect([TriggerListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const GetTriggersRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DependentJobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'GetTriggersRequest' },
)

export const GetUnfilteredPartitionMetadataResponseSchema = t.Object({
  Partition: t.Optional(t.Intersect([PartitionSchema, t.Unknown()])),
  AuthorizedColumns: t.Optional(t.Intersect([NameStringListSchema, t.Unknown()])),
  IsRegisteredWithLakeFormation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const AuditContextStringSchema = t.String({ minLength: 0, maxLength: 2048 })

export const AuditColumnNamesListSchema = t.Array(ColumnNameStringSchema)

export const AuditContextSchema = t.Object(
  {
    AdditionalAuditContext: t.Optional(t.Intersect([AuditContextStringSchema, t.Unknown()])),
    RequestedColumns: t.Optional(t.Intersect([AuditColumnNamesListSchema, t.Unknown()])),
    AllColumnsRequested: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { description: 'A structure containing the Lake Formation audit context.' },
)

export const PermissionTypeSchema = t.UnionEnum(
  ['COLUMN_PERMISSION', 'CELL_FILTER_PERMISSION', 'NESTED_PERMISSION', 'NESTED_CELL_PERMISSION'],
  { default: undefined },
)

export const PermissionTypeListSchema = t.Array(PermissionTypeSchema, {
  minItems: 1,
  maxItems: 255,
})

export const GetUnfilteredPartitionMetadataRequestSchema = t.Object(
  {
    CatalogId: t.Intersect([CatalogIdStringSchema, t.Unknown()]),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    PartitionValues: t.Intersect([ValueStringListSchema, t.Unknown()]),
    AuditContext: t.Optional(t.Intersect([AuditContextSchema, t.Unknown()])),
    SupportedPermissionTypes: t.Intersect([PermissionTypeListSchema, t.Unknown()]),
  },
  { title: 'GetUnfilteredPartitionMetadataRequest' },
)

export const PermissionTypeMismatchExceptionSchema = t.Unknown()

export const UnfilteredPartitionSchema = t.Object(
  {
    Partition: t.Optional(t.Intersect([PartitionSchema, t.Unknown()])),
    AuthorizedColumns: t.Optional(t.Intersect([NameStringListSchema, t.Unknown()])),
    IsRegisteredWithLakeFormation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'A partition that contains unfiltered metadata.' },
)

export const UnfilteredPartitionListSchema = t.Array(UnfilteredPartitionSchema)

export const GetUnfilteredPartitionsMetadataResponseSchema = t.Object({
  UnfilteredPartitions: t.Optional(t.Intersect([UnfilteredPartitionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const GetUnfilteredPartitionsMetadataRequestSchema = t.Object(
  {
    CatalogId: t.Intersect([CatalogIdStringSchema, t.Unknown()]),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    Expression: t.Optional(t.Intersect([PredicateStringSchema, t.Unknown()])),
    AuditContext: t.Optional(t.Intersect([AuditContextSchema, t.Unknown()])),
    SupportedPermissionTypes: t.Intersect([PermissionTypeListSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    Segment: t.Optional(t.Intersect([SegmentSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'GetUnfilteredPartitionsMetadataRequest' },
)

export const ColumnRowFilterSchema = t.Object(
  {
    ColumnName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    RowFilterExpression: t.Optional(t.Intersect([PredicateStringSchema, t.Unknown()])),
  },
  { description: 'A filter that uses both column-level and row-level filtering.' },
)

export const ColumnRowFilterListSchema = t.Array(ColumnRowFilterSchema)

export const GetUnfilteredTableMetadataResponseSchema = t.Object({
  Table: t.Optional(t.Intersect([TableSchema, t.Unknown()])),
  AuthorizedColumns: t.Optional(t.Intersect([NameStringListSchema, t.Unknown()])),
  IsRegisteredWithLakeFormation: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  CellFilters: t.Optional(t.Intersect([ColumnRowFilterListSchema, t.Unknown()])),
})

export const GetUnfilteredTableMetadataRequestSchema = t.Object(
  {
    CatalogId: t.Intersect([CatalogIdStringSchema, t.Unknown()]),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    AuditContext: t.Optional(t.Intersect([AuditContextSchema, t.Unknown()])),
    SupportedPermissionTypes: t.Intersect([PermissionTypeListSchema, t.Unknown()]),
  },
  { title: 'GetUnfilteredTableMetadataRequest' },
)

export const UserDefinedFunctionSchema = t.Object(
  {
    FunctionName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    ClassName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    OwnerName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    OwnerType: t.Optional(t.Intersect([PrincipalTypeSchema, t.Unknown()])),
    CreateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ResourceUris: t.Optional(t.Intersect([ResourceUriListSchema, t.Unknown()])),
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
  },
  {
    description:
      'Represents the equivalent of a Hive user-defined function (<code>UDF</code>) definition.',
  },
)

export const GetUserDefinedFunctionResponseSchema = t.Object({
  UserDefinedFunction: t.Optional(t.Intersect([UserDefinedFunctionSchema, t.Unknown()])),
})

export const GetUserDefinedFunctionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    FunctionName: t.Intersect([NameStringSchema, t.Unknown()]),
  },
  { title: 'GetUserDefinedFunctionRequest' },
)

export const UserDefinedFunctionListSchema = t.Array(UserDefinedFunctionSchema)

export const GetUserDefinedFunctionsResponseSchema = t.Object({
  UserDefinedFunctions: t.Optional(t.Intersect([UserDefinedFunctionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const GetUserDefinedFunctionsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Pattern: t.Intersect([NameStringSchema, t.Unknown()]),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([CatalogGetterPageSizeSchema, t.Unknown()])),
  },
  { title: 'GetUserDefinedFunctionsRequest' },
)

export const GetWorkflowResponseSchema = t.Object({
  Workflow: t.Optional(t.Intersect([WorkflowSchema, t.Unknown()])),
})

export const GetWorkflowRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    IncludeGraph: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'GetWorkflowRequest' },
)

export const GetWorkflowRunResponseSchema = t.Object({
  Run: t.Optional(t.Intersect([WorkflowRunSchema, t.Unknown()])),
})

export const GetWorkflowRunRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    RunId: t.Intersect([IdStringSchema, t.Unknown()]),
    IncludeGraph: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
  },
  { title: 'GetWorkflowRunRequest' },
)

export const GetWorkflowRunPropertiesResponseSchema = t.Object({
  RunProperties: t.Optional(t.Intersect([WorkflowRunPropertiesSchema, t.Unknown()])),
})

export const GetWorkflowRunPropertiesRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    RunId: t.Intersect([IdStringSchema, t.Unknown()]),
  },
  { title: 'GetWorkflowRunPropertiesRequest' },
)

export const WorkflowRunsSchema = t.Array(WorkflowRunSchema, { minItems: 1, maxItems: 1000 })

export const GetWorkflowRunsResponseSchema = t.Object({
  Runs: t.Optional(t.Intersect([WorkflowRunsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const GetWorkflowRunsRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    IncludeGraph: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'GetWorkflowRunsRequest' },
)

export const ImportCatalogToGlueResponseSchema = t.Object({})

export const ImportCatalogToGlueRequestSchema = t.Object(
  { CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])) },
  { title: 'ImportCatalogToGlueRequest' },
)

export const ListBlueprintsResponseSchema = t.Object({
  Blueprints: t.Optional(t.Intersect([BlueprintNamesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const ListBlueprintsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'ListBlueprintsRequest' },
)

export const ListCrawlersResponseSchema = t.Object({
  CrawlerNames: t.Optional(t.Intersect([CrawlerNameListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const ListCrawlersRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'ListCrawlersRequest' },
)

export const CrawlIdSchema = t.String()

export const CrawlerHistoryStateSchema = t.UnionEnum(
  ['RUNNING', 'COMPLETED', 'FAILED', 'STOPPED'],
  { default: undefined },
)

export const CrawlerHistorySchema = t.Object(
  {
    CrawlId: t.Optional(t.Intersect([CrawlIdSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([CrawlerHistoryStateSchema, t.Unknown()])),
    StartTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    EndTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Summary: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    ErrorMessage: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    LogGroup: t.Optional(t.Intersect([LogGroupSchema, t.Unknown()])),
    LogStream: t.Optional(t.Intersect([LogStreamSchema, t.Unknown()])),
    MessagePrefix: t.Optional(t.Intersect([MessagePrefixSchema, t.Unknown()])),
    DPUHour: t.Optional(t.Intersect([NonNegativeDoubleSchema, t.Unknown()])),
  },
  { description: 'Contains the information for a run of a crawler.' },
)

export const CrawlerHistoryListSchema = t.Array(CrawlerHistorySchema)

export const ListCrawlsResponseSchema = t.Object({
  Crawls: t.Optional(t.Intersect([CrawlerHistoryListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
})

export const FieldNameSchema = t.UnionEnum(
  ['CRAWL_ID', 'STATE', 'START_TIME', 'END_TIME', 'DPU_HOUR'],
  { default: undefined },
)

export const FilterOperatorSchema = t.UnionEnum(['GT', 'GE', 'LT', 'LE', 'EQ', 'NE'], {
  default: undefined,
})

export const CrawlsFilterSchema = t.Object(
  {
    FieldName: t.Optional(t.Intersect([FieldNameSchema, t.Unknown()])),
    FilterOperator: t.Optional(t.Intersect([FilterOperatorSchema, t.Unknown()])),
    FieldValue: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  {
    description:
      'A list of fields, comparators and value that you can use to filter the crawler runs for a specified crawler.',
  },
)

export const CrawlsFilterListSchema = t.Array(CrawlsFilterSchema)

export const ListCrawlsRequestSchema = t.Object(
  {
    CrawlerName: t.Intersect([NameStringSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([CrawlsFilterListSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  },
  { title: 'ListCrawlsRequest' },
)

export const ListCustomEntityTypesResponseSchema = t.Object({
  CustomEntityTypes: t.Optional(t.Intersect([CustomEntityTypesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListCustomEntityTypesRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'ListCustomEntityTypesRequest' },
)

export const DataQualityResultDescriptionSchema = t.Object(
  {
    ResultId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    DataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    JobRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    StartedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Describes a data quality result.' },
)

export const DataQualityResultDescriptionListSchema = t.Array(DataQualityResultDescriptionSchema)

export const ListDataQualityResultsResponseSchema = t.Object({
  Results: t.Intersect([DataQualityResultDescriptionListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DataQualityResultFilterCriteriaSchema = t.Object(
  {
    DataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
    JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    JobRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    StartedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StartedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Criteria used to return data quality results.' },
)

export const ListDataQualityResultsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([DataQualityResultFilterCriteriaSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'ListDataQualityResultsRequest' },
)

export const DataQualityRuleRecommendationRunDescriptionSchema = t.Object(
  {
    RunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TaskStatusTypeSchema, t.Unknown()])),
    StartedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
  },
  { description: 'Describes the result of a data quality rule recommendation run.' },
)

export const DataQualityRuleRecommendationRunListSchema = t.Array(
  DataQualityRuleRecommendationRunDescriptionSchema,
)

export const ListDataQualityRuleRecommendationRunsResponseSchema = t.Object({
  Runs: t.Optional(t.Intersect([DataQualityRuleRecommendationRunListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DataQualityRuleRecommendationRunFilterSchema = t.Object(
  {
    DataSource: t.Intersect([DataSourceSchema, t.Unknown()]),
    StartedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StartedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A filter for listing data quality recommendation runs.' },
)

export const ListDataQualityRuleRecommendationRunsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([DataQualityRuleRecommendationRunFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'ListDataQualityRuleRecommendationRunsRequest' },
)

export const DataQualityRulesetEvaluationRunDescriptionSchema = t.Object(
  {
    RunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([TaskStatusTypeSchema, t.Unknown()])),
    StartedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DataSource: t.Optional(t.Intersect([DataSourceSchema, t.Unknown()])),
  },
  { description: 'Describes the result of a data quality ruleset evaluation run.' },
)

export const DataQualityRulesetEvaluationRunListSchema = t.Array(
  DataQualityRulesetEvaluationRunDescriptionSchema,
)

export const ListDataQualityRulesetEvaluationRunsResponseSchema = t.Object({
  Runs: t.Optional(t.Intersect([DataQualityRulesetEvaluationRunListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DataQualityRulesetEvaluationRunFilterSchema = t.Object(
  {
    DataSource: t.Intersect([DataSourceSchema, t.Unknown()]),
    StartedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StartedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The filter criteria.' },
)

export const ListDataQualityRulesetEvaluationRunsRequestSchema = t.Object(
  {
    Filter: t.Optional(t.Intersect([DataQualityRulesetEvaluationRunFilterSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'ListDataQualityRulesetEvaluationRunsRequest' },
)

export const DataQualityRulesetListDetailsSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    CreatedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TargetTable: t.Optional(t.Intersect([DataQualityTargetTableSchema, t.Unknown()])),
    RecommendationRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    RuleCount: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  },
  {
    description: 'Describes a data quality ruleset returned by <code>GetDataQualityRuleset</code>.',
  },
)

export const DataQualityRulesetListSchema = t.Array(DataQualityRulesetListDetailsSchema)

export const ListDataQualityRulesetsResponseSchema = t.Object({
  Rulesets: t.Optional(t.Intersect([DataQualityRulesetListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const DataQualityRulesetFilterCriteriaSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    CreatedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    CreatedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedBefore: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedAfter: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    TargetTable: t.Optional(t.Intersect([DataQualityTargetTableSchema, t.Unknown()])),
  },
  { description: 'The criteria used to filter data quality rulesets.' },
)

export const ListDataQualityRulesetsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([DataQualityRulesetFilterCriteriaSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'ListDataQualityRulesetsRequest' },
)

export const DevEndpointNameListSchema = t.Array(NameStringSchema)

export const ListDevEndpointsResponseSchema = t.Object({
  DevEndpointNames: t.Optional(t.Intersect([DevEndpointNameListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const ListDevEndpointsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'ListDevEndpointsRequest' },
)

export const ListJobsResponseSchema = t.Object({
  JobNames: t.Optional(t.Intersect([JobNameListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const ListJobsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'ListJobsRequest' },
)

export const TransformIdListSchema = t.Array(HashStringSchema)

export const ListMLTransformsResponseSchema = t.Object({
  TransformIds: t.Intersect([TransformIdListSchema, t.Unknown()]),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const ListMLTransformsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    Filter: t.Optional(t.Intersect([TransformFilterCriteriaSchema, t.Unknown()])),
    Sort: t.Optional(t.Intersect([TransformSortCriteriaSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'ListMLTransformsRequest' },
)

export const RegistryListItemSchema = t.Object(
  {
    RegistryName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
    RegistryArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([RegistryStatusSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([CreatedTimestampSchema, t.Unknown()])),
    UpdatedTime: t.Optional(t.Intersect([UpdatedTimestampSchema, t.Unknown()])),
  },
  { description: 'A structure containing the details for a registry.' },
)

export const RegistryListDefinitionSchema = t.Array(RegistryListItemSchema)

export const SchemaRegistryTokenStringSchema = t.String()

export const ListRegistriesResponseSchema = t.Object({
  Registries: t.Optional(t.Intersect([RegistryListDefinitionSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([SchemaRegistryTokenStringSchema, t.Unknown()])),
})

export const MaxResultsNumberSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListRegistriesInputSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsNumberSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([SchemaRegistryTokenStringSchema, t.Unknown()])),
  },
  { title: 'ListRegistriesInput' },
)

export const SchemaVersionListItemSchema = t.Object(
  {
    SchemaArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
    SchemaVersionId: t.Optional(t.Intersect([SchemaVersionIdStringSchema, t.Unknown()])),
    VersionNumber: t.Optional(t.Intersect([VersionLongNumberSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([SchemaVersionStatusSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([CreatedTimestampSchema, t.Unknown()])),
  },
  { description: 'An object containing the details about a schema version.' },
)

export const SchemaVersionListSchema = t.Array(SchemaVersionListItemSchema)

export const ListSchemaVersionsResponseSchema = t.Object({
  Schemas: t.Optional(t.Intersect([SchemaVersionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([SchemaRegistryTokenStringSchema, t.Unknown()])),
})

export const ListSchemaVersionsInputSchema = t.Object(
  {
    SchemaId: t.Intersect([SchemaIdSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsNumberSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([SchemaRegistryTokenStringSchema, t.Unknown()])),
  },
  { title: 'ListSchemaVersionsInput' },
)

export const SchemaListItemSchema = t.Object(
  {
    RegistryName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
    SchemaName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
    SchemaArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    SchemaStatus: t.Optional(t.Intersect([SchemaStatusSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([CreatedTimestampSchema, t.Unknown()])),
    UpdatedTime: t.Optional(t.Intersect([UpdatedTimestampSchema, t.Unknown()])),
  },
  { description: 'An object that contains minimal details for a schema.' },
)

export const SchemaListDefinitionSchema = t.Array(SchemaListItemSchema)

export const ListSchemasResponseSchema = t.Object({
  Schemas: t.Optional(t.Intersect([SchemaListDefinitionSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([SchemaRegistryTokenStringSchema, t.Unknown()])),
})

export const ListSchemasInputSchema = t.Object(
  {
    RegistryId: t.Optional(t.Intersect([RegistryIdSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MaxResultsNumberSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([SchemaRegistryTokenStringSchema, t.Unknown()])),
  },
  { title: 'ListSchemasInput' },
)

export const SessionIdListSchema = t.Array(NameStringSchema)

export const SessionListSchema = t.Array(SessionSchema)

export const OrchestrationTokenSchema = t.String({ maxLength: 400000 })

export const ListSessionsResponseSchema = t.Object({
  Ids: t.Optional(t.Intersect([SessionIdListSchema, t.Unknown()])),
  Sessions: t.Optional(t.Intersect([SessionListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([OrchestrationTokenSchema, t.Unknown()])),
})

export const ListSessionsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([OrchestrationTokenSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
    RequestOrigin: t.Optional(t.Intersect([OrchestrationNameStringSchema, t.Unknown()])),
  },
  { title: 'ListSessionsRequest' },
)

export const StatementListSchema = t.Array(StatementSchema)

export const ListStatementsResponseSchema = t.Object({
  Statements: t.Optional(t.Intersect([StatementListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([OrchestrationTokenSchema, t.Unknown()])),
})

export const ListStatementsRequestSchema = t.Object(
  {
    SessionId: t.Intersect([NameStringSchema, t.Unknown()]),
    RequestOrigin: t.Optional(t.Intersect([OrchestrationNameStringSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([OrchestrationTokenSchema, t.Unknown()])),
  },
  { title: 'ListStatementsRequest' },
)

export const ListTriggersResponseSchema = t.Object({
  TriggerNames: t.Optional(t.Intersect([TriggerNameListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const ListTriggersRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DependentJobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
  },
  { title: 'ListTriggersRequest' },
)

export const ListWorkflowsResponseSchema = t.Object({
  Workflows: t.Optional(t.Intersect([WorkflowNamesSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const ListWorkflowsRequestSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
  },
  { title: 'ListWorkflowsRequest' },
)

export const PutDataCatalogEncryptionSettingsResponseSchema = t.Object({})

export const PutDataCatalogEncryptionSettingsRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DataCatalogEncryptionSettings: t.Intersect([DataCatalogEncryptionSettingsSchema, t.Unknown()]),
  },
  { title: 'PutDataCatalogEncryptionSettingsRequest' },
)

export const PutResourcePolicyResponseSchema = t.Object({
  PolicyHash: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
})

export const ExistConditionSchema = t.UnionEnum(['MUST_EXIST', 'NOT_EXIST', 'NONE'], {
  default: undefined,
})

export const EnableHybridValuesSchema = t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })

export const PutResourcePolicyRequestSchema = t.Object(
  {
    PolicyInJson: t.Intersect([PolicyJsonStringSchema, t.Unknown()]),
    ResourceArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
    PolicyHashCondition: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    PolicyExistsCondition: t.Optional(t.Intersect([ExistConditionSchema, t.Unknown()])),
    EnableHybrid: t.Optional(t.Intersect([EnableHybridValuesSchema, t.Unknown()])),
  },
  { title: 'PutResourcePolicyRequest' },
)

export const MetadataKeyStringSchema = t.String({
  pattern: '[a-zA-Z0-9+-=._./@]+',
  minLength: 1,
  maxLength: 128,
})

export const MetadataValueStringSchema = t.String({
  pattern: '[a-zA-Z0-9+-=._./@]+',
  minLength: 1,
  maxLength: 256,
})

export const PutSchemaVersionMetadataResponseSchema = t.Object({
  SchemaArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  SchemaName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  RegistryName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([LatestSchemaVersionBooleanSchema, t.Unknown()])),
  VersionNumber: t.Optional(t.Intersect([VersionLongNumberSchema, t.Unknown()])),
  SchemaVersionId: t.Optional(t.Intersect([SchemaVersionIdStringSchema, t.Unknown()])),
  MetadataKey: t.Optional(t.Intersect([MetadataKeyStringSchema, t.Unknown()])),
  MetadataValue: t.Optional(t.Intersect([MetadataValueStringSchema, t.Unknown()])),
})

export const MetadataKeyValuePairSchema = t.Object(
  {
    MetadataKey: t.Optional(t.Intersect([MetadataKeyStringSchema, t.Unknown()])),
    MetadataValue: t.Optional(t.Intersect([MetadataValueStringSchema, t.Unknown()])),
  },
  { description: 'A structure containing a key value pair for metadata.' },
)

export const PutSchemaVersionMetadataInputSchema = t.Object(
  {
    SchemaId: t.Optional(t.Intersect([SchemaIdSchema, t.Unknown()])),
    SchemaVersionNumber: t.Optional(t.Intersect([SchemaVersionNumberSchema, t.Unknown()])),
    SchemaVersionId: t.Optional(t.Intersect([SchemaVersionIdStringSchema, t.Unknown()])),
    MetadataKeyValue: t.Intersect([MetadataKeyValuePairSchema, t.Unknown()]),
  },
  { title: 'PutSchemaVersionMetadataInput' },
)

export const PutWorkflowRunPropertiesResponseSchema = t.Object({})

export const PutWorkflowRunPropertiesRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    RunId: t.Intersect([IdStringSchema, t.Unknown()]),
    RunProperties: t.Intersect([WorkflowRunPropertiesSchema, t.Unknown()]),
  },
  { title: 'PutWorkflowRunPropertiesRequest' },
)

export const OtherMetadataValueListItemSchema = t.Object(
  {
    MetadataValue: t.Optional(t.Intersect([MetadataValueStringSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([CreatedTimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A structure containing other metadata for a schema version belonging to the same metadata key.',
  },
)

export const OtherMetadataValueListSchema = t.Array(OtherMetadataValueListItemSchema)

export const MetadataInfoSchema = t.Object(
  {
    MetadataValue: t.Optional(t.Intersect([MetadataValueStringSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([CreatedTimestampSchema, t.Unknown()])),
    OtherMetadataValueList: t.Optional(t.Intersect([OtherMetadataValueListSchema, t.Unknown()])),
  },
  { description: 'A structure containing metadata information for a schema version.' },
)

export const MetadataInfoMapSchema = t.Record(t.String(), MetadataInfoSchema)

export const QuerySchemaVersionMetadataResponseSchema = t.Object({
  MetadataInfoMap: t.Optional(t.Intersect([MetadataInfoMapSchema, t.Unknown()])),
  SchemaVersionId: t.Optional(t.Intersect([SchemaVersionIdStringSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([SchemaRegistryTokenStringSchema, t.Unknown()])),
})

export const MetadataListSchema = t.Array(MetadataKeyValuePairSchema)

export const QuerySchemaVersionMetadataMaxResultsSchema = t.Integer({ minimum: 1, maximum: 50 })

export const QuerySchemaVersionMetadataInputSchema = t.Object(
  {
    SchemaId: t.Optional(t.Intersect([SchemaIdSchema, t.Unknown()])),
    SchemaVersionNumber: t.Optional(t.Intersect([SchemaVersionNumberSchema, t.Unknown()])),
    SchemaVersionId: t.Optional(t.Intersect([SchemaVersionIdStringSchema, t.Unknown()])),
    MetadataList: t.Optional(t.Intersect([MetadataListSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([QuerySchemaVersionMetadataMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([SchemaRegistryTokenStringSchema, t.Unknown()])),
  },
  { title: 'QuerySchemaVersionMetadataInput' },
)

export const RegisterSchemaVersionResponseSchema = t.Object({
  SchemaVersionId: t.Optional(t.Intersect([SchemaVersionIdStringSchema, t.Unknown()])),
  VersionNumber: t.Optional(t.Intersect([VersionLongNumberSchema, t.Unknown()])),
  Status: t.Optional(t.Intersect([SchemaVersionStatusSchema, t.Unknown()])),
})

export const RegisterSchemaVersionInputSchema = t.Object(
  {
    SchemaId: t.Intersect([SchemaIdSchema, t.Unknown()]),
    SchemaDefinition: t.Intersect([SchemaDefinitionStringSchema, t.Unknown()]),
  },
  { title: 'RegisterSchemaVersionInput' },
)

export const RemoveSchemaVersionMetadataResponseSchema = t.Object({
  SchemaArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  SchemaName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  RegistryName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  LatestVersion: t.Optional(t.Intersect([LatestSchemaVersionBooleanSchema, t.Unknown()])),
  VersionNumber: t.Optional(t.Intersect([VersionLongNumberSchema, t.Unknown()])),
  SchemaVersionId: t.Optional(t.Intersect([SchemaVersionIdStringSchema, t.Unknown()])),
  MetadataKey: t.Optional(t.Intersect([MetadataKeyStringSchema, t.Unknown()])),
  MetadataValue: t.Optional(t.Intersect([MetadataValueStringSchema, t.Unknown()])),
})

export const RemoveSchemaVersionMetadataInputSchema = t.Object(
  {
    SchemaId: t.Optional(t.Intersect([SchemaIdSchema, t.Unknown()])),
    SchemaVersionNumber: t.Optional(t.Intersect([SchemaVersionNumberSchema, t.Unknown()])),
    SchemaVersionId: t.Optional(t.Intersect([SchemaVersionIdStringSchema, t.Unknown()])),
    MetadataKeyValue: t.Intersect([MetadataKeyValuePairSchema, t.Unknown()]),
  },
  { title: 'RemoveSchemaVersionMetadataInput' },
)

export const ResetJobBookmarkResponseSchema = t.Object({
  JobBookmarkEntry: t.Optional(t.Intersect([JobBookmarkEntrySchema, t.Unknown()])),
})

export const ResetJobBookmarkRequestSchema = t.Object(
  {
    JobName: t.Intersect([JobNameSchema, t.Unknown()]),
    RunId: t.Optional(t.Intersect([RunIdSchema, t.Unknown()])),
  },
  { title: 'ResetJobBookmarkRequest' },
)

export const NodeIdListSchema = t.Array(NameStringSchema)

export const ResumeWorkflowRunResponseSchema = t.Object({
  RunId: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
  NodeIds: t.Optional(t.Intersect([NodeIdListSchema, t.Unknown()])),
})

export const ResumeWorkflowRunRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    RunId: t.Intersect([IdStringSchema, t.Unknown()]),
    NodeIds: t.Intersect([NodeIdListSchema, t.Unknown()]),
  },
  { title: 'ResumeWorkflowRunRequest' },
)

export const ConcurrentRunsExceededExceptionSchema = t.Unknown()

export const IllegalWorkflowStateExceptionSchema = t.Unknown()

export const RunStatementResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
})

export const OrchestrationStatementCodeStringSchema = t.String({ maxLength: 68000 })

export const RunStatementRequestSchema = t.Object(
  {
    SessionId: t.Intersect([NameStringSchema, t.Unknown()]),
    Code: t.Intersect([OrchestrationStatementCodeStringSchema, t.Unknown()]),
    RequestOrigin: t.Optional(t.Intersect([OrchestrationNameStringSchema, t.Unknown()])),
  },
  { title: 'RunStatementRequest' },
)

export const SearchTablesResponseSchema = t.Object({
  NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
  TableList: t.Optional(t.Intersect([TableListSchema, t.Unknown()])),
})

export const ComparatorSchema = t.UnionEnum(
  ['EQUALS', 'GREATER_THAN', 'LESS_THAN', 'GREATER_THAN_EQUALS', 'LESS_THAN_EQUALS'],
  { default: undefined },
)

export const PropertyPredicateSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([ValueStringSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([ValueStringSchema, t.Unknown()])),
    Comparator: t.Optional(t.Intersect([ComparatorSchema, t.Unknown()])),
  },
  { description: 'Defines a property predicate.' },
)

export const SearchPropertyPredicatesSchema = t.Array(PropertyPredicateSchema)

export const SortSchema = t.UnionEnum(['ASC', 'DESC'], { default: undefined })

export const SortCriterionSchema = t.Object(
  {
    FieldName: t.Optional(t.Intersect([ValueStringSchema, t.Unknown()])),
    Sort: t.Optional(t.Intersect([SortSchema, t.Unknown()])),
  },
  { description: 'Specifies a field to sort by and a sort order.' },
)

export const SortCriteriaSchema = t.Array(SortCriterionSchema, { minItems: 0, maxItems: 1 })

export const SearchTablesRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([TokenSchema, t.Unknown()])),
    Filters: t.Optional(t.Intersect([SearchPropertyPredicatesSchema, t.Unknown()])),
    SearchText: t.Optional(t.Intersect([ValueStringSchema, t.Unknown()])),
    SortCriteria: t.Optional(t.Intersect([SortCriteriaSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PageSizeSchema, t.Unknown()])),
    ResourceShareType: t.Optional(t.Intersect([ResourceShareTypeSchema, t.Unknown()])),
  },
  { title: 'SearchTablesRequest' },
)

export const StartBlueprintRunResponseSchema = t.Object({
  RunId: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
})

export const StartBlueprintRunRequestSchema = t.Object(
  {
    BlueprintName: t.Intersect([OrchestrationNameStringSchema, t.Unknown()]),
    Parameters: t.Optional(t.Intersect([BlueprintParametersSchema, t.Unknown()])),
    RoleArn: t.Intersect([OrchestrationIAMRoleArnSchema, t.Unknown()]),
  },
  { title: 'StartBlueprintRunRequest' },
)

export const IllegalBlueprintStateExceptionSchema = t.Unknown()

export const StartCrawlerResponseSchema = t.Object({})

export const StartCrawlerRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'StartCrawlerRequest' },
)

export const StartCrawlerScheduleResponseSchema = t.Object({})

export const StartCrawlerScheduleRequestSchema = t.Object(
  { CrawlerName: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'StartCrawlerScheduleRequest' },
)

export const SchedulerRunningExceptionSchema = t.Unknown()

export const NoScheduleExceptionSchema = t.Unknown()

export const StartDataQualityRuleRecommendationRunResponseSchema = t.Object({
  RunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
})

export const StartDataQualityRuleRecommendationRunRequestSchema = t.Object(
  {
    DataSource: t.Intersect([DataSourceSchema, t.Unknown()]),
    Role: t.Intersect([RoleStringSchema, t.Unknown()]),
    NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    CreatedRulesetName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
  },
  { title: 'StartDataQualityRuleRecommendationRunRequest' },
)

export const StartDataQualityRulesetEvaluationRunResponseSchema = t.Object({
  RunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
})

export const StartDataQualityRulesetEvaluationRunRequestSchema = t.Object(
  {
    DataSource: t.Intersect([DataSourceSchema, t.Unknown()]),
    Role: t.Intersect([RoleStringSchema, t.Unknown()]),
    NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    ClientToken: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
    AdditionalRunOptions: t.Optional(
      t.Intersect([DataQualityEvaluationRunAdditionalRunOptionsSchema, t.Unknown()]),
    ),
    RulesetNames: t.Intersect([RulesetNamesSchema, t.Unknown()]),
    AdditionalDataSources: t.Optional(t.Intersect([DataSourceMapSchema, t.Unknown()])),
  },
  { title: 'StartDataQualityRulesetEvaluationRunRequest' },
)

export const StartExportLabelsTaskRunResponseSchema = t.Object({
  TaskRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
})

export const StartExportLabelsTaskRunRequestSchema = t.Object(
  {
    TransformId: t.Intersect([HashStringSchema, t.Unknown()]),
    OutputS3Path: t.Intersect([UriStringSchema, t.Unknown()]),
  },
  { title: 'StartExportLabelsTaskRunRequest' },
)

export const StartImportLabelsTaskRunResponseSchema = t.Object({
  TaskRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
})

export const StartImportLabelsTaskRunRequestSchema = t.Object(
  {
    TransformId: t.Intersect([HashStringSchema, t.Unknown()]),
    InputS3Path: t.Intersect([UriStringSchema, t.Unknown()]),
    ReplaceAllLabels: t.Optional(t.Intersect([ReplaceBooleanSchema, t.Unknown()])),
  },
  { title: 'StartImportLabelsTaskRunRequest' },
)

export const StartJobRunResponseSchema = t.Object({
  JobRunId: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
})

export const StartJobRunRequestSchema = t.Object(
  {
    JobName: t.Intersect([NameStringSchema, t.Unknown()]),
    JobRunId: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
    Arguments: t.Optional(t.Intersect([GenericMapSchema, t.Unknown()])),
    AllocatedCapacity: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    SecurityConfiguration: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    NotificationProperty: t.Optional(t.Intersect([NotificationPropertySchema, t.Unknown()])),
    WorkerType: t.Optional(t.Intersect([WorkerTypeSchema, t.Unknown()])),
    NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    ExecutionClass: t.Optional(t.Intersect([ExecutionClassSchema, t.Unknown()])),
  },
  { title: 'StartJobRunRequest' },
)

export const StartMLEvaluationTaskRunResponseSchema = t.Object({
  TaskRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
})

export const StartMLEvaluationTaskRunRequestSchema = t.Object(
  { TransformId: t.Intersect([HashStringSchema, t.Unknown()]) },
  { title: 'StartMLEvaluationTaskRunRequest' },
)

export const MLTransformNotReadyExceptionSchema = t.Unknown()

export const StartMLLabelingSetGenerationTaskRunResponseSchema = t.Object({
  TaskRunId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
})

export const StartMLLabelingSetGenerationTaskRunRequestSchema = t.Object(
  {
    TransformId: t.Intersect([HashStringSchema, t.Unknown()]),
    OutputS3Path: t.Intersect([UriStringSchema, t.Unknown()]),
  },
  { title: 'StartMLLabelingSetGenerationTaskRunRequest' },
)

export const StartTriggerResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const StartTriggerRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'StartTriggerRequest' },
)

export const StartWorkflowRunResponseSchema = t.Object({
  RunId: t.Optional(t.Intersect([IdStringSchema, t.Unknown()])),
})

export const StartWorkflowRunRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    RunProperties: t.Optional(t.Intersect([WorkflowRunPropertiesSchema, t.Unknown()])),
  },
  { title: 'StartWorkflowRunRequest' },
)

export const StopCrawlerResponseSchema = t.Object({})

export const StopCrawlerRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'StopCrawlerRequest' },
)

export const CrawlerNotRunningExceptionSchema = t.Unknown()

export const CrawlerStoppingExceptionSchema = t.Unknown()

export const StopCrawlerScheduleResponseSchema = t.Object({})

export const StopCrawlerScheduleRequestSchema = t.Object(
  { CrawlerName: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'StopCrawlerScheduleRequest' },
)

export const SchedulerNotRunningExceptionSchema = t.Unknown()

export const StopSessionResponseSchema = t.Object({
  Id: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const StopSessionRequestSchema = t.Object(
  {
    Id: t.Intersect([NameStringSchema, t.Unknown()]),
    RequestOrigin: t.Optional(t.Intersect([OrchestrationNameStringSchema, t.Unknown()])),
  },
  { title: 'StopSessionRequest' },
)

export const StopTriggerResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const StopTriggerRequestSchema = t.Object(
  { Name: t.Intersect([NameStringSchema, t.Unknown()]) },
  { title: 'StopTriggerRequest' },
)

export const StopWorkflowRunResponseSchema = t.Object({})

export const StopWorkflowRunRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    RunId: t.Intersect([IdStringSchema, t.Unknown()]),
  },
  { title: 'StopWorkflowRunRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([GlueResourceArnSchema, t.Unknown()]),
    TagsToAdd: t.Intersect([TagsMapSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagKeysListSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 50 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([GlueResourceArnSchema, t.Unknown()]),
    TagsToRemove: t.Intersect([TagKeysListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateBlueprintResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const UpdateBlueprintRequestSchema = t.Object(
  {
    Name: t.Intersect([OrchestrationNameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([Generic512CharStringSchema, t.Unknown()])),
    BlueprintLocation: t.Intersect([OrchestrationS3LocationSchema, t.Unknown()]),
  },
  { title: 'UpdateBlueprintRequest' },
)

export const UpdateClassifierResponseSchema = t.Object({})

export const UpdateGrokClassifierRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Classification: t.Optional(t.Intersect([ClassificationSchema, t.Unknown()])),
    GrokPattern: t.Optional(t.Intersect([GrokPatternSchema, t.Unknown()])),
    CustomPatterns: t.Optional(t.Intersect([CustomPatternsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies a grok classifier to update when passed to <code>UpdateClassifier</code>.',
  },
)

export const UpdateXMLClassifierRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Classification: t.Optional(t.Intersect([ClassificationSchema, t.Unknown()])),
    RowTag: t.Optional(t.Intersect([RowTagSchema, t.Unknown()])),
  },
  { description: 'Specifies an XML classifier to be updated.' },
)

export const UpdateJsonClassifierRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    JsonPath: t.Optional(t.Intersect([JsonPathSchema, t.Unknown()])),
  },
  { description: 'Specifies a JSON classifier to be updated.' },
)

export const UpdateCsvClassifierRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Delimiter: t.Optional(t.Intersect([CsvColumnDelimiterSchema, t.Unknown()])),
    QuoteSymbol: t.Optional(t.Intersect([CsvQuoteSymbolSchema, t.Unknown()])),
    ContainsHeader: t.Optional(t.Intersect([CsvHeaderOptionSchema, t.Unknown()])),
    Header: t.Optional(t.Intersect([CsvHeaderSchema, t.Unknown()])),
    DisableValueTrimming: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    AllowSingleColumn: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    CustomDatatypeConfigured: t.Optional(t.Intersect([NullableBooleanSchema, t.Unknown()])),
    CustomDatatypes: t.Optional(t.Intersect([CustomDatatypesSchema, t.Unknown()])),
  },
  { description: 'Specifies a custom CSV classifier to be updated.' },
)

export const UpdateClassifierRequestSchema = t.Object(
  {
    GrokClassifier: t.Optional(t.Intersect([UpdateGrokClassifierRequestSchema, t.Unknown()])),
    XMLClassifier: t.Optional(t.Intersect([UpdateXMLClassifierRequestSchema, t.Unknown()])),
    JsonClassifier: t.Optional(t.Intersect([UpdateJsonClassifierRequestSchema, t.Unknown()])),
    CsvClassifier: t.Optional(t.Intersect([UpdateCsvClassifierRequestSchema, t.Unknown()])),
  },
  { title: 'UpdateClassifierRequest' },
)

export const VersionMismatchExceptionSchema = t.Unknown()

export const ColumnStatisticsErrorSchema = t.Object(
  {
    ColumnStatistics: t.Optional(t.Intersect([ColumnStatisticsSchema, t.Unknown()])),
    Error: t.Optional(t.Intersect([ErrorDetailSchema, t.Unknown()])),
  },
  {
    description:
      'Encapsulates a <code>ColumnStatistics</code> object that failed and the reason for failure.',
  },
)

export const ColumnStatisticsErrorsSchema = t.Array(ColumnStatisticsErrorSchema)

export const UpdateColumnStatisticsForPartitionResponseSchema = t.Object({
  Errors: t.Optional(t.Intersect([ColumnStatisticsErrorsSchema, t.Unknown()])),
})

export const UpdateColumnStatisticsListSchema = t.Array(ColumnStatisticsSchema, {
  minItems: 0,
  maxItems: 25,
})

export const UpdateColumnStatisticsForPartitionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    PartitionValues: t.Intersect([ValueStringListSchema, t.Unknown()]),
    ColumnStatisticsList: t.Intersect([UpdateColumnStatisticsListSchema, t.Unknown()]),
  },
  { title: 'UpdateColumnStatisticsForPartitionRequest' },
)

export const UpdateColumnStatisticsForTableResponseSchema = t.Object({
  Errors: t.Optional(t.Intersect([ColumnStatisticsErrorsSchema, t.Unknown()])),
})

export const UpdateColumnStatisticsForTableRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    ColumnStatisticsList: t.Intersect([UpdateColumnStatisticsListSchema, t.Unknown()]),
  },
  { title: 'UpdateColumnStatisticsForTableRequest' },
)

export const UpdateConnectionResponseSchema = t.Object({})

export const UpdateConnectionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    ConnectionInput: t.Intersect([ConnectionInputSchema, t.Unknown()]),
  },
  { title: 'UpdateConnectionRequest' },
)

export const UpdateCrawlerResponseSchema = t.Object({})

export const DescriptionStringRemovableSchema = t.String({ minLength: 0, maxLength: 2048 })

export const UpdateCrawlerRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Role: t.Optional(t.Intersect([RoleSchema, t.Unknown()])),
    DatabaseName: t.Optional(t.Intersect([DatabaseNameSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringRemovableSchema, t.Unknown()])),
    Targets: t.Optional(t.Intersect([CrawlerTargetsSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([CronExpressionSchema, t.Unknown()])),
    Classifiers: t.Optional(t.Intersect([ClassifierNameListSchema, t.Unknown()])),
    TablePrefix: t.Optional(t.Intersect([TablePrefixSchema, t.Unknown()])),
    SchemaChangePolicy: t.Optional(t.Intersect([SchemaChangePolicySchema, t.Unknown()])),
    RecrawlPolicy: t.Optional(t.Intersect([RecrawlPolicySchema, t.Unknown()])),
    LineageConfiguration: t.Optional(t.Intersect([LineageConfigurationSchema, t.Unknown()])),
    LakeFormationConfiguration: t.Optional(
      t.Intersect([LakeFormationConfigurationSchema, t.Unknown()]),
    ),
    Configuration: t.Optional(t.Intersect([CrawlerConfigurationSchema, t.Unknown()])),
    CrawlerSecurityConfiguration: t.Optional(
      t.Intersect([CrawlerSecurityConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateCrawlerRequest' },
)

export const UpdateCrawlerScheduleResponseSchema = t.Object({})

export const UpdateCrawlerScheduleRequestSchema = t.Object(
  {
    CrawlerName: t.Intersect([NameStringSchema, t.Unknown()]),
    Schedule: t.Optional(t.Intersect([CronExpressionSchema, t.Unknown()])),
  },
  { title: 'UpdateCrawlerScheduleRequest' },
)

export const UpdateDataQualityRulesetResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
  Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  Ruleset: t.Optional(t.Intersect([DataQualityRulesetStringSchema, t.Unknown()])),
})

export const UpdateDataQualityRulesetRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Ruleset: t.Optional(t.Intersect([DataQualityRulesetStringSchema, t.Unknown()])),
  },
  { title: 'UpdateDataQualityRulesetRequest' },
)

export const UpdateDatabaseResponseSchema = t.Object({})

export const UpdateDatabaseRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    DatabaseInput: t.Intersect([DatabaseInputSchema, t.Unknown()]),
  },
  { title: 'UpdateDatabaseRequest' },
)

export const UpdateDevEndpointResponseSchema = t.Object({})

export const DevEndpointCustomLibrariesSchema = t.Object(
  {
    ExtraPythonLibsS3Path: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    ExtraJarsS3Path: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'Custom libraries to be loaded into a development endpoint.' },
)

export const UpdateDevEndpointRequestSchema = t.Object(
  {
    EndpointName: t.Intersect([GenericStringSchema, t.Unknown()]),
    PublicKey: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    AddPublicKeys: t.Optional(t.Intersect([PublicKeysListSchema, t.Unknown()])),
    DeletePublicKeys: t.Optional(t.Intersect([PublicKeysListSchema, t.Unknown()])),
    CustomLibraries: t.Optional(t.Intersect([DevEndpointCustomLibrariesSchema, t.Unknown()])),
    UpdateEtlLibraries: t.Optional(t.Intersect([BooleanValueSchema, t.Unknown()])),
    DeleteArguments: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
    AddArguments: t.Optional(t.Intersect([MapValueSchema, t.Unknown()])),
  },
  { title: 'UpdateDevEndpointRequest' },
)

export const UpdateJobResponseSchema = t.Object({
  JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const JobUpdateSchema = t.Object(
  {
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    LogUri: t.Optional(t.Intersect([UriStringSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleStringSchema, t.Unknown()])),
    ExecutionProperty: t.Optional(t.Intersect([ExecutionPropertySchema, t.Unknown()])),
    Command: t.Optional(t.Intersect([JobCommandSchema, t.Unknown()])),
    DefaultArguments: t.Optional(t.Intersect([GenericMapSchema, t.Unknown()])),
    NonOverridableArguments: t.Optional(t.Intersect([GenericMapSchema, t.Unknown()])),
    Connections: t.Optional(t.Intersect([ConnectionsListSchema, t.Unknown()])),
    MaxRetries: t.Optional(t.Intersect([MaxRetriesSchema, t.Unknown()])),
    AllocatedCapacity: t.Optional(t.Intersect([IntegerValueSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    WorkerType: t.Optional(t.Intersect([WorkerTypeSchema, t.Unknown()])),
    NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    SecurityConfiguration: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    NotificationProperty: t.Optional(t.Intersect([NotificationPropertySchema, t.Unknown()])),
    GlueVersion: t.Optional(t.Intersect([GlueVersionStringSchema, t.Unknown()])),
    CodeGenConfigurationNodes: t.Optional(
      t.Intersect([CodeGenConfigurationNodesSchema, t.Unknown()]),
    ),
    ExecutionClass: t.Optional(t.Intersect([ExecutionClassSchema, t.Unknown()])),
    SourceControlDetails: t.Optional(t.Intersect([SourceControlDetailsSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies information used to update an existing job definition. The previous job definition is completely overwritten by this information.',
  },
)

export const UpdateJobRequestSchema = t.Object(
  {
    JobName: t.Intersect([NameStringSchema, t.Unknown()]),
    JobUpdate: t.Intersect([JobUpdateSchema, t.Unknown()]),
  },
  { title: 'UpdateJobRequest' },
)

export const UpdateJobFromSourceControlResponseSchema = t.Object({
  JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const CommitIdStringSchema = t.String({ minLength: 1, maxLength: 40 })

export const AuthTokenStringSchema = t.String({ minLength: 1, maxLength: 255 })

export const UpdateJobFromSourceControlRequestSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Provider: t.Optional(t.Intersect([SourceControlProviderSchema, t.Unknown()])),
    RepositoryName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    RepositoryOwner: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    BranchName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Folder: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    CommitId: t.Optional(t.Intersect([CommitIdStringSchema, t.Unknown()])),
    AuthStrategy: t.Optional(t.Intersect([SourceControlAuthStrategySchema, t.Unknown()])),
    AuthToken: t.Optional(t.Intersect([AuthTokenStringSchema, t.Unknown()])),
  },
  { title: 'UpdateJobFromSourceControlRequest' },
)

export const UpdateMLTransformResponseSchema = t.Object({
  TransformId: t.Optional(t.Intersect([HashStringSchema, t.Unknown()])),
})

export const UpdateMLTransformRequestSchema = t.Object(
  {
    TransformId: t.Intersect([HashStringSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Parameters: t.Optional(t.Intersect([TransformParametersSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([RoleStringSchema, t.Unknown()])),
    GlueVersion: t.Optional(t.Intersect([GlueVersionStringSchema, t.Unknown()])),
    MaxCapacity: t.Optional(t.Intersect([NullableDoubleSchema, t.Unknown()])),
    WorkerType: t.Optional(t.Intersect([WorkerTypeSchema, t.Unknown()])),
    NumberOfWorkers: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Timeout: t.Optional(t.Intersect([TimeoutSchema, t.Unknown()])),
    MaxRetries: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  },
  { title: 'UpdateMLTransformRequest' },
)

export const UpdatePartitionResponseSchema = t.Object({})

export const UpdatePartitionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableName: t.Intersect([NameStringSchema, t.Unknown()]),
    PartitionValueList: t.Intersect([BoundedPartitionValueListSchema, t.Unknown()]),
    PartitionInput: t.Intersect([PartitionInputSchema, t.Unknown()]),
  },
  { title: 'UpdatePartitionRequest' },
)

export const UpdateRegistryResponseSchema = t.Object({
  RegistryName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  RegistryArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
})

export const UpdateRegistryInputSchema = t.Object(
  {
    RegistryId: t.Intersect([RegistryIdSchema, t.Unknown()]),
    Description: t.Intersect([DescriptionStringSchema, t.Unknown()]),
  },
  { title: 'UpdateRegistryInput' },
)

export const UpdateSchemaResponseSchema = t.Object({
  SchemaArn: t.Optional(t.Intersect([GlueResourceArnSchema, t.Unknown()])),
  SchemaName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
  RegistryName: t.Optional(t.Intersect([SchemaRegistryNameStringSchema, t.Unknown()])),
})

export const UpdateSchemaInputSchema = t.Object(
  {
    SchemaId: t.Intersect([SchemaIdSchema, t.Unknown()]),
    SchemaVersionNumber: t.Optional(t.Intersect([SchemaVersionNumberSchema, t.Unknown()])),
    Compatibility: t.Optional(t.Intersect([CompatibilitySchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
  },
  { title: 'UpdateSchemaInput' },
)

export const UpdateSourceControlFromJobResponseSchema = t.Object({
  JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const UpdateSourceControlFromJobRequestSchema = t.Object(
  {
    JobName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Provider: t.Optional(t.Intersect([SourceControlProviderSchema, t.Unknown()])),
    RepositoryName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    RepositoryOwner: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    BranchName: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Folder: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    CommitId: t.Optional(t.Intersect([CommitIdStringSchema, t.Unknown()])),
    AuthStrategy: t.Optional(t.Intersect([SourceControlAuthStrategySchema, t.Unknown()])),
    AuthToken: t.Optional(t.Intersect([AuthTokenStringSchema, t.Unknown()])),
  },
  { title: 'UpdateSourceControlFromJobRequest' },
)

export const UpdateTableResponseSchema = t.Object({})

export const UpdateTableRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    TableInput: t.Intersect([TableInputSchema, t.Unknown()]),
    SkipArchive: t.Optional(t.Intersect([BooleanNullableSchema, t.Unknown()])),
    TransactionId: t.Optional(t.Intersect([TransactionIdStringSchema, t.Unknown()])),
    VersionId: t.Optional(t.Intersect([VersionStringSchema, t.Unknown()])),
  },
  { title: 'UpdateTableRequest' },
)

export const UpdateTriggerResponseSchema = t.Object({
  Trigger: t.Optional(t.Intersect([TriggerSchema, t.Unknown()])),
})

export const TriggerUpdateSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
    Description: t.Optional(t.Intersect([DescriptionStringSchema, t.Unknown()])),
    Schedule: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Actions: t.Optional(t.Intersect([ActionListSchema, t.Unknown()])),
    Predicate: t.Optional(t.Intersect([PredicateSchema, t.Unknown()])),
    EventBatchingCondition: t.Optional(t.Intersect([EventBatchingConditionSchema, t.Unknown()])),
  },
  {
    description:
      'A structure used to provide information used to update a trigger. This object updates the previous trigger definition by overwriting it completely.',
  },
)

export const UpdateTriggerRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    TriggerUpdate: t.Intersect([TriggerUpdateSchema, t.Unknown()]),
  },
  { title: 'UpdateTriggerRequest' },
)

export const UpdateUserDefinedFunctionResponseSchema = t.Object({})

export const UpdateUserDefinedFunctionRequestSchema = t.Object(
  {
    CatalogId: t.Optional(t.Intersect([CatalogIdStringSchema, t.Unknown()])),
    DatabaseName: t.Intersect([NameStringSchema, t.Unknown()]),
    FunctionName: t.Intersect([NameStringSchema, t.Unknown()]),
    FunctionInput: t.Intersect([UserDefinedFunctionInputSchema, t.Unknown()]),
  },
  { title: 'UpdateUserDefinedFunctionRequest' },
)

export const UpdateWorkflowResponseSchema = t.Object({
  Name: t.Optional(t.Intersect([NameStringSchema, t.Unknown()])),
})

export const UpdateWorkflowRequestSchema = t.Object(
  {
    Name: t.Intersect([NameStringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DefaultRunProperties: t.Optional(t.Intersect([WorkflowRunPropertiesSchema, t.Unknown()])),
    MaxConcurrentRuns: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
  },
  { title: 'UpdateWorkflowRequest' },
)

export const AdditionalOptionKeysSchema = t.Literal('performanceTuning.caching')

export const ConnectionPropertyKeySchema = t.UnionEnum(
  [
    'HOST',
    'PORT',
    'USERNAME',
    'PASSWORD',
    'ENCRYPTED_PASSWORD',
    'JDBC_DRIVER_JAR_URI',
    'JDBC_DRIVER_CLASS_NAME',
    'JDBC_ENGINE',
    'JDBC_ENGINE_VERSION',
    'CONFIG_FILES',
    'INSTANCE_ID',
    'JDBC_CONNECTION_URL',
    'JDBC_ENFORCE_SSL',
    'CUSTOM_JDBC_CERT',
    'SKIP_CUSTOM_JDBC_CERT_VALIDATION',
    'CUSTOM_JDBC_CERT_STRING',
    'CONNECTION_URL',
    'KAFKA_BOOTSTRAP_SERVERS',
    'KAFKA_SSL_ENABLED',
    'KAFKA_CUSTOM_CERT',
    'KAFKA_SKIP_CUSTOM_CERT_VALIDATION',
    'KAFKA_CLIENT_KEYSTORE',
    'KAFKA_CLIENT_KEYSTORE_PASSWORD',
    'KAFKA_CLIENT_KEY_PASSWORD',
    'ENCRYPTED_KAFKA_CLIENT_KEYSTORE_PASSWORD',
    'ENCRYPTED_KAFKA_CLIENT_KEY_PASSWORD',
    'SECRET_ID',
    'CONNECTOR_URL',
    'CONNECTOR_TYPE',
    'CONNECTOR_CLASS_NAME',
    'KAFKA_SASL_MECHANISM',
    'KAFKA_SASL_SCRAM_USERNAME',
    'KAFKA_SASL_SCRAM_PASSWORD',
    'KAFKA_SASL_SCRAM_SECRETS_ARN',
    'ENCRYPTED_KAFKA_SASL_SCRAM_PASSWORD',
    'KAFKA_SASL_GSSAPI_KEYTAB',
    'KAFKA_SASL_GSSAPI_KRB5_CONF',
    'KAFKA_SASL_GSSAPI_SERVICE',
    'KAFKA_SASL_GSSAPI_PRINCIPAL',
  ],
  { default: undefined },
)

export const JDBCDataTypeSchema = t.UnionEnum(
  [
    'ARRAY',
    'BIGINT',
    'BINARY',
    'BIT',
    'BLOB',
    'BOOLEAN',
    'CHAR',
    'CLOB',
    'DATALINK',
    'DATE',
    'DECIMAL',
    'DISTINCT',
    'DOUBLE',
    'FLOAT',
    'INTEGER',
    'JAVA_OBJECT',
    'LONGNVARCHAR',
    'LONGVARBINARY',
    'LONGVARCHAR',
    'NCHAR',
    'NCLOB',
    'NULL',
    'NUMERIC',
    'NVARCHAR',
    'OTHER',
    'REAL',
    'REF',
    'REF_CURSOR',
    'ROWID',
    'SMALLINT',
    'SQLXML',
    'STRUCT',
    'TIME',
    'TIME_WITH_TIMEZONE',
    'TIMESTAMP',
    'TIMESTAMP_WITH_TIMEZONE',
    'TINYINT',
    'VARBINARY',
    'VARCHAR',
  ],
  { default: undefined },
)

export const KeyStringSchema = t.String({ minLength: 1, maxLength: 255 })
