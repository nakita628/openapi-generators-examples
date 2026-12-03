import { Type, type Static } from 'typebox'

export const MessageIdSchema = Type.String({ pattern: '\\p{ASCII}*', minLength: 1, maxLength: 128 })

export type MessageId = Static<typeof MessageIdSchema>

export const ErrorCodeSchema = Type.String()

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorMessageSchema = Type.String()

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const BatchPutMessageErrorEntrySchema = Type.Object(
  {
    messageId: Type.Optional(
      Type.Intersect([
        MessageIdSchema,
        Type.Any({
          description:
            'The ID of the message that caused the error. See the value corresponding to the <code>messageId</code> key in the message object.',
        }),
      ]),
    ),
    errorCode: Type.Optional(
      Type.Intersect([
        ErrorCodeSchema,
        Type.Any({ description: 'The code associated with the error.' }),
      ]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'The message associated with the error.' }),
      ]),
    ),
  },
  { description: 'Contains informations about errors.' },
)

export type BatchPutMessageErrorEntry = Static<typeof BatchPutMessageErrorEntrySchema>

export const BatchPutMessageErrorEntriesSchema = Type.Array(BatchPutMessageErrorEntrySchema)

export type BatchPutMessageErrorEntries = Static<typeof BatchPutMessageErrorEntriesSchema>

export const BatchPutMessageResponseSchema = Type.Object({
  batchPutMessageErrorEntries: Type.Optional(
    Type.Intersect([
      BatchPutMessageErrorEntriesSchema,
      Type.Any({
        description: 'A list of any errors encountered when sending the messages to the channel.',
      }),
    ]),
  ),
})

export type BatchPutMessageResponse = Static<typeof BatchPutMessageResponseSchema>

export const MessagePayloadSchema = Type.String()

export type MessagePayload = Static<typeof MessagePayloadSchema>

export const MessageSchema = Type.Object(
  {
    messageId: Type.Intersect([
      MessageIdSchema,
      Type.Any({
        description:
          'The ID you want to assign to the message. Each <code>messageId</code> must be unique within each batch sent.',
      }),
    ]),
    payload: Type.Intersect([
      MessagePayloadSchema,
      Type.Any({
        description:
          'The payload of the message. This can be a JSON string or a base64-encoded string representing binary data, in which case you must decode it by means of a pipeline activity.',
      }),
    ]),
  },
  { description: 'Information about a message.' },
)

export type Message = Static<typeof MessageSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const InvalidRequestExceptionSchema = Type.Any()

export type InvalidRequestException = Static<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = Type.Any()

export type InternalFailureException = Static<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = Type.Any()

export type ServiceUnavailableException = Static<typeof ServiceUnavailableExceptionSchema>

export const ThrottlingExceptionSchema = Type.Any()

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const CancelPipelineReprocessingResponseSchema = Type.Object({})

export type CancelPipelineReprocessingResponse = Static<
  typeof CancelPipelineReprocessingResponseSchema
>

export const ChannelNameSchema = Type.String({
  pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
  minLength: 1,
  maxLength: 128,
})

export type ChannelName = Static<typeof ChannelNameSchema>

export const ChannelArnSchema = Type.String()

export type ChannelArn = Static<typeof ChannelArnSchema>

export const UnlimitedRetentionPeriodSchema = Type.Boolean()

export type UnlimitedRetentionPeriod = Static<typeof UnlimitedRetentionPeriodSchema>

export const RetentionPeriodInDaysSchema = Type.Integer({ minimum: 1 })

export type RetentionPeriodInDays = Static<typeof RetentionPeriodInDaysSchema>

export const RetentionPeriodSchema = Type.Object(
  {
    unlimited: Type.Optional(
      Type.Intersect([
        UnlimitedRetentionPeriodSchema,
        Type.Any({ description: 'If true, message data is kept indefinitely.' }),
      ]),
    ),
    numberOfDays: Type.Optional(
      Type.Intersect([
        RetentionPeriodInDaysSchema,
        Type.Any({
          description:
            'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
        }),
      ]),
    ),
  },
  { description: 'How long, in days, message data is kept.' },
)

export type RetentionPeriod = Static<typeof RetentionPeriodSchema>

export const CreateChannelResponseSchema = Type.Object({
  channelName: Type.Optional(
    Type.Intersect([ChannelNameSchema, Type.Any({ description: 'The name of the channel.' })]),
  ),
  channelArn: Type.Optional(
    Type.Intersect([ChannelArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
  ),
  retentionPeriod: Type.Optional(
    Type.Intersect([
      RetentionPeriodSchema,
      Type.Any({ description: 'How long, in days, message data is kept for the channel.' }),
    ]),
  ),
})

export type CreateChannelResponse = Static<typeof CreateChannelResponseSchema>

export const ServiceManagedChannelS3StorageSchema = Type.Object(
  {},
  {
    description:
      "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
  },
)

export type ServiceManagedChannelS3Storage = Static<typeof ServiceManagedChannelS3StorageSchema>

export const BucketNameSchema = Type.String({
  pattern: '^[a-zA-Z0-9.\\-_]*$',
  minLength: 3,
  maxLength: 255,
})

export type BucketName = Static<typeof BucketNameSchema>

export const S3KeyPrefixSchema = Type.String({
  pattern: "^[a-zA-Z0-9!_.*'()/{}:-]*/$",
  minLength: 1,
  maxLength: 255,
})

export type S3KeyPrefix = Static<typeof S3KeyPrefixSchema>

export const RoleArnSchema = Type.String({ minLength: 20, maxLength: 2048 })

export type RoleArn = Static<typeof RoleArnSchema>

export const CustomerManagedChannelS3StorageSchema = Type.Object(
  {
    bucket: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: 'The name of the S3 bucket in which channel data is stored.' }),
    ]),
    keyPrefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({
          description:
            '(Optional) The prefix used to create the keys of the channel data objects. Each object in an S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/).',
        }),
      ]),
    ),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
      }),
    ]),
  },
  {
    description:
      "Used to store channel data in an S3 bucket that you manage. If customer-managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
  },
)

export type CustomerManagedChannelS3Storage = Static<typeof CustomerManagedChannelS3StorageSchema>

export const TagKeySchema = Type.String({ minLength: 1, maxLength: 256 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ minLength: 1, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    key: Type.Intersect([TagKeySchema, Type.Any({ description: "The tag's key." })]),
    value: Type.Intersect([TagValueSchema, Type.Any({ description: "The tag's value." })]),
  },
  { description: 'A set of key-value pairs that are used to manage the resource.' },
)

export type Tag = Static<typeof TagSchema>

export const ResourceAlreadyExistsExceptionSchema = Type.Any()

export type ResourceAlreadyExistsException = Static<typeof ResourceAlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any()

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const DatasetNameSchema = Type.String({
  pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
  minLength: 1,
  maxLength: 128,
})

export type DatasetName = Static<typeof DatasetNameSchema>

export const DatasetArnSchema = Type.String()

export type DatasetArn = Static<typeof DatasetArnSchema>

export const CreateDatasetResponseSchema = Type.Object({
  datasetName: Type.Optional(
    Type.Intersect([DatasetNameSchema, Type.Any({ description: 'The name of the dataset.' })]),
  ),
  datasetArn: Type.Optional(
    Type.Intersect([DatasetArnSchema, Type.Any({ description: 'The ARN of the dataset.' })]),
  ),
  retentionPeriod: Type.Optional(
    Type.Intersect([
      RetentionPeriodSchema,
      Type.Any({ description: 'How long, in days, dataset contents are kept for the dataset.' }),
    ]),
  ),
})

export type CreateDatasetResponse = Static<typeof CreateDatasetResponseSchema>

export const DatasetActionNameSchema = Type.String({
  pattern: '^[a-zA-Z0-9_]+$',
  minLength: 1,
  maxLength: 128,
})

export type DatasetActionName = Static<typeof DatasetActionNameSchema>

export const SqlQuerySchema = Type.String()

export type SqlQuery = Static<typeof SqlQuerySchema>

export const OffsetSecondsSchema = Type.Integer()

export type OffsetSeconds = Static<typeof OffsetSecondsSchema>

export const TimeExpressionSchema = Type.String()

export type TimeExpression = Static<typeof TimeExpressionSchema>

export const DeltaTimeSchema = Type.Object(
  {
    offsetSeconds: Type.Intersect([
      OffsetSecondsSchema,
      Type.Any({
        description:
          'The number of seconds of estimated in-flight lag time of message data. When you create dataset contents using message data from a specified timeframe, some message data might still be in flight when processing begins, and so do not arrive in time to be processed. Use this field to make allowances for the in flight time of your message data, so that data not processed from a previous timeframe is included with the next timeframe. Otherwise, missed message data would be excluded from processing during the next timeframe too, because its timestamp places it within the previous timeframe.',
      }),
    ]),
    timeExpression: Type.Intersect([
      TimeExpressionSchema,
      Type.Any({
        description:
          'An expression by which the time of the message data might be determined. This can be the name of a timestamp field or a SQL expression that is used to derive the time the message data was generated.',
      }),
    ]),
  },
  {
    description:
      'Used to limit data to that which has arrived since the last execution of the action.',
  },
)

export type DeltaTime = Static<typeof DeltaTimeSchema>

export const QueryFilterSchema = Type.Object(
  {
    deltaTime: Type.Optional(
      Type.Intersect([
        DeltaTimeSchema,
        Type.Any({
          description:
            'Used to limit data to that which has arrived since the last execution of the action.',
        }),
      ]),
    ),
  },
  {
    description:
      'Information that is used to filter message data, to segregate it according to the timeframe in which it arrives.',
  },
)

export type QueryFilter = Static<typeof QueryFilterSchema>

export const QueryFiltersSchema = Type.Array(QueryFilterSchema, { minItems: 0, maxItems: 1 })

export type QueryFilters = Static<typeof QueryFiltersSchema>

export const SqlQueryDatasetActionSchema = Type.Object(
  {
    sqlQuery: Type.Intersect([SqlQuerySchema, Type.Any({ description: 'A SQL query string.' })]),
    filters: Type.Optional(
      Type.Intersect([
        QueryFiltersSchema,
        Type.Any({ description: 'Prefilters applied to message data.' }),
      ]),
    ),
  },
  { description: 'The SQL query to modify the message.' },
)

export type SqlQueryDatasetAction = Static<typeof SqlQueryDatasetActionSchema>

export const ImageSchema = Type.String({ maxLength: 255 })

export type Image = Static<typeof ImageSchema>

export const ComputeTypeSchema = Type.Union([Type.Literal('ACU_1'), Type.Literal('ACU_2')])

export type ComputeType = Static<typeof ComputeTypeSchema>

export const VolumeSizeInGBSchema = Type.Integer({ minimum: 1, maximum: 50 })

export type VolumeSizeInGB = Static<typeof VolumeSizeInGBSchema>

export const ResourceConfigurationSchema = Type.Object(
  {
    computeType: Type.Intersect([
      ComputeTypeSchema,
      Type.Any({
        description:
          'The type of the compute resource used to execute the <code>containerAction</code>. Possible values are: <code>ACU_1</code> (vCPU=4, memory=16 GiB) or <code>ACU_2</code> (vCPU=8, memory=32 GiB).',
      }),
    ]),
    volumeSizeInGB: Type.Intersect([
      VolumeSizeInGBSchema,
      Type.Any({
        description:
          'The size, in GB, of the persistent storage available to the resource instance used to execute the <code>containerAction</code> (min: 1, max: 50).',
      }),
    ]),
  },
  {
    description:
      'The configuration of the resource used to execute the <code>containerAction</code>.',
  },
)

export type ResourceConfiguration = Static<typeof ResourceConfigurationSchema>

export const VariableNameSchema = Type.String({ minLength: 1, maxLength: 256 })

export type VariableName = Static<typeof VariableNameSchema>

export const StringValueSchema = Type.String({ minLength: 0, maxLength: 1024 })

export type StringValue = Static<typeof StringValueSchema>

export const DoubleValueSchema = Type.Number()

export type DoubleValue = Static<typeof DoubleValueSchema>

export const DatasetContentVersionValueSchema = Type.Object(
  {
    datasetName: Type.Intersect([
      DatasetNameSchema,
      Type.Any({
        description:
          'The name of the dataset whose latest contents are used as input to the notebook or application.',
      }),
    ]),
  },
  {
    description:
      'The dataset whose latest contents are used as input to the notebook or application.',
  },
)

