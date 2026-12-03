import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MessageIdSchema = v.pipe(
  v.string(),
  v.regex(/\p{ASCII}*/u),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type MessageId = v.InferOutput<typeof MessageIdSchema>

export const ErrorCodeSchema = v.string()

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const BatchPutMessageErrorEntrySchema = v.pipe(
  v.partial(
    v.object({
      messageId: v.intersect([
        MessageIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the message that caused the error. See the value corresponding to the <code>messageId</code> key in the message object.',
          ),
        ),
      ]),
      errorCode: v.intersect([
        ErrorCodeSchema,
        v.pipe(v.any(), v.description('The code associated with the error.')),
      ]),
      errorMessage: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description('The message associated with the error.')),
      ]),
    }),
  ),
  v.description('Contains informations about errors.'),
)

export type BatchPutMessageErrorEntry = v.InferOutput<typeof BatchPutMessageErrorEntrySchema>

export const BatchPutMessageErrorEntriesSchema = v.array(BatchPutMessageErrorEntrySchema)

export type BatchPutMessageErrorEntries = v.InferOutput<typeof BatchPutMessageErrorEntriesSchema>

export const BatchPutMessageResponseSchema = v.partial(
  v.object({
    batchPutMessageErrorEntries: v.intersect([
      BatchPutMessageErrorEntriesSchema,
      v.pipe(
        v.any(),
        v.description('A list of any errors encountered when sending the messages to the channel.'),
      ),
    ]),
  }),
)

export type BatchPutMessageResponse = v.InferOutput<typeof BatchPutMessageResponseSchema>

export const MessagePayloadSchema = v.string()

export type MessagePayload = v.InferOutput<typeof MessagePayloadSchema>

export const MessageSchema = v.pipe(
  v.object({
    messageId: v.intersect([
      MessageIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID you want to assign to the message. Each <code>messageId</code> must be unique within each batch sent.',
        ),
      ),
    ]),
    payload: v.intersect([
      MessagePayloadSchema,
      v.pipe(
        v.any(),
        v.description(
          'The payload of the message. This can be a JSON string or a base64-encoded string representing binary data, in which case you must decode it by means of a pipeline activity.',
        ),
      ),
    ]),
  }),
  v.description('Information about a message.'),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const InvalidRequestExceptionSchema = v.any()

export type InvalidRequestException = v.InferOutput<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = v.any()

export type InternalFailureException = v.InferOutput<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = v.any()

export type ServiceUnavailableException = v.InferOutput<typeof ServiceUnavailableExceptionSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const CancelPipelineReprocessingResponseSchema = v.partial(v.object({}))

export type CancelPipelineReprocessingResponse = v.InferOutput<
  typeof CancelPipelineReprocessingResponseSchema
>

export const ChannelNameSchema = v.pipe(
  v.string(),
  v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ChannelName = v.InferOutput<typeof ChannelNameSchema>

export const ChannelArnSchema = v.string()

export type ChannelArn = v.InferOutput<typeof ChannelArnSchema>

export const UnlimitedRetentionPeriodSchema = v.boolean()

export type UnlimitedRetentionPeriod = v.InferOutput<typeof UnlimitedRetentionPeriodSchema>

export const RetentionPeriodInDaysSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type RetentionPeriodInDays = v.InferOutput<typeof RetentionPeriodInDaysSchema>

export const RetentionPeriodSchema = v.pipe(
  v.partial(
    v.object({
      unlimited: v.intersect([
        UnlimitedRetentionPeriodSchema,
        v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
      ]),
      numberOfDays: v.intersect([
        RetentionPeriodInDaysSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
          ),
        ),
      ]),
    }),
  ),
  v.description('How long, in days, message data is kept.'),
)

export type RetentionPeriod = v.InferOutput<typeof RetentionPeriodSchema>

export const CreateChannelResponseSchema = v.partial(
  v.object({
    channelName: v.intersect([
      ChannelNameSchema,
      v.pipe(v.any(), v.description('The name of the channel.')),
    ]),
    channelArn: v.intersect([
      ChannelArnSchema,
      v.pipe(v.any(), v.description('The ARN of the channel.')),
    ]),
    retentionPeriod: v.intersect([
      RetentionPeriodSchema,
      v.pipe(v.any(), v.description('How long, in days, message data is kept for the channel.')),
    ]),
  }),
)

export type CreateChannelResponse = v.InferOutput<typeof CreateChannelResponseSchema>

export const ServiceManagedChannelS3StorageSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
  ),
)

export type ServiceManagedChannelS3Storage = v.InferOutput<
  typeof ServiceManagedChannelS3StorageSchema
>

export const BucketNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9.\-_]*$/),
  v.minCodePoints(3),
  v.maxCodePoints(255),
)

export type BucketName = v.InferOutput<typeof BucketNameSchema>

export const S3KeyPrefixSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9!_.*'()\/{}:-]*\/$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type S3KeyPrefix = v.InferOutput<typeof S3KeyPrefixSchema>

export const RoleArnSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type RoleArn = v.InferOutput<typeof RoleArnSchema>

export const CustomerManagedChannelS3StorageSchema = v.pipe(
  v.object({
    bucket: v.intersect([
      BucketNameSchema,
      v.pipe(v.any(), v.description('The name of the S3 bucket in which channel data is stored.')),
    ]),
    keyPrefix: v.optional(
      v.intersect([
        S3KeyPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Optional) The prefix used to create the keys of the channel data objects. Each object in an S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/).',
          ),
        ),
      ]),
    ),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
        ),
      ),
    ]),
  }),
  v.description(
    "Used to store channel data in an S3 bucket that you manage. If customer-managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
  ),
)

export type CustomerManagedChannelS3Storage = v.InferOutput<
  typeof CustomerManagedChannelS3StorageSchema
>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.object({
    key: v.intersect([TagKeySchema, v.pipe(v.any(), v.description("The tag's key."))]),
    value: v.intersect([TagValueSchema, v.pipe(v.any(), v.description("The tag's value."))]),
  }),
  v.description('A set of key-value pairs that are used to manage the resource.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const ResourceAlreadyExistsExceptionSchema = v.any()

export type ResourceAlreadyExistsException = v.InferOutput<
  typeof ResourceAlreadyExistsExceptionSchema
>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const DatasetNameSchema = v.pipe(
  v.string(),
  v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DatasetName = v.InferOutput<typeof DatasetNameSchema>

export const DatasetArnSchema = v.string()

export type DatasetArn = v.InferOutput<typeof DatasetArnSchema>

export const CreateDatasetResponseSchema = v.partial(
  v.object({
    datasetName: v.intersect([
      DatasetNameSchema,
      v.pipe(v.any(), v.description('The name of the dataset.')),
    ]),
    datasetArn: v.intersect([
      DatasetArnSchema,
      v.pipe(v.any(), v.description('The ARN of the dataset.')),
    ]),
    retentionPeriod: v.intersect([
      RetentionPeriodSchema,
      v.pipe(
        v.any(),
        v.description('How long, in days, dataset contents are kept for the dataset.'),
      ),
    ]),
  }),
)

export type CreateDatasetResponse = v.InferOutput<typeof CreateDatasetResponseSchema>

export const DatasetActionNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DatasetActionName = v.InferOutput<typeof DatasetActionNameSchema>

export const SqlQuerySchema = v.string()

export type SqlQuery = v.InferOutput<typeof SqlQuerySchema>

export const OffsetSecondsSchema = v.pipe(v.number(), v.integer())

export type OffsetSeconds = v.InferOutput<typeof OffsetSecondsSchema>

export const TimeExpressionSchema = v.string()

export type TimeExpression = v.InferOutput<typeof TimeExpressionSchema>

export const DeltaTimeSchema = v.pipe(
  v.object({
    offsetSeconds: v.intersect([
      OffsetSecondsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of seconds of estimated in-flight lag time of message data. When you create dataset contents using message data from a specified timeframe, some message data might still be in flight when processing begins, and so do not arrive in time to be processed. Use this field to make allowances for the in flight time of your message data, so that data not processed from a previous timeframe is included with the next timeframe. Otherwise, missed message data would be excluded from processing during the next timeframe too, because its timestamp places it within the previous timeframe.',
        ),
      ),
    ]),
    timeExpression: v.intersect([
      TimeExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'An expression by which the time of the message data might be determined. This can be the name of a timestamp field or a SQL expression that is used to derive the time the message data was generated.',
        ),
      ),
    ]),
  }),
  v.description(
    'Used to limit data to that which has arrived since the last execution of the action.',
  ),
)

export type DeltaTime = v.InferOutput<typeof DeltaTimeSchema>

export const QueryFilterSchema = v.pipe(
  v.partial(
    v.object({
      deltaTime: v.intersect([
        DeltaTimeSchema,
        v.pipe(
          v.any(),
          v.description(
            'Used to limit data to that which has arrived since the last execution of the action.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information that is used to filter message data, to segregate it according to the timeframe in which it arrives.',
  ),
)

export type QueryFilter = v.InferOutput<typeof QueryFilterSchema>

export const QueryFiltersSchema = v.pipe(v.array(QueryFilterSchema), v.minLength(0), v.maxLength(1))

export type QueryFilters = v.InferOutput<typeof QueryFiltersSchema>

export const SqlQueryDatasetActionSchema = v.pipe(
  v.object({
    sqlQuery: v.intersect([SqlQuerySchema, v.pipe(v.any(), v.description('A SQL query string.'))]),
    filters: v.optional(
      v.intersect([
        QueryFiltersSchema,
        v.pipe(v.any(), v.description('Prefilters applied to message data.')),
      ]),
    ),
  }),
  v.description('The SQL query to modify the message.'),
)

export type SqlQueryDatasetAction = v.InferOutput<typeof SqlQueryDatasetActionSchema>

export const ImageSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type Image = v.InferOutput<typeof ImageSchema>

export const ComputeTypeSchema = v.picklist(['ACU_1', 'ACU_2'])

export type ComputeType = v.InferOutput<typeof ComputeTypeSchema>

export const VolumeSizeInGBSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50))

export type VolumeSizeInGB = v.InferOutput<typeof VolumeSizeInGBSchema>

export const ResourceConfigurationSchema = v.pipe(
  v.object({
    computeType: v.intersect([
      ComputeTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of the compute resource used to execute the <code>containerAction</code>. Possible values are: <code>ACU_1</code> (vCPU=4, memory=16 GiB) or <code>ACU_2</code> (vCPU=8, memory=32 GiB).',
        ),
      ),
    ]),
    volumeSizeInGB: v.intersect([
      VolumeSizeInGBSchema,
      v.pipe(
        v.any(),
        v.description(
          'The size, in GB, of the persistent storage available to the resource instance used to execute the <code>containerAction</code> (min: 1, max: 50).',
        ),
      ),
    ]),
  }),
  v.description(
    'The configuration of the resource used to execute the <code>containerAction</code>.',
  ),
)

export type ResourceConfiguration = v.InferOutput<typeof ResourceConfigurationSchema>

export const VariableNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type VariableName = v.InferOutput<typeof VariableNameSchema>

export const StringValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))

export type StringValue = v.InferOutput<typeof StringValueSchema>

export const DoubleValueSchema = v.number()

export type DoubleValue = v.InferOutput<typeof DoubleValueSchema>

export const DatasetContentVersionValueSchema = v.pipe(
  v.object({
    datasetName: v.intersect([
      DatasetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the dataset whose latest contents are used as input to the notebook or application.',
        ),
      ),
    ]),
  }),
  v.description(
    'The dataset whose latest contents are used as input to the notebook or application.',
  ),
)

export type DatasetContentVersionValue = v.InferOutput<typeof DatasetContentVersionValueSchema>

export const OutputFileNameSchema = v.pipe(v.string(), v.regex(/[\w\.-]{1,255}/))

export type OutputFileName = v.InferOutput<typeof OutputFileNameSchema>

export const OutputFileUriValueSchema = v.pipe(
  v.object({
    fileName: v.intersect([
      OutputFileNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The URI of the location where dataset contents are stored, usually the URI of a file in an S3 bucket.',
        ),
      ),
    ]),
  }),
  v.description('The value of the variable as a structure that specifies an output file URI.'),
)

export type OutputFileUriValue = v.InferOutput<typeof OutputFileUriValueSchema>

