import { t } from 'elysia'

export const MessageIdSchema = t.String({ pattern: '\\p{ASCII}*', minLength: 1, maxLength: 128 })

export const ErrorCodeSchema = t.String()

export const ErrorMessageSchema = t.String()

export const BatchPutMessageErrorEntrySchema = t.Object(
  {
    messageId: t.Optional(t.Intersect([MessageIdSchema, t.Unknown()])),
    errorCode: t.Optional(t.Intersect([ErrorCodeSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
  },
  { description: 'Contains informations about errors.' },
)

export const BatchPutMessageErrorEntriesSchema = t.Array(BatchPutMessageErrorEntrySchema)

export const BatchPutMessageResponseSchema = t.Object({
  batchPutMessageErrorEntries: t.Optional(
    t.Intersect([BatchPutMessageErrorEntriesSchema, t.Unknown()]),
  ),
})

export const MessagePayloadSchema = t.String()

export const MessageSchema = t.Object(
  {
    messageId: t.Intersect([MessageIdSchema, t.Unknown()]),
    payload: t.Intersect([MessagePayloadSchema, t.Unknown()]),
  },
  { description: 'Information about a message.' },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const InvalidRequestExceptionSchema = t.Unknown()

export const InternalFailureExceptionSchema = t.Unknown()

export const ServiceUnavailableExceptionSchema = t.Unknown()

export const ThrottlingExceptionSchema = t.Unknown()

export const CancelPipelineReprocessingResponseSchema = t.Object({})

export const ChannelNameSchema = t.String({
  pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
  minLength: 1,
  maxLength: 128,
})

export const ChannelArnSchema = t.String()

export const UnlimitedRetentionPeriodSchema = t.Boolean()

export const RetentionPeriodInDaysSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const RetentionPeriodSchema = t.Object(
  {
    unlimited: t.Optional(t.Intersect([UnlimitedRetentionPeriodSchema, t.Unknown()])),
    numberOfDays: t.Optional(t.Intersect([RetentionPeriodInDaysSchema, t.Unknown()])),
  },
  { description: 'How long, in days, message data is kept.' },
)

export const CreateChannelResponseSchema = t.Object({
  channelName: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
  channelArn: t.Optional(t.Intersect([ChannelArnSchema, t.Unknown()])),
  retentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
})

export const ServiceManagedChannelS3StorageSchema = t.Object(
  {},
  {
    description:
      "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
  },
)

export const BucketNameSchema = t.String({
  pattern: '^[a-zA-Z0-9.\\-_]*$',
  minLength: 3,
  maxLength: 255,
})

export const S3KeyPrefixSchema = t.String({
  pattern: "^[a-zA-Z0-9!_.*'()/{}:-]*/$",
  minLength: 1,
  maxLength: 255,
})

export const RoleArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const CustomerManagedChannelS3StorageSchema = t.Object(
  {
    bucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    keyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  },
  {
    description:
      "Used to store channel data in an S3 bucket that you manage. If customer-managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
  },
)

export const TagKeySchema = t.String({ minLength: 1, maxLength: 256 })

export const TagValueSchema = t.String({ minLength: 1, maxLength: 256 })

export const TagSchema = t.Object(
  {
    key: t.Intersect([TagKeySchema, t.Unknown()]),
    value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'A set of key-value pairs that are used to manage the resource.' },
)

export const ResourceAlreadyExistsExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const DatasetNameSchema = t.String({
  pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
  minLength: 1,
  maxLength: 128,
})

export const DatasetArnSchema = t.String()

export const CreateDatasetResponseSchema = t.Object({
  datasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
  datasetArn: t.Optional(t.Intersect([DatasetArnSchema, t.Unknown()])),
  retentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
})

export const DatasetActionNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_]+$',
  minLength: 1,
  maxLength: 128,
})

export const SqlQuerySchema = t.String()

export const OffsetSecondsSchema = t.Integer({ maximum: 9007199254740991 })

export const TimeExpressionSchema = t.String()

export const DeltaTimeSchema = t.Object(
  {
    offsetSeconds: t.Intersect([OffsetSecondsSchema, t.Unknown()]),
    timeExpression: t.Intersect([TimeExpressionSchema, t.Unknown()]),
  },
  {
    description:
      'Used to limit data to that which has arrived since the last execution of the action.',
  },
)

export const QueryFilterSchema = t.Object(
  { deltaTime: t.Optional(t.Intersect([DeltaTimeSchema, t.Unknown()])) },
  {
    description:
      'Information that is used to filter message data, to segregate it according to the timeframe in which it arrives.',
  },
)

export const QueryFiltersSchema = t.Array(QueryFilterSchema, { minItems: 0, maxItems: 1 })

export const SqlQueryDatasetActionSchema = t.Object(
  {
    sqlQuery: t.Intersect([SqlQuerySchema, t.Unknown()]),
    filters: t.Optional(t.Intersect([QueryFiltersSchema, t.Unknown()])),
  },
  { description: 'The SQL query to modify the message.' },
)

export const ImageSchema = t.String({ maxLength: 255 })

export const ComputeTypeSchema = t.UnionEnum(['ACU_1', 'ACU_2'], { default: undefined })

export const VolumeSizeInGBSchema = t.Integer({ minimum: 1, maximum: 50 })

export const ResourceConfigurationSchema = t.Object(
  {
    computeType: t.Intersect([ComputeTypeSchema, t.Unknown()]),
    volumeSizeInGB: t.Intersect([VolumeSizeInGBSchema, t.Unknown()]),
  },
  {
    description:
      'The configuration of the resource used to execute the <code>containerAction</code>.',
  },
)

export const VariableNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const StringValueSchema = t.String({ minLength: 0, maxLength: 1024 })

export const DoubleValueSchema = t.Number({ format: 'double' })

export const DatasetContentVersionValueSchema = t.Object(
  { datasetName: t.Intersect([DatasetNameSchema, t.Unknown()]) },
  {
    description:
      'The dataset whose latest contents are used as input to the notebook or application.',
  },
)

export const OutputFileNameSchema = t.String({ pattern: '[\\w\\.-]{1,255}' })

export const OutputFileUriValueSchema = t.Object(
  { fileName: t.Intersect([OutputFileNameSchema, t.Unknown()]) },
  { description: 'The value of the variable as a structure that specifies an output file URI.' },
)

export const VariableSchema = t.Object(
  {
    name: t.Intersect([VariableNameSchema, t.Unknown()]),
    stringValue: t.Optional(t.Intersect([StringValueSchema, t.Unknown()])),
    doubleValue: t.Optional(t.Intersect([DoubleValueSchema, t.Unknown()])),
    datasetContentVersionValue: t.Optional(
      t.Intersect([DatasetContentVersionValueSchema, t.Unknown()]),
    ),
    outputFileUriValue: t.Optional(t.Intersect([OutputFileUriValueSchema, t.Unknown()])),
  },
  {
    description:
      'An instance of a variable to be passed to the <code>containerAction</code> execution. Each variable must have a name and a value given by one of <code>stringValue</code>, <code>datasetContentVersionValue</code>, or <code>outputFileUriValue</code>.',
  },
)

export const VariablesSchema = t.Array(VariableSchema, { minItems: 0, maxItems: 50 })

export const ContainerDatasetActionSchema = t.Object(
  {
    image: t.Intersect([ImageSchema, t.Unknown()]),
    executionRoleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    resourceConfiguration: t.Intersect([ResourceConfigurationSchema, t.Unknown()]),
    variables: t.Optional(t.Intersect([VariablesSchema, t.Unknown()])),
  },
  {
    description:
      'Information required to run the <code>containerAction</code> to produce dataset contents.',
  },
)

export const DatasetActionSchema = t.Object(
  {
    actionName: t.Optional(t.Intersect([DatasetActionNameSchema, t.Unknown()])),
    queryAction: t.Optional(t.Intersect([SqlQueryDatasetActionSchema, t.Unknown()])),
    containerAction: t.Optional(t.Intersect([ContainerDatasetActionSchema, t.Unknown()])),
  },
  {
    description:
      'A <code>DatasetAction</code> object that specifies how dataset contents are automatically created.',
  },
)

export const ScheduleExpressionSchema = t.String()

export const ScheduleSchema = t.Object(
  { expression: t.Optional(t.Intersect([ScheduleExpressionSchema, t.Unknown()])) },
  { description: 'The schedule for when to trigger an update.' },
)

export const TriggeringDatasetSchema = t.Object(
  { name: t.Intersect([DatasetNameSchema, t.Unknown()]) },
  {
    description:
      'Information about the dataset whose content generation triggers the new dataset content generation.',
  },
)

export const DatasetTriggerSchema = t.Object(
  {
    schedule: t.Optional(t.Intersect([ScheduleSchema, t.Unknown()])),
    dataset: t.Optional(t.Intersect([TriggeringDatasetSchema, t.Unknown()])),
  },
  {
    description:
      'The <code>DatasetTrigger</code> that specifies when the dataset is automatically updated.',
  },
)

export const EntryNameSchema = t.String()

export const IotEventsInputNameSchema = t.String({
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 128,
})

export const IotEventsDestinationConfigurationSchema = t.Object(
  {
    inputName: t.Intersect([IotEventsInputNameSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  },
  { description: 'Configuration information for delivery of dataset contents to IoT Events.' },
)

export const BucketKeyExpressionSchema = t.String({
  pattern: "^[a-zA-Z0-9!_.*'()/{}:-]*$",
  minLength: 1,
  maxLength: 255,
})

export const GlueTableNameSchema = t.String({ minLength: 1, maxLength: 150 })

export const GlueDatabaseNameSchema = t.String({ minLength: 1, maxLength: 150 })

export const GlueConfigurationSchema = t.Object(
  {
    tableName: t.Intersect([GlueTableNameSchema, t.Unknown()]),
    databaseName: t.Intersect([GlueDatabaseNameSchema, t.Unknown()]),
  },
  {
    description:
      'Configuration information for coordination with Glue, a fully managed extract, transform and load (ETL) service.',
  },
)

export const S3DestinationConfigurationSchema = t.Object(
  {
    bucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    key: t.Intersect([BucketKeyExpressionSchema, t.Unknown()]),
    glueConfiguration: t.Optional(t.Intersect([GlueConfigurationSchema, t.Unknown()])),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  },
  {
    description:
      'Configuration information for delivery of dataset contents to Amazon Simple Storage Service (Amazon S3).',
  },
)

export const DatasetContentDeliveryDestinationSchema = t.Object(
  {
    iotEventsDestinationConfiguration: t.Optional(
      t.Intersect([IotEventsDestinationConfigurationSchema, t.Unknown()]),
    ),
    s3DestinationConfiguration: t.Optional(
      t.Intersect([S3DestinationConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The destination to which dataset contents are delivered.' },
)

export const DatasetContentDeliveryRuleSchema = t.Object(
  {
    entryName: t.Optional(t.Intersect([EntryNameSchema, t.Unknown()])),
    destination: t.Intersect([DatasetContentDeliveryDestinationSchema, t.Unknown()]),
  },
  {
    description:
      'When dataset contents are created, they are delivered to destination specified here.',
  },
)

export const UnlimitedVersioningSchema = t.Boolean()

export const MaxVersionsSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const LateDataRuleNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_]+$',
  minLength: 1,
  maxLength: 128,
})

export const SessionTimeoutInMinutesSchema = t.Integer({ minimum: 1, maximum: 60 })

export const DeltaTimeSessionWindowConfigurationSchema = t.Object(
  { timeoutInMinutes: t.Intersect([SessionTimeoutInMinutesSchema, t.Unknown()]) },
  {
    description:
      '<p>A structure that contains the configuration information of a delta time session window.</p> <p> <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html"> <code>DeltaTime</code> </a> specifies a time interval. You can use <code>DeltaTime</code> to create dataset contents with data that has arrived in the data store since the last execution. For an example of <code>DeltaTime</code>, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/automate-create-dataset.html#automate-example6"> Creating a SQL dataset with a delta window (CLI)</a> in the <i>IoT Analytics User Guide</i>.</p>',
  },
)

export const LateDataRuleConfigurationSchema = t.Object(
  {
    deltaTimeSessionWindowConfiguration: t.Optional(
      t.Intersect([DeltaTimeSessionWindowConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'The information needed to configure a delta time session window.' },
)

export const LateDataRuleSchema = t.Object(
  {
    ruleName: t.Optional(t.Intersect([LateDataRuleNameSchema, t.Unknown()])),
    ruleConfiguration: t.Intersect([LateDataRuleConfigurationSchema, t.Unknown()]),
  },
  {
    description:
      'A structure that contains the name and configuration information of a late data rule.',
  },
)

export const DatasetContentVersionSchema = t.String({ minLength: 7, maxLength: 36 })

export const CreateDatasetContentResponseSchema = t.Object({
  versionId: t.Optional(t.Intersect([DatasetContentVersionSchema, t.Unknown()])),
})

export const DatastoreNameSchema = t.String({
  pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
  minLength: 1,
  maxLength: 128,
})

export const DatastoreArnSchema = t.String()

export const CreateDatastoreResponseSchema = t.Object({
  datastoreName: t.Optional(t.Intersect([DatastoreNameSchema, t.Unknown()])),
  datastoreArn: t.Optional(t.Intersect([DatastoreArnSchema, t.Unknown()])),
  retentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
})

export const ServiceManagedDatastoreS3StorageSchema = t.Object(
  {},
  {
    description:
      "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
  },
)

export const CustomerManagedDatastoreS3StorageSchema = t.Object(
  {
    bucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    keyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
  },
  {
    description:
      "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
  },
)

export const IotSiteWiseCustomerManagedDatastoreS3StorageSchema = t.Object(
  {
    bucket: t.Intersect([BucketNameSchema, t.Unknown()]),
    keyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
  },
  {
    description:
      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
  },
)

export const DatastoreIotSiteWiseMultiLayerStorageSchema = t.Object(
  {
    customerManagedS3Storage: t.Intersect([
      IotSiteWiseCustomerManagedDatastoreS3StorageSchema,
      t.Unknown(),
    ]),
  },
  {
    description:
      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
  },
)

export const JsonConfigurationSchema = t.Object(
  {},
  { description: 'Contains the configuration information of the JSON format.' },
)

export const ColumnNameSchema = t.String({
  pattern: '^[A-Za-z_]([A-Za-z0-9]*|[A-Za-z0-9][A-Za-z0-9_]*)$',
  minLength: 1,
  maxLength: 255,
})

export const ColumnDataTypeSchema = t.String({ minLength: 1, maxLength: 131072 })

export const ColumnSchema = t.Object(
  {
    name: t.Intersect([ColumnNameSchema, t.Unknown()]),
    type: t.Intersect([ColumnDataTypeSchema, t.Unknown()]),
  },
  { description: 'Contains information about a column that stores your data.' },
)

export const ColumnsSchema = t.Array(ColumnSchema)

export const SchemaDefinitionSchema = t.Object(
  { columns: t.Optional(t.Intersect([ColumnsSchema, t.Unknown()])) },
  { description: 'Information needed to define a schema.' },
)

export const ParquetConfigurationSchema = t.Object(
  { schemaDefinition: t.Optional(t.Intersect([SchemaDefinitionSchema, t.Unknown()])) },
  { description: 'Contains the configuration information of the Parquet format.' },
)

export const PartitionAttributeNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_]+$',
  minLength: 1,
  maxLength: 128,
})

export const PartitionSchema = t.Object(
  { attributeName: t.Intersect([PartitionAttributeNameSchema, t.Unknown()]) },
  { description: ' A partition dimension defined by an attribute. ' },
)

export const TimestampFormatSchema = t.String({
  pattern: "^[a-zA-Z0-9\\s\\[\\]_,.'/:-]*$",
  minLength: 1,
  maxLength: 50,
})

export const TimestampPartitionSchema = t.Object(
  {
    attributeName: t.Intersect([PartitionAttributeNameSchema, t.Unknown()]),
    timestampFormat: t.Optional(t.Intersect([TimestampFormatSchema, t.Unknown()])),
  },
  { description: ' A partition dimension defined by a timestamp attribute. ' },
)

export const DatastorePartitionSchema = t.Object(
  {
    attributePartition: t.Optional(t.Intersect([PartitionSchema, t.Unknown()])),
    timestampPartition: t.Optional(t.Intersect([TimestampPartitionSchema, t.Unknown()])),
  },
  {
    description:
      ' A single dimension to partition a data store. The dimension must be an <code>AttributePartition</code> or a <code>TimestampPartition</code>. ',
  },
)

export const PartitionsSchema = t.Array(DatastorePartitionSchema, { minItems: 0, maxItems: 25 })

export const PipelineNameSchema = t.String({
  pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
  minLength: 1,
  maxLength: 128,
})

export const PipelineArnSchema = t.String()

export const CreatePipelineResponseSchema = t.Object({
  pipelineName: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
  pipelineArn: t.Optional(t.Intersect([PipelineArnSchema, t.Unknown()])),
})

export const ActivityNameSchema = t.String({ minLength: 1, maxLength: 128 })

export const ChannelActivitySchema = t.Object(
  {
    name: t.Intersect([ActivityNameSchema, t.Unknown()]),
    channelName: t.Intersect([ChannelNameSchema, t.Unknown()]),
    next: t.Optional(t.Intersect([ActivityNameSchema, t.Unknown()])),
  },
  { description: 'The activity that determines the source of the messages to be processed.' },
)

export const LambdaNameSchema = t.String({
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 64,
})

export const ActivityBatchSizeSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const LambdaActivitySchema = t.Object(
  {
    name: t.Intersect([ActivityNameSchema, t.Unknown()]),
    lambdaName: t.Intersect([LambdaNameSchema, t.Unknown()]),
    batchSize: t.Intersect([ActivityBatchSizeSchema, t.Unknown()]),
    next: t.Optional(t.Intersect([ActivityNameSchema, t.Unknown()])),
  },
  { description: 'An activity that runs a Lambda function to modify the message.' },
)

export const DatastoreActivitySchema = t.Object(
  {
    name: t.Intersect([ActivityNameSchema, t.Unknown()]),
    datastoreName: t.Intersect([DatastoreNameSchema, t.Unknown()]),
  },
  { description: 'The datastore activity that specifies where to store the processed data.' },
)

export const AttributeNameSchema = t.String({ minLength: 1, maxLength: 256 })

export const AttributeNameMappingSchema = t.Record(t.String(), AttributeNameSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const AddAttributesActivitySchema = t.Object(
  {
    name: t.Intersect([ActivityNameSchema, t.Unknown()]),
    attributes: t.Intersect([AttributeNameMappingSchema, t.Unknown()]),
    next: t.Optional(t.Intersect([ActivityNameSchema, t.Unknown()])),
  },
  {
    description:
      'An activity that adds other attributes based on existing attributes in the message.',
  },
)

export const AttributeNamesSchema = t.Array(AttributeNameSchema, { minItems: 1, maxItems: 50 })

export const RemoveAttributesActivitySchema = t.Object(
  {
    name: t.Intersect([ActivityNameSchema, t.Unknown()]),
    attributes: t.Intersect([AttributeNamesSchema, t.Unknown()]),
    next: t.Optional(t.Intersect([ActivityNameSchema, t.Unknown()])),
  },
  { description: 'An activity that removes attributes from a message.' },
)

export const SelectAttributesActivitySchema = t.Object(
  {
    name: t.Intersect([ActivityNameSchema, t.Unknown()]),
    attributes: t.Intersect([AttributeNamesSchema, t.Unknown()]),
    next: t.Optional(t.Intersect([ActivityNameSchema, t.Unknown()])),
  },
  {
    description:
      'Used to create a new message using only the specified attributes from the original message.',
  },
)

export const FilterExpressionSchema = t.String({ minLength: 1, maxLength: 256 })

export const FilterActivitySchema = t.Object(
  {
    name: t.Intersect([ActivityNameSchema, t.Unknown()]),
    filter: t.Intersect([FilterExpressionSchema, t.Unknown()]),
    next: t.Optional(t.Intersect([ActivityNameSchema, t.Unknown()])),
  },
  { description: 'An activity that filters a message based on its attributes.' },
)

export const MathExpressionSchema = t.String({ minLength: 1, maxLength: 256 })

export const MathActivitySchema = t.Object(
  {
    name: t.Intersect([ActivityNameSchema, t.Unknown()]),
    attribute: t.Intersect([AttributeNameSchema, t.Unknown()]),
    math: t.Intersect([MathExpressionSchema, t.Unknown()]),
    next: t.Optional(t.Intersect([ActivityNameSchema, t.Unknown()])),
  },
  {
    description:
      "An activity that computes an arithmetic expression using the message's attributes.",
  },
)

export const DeviceRegistryEnrichActivitySchema = t.Object(
  {
    name: t.Intersect([ActivityNameSchema, t.Unknown()]),
    attribute: t.Intersect([AttributeNameSchema, t.Unknown()]),
    thingName: t.Intersect([AttributeNameSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    next: t.Optional(t.Intersect([ActivityNameSchema, t.Unknown()])),
  },
  { description: 'An activity that adds data from the IoT device registry to your message.' },
)

export const DeviceShadowEnrichActivitySchema = t.Object(
  {
    name: t.Intersect([ActivityNameSchema, t.Unknown()]),
    attribute: t.Intersect([AttributeNameSchema, t.Unknown()]),
    thingName: t.Intersect([AttributeNameSchema, t.Unknown()]),
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    next: t.Optional(t.Intersect([ActivityNameSchema, t.Unknown()])),
  },
  {
    description:
      'An activity that adds information from the IoT Device Shadow service to a message.',
  },
)

export const PipelineActivitySchema = t.Object(
  {
    channel: t.Optional(t.Intersect([ChannelActivitySchema, t.Unknown()])),
    lambda: t.Optional(t.Intersect([LambdaActivitySchema, t.Unknown()])),
    datastore: t.Optional(t.Intersect([DatastoreActivitySchema, t.Unknown()])),
    addAttributes: t.Optional(t.Intersect([AddAttributesActivitySchema, t.Unknown()])),
    removeAttributes: t.Optional(t.Intersect([RemoveAttributesActivitySchema, t.Unknown()])),
    selectAttributes: t.Optional(t.Intersect([SelectAttributesActivitySchema, t.Unknown()])),
    filter: t.Optional(t.Intersect([FilterActivitySchema, t.Unknown()])),
    math: t.Optional(t.Intersect([MathActivitySchema, t.Unknown()])),
    deviceRegistryEnrich: t.Optional(
      t.Intersect([DeviceRegistryEnrichActivitySchema, t.Unknown()]),
    ),
    deviceShadowEnrich: t.Optional(t.Intersect([DeviceShadowEnrichActivitySchema, t.Unknown()])),
  },
  { description: 'An activity that performs a transformation on a message.' },
)

export const ChannelStorageSchema = t.Object(
  {
    serviceManagedS3: t.Optional(t.Intersect([ServiceManagedChannelS3StorageSchema, t.Unknown()])),
    customerManagedS3: t.Optional(
      t.Intersect([CustomerManagedChannelS3StorageSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
  },
)

export const ChannelStatusSchema = t.UnionEnum(['CREATING', 'ACTIVE', 'DELETING'], {
  default: undefined,
})

export const TimestampSchema = t.Date()

export const ChannelSchema = t.Object(
  {
    name: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
    storage: t.Optional(t.Intersect([ChannelStorageSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([ChannelArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ChannelStatusSchema, t.Unknown()])),
    retentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastMessageArrivalTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A collection of data from an MQTT topic. Channels archive the raw, unprocessed messages before publishing the data to a pipeline.',
  },
)

export const SizeInBytesSchema = t.Number({ format: 'double' })

export const EstimatedResourceSizeSchema = t.Object(
  {
    estimatedSizeInBytes: t.Optional(t.Intersect([SizeInBytesSchema, t.Unknown()])),
    estimatedOn: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'The estimated size of the resource.' },
)

export const ChannelStatisticsSchema = t.Object(
  { size: t.Optional(t.Intersect([EstimatedResourceSizeSchema, t.Unknown()])) },
  { description: 'Statistics information about the channel.' },
)

export const DescribeChannelResponseSchema = t.Object({
  channel: t.Optional(t.Intersect([ChannelSchema, t.Unknown()])),
  statistics: t.Optional(t.Intersect([ChannelStatisticsSchema, t.Unknown()])),
})

export const DatasetActionsSchema = t.Array(DatasetActionSchema, { minItems: 1, maxItems: 1 })

export const DatasetTriggersSchema = t.Array(DatasetTriggerSchema, { minItems: 0, maxItems: 5 })

export const DatasetContentDeliveryRulesSchema = t.Array(DatasetContentDeliveryRuleSchema, {
  minItems: 0,
  maxItems: 20,
})

export const DatasetStatusSchema = t.UnionEnum(['CREATING', 'ACTIVE', 'DELETING'], {
  default: undefined,
})

export const VersioningConfigurationSchema = t.Object(
  {
    unlimited: t.Optional(t.Intersect([UnlimitedVersioningSchema, t.Unknown()])),
    maxVersions: t.Optional(t.Intersect([MaxVersionsSchema, t.Unknown()])),
  },
  { description: 'Information about the versioning of dataset contents.' },
)

export const LateDataRulesSchema = t.Array(LateDataRuleSchema, { minItems: 1, maxItems: 1 })

export const DatasetSchema = t.Object(
  {
    name: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([DatasetArnSchema, t.Unknown()])),
    actions: t.Optional(t.Intersect([DatasetActionsSchema, t.Unknown()])),
    triggers: t.Optional(t.Intersect([DatasetTriggersSchema, t.Unknown()])),
    contentDeliveryRules: t.Optional(t.Intersect([DatasetContentDeliveryRulesSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DatasetStatusSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    retentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
    versioningConfiguration: t.Optional(t.Intersect([VersioningConfigurationSchema, t.Unknown()])),
    lateDataRules: t.Optional(t.Intersect([LateDataRulesSchema, t.Unknown()])),
  },
  { description: 'Information about a dataset.' },
)

export const DescribeDatasetResponseSchema = t.Object({
  dataset: t.Optional(t.Intersect([DatasetSchema, t.Unknown()])),
})

export const DatastoreStorageSchema = t.Object(
  {
    serviceManagedS3: t.Optional(
      t.Intersect([ServiceManagedDatastoreS3StorageSchema, t.Unknown()]),
    ),
    customerManagedS3: t.Optional(
      t.Intersect([CustomerManagedDatastoreS3StorageSchema, t.Unknown()]),
    ),
    iotSiteWiseMultiLayerStorage: t.Optional(
      t.Intersect([DatastoreIotSiteWiseMultiLayerStorageSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
  },
)

export const DatastoreStatusSchema = t.UnionEnum(['CREATING', 'ACTIVE', 'DELETING'], {
  default: undefined,
})

export const FileFormatConfigurationSchema = t.Object(
  {
    jsonConfiguration: t.Optional(t.Intersect([JsonConfigurationSchema, t.Unknown()])),
    parquetConfiguration: t.Optional(t.Intersect([ParquetConfigurationSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
  },
)

export const DatastorePartitionsSchema = t.Object(
  { partitions: t.Optional(t.Intersect([PartitionsSchema, t.Unknown()])) },
  { description: ' Contains information about the partition dimensions in a data store. ' },
)

export const DatastoreSchema = t.Object(
  {
    name: t.Optional(t.Intersect([DatastoreNameSchema, t.Unknown()])),
    storage: t.Optional(t.Intersect([DatastoreStorageSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([DatastoreArnSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DatastoreStatusSchema, t.Unknown()])),
    retentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastMessageArrivalTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    fileFormatConfiguration: t.Optional(t.Intersect([FileFormatConfigurationSchema, t.Unknown()])),
    datastorePartitions: t.Optional(t.Intersect([DatastorePartitionsSchema, t.Unknown()])),
  },
  { description: 'Information about a data store.' },
)

export const DatastoreStatisticsSchema = t.Object(
  { size: t.Optional(t.Intersect([EstimatedResourceSizeSchema, t.Unknown()])) },
  { description: 'Statistical information about the data store.' },
)

export const DescribeDatastoreResponseSchema = t.Object({
  datastore: t.Optional(t.Intersect([DatastoreSchema, t.Unknown()])),
  statistics: t.Optional(t.Intersect([DatastoreStatisticsSchema, t.Unknown()])),
})

export const LoggingLevelSchema = t.Literal('ERROR')

export const LoggingEnabledSchema = t.Boolean()

export const LoggingOptionsSchema = t.Object(
  {
    roleArn: t.Intersect([RoleArnSchema, t.Unknown()]),
    level: t.Intersect([LoggingLevelSchema, t.Unknown()]),
    enabled: t.Intersect([LoggingEnabledSchema, t.Unknown()]),
  },
  { description: 'Information about logging options.' },
)

export const DescribeLoggingOptionsResponseSchema = t.Object({
  loggingOptions: t.Optional(t.Intersect([LoggingOptionsSchema, t.Unknown()])),
})

export const PipelineActivitiesSchema = t.Array(PipelineActivitySchema, {
  minItems: 1,
  maxItems: 25,
})

export const ReprocessingIdSchema = t.String()

export const ReprocessingStatusSchema = t.UnionEnum(
  ['RUNNING', 'SUCCEEDED', 'CANCELLED', 'FAILED'],
  { default: undefined },
)

export const ReprocessingSummarySchema = t.Object(
  {
    id: t.Optional(t.Intersect([ReprocessingIdSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ReprocessingStatusSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Information about pipeline reprocessing.' },
)

export const ReprocessingSummariesSchema = t.Array(ReprocessingSummarySchema)

export const PipelineSchema = t.Object(
  {
    name: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
    arn: t.Optional(t.Intersect([PipelineArnSchema, t.Unknown()])),
    activities: t.Optional(t.Intersect([PipelineActivitiesSchema, t.Unknown()])),
    reprocessingSummaries: t.Optional(t.Intersect([ReprocessingSummariesSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Contains information about a pipeline.' },
)

export const DescribePipelineResponseSchema = t.Object({
  pipeline: t.Optional(t.Intersect([PipelineSchema, t.Unknown()])),
})

export const PresignedURISchema = t.String()

export const DatasetEntrySchema = t.Object(
  {
    entryName: t.Optional(t.Intersect([EntryNameSchema, t.Unknown()])),
    dataURI: t.Optional(t.Intersect([PresignedURISchema, t.Unknown()])),
  },
  { description: 'The reference to a dataset entry.' },
)

export const DatasetEntriesSchema = t.Array(DatasetEntrySchema)

export const DatasetContentStateSchema = t.UnionEnum(['CREATING', 'SUCCEEDED', 'FAILED'], {
  default: undefined,
})

export const ReasonSchema = t.String()

export const DatasetContentStatusSchema = t.Object(
  {
    state: t.Optional(t.Intersect([DatasetContentStateSchema, t.Unknown()])),
    reason: t.Optional(t.Intersect([ReasonSchema, t.Unknown()])),
  },
  { description: 'The state of the dataset contents and the reason they are in this state.' },
)

export const GetDatasetContentResponseSchema = t.Object({
  entries: t.Optional(t.Intersect([DatasetEntriesSchema, t.Unknown()])),
  timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([DatasetContentStatusSchema, t.Unknown()])),
})

export const ServiceManagedChannelS3StorageSummarySchema = t.Object(
  {},
  { description: 'Used to store channel data in an S3 bucket managed by IoT Analytics.' },
)

export const CustomerManagedChannelS3StorageSummarySchema = t.Object(
  {
    bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    keyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { description: 'Used to store channel data in an S3 bucket that you manage.' },
)

export const ChannelStorageSummarySchema = t.Object(
  {
    serviceManagedS3: t.Optional(
      t.Intersect([ServiceManagedChannelS3StorageSummarySchema, t.Unknown()]),
    ),
    customerManagedS3: t.Optional(
      t.Intersect([CustomerManagedChannelS3StorageSummarySchema, t.Unknown()]),
    ),
  },
  { description: 'Where channel data is stored.' },
)

export const ChannelSummarySchema = t.Object(
  {
    channelName: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
    channelStorage: t.Optional(t.Intersect([ChannelStorageSummarySchema, t.Unknown()])),
    status: t.Optional(t.Intersect([ChannelStatusSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastMessageArrivalTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A summary of information about a channel.' },
)

export const ChannelSummariesSchema = t.Array(ChannelSummarySchema)

export const NextTokenSchema = t.String()

export const ListChannelsResponseSchema = t.Object({
  channelSummaries: t.Optional(t.Intersect([ChannelSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DatasetContentSummarySchema = t.Object(
  {
    version: t.Optional(t.Intersect([DatasetContentVersionSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DatasetContentStatusSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    scheduleTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    completionTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Summary information about dataset contents.' },
)

export const DatasetContentSummariesSchema = t.Array(DatasetContentSummarySchema)

export const ListDatasetContentsResponseSchema = t.Object({
  datasetContentSummaries: t.Optional(t.Intersect([DatasetContentSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DatasetActionTypeSchema = t.UnionEnum(['QUERY', 'CONTAINER'], { default: undefined })

export const DatasetActionSummarySchema = t.Object(
  {
    actionName: t.Optional(t.Intersect([DatasetActionNameSchema, t.Unknown()])),
    actionType: t.Optional(t.Intersect([DatasetActionTypeSchema, t.Unknown()])),
  },
  {
    description: "Information about the action that automatically creates the dataset's contents.",
  },
)

export const DatasetActionSummariesSchema = t.Array(DatasetActionSummarySchema, {
  minItems: 1,
  maxItems: 1,
})

export const DatasetSummarySchema = t.Object(
  {
    datasetName: t.Optional(t.Intersect([DatasetNameSchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DatasetStatusSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    triggers: t.Optional(t.Intersect([DatasetTriggersSchema, t.Unknown()])),
    actions: t.Optional(t.Intersect([DatasetActionSummariesSchema, t.Unknown()])),
  },
  { description: 'A summary of information about a dataset.' },
)

export const DatasetSummariesSchema = t.Array(DatasetSummarySchema)

export const ListDatasetsResponseSchema = t.Object({
  datasetSummaries: t.Optional(t.Intersect([DatasetSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ServiceManagedDatastoreS3StorageSummarySchema = t.Object(
  {},
  { description: 'Contains information about the data store that is managed by IoT Analytics.' },
)

export const CustomerManagedDatastoreS3StorageSummarySchema = t.Object(
  {
    bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    keyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
    roleArn: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
  },
  { description: 'Contains information about the data store that you manage.' },
)

export const IotSiteWiseCustomerManagedDatastoreS3StorageSummarySchema = t.Object(
  {
    bucket: t.Optional(t.Intersect([BucketNameSchema, t.Unknown()])),
    keyPrefix: t.Optional(t.Intersect([S3KeyPrefixSchema, t.Unknown()])),
  },
  {
    description:
      ' Contains information about the data store that you manage, which stores data used by IoT SiteWise. ',
  },
)

export const DatastoreIotSiteWiseMultiLayerStorageSummarySchema = t.Object(
  {
    customerManagedS3Storage: t.Optional(
      t.Intersect([IotSiteWiseCustomerManagedDatastoreS3StorageSummarySchema, t.Unknown()]),
    ),
  },
  {
    description:
      ' Contains information about the data store that you manage, which stores data used by IoT SiteWise. ',
  },
)

export const DatastoreStorageSummarySchema = t.Object(
  {
    serviceManagedS3: t.Optional(
      t.Intersect([ServiceManagedDatastoreS3StorageSummarySchema, t.Unknown()]),
    ),
    customerManagedS3: t.Optional(
      t.Intersect([CustomerManagedDatastoreS3StorageSummarySchema, t.Unknown()]),
    ),
    iotSiteWiseMultiLayerStorage: t.Optional(
      t.Intersect([DatastoreIotSiteWiseMultiLayerStorageSummarySchema, t.Unknown()]),
    ),
  },
  { description: 'Contains information about your data store.' },
)

export const FileFormatTypeSchema = t.UnionEnum(['JSON', 'PARQUET'], { default: undefined })

export const DatastoreSummarySchema = t.Object(
  {
    datastoreName: t.Optional(t.Intersect([DatastoreNameSchema, t.Unknown()])),
    datastoreStorage: t.Optional(t.Intersect([DatastoreStorageSummarySchema, t.Unknown()])),
    status: t.Optional(t.Intersect([DatastoreStatusSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastMessageArrivalTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    fileFormatType: t.Optional(t.Intersect([FileFormatTypeSchema, t.Unknown()])),
    datastorePartitions: t.Optional(t.Intersect([DatastorePartitionsSchema, t.Unknown()])),
  },
  { description: 'A summary of information about a data store.' },
)

export const DatastoreSummariesSchema = t.Array(DatastoreSummarySchema)

export const ListDatastoresResponseSchema = t.Object({
  datastoreSummaries: t.Optional(t.Intersect([DatastoreSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const PipelineSummarySchema = t.Object(
  {
    pipelineName: t.Optional(t.Intersect([PipelineNameSchema, t.Unknown()])),
    reprocessingSummaries: t.Optional(t.Intersect([ReprocessingSummariesSchema, t.Unknown()])),
    creationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdateTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'A summary of information about a pipeline.' },
)

export const PipelineSummariesSchema = t.Array(PipelineSummarySchema)

export const ListPipelinesResponseSchema = t.Object({
  pipelineSummaries: t.Optional(t.Intersect([PipelineSummariesSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const TagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 50 })

export const ListTagsForResourceResponseSchema = t.Object({
  tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
})

export const MessagePayloadsSchema = t.Array(MessagePayloadSchema, { minItems: 1, maxItems: 10 })

export const LogResultSchema = t.String()

export const RunPipelineActivityResponseSchema = t.Object({
  payloads: t.Optional(t.Intersect([MessagePayloadsSchema, t.Unknown()])),
  logResult: t.Optional(t.Intersect([LogResultSchema, t.Unknown()])),
})

export const SampleChannelDataResponseSchema = t.Object({
  payloads: t.Optional(t.Intersect([MessagePayloadsSchema, t.Unknown()])),
})

export const StartPipelineReprocessingResponseSchema = t.Object({
  reprocessingId: t.Optional(t.Intersect([ReprocessingIdSchema, t.Unknown()])),
})

export const S3PathChannelMessageSchema = t.String({
  pattern: "^[a-zA-Z0-9/_!'(){}\\*\\s\\.\\-\\=\\:]+$",
  minLength: 1,
  maxLength: 1024,
})

export const S3PathChannelMessagesSchema = t.Array(S3PathChannelMessageSchema, {
  minItems: 1,
  maxItems: 100,
})

export const TagResourceResponseSchema = t.Object({})

export const UntagResourceResponseSchema = t.Object({})

export const MessagesSchema = t.Array(MessageSchema)

export const BatchPutMessageRequestSchema = t.Object(
  {
    channelName: t.Intersect([ChannelNameSchema, t.Unknown()]),
    messages: t.Intersect([MessagesSchema, t.Unknown()]),
  },
  { title: 'BatchPutMessageRequest' },
)

export const CancelPipelineReprocessingRequestSchema = t.Object(
  {},
  { title: 'CancelPipelineReprocessingRequest' },
)

export const ChannelMessagesSchema = t.Object(
  { s3Paths: t.Optional(t.Intersect([S3PathChannelMessagesSchema, t.Unknown()])) },
  { description: 'Specifies one or more sets of channel messages.' },
)

export const CreateChannelRequestSchema = t.Object(
  {
    channelName: t.Intersect([ChannelNameSchema, t.Unknown()]),
    channelStorage: t.Optional(t.Intersect([ChannelStorageSchema, t.Unknown()])),
    retentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreateChannelRequest' },
)

export const CreateDatasetContentRequestSchema = t.Object(
  { versionId: t.Optional(t.Intersect([DatasetContentVersionSchema, t.Unknown()])) },
  { title: 'CreateDatasetContentRequest' },
)

export const CreateDatasetRequestSchema = t.Object(
  {
    datasetName: t.Intersect([DatasetNameSchema, t.Unknown()]),
    actions: t.Intersect([DatasetActionsSchema, t.Unknown()]),
    triggers: t.Optional(t.Intersect([DatasetTriggersSchema, t.Unknown()])),
    contentDeliveryRules: t.Optional(t.Intersect([DatasetContentDeliveryRulesSchema, t.Unknown()])),
    retentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
    versioningConfiguration: t.Optional(t.Intersect([VersioningConfigurationSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    lateDataRules: t.Optional(t.Intersect([LateDataRulesSchema, t.Unknown()])),
  },
  { title: 'CreateDatasetRequest' },
)

export const CreateDatastoreRequestSchema = t.Object(
  {
    datastoreName: t.Intersect([DatastoreNameSchema, t.Unknown()]),
    datastoreStorage: t.Optional(t.Intersect([DatastoreStorageSchema, t.Unknown()])),
    retentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
    fileFormatConfiguration: t.Optional(t.Intersect([FileFormatConfigurationSchema, t.Unknown()])),
    datastorePartitions: t.Optional(t.Intersect([DatastorePartitionsSchema, t.Unknown()])),
  },
  { title: 'CreateDatastoreRequest' },
)

export const CreatePipelineRequestSchema = t.Object(
  {
    pipelineName: t.Intersect([PipelineNameSchema, t.Unknown()]),
    pipelineActivities: t.Intersect([PipelineActivitiesSchema, t.Unknown()]),
    tags: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  { title: 'CreatePipelineRequest' },
)

export const DeleteChannelRequestSchema = t.Object({}, { title: 'DeleteChannelRequest' })

export const DeleteDatasetContentRequestSchema = t.Object(
  {},
  { title: 'DeleteDatasetContentRequest' },
)

export const DeleteDatasetRequestSchema = t.Object({}, { title: 'DeleteDatasetRequest' })

export const DeleteDatastoreRequestSchema = t.Object({}, { title: 'DeleteDatastoreRequest' })

export const DeletePipelineRequestSchema = t.Object({}, { title: 'DeletePipelineRequest' })

export const IncludeStatisticsFlagSchema = t.Boolean()

export const DescribeChannelRequestSchema = t.Object({}, { title: 'DescribeChannelRequest' })

export const DescribeDatasetRequestSchema = t.Object({}, { title: 'DescribeDatasetRequest' })

export const DescribeDatastoreRequestSchema = t.Object({}, { title: 'DescribeDatastoreRequest' })

export const DescribeLoggingOptionsRequestSchema = t.Object(
  {},
  { title: 'DescribeLoggingOptionsRequest' },
)

export const DescribePipelineRequestSchema = t.Object({}, { title: 'DescribePipelineRequest' })

export const EndTimeSchema = t.Date()

export const GetDatasetContentRequestSchema = t.Object({}, { title: 'GetDatasetContentRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 250 })

export const ListChannelsRequestSchema = t.Object({}, { title: 'ListChannelsRequest' })

export const ListDatasetContentsRequestSchema = t.Object(
  {},
  { title: 'ListDatasetContentsRequest' },
)

export const ListDatasetsRequestSchema = t.Object({}, { title: 'ListDatasetsRequest' })

export const ListDatastoresRequestSchema = t.Object({}, { title: 'ListDatastoresRequest' })

export const ListPipelinesRequestSchema = t.Object({}, { title: 'ListPipelinesRequest' })

export const ResourceArnSchema = t.String({ minLength: 20, maxLength: 2048 })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const MaxMessagesSchema = t.Integer({ minimum: 1, maximum: 10 })

export const PutLoggingOptionsRequestSchema = t.Object(
  { loggingOptions: t.Intersect([LoggingOptionsSchema, t.Unknown()]) },
  { title: 'PutLoggingOptionsRequest' },
)

export const RunPipelineActivityRequestSchema = t.Object(
  {
    pipelineActivity: t.Intersect([PipelineActivitySchema, t.Unknown()]),
    payloads: t.Intersect([MessagePayloadsSchema, t.Unknown()]),
  },
  { title: 'RunPipelineActivityRequest' },
)

export const StartTimeSchema = t.Date()

export const SampleChannelDataRequestSchema = t.Object({}, { title: 'SampleChannelDataRequest' })

export const StartPipelineReprocessingRequestSchema = t.Object(
  {
    startTime: t.Optional(t.Intersect([StartTimeSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([EndTimeSchema, t.Unknown()])),
    channelMessages: t.Optional(t.Intersect([ChannelMessagesSchema, t.Unknown()])),
  },
  { title: 'StartPipelineReprocessingRequest' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagResourceRequestSchema = t.Object(
  { tags: t.Intersect([TagListSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateChannelRequestSchema = t.Object(
  {
    channelStorage: t.Optional(t.Intersect([ChannelStorageSchema, t.Unknown()])),
    retentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
  },
  { title: 'UpdateChannelRequest' },
)

export const UpdateDatasetRequestSchema = t.Object(
  {
    actions: t.Intersect([DatasetActionsSchema, t.Unknown()]),
    triggers: t.Optional(t.Intersect([DatasetTriggersSchema, t.Unknown()])),
    contentDeliveryRules: t.Optional(t.Intersect([DatasetContentDeliveryRulesSchema, t.Unknown()])),
    retentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
    versioningConfiguration: t.Optional(t.Intersect([VersioningConfigurationSchema, t.Unknown()])),
    lateDataRules: t.Optional(t.Intersect([LateDataRulesSchema, t.Unknown()])),
  },
  { title: 'UpdateDatasetRequest' },
)

export const UpdateDatastoreRequestSchema = t.Object(
  {
    retentionPeriod: t.Optional(t.Intersect([RetentionPeriodSchema, t.Unknown()])),
    datastoreStorage: t.Optional(t.Intersect([DatastoreStorageSchema, t.Unknown()])),
    fileFormatConfiguration: t.Optional(t.Intersect([FileFormatConfigurationSchema, t.Unknown()])),
  },
  { title: 'UpdateDatastoreRequest' },
)

export const UpdatePipelineRequestSchema = t.Object(
  { pipelineActivities: t.Intersect([PipelineActivitiesSchema, t.Unknown()]) },
  { title: 'UpdatePipelineRequest' },
)