export type DatasetContentVersionValue = Static<typeof DatasetContentVersionValueSchema>

export const OutputFileNameSchema = Type.String({ pattern: '[\\w\\.-]{1,255}' })

export type OutputFileName = Static<typeof OutputFileNameSchema>

export const OutputFileUriValueSchema = Type.Object(
  {
    fileName: Type.Intersect([
      OutputFileNameSchema,
      Type.Any({
        description:
          'The URI of the location where dataset contents are stored, usually the URI of a file in an S3 bucket.',
      }),
    ]),
  },
  { description: 'The value of the variable as a structure that specifies an output file URI.' },
)

export type OutputFileUriValue = Static<typeof OutputFileUriValueSchema>

export const VariableSchema = Type.Object(
  {
    name: Type.Intersect([
      VariableNameSchema,
      Type.Any({ description: 'The name of the variable.' }),
    ]),
    stringValue: Type.Optional(
      Type.Intersect([
        StringValueSchema,
        Type.Any({ description: 'The value of the variable as a string.' }),
      ]),
    ),
    doubleValue: Type.Optional(
      Type.Intersect([
        DoubleValueSchema,
        Type.Any({ description: 'The value of the variable as a double (numeric).' }),
      ]),
    ),
    datasetContentVersionValue: Type.Optional(
      Type.Intersect([
        DatasetContentVersionValueSchema,
        Type.Any({
          description:
            'The value of the variable as a structure that specifies a dataset content version.',
        }),
      ]),
    ),
    outputFileUriValue: Type.Optional(
      Type.Intersect([
        OutputFileUriValueSchema,
        Type.Any({
          description:
            'The value of the variable as a structure that specifies an output file URI.',
        }),
      ]),
    ),
  },
  {
    description:
      'An instance of a variable to be passed to the <code>containerAction</code> execution. Each variable must have a name and a value given by one of <code>stringValue</code>, <code>datasetContentVersionValue</code>, or <code>outputFileUriValue</code>.',
  },
)

export type Variable = Static<typeof VariableSchema>

export const VariablesSchema = Type.Array(VariableSchema, { minItems: 0, maxItems: 50 })

export type Variables = Static<typeof VariablesSchema>

export const ContainerDatasetActionSchema = Type.Object(
  {
    image: Type.Intersect([
      ImageSchema,
      Type.Any({
        description:
          'The ARN of the Docker container stored in your account. The Docker container contains an application and required support libraries and is used to generate dataset contents.',
      }),
    ]),
    executionRoleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The ARN of the role that gives permission to the system to access required resources to run the <code>containerAction</code>. This includes, at minimum, permission to retrieve the dataset contents that are the input to the containerized application.',
      }),
    ]),
    resourceConfiguration: Type.Intersect([
      ResourceConfigurationSchema,
      Type.Any({
        description:
          'Configuration of the resource that executes the <code>containerAction</code>.',
      }),
    ]),
    variables: Type.Optional(
      Type.Intersect([
        VariablesSchema,
        Type.Any({
          description:
            'The values of variables used in the context of the execution of the containerized application (basically, parameters passed to the application). Each variable must have a name and a value given by one of <code>stringValue</code>, <code>datasetContentVersionValue</code>, or <code>outputFileUriValue</code>.',
        }),
      ]),
    ),
  },
  {
    description:
      'Information required to run the <code>containerAction</code> to produce dataset contents.',
  },
)

export type ContainerDatasetAction = Static<typeof ContainerDatasetActionSchema>

export const DatasetActionSchema = Type.Object(
  {
    actionName: Type.Optional(
      Type.Intersect([
        DatasetActionNameSchema,
        Type.Any({
          description:
            'The name of the dataset action by which dataset contents are automatically created.',
        }),
      ]),
    ),
    queryAction: Type.Optional(
      Type.Intersect([
        SqlQueryDatasetActionSchema,
        Type.Any({
          description:
            'An <code>SqlQueryDatasetAction</code> object that uses an SQL query to automatically create dataset contents.',
        }),
      ]),
    ),
    containerAction: Type.Optional(
      Type.Intersect([
        ContainerDatasetActionSchema,
        Type.Any({
          description:
            'Information that allows the system to run a containerized application to create the dataset contents. The application must be in a Docker container along with any required support libraries.',
        }),
      ]),
    ),
  },
  {
    description:
      'A <code>DatasetAction</code> object that specifies how dataset contents are automatically created.',
  },
)

export type DatasetAction = Static<typeof DatasetActionSchema>

export const ScheduleExpressionSchema = Type.String()

export type ScheduleExpression = Static<typeof ScheduleExpressionSchema>

export const ScheduleSchema = Type.Object(
  {
    expression: Type.Optional(
      Type.Intersect([
        ScheduleExpressionSchema,
        Type.Any({
          description:
            'The expression that defines when to trigger an update. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html">Schedule Expressions for Rules</a> in the <i>Amazon CloudWatch Events User Guide</i>.',
        }),
      ]),
    ),
  },
  { description: 'The schedule for when to trigger an update.' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const TriggeringDatasetSchema = Type.Object(
  {
    name: Type.Intersect([
      DatasetNameSchema,
      Type.Any({
        description:
          'The name of the dataset whose content generation triggers the new dataset content generation.',
      }),
    ]),
  },
  {
    description:
      'Information about the dataset whose content generation triggers the new dataset content generation.',
  },
)

export type TriggeringDataset = Static<typeof TriggeringDatasetSchema>

export const DatasetTriggerSchema = Type.Object(
  {
    schedule: Type.Optional(
      Type.Intersect([
        ScheduleSchema,
        Type.Any({ description: 'The Schedule when the trigger is initiated.' }),
      ]),
    ),
    dataset: Type.Optional(
      Type.Intersect([
        TriggeringDatasetSchema,
        Type.Any({
          description:
            "The dataset whose content creation triggers the creation of this dataset's contents.",
        }),
      ]),
    ),
  },
  {
    description:
      'The <code>DatasetTrigger</code> that specifies when the dataset is automatically updated.',
  },
)

export type DatasetTrigger = Static<typeof DatasetTriggerSchema>

export const EntryNameSchema = Type.String()

export type EntryName = Static<typeof EntryNameSchema>

export const IotEventsInputNameSchema = Type.String({
  pattern: '^[a-zA-Z][a-zA-Z0-9_]*$',
  minLength: 1,
  maxLength: 128,
})

export type IotEventsInputName = Static<typeof IotEventsInputNameSchema>

export const IotEventsDestinationConfigurationSchema = Type.Object(
  {
    inputName: Type.Intersect([
      IotEventsInputNameSchema,
      Type.Any({
        description: 'The name of the IoT Events input to which dataset contents are delivered.',
      }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The ARN of the role that grants IoT Analytics permission to deliver dataset contents to an IoT Events input.',
      }),
    ]),
  },
  { description: 'Configuration information for delivery of dataset contents to IoT Events.' },
)

export type IotEventsDestinationConfiguration = Static<
  typeof IotEventsDestinationConfigurationSchema
>

export const BucketKeyExpressionSchema = Type.String({
  pattern: "^[a-zA-Z0-9!_.*'()/{}:-]*$",
  minLength: 1,
  maxLength: 255,
})

export type BucketKeyExpression = Static<typeof BucketKeyExpressionSchema>

export const GlueTableNameSchema = Type.String({ minLength: 1, maxLength: 150 })

export type GlueTableName = Static<typeof GlueTableNameSchema>

export const GlueDatabaseNameSchema = Type.String({ minLength: 1, maxLength: 150 })

export type GlueDatabaseName = Static<typeof GlueDatabaseNameSchema>

export const GlueConfigurationSchema = Type.Object(
  {
    tableName: Type.Intersect([
      GlueTableNameSchema,
      Type.Any({
        description:
          'The name of the table in your Glue Data Catalog that is used to perform the ETL operations. An Glue Data Catalog table contains partitioned data and descriptions of data sources and targets.',
      }),
    ]),
    databaseName: Type.Intersect([
      GlueDatabaseNameSchema,
      Type.Any({
        description:
          'The name of the database in your Glue Data Catalog in which the table is located. An Glue Data Catalog database contains metadata tables.',
      }),
    ]),
  },
  {
    description:
      'Configuration information for coordination with Glue, a fully managed extract, transform and load (ETL) service.',
  },
)

export type GlueConfiguration = Static<typeof GlueConfigurationSchema>

export const S3DestinationConfigurationSchema = Type.Object(
  {
    bucket: Type.Intersect([
      BucketNameSchema,
      Type.Any({
        description: 'The name of the S3 bucket to which dataset contents are delivered.',
      }),
    ]),
    key: Type.Intersect([
      BucketKeyExpressionSchema,
      Type.Any({
        description:
          "<p>The key of the dataset contents object in an S3 bucket. Each object has a key that is a unique identifier. Each object has exactly one key.</p> <p>You can create a unique key with the following options:</p> <ul> <li> <p>Use <code>!{iotanalytics:scheduleTime}</code> to insert the time of a scheduled SQL query run.</p> </li> <li> <p>Use <code>!{iotanalytics:versionId}</code> to insert a unique hash that identifies a dataset content.</p> </li> <li> <p>Use <code>!{iotanalytics:creationTime}</code> to insert the creation time of a dataset content.</p> </li> </ul> <p>The following example creates a unique key for a CSV file: <code>dataset/mydataset/!{iotanalytics:scheduleTime}/!{iotanalytics:versionId}.csv</code> </p> <note> <p>If you don't use <code>!{iotanalytics:versionId}</code> to specify the key, you might get duplicate keys. For example, you might have two dataset contents with the same <code>scheduleTime</code> but different <code>versionId</code>s. This means that one dataset content overwrites the other. </p> </note>",
      }),
    ]),
    glueConfiguration: Type.Optional(
      Type.Intersect([
        GlueConfigurationSchema,
        Type.Any({
          description:
            'Configuration information for coordination with Glue, a fully managed extract, transform and load (ETL) service.',
        }),
      ]),
    ),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 and Glue resources.',
      }),
    ]),
  },
  {
    description:
      'Configuration information for delivery of dataset contents to Amazon Simple Storage Service (Amazon S3).',
  },
)

export type S3DestinationConfiguration = Static<typeof S3DestinationConfigurationSchema>

export const DatasetContentDeliveryDestinationSchema = Type.Object(
  {
    iotEventsDestinationConfiguration: Type.Optional(
      Type.Intersect([
        IotEventsDestinationConfigurationSchema,
        Type.Any({
          description: 'Configuration information for delivery of dataset contents to IoT Events.',
        }),
      ]),
    ),
    s3DestinationConfiguration: Type.Optional(
      Type.Intersect([
        S3DestinationConfigurationSchema,
        Type.Any({
          description: 'Configuration information for delivery of dataset contents to Amazon S3.',
        }),
      ]),
    ),
  },
  { description: 'The destination to which dataset contents are delivered.' },
)

export type DatasetContentDeliveryDestination = Static<
  typeof DatasetContentDeliveryDestinationSchema
>

export const DatasetContentDeliveryRuleSchema = Type.Object(
  {
    entryName: Type.Optional(
      Type.Intersect([
        EntryNameSchema,
        Type.Any({ description: 'The name of the dataset content delivery rules entry.' }),
      ]),
    ),
    destination: Type.Intersect([
      DatasetContentDeliveryDestinationSchema,
      Type.Any({ description: 'The destination to which dataset contents are delivered.' }),
    ]),
  },
  {
    description:
      'When dataset contents are created, they are delivered to destination specified here.',
  },
)

export type DatasetContentDeliveryRule = Static<typeof DatasetContentDeliveryRuleSchema>

export const UnlimitedVersioningSchema = Type.Boolean()

export type UnlimitedVersioning = Static<typeof UnlimitedVersioningSchema>

export const MaxVersionsSchema = Type.Integer({ minimum: 1, maximum: 1000 })

export type MaxVersions = Static<typeof MaxVersionsSchema>

export const LateDataRuleNameSchema = Type.String({
  pattern: '^[a-zA-Z0-9_]+$',
  minLength: 1,
  maxLength: 128,
})

export type LateDataRuleName = Static<typeof LateDataRuleNameSchema>