export const VariableSchema = v.pipe(
  v.object({
    name: v.intersect([
      VariableNameSchema,
      v.pipe(v.any(), v.description('The name of the variable.')),
    ]),
    stringValue: v.optional(
      v.intersect([
        StringValueSchema,
        v.pipe(v.any(), v.description('The value of the variable as a string.')),
      ]),
    ),
    doubleValue: v.optional(
      v.intersect([
        DoubleValueSchema,
        v.pipe(v.any(), v.description('The value of the variable as a double (numeric).')),
      ]),
    ),
    datasetContentVersionValue: v.optional(
      v.intersect([
        DatasetContentVersionValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the variable as a structure that specifies a dataset content version.',
          ),
        ),
      ]),
    ),
    outputFileUriValue: v.optional(
      v.intersect([
        OutputFileUriValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the variable as a structure that specifies an output file URI.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'An instance of a variable to be passed to the <code>containerAction</code> execution. Each variable must have a name and a value given by one of <code>stringValue</code>, <code>datasetContentVersionValue</code>, or <code>outputFileUriValue</code>.',
  ),
)

export type Variable = v.InferOutput<typeof VariableSchema>

export const VariablesSchema = v.pipe(v.array(VariableSchema), v.minLength(0), v.maxLength(50))

export type Variables = v.InferOutput<typeof VariablesSchema>

export const ContainerDatasetActionSchema = v.pipe(
  v.object({
    image: v.intersect([
      ImageSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the Docker container stored in your account. The Docker container contains an application and required support libraries and is used to generate dataset contents.',
        ),
      ),
    ]),
    executionRoleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that gives permission to the system to access required resources to run the <code>containerAction</code>. This includes, at minimum, permission to retrieve the dataset contents that are the input to the containerized application.',
        ),
      ),
    ]),
    resourceConfiguration: v.intersect([
      ResourceConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Configuration of the resource that executes the <code>containerAction</code>.',
        ),
      ),
    ]),
    variables: v.optional(
      v.intersect([
        VariablesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The values of variables used in the context of the execution of the containerized application (basically, parameters passed to the application). Each variable must have a name and a value given by one of <code>stringValue</code>, <code>datasetContentVersionValue</code>, or <code>outputFileUriValue</code>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Information required to run the <code>containerAction</code> to produce dataset contents.',
  ),
)

export type ContainerDatasetAction = v.InferOutput<typeof ContainerDatasetActionSchema>

export const DatasetActionSchema = v.pipe(
  v.partial(
    v.object({
      actionName: v.intersect([
        DatasetActionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the dataset action by which dataset contents are automatically created.',
          ),
        ),
      ]),
      queryAction: v.intersect([
        SqlQueryDatasetActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'An <code>SqlQueryDatasetAction</code> object that uses an SQL query to automatically create dataset contents.',
          ),
        ),
      ]),
      containerAction: v.intersect([
        ContainerDatasetActionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information that allows the system to run a containerized application to create the dataset contents. The application must be in a Docker container along with any required support libraries.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A <code>DatasetAction</code> object that specifies how dataset contents are automatically created.',
  ),
)

export type DatasetAction = v.InferOutput<typeof DatasetActionSchema>

export const ScheduleExpressionSchema = v.string()

export type ScheduleExpression = v.InferOutput<typeof ScheduleExpressionSchema>

export const ScheduleSchema = v.pipe(
  v.partial(
    v.object({
      expression: v.intersect([
        ScheduleExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The expression that defines when to trigger an update. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html">Schedule Expressions for Rules</a> in the <i>Amazon CloudWatch Events User Guide</i>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The schedule for when to trigger an update.'),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const TriggeringDatasetSchema = v.pipe(
  v.object({
    name: v.intersect([
      DatasetNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the dataset whose content generation triggers the new dataset content generation.',
        ),
      ),
    ]),
  }),
  v.description(
    'Information about the dataset whose content generation triggers the new dataset content generation.',
  ),
)

export type TriggeringDataset = v.InferOutput<typeof TriggeringDatasetSchema>

export const DatasetTriggerSchema = v.pipe(
  v.partial(
    v.object({
      schedule: v.intersect([
        ScheduleSchema,
        v.pipe(v.any(), v.description('The Schedule when the trigger is initiated.')),
      ]),
      dataset: v.intersect([
        TriggeringDatasetSchema,
        v.pipe(
          v.any(),
          v.description(
            "The dataset whose content creation triggers the creation of this dataset's contents.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The <code>DatasetTrigger</code> that specifies when the dataset is automatically updated.',
  ),
)

export type DatasetTrigger = v.InferOutput<typeof DatasetTriggerSchema>

export const EntryNameSchema = v.string()

export type EntryName = v.InferOutput<typeof EntryNameSchema>

export const IotEventsInputNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z][a-zA-Z0-9_]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type IotEventsInputName = v.InferOutput<typeof IotEventsInputNameSchema>

export const IotEventsDestinationConfigurationSchema = v.pipe(
  v.object({
    inputName: v.intersect([
      IotEventsInputNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the IoT Events input to which dataset contents are delivered.'),
      ),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that grants IoT Analytics permission to deliver dataset contents to an IoT Events input.',
        ),
      ),
    ]),
  }),
  v.description('Configuration information for delivery of dataset contents to IoT Events.'),
)

export type IotEventsDestinationConfiguration = v.InferOutput<
  typeof IotEventsDestinationConfigurationSchema
>

export const BucketKeyExpressionSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9!_.*'()\/{}:-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type BucketKeyExpression = v.InferOutput<typeof BucketKeyExpressionSchema>

export const GlueTableNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150))

export type GlueTableName = v.InferOutput<typeof GlueTableNameSchema>

export const GlueDatabaseNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150))

export type GlueDatabaseName = v.InferOutput<typeof GlueDatabaseNameSchema>

export const GlueConfigurationSchema = v.pipe(
  v.object({
    tableName: v.intersect([
      GlueTableNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the table in your Glue Data Catalog that is used to perform the ETL operations. An Glue Data Catalog table contains partitioned data and descriptions of data sources and targets.',
        ),
      ),
    ]),
    databaseName: v.intersect([
      GlueDatabaseNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the database in your Glue Data Catalog in which the table is located. An Glue Data Catalog database contains metadata tables.',
        ),
      ),
    ]),
  }),
  v.description(
    'Configuration information for coordination with Glue, a fully managed extract, transform and load (ETL) service.',
  ),
)

export type GlueConfiguration = v.InferOutput<typeof GlueConfigurationSchema>

export const S3DestinationConfigurationSchema = v.pipe(
  v.object({
    bucket: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the S3 bucket to which dataset contents are delivered.'),
      ),
    ]),
    key: v.intersect([
      BucketKeyExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The key of the dataset contents object in an S3 bucket. Each object has a key that is a unique identifier. Each object has exactly one key.</p> <p>You can create a unique key with the following options:</p> <ul> <li> <p>Use <code>!{iotanalytics:scheduleTime}</code> to insert the time of a scheduled SQL query run.</p> </li> <li> <p>Use <code>!{iotanalytics:versionId}</code> to insert a unique hash that identifies a dataset content.</p> </li> <li> <p>Use <code>!{iotanalytics:creationTime}</code> to insert the creation time of a dataset content.</p> </li> </ul> <p>The following example creates a unique key for a CSV file: <code>dataset/mydataset/!{iotanalytics:scheduleTime}/!{iotanalytics:versionId}.csv</code> </p> <note> <p>If you don't use <code>!{iotanalytics:versionId}</code> to specify the key, you might get duplicate keys. For example, you might have two dataset contents with the same <code>scheduleTime</code> but different <code>versionId</code>s. This means that one dataset content overwrites the other. </p> </note>",
        ),
      ),
    ]),
    glueConfiguration: v.optional(
      v.intersect([
        GlueConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information for coordination with Glue, a fully managed extract, transform and load (ETL) service.',
          ),
        ),
      ]),
    ),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 and Glue resources.',
        ),
      ),
    ]),
  }),
  v.description(
    'Configuration information for delivery of dataset contents to Amazon Simple Storage Service (Amazon S3).',
  ),
)

export type S3DestinationConfiguration = v.InferOutput<typeof S3DestinationConfigurationSchema>

export const DatasetContentDeliveryDestinationSchema = v.pipe(
  v.partial(
    v.object({
      iotEventsDestinationConfiguration: v.intersect([
        IotEventsDestinationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information for delivery of dataset contents to IoT Events.',
          ),
        ),
      ]),
      s3DestinationConfiguration: v.intersect([
        S3DestinationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Configuration information for delivery of dataset contents to Amazon S3.'),
        ),
      ]),
    }),
  ),
  v.description('The destination to which dataset contents are delivered.'),
)

export type DatasetContentDeliveryDestination = v.InferOutput<
  typeof DatasetContentDeliveryDestinationSchema
>

export const DatasetContentDeliveryRuleSchema = v.pipe(
  v.object({
    entryName: v.optional(
      v.intersect([
        EntryNameSchema,
        v.pipe(v.any(), v.description('The name of the dataset content delivery rules entry.')),
      ]),
    ),
    destination: v.intersect([
      DatasetContentDeliveryDestinationSchema,
      v.pipe(v.any(), v.description('The destination to which dataset contents are delivered.')),
    ]),
  }),
  v.description(
    'When dataset contents are created, they are delivered to destination specified here.',
  ),
)

export type DatasetContentDeliveryRule = v.InferOutput<typeof DatasetContentDeliveryRuleSchema>

export const UnlimitedVersioningSchema = v.boolean()

export type UnlimitedVersioning = v.InferOutput<typeof UnlimitedVersioningSchema>

export const MaxVersionsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))

export type MaxVersions = v.InferOutput<typeof MaxVersionsSchema>

export const LateDataRuleNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type LateDataRuleName = v.InferOutput<typeof LateDataRuleNameSchema>

export const SessionTimeoutInMinutesSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(60),
)

export type SessionTimeoutInMinutes = v.InferOutput<typeof SessionTimeoutInMinutesSchema>

export const DeltaTimeSessionWindowConfigurationSchema = v.pipe(
  v.object({
    timeoutInMinutes: v.intersect([
      SessionTimeoutInMinutesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A time interval. You can use <code>timeoutInMinutes</code> so that IoT Analytics can batch up late data notifications that have been generated since the last execution. IoT Analytics sends one batch of notifications to Amazon CloudWatch Events at one time.</p> <p>For more information about how to write a timestamp expression, see <a href="https://prestodb.io/docs/0.172/functions/datetime.html">Date and Time Functions and Operators</a>, in the <i>Presto 0.172 Documentation</i>.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    '<p>A structure that contains the configuration information of a delta time session window.</p> <p> <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html"> <code>DeltaTime</code> </a> specifies a time interval. You can use <code>DeltaTime</code> to create dataset contents with data that has arrived in the data store since the last execution. For an example of <code>DeltaTime</code>, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/automate-create-dataset.html#automate-example6"> Creating a SQL dataset with a delta window (CLI)</a> in the <i>IoT Analytics User Guide</i>.</p>',
  ),
)

export type DeltaTimeSessionWindowConfiguration = v.InferOutput<
  typeof DeltaTimeSessionWindowConfigurationSchema
>

export const LateDataRuleConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      deltaTimeSessionWindowConfiguration: v.intersect([
        DeltaTimeSessionWindowConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('The information needed to configure a delta time session window.'),
        ),
      ]),
    }),
  ),
  v.description('The information needed to configure a delta time session window.'),
)

export type LateDataRuleConfiguration = v.InferOutput<typeof LateDataRuleConfigurationSchema>

export const LateDataRuleSchema = v.pipe(
  v.object({
    ruleName: v.optional(
      v.intersect([
        LateDataRuleNameSchema,
        v.pipe(v.any(), v.description('The name of the late data rule.')),
      ]),
    ),
    ruleConfiguration: v.intersect([
      LateDataRuleConfigurationSchema,
      v.pipe(v.any(), v.description('The information needed to configure the late data rule.')),
    ]),
  }),
  v.description(
    'A structure that contains the name and configuration information of a late data rule.',
  ),
)

export type LateDataRule = v.InferOutput<typeof LateDataRuleSchema>

export const DatasetContentVersionSchema = v.pipe(
  v.string(),
  v.minCodePoints(7),
  v.maxCodePoints(36),
)

export type DatasetContentVersion = v.InferOutput<typeof DatasetContentVersionSchema>

export const CreateDatasetContentResponseSchema = v.partial(
  v.object({
    versionId: v.intersect([
      DatasetContentVersionSchema,
      v.pipe(
        v.any(),
        v.description('The version ID of the dataset contents that are being created.'),
      ),
    ]),
  }),
)

export type CreateDatasetContentResponse = v.InferOutput<typeof CreateDatasetContentResponseSchema>

export const DatastoreNameSchema = v.pipe(
  v.string(),
  v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type DatastoreName = v.InferOutput<typeof DatastoreNameSchema>

export const DatastoreArnSchema = v.string()

export type DatastoreArn = v.InferOutput<typeof DatastoreArnSchema>

export const CreateDatastoreResponseSchema = v.partial(
  v.object({
    datastoreName: v.intersect([
      DatastoreNameSchema,
      v.pipe(v.any(), v.description('The name of the data store.')),
    ]),
    datastoreArn: v.intersect([
      DatastoreArnSchema,
      v.pipe(v.any(), v.description('The ARN of the data store.')),
    ]),
    retentionPeriod: v.intersect([
      RetentionPeriodSchema,
      v.pipe(v.any(), v.description('How long, in days, message data is kept for the data store.')),
    ]),
  }),
)

export type CreateDatastoreResponse = v.InferOutput<typeof CreateDatastoreResponseSchema>

export const ServiceManagedDatastoreS3StorageSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
  ),
)

export type ServiceManagedDatastoreS3Storage = v.InferOutput<
  typeof ServiceManagedDatastoreS3StorageSchema
>

export const CustomerManagedDatastoreS3StorageSchema = v.pipe(
  v.object({
    bucket: v.intersect([
      BucketNameSchema,
      v.pipe(v.any(), v.description('The name of the Amazon S3 bucket where your data is stored.')),
    ]),
    keyPrefix: v.optional(
      v.intersect([
        S3KeyPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/).',
          ),
        ),
      ]),
    ),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
        ),
      ),
    ]),
  }),
  v.description(
    "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
  ),
)

export type CustomerManagedDatastoreS3Storage = v.InferOutput<
  typeof CustomerManagedDatastoreS3StorageSchema
>