export const SessionTimeoutInMinutesSchema = Type.Integer({ minimum: 1, maximum: 60 })

export type SessionTimeoutInMinutes = Static<typeof SessionTimeoutInMinutesSchema>

export const DeltaTimeSessionWindowConfigurationSchema = Type.Object(
  {
    timeoutInMinutes: Type.Intersect([
      SessionTimeoutInMinutesSchema,
      Type.Any({
        description:
          '<p>A time interval. You can use <code>timeoutInMinutes</code> so that IoT Analytics can batch up late data notifications that have been generated since the last execution. IoT Analytics sends one batch of notifications to Amazon CloudWatch Events at one time.</p> <p>For more information about how to write a timestamp expression, see <a href="https://prestodb.io/docs/0.172/functions/datetime.html">Date and Time Functions and Operators</a>, in the <i>Presto 0.172 Documentation</i>.</p>',
      }),
    ]),
  },
  {
    description:
      '<p>A structure that contains the configuration information of a delta time session window.</p> <p> <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html"> <code>DeltaTime</code> </a> specifies a time interval. You can use <code>DeltaTime</code> to create dataset contents with data that has arrived in the data store since the last execution. For an example of <code>DeltaTime</code>, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/automate-create-dataset.html#automate-example6"> Creating a SQL dataset with a delta window (CLI)</a> in the <i>IoT Analytics User Guide</i>.</p>',
  },
)

export type DeltaTimeSessionWindowConfiguration = Static<
  typeof DeltaTimeSessionWindowConfigurationSchema
>

export const LateDataRuleConfigurationSchema = Type.Object(
  {
    deltaTimeSessionWindowConfiguration: Type.Optional(
      Type.Intersect([
        DeltaTimeSessionWindowConfigurationSchema,
        Type.Any({
          description: 'The information needed to configure a delta time session window.',
        }),
      ]),
    ),
  },
  { description: 'The information needed to configure a delta time session window.' },
)

export type LateDataRuleConfiguration = Static<typeof LateDataRuleConfigurationSchema>

export const LateDataRuleSchema = Type.Object(
  {
    ruleName: Type.Optional(
      Type.Intersect([
        LateDataRuleNameSchema,
        Type.Any({ description: 'The name of the late data rule.' }),
      ]),
    ),
    ruleConfiguration: Type.Intersect([
      LateDataRuleConfigurationSchema,
      Type.Any({ description: 'The information needed to configure the late data rule.' }),
    ]),
  },
  {
    description:
      'A structure that contains the name and configuration information of a late data rule.',
  },
)

export type LateDataRule = Static<typeof LateDataRuleSchema>

export const DatasetContentVersionSchema = Type.String({ minLength: 7, maxLength: 36 })

export type DatasetContentVersion = Static<typeof DatasetContentVersionSchema>

export const CreateDatasetContentResponseSchema = Type.Object({
  versionId: Type.Optional(
    Type.Intersect([
      DatasetContentVersionSchema,
      Type.Any({ description: 'The version ID of the dataset contents that are being created.' }),
    ]),
  ),
})

export type CreateDatasetContentResponse = Static<typeof CreateDatasetContentResponseSchema>

export const DatastoreNameSchema = Type.String({
  pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
  minLength: 1,
  maxLength: 128,
})

export type DatastoreName = Static<typeof DatastoreNameSchema>

export const DatastoreArnSchema = Type.String()

export type DatastoreArn = Static<typeof DatastoreArnSchema>

export const CreateDatastoreResponseSchema = Type.Object({
  datastoreName: Type.Optional(
    Type.Intersect([DatastoreNameSchema, Type.Any({ description: 'The name of the data store.' })]),
  ),
  datastoreArn: Type.Optional(
    Type.Intersect([DatastoreArnSchema, Type.Any({ description: 'The ARN of the data store.' })]),
  ),
  retentionPeriod: Type.Optional(
    Type.Intersect([
      RetentionPeriodSchema,
      Type.Any({ description: 'How long, in days, message data is kept for the data store.' }),
    ]),
  ),
})

export type CreateDatastoreResponse = Static<typeof CreateDatastoreResponseSchema>

export const ServiceManagedDatastoreS3StorageSchema = Type.Object(
  {},
  {
    description:
      "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
  },
)

export type ServiceManagedDatastoreS3Storage = Static<typeof ServiceManagedDatastoreS3StorageSchema>

export const CustomerManagedDatastoreS3StorageSchema = Type.Object(
  {
    bucket: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: 'The name of the Amazon S3 bucket where your data is stored.' }),
    ]),
    keyPrefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({
          description:
            '(Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/).',
        }),
      ]),
    ),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
      }),
    ]),
  },
  {
    description:
      "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
  },
)

export type CustomerManagedDatastoreS3Storage = Static<
  typeof CustomerManagedDatastoreS3StorageSchema
>

export const IotSiteWiseCustomerManagedDatastoreS3StorageSchema = Type.Object(
  {
    bucket: Type.Intersect([
      BucketNameSchema,
      Type.Any({ description: ' The name of the Amazon S3 bucket where your data is stored. ' }),
    ]),
    keyPrefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({
          description:
            ' (Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). ',
        }),
      ]),
    ),
  },
  {
    description:
      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
  },
)

export type IotSiteWiseCustomerManagedDatastoreS3Storage = Static<
  typeof IotSiteWiseCustomerManagedDatastoreS3StorageSchema
>

export const DatastoreIotSiteWiseMultiLayerStorageSchema = Type.Object(
  {
    customerManagedS3Storage: Type.Intersect([
      IotSiteWiseCustomerManagedDatastoreS3StorageSchema,
      Type.Any({
        description:
          ' Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. ',
      }),
    ]),
  },
  {
    description:
      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
  },
)

export type DatastoreIotSiteWiseMultiLayerStorage = Static<
  typeof DatastoreIotSiteWiseMultiLayerStorageSchema
>

export const JsonConfigurationSchema = Type.Object(
  {},
  { description: 'Contains the configuration information of the JSON format.' },
)

export type JsonConfiguration = Static<typeof JsonConfigurationSchema>

export const ColumnNameSchema = Type.String({
  pattern: '^[A-Za-z_]([A-Za-z0-9]*|[A-Za-z0-9][A-Za-z0-9_]*)$',
  minLength: 1,
  maxLength: 255,
})

export type ColumnName = Static<typeof ColumnNameSchema>

export const ColumnDataTypeSchema = Type.String({ minLength: 1, maxLength: 131072 })

export type ColumnDataType = Static<typeof ColumnDataTypeSchema>

export const ColumnSchema = Type.Object(
  {
    name: Type.Intersect([ColumnNameSchema, Type.Any({ description: 'The name of the column.' })]),
    type: Type.Intersect([
      ColumnDataTypeSchema,
      Type.Any({
        description:
          'The type of data. For more information about the supported data types, see <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-common.html">Common data types</a> in the <i>Glue Developer Guide</i>.',
      }),
    ]),
  },
  { description: 'Contains information about a column that stores your data.' },
)

export type Column = Static<typeof ColumnSchema>

export const ColumnsSchema = Type.Array(ColumnSchema)

export type Columns = Static<typeof ColumnsSchema>

export const SchemaDefinitionSchema = Type.Object(
  {
    columns: Type.Optional(
      Type.Intersect([
        ColumnsSchema,
        Type.Any({
          description:
            '<p>Specifies one or more columns that store your data.</p> <p>Each schema can have up to 100 columns. Each column can have up to 100 nested types.</p>',
        }),
      ]),
    ),
  },
  { description: 'Information needed to define a schema.' },
)

export type SchemaDefinition = Static<typeof SchemaDefinitionSchema>

export const ParquetConfigurationSchema = Type.Object(
  {
    schemaDefinition: Type.Optional(
      Type.Intersect([
        SchemaDefinitionSchema,
        Type.Any({ description: 'Information needed to define a schema.' }),
      ]),
    ),
  },
  { description: 'Contains the configuration information of the Parquet format.' },
)

export type ParquetConfiguration = Static<typeof ParquetConfigurationSchema>

export const PartitionAttributeNameSchema = Type.String({
  pattern: '^[a-zA-Z0-9_]+$',
  minLength: 1,
  maxLength: 128,
})

export type PartitionAttributeName = Static<typeof PartitionAttributeNameSchema>

export const PartitionSchema = Type.Object(
  {
    attributeName: Type.Intersect([
      PartitionAttributeNameSchema,
      Type.Any({ description: ' The name of the attribute that defines a partition dimension. ' }),
    ]),
  },
  { description: ' A partition dimension defined by an attribute. ' },
)

export type Partition = Static<typeof PartitionSchema>

export const TimestampFormatSchema = Type.String({
  pattern: "^[a-zA-Z0-9\\s\\[\\]_,.'/:-]*$",
  minLength: 1,
  maxLength: 50,
})

export type TimestampFormat = Static<typeof TimestampFormatSchema>

export const TimestampPartitionSchema = Type.Object(
  {
    attributeName: Type.Intersect([
      PartitionAttributeNameSchema,
      Type.Any({ description: ' The attribute name of the partition defined by a timestamp. ' }),
    ]),
    timestampFormat: Type.Optional(
      Type.Intersect([
        TimestampFormatSchema,
        Type.Any({
          description:
            ' The timestamp format of a partition defined by a timestamp. The default format is seconds since epoch (January 1, 1970 at midnight UTC time). ',
        }),
      ]),
    ),
  },
  { description: ' A partition dimension defined by a timestamp attribute. ' },
)

export type TimestampPartition = Static<typeof TimestampPartitionSchema>

export const DatastorePartitionSchema = Type.Object(
  {
    attributePartition: Type.Optional(
      Type.Intersect([
        PartitionSchema,
        Type.Any({
          description: ' A partition dimension defined by an <code>attributeName</code>. ',
        }),
      ]),
    ),
    timestampPartition: Type.Optional(
      Type.Intersect([
        TimestampPartitionSchema,
        Type.Any({ description: ' A partition dimension defined by a timestamp attribute. ' }),
      ]),
    ),
  },
  {
    description:
      ' A single dimension to partition a data store. The dimension must be an <code>AttributePartition</code> or a <code>TimestampPartition</code>. ',
  },
)

export type DatastorePartition = Static<typeof DatastorePartitionSchema>

export const PartitionsSchema = Type.Array(DatastorePartitionSchema, { minItems: 0, maxItems: 25 })

export type Partitions = Static<typeof PartitionsSchema>

export const PipelineNameSchema = Type.String({
  pattern: '(^(?!_{2}))(^[a-zA-Z0-9_]+$)',
  minLength: 1,
  maxLength: 128,
})

export type PipelineName = Static<typeof PipelineNameSchema>

export const PipelineArnSchema = Type.String()

export type PipelineArn = Static<typeof PipelineArnSchema>

export const CreatePipelineResponseSchema = Type.Object({
  pipelineName: Type.Optional(
    Type.Intersect([PipelineNameSchema, Type.Any({ description: 'The name of the pipeline.' })]),
  ),
  pipelineArn: Type.Optional(
    Type.Intersect([PipelineArnSchema, Type.Any({ description: 'The ARN of the pipeline.' })]),
  ),
})

export type CreatePipelineResponse = Static<typeof CreatePipelineResponseSchema>

export const ActivityNameSchema = Type.String({ minLength: 1, maxLength: 128 })

export type ActivityName = Static<typeof ActivityNameSchema>

export const ChannelActivitySchema = Type.Object(
  {
    name: Type.Intersect([
      ActivityNameSchema,
      Type.Any({ description: 'The name of the channel activity.' }),
    ]),
    channelName: Type.Intersect([
      ChannelNameSchema,
      Type.Any({ description: 'The name of the channel from which the messages are processed.' }),
    ]),
    next: Type.Optional(
      Type.Intersect([
        ActivityNameSchema,
        Type.Any({ description: 'The next activity in the pipeline.' }),
      ]),
    ),
  },
  { description: 'The activity that determines the source of the messages to be processed.' },
)

export type ChannelActivity = Static<typeof ChannelActivitySchema>

export const LambdaNameSchema = Type.String({
  pattern: '^[a-zA-Z0-9_-]+$',
  minLength: 1,
  maxLength: 64,
})

export type LambdaName = Static<typeof LambdaNameSchema>

export const ActivityBatchSizeSchema = Type.Integer({ minimum: 1, maximum: 1000 })

export type ActivityBatchSize = Static<typeof ActivityBatchSizeSchema>

export const LambdaActivitySchema = Type.Object(
  {
    name: Type.Intersect([
      ActivityNameSchema,
      Type.Any({ description: 'The name of the lambda activity.' }),
    ]),
    lambdaName: Type.Intersect([
      LambdaNameSchema,
      Type.Any({ description: 'The name of the Lambda function that is run on the message.' }),
    ]),
    batchSize: Type.Intersect([
      ActivityBatchSizeSchema,
      Type.Any({
        description:
          '<p>The number of messages passed to the Lambda function for processing.</p> <p>The Lambda function must be able to process all of these messages within five minutes, which is the maximum timeout duration for Lambda functions.</p>',
      }),
    ]),
    next: Type.Optional(
      Type.Intersect([
        ActivityNameSchema,
        Type.Any({ description: 'The next activity in the pipeline.' }),
      ]),
    ),
  },
  { description: 'An activity that runs a Lambda function to modify the message.' },
)

export type LambdaActivity = Static<typeof LambdaActivitySchema>

export const DatastoreActivitySchema = Type.Object(
  {
    name: Type.Intersect([
      ActivityNameSchema,
      Type.Any({ description: 'The name of the datastore activity.' }),
    ]),
    datastoreName: Type.Intersect([
      DatastoreNameSchema,
      Type.Any({ description: 'The name of the data store where processed messages are stored.' }),
    ]),
  },
  { description: 'The datastore activity that specifies where to store the processed data.' },
)

export type DatastoreActivity = Static<typeof DatastoreActivitySchema>

export const AttributeNameSchema = Type.String({ minLength: 1, maxLength: 256 })

export type AttributeName = Static<typeof AttributeNameSchema>

export const AttributeNameMappingSchema = Type.Record(Type.String(), AttributeNameSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export type AttributeNameMapping = Static<typeof AttributeNameMappingSchema>

export const AddAttributesActivitySchema = Type.Object(
  {
    name: Type.Intersect([
      ActivityNameSchema,
      Type.Any({ description: 'The name of the addAttributes activity.' }),
    ]),
    attributes: Type.Intersect([
      AttributeNameMappingSchema,
      Type.Any({
        description:
          '<p>A list of 1-50 <code>AttributeNameMapping</code> objects that map an existing attribute to a new attribute.</p> <note> <p>The existing attributes remain in the message, so if you want to remove the originals, use <code>RemoveAttributeActivity</code>.</p> </note>',
      }),
    ]),
    next: Type.Optional(
      Type.Intersect([
        ActivityNameSchema,
        Type.Any({ description: 'The next activity in the pipeline.' }),
      ]),
    ),
  },
  {
    description:
      'An activity that adds other attributes based on existing attributes in the message.',
  },
)

export type AddAttributesActivity = Static<typeof AddAttributesActivitySchema>

export const AttributeNamesSchema = Type.Array(AttributeNameSchema, { minItems: 1, maxItems: 50 })

export type AttributeNames = Static<typeof AttributeNamesSchema>

export const RemoveAttributesActivitySchema = Type.Object(
  {
    name: Type.Intersect([
      ActivityNameSchema,
      Type.Any({ description: 'The name of the <code>removeAttributes</code> activity.' }),
    ]),
    attributes: Type.Intersect([
      AttributeNamesSchema,
      Type.Any({ description: 'A list of 1-50 attributes to remove from the message.' }),
    ]),
    next: Type.Optional(
      Type.Intersect([
        ActivityNameSchema,
        Type.Any({ description: 'The next activity in the pipeline.' }),
      ]),
    ),
  },
  { description: 'An activity that removes attributes from a message.' },
)

export type RemoveAttributesActivity = Static<typeof RemoveAttributesActivitySchema>

export const SelectAttributesActivitySchema = Type.Object(
  {
    name: Type.Intersect([
      ActivityNameSchema,
      Type.Any({ description: 'The name of the <code>selectAttributes</code> activity.' }),
    ]),
    attributes: Type.Intersect([
      AttributeNamesSchema,
      Type.Any({ description: 'A list of the attributes to select from the message.' }),
    ]),
    next: Type.Optional(
      Type.Intersect([
        ActivityNameSchema,
        Type.Any({ description: 'The next activity in the pipeline.' }),
      ]),
    ),
  },
  {
    description:
      'Used to create a new message using only the specified attributes from the original message.',
  },
)

export type SelectAttributesActivity = Static<typeof SelectAttributesActivitySchema>

export const FilterExpressionSchema = Type.String({ minLength: 1, maxLength: 256 })

export type FilterExpression = Static<typeof FilterExpressionSchema>

export const FilterActivitySchema = Type.Object(
  {
    name: Type.Intersect([
      ActivityNameSchema,
      Type.Any({ description: 'The name of the filter activity.' }),
    ]),
    filter: Type.Intersect([
      FilterExpressionSchema,
      Type.Any({
        description:
          'An expression that looks like a SQL WHERE clause that must return a Boolean value. Messages that satisfy the condition are passed to the next activity. ',
      }),
    ]),
    next: Type.Optional(
      Type.Intersect([
        ActivityNameSchema,
        Type.Any({ description: 'The next activity in the pipeline.' }),
      ]),
    ),
  },
  { description: 'An activity that filters a message based on its attributes.' },
)

export type FilterActivity = Static<typeof FilterActivitySchema>

export const MathExpressionSchema = Type.String({ minLength: 1, maxLength: 256 })

export type MathExpression = Static<typeof MathExpressionSchema>

export const MathActivitySchema = Type.Object(
  {
    name: Type.Intersect([
      ActivityNameSchema,
      Type.Any({ description: 'The name of the math activity.' }),
    ]),
    attribute: Type.Intersect([
      AttributeNameSchema,
      Type.Any({
        description: 'The name of the attribute that contains the result of the math operation.',
      }),
    ]),
    math: Type.Intersect([
      MathExpressionSchema,
      Type.Any({
        description:
          'An expression that uses one or more existing attributes and must return an integer value.',
      }),
    ]),
    next: Type.Optional(
      Type.Intersect([
        ActivityNameSchema,
        Type.Any({ description: 'The next activity in the pipeline.' }),
      ]),
    ),
  },
  {
    description:
      "An activity that computes an arithmetic expression using the message's attributes.",
  },
)

export type MathActivity = Static<typeof MathActivitySchema>

export const DeviceRegistryEnrichActivitySchema = Type.Object(
  {
    name: Type.Intersect([
      ActivityNameSchema,
      Type.Any({ description: 'The name of the <code>deviceRegistryEnrich</code> activity.' }),
    ]),
    attribute: Type.Intersect([
      AttributeNameSchema,
      Type.Any({ description: 'The name of the attribute that is added to the message.' }),
    ]),
    thingName: Type.Intersect([
      AttributeNameSchema,
      Type.Any({
        description:
          'The name of the IoT device whose registry information is added to the message.',
      }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description: "The ARN of the role that allows access to the device's registry information.",
      }),
    ]),
    next: Type.Optional(
      Type.Intersect([
        ActivityNameSchema,
        Type.Any({ description: 'The next activity in the pipeline.' }),
      ]),
    ),
  },
  { description: 'An activity that adds data from the IoT device registry to your message.' },
)

export type DeviceRegistryEnrichActivity = Static<typeof DeviceRegistryEnrichActivitySchema>

export const DeviceShadowEnrichActivitySchema = Type.Object(
  {
    name: Type.Intersect([
      ActivityNameSchema,
      Type.Any({ description: 'The name of the <code>deviceShadowEnrich</code> activity.' }),
    ]),
    attribute: Type.Intersect([
      AttributeNameSchema,
      Type.Any({ description: 'The name of the attribute that is added to the message.' }),
    ]),
    thingName: Type.Intersect([
      AttributeNameSchema,
      Type.Any({
        description: 'The name of the IoT device whose shadow information is added to the message.',
      }),
    ]),
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({ description: "The ARN of the role that allows access to the device's shadow." }),
    ]),
    next: Type.Optional(
      Type.Intersect([
        ActivityNameSchema,
        Type.Any({ description: 'The next activity in the pipeline.' }),
      ]),
    ),
  },
  {
    description:
      'An activity that adds information from the IoT Device Shadow service to a message.',
  },
)

export type DeviceShadowEnrichActivity = Static<typeof DeviceShadowEnrichActivitySchema>

export const PipelineActivitySchema = Type.Object(
  {
    channel: Type.Optional(
      Type.Intersect([
        ChannelActivitySchema,
        Type.Any({ description: 'Determines the source of the messages to be processed.' }),
      ]),
    ),
    lambda: Type.Optional(
      Type.Intersect([
        LambdaActivitySchema,
        Type.Any({ description: 'Runs a Lambda function to modify the message.' }),
      ]),
    ),
    datastore: Type.Optional(
      Type.Intersect([
        DatastoreActivitySchema,
        Type.Any({ description: 'Specifies where to store the processed message data.' }),
      ]),
    ),
    addAttributes: Type.Optional(
      Type.Intersect([
        AddAttributesActivitySchema,
        Type.Any({
          description: 'Adds other attributes based on existing attributes in the message.',
        }),
      ]),
    ),
    removeAttributes: Type.Optional(
      Type.Intersect([
        RemoveAttributesActivitySchema,
        Type.Any({ description: 'Removes attributes from a message.' }),
      ]),
    ),
    selectAttributes: Type.Optional(
      Type.Intersect([
        SelectAttributesActivitySchema,
        Type.Any({
          description:
            'Used to create a new message using only the specified attributes from the original message. ',
        }),
      ]),
    ),
    filter: Type.Optional(
      Type.Intersect([
        FilterActivitySchema,
        Type.Any({ description: 'Filters a message based on its attributes.' }),
      ]),
    ),
    math: Type.Optional(
      Type.Intersect([
        MathActivitySchema,
        Type.Any({
          description:
            "Computes an arithmetic expression using the message's attributes and adds it to the message.",
        }),
      ]),
    ),
    deviceRegistryEnrich: Type.Optional(
      Type.Intersect([
        DeviceRegistryEnrichActivitySchema,
        Type.Any({ description: 'Adds data from the IoT device registry to your message.' }),
      ]),
    ),
    deviceShadowEnrich: Type.Optional(
      Type.Intersect([
        DeviceShadowEnrichActivitySchema,
        Type.Any({
          description: 'Adds information from the IoT Device Shadow service to a message.',
        }),
      ]),
    ),
  },
  { description: 'An activity that performs a transformation on a message.' },
)

export type PipelineActivity = Static<typeof PipelineActivitySchema>

export const ChannelStorageSchema = Type.Object(
  {
    serviceManagedS3: Type.Optional(
      Type.Intersect([
        ServiceManagedChannelS3StorageSchema,
        Type.Any({
          description:
            "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
        }),
      ]),
    ),
    customerManagedS3: Type.Optional(
      Type.Intersect([
        CustomerManagedChannelS3StorageSchema,
        Type.Any({
          description:
            "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
        }),
      ]),
    ),
  },
  {
    description:
      "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
  },
)

export type ChannelStorage = Static<typeof ChannelStorageSchema>

export const ChannelStatusSchema = Type.Union([
  Type.Literal('CREATING'),
  Type.Literal('ACTIVE'),
  Type.Literal('DELETING'),
])

export type ChannelStatus = Static<typeof ChannelStatusSchema>

export const TimestampSchema = Type.String({ format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ChannelSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([ChannelNameSchema, Type.Any({ description: 'The name of the channel.' })]),
    ),
    storage: Type.Optional(
      Type.Intersect([
        ChannelStorageSchema,
        Type.Any({
          description:
            "Where channel data is stored. You can choose one of <code>serviceManagedS3</code> or <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. You can't change this storage option after the channel is created.",
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([ChannelArnSchema, Type.Any({ description: 'The ARN of the channel.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ChannelStatusSchema,
        Type.Any({ description: 'The status of the channel.' }),
      ]),
    ),
    retentionPeriod: Type.Optional(
      Type.Intersect([
        RetentionPeriodSchema,
        Type.Any({ description: 'How long, in days, message data is kept for the channel.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'When the channel was created.' })]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the channel was last updated.' }),
      ]),
    ),
    lastMessageArrivalTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time when a new message arrived in the channel.</p> <p>IoT Analytics updates this value at most once per minute for one channel. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
        }),
      ]),
    ),
  },
  {
    description:
      'A collection of data from an MQTT topic. Channels archive the raw, unprocessed messages before publishing the data to a pipeline.',
  },
)