export const IotSiteWiseCustomerManagedDatastoreS3StorageSchema = v.pipe(
  v.object({
    bucket: v.intersect([
      BucketNameSchema,
      v.pipe(
        v.any(),
        v.description(' The name of the Amazon S3 bucket where your data is stored. '),
      ),
    ]),
    keyPrefix: v.optional(
      v.intersect([
        S3KeyPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            ' (Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). ',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
  ),
)

export type IotSiteWiseCustomerManagedDatastoreS3Storage = v.InferOutput<
  typeof IotSiteWiseCustomerManagedDatastoreS3StorageSchema
>

export const DatastoreIotSiteWiseMultiLayerStorageSchema = v.pipe(
  v.object({
    customerManagedS3Storage: v.intersect([
      IotSiteWiseCustomerManagedDatastoreS3StorageSchema,
      v.pipe(
        v.any(),
        v.description(
          ' Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. ',
        ),
      ),
    ]),
  }),
  v.description(
    " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
  ),
)

export type DatastoreIotSiteWiseMultiLayerStorage = v.InferOutput<
  typeof DatastoreIotSiteWiseMultiLayerStorageSchema
>

export const JsonConfigurationSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains the configuration information of the JSON format.'),
)

export type JsonConfiguration = v.InferOutput<typeof JsonConfigurationSchema>

export const ColumnNameSchema = v.pipe(
  v.string(),
  v.regex(/^[A-Za-z_]([A-Za-z0-9]*|[A-Za-z0-9][A-Za-z0-9_]*)$/),
  v.minCodePoints(1),
  v.maxCodePoints(255),
)

export type ColumnName = v.InferOutput<typeof ColumnNameSchema>

export const ColumnDataTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(131072))

export type ColumnDataType = v.InferOutput<typeof ColumnDataTypeSchema>

export const ColumnSchema = v.pipe(
  v.object({
    name: v.intersect([
      ColumnNameSchema,
      v.pipe(v.any(), v.description('The name of the column.')),
    ]),
    type: v.intersect([
      ColumnDataTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of data. For more information about the supported data types, see <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-common.html">Common data types</a> in the <i>Glue Developer Guide</i>.',
        ),
      ),
    ]),
  }),
  v.description('Contains information about a column that stores your data.'),
)

export type Column = v.InferOutput<typeof ColumnSchema>

export const ColumnsSchema = v.array(ColumnSchema)

export type Columns = v.InferOutput<typeof ColumnsSchema>

export const SchemaDefinitionSchema = v.pipe(
  v.partial(
    v.object({
      columns: v.intersect([
        ColumnsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies one or more columns that store your data.</p> <p>Each schema can have up to 100 columns. Each column can have up to 100 nested types.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information needed to define a schema.'),
)

export type SchemaDefinition = v.InferOutput<typeof SchemaDefinitionSchema>

export const ParquetConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      schemaDefinition: v.intersect([
        SchemaDefinitionSchema,
        v.pipe(v.any(), v.description('Information needed to define a schema.')),
      ]),
    }),
  ),
  v.description('Contains the configuration information of the Parquet format.'),
)

export type ParquetConfiguration = v.InferOutput<typeof ParquetConfigurationSchema>

export const PartitionAttributeNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type PartitionAttributeName = v.InferOutput<typeof PartitionAttributeNameSchema>

export const PartitionSchema = v.pipe(
  v.object({
    attributeName: v.intersect([
      PartitionAttributeNameSchema,
      v.pipe(
        v.any(),
        v.description(' The name of the attribute that defines a partition dimension. '),
      ),
    ]),
  }),
  v.description(' A partition dimension defined by an attribute. '),
)

export type Partition = v.InferOutput<typeof PartitionSchema>

export const TimestampFormatSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\s\[\]_,.'\/:-]*$/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type TimestampFormat = v.InferOutput<typeof TimestampFormatSchema>

export const TimestampPartitionSchema = v.pipe(
  v.object({
    attributeName: v.intersect([
      PartitionAttributeNameSchema,
      v.pipe(
        v.any(),
        v.description(' The attribute name of the partition defined by a timestamp. '),
      ),
    ]),
    timestampFormat: v.optional(
      v.intersect([
        TimestampFormatSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The timestamp format of a partition defined by a timestamp. The default format is seconds since epoch (January 1, 1970 at midnight UTC time). ',
          ),
        ),
      ]),
    ),
  }),
  v.description(' A partition dimension defined by a timestamp attribute. '),
)

export type TimestampPartition = v.InferOutput<typeof TimestampPartitionSchema>

export const DatastorePartitionSchema = v.pipe(
  v.partial(
    v.object({
      attributePartition: v.intersect([
        PartitionSchema,
        v.pipe(
          v.any(),
          v.description(' A partition dimension defined by an <code>attributeName</code>. '),
        ),
      ]),
      timestampPartition: v.intersect([
        TimestampPartitionSchema,
        v.pipe(v.any(), v.description(' A partition dimension defined by a timestamp attribute. ')),
      ]),
    }),
  ),
  v.description(
    ' A single dimension to partition a data store. The dimension must be an <code>AttributePartition</code> or a <code>TimestampPartition</code>. ',
  ),
)

export type DatastorePartition = v.InferOutput<typeof DatastorePartitionSchema>

export const PartitionsSchema = v.pipe(
  v.array(DatastorePartitionSchema),
  v.minLength(0),
  v.maxLength(25),
)

export type Partitions = v.InferOutput<typeof PartitionsSchema>

export const PipelineNameSchema = v.pipe(
  v.string(),
  v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type PipelineName = v.InferOutput<typeof PipelineNameSchema>

export const PipelineArnSchema = v.string()

export type PipelineArn = v.InferOutput<typeof PipelineArnSchema>

export const CreatePipelineResponseSchema = v.partial(
  v.object({
    pipelineName: v.intersect([
      PipelineNameSchema,
      v.pipe(v.any(), v.description('The name of the pipeline.')),
    ]),
    pipelineArn: v.intersect([
      PipelineArnSchema,
      v.pipe(v.any(), v.description('The ARN of the pipeline.')),
    ]),
  }),
)

export type CreatePipelineResponse = v.InferOutput<typeof CreatePipelineResponseSchema>

export const ActivityNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type ActivityName = v.InferOutput<typeof ActivityNameSchema>

export const ChannelActivitySchema = v.pipe(
  v.object({
    name: v.intersect([
      ActivityNameSchema,
      v.pipe(v.any(), v.description('The name of the channel activity.')),
    ]),
    channelName: v.intersect([
      ChannelNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the channel from which the messages are processed.'),
      ),
    ]),
    next: v.optional(
      v.intersect([
        ActivityNameSchema,
        v.pipe(v.any(), v.description('The next activity in the pipeline.')),
      ]),
    ),
  }),
  v.description('The activity that determines the source of the messages to be processed.'),
)

export type ChannelActivity = v.InferOutput<typeof ChannelActivitySchema>

export const LambdaNameSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9_-]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type LambdaName = v.InferOutput<typeof LambdaNameSchema>

export const ActivityBatchSizeSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type ActivityBatchSize = v.InferOutput<typeof ActivityBatchSizeSchema>

export const LambdaActivitySchema = v.pipe(
  v.object({
    name: v.intersect([
      ActivityNameSchema,
      v.pipe(v.any(), v.description('The name of the lambda activity.')),
    ]),
    lambdaName: v.intersect([
      LambdaNameSchema,
      v.pipe(v.any(), v.description('The name of the Lambda function that is run on the message.')),
    ]),
    batchSize: v.intersect([
      ActivityBatchSizeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of messages passed to the Lambda function for processing.</p> <p>The Lambda function must be able to process all of these messages within five minutes, which is the maximum timeout duration for Lambda functions.</p>',
        ),
      ),
    ]),
    next: v.optional(
      v.intersect([
        ActivityNameSchema,
        v.pipe(v.any(), v.description('The next activity in the pipeline.')),
      ]),
    ),
  }),
  v.description('An activity that runs a Lambda function to modify the message.'),
)

export type LambdaActivity = v.InferOutput<typeof LambdaActivitySchema>

export const DatastoreActivitySchema = v.pipe(
  v.object({
    name: v.intersect([
      ActivityNameSchema,
      v.pipe(v.any(), v.description('The name of the datastore activity.')),
    ]),
    datastoreName: v.intersect([
      DatastoreNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the data store where processed messages are stored.'),
      ),
    ]),
  }),
  v.description('The datastore activity that specifies where to store the processed data.'),
)

export type DatastoreActivity = v.InferOutput<typeof DatastoreActivitySchema>

export const AttributeNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type AttributeName = v.InferOutput<typeof AttributeNameSchema>

export const AttributeNameMappingSchema = v.record(v.string(), AttributeNameSchema)

export type AttributeNameMapping = v.InferOutput<typeof AttributeNameMappingSchema>

export const AddAttributesActivitySchema = v.pipe(
  v.object({
    name: v.intersect([
      ActivityNameSchema,
      v.pipe(v.any(), v.description('The name of the addAttributes activity.')),
    ]),
    attributes: v.intersect([
      AttributeNameMappingSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of 1-50 <code>AttributeNameMapping</code> objects that map an existing attribute to a new attribute.</p> <note> <p>The existing attributes remain in the message, so if you want to remove the originals, use <code>RemoveAttributeActivity</code>.</p> </note>',
        ),
      ),
    ]),
    next: v.optional(
      v.intersect([
        ActivityNameSchema,
        v.pipe(v.any(), v.description('The next activity in the pipeline.')),
      ]),
    ),
  }),
  v.description(
    'An activity that adds other attributes based on existing attributes in the message.',
  ),
)

export type AddAttributesActivity = v.InferOutput<typeof AddAttributesActivitySchema>

export const AttributeNamesSchema = v.pipe(
  v.array(AttributeNameSchema),
  v.minLength(1),
  v.maxLength(50),
)

export type AttributeNames = v.InferOutput<typeof AttributeNamesSchema>

export const RemoveAttributesActivitySchema = v.pipe(
  v.object({
    name: v.intersect([
      ActivityNameSchema,
      v.pipe(v.any(), v.description('The name of the <code>removeAttributes</code> activity.')),
    ]),
    attributes: v.intersect([
      AttributeNamesSchema,
      v.pipe(v.any(), v.description('A list of 1-50 attributes to remove from the message.')),
    ]),
    next: v.optional(
      v.intersect([
        ActivityNameSchema,
        v.pipe(v.any(), v.description('The next activity in the pipeline.')),
      ]),
    ),
  }),
  v.description('An activity that removes attributes from a message.'),
)

export type RemoveAttributesActivity = v.InferOutput<typeof RemoveAttributesActivitySchema>

export const SelectAttributesActivitySchema = v.pipe(
  v.object({
    name: v.intersect([
      ActivityNameSchema,
      v.pipe(v.any(), v.description('The name of the <code>selectAttributes</code> activity.')),
    ]),
    attributes: v.intersect([
      AttributeNamesSchema,
      v.pipe(v.any(), v.description('A list of the attributes to select from the message.')),
    ]),
    next: v.optional(
      v.intersect([
        ActivityNameSchema,
        v.pipe(v.any(), v.description('The next activity in the pipeline.')),
      ]),
    ),
  }),
  v.description(
    'Used to create a new message using only the specified attributes from the original message.',
  ),
)

export type SelectAttributesActivity = v.InferOutput<typeof SelectAttributesActivitySchema>

export const FilterExpressionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type FilterExpression = v.InferOutput<typeof FilterExpressionSchema>

export const FilterActivitySchema = v.pipe(
  v.object({
    name: v.intersect([
      ActivityNameSchema,
      v.pipe(v.any(), v.description('The name of the filter activity.')),
    ]),
    filter: v.intersect([
      FilterExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'An expression that looks like a SQL WHERE clause that must return a Boolean value. Messages that satisfy the condition are passed to the next activity. ',
        ),
      ),
    ]),
    next: v.optional(
      v.intersect([
        ActivityNameSchema,
        v.pipe(v.any(), v.description('The next activity in the pipeline.')),
      ]),
    ),
  }),
  v.description('An activity that filters a message based on its attributes.'),
)

export type FilterActivity = v.InferOutput<typeof FilterActivitySchema>

export const MathExpressionSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type MathExpression = v.InferOutput<typeof MathExpressionSchema>

export const MathActivitySchema = v.pipe(
  v.object({
    name: v.intersect([
      ActivityNameSchema,
      v.pipe(v.any(), v.description('The name of the math activity.')),
    ]),
    attribute: v.intersect([
      AttributeNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the attribute that contains the result of the math operation.'),
      ),
    ]),
    math: v.intersect([
      MathExpressionSchema,
      v.pipe(
        v.any(),
        v.description(
          'An expression that uses one or more existing attributes and must return an integer value.',
        ),
      ),
    ]),
    next: v.optional(
      v.intersect([
        ActivityNameSchema,
        v.pipe(v.any(), v.description('The next activity in the pipeline.')),
      ]),
    ),
  }),
  v.description(
    "An activity that computes an arithmetic expression using the message's attributes.",
  ),
)

export type MathActivity = v.InferOutput<typeof MathActivitySchema>

export const DeviceRegistryEnrichActivitySchema = v.pipe(
  v.object({
    name: v.intersect([
      ActivityNameSchema,
      v.pipe(v.any(), v.description('The name of the <code>deviceRegistryEnrich</code> activity.')),
    ]),
    attribute: v.intersect([
      AttributeNameSchema,
      v.pipe(v.any(), v.description('The name of the attribute that is added to the message.')),
    ]),
    thingName: v.intersect([
      AttributeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the IoT device whose registry information is added to the message.',
        ),
      ),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          "The ARN of the role that allows access to the device's registry information.",
        ),
      ),
    ]),
    next: v.optional(
      v.intersect([
        ActivityNameSchema,
        v.pipe(v.any(), v.description('The next activity in the pipeline.')),
      ]),
    ),
  }),
  v.description('An activity that adds data from the IoT device registry to your message.'),
)

export type DeviceRegistryEnrichActivity = v.InferOutput<typeof DeviceRegistryEnrichActivitySchema>

export const DeviceShadowEnrichActivitySchema = v.pipe(
  v.object({
    name: v.intersect([
      ActivityNameSchema,
      v.pipe(v.any(), v.description('The name of the <code>deviceShadowEnrich</code> activity.')),
    ]),
    attribute: v.intersect([
      AttributeNameSchema,
      v.pipe(v.any(), v.description('The name of the attribute that is added to the message.')),
    ]),
    thingName: v.intersect([
      AttributeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the IoT device whose shadow information is added to the message.',
        ),
      ),
    ]),
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description("The ARN of the role that allows access to the device's shadow."),
      ),
    ]),
    next: v.optional(
      v.intersect([
        ActivityNameSchema,
        v.pipe(v.any(), v.description('The next activity in the pipeline.')),
      ]),
    ),
  }),
  v.description(
    'An activity that adds information from the IoT Device Shadow service to a message.',
  ),
)

export type DeviceShadowEnrichActivity = v.InferOutput<typeof DeviceShadowEnrichActivitySchema>

export const PipelineActivitySchema = v.pipe(
  v.partial(
    v.object({
      channel: v.intersect([
        ChannelActivitySchema,
        v.pipe(v.any(), v.description('Determines the source of the messages to be processed.')),
      ]),
      lambda: v.intersect([
        LambdaActivitySchema,
        v.pipe(v.any(), v.description('Runs a Lambda function to modify the message.')),
      ]),
      datastore: v.intersect([
        DatastoreActivitySchema,
        v.pipe(v.any(), v.description('Specifies where to store the processed message data.')),
      ]),
      addAttributes: v.intersect([
        AddAttributesActivitySchema,
        v.pipe(
          v.any(),
          v.description('Adds other attributes based on existing attributes in the message.'),
        ),
      ]),
      removeAttributes: v.intersect([
        RemoveAttributesActivitySchema,
        v.pipe(v.any(), v.description('Removes attributes from a message.')),
      ]),
      selectAttributes: v.intersect([
        SelectAttributesActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            'Used to create a new message using only the specified attributes from the original message. ',
          ),
        ),
      ]),
      filter: v.intersect([
        FilterActivitySchema,
        v.pipe(v.any(), v.description('Filters a message based on its attributes.')),
      ]),
      math: v.intersect([
        MathActivitySchema,
        v.pipe(
          v.any(),
          v.description(
            "Computes an arithmetic expression using the message's attributes and adds it to the message.",
          ),
        ),
      ]),
      deviceRegistryEnrich: v.intersect([
        DeviceRegistryEnrichActivitySchema,
        v.pipe(v.any(), v.description('Adds data from the IoT device registry to your message.')),
      ]),
      deviceShadowEnrich: v.intersect([
        DeviceShadowEnrichActivitySchema,
        v.pipe(
          v.any(),
          v.description('Adds information from the IoT Device Shadow service to a message.'),
        ),
      ]),
    }),
  ),
  v.description('An activity that performs a transformation on a message.'),
)

export type PipelineActivity = v.InferOutput<typeof PipelineActivitySchema>

export const ChannelStorageSchema = v.pipe(
  v.partial(
    v.object({
      serviceManagedS3: v.intersect([
        ServiceManagedChannelS3StorageSchema,
        v.pipe(
          v.any(),
          v.description(
            "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
          ),
        ),
      ]),
      customerManagedS3: v.intersect([
        CustomerManagedChannelS3StorageSchema,
        v.pipe(
          v.any(),
          v.description(
            "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
  ),
)

export type ChannelStorage = v.InferOutput<typeof ChannelStorageSchema>

export const ChannelStatusSchema = v.picklist(['CREATING', 'ACTIVE', 'DELETING'])

export type ChannelStatus = v.InferOutput<typeof ChannelStatusSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ChannelSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        ChannelNameSchema,
        v.pipe(v.any(), v.description('The name of the channel.')),
      ]),
      storage: v.intersect([
        ChannelStorageSchema,
        v.pipe(
          v.any(),
          v.description(
            "Where channel data is stored. You can choose one of <code>serviceManagedS3</code> or <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. You can't change this storage option after the channel is created.",
          ),
        ),
      ]),
      arn: v.intersect([
        ChannelArnSchema,
        v.pipe(v.any(), v.description('The ARN of the channel.')),
      ]),
      status: v.intersect([
        ChannelStatusSchema,
        v.pipe(v.any(), v.description('The status of the channel.')),
      ]),
      retentionPeriod: v.intersect([
        RetentionPeriodSchema,
        v.pipe(v.any(), v.description('How long, in days, message data is kept for the channel.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the channel was created.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the channel was last updated.')),
      ]),
      lastMessageArrivalTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time when a new message arrived in the channel.</p> <p>IoT Analytics updates this value at most once per minute for one channel. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A collection of data from an MQTT topic. Channels archive the raw, unprocessed messages before publishing the data to a pipeline.',
  ),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const SizeInBytesSchema = v.number()

export type SizeInBytes = v.InferOutput<typeof SizeInBytesSchema>

export const EstimatedResourceSizeSchema = v.pipe(
  v.partial(
    v.object({
      estimatedSizeInBytes: v.intersect([
        SizeInBytesSchema,
        v.pipe(v.any(), v.description('The estimated size of the resource, in bytes.')),
      ]),
      estimatedOn: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time when the estimate of the size of the resource was made.'),
        ),
      ]),
    }),
  ),
  v.description('The estimated size of the resource.'),
)

export type EstimatedResourceSize = v.InferOutput<typeof EstimatedResourceSizeSchema>

export const ChannelStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      size: v.intersect([
        EstimatedResourceSizeSchema,
        v.pipe(v.any(), v.description('The estimated size of the channel.')),
      ]),
    }),
  ),
  v.description('Statistics information about the channel.'),
)

export type ChannelStatistics = v.InferOutput<typeof ChannelStatisticsSchema>

export const DescribeChannelResponseSchema = v.partial(
  v.object({
    channel: v.intersect([
      ChannelSchema,
      v.pipe(v.any(), v.description('An object that contains information about the channel.')),
    ]),
    statistics: v.intersect([
      ChannelStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Statistics about the channel. Included if the <code>includeStatistics</code> parameter is set to <code>true</code> in the request.',
        ),
      ),
    ]),
  }),
)

export type DescribeChannelResponse = v.InferOutput<typeof DescribeChannelResponseSchema>

export const DatasetActionsSchema = v.pipe(v.array(DatasetActionSchema), v.length(1))

export type DatasetActions = v.InferOutput<typeof DatasetActionsSchema>

export const DatasetTriggersSchema = v.pipe(
  v.array(DatasetTriggerSchema),
  v.minLength(0),
  v.maxLength(5),
)

export type DatasetTriggers = v.InferOutput<typeof DatasetTriggersSchema>

export const DatasetContentDeliveryRulesSchema = v.pipe(
  v.array(DatasetContentDeliveryRuleSchema),
  v.minLength(0),
  v.maxLength(20),
)

export type DatasetContentDeliveryRules = v.InferOutput<typeof DatasetContentDeliveryRulesSchema>

export const DatasetStatusSchema = v.picklist(['CREATING', 'ACTIVE', 'DELETING'])

export type DatasetStatus = v.InferOutput<typeof DatasetStatusSchema>

export const VersioningConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      unlimited: v.intersect([
        UnlimitedVersioningSchema,
        v.pipe(v.any(), v.description('If true, unlimited versions of dataset contents are kept.')),
      ]),
      maxVersions: v.intersect([
        MaxVersionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about the versioning of dataset contents.'),
)

export type VersioningConfiguration = v.InferOutput<typeof VersioningConfigurationSchema>

export const LateDataRulesSchema = v.pipe(v.array(LateDataRuleSchema), v.length(1))

export type LateDataRules = v.InferOutput<typeof LateDataRulesSchema>

export const DatasetSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        DatasetNameSchema,
        v.pipe(v.any(), v.description('The name of the dataset.')),
      ]),
      arn: v.intersect([
        DatasetArnSchema,
        v.pipe(v.any(), v.description('The ARN of the dataset.')),
      ]),
      actions: v.intersect([
        DatasetActionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>DatasetAction</code> objects that automatically create the dataset contents.',
          ),
        ),
      ]),
      triggers: v.intersect([
        DatasetTriggersSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>DatasetTrigger</code> objects that specify when the dataset is automatically updated.',
          ),
        ),
      ]),
      contentDeliveryRules: v.intersect([
        DatasetContentDeliveryRulesSchema,
        v.pipe(
          v.any(),
          v.description(
            'When dataset contents are created they are delivered to destinations specified here.',
          ),
        ),
      ]),
      status: v.intersect([
        DatasetStatusSchema,
        v.pipe(v.any(), v.description('The status of the dataset.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the dataset was created.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time the dataset was updated.')),
      ]),
      retentionPeriod: v.intersect([
        RetentionPeriodSchema,
        v.pipe(
          v.any(),
          v.description('Optional. How long, in days, message data is kept for the dataset.'),
        ),
      ]),
      versioningConfiguration: v.intersect([
        VersioningConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional. How many versions of dataset contents are kept. If not specified or set to null, only the latest version plus the latest succeeded version (if they are different) are kept for the time period specified by the <code>retentionPeriod</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions"> Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
          ),
        ),
      ]),
      lateDataRules: v.intersect([
        LateDataRulesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about a dataset.'),
)

export type Dataset = v.InferOutput<typeof DatasetSchema>

export const DescribeDatasetResponseSchema = v.partial(
  v.object({
    dataset: v.intersect([
      DatasetSchema,
      v.pipe(v.any(), v.description('An object that contains information about the dataset.')),
    ]),
  }),
)

export type DescribeDatasetResponse = v.InferOutput<typeof DescribeDatasetResponseSchema>

export const DatastoreStorageSchema = v.pipe(
  v.partial(
    v.object({
      serviceManagedS3: v.intersect([
        ServiceManagedDatastoreS3StorageSchema,
        v.pipe(
          v.any(),
          v.description(
            "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
          ),
        ),
      ]),
      customerManagedS3: v.intersect([
        CustomerManagedDatastoreS3StorageSchema,
        v.pipe(
          v.any(),
          v.description(
            "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
          ),
        ),
      ]),
      iotSiteWiseMultiLayerStorage: v.intersect([
        DatastoreIotSiteWiseMultiLayerStorageSchema,
        v.pipe(
          v.any(),
          v.description(
            " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
  ),
)

export type DatastoreStorage = v.InferOutput<typeof DatastoreStorageSchema>

export const DatastoreStatusSchema = v.picklist(['CREATING', 'ACTIVE', 'DELETING'])

export type DatastoreStatus = v.InferOutput<typeof DatastoreStatusSchema>

export const FileFormatConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      jsonConfiguration: v.intersect([
        JsonConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Contains the configuration information of the JSON format.'),
        ),
      ]),
      parquetConfiguration: v.intersect([
        ParquetConfigurationSchema,
        v.pipe(
          v.any(),
          v.description('Contains the configuration information of the Parquet format.'),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
  ),
)

export type FileFormatConfiguration = v.InferOutput<typeof FileFormatConfigurationSchema>

export const DatastorePartitionsSchema = v.pipe(
  v.partial(
    v.object({
      partitions: v.intersect([
        PartitionsSchema,
        v.pipe(v.any(), v.description(' A list of partition dimensions in a data store. ')),
      ]),
    }),
  ),
  v.description(' Contains information about the partition dimensions in a data store. '),
)

export type DatastorePartitions = v.InferOutput<typeof DatastorePartitionsSchema>

export const DatastoreSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        DatastoreNameSchema,
        v.pipe(v.any(), v.description('The name of the data store.')),
      ]),
      storage: v.intersect([
        DatastoreStorageSchema,
        v.pipe(
          v.any(),
          v.description(
            "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
          ),
        ),
      ]),
      arn: v.intersect([
        DatastoreArnSchema,
        v.pipe(v.any(), v.description('The ARN of the data store.')),
      ]),
      status: v.intersect([
        DatastoreStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The status of a data store:</p> <dl> <dt>CREATING</dt> <dd> <p>The data store is being created.</p> </dd> <dt>ACTIVE</dt> <dd> <p>The data store has been created and can be used.</p> </dd> <dt>DELETING</dt> <dd> <p>The data store is being deleted.</p> </dd> </dl>',
          ),
        ),
      ]),
      retentionPeriod: v.intersect([
        RetentionPeriodSchema,
        v.pipe(
          v.any(),
          v.description(
            'How long, in days, message data is kept for the data store. When <code>customerManagedS3</code> storage is selected, this parameter is ignored.',
          ),
        ),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the data store was created.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time the data store was updated.')),
      ]),
      lastMessageArrivalTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time when a new message arrived in the data store.</p> <p>IoT Analytics updates this value at most once per minute for Amazon Simple Storage Service one data store. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
          ),
        ),
      ]),
      fileFormatConfiguration: v.intersect([
        FileFormatConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
          ),
        ),
      ]),
      datastorePartitions: v.intersect([
        DatastorePartitionsSchema,
        v.pipe(
          v.any(),
          v.description(' Contains information about the partition dimensions in a data store. '),
        ),
      ]),
    }),
  ),
  v.description('Information about a data store.'),
)

export type Datastore = v.InferOutput<typeof DatastoreSchema>

export const DatastoreStatisticsSchema = v.pipe(
  v.partial(
    v.object({
      size: v.intersect([
        EstimatedResourceSizeSchema,
        v.pipe(v.any(), v.description('The estimated size of the data store.')),
      ]),
    }),
  ),
  v.description('Statistical information about the data store.'),
)

export type DatastoreStatistics = v.InferOutput<typeof DatastoreStatisticsSchema>

export const DescribeDatastoreResponseSchema = v.partial(
  v.object({
    datastore: v.intersect([
      DatastoreSchema,
      v.pipe(v.any(), v.description('Information about the data store.')),
    ]),
    statistics: v.intersect([
      DatastoreStatisticsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Additional statistical information about the data store. Included if the <code>includeStatistics</code> parameter is set to <code>true</code> in the request.',
        ),
      ),
    ]),
  }),
)

export type DescribeDatastoreResponse = v.InferOutput<typeof DescribeDatastoreResponseSchema>