export type Channel = Static<typeof ChannelSchema>

export const SizeInBytesSchema = Type.Number()

export type SizeInBytes = Static<typeof SizeInBytesSchema>

export const EstimatedResourceSizeSchema = Type.Object(
  {
    estimatedSizeInBytes: Type.Optional(
      Type.Intersect([
        SizeInBytesSchema,
        Type.Any({ description: 'The estimated size of the resource, in bytes.' }),
      ]),
    ),
    estimatedOn: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time when the estimate of the size of the resource was made.',
        }),
      ]),
    ),
  },
  { description: 'The estimated size of the resource.' },
)

export type EstimatedResourceSize = Static<typeof EstimatedResourceSizeSchema>

export const ChannelStatisticsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Intersect([
        EstimatedResourceSizeSchema,
        Type.Any({ description: 'The estimated size of the channel.' }),
      ]),
    ),
  },
  { description: 'Statistics information about the channel.' },
)

export type ChannelStatistics = Static<typeof ChannelStatisticsSchema>

export const DescribeChannelResponseSchema = Type.Object({
  channel: Type.Optional(
    Type.Intersect([
      ChannelSchema,
      Type.Any({ description: 'An object that contains information about the channel.' }),
    ]),
  ),
  statistics: Type.Optional(
    Type.Intersect([
      ChannelStatisticsSchema,
      Type.Any({
        description:
          'Statistics about the channel. Included if the <code>includeStatistics</code> parameter is set to <code>true</code> in the request.',
      }),
    ]),
  ),
})

export type DescribeChannelResponse = Static<typeof DescribeChannelResponseSchema>

export const DatasetActionsSchema = Type.Array(DatasetActionSchema, { minItems: 1, maxItems: 1 })

export type DatasetActions = Static<typeof DatasetActionsSchema>

export const DatasetTriggersSchema = Type.Array(DatasetTriggerSchema, { minItems: 0, maxItems: 5 })

export type DatasetTriggers = Static<typeof DatasetTriggersSchema>

export const DatasetContentDeliveryRulesSchema = Type.Array(DatasetContentDeliveryRuleSchema, {
  minItems: 0,
  maxItems: 20,
})

export type DatasetContentDeliveryRules = Static<typeof DatasetContentDeliveryRulesSchema>

export const DatasetStatusSchema = Type.Union([
  Type.Literal('CREATING'),
  Type.Literal('ACTIVE'),
  Type.Literal('DELETING'),
])

export type DatasetStatus = Static<typeof DatasetStatusSchema>

export const VersioningConfigurationSchema = Type.Object(
  {
    unlimited: Type.Optional(
      Type.Intersect([
        UnlimitedVersioningSchema,
        Type.Any({ description: 'If true, unlimited versions of dataset contents are kept.' }),
      ]),
    ),
    maxVersions: Type.Optional(
      Type.Intersect([
        MaxVersionsSchema,
        Type.Any({
          description:
            'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
        }),
      ]),
    ),
  },
  { description: 'Information about the versioning of dataset contents.' },
)

export type VersioningConfiguration = Static<typeof VersioningConfigurationSchema>

export const LateDataRulesSchema = Type.Array(LateDataRuleSchema, { minItems: 1, maxItems: 1 })

export type LateDataRules = Static<typeof LateDataRulesSchema>

export const DatasetSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([DatasetNameSchema, Type.Any({ description: 'The name of the dataset.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([DatasetArnSchema, Type.Any({ description: 'The ARN of the dataset.' })]),
    ),
    actions: Type.Optional(
      Type.Intersect([
        DatasetActionsSchema,
        Type.Any({
          description:
            'The <code>DatasetAction</code> objects that automatically create the dataset contents.',
        }),
      ]),
    ),
    triggers: Type.Optional(
      Type.Intersect([
        DatasetTriggersSchema,
        Type.Any({
          description:
            'The <code>DatasetTrigger</code> objects that specify when the dataset is automatically updated.',
        }),
      ]),
    ),
    contentDeliveryRules: Type.Optional(
      Type.Intersect([
        DatasetContentDeliveryRulesSchema,
        Type.Any({
          description:
            'When dataset contents are created they are delivered to destinations specified here.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DatasetStatusSchema,
        Type.Any({ description: 'The status of the dataset.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'When the dataset was created.' })]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time the dataset was updated.' }),
      ]),
    ),
    retentionPeriod: Type.Optional(
      Type.Intersect([
        RetentionPeriodSchema,
        Type.Any({
          description: 'Optional. How long, in days, message data is kept for the dataset.',
        }),
      ]),
    ),
    versioningConfiguration: Type.Optional(
      Type.Intersect([
        VersioningConfigurationSchema,
        Type.Any({
          description:
            'Optional. How many versions of dataset contents are kept. If not specified or set to null, only the latest version plus the latest succeeded version (if they are different) are kept for the time period specified by the <code>retentionPeriod</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions"> Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
        }),
      ]),
    ),
    lateDataRules: Type.Optional(
      Type.Intersect([
        LateDataRulesSchema,
        Type.Any({
          description:
            'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
        }),
      ]),
    ),
  },
  { description: 'Information about a dataset.' },
)

export type Dataset = Static<typeof DatasetSchema>

export const DescribeDatasetResponseSchema = Type.Object({
  dataset: Type.Optional(
    Type.Intersect([
      DatasetSchema,
      Type.Any({ description: 'An object that contains information about the dataset.' }),
    ]),
  ),
})

export type DescribeDatasetResponse = Static<typeof DescribeDatasetResponseSchema>

export const DatastoreStorageSchema = Type.Object(
  {
    serviceManagedS3: Type.Optional(
      Type.Intersect([
        ServiceManagedDatastoreS3StorageSchema,
        Type.Any({
          description:
            "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
        }),
      ]),
    ),
    customerManagedS3: Type.Optional(
      Type.Intersect([
        CustomerManagedDatastoreS3StorageSchema,
        Type.Any({
          description:
            "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
        }),
      ]),
    ),
    iotSiteWiseMultiLayerStorage: Type.Optional(
      Type.Intersect([
        DatastoreIotSiteWiseMultiLayerStorageSchema,
        Type.Any({
          description:
            " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
        }),
      ]),
    ),
  },
  {
    description:
      "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
  },
)

export type DatastoreStorage = Static<typeof DatastoreStorageSchema>

export const DatastoreStatusSchema = Type.Union([
  Type.Literal('CREATING'),
  Type.Literal('ACTIVE'),
  Type.Literal('DELETING'),
])

export type DatastoreStatus = Static<typeof DatastoreStatusSchema>

export const FileFormatConfigurationSchema = Type.Object(
  {
    jsonConfiguration: Type.Optional(
      Type.Intersect([
        JsonConfigurationSchema,
        Type.Any({ description: 'Contains the configuration information of the JSON format.' }),
      ]),
    ),
    parquetConfiguration: Type.Optional(
      Type.Intersect([
        ParquetConfigurationSchema,
        Type.Any({ description: 'Contains the configuration information of the Parquet format.' }),
      ]),
    ),
  },
  {
    description:
      '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
  },
)

export type FileFormatConfiguration = Static<typeof FileFormatConfigurationSchema>

export const DatastorePartitionsSchema = Type.Object(
  {
    partitions: Type.Optional(
      Type.Intersect([
        PartitionsSchema,
        Type.Any({ description: ' A list of partition dimensions in a data store. ' }),
      ]),
    ),
  },
  { description: ' Contains information about the partition dimensions in a data store. ' },
)

export type DatastorePartitions = Static<typeof DatastorePartitionsSchema>

export const DatastoreSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([
        DatastoreNameSchema,
        Type.Any({ description: 'The name of the data store.' }),
      ]),
    ),
    storage: Type.Optional(
      Type.Intersect([
        DatastoreStorageSchema,
        Type.Any({
          description:
            "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
        }),
      ]),
    ),
    arn: Type.Optional(
      Type.Intersect([DatastoreArnSchema, Type.Any({ description: 'The ARN of the data store.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DatastoreStatusSchema,
        Type.Any({
          description:
            '<p>The status of a data store:</p> <dl> <dt>CREATING</dt> <dd> <p>The data store is being created.</p> </dd> <dt>ACTIVE</dt> <dd> <p>The data store has been created and can be used.</p> </dd> <dt>DELETING</dt> <dd> <p>The data store is being deleted.</p> </dd> </dl>',
        }),
      ]),
    ),
    retentionPeriod: Type.Optional(
      Type.Intersect([
        RetentionPeriodSchema,
        Type.Any({
          description:
            'How long, in days, message data is kept for the data store. When <code>customerManagedS3</code> storage is selected, this parameter is ignored.',
        }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the data store was created.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time the data store was updated.' }),
      ]),
    ),
    lastMessageArrivalTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time when a new message arrived in the data store.</p> <p>IoT Analytics updates this value at most once per minute for Amazon Simple Storage Service one data store. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
        }),
      ]),
    ),
    fileFormatConfiguration: Type.Optional(
      Type.Intersect([
        FileFormatConfigurationSchema,
        Type.Any({
          description:
            '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        }),
      ]),
    ),
    datastorePartitions: Type.Optional(
      Type.Intersect([
        DatastorePartitionsSchema,
        Type.Any({
          description: ' Contains information about the partition dimensions in a data store. ',
        }),
      ]),
    ),
  },
  { description: 'Information about a data store.' },
)

export type Datastore = Static<typeof DatastoreSchema>

export const DatastoreStatisticsSchema = Type.Object(
  {
    size: Type.Optional(
      Type.Intersect([
        EstimatedResourceSizeSchema,
        Type.Any({ description: 'The estimated size of the data store.' }),
      ]),
    ),
  },
  { description: 'Statistical information about the data store.' },
)

export type DatastoreStatistics = Static<typeof DatastoreStatisticsSchema>

export const DescribeDatastoreResponseSchema = Type.Object({
  datastore: Type.Optional(
    Type.Intersect([
      DatastoreSchema,
      Type.Any({ description: 'Information about the data store.' }),
    ]),
  ),
  statistics: Type.Optional(
    Type.Intersect([
      DatastoreStatisticsSchema,
      Type.Any({
        description:
          'Additional statistical information about the data store. Included if the <code>includeStatistics</code> parameter is set to <code>true</code> in the request.',
      }),
    ]),
  ),
})

export type DescribeDatastoreResponse = Static<typeof DescribeDatastoreResponseSchema>

export const LoggingLevelSchema = Type.Literal('ERROR')

export type LoggingLevel = Static<typeof LoggingLevelSchema>

export const LoggingEnabledSchema = Type.Boolean()

export type LoggingEnabled = Static<typeof LoggingEnabledSchema>

export const LoggingOptionsSchema = Type.Object(
  {
    roleArn: Type.Intersect([
      RoleArnSchema,
      Type.Any({
        description:
          'The ARN of the role that grants permission to IoT Analytics to perform logging.',
      }),
    ]),
    level: Type.Intersect([
      LoggingLevelSchema,
      Type.Any({ description: 'The logging level. Currently, only ERROR is supported.' }),
    ]),
    enabled: Type.Intersect([
      LoggingEnabledSchema,
      Type.Any({ description: 'If true, logging is enabled for IoT Analytics.' }),
    ]),
  },
  { description: 'Information about logging options.' },
)

export type LoggingOptions = Static<typeof LoggingOptionsSchema>

export const DescribeLoggingOptionsResponseSchema = Type.Object({
  loggingOptions: Type.Optional(
    Type.Intersect([
      LoggingOptionsSchema,
      Type.Any({ description: 'The current settings of the IoT Analytics logging options.' }),
    ]),
  ),
})

export type DescribeLoggingOptionsResponse = Static<typeof DescribeLoggingOptionsResponseSchema>

export const PipelineActivitiesSchema = Type.Array(PipelineActivitySchema, {
  minItems: 1,
  maxItems: 25,
})

export type PipelineActivities = Static<typeof PipelineActivitiesSchema>

export const ReprocessingIdSchema = Type.String()

export type ReprocessingId = Static<typeof ReprocessingIdSchema>

export const ReprocessingStatusSchema = Type.Union([
  Type.Literal('RUNNING'),
  Type.Literal('SUCCEEDED'),
  Type.Literal('CANCELLED'),
  Type.Literal('FAILED'),
])

export type ReprocessingStatus = Static<typeof ReprocessingStatusSchema>

export const ReprocessingSummarySchema = Type.Object(
  {
    id: Type.Optional(
      Type.Intersect([
        ReprocessingIdSchema,
        Type.Any({
          description:
            'The <code>reprocessingId</code> returned by <code>StartPipelineReprocessing</code>.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ReprocessingStatusSchema,
        Type.Any({ description: 'The status of the pipeline reprocessing.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the pipeline reprocessing was created.' }),
      ]),
    ),
  },
  { description: 'Information about pipeline reprocessing.' },
)

export type ReprocessingSummary = Static<typeof ReprocessingSummarySchema>

export const ReprocessingSummariesSchema = Type.Array(ReprocessingSummarySchema)

export type ReprocessingSummaries = Static<typeof ReprocessingSummariesSchema>

export const PipelineSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Intersect([PipelineNameSchema, Type.Any({ description: 'The name of the pipeline.' })]),
    ),
    arn: Type.Optional(
      Type.Intersect([PipelineArnSchema, Type.Any({ description: 'The ARN of the pipeline.' })]),
    ),
    activities: Type.Optional(
      Type.Intersect([
        PipelineActivitiesSchema,
        Type.Any({ description: 'The activities that perform transformations on the messages.' }),
      ]),
    ),
    reprocessingSummaries: Type.Optional(
      Type.Intersect([
        ReprocessingSummariesSchema,
        Type.Any({ description: 'A summary of information about the pipeline reprocessing.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the pipeline was created.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time the pipeline was updated.' }),
      ]),
    ),
  },
  { description: 'Contains information about a pipeline.' },
)

export type Pipeline = Static<typeof PipelineSchema>

export const DescribePipelineResponseSchema = Type.Object({
  pipeline: Type.Optional(
    Type.Intersect([
      PipelineSchema,
      Type.Any({
        description: 'A <code>Pipeline</code> object that contains information about the pipeline.',
      }),
    ]),
  ),
})

export type DescribePipelineResponse = Static<typeof DescribePipelineResponseSchema>

export const PresignedURISchema = Type.String()

export type PresignedURI = Static<typeof PresignedURISchema>

export const DatasetEntrySchema = Type.Object(
  {
    entryName: Type.Optional(
      Type.Intersect([EntryNameSchema, Type.Any({ description: 'The name of the dataset item.' })]),
    ),
    dataURI: Type.Optional(
      Type.Intersect([
        PresignedURISchema,
        Type.Any({ description: 'The presigned URI of the dataset item.' }),
      ]),
    ),
  },
  { description: 'The reference to a dataset entry.' },
)

export type DatasetEntry = Static<typeof DatasetEntrySchema>

export const DatasetEntriesSchema = Type.Array(DatasetEntrySchema)

export type DatasetEntries = Static<typeof DatasetEntriesSchema>

export const DatasetContentStateSchema = Type.Union([
  Type.Literal('CREATING'),
  Type.Literal('SUCCEEDED'),
  Type.Literal('FAILED'),
])

export type DatasetContentState = Static<typeof DatasetContentStateSchema>

export const ReasonSchema = Type.String()

export type Reason = Static<typeof ReasonSchema>

export const DatasetContentStatusSchema = Type.Object(
  {
    state: Type.Optional(
      Type.Intersect([
        DatasetContentStateSchema,
        Type.Any({
          description:
            'The state of the dataset contents. Can be one of READY, CREATING, SUCCEEDED, or FAILED.',
        }),
      ]),
    ),
    reason: Type.Optional(
      Type.Intersect([
        ReasonSchema,
        Type.Any({ description: 'The reason the dataset contents are in this state.' }),
      ]),
    ),
  },
  { description: 'The state of the dataset contents and the reason they are in this state.' },
)

export type DatasetContentStatus = Static<typeof DatasetContentStatusSchema>

export const GetDatasetContentResponseSchema = Type.Object({
  entries: Type.Optional(
    Type.Intersect([
      DatasetEntriesSchema,
      Type.Any({ description: 'A list of <code>DatasetEntry</code> objects.' }),
    ]),
  ),
  timestamp: Type.Optional(
    Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time when the request was made.' }),
    ]),
  ),
  status: Type.Optional(
    Type.Intersect([
      DatasetContentStatusSchema,
      Type.Any({ description: 'The status of the dataset content.' }),
    ]),
  ),
})

export type GetDatasetContentResponse = Static<typeof GetDatasetContentResponseSchema>

export const ServiceManagedChannelS3StorageSummarySchema = Type.Object(
  {},
  { description: 'Used to store channel data in an S3 bucket managed by IoT Analytics.' },
)

export type ServiceManagedChannelS3StorageSummary = Static<
  typeof ServiceManagedChannelS3StorageSummarySchema
>

export const CustomerManagedChannelS3StorageSummarySchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({ description: 'The name of the S3 bucket in which channel data is stored.' }),
      ]),
    ),
    keyPrefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({
          description:
            '(Optional) The prefix used to create the keys of the channel data objects. Each object in an S3 bucket has a key that is its unique identifier within the bucket (each object in a bucket has exactly one key). The prefix must end with a forward slash (/).',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
        }),
      ]),
    ),
  },
  { description: 'Used to store channel data in an S3 bucket that you manage.' },
)

export type CustomerManagedChannelS3StorageSummary = Static<
  typeof CustomerManagedChannelS3StorageSummarySchema
>

export const ChannelStorageSummarySchema = Type.Object(
  {
    serviceManagedS3: Type.Optional(
      Type.Intersect([
        ServiceManagedChannelS3StorageSummarySchema,
        Type.Any({
          description: 'Used to store channel data in an S3 bucket managed by IoT Analytics.',
        }),
      ]),
    ),
    customerManagedS3: Type.Optional(
      Type.Intersect([
        CustomerManagedChannelS3StorageSummarySchema,
        Type.Any({ description: 'Used to store channel data in an S3 bucket that you manage.' }),
      ]),
    ),
  },
  { description: 'Where channel data is stored.' },
)

export type ChannelStorageSummary = Static<typeof ChannelStorageSummarySchema>

export const ChannelSummarySchema = Type.Object(
  {
    channelName: Type.Optional(
      Type.Intersect([ChannelNameSchema, Type.Any({ description: 'The name of the channel.' })]),
    ),
    channelStorage: Type.Optional(
      Type.Intersect([
        ChannelStorageSummarySchema,
        Type.Any({ description: 'Where channel data is stored.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ChannelStatusSchema,
        Type.Any({ description: 'The status of the channel.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([TimestampSchema, Type.Any({ description: 'When the channel was created.' })]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time the channel was updated.' }),
      ]),
    ),
    lastMessageArrivalTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time when a new message arrived in the channel.</p> <p>IoT Analytics updates this value at most once per minute for one channel. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
        }),
      ]),
    ),
  },
  { description: 'A summary of information about a channel.' },
)

export type ChannelSummary = Static<typeof ChannelSummarySchema>

export const ChannelSummariesSchema = Type.Array(ChannelSummarySchema)

export type ChannelSummaries = Static<typeof ChannelSummariesSchema>

export const NextTokenSchema = Type.String()

export type NextToken = Static<typeof NextTokenSchema>

export const ListChannelsResponseSchema = Type.Object({
  channelSummaries: Type.Optional(
    Type.Intersect([
      ChannelSummariesSchema,
      Type.Any({ description: 'A list of <code>ChannelSummary</code> objects.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
      }),
    ]),
  ),
})

export type ListChannelsResponse = Static<typeof ListChannelsResponseSchema>

export const DatasetContentSummarySchema = Type.Object(
  {
    version: Type.Optional(
      Type.Intersect([
        DatasetContentVersionSchema,
        Type.Any({ description: 'The version of the dataset contents.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DatasetContentStatusSchema,
        Type.Any({ description: 'The status of the dataset contents.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The actual time the creation of the dataset contents was started.',
        }),
      ]),
    ),
    scheduleTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time the creation of the dataset contents was scheduled to start.',
        }),
      ]),
    ),
    completionTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The time the dataset content status was updated to SUCCEEDED or FAILED.',
        }),
      ]),
    ),
  },
  { description: 'Summary information about dataset contents.' },
)

export type DatasetContentSummary = Static<typeof DatasetContentSummarySchema>

export const DatasetContentSummariesSchema = Type.Array(DatasetContentSummarySchema)

export type DatasetContentSummaries = Static<typeof DatasetContentSummariesSchema>

export const ListDatasetContentsResponseSchema = Type.Object({
  datasetContentSummaries: Type.Optional(
    Type.Intersect([
      DatasetContentSummariesSchema,
      Type.Any({
        description: 'Summary information about dataset contents that have been created.',
      }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
      }),
    ]),
  ),
})

export type ListDatasetContentsResponse = Static<typeof ListDatasetContentsResponseSchema>

export const DatasetActionTypeSchema = Type.Union([
  Type.Literal('QUERY'),
  Type.Literal('CONTAINER'),
])

export type DatasetActionType = Static<typeof DatasetActionTypeSchema>

export const DatasetActionSummarySchema = Type.Object(
  {
    actionName: Type.Optional(
      Type.Intersect([
        DatasetActionNameSchema,
        Type.Any({
          description: "The name of the action that automatically creates the dataset's contents.",
        }),
      ]),
    ),
    actionType: Type.Optional(
      Type.Intersect([
        DatasetActionTypeSchema,
        Type.Any({
          description:
            "The type of action by which the dataset's contents are automatically created.",
        }),
      ]),
    ),
  },
  {
    description: "Information about the action that automatically creates the dataset's contents.",
  },
)

export type DatasetActionSummary = Static<typeof DatasetActionSummarySchema>

export const DatasetActionSummariesSchema = Type.Array(DatasetActionSummarySchema, {
  minItems: 1,
  maxItems: 1,
})

export type DatasetActionSummaries = Static<typeof DatasetActionSummariesSchema>

export const DatasetSummarySchema = Type.Object(
  {
    datasetName: Type.Optional(
      Type.Intersect([DatasetNameSchema, Type.Any({ description: 'The name of the dataset.' })]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DatasetStatusSchema,
        Type.Any({ description: 'The status of the dataset.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time the dataset was created.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time the dataset was updated.' }),
      ]),
    ),
    triggers: Type.Optional(
      Type.Intersect([
        DatasetTriggersSchema,
        Type.Any({
          description:
            'A list of triggers. A trigger causes dataset content to be populated at a specified time interval or when another dataset is populated. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects',
        }),
      ]),
    ),
    actions: Type.Optional(
      Type.Intersect([
        DatasetActionSummariesSchema,
        Type.Any({ description: 'A list of <code>DataActionSummary</code> objects.' }),
      ]),
    ),
  },
  { description: 'A summary of information about a dataset.' },
)

export type DatasetSummary = Static<typeof DatasetSummarySchema>

export const DatasetSummariesSchema = Type.Array(DatasetSummarySchema)

export type DatasetSummaries = Static<typeof DatasetSummariesSchema>

export const ListDatasetsResponseSchema = Type.Object({
  datasetSummaries: Type.Optional(
    Type.Intersect([
      DatasetSummariesSchema,
      Type.Any({ description: 'A list of <code>DatasetSummary</code> objects.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
      }),
    ]),
  ),
})

export type ListDatasetsResponse = Static<typeof ListDatasetsResponseSchema>

export const ServiceManagedDatastoreS3StorageSummarySchema = Type.Object(
  {},
  { description: 'Contains information about the data store that is managed by IoT Analytics.' },
)

export type ServiceManagedDatastoreS3StorageSummary = Static<
  typeof ServiceManagedDatastoreS3StorageSummarySchema
>

export const CustomerManagedDatastoreS3StorageSummarySchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({ description: 'The name of the Amazon S3 bucket where your data is stored.' }),
      ]),
    ),
    keyPrefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({
          description:
            '(Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/).',
        }),
      ]),
    ),
    roleArn: Type.Optional(
      Type.Intersect([
        RoleArnSchema,
        Type.Any({
          description:
            'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
        }),
      ]),
    ),
  },
  { description: 'Contains information about the data store that you manage.' },
)