export const LoggingLevelSchema = v.literal('ERROR')

export type LoggingLevel = v.InferOutput<typeof LoggingLevelSchema>

export const LoggingEnabledSchema = v.boolean()

export type LoggingEnabled = v.InferOutput<typeof LoggingEnabledSchema>

export const LoggingOptionsSchema = v.pipe(
  v.object({
    roleArn: v.intersect([
      RoleArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ARN of the role that grants permission to IoT Analytics to perform logging.',
        ),
      ),
    ]),
    level: v.intersect([
      LoggingLevelSchema,
      v.pipe(v.any(), v.description('The logging level. Currently, only ERROR is supported.')),
    ]),
    enabled: v.intersect([
      LoggingEnabledSchema,
      v.pipe(v.any(), v.description('If true, logging is enabled for IoT Analytics.')),
    ]),
  }),
  v.description('Information about logging options.'),
)

export type LoggingOptions = v.InferOutput<typeof LoggingOptionsSchema>

export const DescribeLoggingOptionsResponseSchema = v.partial(
  v.object({
    loggingOptions: v.intersect([
      LoggingOptionsSchema,
      v.pipe(v.any(), v.description('The current settings of the IoT Analytics logging options.')),
    ]),
  }),
)

export type DescribeLoggingOptionsResponse = v.InferOutput<
  typeof DescribeLoggingOptionsResponseSchema
>

export const PipelineActivitiesSchema = v.pipe(
  v.array(PipelineActivitySchema),
  v.minLength(1),
  v.maxLength(25),
)

export type PipelineActivities = v.InferOutput<typeof PipelineActivitiesSchema>

export const ReprocessingIdSchema = v.string()

export type ReprocessingId = v.InferOutput<typeof ReprocessingIdSchema>

export const ReprocessingStatusSchema = v.picklist(['RUNNING', 'SUCCEEDED', 'CANCELLED', 'FAILED'])

export type ReprocessingStatus = v.InferOutput<typeof ReprocessingStatusSchema>

export const ReprocessingSummarySchema = v.pipe(
  v.partial(
    v.object({
      id: v.intersect([
        ReprocessingIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The <code>reprocessingId</code> returned by <code>StartPipelineReprocessing</code>.',
          ),
        ),
      ]),
      status: v.intersect([
        ReprocessingStatusSchema,
        v.pipe(v.any(), v.description('The status of the pipeline reprocessing.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the pipeline reprocessing was created.')),
      ]),
    }),
  ),
  v.description('Information about pipeline reprocessing.'),
)

export type ReprocessingSummary = v.InferOutput<typeof ReprocessingSummarySchema>

export const ReprocessingSummariesSchema = v.array(ReprocessingSummarySchema)

export type ReprocessingSummaries = v.InferOutput<typeof ReprocessingSummariesSchema>

export const PipelineSchema = v.pipe(
  v.partial(
    v.object({
      name: v.intersect([
        PipelineNameSchema,
        v.pipe(v.any(), v.description('The name of the pipeline.')),
      ]),
      arn: v.intersect([
        PipelineArnSchema,
        v.pipe(v.any(), v.description('The ARN of the pipeline.')),
      ]),
      activities: v.intersect([
        PipelineActivitiesSchema,
        v.pipe(
          v.any(),
          v.description('The activities that perform transformations on the messages.'),
        ),
      ]),
      reprocessingSummaries: v.intersect([
        ReprocessingSummariesSchema,
        v.pipe(v.any(), v.description('A summary of information about the pipeline reprocessing.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the pipeline was created.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time the pipeline was updated.')),
      ]),
    }),
  ),
  v.description('Contains information about a pipeline.'),
)

export type Pipeline = v.InferOutput<typeof PipelineSchema>

export const DescribePipelineResponseSchema = v.partial(
  v.object({
    pipeline: v.intersect([
      PipelineSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>Pipeline</code> object that contains information about the pipeline.',
        ),
      ),
    ]),
  }),
)

export type DescribePipelineResponse = v.InferOutput<typeof DescribePipelineResponseSchema>

export const PresignedURISchema = v.string()

export type PresignedURI = v.InferOutput<typeof PresignedURISchema>

export const DatasetEntrySchema = v.pipe(
  v.partial(
    v.object({
      entryName: v.intersect([
        EntryNameSchema,
        v.pipe(v.any(), v.description('The name of the dataset item.')),
      ]),
      dataURI: v.intersect([
        PresignedURISchema,
        v.pipe(v.any(), v.description('The presigned URI of the dataset item.')),
      ]),
    }),
  ),
  v.description('The reference to a dataset entry.'),
)

export type DatasetEntry = v.InferOutput<typeof DatasetEntrySchema>

export const DatasetEntriesSchema = v.array(DatasetEntrySchema)

export type DatasetEntries = v.InferOutput<typeof DatasetEntriesSchema>

export const DatasetContentStateSchema = v.picklist(['CREATING', 'SUCCEEDED', 'FAILED'])

export type DatasetContentState = v.InferOutput<typeof DatasetContentStateSchema>

export const ReasonSchema = v.string()

export type Reason = v.InferOutput<typeof ReasonSchema>

export const DatasetContentStatusSchema = v.pipe(
  v.partial(
    v.object({
      state: v.intersect([
        DatasetContentStateSchema,
        v.pipe(
          v.any(),
          v.description(
            'The state of the dataset contents. Can be one of READY, CREATING, SUCCEEDED, or FAILED.',
          ),
        ),
      ]),
      reason: v.intersect([
        ReasonSchema,
        v.pipe(v.any(), v.description('The reason the dataset contents are in this state.')),
      ]),
    }),
  ),
  v.description('The state of the dataset contents and the reason they are in this state.'),
)

export type DatasetContentStatus = v.InferOutput<typeof DatasetContentStatusSchema>

export const GetDatasetContentResponseSchema = v.partial(
  v.object({
    entries: v.intersect([
      DatasetEntriesSchema,
      v.pipe(v.any(), v.description('A list of <code>DatasetEntry</code> objects.')),
    ]),
    timestamp: v.intersect([
      TimestampSchema,
      v.pipe(v.any(), v.description('The time when the request was made.')),
    ]),
    status: v.intersect([
      DatasetContentStatusSchema,
      v.pipe(v.any(), v.description('The status of the dataset content.')),
    ]),
  }),
)

export type GetDatasetContentResponse = v.InferOutput<typeof GetDatasetContentResponseSchema>

export const ServiceManagedChannelS3StorageSummarySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Used to store channel data in an S3 bucket managed by IoT Analytics.'),
)

export type ServiceManagedChannelS3StorageSummary = v.InferOutput<
  typeof ServiceManagedChannelS3StorageSummarySchema
>

export const CustomerManagedChannelS3StorageSummarySchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.intersect([
        BucketNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the S3 bucket in which channel data is stored.'),
        ),
      ]),
      keyPrefix: v.intersect([
        S3KeyPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Optional) The prefix used to create the keys of the channel data objects. Each object in an S3 bucket has a key that is its unique identifier within the bucket (each object in a bucket has exactly one key). The prefix must end with a forward slash (/).',
          ),
        ),
      ]),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Used to store channel data in an S3 bucket that you manage.'),
)

export type CustomerManagedChannelS3StorageSummary = v.InferOutput<
  typeof CustomerManagedChannelS3StorageSummarySchema
>

export const ChannelStorageSummarySchema = v.pipe(
  v.partial(
    v.object({
      serviceManagedS3: v.intersect([
        ServiceManagedChannelS3StorageSummarySchema,
        v.pipe(
          v.any(),
          v.description('Used to store channel data in an S3 bucket managed by IoT Analytics.'),
        ),
      ]),
      customerManagedS3: v.intersect([
        CustomerManagedChannelS3StorageSummarySchema,
        v.pipe(
          v.any(),
          v.description('Used to store channel data in an S3 bucket that you manage.'),
        ),
      ]),
    }),
  ),
  v.description('Where channel data is stored.'),
)

export type ChannelStorageSummary = v.InferOutput<typeof ChannelStorageSummarySchema>