export type CustomerManagedDatastoreS3StorageSummary = Static<
  typeof CustomerManagedDatastoreS3StorageSummarySchema
>

export const IotSiteWiseCustomerManagedDatastoreS3StorageSummarySchema = Type.Object(
  {
    bucket: Type.Optional(
      Type.Intersect([
        BucketNameSchema,
        Type.Any({ description: ' The name of the Amazon S3 bucket where your data is stored. ' }),
      ]),
    ),
    keyPrefix: Type.Optional(
      Type.Intersect([
        S3KeyPrefixSchema,
        Type.Any({
          description:
            ' (Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). ',
        }),
      ]),
    ),
  },
  {
    description:
      ' Contains information about the data store that you manage, which stores data used by IoT SiteWise. ',
  },
)

export type IotSiteWiseCustomerManagedDatastoreS3StorageSummary = Static<
  typeof IotSiteWiseCustomerManagedDatastoreS3StorageSummarySchema
>

export const DatastoreIotSiteWiseMultiLayerStorageSummarySchema = Type.Object(
  {
    customerManagedS3Storage: Type.Optional(
      Type.Intersect([
        IotSiteWiseCustomerManagedDatastoreS3StorageSummarySchema,
        Type.Any({
          description:
            'Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage.',
        }),
      ]),
    ),
  },
  {
    description:
      ' Contains information about the data store that you manage, which stores data used by IoT SiteWise. ',
  },
)

export type DatastoreIotSiteWiseMultiLayerStorageSummary = Static<
  typeof DatastoreIotSiteWiseMultiLayerStorageSummarySchema
>

export const DatastoreStorageSummarySchema = Type.Object(
  {
    serviceManagedS3: Type.Optional(
      Type.Intersect([
        ServiceManagedDatastoreS3StorageSummarySchema,
        Type.Any({
          description: 'Used to store data in an Amazon S3 bucket managed by IoT Analytics.',
        }),
      ]),
    ),
    customerManagedS3: Type.Optional(
      Type.Intersect([
        CustomerManagedDatastoreS3StorageSummarySchema,
        Type.Any({
          description: 'Used to store data in an Amazon S3 bucket managed by IoT Analytics.',
        }),
      ]),
    ),
    iotSiteWiseMultiLayerStorage: Type.Optional(
      Type.Intersect([
        DatastoreIotSiteWiseMultiLayerStorageSummarySchema,
        Type.Any({
          description:
            ' Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. ',
        }),
      ]),
    ),
  },
  { description: 'Contains information about your data store.' },
)

export type DatastoreStorageSummary = Static<typeof DatastoreStorageSummarySchema>

export const FileFormatTypeSchema = Type.Union([Type.Literal('JSON'), Type.Literal('PARQUET')])

export type FileFormatType = Static<typeof FileFormatTypeSchema>

export const DatastoreSummarySchema = Type.Object(
  {
    datastoreName: Type.Optional(
      Type.Intersect([
        DatastoreNameSchema,
        Type.Any({ description: 'The name of the data store.' }),
      ]),
    ),
    datastoreStorage: Type.Optional(
      Type.Intersect([
        DatastoreStorageSummarySchema,
        Type.Any({ description: 'Where data in a data store is stored.' }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        DatastoreStatusSchema,
        Type.Any({ description: 'The status of the data store.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the data store was created.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The last time the data store was updated.' }),
      ]),
    ),
    lastMessageArrivalTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            '<p>The last time when a new message arrived in the data store.</p> <p>IoT Analytics updates this value at most once per minute for Amazon Simple Storage Service one data store. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
        }),
      ]),
    ),
    fileFormatType: Type.Optional(
      Type.Intersect([
        FileFormatTypeSchema,
        Type.Any({ description: 'The file format of the data in the data store.' }),
      ]),
    ),
    datastorePartitions: Type.Optional(
      Type.Intersect([
        DatastorePartitionsSchema,
        Type.Any({
          description: ' Contains information about the partition dimensions in a data store. ',
        }),
      ]),
    ),
  },
  { description: 'A summary of information about a data store.' },
)

export type DatastoreSummary = Static<typeof DatastoreSummarySchema>

export const DatastoreSummariesSchema = Type.Array(DatastoreSummarySchema)

export type DatastoreSummaries = Static<typeof DatastoreSummariesSchema>

export const ListDatastoresResponseSchema = Type.Object({
  datastoreSummaries: Type.Optional(
    Type.Intersect([
      DatastoreSummariesSchema,
      Type.Any({ description: 'A list of <code>DatastoreSummary</code> objects.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
      }),
    ]),
  ),
})

export type ListDatastoresResponse = Static<typeof ListDatastoresResponseSchema>

export const PipelineSummarySchema = Type.Object(
  {
    pipelineName: Type.Optional(
      Type.Intersect([PipelineNameSchema, Type.Any({ description: 'The name of the pipeline.' })]),
    ),
    reprocessingSummaries: Type.Optional(
      Type.Intersect([
        ReprocessingSummariesSchema,
        Type.Any({ description: 'A summary of information about the pipeline reprocessing.' }),
      ]),
    ),
    creationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the pipeline was created.' }),
      ]),
    ),
    lastUpdateTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'When the pipeline was last updated.' }),
      ]),
    ),
  },
  { description: 'A summary of information about a pipeline.' },
)

export type PipelineSummary = Static<typeof PipelineSummarySchema>

export const PipelineSummariesSchema = Type.Array(PipelineSummarySchema)

export type PipelineSummaries = Static<typeof PipelineSummariesSchema>

export const ListPipelinesResponseSchema = Type.Object({
  pipelineSummaries: Type.Optional(
    Type.Intersect([
      PipelineSummariesSchema,
      Type.Any({ description: 'A list of <code>PipelineSummary</code> objects.' }),
    ]),
  ),
  nextToken: Type.Optional(
    Type.Intersect([
      NextTokenSchema,
      Type.Any({
        description:
          'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
      }),
    ]),
  ),
})

export type ListPipelinesResponse = Static<typeof ListPipelinesResponseSchema>

export const TagListSchema = Type.Array(TagSchema, { minItems: 1, maxItems: 50 })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = Type.Object({
  tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'The tags (metadata) that you have assigned to the resource.' }),
    ]),
  ),
})

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const MessagePayloadsSchema = Type.Array(MessagePayloadSchema, { minItems: 1, maxItems: 10 })

export type MessagePayloads = Static<typeof MessagePayloadsSchema>

export const LogResultSchema = Type.String()

export type LogResult = Static<typeof LogResultSchema>

export const RunPipelineActivityResponseSchema = Type.Object({
  payloads: Type.Optional(
    Type.Intersect([
      MessagePayloadsSchema,
      Type.Any({
        description:
          'The enriched or transformed sample message payloads as base64-encoded strings. (The results of running the pipeline activity on each input sample message payload, encoded in base64.)',
      }),
    ]),
  ),
  logResult: Type.Optional(
    Type.Intersect([
      LogResultSchema,
      Type.Any({
        description: 'In case the pipeline activity fails, the log message that is generated.',
      }),
    ]),
  ),
})

export type RunPipelineActivityResponse = Static<typeof RunPipelineActivityResponseSchema>

export const SampleChannelDataResponseSchema = Type.Object({
  payloads: Type.Optional(
    Type.Intersect([
      MessagePayloadsSchema,
      Type.Any({
        description:
          'The list of message samples. Each sample message is returned as a base64-encoded string.',
      }),
    ]),
  ),
})

export type SampleChannelDataResponse = Static<typeof SampleChannelDataResponseSchema>

export const StartPipelineReprocessingResponseSchema = Type.Object({
  reprocessingId: Type.Optional(
    Type.Intersect([
      ReprocessingIdSchema,
      Type.Any({ description: 'The ID of the pipeline reprocessing activity that was started.' }),
    ]),
  ),
})

export type StartPipelineReprocessingResponse = Static<
  typeof StartPipelineReprocessingResponseSchema
>

export const S3PathChannelMessageSchema = Type.String({
  pattern: "^[a-zA-Z0-9/_!'(){}\\*\\s\\.\\-\\=\\:]+$",
  minLength: 1,
  maxLength: 1024,
})

export type S3PathChannelMessage = Static<typeof S3PathChannelMessageSchema>

export const S3PathChannelMessagesSchema = Type.Array(S3PathChannelMessageSchema, {
  minItems: 1,
  maxItems: 100,
})

export type S3PathChannelMessages = Static<typeof S3PathChannelMessagesSchema>

export const TagResourceResponseSchema = Type.Object({})

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = Type.Object({})

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const MessagesSchema = Type.Array(MessageSchema)

export type Messages = Static<typeof MessagesSchema>

export const BatchPutMessageRequestSchema = Type.Object({
  channelName: Type.Intersect([
    ChannelNameSchema,
    Type.Any({ description: 'The name of the channel where the messages are sent.' }),
  ]),
  messages: Type.Intersect([
    MessagesSchema,
    Type.Any({
      description:
        '<p>The list of messages to be sent. Each message has the format: { "messageId": "string", "payload": "string"}.</p> <p>The field names of message payloads (data) that you send to IoT Analytics:</p> <ul> <li> <p>Must contain only alphanumeric characters and undescores (_). No other special characters are allowed.</p> </li> <li> <p>Must begin with an alphabetic character or single underscore (_).</p> </li> <li> <p>Cannot contain hyphens (-).</p> </li> <li> <p>In regular expression terms: "^[A-Za-z_]([A-Za-z0-9]*|[A-Za-z0-9][A-Za-z0-9_]*)$". </p> </li> <li> <p>Cannot be more than 255 characters.</p> </li> <li> <p>Are case insensitive. (Fields named foo and FOO in the same payload are considered duplicates.)</p> </li> </ul> <p>For example, {"temp_01": 29} or {"_temp_01": 29} are valid, but {"temp-01": 29}, {"01_temp": 29} or {"__temp_01": 29} are invalid in message payloads. </p>',
    }),
  ]),
})

export type BatchPutMessageRequest = Static<typeof BatchPutMessageRequestSchema>

export const CancelPipelineReprocessingRequestSchema = Type.Object({})

export type CancelPipelineReprocessingRequest = Static<
  typeof CancelPipelineReprocessingRequestSchema
>

export const ChannelMessagesSchema = Type.Object(
  {
    s3Paths: Type.Optional(
      Type.Intersect([
        S3PathChannelMessagesSchema,
        Type.Any({
          description:
            '<p>Specifies one or more keys that identify the Amazon Simple Storage Service (Amazon S3) objects that save your channel messages.</p> <p>You must use the full path for the key.</p> <p>Example path: <code>channel/mychannel/__dt=2020-02-29 00:00:00/1582940490000_1582940520000_123456789012_mychannel_0_2118.0.json.gz</code> </p>',
        }),
      ]),
    ),
  },
  { description: 'Specifies one or more sets of channel messages.' },
)

export type ChannelMessages = Static<typeof ChannelMessagesSchema>

export const CreateChannelRequestSchema = Type.Object({
  channelName: Type.Intersect([
    ChannelNameSchema,
    Type.Any({ description: 'The name of the channel.' }),
  ]),
  channelStorage: Type.Optional(
    Type.Intersect([
      ChannelStorageSchema,
      Type.Any({
        description:
          "Where channel data is stored. You can choose one of <code>serviceManagedS3</code> or <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. You can't change this storage option after the channel is created.",
      }),
    ]),
  ),
  retentionPeriod: Type.Optional(
    Type.Intersect([
      RetentionPeriodSchema,
      Type.Any({
        description:
          'How long, in days, message data is kept for the channel. When <code>customerManagedS3</code> storage is selected, this parameter is ignored.',
      }),
    ]),
  ),
  tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'Metadata which can be used to manage the channel.' }),
    ]),
  ),
})

export type CreateChannelRequest = Static<typeof CreateChannelRequestSchema>

export const CreateDatasetContentRequestSchema = Type.Object({
  versionId: Type.Optional(
    Type.Intersect([
      DatasetContentVersionSchema,
      Type.Any({
        description:
          'The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
      }),
    ]),
  ),
})

export type CreateDatasetContentRequest = Static<typeof CreateDatasetContentRequestSchema>

export const CreateDatasetRequestSchema = Type.Object({
  datasetName: Type.Intersect([
    DatasetNameSchema,
    Type.Any({ description: 'The name of the dataset.' }),
  ]),
  actions: Type.Intersect([
    DatasetActionsSchema,
    Type.Any({ description: 'A list of actions that create the dataset contents.' }),
  ]),
  triggers: Type.Optional(
    Type.Intersect([
      DatasetTriggersSchema,
      Type.Any({
        description:
          "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
      }),
    ]),
  ),
  contentDeliveryRules: Type.Optional(
    Type.Intersect([
      DatasetContentDeliveryRulesSchema,
      Type.Any({
        description:
          'When dataset contents are created, they are delivered to destinations specified here.',
      }),
    ]),
  ),
  retentionPeriod: Type.Optional(
    Type.Intersect([
      RetentionPeriodSchema,
      Type.Any({
        description:
          'Optional. How long, in days, versions of dataset contents are kept for the dataset. If not specified or set to <code>null</code>, versions of dataset contents are retained for at most 90 days. The number of versions of dataset contents retained is determined by the <code>versioningConfiguration</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions"> Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
      }),
    ]),
  ),
  versioningConfiguration: Type.Optional(
    Type.Intersect([
      VersioningConfigurationSchema,
      Type.Any({
        description:
          'Optional. How many versions of dataset contents are kept. If not specified or set to null, only the latest version plus the latest succeeded version (if they are different) are kept for the time period specified by the <code>retentionPeriod</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions">Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
      }),
    ]),
  ),
  tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'Metadata which can be used to manage the dataset.' }),
    ]),
  ),
  lateDataRules: Type.Optional(
    Type.Intersect([
      LateDataRulesSchema,
      Type.Any({
        description:
          'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
      }),
    ]),
  ),
})

export type CreateDatasetRequest = Static<typeof CreateDatasetRequestSchema>

export const CreateDatastoreRequestSchema = Type.Object({
  datastoreName: Type.Intersect([
    DatastoreNameSchema,
    Type.Any({ description: 'The name of the data store.' }),
  ]),
  datastoreStorage: Type.Optional(
    Type.Intersect([
      DatastoreStorageSchema,
      Type.Any({
        description:
          "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
      }),
    ]),
  ),
  retentionPeriod: Type.Optional(
    Type.Intersect([
      RetentionPeriodSchema,
      Type.Any({
        description:
          'How long, in days, message data is kept for the data store. When <code>customerManagedS3</code> storage is selected, this parameter is ignored.',
      }),
    ]),
  ),
  tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'Metadata which can be used to manage the data store.' }),
    ]),
  ),
  fileFormatConfiguration: Type.Optional(
    Type.Intersect([
      FileFormatConfigurationSchema,
      Type.Any({
        description:
          '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
      }),
    ]),
  ),
  datastorePartitions: Type.Optional(
    Type.Intersect([
      DatastorePartitionsSchema,
      Type.Any({
        description: ' Contains information about the partition dimensions in a data store. ',
      }),
    ]),
  ),
})

export type CreateDatastoreRequest = Static<typeof CreateDatastoreRequestSchema>

export const CreatePipelineRequestSchema = Type.Object({
  pipelineName: Type.Intersect([
    PipelineNameSchema,
    Type.Any({ description: 'The name of the pipeline.' }),
  ]),
  pipelineActivities: Type.Intersect([
    PipelineActivitiesSchema,
    Type.Any({
      description:
        '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda unctions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
    }),
  ]),
  tags: Type.Optional(
    Type.Intersect([
      TagListSchema,
      Type.Any({ description: 'Metadata which can be used to manage the pipeline.' }),
    ]),
  ),
})

export type CreatePipelineRequest = Static<typeof CreatePipelineRequestSchema>

export const DeleteChannelRequestSchema = Type.Object({})

export type DeleteChannelRequest = Static<typeof DeleteChannelRequestSchema>

export const DeleteDatasetContentRequestSchema = Type.Object({})

export type DeleteDatasetContentRequest = Static<typeof DeleteDatasetContentRequestSchema>

export const DeleteDatasetRequestSchema = Type.Object({})

export type DeleteDatasetRequest = Static<typeof DeleteDatasetRequestSchema>

export const DeleteDatastoreRequestSchema = Type.Object({})

export type DeleteDatastoreRequest = Static<typeof DeleteDatastoreRequestSchema>

export const DeletePipelineRequestSchema = Type.Object({})

export type DeletePipelineRequest = Static<typeof DeletePipelineRequestSchema>

export const IncludeStatisticsFlagSchema = Type.Boolean()

export type IncludeStatisticsFlag = Static<typeof IncludeStatisticsFlagSchema>

export const DescribeChannelRequestSchema = Type.Object({})

export type DescribeChannelRequest = Static<typeof DescribeChannelRequestSchema>

export const DescribeDatasetRequestSchema = Type.Object({})

export type DescribeDatasetRequest = Static<typeof DescribeDatasetRequestSchema>

export const DescribeDatastoreRequestSchema = Type.Object({})

export type DescribeDatastoreRequest = Static<typeof DescribeDatastoreRequestSchema>

export const DescribeLoggingOptionsRequestSchema = Type.Object({})

export type DescribeLoggingOptionsRequest = Static<typeof DescribeLoggingOptionsRequestSchema>

export const DescribePipelineRequestSchema = Type.Object({})

export type DescribePipelineRequest = Static<typeof DescribePipelineRequestSchema>

export const EndTimeSchema = Type.String({ format: 'date-time' })

export type EndTime = Static<typeof EndTimeSchema>

export const GetDatasetContentRequestSchema = Type.Object({})

export type GetDatasetContentRequest = Static<typeof GetDatasetContentRequestSchema>

export const MaxResultsSchema = Type.Integer({ minimum: 1, maximum: 250 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListChannelsRequestSchema = Type.Object({})

export type ListChannelsRequest = Static<typeof ListChannelsRequestSchema>

export const ListDatasetContentsRequestSchema = Type.Object({})

export type ListDatasetContentsRequest = Static<typeof ListDatasetContentsRequestSchema>

export const ListDatasetsRequestSchema = Type.Object({})

export type ListDatasetsRequest = Static<typeof ListDatasetsRequestSchema>

export const ListDatastoresRequestSchema = Type.Object({})

export type ListDatastoresRequest = Static<typeof ListDatastoresRequestSchema>

export const ListPipelinesRequestSchema = Type.Object({})

export type ListPipelinesRequest = Static<typeof ListPipelinesRequestSchema>

export const ResourceArnSchema = Type.String({ minLength: 20, maxLength: 2048 })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object({})

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const MaxMessagesSchema = Type.Integer({ minimum: 1, maximum: 10 })

export type MaxMessages = Static<typeof MaxMessagesSchema>

export const PutLoggingOptionsRequestSchema = Type.Object({
  loggingOptions: Type.Intersect([
    LoggingOptionsSchema,
    Type.Any({ description: 'The new values of the IoT Analytics logging options.' }),
  ]),
})

export type PutLoggingOptionsRequest = Static<typeof PutLoggingOptionsRequestSchema>

export const RunPipelineActivityRequestSchema = Type.Object({
  pipelineActivity: Type.Intersect([
    PipelineActivitySchema,
    Type.Any({
      description:
        'The pipeline activity that is run. This must not be a channel activity or a data store activity because these activities are used in a pipeline only to load the original message and to store the (possibly) transformed message. If a Lambda activity is specified, only short-running Lambda functions (those with a timeout of less than 30 seconds or less) can be used.',
    }),
  ]),
  payloads: Type.Intersect([
    MessagePayloadsSchema,
    Type.Any({ description: 'The sample message payloads on which the pipeline activity is run.' }),
  ]),
})

export type RunPipelineActivityRequest = Static<typeof RunPipelineActivityRequestSchema>

export const StartTimeSchema = Type.String({ format: 'date-time' })

export type StartTime = Static<typeof StartTimeSchema>

export const SampleChannelDataRequestSchema = Type.Object({})

export type SampleChannelDataRequest = Static<typeof SampleChannelDataRequestSchema>

export const StartPipelineReprocessingRequestSchema = Type.Object({
  startTime: Type.Optional(
    Type.Intersect([
      StartTimeSchema,
      Type.Any({
        description:
          '<p>The start time (inclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>startTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
      }),
    ]),
  ),
  endTime: Type.Optional(
    Type.Intersect([
      EndTimeSchema,
      Type.Any({
        description:
          '<p>The end time (exclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>endTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
      }),
    ]),
  ),
  channelMessages: Type.Optional(
    Type.Intersect([
      ChannelMessagesSchema,
      Type.Any({
        description:
          '<p>Specifies one or more sets of channel messages that you want to reprocess.</p> <p>If you use the <code>channelMessages</code> object, you must not specify a value for <code>startTime</code> and <code>endTime</code>.</p>',
      }),
    ]),
  ),
})

export type StartPipelineReprocessingRequest = Static<typeof StartPipelineReprocessingRequestSchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagResourceRequestSchema = Type.Object({
  tags: Type.Intersect([
    TagListSchema,
    Type.Any({ description: 'The new or modified tags for the resource.' }),
  ]),
})

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = Type.Object({})

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateChannelRequestSchema = Type.Object({
  channelStorage: Type.Optional(
    Type.Intersect([
      ChannelStorageSchema,
      Type.Any({
        description:
          "Where channel data is stored. You can choose one of <code>serviceManagedS3</code> or <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. You can't change this storage option after the channel is created.",
      }),
    ]),
  ),
  retentionPeriod: Type.Optional(
    Type.Intersect([
      RetentionPeriodSchema,
      Type.Any({
        description:
          "How long, in days, message data is kept for the channel. The retention period can't be updated if the channel's Amazon S3 storage is customer-managed.",
      }),
    ]),
  ),
})

export type UpdateChannelRequest = Static<typeof UpdateChannelRequestSchema>

export const UpdateDatasetRequestSchema = Type.Object({
  actions: Type.Intersect([
    DatasetActionsSchema,
    Type.Any({ description: 'A list of <code>DatasetAction</code> objects.' }),
  ]),
  triggers: Type.Optional(
    Type.Intersect([
      DatasetTriggersSchema,
      Type.Any({
        description:
          'A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.',
      }),
    ]),
  ),
  contentDeliveryRules: Type.Optional(
    Type.Intersect([
      DatasetContentDeliveryRulesSchema,
      Type.Any({
        description:
          'When dataset contents are created, they are delivered to destinations specified here.',
      }),
    ]),
  ),
  retentionPeriod: Type.Optional(
    Type.Intersect([
      RetentionPeriodSchema,
      Type.Any({ description: 'How long, in days, dataset contents are kept for the dataset.' }),
    ]),
  ),
  versioningConfiguration: Type.Optional(
    Type.Intersect([
      VersioningConfigurationSchema,
      Type.Any({
        description:
          'Optional. How many versions of dataset contents are kept. If not specified or set to null, only the latest version plus the latest succeeded version (if they are different) are kept for the time period specified by the <code>retentionPeriod</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions">Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
      }),
    ]),
  ),
  lateDataRules: Type.Optional(
    Type.Intersect([
      LateDataRulesSchema,
      Type.Any({
        description:
          'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
      }),
    ]),
  ),
})

export type UpdateDatasetRequest = Static<typeof UpdateDatasetRequestSchema>

export const UpdateDatastoreRequestSchema = Type.Object({
  retentionPeriod: Type.Optional(
    Type.Intersect([
      RetentionPeriodSchema,
      Type.Any({
        description:
          "How long, in days, message data is kept for the data store. The retention period can't be updated if the data store's Amazon S3 storage is customer-managed.",
      }),
    ]),
  ),
  datastoreStorage: Type.Optional(
    Type.Intersect([
      DatastoreStorageSchema,
      Type.Any({
        description:
          "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
      }),
    ]),
  ),
  fileFormatConfiguration: Type.Optional(
    Type.Intersect([
      FileFormatConfigurationSchema,
      Type.Any({
        description:
          '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
      }),
    ]),
  ),
})

export type UpdateDatastoreRequest = Static<typeof UpdateDatastoreRequestSchema>

export const UpdatePipelineRequestSchema = Type.Object({
  pipelineActivities: Type.Intersect([
    PipelineActivitiesSchema,
    Type.Any({
      description:
        '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda functions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
    }),
  ]),
})

export type UpdatePipelineRequest = Static<typeof UpdatePipelineRequestSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