export const ChannelSummarySchema = v.pipe(
  v.partial(
    v.object({
      channelName: v.intersect([
        ChannelNameSchema,
        v.pipe(v.any(), v.description('The name of the channel.')),
      ]),
      channelStorage: v.intersect([
        ChannelStorageSummarySchema,
        v.pipe(v.any(), v.description('Where channel data is stored.')),
      ]),
      status: v.intersect([
        ChannelStatusSchema,
        v.pipe(v.any(), v.description('The status of the channel.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the channel was created.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time the channel was updated.')),
      ]),
      lastMessageArrivalTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time when a new message arrived in the channel.</p> <p>IoT Analytics updates this value at most once per minute for one channel. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A summary of information about a channel.'),
)

export type ChannelSummary = v.InferOutput<typeof ChannelSummarySchema>

export const ChannelSummariesSchema = v.array(ChannelSummarySchema)

export type ChannelSummaries = v.InferOutput<typeof ChannelSummariesSchema>

export const NextTokenSchema = v.string()

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const ListChannelsResponseSchema = v.partial(
  v.object({
    channelSummaries: v.intersect([
      ChannelSummariesSchema,
      v.pipe(v.any(), v.description('A list of <code>ChannelSummary</code> objects.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListChannelsResponse = v.InferOutput<typeof ListChannelsResponseSchema>

export const DatasetContentSummarySchema = v.pipe(
  v.partial(
    v.object({
      version: v.intersect([
        DatasetContentVersionSchema,
        v.pipe(v.any(), v.description('The version of the dataset contents.')),
      ]),
      status: v.intersect([
        DatasetContentStatusSchema,
        v.pipe(v.any(), v.description('The status of the dataset contents.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The actual time the creation of the dataset contents was started.'),
        ),
      ]),
      scheduleTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the creation of the dataset contents was scheduled to start.'),
        ),
      ]),
      completionTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The time the dataset content status was updated to SUCCEEDED or FAILED.'),
        ),
      ]),
    }),
  ),
  v.description('Summary information about dataset contents.'),
)

export type DatasetContentSummary = v.InferOutput<typeof DatasetContentSummarySchema>

export const DatasetContentSummariesSchema = v.array(DatasetContentSummarySchema)

export type DatasetContentSummaries = v.InferOutput<typeof DatasetContentSummariesSchema>

export const ListDatasetContentsResponseSchema = v.partial(
  v.object({
    datasetContentSummaries: v.intersect([
      DatasetContentSummariesSchema,
      v.pipe(
        v.any(),
        v.description('Summary information about dataset contents that have been created.'),
      ),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListDatasetContentsResponse = v.InferOutput<typeof ListDatasetContentsResponseSchema>

export const DatasetActionTypeSchema = v.picklist(['QUERY', 'CONTAINER'])

export type DatasetActionType = v.InferOutput<typeof DatasetActionTypeSchema>

export const DatasetActionSummarySchema = v.pipe(
  v.partial(
    v.object({
      actionName: v.intersect([
        DatasetActionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "The name of the action that automatically creates the dataset's contents.",
          ),
        ),
      ]),
      actionType: v.intersect([
        DatasetActionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "The type of action by which the dataset's contents are automatically created.",
          ),
        ),
      ]),
    }),
  ),
  v.description("Information about the action that automatically creates the dataset's contents."),
)

export type DatasetActionSummary = v.InferOutput<typeof DatasetActionSummarySchema>

export const DatasetActionSummariesSchema = v.pipe(v.array(DatasetActionSummarySchema), v.length(1))

export type DatasetActionSummaries = v.InferOutput<typeof DatasetActionSummariesSchema>

export const DatasetSummarySchema = v.pipe(
  v.partial(
    v.object({
      datasetName: v.intersect([
        DatasetNameSchema,
        v.pipe(v.any(), v.description('The name of the dataset.')),
      ]),
      status: v.intersect([
        DatasetStatusSchema,
        v.pipe(v.any(), v.description('The status of the dataset.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time the dataset was created.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time the dataset was updated.')),
      ]),
      triggers: v.intersect([
        DatasetTriggersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of triggers. A trigger causes dataset content to be populated at a specified time interval or when another dataset is populated. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects',
          ),
        ),
      ]),
      actions: v.intersect([
        DatasetActionSummariesSchema,
        v.pipe(v.any(), v.description('A list of <code>DataActionSummary</code> objects.')),
      ]),
    }),
  ),
  v.description('A summary of information about a dataset.'),
)

export type DatasetSummary = v.InferOutput<typeof DatasetSummarySchema>

export const DatasetSummariesSchema = v.array(DatasetSummarySchema)

export type DatasetSummaries = v.InferOutput<typeof DatasetSummariesSchema>

export const ListDatasetsResponseSchema = v.partial(
  v.object({
    datasetSummaries: v.intersect([
      DatasetSummariesSchema,
      v.pipe(v.any(), v.description('A list of <code>DatasetSummary</code> objects.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListDatasetsResponse = v.InferOutput<typeof ListDatasetsResponseSchema>

export const ServiceManagedDatastoreS3StorageSummarySchema = v.pipe(
  v.partial(v.object({})),
  v.description('Contains information about the data store that is managed by IoT Analytics.'),
)

export type ServiceManagedDatastoreS3StorageSummary = v.InferOutput<
  typeof ServiceManagedDatastoreS3StorageSummarySchema
>

export const CustomerManagedDatastoreS3StorageSummarySchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.intersect([
        BucketNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the Amazon S3 bucket where your data is stored.'),
        ),
      ]),
      keyPrefix: v.intersect([
        S3KeyPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/).',
          ),
        ),
      ]),
      roleArn: v.intersect([
        RoleArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about the data store that you manage.'),
)

export type CustomerManagedDatastoreS3StorageSummary = v.InferOutput<
  typeof CustomerManagedDatastoreS3StorageSummarySchema
>

export const IotSiteWiseCustomerManagedDatastoreS3StorageSummarySchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.intersect([
        BucketNameSchema,
        v.pipe(
          v.any(),
          v.description(' The name of the Amazon S3 bucket where your data is stored. '),
        ),
      ]),
      keyPrefix: v.intersect([
        S3KeyPrefixSchema,
        v.pipe(
          v.any(),
          v.description(
            ' (Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Contains information about the data store that you manage, which stores data used by IoT SiteWise. ',
  ),
)

export type IotSiteWiseCustomerManagedDatastoreS3StorageSummary = v.InferOutput<
  typeof IotSiteWiseCustomerManagedDatastoreS3StorageSummarySchema
>

export const DatastoreIotSiteWiseMultiLayerStorageSummarySchema = v.pipe(
  v.partial(
    v.object({
      customerManagedS3Storage: v.intersect([
        IotSiteWiseCustomerManagedDatastoreS3StorageSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    ' Contains information about the data store that you manage, which stores data used by IoT SiteWise. ',
  ),
)

export type DatastoreIotSiteWiseMultiLayerStorageSummary = v.InferOutput<
  typeof DatastoreIotSiteWiseMultiLayerStorageSummarySchema
>

export const DatastoreStorageSummarySchema = v.pipe(
  v.partial(
    v.object({
      serviceManagedS3: v.intersect([
        ServiceManagedDatastoreS3StorageSummarySchema,
        v.pipe(
          v.any(),
          v.description('Used to store data in an Amazon S3 bucket managed by IoT Analytics.'),
        ),
      ]),
      customerManagedS3: v.intersect([
        CustomerManagedDatastoreS3StorageSummarySchema,
        v.pipe(
          v.any(),
          v.description('Used to store data in an Amazon S3 bucket managed by IoT Analytics.'),
        ),
      ]),
      iotSiteWiseMultiLayerStorage: v.intersect([
        DatastoreIotSiteWiseMultiLayerStorageSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            ' Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. ',
          ),
        ),
      ]),
    }),
  ),
  v.description('Contains information about your data store.'),
)

export type DatastoreStorageSummary = v.InferOutput<typeof DatastoreStorageSummarySchema>

export const FileFormatTypeSchema = v.picklist(['JSON', 'PARQUET'])

export type FileFormatType = v.InferOutput<typeof FileFormatTypeSchema>

export const DatastoreSummarySchema = v.pipe(
  v.partial(
    v.object({
      datastoreName: v.intersect([
        DatastoreNameSchema,
        v.pipe(v.any(), v.description('The name of the data store.')),
      ]),
      datastoreStorage: v.intersect([
        DatastoreStorageSummarySchema,
        v.pipe(v.any(), v.description('Where data in a data store is stored.')),
      ]),
      status: v.intersect([
        DatastoreStatusSchema,
        v.pipe(v.any(), v.description('The status of the data store.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the data store was created.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The last time the data store was updated.')),
      ]),
      lastMessageArrivalTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The last time when a new message arrived in the data store.</p> <p>IoT Analytics updates this value at most once per minute for Amazon Simple Storage Service one data store. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
          ),
        ),
      ]),
      fileFormatType: v.intersect([
        FileFormatTypeSchema,
        v.pipe(v.any(), v.description('The file format of the data in the data store.')),
      ]),
      datastorePartitions: v.intersect([
        DatastorePartitionsSchema,
        v.pipe(
          v.any(),
          v.description(' Contains information about the partition dimensions in a data store. '),
        ),
      ]),
    }),
  ),
  v.description('A summary of information about a data store.'),
)

export type DatastoreSummary = v.InferOutput<typeof DatastoreSummarySchema>

export const DatastoreSummariesSchema = v.array(DatastoreSummarySchema)

export type DatastoreSummaries = v.InferOutput<typeof DatastoreSummariesSchema>

export const ListDatastoresResponseSchema = v.partial(
  v.object({
    datastoreSummaries: v.intersect([
      DatastoreSummariesSchema,
      v.pipe(v.any(), v.description('A list of <code>DatastoreSummary</code> objects.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListDatastoresResponse = v.InferOutput<typeof ListDatastoresResponseSchema>

export const PipelineSummarySchema = v.pipe(
  v.partial(
    v.object({
      pipelineName: v.intersect([
        PipelineNameSchema,
        v.pipe(v.any(), v.description('The name of the pipeline.')),
      ]),
      reprocessingSummaries: v.intersect([
        ReprocessingSummariesSchema,
        v.pipe(v.any(), v.description('A summary of information about the pipeline reprocessing.')),
      ]),
      creationTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the pipeline was created.')),
      ]),
      lastUpdateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('When the pipeline was last updated.')),
      ]),
    }),
  ),
  v.description('A summary of information about a pipeline.'),
)

export type PipelineSummary = v.InferOutput<typeof PipelineSummarySchema>

export const PipelineSummariesSchema = v.array(PipelineSummarySchema)

export type PipelineSummaries = v.InferOutput<typeof PipelineSummariesSchema>

export const ListPipelinesResponseSchema = v.partial(
  v.object({
    pipelineSummaries: v.intersect([
      PipelineSummariesSchema,
      v.pipe(v.any(), v.description('A list of <code>PipelineSummary</code> objects.')),
    ]),
    nextToken: v.intersect([
      NextTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
        ),
      ),
    ]),
  }),
)

export type ListPipelinesResponse = v.InferOutput<typeof ListPipelinesResponseSchema>

export const TagListSchema = v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50))

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    tags: v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('The tags (metadata) that you have assigned to the resource.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const MessagePayloadsSchema = v.pipe(
  v.array(MessagePayloadSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type MessagePayloads = v.InferOutput<typeof MessagePayloadsSchema>

export const LogResultSchema = v.string()

export type LogResult = v.InferOutput<typeof LogResultSchema>

export const RunPipelineActivityResponseSchema = v.partial(
  v.object({
    payloads: v.intersect([
      MessagePayloadsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The enriched or transformed sample message payloads as base64-encoded strings. (The results of running the pipeline activity on each input sample message payload, encoded in base64.)',
        ),
      ),
    ]),
    logResult: v.intersect([
      LogResultSchema,
      v.pipe(
        v.any(),
        v.description('In case the pipeline activity fails, the log message that is generated.'),
      ),
    ]),
  }),
)

export type RunPipelineActivityResponse = v.InferOutput<typeof RunPipelineActivityResponseSchema>

export const SampleChannelDataResponseSchema = v.partial(
  v.object({
    payloads: v.intersect([
      MessagePayloadsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of message samples. Each sample message is returned as a base64-encoded string.',
        ),
      ),
    ]),
  }),
)

export type SampleChannelDataResponse = v.InferOutput<typeof SampleChannelDataResponseSchema>

export const StartPipelineReprocessingResponseSchema = v.partial(
  v.object({
    reprocessingId: v.intersect([
      ReprocessingIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the pipeline reprocessing activity that was started.'),
      ),
    ]),
  }),
)

export type StartPipelineReprocessingResponse = v.InferOutput<
  typeof StartPipelineReprocessingResponseSchema
>

export const S3PathChannelMessageSchema = v.pipe(
  v.string(),
  v.regex(/^[a-zA-Z0-9\/_!'(){}\*\s\.\-\=\:]+$/),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type S3PathChannelMessage = v.InferOutput<typeof S3PathChannelMessageSchema>

export const S3PathChannelMessagesSchema = v.pipe(
  v.array(S3PathChannelMessageSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type S3PathChannelMessages = v.InferOutput<typeof S3PathChannelMessagesSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const MessagesSchema = v.array(MessageSchema)

export type Messages = v.InferOutput<typeof MessagesSchema>

export const BatchPutMessageRequestSchema = v.object({
  channelName: v.intersect([
    ChannelNameSchema,
    v.pipe(v.any(), v.description('The name of the channel where the messages are sent.')),
  ]),
  messages: v.intersect([
    MessagesSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The list of messages to be sent. Each message has the format: { "messageId": "string", "payload": "string"}.</p> <p>The field names of message payloads (data) that you send to IoT Analytics:</p> <ul> <li> <p>Must contain only alphanumeric characters and undescores (_). No other special characters are allowed.</p> </li> <li> <p>Must begin with an alphabetic character or single underscore (_).</p> </li> <li> <p>Cannot contain hyphens (-).</p> </li> <li> <p>In regular expression terms: "^[A-Za-z_]([A-Za-z0-9]*|[A-Za-z0-9][A-Za-z0-9_]*)$". </p> </li> <li> <p>Cannot be more than 255 characters.</p> </li> <li> <p>Are case insensitive. (Fields named foo and FOO in the same payload are considered duplicates.)</p> </li> </ul> <p>For example, {"temp_01": 29} or {"_temp_01": 29} are valid, but {"temp-01": 29}, {"01_temp": 29} or {"__temp_01": 29} are invalid in message payloads. </p>',
      ),
    ),
  ]),
})

export type BatchPutMessageRequest = v.InferOutput<typeof BatchPutMessageRequestSchema>

export const CancelPipelineReprocessingRequestSchema = v.partial(v.object({}))

export type CancelPipelineReprocessingRequest = v.InferOutput<
  typeof CancelPipelineReprocessingRequestSchema
>

export const ChannelMessagesSchema = v.pipe(
  v.partial(
    v.object({
      s3Paths: v.intersect([
        S3PathChannelMessagesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies one or more keys that identify the Amazon Simple Storage Service (Amazon S3) objects that save your channel messages.</p> <p>You must use the full path for the key.</p> <p>Example path: <code>channel/mychannel/__dt=2020-02-29 00:00:00/1582940490000_1582940520000_123456789012_mychannel_0_2118.0.json.gz</code> </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Specifies one or more sets of channel messages.'),
)

export type ChannelMessages = v.InferOutput<typeof ChannelMessagesSchema>

export const CreateChannelRequestSchema = v.object({
  channelName: v.intersect([
    ChannelNameSchema,
    v.pipe(v.any(), v.description('The name of the channel.')),
  ]),
  channelStorage: v.optional(
    v.intersect([
      ChannelStorageSchema,
      v.pipe(
        v.any(),
        v.description(
          "Where channel data is stored. You can choose one of <code>serviceManagedS3</code> or <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. You can't change this storage option after the channel is created.",
        ),
      ),
    ]),
  ),
  retentionPeriod: v.optional(
    v.intersect([
      RetentionPeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          'How long, in days, message data is kept for the channel. When <code>customerManagedS3</code> storage is selected, this parameter is ignored.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata which can be used to manage the channel.')),
    ]),
  ),
})

export type CreateChannelRequest = v.InferOutput<typeof CreateChannelRequestSchema>

export const CreateDatasetContentRequestSchema = v.partial(
  v.object({
    versionId: v.intersect([
      DatasetContentVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
        ),
      ),
    ]),
  }),
)

export type CreateDatasetContentRequest = v.InferOutput<typeof CreateDatasetContentRequestSchema>

export const CreateDatasetRequestSchema = v.object({
  datasetName: v.intersect([
    DatasetNameSchema,
    v.pipe(v.any(), v.description('The name of the dataset.')),
  ]),
  actions: v.intersect([
    DatasetActionsSchema,
    v.pipe(v.any(), v.description('A list of actions that create the dataset contents.')),
  ]),
  triggers: v.optional(
    v.intersect([
      DatasetTriggersSchema,
      v.pipe(
        v.any(),
        v.description(
          "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
        ),
      ),
    ]),
  ),
  contentDeliveryRules: v.optional(
    v.intersect([
      DatasetContentDeliveryRulesSchema,
      v.pipe(
        v.any(),
        v.description(
          'When dataset contents are created, they are delivered to destinations specified here.',
        ),
      ),
    ]),
  ),
  retentionPeriod: v.optional(
    v.intersect([
      RetentionPeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. How long, in days, versions of dataset contents are kept for the dataset. If not specified or set to <code>null</code>, versions of dataset contents are retained for at most 90 days. The number of versions of dataset contents retained is determined by the <code>versioningConfiguration</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions"> Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
        ),
      ),
    ]),
  ),
  versioningConfiguration: v.optional(
    v.intersect([
      VersioningConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. How many versions of dataset contents are kept. If not specified or set to null, only the latest version plus the latest succeeded version (if they are different) are kept for the time period specified by the <code>retentionPeriod</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions">Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata which can be used to manage the dataset.')),
    ]),
  ),
  lateDataRules: v.optional(
    v.intersect([
      LateDataRulesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
        ),
      ),
    ]),
  ),
})

export type CreateDatasetRequest = v.InferOutput<typeof CreateDatasetRequestSchema>

export const CreateDatastoreRequestSchema = v.object({
  datastoreName: v.intersect([
    DatastoreNameSchema,
    v.pipe(v.any(), v.description('The name of the data store.')),
  ]),
  datastoreStorage: v.optional(
    v.intersect([
      DatastoreStorageSchema,
      v.pipe(
        v.any(),
        v.description(
          "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
        ),
      ),
    ]),
  ),
  retentionPeriod: v.optional(
    v.intersect([
      RetentionPeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          'How long, in days, message data is kept for the data store. When <code>customerManagedS3</code> storage is selected, this parameter is ignored.',
        ),
      ),
    ]),
  ),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata which can be used to manage the data store.')),
    ]),
  ),
  fileFormatConfiguration: v.optional(
    v.intersect([
      FileFormatConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        ),
      ),
    ]),
  ),
  datastorePartitions: v.optional(
    v.intersect([
      DatastorePartitionsSchema,
      v.pipe(
        v.any(),
        v.description(' Contains information about the partition dimensions in a data store. '),
      ),
    ]),
  ),
})

export type CreateDatastoreRequest = v.InferOutput<typeof CreateDatastoreRequestSchema>

export const CreatePipelineRequestSchema = v.object({
  pipelineName: v.intersect([
    PipelineNameSchema,
    v.pipe(v.any(), v.description('The name of the pipeline.')),
  ]),
  pipelineActivities: v.intersect([
    PipelineActivitiesSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda unctions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
      ),
    ),
  ]),
  tags: v.optional(
    v.intersect([
      TagListSchema,
      v.pipe(v.any(), v.description('Metadata which can be used to manage the pipeline.')),
    ]),
  ),
})

export type CreatePipelineRequest = v.InferOutput<typeof CreatePipelineRequestSchema>

export const DeleteChannelRequestSchema = v.partial(v.object({}))

export type DeleteChannelRequest = v.InferOutput<typeof DeleteChannelRequestSchema>

export const DeleteDatasetContentRequestSchema = v.partial(v.object({}))

export type DeleteDatasetContentRequest = v.InferOutput<typeof DeleteDatasetContentRequestSchema>

export const DeleteDatasetRequestSchema = v.partial(v.object({}))

export type DeleteDatasetRequest = v.InferOutput<typeof DeleteDatasetRequestSchema>

export const DeleteDatastoreRequestSchema = v.partial(v.object({}))

export type DeleteDatastoreRequest = v.InferOutput<typeof DeleteDatastoreRequestSchema>

export const DeletePipelineRequestSchema = v.partial(v.object({}))

export type DeletePipelineRequest = v.InferOutput<typeof DeletePipelineRequestSchema>

export const IncludeStatisticsFlagSchema = v.boolean()

export type IncludeStatisticsFlag = v.InferOutput<typeof IncludeStatisticsFlagSchema>

export const DescribeChannelRequestSchema = v.partial(v.object({}))

export type DescribeChannelRequest = v.InferOutput<typeof DescribeChannelRequestSchema>

export const DescribeDatasetRequestSchema = v.partial(v.object({}))

export type DescribeDatasetRequest = v.InferOutput<typeof DescribeDatasetRequestSchema>

export const DescribeDatastoreRequestSchema = v.partial(v.object({}))

export type DescribeDatastoreRequest = v.InferOutput<typeof DescribeDatastoreRequestSchema>

export const DescribeLoggingOptionsRequestSchema = v.partial(v.object({}))

export type DescribeLoggingOptionsRequest = v.InferOutput<
  typeof DescribeLoggingOptionsRequestSchema
>

export const DescribePipelineRequestSchema = v.partial(v.object({}))

export type DescribePipelineRequest = v.InferOutput<typeof DescribePipelineRequestSchema>

export const EndTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type EndTime = v.InferOutput<typeof EndTimeSchema>

export const GetDatasetContentRequestSchema = v.partial(v.object({}))

export type GetDatasetContentRequest = v.InferOutput<typeof GetDatasetContentRequestSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListChannelsRequestSchema = v.partial(v.object({}))

export type ListChannelsRequest = v.InferOutput<typeof ListChannelsRequestSchema>

export const ListDatasetContentsRequestSchema = v.partial(v.object({}))

export type ListDatasetContentsRequest = v.InferOutput<typeof ListDatasetContentsRequestSchema>

export const ListDatasetsRequestSchema = v.partial(v.object({}))

export type ListDatasetsRequest = v.InferOutput<typeof ListDatasetsRequestSchema>

export const ListDatastoresRequestSchema = v.partial(v.object({}))

export type ListDatastoresRequest = v.InferOutput<typeof ListDatastoresRequestSchema>

export const ListPipelinesRequestSchema = v.partial(v.object({}))

export type ListPipelinesRequest = v.InferOutput<typeof ListPipelinesRequestSchema>

export const ResourceArnSchema = v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048))

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.partial(v.object({}))

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const MaxMessagesSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10))

export type MaxMessages = v.InferOutput<typeof MaxMessagesSchema>

export const PutLoggingOptionsRequestSchema = v.object({
  loggingOptions: v.intersect([
    LoggingOptionsSchema,
    v.pipe(v.any(), v.description('The new values of the IoT Analytics logging options.')),
  ]),
})

export type PutLoggingOptionsRequest = v.InferOutput<typeof PutLoggingOptionsRequestSchema>

export const RunPipelineActivityRequestSchema = v.object({
  pipelineActivity: v.intersect([
    PipelineActivitySchema,
    v.pipe(
      v.any(),
      v.description(
        'The pipeline activity that is run. This must not be a channel activity or a data store activity because these activities are used in a pipeline only to load the original message and to store the (possibly) transformed message. If a Lambda activity is specified, only short-running Lambda functions (those with a timeout of less than 30 seconds or less) can be used.',
      ),
    ),
  ]),
  payloads: v.intersect([
    MessagePayloadsSchema,
    v.pipe(
      v.any(),
      v.description('The sample message payloads on which the pipeline activity is run.'),
    ),
  ]),
})

export type RunPipelineActivityRequest = v.InferOutput<typeof RunPipelineActivityRequestSchema>

export const StartTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type StartTime = v.InferOutput<typeof StartTimeSchema>

export const SampleChannelDataRequestSchema = v.partial(v.object({}))

export type SampleChannelDataRequest = v.InferOutput<typeof SampleChannelDataRequestSchema>

export const StartPipelineReprocessingRequestSchema = v.partial(
  v.object({
    startTime: v.intersect([
      StartTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The start time (inclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>startTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
        ),
      ),
    ]),
    endTime: v.intersect([
      EndTimeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The end time (exclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>endTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
        ),
      ),
    ]),
    channelMessages: v.intersect([
      ChannelMessagesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Specifies one or more sets of channel messages that you want to reprocess.</p> <p>If you use the <code>channelMessages</code> object, you must not specify a value for <code>startTime</code> and <code>endTime</code>.</p>',
        ),
      ),
    ]),
  }),
)

export type StartPipelineReprocessingRequest = v.InferOutput<
  typeof StartPipelineReprocessingRequestSchema
>

export const TagKeyListSchema = v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50))

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagResourceRequestSchema = v.object({
  tags: v.intersect([
    TagListSchema,
    v.pipe(v.any(), v.description('The new or modified tags for the resource.')),
  ]),
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = v.partial(v.object({}))

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateChannelRequestSchema = v.partial(
  v.object({
    channelStorage: v.intersect([
      ChannelStorageSchema,
      v.pipe(
        v.any(),
        v.description(
          "Where channel data is stored. You can choose one of <code>serviceManagedS3</code> or <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. You can't change this storage option after the channel is created.",
        ),
      ),
    ]),
    retentionPeriod: v.intersect([
      RetentionPeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          "How long, in days, message data is kept for the channel. The retention period can't be updated if the channel's Amazon S3 storage is customer-managed.",
        ),
      ),
    ]),
  }),
)

export type UpdateChannelRequest = v.InferOutput<typeof UpdateChannelRequestSchema>

export const UpdateDatasetRequestSchema = v.object({
  actions: v.intersect([
    DatasetActionsSchema,
    v.pipe(v.any(), v.description('A list of <code>DatasetAction</code> objects.')),
  ]),
  triggers: v.optional(
    v.intersect([
      DatasetTriggersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.',
        ),
      ),
    ]),
  ),
  contentDeliveryRules: v.optional(
    v.intersect([
      DatasetContentDeliveryRulesSchema,
      v.pipe(
        v.any(),
        v.description(
          'When dataset contents are created, they are delivered to destinations specified here.',
        ),
      ),
    ]),
  ),
  retentionPeriod: v.optional(
    v.intersect([
      RetentionPeriodSchema,
      v.pipe(
        v.any(),
        v.description('How long, in days, dataset contents are kept for the dataset.'),
      ),
    ]),
  ),
  versioningConfiguration: v.optional(
    v.intersect([
      VersioningConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'Optional. How many versions of dataset contents are kept. If not specified or set to null, only the latest version plus the latest succeeded version (if they are different) are kept for the time period specified by the <code>retentionPeriod</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions">Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
        ),
      ),
    ]),
  ),
  lateDataRules: v.optional(
    v.intersect([
      LateDataRulesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
        ),
      ),
    ]),
  ),
})

export type UpdateDatasetRequest = v.InferOutput<typeof UpdateDatasetRequestSchema>

export const UpdateDatastoreRequestSchema = v.partial(
  v.object({
    retentionPeriod: v.intersect([
      RetentionPeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          "How long, in days, message data is kept for the data store. The retention period can't be updated if the data store's Amazon S3 storage is customer-managed.",
        ),
      ),
    ]),
    datastoreStorage: v.intersect([
      DatastoreStorageSchema,
      v.pipe(
        v.any(),
        v.description(
          "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
        ),
      ),
    ]),
    fileFormatConfiguration: v.intersect([
      FileFormatConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        ),
      ),
    ]),
  }),
)

export type UpdateDatastoreRequest = v.InferOutput<typeof UpdateDatastoreRequestSchema>

export const UpdatePipelineRequestSchema = v.object({
  pipelineActivities: v.intersect([
    PipelineActivitiesSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda functions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
      ),
    ),
  ]),
})

export type UpdatePipelineRequest = v.InferOutput<typeof UpdatePipelineRequestSchema>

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

export const postMessagesBatchHandler = defineHandler({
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
    channelName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      v.description('The name of the channel where the messages are sent.'),
    ),
    messages: v.pipe(
      v.array(MessageSchema),
      v.description(
        '<p>The list of messages to be sent. Each message has the format: { "messageId": "string", "payload": "string"}.</p> <p>The field names of message payloads (data) that you send to IoT Analytics:</p> <ul> <li> <p>Must contain only alphanumeric characters and undescores (_). No other special characters are allowed.</p> </li> <li> <p>Must begin with an alphabetic character or single underscore (_).</p> </li> <li> <p>Cannot contain hyphens (-).</p> </li> <li> <p>In regular expression terms: "^[A-Za-z_]([A-Za-z0-9]*|[A-Za-z0-9][A-Za-z0-9_]*)$". </p> </li> <li> <p>Cannot be more than 255 characters.</p> </li> <li> <p>Are case insensitive. (Fields named foo and FOO in the same payload are considered duplicates.)</p> </li> </ul> <p>For example, {"temp_01": 29} or {"_temp_01": 29} are valid, but {"temp-01": 29}, {"01_temp": 29} or {"__temp_01": 29} are invalid in message payloads. </p>',
      ),
    ),
  }),
  response: BatchPutMessageResponseSchema,
})

export const deletePipelinesPipelineNameReprocessingReprocessingIdHandler = defineHandler({
  param: v.object({
    pipelineName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    reprocessingId: v.string(),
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
  response: CancelPipelineReprocessingResponseSchema,
})

export const getPipelinesHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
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
  response: ListPipelinesResponseSchema,
})

export const postPipelinesHandler = defineHandler({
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
    pipelineName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      v.description('The name of the pipeline.'),
    ),
    pipelineActivities: v.pipe(
      v.pipe(v.array(PipelineActivitySchema), v.minLength(1), v.maxLength(25)),
      v.description(
        '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda unctions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
        v.description('Metadata which can be used to manage the pipeline.'),
      ),
    ),
  }),
  response: CreatePipelineResponseSchema,
})

export const getPipelinesPipelineNameHandler = defineHandler({
  param: v.object({
    pipelineName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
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
  response: DescribePipelineResponseSchema,
})

export const putPipelinesPipelineNameHandler = defineHandler({
  param: v.object({
    pipelineName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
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
  json: v.object({
    pipelineActivities: v.pipe(
      v.pipe(v.array(PipelineActivitySchema), v.minLength(1), v.maxLength(25)),
      v.description(
        '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda functions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
      ),
    ),
  }),
})

export const deletePipelinesPipelineNameHandler = defineHandler({
  param: v.object({
    pipelineName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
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
})

export const postPipelinesPipelineNameReprocessingHandler = defineHandler({
  param: v.object({
    pipelineName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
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
  json: v.partial(
    v.object({
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '<p>The start time (inclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>startTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
        ),
      ),
      endTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          '<p>The end time (exclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>endTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
        ),
      ),
      channelMessages: v.pipe(
        v.partial(
          v.object({
            s3Paths: v.intersect([
              S3PathChannelMessagesSchema,
              v.pipe(
                v.any(),
                v.description(
                  '<p>Specifies one or more keys that identify the Amazon Simple Storage Service (Amazon S3) objects that save your channel messages.</p> <p>You must use the full path for the key.</p> <p>Example path: <code>channel/mychannel/__dt=2020-02-29 00:00:00/1582940490000_1582940520000_123456789012_mychannel_0_2118.0.json.gz</code> </p>',
                ),
              ),
            ]),
          }),
        ),
        v.description('Specifies one or more sets of channel messages.'),
      ),
    }),
  ),
  response: StartPipelineReprocessingResponseSchema,
})

export const getChannelsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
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
  response: ListChannelsResponseSchema,
})

export const postChannelsHandler = defineHandler({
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
    channelName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      v.description('The name of the channel.'),
    ),
    channelStorage: v.optional(
      v.pipe(
        v.partial(
          v.object({
            serviceManagedS3: v.intersect([
              ServiceManagedChannelS3StorageSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
                ),
              ),
            ]),
            customerManagedS3: v.intersect([
              CustomerManagedChannelS3StorageSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
        ),
      ),
    ),
    retentionPeriod: v.optional(
      v.pipe(
        v.partial(
          v.object({
            unlimited: v.intersect([
              UnlimitedRetentionPeriodSchema,
              v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
            ]),
            numberOfDays: v.intersect([
              RetentionPeriodInDaysSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                ),
              ),
            ]),
          }),
        ),
        v.description('How long, in days, message data is kept.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
        v.description('Metadata which can be used to manage the channel.'),
      ),
    ),
  }),
  response: CreateChannelResponseSchema,
})

export const getChannelsChannelNameHandler = defineHandler({
  param: v.object({
    channelName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({
      includeStatistics: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
  response: DescribeChannelResponseSchema,
})

export const putChannelsChannelNameHandler = defineHandler({
  param: v.object({
    channelName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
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
  json: v.partial(
    v.object({
      channelStorage: v.pipe(
        v.partial(
          v.object({
            serviceManagedS3: v.intersect([
              ServiceManagedChannelS3StorageSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
                ),
              ),
            ]),
            customerManagedS3: v.intersect([
              CustomerManagedChannelS3StorageSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
        ),
      ),
      retentionPeriod: v.pipe(
        v.partial(
          v.object({
            unlimited: v.intersect([
              UnlimitedRetentionPeriodSchema,
              v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
            ]),
            numberOfDays: v.intersect([
              RetentionPeriodInDaysSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                ),
              ),
            ]),
          }),
        ),
        v.description('How long, in days, message data is kept.'),
      ),
    }),
  ),
})

export const deleteChannelsChannelNameHandler = defineHandler({
  param: v.object({
    channelName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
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
})

export const getChannelsChannelNameSampleHandler = defineHandler({
  param: v.object({
    channelName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({
      maxMessages: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(10),
      ),
      startTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      endTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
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
  response: SampleChannelDataResponseSchema,
})

export const getDatasetsHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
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
    datasetName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      v.description('The name of the dataset.'),
    ),
    actions: v.pipe(
      v.pipe(v.array(DatasetActionSchema), v.length(1)),
      v.description('A list of actions that create the dataset contents.'),
    ),
    triggers: v.optional(
      v.pipe(
        v.pipe(v.array(DatasetTriggerSchema), v.minLength(0), v.maxLength(5)),
        v.description(
          "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
        ),
      ),
    ),
    contentDeliveryRules: v.optional(
      v.pipe(
        v.pipe(v.array(DatasetContentDeliveryRuleSchema), v.minLength(0), v.maxLength(20)),
        v.description(
          'When dataset contents are created, they are delivered to destinations specified here.',
        ),
      ),
    ),
    retentionPeriod: v.optional(
      v.pipe(
        v.partial(
          v.object({
            unlimited: v.intersect([
              UnlimitedRetentionPeriodSchema,
              v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
            ]),
            numberOfDays: v.intersect([
              RetentionPeriodInDaysSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                ),
              ),
            ]),
          }),
        ),
        v.description('How long, in days, message data is kept.'),
      ),
    ),
    versioningConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            unlimited: v.intersect([
              UnlimitedVersioningSchema,
              v.pipe(
                v.any(),
                v.description('If true, unlimited versions of dataset contents are kept.'),
              ),
            ]),
            maxVersions: v.intersect([
              MaxVersionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Information about the versioning of dataset contents.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
        v.description('Metadata which can be used to manage the dataset.'),
      ),
    ),
    lateDataRules: v.optional(
      v.pipe(
        v.pipe(v.array(LateDataRuleSchema), v.length(1)),
        v.description(
          'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
        ),
      ),
    ),
  }),
  response: CreateDatasetResponseSchema,
})

export const getDatasetsDatasetNameContentHandler = defineHandler({
  param: v.object({
    datasetName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({ versionId: v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(36)) }),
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
  response: GetDatasetContentResponseSchema,
})

export const postDatasetsDatasetNameContentHandler = defineHandler({
  param: v.object({
    datasetName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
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
  json: v.partial(
    v.object({
      versionId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(36)),
        v.description(
          'The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
        ),
      ),
    }),
  ),
  response: CreateDatasetContentResponseSchema,
})

export const deleteDatasetsDatasetNameContentHandler = defineHandler({
  param: v.object({
    datasetName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({ versionId: v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(36)) }),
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
})

export const getDatasetsDatasetNameHandler = defineHandler({
  param: v.object({
    datasetName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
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
  response: DescribeDatasetResponseSchema,
})

export const putDatasetsDatasetNameHandler = defineHandler({
  param: v.object({
    datasetName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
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
  json: v.object({
    actions: v.pipe(
      v.pipe(v.array(DatasetActionSchema), v.length(1)),
      v.description('A list of <code>DatasetAction</code> objects.'),
    ),
    triggers: v.optional(
      v.pipe(
        v.pipe(v.array(DatasetTriggerSchema), v.minLength(0), v.maxLength(5)),
        v.description(
          'A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.',
        ),
      ),
    ),
    contentDeliveryRules: v.optional(
      v.pipe(
        v.pipe(v.array(DatasetContentDeliveryRuleSchema), v.minLength(0), v.maxLength(20)),
        v.description(
          'When dataset contents are created, they are delivered to destinations specified here.',
        ),
      ),
    ),
    retentionPeriod: v.optional(
      v.pipe(
        v.partial(
          v.object({
            unlimited: v.intersect([
              UnlimitedRetentionPeriodSchema,
              v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
            ]),
            numberOfDays: v.intersect([
              RetentionPeriodInDaysSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                ),
              ),
            ]),
          }),
        ),
        v.description('How long, in days, message data is kept.'),
      ),
    ),
    versioningConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            unlimited: v.intersect([
              UnlimitedVersioningSchema,
              v.pipe(
                v.any(),
                v.description('If true, unlimited versions of dataset contents are kept.'),
              ),
            ]),
            maxVersions: v.intersect([
              MaxVersionsSchema,
              v.pipe(
                v.any(),
                v.description(
                  'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Information about the versioning of dataset contents.'),
      ),
    ),
    lateDataRules: v.optional(
      v.pipe(
        v.pipe(v.array(LateDataRuleSchema), v.length(1)),
        v.description(
          'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
        ),
      ),
    ),
  }),
})

export const deleteDatasetsDatasetNameHandler = defineHandler({
  param: v.object({
    datasetName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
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
})

export const getDatasetsDatasetNameContentsHandler = defineHandler({
  param: v.object({
    datasetName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
      scheduledOnOrAfter: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      scheduledBefore: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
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
  response: ListDatasetContentsResponseSchema,
})

export const getDatastoresHandler = defineHandler({
  query: v.partial(
    v.object({
      nextToken: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(250),
      ),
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
  response: ListDatastoresResponseSchema,
})

export const postDatastoresHandler = defineHandler({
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
    datastoreName: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
        v.minCodePoints(1),
        v.maxCodePoints(128),
      ),
      v.description('The name of the data store.'),
    ),
    datastoreStorage: v.optional(
      v.pipe(
        v.partial(
          v.object({
            serviceManagedS3: v.intersect([
              ServiceManagedDatastoreS3StorageSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
                ),
              ),
            ]),
            customerManagedS3: v.intersect([
              CustomerManagedDatastoreS3StorageSchema,
              v.pipe(
                v.any(),
                v.description(
                  "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
                ),
              ),
            ]),
            iotSiteWiseMultiLayerStorage: v.intersect([
              DatastoreIotSiteWiseMultiLayerStorageSchema,
              v.pipe(
                v.any(),
                v.description(
                  " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
        ),
      ),
    ),
    retentionPeriod: v.optional(
      v.pipe(
        v.partial(
          v.object({
            unlimited: v.intersect([
              UnlimitedRetentionPeriodSchema,
              v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
            ]),
            numberOfDays: v.intersect([
              RetentionPeriodInDaysSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                ),
              ),
            ]),
          }),
        ),
        v.description('How long, in days, message data is kept.'),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
        v.description('Metadata which can be used to manage the data store.'),
      ),
    ),
    fileFormatConfiguration: v.optional(
      v.pipe(
        v.partial(
          v.object({
            jsonConfiguration: v.intersect([
              JsonConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('Contains the configuration information of the JSON format.'),
              ),
            ]),
            parquetConfiguration: v.intersect([
              ParquetConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('Contains the configuration information of the Parquet format.'),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        ),
      ),
    ),
    datastorePartitions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            partitions: v.intersect([
              PartitionsSchema,
              v.pipe(v.any(), v.description(' A list of partition dimensions in a data store. ')),
            ]),
          }),
        ),
        v.description(' Contains information about the partition dimensions in a data store. '),
      ),
    ),
  }),
  response: CreateDatastoreResponseSchema,
})

export const getDatastoresDatastoreNameHandler = defineHandler({
  param: v.object({
    datastoreName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
  }),
  query: v.partial(
    v.object({
      includeStatistics: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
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
  response: DescribeDatastoreResponseSchema,
})

export const putDatastoresDatastoreNameHandler = defineHandler({
  param: v.object({
    datastoreName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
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
  json: v.partial(
    v.object({
      retentionPeriod: v.pipe(
        v.partial(
          v.object({
            unlimited: v.intersect([
              UnlimitedRetentionPeriodSchema,
              v.pipe(v.any(), v.description('If true, message data is kept indefinitely.')),
            ]),
            numberOfDays: v.intersect([
              RetentionPeriodInDaysSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
                ),
              ),
            ]),
          }),
        ),
        v.description('How long, in days, message data is kept.'),
      ),
      datastoreStorage: v.pipe(
        v.partial(
          v.object({
            serviceManagedS3: v.intersect([
              ServiceManagedDatastoreS3StorageSchema,
              v.pipe(
                v.any(),
                v.description(
                  "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
                ),
              ),
            ]),
            customerManagedS3: v.intersect([
              CustomerManagedDatastoreS3StorageSchema,
              v.pipe(
                v.any(),
                v.description(
                  "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
                ),
              ),
            ]),
            iotSiteWiseMultiLayerStorage: v.intersect([
              DatastoreIotSiteWiseMultiLayerStorageSchema,
              v.pipe(
                v.any(),
                v.description(
                  " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
                ),
              ),
            ]),
          }),
        ),
        v.description(
          "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
        ),
      ),
      fileFormatConfiguration: v.pipe(
        v.partial(
          v.object({
            jsonConfiguration: v.intersect([
              JsonConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('Contains the configuration information of the JSON format.'),
              ),
            ]),
            parquetConfiguration: v.intersect([
              ParquetConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('Contains the configuration information of the Parquet format.'),
              ),
            ]),
          }),
        ),
        v.description(
          '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        ),
      ),
    }),
  ),
})

export const deleteDatastoresDatastoreNameHandler = defineHandler({
  param: v.object({
    datastoreName: v.pipe(
      v.string(),
      v.regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/),
      v.minCodePoints(1),
      v.maxCodePoints(128),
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
})

export const getLoggingHandler = defineHandler({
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
  response: DescribeLoggingOptionsResponseSchema,
})

export const putLoggingHandler = defineHandler({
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
    loggingOptions: v.pipe(
      v.partial(
        v.object({
          roleArn: v.intersect([
            RoleArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ARN of the role that grants permission to IoT Analytics to perform logging.',
              ),
            ),
          ]),
          level: v.intersect([
            LoggingLevelSchema,
            v.pipe(
              v.any(),
              v.description('The logging level. Currently, only ERROR is supported.'),
            ),
          ]),
          enabled: v.intersect([
            LoggingEnabledSchema,
            v.pipe(v.any(), v.description('If true, logging is enabled for IoT Analytics.')),
          ]),
        }),
      ),
      v.description('Information about logging options.'),
    ),
  }),
})

export const getTagsResourceArnHandler = defineHandler({
  query: v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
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
  query: v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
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
    tags: v.pipe(
      v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
      v.description('The new or modified tags for the resource.'),
    ),
  }),
  response: TagResourceResponseSchema,
})

export const postPipelineactivitiesRunHandler = defineHandler({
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
    pipelineActivity: v.pipe(
      v.partial(
        v.object({
          channel: v.intersect([
            ChannelActivitySchema,
            v.pipe(
              v.any(),
              v.description('Determines the source of the messages to be processed.'),
            ),
          ]),
          lambda: v.intersect([
            LambdaActivitySchema,
            v.pipe(v.any(), v.description('Runs a Lambda function to modify the message.')),
          ]),
          datastore: v.intersect([
            DatastoreActivitySchema,
            v.pipe(v.any(), v.description('Specifies where to store the processed message data.')),
          ]),
          addAttributes: v.intersect([
            AddAttributesActivitySchema,
            v.pipe(
              v.any(),
              v.description('Adds other attributes based on existing attributes in the message.'),
            ),
          ]),
          removeAttributes: v.intersect([
            RemoveAttributesActivitySchema,
            v.pipe(v.any(), v.description('Removes attributes from a message.')),
          ]),
          selectAttributes: v.intersect([
            SelectAttributesActivitySchema,
            v.pipe(
              v.any(),
              v.description(
                'Used to create a new message using only the specified attributes from the original message. ',
              ),
            ),
          ]),
          filter: v.intersect([
            FilterActivitySchema,
            v.pipe(v.any(), v.description('Filters a message based on its attributes.')),
          ]),
          math: v.intersect([
            MathActivitySchema,
            v.pipe(
              v.any(),
              v.description(
                "Computes an arithmetic expression using the message's attributes and adds it to the message.",
              ),
            ),
          ]),
          deviceRegistryEnrich: v.intersect([
            DeviceRegistryEnrichActivitySchema,
            v.pipe(
              v.any(),
              v.description('Adds data from the IoT device registry to your message.'),
            ),
          ]),
          deviceShadowEnrich: v.intersect([
            DeviceShadowEnrichActivitySchema,
            v.pipe(
              v.any(),
              v.description('Adds information from the IoT Device Shadow service to a message.'),
            ),
          ]),
        }),
      ),
      v.description('An activity that performs a transformation on a message.'),
    ),
    payloads: v.pipe(
      v.pipe(v.array(MessagePayloadSchema), v.minLength(1), v.maxLength(10)),
      v.description('The sample message payloads on which the pipeline activity is run.'),
    ),
  }),
  response: RunPipelineActivityResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  query: v.object({
    resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
    tagKeys: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TagKeySchema),
      v.minLength(1),
      v.maxLength(50),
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
