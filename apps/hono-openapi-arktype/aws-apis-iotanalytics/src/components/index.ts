import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const MessageIdSchema = type('string')
  .and(/\p{ASCII}*/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'MessageId' })

export type MessageId = typeof MessageIdSchema.infer

export const ErrorCodeSchema = type('string').configure({ ref: 'ErrorCode' })

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorMessageSchema = type('string').configure({ ref: 'ErrorMessage' })

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const BatchPutMessageErrorEntrySchema = type({
  'messageId?': type(MessageIdSchema).and(
    type('unknown').describe(
      'The ID of the message that caused the error. See the value corresponding to the <code>messageId</code> key in the message object.',
    ),
  ),
  'errorCode?': type(ErrorCodeSchema).and(
    type('unknown').describe('The code associated with the error.'),
  ),
  'errorMessage?': type(ErrorMessageSchema).and(
    type('unknown').describe('The message associated with the error.'),
  ),
})
  .describe('Contains informations about errors.')
  .configure({ ref: 'BatchPutMessageErrorEntry' })

export type BatchPutMessageErrorEntry = typeof BatchPutMessageErrorEntrySchema.infer

export const BatchPutMessageErrorEntriesSchema = type(BatchPutMessageErrorEntrySchema)
  .array()
  .configure({ ref: 'BatchPutMessageErrorEntries' })

export type BatchPutMessageErrorEntries = typeof BatchPutMessageErrorEntriesSchema.infer

export const BatchPutMessageResponseSchema = type({
  'batchPutMessageErrorEntries?': type(BatchPutMessageErrorEntriesSchema).and(
    type('unknown').describe(
      'A list of any errors encountered when sending the messages to the channel.',
    ),
  ),
}).configure({ ref: 'BatchPutMessageResponse' })

export type BatchPutMessageResponse = typeof BatchPutMessageResponseSchema.infer

export const MessagePayloadSchema = type('string').configure({ ref: 'MessagePayload' })

export type MessagePayload = typeof MessagePayloadSchema.infer

export const MessageSchema = type({
  messageId: type(MessageIdSchema).and(
    type('unknown').describe(
      'The ID you want to assign to the message. Each <code>messageId</code> must be unique within each batch sent.',
    ),
  ),
  payload: type(MessagePayloadSchema).and(
    type('unknown').describe(
      'The payload of the message. This can be a JSON string or a base64-encoded string representing binary data, in which case you must decode it by means of a pipeline activity.',
    ),
  ),
})
  .describe('Information about a message.')
  .configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const InvalidRequestExceptionSchema = type('unknown').configure({
  ref: 'InvalidRequestException',
})

export type InvalidRequestException = typeof InvalidRequestExceptionSchema.infer

export const InternalFailureExceptionSchema = type('unknown').configure({
  ref: 'InternalFailureException',
})

export type InternalFailureException = typeof InternalFailureExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown').configure({
  ref: 'ServiceUnavailableException',
})

export type ServiceUnavailableException = typeof ServiceUnavailableExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown').configure({ ref: 'ThrottlingException' })

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const CancelPipelineReprocessingResponseSchema = type({}).configure({
  ref: 'CancelPipelineReprocessingResponse',
})

export type CancelPipelineReprocessingResponse =
  typeof CancelPipelineReprocessingResponseSchema.infer

export const ChannelNameSchema = type('string')
  .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ChannelName' })

export type ChannelName = typeof ChannelNameSchema.infer

export const ChannelArnSchema = type('string').configure({ ref: 'ChannelArn' })

export type ChannelArn = typeof ChannelArnSchema.infer

export const UnlimitedRetentionPeriodSchema = type('boolean').configure({
  ref: 'UnlimitedRetentionPeriod',
})

export type UnlimitedRetentionPeriod = typeof UnlimitedRetentionPeriodSchema.infer

export const RetentionPeriodInDaysSchema = type('number.integer >= 1').configure({
  ref: 'RetentionPeriodInDays',
})

export type RetentionPeriodInDays = typeof RetentionPeriodInDaysSchema.infer

export const RetentionPeriodSchema = type({
  'unlimited?': type(UnlimitedRetentionPeriodSchema).and(
    type('unknown').describe('If true, message data is kept indefinitely.'),
  ),
  'numberOfDays?': type(RetentionPeriodInDaysSchema).and(
    type('unknown').describe(
      'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
    ),
  ),
})
  .describe('How long, in days, message data is kept.')
  .configure({ ref: 'RetentionPeriod' })

export type RetentionPeriod = typeof RetentionPeriodSchema.infer

export const CreateChannelResponseSchema = type({
  'channelName?': type(ChannelNameSchema).and(type('unknown').describe('The name of the channel.')),
  'channelArn?': type(ChannelArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'retentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe('How long, in days, message data is kept for the channel.'),
  ),
}).configure({ ref: 'CreateChannelResponse' })

export type CreateChannelResponse = typeof CreateChannelResponseSchema.infer

export const ServiceManagedChannelS3StorageSchema = type({})
  .describe(
    "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
  )
  .configure({ ref: 'ServiceManagedChannelS3Storage' })

export type ServiceManagedChannelS3Storage = typeof ServiceManagedChannelS3StorageSchema.infer

export const BucketNameSchema = type('string')
  .and(/^[a-zA-Z0-9.\-_]*$/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'BucketName' })

export type BucketName = typeof BucketNameSchema.infer

export const S3KeyPrefixSchema = type('string')
  .and(/^[a-zA-Z0-9!_.*'()\/{}:-]*\/$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'S3KeyPrefix' })

export type S3KeyPrefix = typeof S3KeyPrefixSchema.infer

export const RoleArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'RoleArn' })

export type RoleArn = typeof RoleArnSchema.infer

export const CustomerManagedChannelS3StorageSchema = type({
  bucket: type(BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket in which channel data is stored.'),
  ),
  'keyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe(
      '(Optional) The prefix used to create the keys of the channel data objects. Each object in an S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/).',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
    ),
  ),
})
  .describe(
    "Used to store channel data in an S3 bucket that you manage. If customer-managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
  )
  .configure({ ref: 'CustomerManagedChannelS3Storage' })

export type CustomerManagedChannelS3Storage = typeof CustomerManagedChannelS3StorageSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  key: type(TagKeySchema).and(type('unknown').describe("The tag's key.")),
  value: type(TagValueSchema).and(type('unknown').describe("The tag's value.")),
})
  .describe('A set of key-value pairs that are used to manage the resource.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const ResourceAlreadyExistsExceptionSchema = type('unknown').configure({
  ref: 'ResourceAlreadyExistsException',
})

export type ResourceAlreadyExistsException = typeof ResourceAlreadyExistsExceptionSchema.infer

export const LimitExceededExceptionSchema = type('unknown').configure({
  ref: 'LimitExceededException',
})

export type LimitExceededException = typeof LimitExceededExceptionSchema.infer

export const DatasetNameSchema = type('string')
  .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DatasetName' })

export type DatasetName = typeof DatasetNameSchema.infer

export const DatasetArnSchema = type('string').configure({ ref: 'DatasetArn' })

export type DatasetArn = typeof DatasetArnSchema.infer

export const CreateDatasetResponseSchema = type({
  'datasetName?': type(DatasetNameSchema).and(type('unknown').describe('The name of the dataset.')),
  'datasetArn?': type(DatasetArnSchema).and(type('unknown').describe('The ARN of the dataset.')),
  'retentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe('How long, in days, dataset contents are kept for the dataset.'),
  ),
}).configure({ ref: 'CreateDatasetResponse' })

export type CreateDatasetResponse = typeof CreateDatasetResponseSchema.infer

export const DatasetActionNameSchema = type('string')
  .and(/^[a-zA-Z0-9_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DatasetActionName' })

export type DatasetActionName = typeof DatasetActionNameSchema.infer

export const SqlQuerySchema = type('string').configure({ ref: 'SqlQuery' })

export type SqlQuery = typeof SqlQuerySchema.infer

export const OffsetSecondsSchema = type('number.integer').configure({ ref: 'OffsetSeconds' })

export type OffsetSeconds = typeof OffsetSecondsSchema.infer

export const TimeExpressionSchema = type('string').configure({ ref: 'TimeExpression' })

export type TimeExpression = typeof TimeExpressionSchema.infer

export const DeltaTimeSchema = type({
  offsetSeconds: type(OffsetSecondsSchema).and(
    type('unknown').describe(
      'The number of seconds of estimated in-flight lag time of message data. When you create dataset contents using message data from a specified timeframe, some message data might still be in flight when processing begins, and so do not arrive in time to be processed. Use this field to make allowances for the in flight time of your message data, so that data not processed from a previous timeframe is included with the next timeframe. Otherwise, missed message data would be excluded from processing during the next timeframe too, because its timestamp places it within the previous timeframe.',
    ),
  ),
  timeExpression: type(TimeExpressionSchema).and(
    type('unknown').describe(
      'An expression by which the time of the message data might be determined. This can be the name of a timestamp field or a SQL expression that is used to derive the time the message data was generated.',
    ),
  ),
})
  .describe('Used to limit data to that which has arrived since the last execution of the action.')
  .configure({ ref: 'DeltaTime' })

export type DeltaTime = typeof DeltaTimeSchema.infer

export const QueryFilterSchema = type({
  'deltaTime?': type(DeltaTimeSchema).and(
    type('unknown').describe(
      'Used to limit data to that which has arrived since the last execution of the action.',
    ),
  ),
})
  .describe(
    'Information that is used to filter message data, to segregate it according to the timeframe in which it arrives.',
  )
  .configure({ ref: 'QueryFilter' })

export type QueryFilter = typeof QueryFilterSchema.infer

export const QueryFiltersSchema = type(type(QueryFilterSchema).array())
  .and(type('0 <= unknown[] <= 1'))
  .configure({ ref: 'QueryFilters' })

export type QueryFilters = typeof QueryFiltersSchema.infer

export const SqlQueryDatasetActionSchema = type({
  sqlQuery: type(SqlQuerySchema).and(type('unknown').describe('A SQL query string.')),
  'filters?': type(QueryFiltersSchema).and(
    type('unknown').describe('Prefilters applied to message data.'),
  ),
})
  .describe('The SQL query to modify the message.')
  .configure({ ref: 'SqlQueryDatasetAction' })

export type SqlQueryDatasetAction = typeof SqlQueryDatasetActionSchema.infer

export const ImageSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'Image' })

export type Image = typeof ImageSchema.infer

export const ComputeTypeSchema = type("'ACU_1' | 'ACU_2'").configure({ ref: 'ComputeType' })

export type ComputeType = typeof ComputeTypeSchema.infer

export const VolumeSizeInGBSchema = type('number.integer >= 1 & number.integer <= 50').configure({
  ref: 'VolumeSizeInGB',
})

export type VolumeSizeInGB = typeof VolumeSizeInGBSchema.infer

export const ResourceConfigurationSchema = type({
  computeType: type(ComputeTypeSchema).and(
    type('unknown').describe(
      'The type of the compute resource used to execute the <code>containerAction</code>. Possible values are: <code>ACU_1</code> (vCPU=4, memory=16 GiB) or <code>ACU_2</code> (vCPU=8, memory=32 GiB).',
    ),
  ),
  volumeSizeInGB: type(VolumeSizeInGBSchema).and(
    type('unknown').describe(
      'The size, in GB, of the persistent storage available to the resource instance used to execute the <code>containerAction</code> (min: 1, max: 50).',
    ),
  ),
})
  .describe('The configuration of the resource used to execute the <code>containerAction</code>.')
  .configure({ ref: 'ResourceConfiguration' })

export type ResourceConfiguration = typeof ResourceConfigurationSchema.infer

export const VariableNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'VariableName' })

export type VariableName = typeof VariableNameSchema.infer

export const StringValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'StringValue' })

export type StringValue = typeof StringValueSchema.infer

export const DoubleValueSchema = type('number').configure({ ref: 'DoubleValue' })

export type DoubleValue = typeof DoubleValueSchema.infer

export const DatasetContentVersionValueSchema = type({
  datasetName: type(DatasetNameSchema).and(
    type('unknown').describe(
      'The name of the dataset whose latest contents are used as input to the notebook or application.',
    ),
  ),
})
  .describe('The dataset whose latest contents are used as input to the notebook or application.')
  .configure({ ref: 'DatasetContentVersionValue' })

export type DatasetContentVersionValue = typeof DatasetContentVersionValueSchema.infer

export const OutputFileNameSchema = type('string')
  .and(/[\w\.-]{1,255}/)
  .configure({ ref: 'OutputFileName' })

export type OutputFileName = typeof OutputFileNameSchema.infer

export const OutputFileUriValueSchema = type({
  fileName: type(OutputFileNameSchema).and(
    type('unknown').describe(
      'The URI of the location where dataset contents are stored, usually the URI of a file in an S3 bucket.',
    ),
  ),
})
  .describe('The value of the variable as a structure that specifies an output file URI.')
  .configure({ ref: 'OutputFileUriValue' })

export type OutputFileUriValue = typeof OutputFileUriValueSchema.infer

export const VariableSchema = type({
  name: type(VariableNameSchema).and(type('unknown').describe('The name of the variable.')),
  'stringValue?': type(StringValueSchema).and(
    type('unknown').describe('The value of the variable as a string.'),
  ),
  'doubleValue?': type(DoubleValueSchema).and(
    type('unknown').describe('The value of the variable as a double (numeric).'),
  ),
  'datasetContentVersionValue?': type(DatasetContentVersionValueSchema).and(
    type('unknown').describe(
      'The value of the variable as a structure that specifies a dataset content version.',
    ),
  ),
  'outputFileUriValue?': type(OutputFileUriValueSchema).and(
    type('unknown').describe(
      'The value of the variable as a structure that specifies an output file URI.',
    ),
  ),
})
  .describe(
    'An instance of a variable to be passed to the <code>containerAction</code> execution. Each variable must have a name and a value given by one of <code>stringValue</code>, <code>datasetContentVersionValue</code>, or <code>outputFileUriValue</code>.',
  )
  .configure({ ref: 'Variable' })

export type Variable = typeof VariableSchema.infer

export const VariablesSchema = type(type(VariableSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'Variables' })

export type Variables = typeof VariablesSchema.infer

export const ContainerDatasetActionSchema = type({
  image: type(ImageSchema).and(
    type('unknown').describe(
      'The ARN of the Docker container stored in your account. The Docker container contains an application and required support libraries and is used to generate dataset contents.',
    ),
  ),
  executionRoleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that gives permission to the system to access required resources to run the <code>containerAction</code>. This includes, at minimum, permission to retrieve the dataset contents that are the input to the containerized application.',
    ),
  ),
  resourceConfiguration: type(ResourceConfigurationSchema).and(
    type('unknown').describe(
      'Configuration of the resource that executes the <code>containerAction</code>.',
    ),
  ),
  'variables?': type(VariablesSchema).and(
    type('unknown').describe(
      'The values of variables used in the context of the execution of the containerized application (basically, parameters passed to the application). Each variable must have a name and a value given by one of <code>stringValue</code>, <code>datasetContentVersionValue</code>, or <code>outputFileUriValue</code>.',
    ),
  ),
})
  .describe(
    'Information required to run the <code>containerAction</code> to produce dataset contents.',
  )
  .configure({ ref: 'ContainerDatasetAction' })

export type ContainerDatasetAction = typeof ContainerDatasetActionSchema.infer

export const DatasetActionSchema = type({
  'actionName?': type(DatasetActionNameSchema).and(
    type('unknown').describe(
      'The name of the dataset action by which dataset contents are automatically created.',
    ),
  ),
  'queryAction?': type(SqlQueryDatasetActionSchema).and(
    type('unknown').describe(
      'An <code>SqlQueryDatasetAction</code> object that uses an SQL query to automatically create dataset contents.',
    ),
  ),
  'containerAction?': type(ContainerDatasetActionSchema).and(
    type('unknown').describe(
      'Information that allows the system to run a containerized application to create the dataset contents. The application must be in a Docker container along with any required support libraries.',
    ),
  ),
})
  .describe(
    'A <code>DatasetAction</code> object that specifies how dataset contents are automatically created.',
  )
  .configure({ ref: 'DatasetAction' })

export type DatasetAction = typeof DatasetActionSchema.infer

export const ScheduleExpressionSchema = type('string').configure({ ref: 'ScheduleExpression' })

export type ScheduleExpression = typeof ScheduleExpressionSchema.infer

export const ScheduleSchema = type({
  'expression?': type(ScheduleExpressionSchema).and(
    type('unknown').describe(
      'The expression that defines when to trigger an update. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html">Schedule Expressions for Rules</a> in the <i>Amazon CloudWatch Events User Guide</i>.',
    ),
  ),
})
  .describe('The schedule for when to trigger an update.')
  .configure({ ref: 'Schedule' })

export type Schedule = typeof ScheduleSchema.infer

export const TriggeringDatasetSchema = type({
  name: type(DatasetNameSchema).and(
    type('unknown').describe(
      'The name of the dataset whose content generation triggers the new dataset content generation.',
    ),
  ),
})
  .describe(
    'Information about the dataset whose content generation triggers the new dataset content generation.',
  )
  .configure({ ref: 'TriggeringDataset' })

export type TriggeringDataset = typeof TriggeringDatasetSchema.infer

export const DatasetTriggerSchema = type({
  'schedule?': type(ScheduleSchema).and(
    type('unknown').describe('The Schedule when the trigger is initiated.'),
  ),
  'dataset?': type(TriggeringDatasetSchema).and(
    type('unknown').describe(
      "The dataset whose content creation triggers the creation of this dataset's contents.",
    ),
  ),
})
  .describe(
    'The <code>DatasetTrigger</code> that specifies when the dataset is automatically updated.',
  )
  .configure({ ref: 'DatasetTrigger' })

export type DatasetTrigger = typeof DatasetTriggerSchema.infer

export const EntryNameSchema = type('string').configure({ ref: 'EntryName' })

export type EntryName = typeof EntryNameSchema.infer

export const IotEventsInputNameSchema = type('string')
  .and(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'IotEventsInputName' })

export type IotEventsInputName = typeof IotEventsInputNameSchema.infer

export const IotEventsDestinationConfigurationSchema = type({
  inputName: type(IotEventsInputNameSchema).and(
    type('unknown').describe(
      'The name of the IoT Events input to which dataset contents are delivered.',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants IoT Analytics permission to deliver dataset contents to an IoT Events input.',
    ),
  ),
})
  .describe('Configuration information for delivery of dataset contents to IoT Events.')
  .configure({ ref: 'IotEventsDestinationConfiguration' })

export type IotEventsDestinationConfiguration = typeof IotEventsDestinationConfigurationSchema.infer

export const BucketKeyExpressionSchema = type('string')
  .and(/^[a-zA-Z0-9!_.*'()\/{}:-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'BucketKeyExpression' })

export type BucketKeyExpression = typeof BucketKeyExpressionSchema.infer

export const GlueTableNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
  .configure({ ref: 'GlueTableName' })

export type GlueTableName = typeof GlueTableNameSchema.infer

export const GlueDatabaseNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
  .configure({ ref: 'GlueDatabaseName' })

export type GlueDatabaseName = typeof GlueDatabaseNameSchema.infer

export const GlueConfigurationSchema = type({
  tableName: type(GlueTableNameSchema).and(
    type('unknown').describe(
      'The name of the table in your Glue Data Catalog that is used to perform the ETL operations. An Glue Data Catalog table contains partitioned data and descriptions of data sources and targets.',
    ),
  ),
  databaseName: type(GlueDatabaseNameSchema).and(
    type('unknown').describe(
      'The name of the database in your Glue Data Catalog in which the table is located. An Glue Data Catalog database contains metadata tables.',
    ),
  ),
})
  .describe(
    'Configuration information for coordination with Glue, a fully managed extract, transform and load (ETL) service.',
  )
  .configure({ ref: 'GlueConfiguration' })

export type GlueConfiguration = typeof GlueConfigurationSchema.infer

export const S3DestinationConfigurationSchema = type({
  bucket: type(BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket to which dataset contents are delivered.'),
  ),
  key: type(BucketKeyExpressionSchema).and(
    type('unknown').describe(
      "<p>The key of the dataset contents object in an S3 bucket. Each object has a key that is a unique identifier. Each object has exactly one key.</p> <p>You can create a unique key with the following options:</p> <ul> <li> <p>Use <code>!{iotanalytics:scheduleTime}</code> to insert the time of a scheduled SQL query run.</p> </li> <li> <p>Use <code>!{iotanalytics:versionId}</code> to insert a unique hash that identifies a dataset content.</p> </li> <li> <p>Use <code>!{iotanalytics:creationTime}</code> to insert the creation time of a dataset content.</p> </li> </ul> <p>The following example creates a unique key for a CSV file: <code>dataset/mydataset/!{iotanalytics:scheduleTime}/!{iotanalytics:versionId}.csv</code> </p> <note> <p>If you don't use <code>!{iotanalytics:versionId}</code> to specify the key, you might get duplicate keys. For example, you might have two dataset contents with the same <code>scheduleTime</code> but different <code>versionId</code>s. This means that one dataset content overwrites the other. </p> </note>",
    ),
  ),
  'glueConfiguration?': type(GlueConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for coordination with Glue, a fully managed extract, transform and load (ETL) service.',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 and Glue resources.',
    ),
  ),
})
  .describe(
    'Configuration information for delivery of dataset contents to Amazon Simple Storage Service (Amazon S3).',
  )
  .configure({ ref: 'S3DestinationConfiguration' })

export type S3DestinationConfiguration = typeof S3DestinationConfigurationSchema.infer

export const DatasetContentDeliveryDestinationSchema = type({
  'iotEventsDestinationConfiguration?': type(IotEventsDestinationConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for delivery of dataset contents to IoT Events.',
    ),
  ),
  's3DestinationConfiguration?': type(S3DestinationConfigurationSchema).and(
    type('unknown').describe(
      'Configuration information for delivery of dataset contents to Amazon S3.',
    ),
  ),
})
  .describe('The destination to which dataset contents are delivered.')
  .configure({ ref: 'DatasetContentDeliveryDestination' })

export type DatasetContentDeliveryDestination = typeof DatasetContentDeliveryDestinationSchema.infer

export const DatasetContentDeliveryRuleSchema = type({
  'entryName?': type(EntryNameSchema).and(
    type('unknown').describe('The name of the dataset content delivery rules entry.'),
  ),
  destination: type(DatasetContentDeliveryDestinationSchema).and(
    type('unknown').describe('The destination to which dataset contents are delivered.'),
  ),
})
  .describe('When dataset contents are created, they are delivered to destination specified here.')
  .configure({ ref: 'DatasetContentDeliveryRule' })

export type DatasetContentDeliveryRule = typeof DatasetContentDeliveryRuleSchema.infer

export const UnlimitedVersioningSchema = type('boolean').configure({ ref: 'UnlimitedVersioning' })

export type UnlimitedVersioning = typeof UnlimitedVersioningSchema.infer

export const MaxVersionsSchema = type('number.integer >= 1 & number.integer <= 1000').configure({
  ref: 'MaxVersions',
})

export type MaxVersions = typeof MaxVersionsSchema.infer

export const LateDataRuleNameSchema = type('string')
  .and(/^[a-zA-Z0-9_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'LateDataRuleName' })

export type LateDataRuleName = typeof LateDataRuleNameSchema.infer

export const SessionTimeoutInMinutesSchema = type(
  'number.integer >= 1 & number.integer <= 60',
).configure({ ref: 'SessionTimeoutInMinutes' })

export type SessionTimeoutInMinutes = typeof SessionTimeoutInMinutesSchema.infer

export const DeltaTimeSessionWindowConfigurationSchema = type({
  timeoutInMinutes: type(SessionTimeoutInMinutesSchema).and(
    type('unknown').describe(
      '<p>A time interval. You can use <code>timeoutInMinutes</code> so that IoT Analytics can batch up late data notifications that have been generated since the last execution. IoT Analytics sends one batch of notifications to Amazon CloudWatch Events at one time.</p> <p>For more information about how to write a timestamp expression, see <a href="https://prestodb.io/docs/0.172/functions/datetime.html">Date and Time Functions and Operators</a>, in the <i>Presto 0.172 Documentation</i>.</p>',
    ),
  ),
})
  .describe(
    '<p>A structure that contains the configuration information of a delta time session window.</p> <p> <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html"> <code>DeltaTime</code> </a> specifies a time interval. You can use <code>DeltaTime</code> to create dataset contents with data that has arrived in the data store since the last execution. For an example of <code>DeltaTime</code>, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/automate-create-dataset.html#automate-example6"> Creating a SQL dataset with a delta window (CLI)</a> in the <i>IoT Analytics User Guide</i>.</p>',
  )
  .configure({ ref: 'DeltaTimeSessionWindowConfiguration' })

export type DeltaTimeSessionWindowConfiguration =
  typeof DeltaTimeSessionWindowConfigurationSchema.infer

export const LateDataRuleConfigurationSchema = type({
  'deltaTimeSessionWindowConfiguration?': type(DeltaTimeSessionWindowConfigurationSchema).and(
    type('unknown').describe('The information needed to configure a delta time session window.'),
  ),
})
  .describe('The information needed to configure a delta time session window.')
  .configure({ ref: 'LateDataRuleConfiguration' })

export type LateDataRuleConfiguration = typeof LateDataRuleConfigurationSchema.infer

export const LateDataRuleSchema = type({
  'ruleName?': type(LateDataRuleNameSchema).and(
    type('unknown').describe('The name of the late data rule.'),
  ),
  ruleConfiguration: type(LateDataRuleConfigurationSchema).and(
    type('unknown').describe('The information needed to configure the late data rule.'),
  ),
})
  .describe('A structure that contains the name and configuration information of a late data rule.')
  .configure({ ref: 'LateDataRule' })

export type LateDataRule = typeof LateDataRuleSchema.infer

export const DatasetContentVersionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
  .configure({ ref: 'DatasetContentVersion' })

export type DatasetContentVersion = typeof DatasetContentVersionSchema.infer

export const CreateDatasetContentResponseSchema = type({
  'versionId?': type(DatasetContentVersionSchema).and(
    type('unknown').describe('The version ID of the dataset contents that are being created.'),
  ),
}).configure({ ref: 'CreateDatasetContentResponse' })

export type CreateDatasetContentResponse = typeof CreateDatasetContentResponseSchema.infer

export const DatastoreNameSchema = type('string')
  .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DatastoreName' })

export type DatastoreName = typeof DatastoreNameSchema.infer

export const DatastoreArnSchema = type('string').configure({ ref: 'DatastoreArn' })

export type DatastoreArn = typeof DatastoreArnSchema.infer

export const CreateDatastoreResponseSchema = type({
  'datastoreName?': type(DatastoreNameSchema).and(
    type('unknown').describe('The name of the data store.'),
  ),
  'datastoreArn?': type(DatastoreArnSchema).and(
    type('unknown').describe('The ARN of the data store.'),
  ),
  'retentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe('How long, in days, message data is kept for the data store.'),
  ),
}).configure({ ref: 'CreateDatastoreResponse' })

export type CreateDatastoreResponse = typeof CreateDatastoreResponseSchema.infer

export const ServiceManagedDatastoreS3StorageSchema = type({})
  .describe(
    "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
  )
  .configure({ ref: 'ServiceManagedDatastoreS3Storage' })

export type ServiceManagedDatastoreS3Storage = typeof ServiceManagedDatastoreS3StorageSchema.infer

export const CustomerManagedDatastoreS3StorageSchema = type({
  bucket: type(BucketNameSchema).and(
    type('unknown').describe('The name of the Amazon S3 bucket where your data is stored.'),
  ),
  'keyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe(
      '(Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/).',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
    ),
  ),
})
  .describe(
    "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
  )
  .configure({ ref: 'CustomerManagedDatastoreS3Storage' })

export type CustomerManagedDatastoreS3Storage = typeof CustomerManagedDatastoreS3StorageSchema.infer

export const IotSiteWiseCustomerManagedDatastoreS3StorageSchema = type({
  bucket: type(BucketNameSchema).and(
    type('unknown').describe(' The name of the Amazon S3 bucket where your data is stored. '),
  ),
  'keyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe(
      ' (Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). ',
    ),
  ),
})
  .describe(
    " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
  )
  .configure({ ref: 'IotSiteWiseCustomerManagedDatastoreS3Storage' })

export type IotSiteWiseCustomerManagedDatastoreS3Storage =
  typeof IotSiteWiseCustomerManagedDatastoreS3StorageSchema.infer

export const DatastoreIotSiteWiseMultiLayerStorageSchema = type({
  customerManagedS3Storage: type(IotSiteWiseCustomerManagedDatastoreS3StorageSchema).and(
    type('unknown').describe(
      ' Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. ',
    ),
  ),
})
  .describe(
    " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
  )
  .configure({ ref: 'DatastoreIotSiteWiseMultiLayerStorage' })

export type DatastoreIotSiteWiseMultiLayerStorage =
  typeof DatastoreIotSiteWiseMultiLayerStorageSchema.infer

export const JsonConfigurationSchema = type({})
  .describe('Contains the configuration information of the JSON format.')
  .configure({ ref: 'JsonConfiguration' })

export type JsonConfiguration = typeof JsonConfigurationSchema.infer

export const ColumnNameSchema = type('string')
  .and(/^[A-Za-z_]([A-Za-z0-9]*|[A-Za-z0-9][A-Za-z0-9_]*)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'ColumnName' })

export type ColumnName = typeof ColumnNameSchema.infer

export const ColumnDataTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'))
  .configure({ ref: 'ColumnDataType' })

export type ColumnDataType = typeof ColumnDataTypeSchema.infer

export const ColumnSchema = type({
  name: type(ColumnNameSchema).and(type('unknown').describe('The name of the column.')),
  type: type(ColumnDataTypeSchema).and(
    type('unknown').describe(
      'The type of data. For more information about the supported data types, see <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-common.html">Common data types</a> in the <i>Glue Developer Guide</i>.',
    ),
  ),
})
  .describe('Contains information about a column that stores your data.')
  .configure({ ref: 'Column' })

export type Column = typeof ColumnSchema.infer

export const ColumnsSchema = type(ColumnSchema).array().configure({ ref: 'Columns' })

export type Columns = typeof ColumnsSchema.infer

export const SchemaDefinitionSchema = type({
  'columns?': type(ColumnsSchema).and(
    type('unknown').describe(
      '<p>Specifies one or more columns that store your data.</p> <p>Each schema can have up to 100 columns. Each column can have up to 100 nested types.</p>',
    ),
  ),
})
  .describe('Information needed to define a schema.')
  .configure({ ref: 'SchemaDefinition' })

export type SchemaDefinition = typeof SchemaDefinitionSchema.infer

export const ParquetConfigurationSchema = type({
  'schemaDefinition?': type(SchemaDefinitionSchema).and(
    type('unknown').describe('Information needed to define a schema.'),
  ),
})
  .describe('Contains the configuration information of the Parquet format.')
  .configure({ ref: 'ParquetConfiguration' })

export type ParquetConfiguration = typeof ParquetConfigurationSchema.infer

export const PartitionAttributeNameSchema = type('string')
  .and(/^[a-zA-Z0-9_]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'PartitionAttributeName' })

export type PartitionAttributeName = typeof PartitionAttributeNameSchema.infer

export const PartitionSchema = type({
  attributeName: type(PartitionAttributeNameSchema).and(
    type('unknown').describe(' The name of the attribute that defines a partition dimension. '),
  ),
})
  .describe(' A partition dimension defined by an attribute. ')
  .configure({ ref: 'Partition' })

export type Partition = typeof PartitionSchema.infer

export const TimestampFormatSchema = type('string')
  .and(/^[a-zA-Z0-9\s\[\]_,.'\/:-]*$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
  .configure({ ref: 'TimestampFormat' })

export type TimestampFormat = typeof TimestampFormatSchema.infer

export const TimestampPartitionSchema = type({
  attributeName: type(PartitionAttributeNameSchema).and(
    type('unknown').describe(' The attribute name of the partition defined by a timestamp. '),
  ),
  'timestampFormat?': type(TimestampFormatSchema).and(
    type('unknown').describe(
      ' The timestamp format of a partition defined by a timestamp. The default format is seconds since epoch (January 1, 1970 at midnight UTC time). ',
    ),
  ),
})
  .describe(' A partition dimension defined by a timestamp attribute. ')
  .configure({ ref: 'TimestampPartition' })

export type TimestampPartition = typeof TimestampPartitionSchema.infer

export const DatastorePartitionSchema = type({
  'attributePartition?': type(PartitionSchema).and(
    type('unknown').describe(' A partition dimension defined by an <code>attributeName</code>. '),
  ),
  'timestampPartition?': type(TimestampPartitionSchema).and(
    type('unknown').describe(' A partition dimension defined by a timestamp attribute. '),
  ),
})
  .describe(
    ' A single dimension to partition a data store. The dimension must be an <code>AttributePartition</code> or a <code>TimestampPartition</code>. ',
  )
  .configure({ ref: 'DatastorePartition' })

export type DatastorePartition = typeof DatastorePartitionSchema.infer

export const PartitionsSchema = type(type(DatastorePartitionSchema).array())
  .and(type('0 <= unknown[] <= 25'))
  .configure({ ref: 'Partitions' })

export type Partitions = typeof PartitionsSchema.infer

export const PipelineNameSchema = type('string')
  .and(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'PipelineName' })

export type PipelineName = typeof PipelineNameSchema.infer

export const PipelineArnSchema = type('string').configure({ ref: 'PipelineArn' })

export type PipelineArn = typeof PipelineArnSchema.infer

export const CreatePipelineResponseSchema = type({
  'pipelineName?': type(PipelineNameSchema).and(
    type('unknown').describe('The name of the pipeline.'),
  ),
  'pipelineArn?': type(PipelineArnSchema).and(type('unknown').describe('The ARN of the pipeline.')),
}).configure({ ref: 'CreatePipelineResponse' })

export type CreatePipelineResponse = typeof CreatePipelineResponseSchema.infer

export const ActivityNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'ActivityName' })

export type ActivityName = typeof ActivityNameSchema.infer

export const ChannelActivitySchema = type({
  name: type(ActivityNameSchema).and(type('unknown').describe('The name of the channel activity.')),
  channelName: type(ChannelNameSchema).and(
    type('unknown').describe('The name of the channel from which the messages are processed.'),
  ),
  'next?': type(ActivityNameSchema).and(
    type('unknown').describe('The next activity in the pipeline.'),
  ),
})
  .describe('The activity that determines the source of the messages to be processed.')
  .configure({ ref: 'ChannelActivity' })

export type ChannelActivity = typeof ChannelActivitySchema.infer

export const LambdaNameSchema = type('string')
  .and(/^[a-zA-Z0-9_-]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'LambdaName' })

export type LambdaName = typeof LambdaNameSchema.infer

export const ActivityBatchSizeSchema = type(
  'number.integer >= 1 & number.integer <= 1000',
).configure({ ref: 'ActivityBatchSize' })

export type ActivityBatchSize = typeof ActivityBatchSizeSchema.infer

export const LambdaActivitySchema = type({
  name: type(ActivityNameSchema).and(type('unknown').describe('The name of the lambda activity.')),
  lambdaName: type(LambdaNameSchema).and(
    type('unknown').describe('The name of the Lambda function that is run on the message.'),
  ),
  batchSize: type(ActivityBatchSizeSchema).and(
    type('unknown').describe(
      '<p>The number of messages passed to the Lambda function for processing.</p> <p>The Lambda function must be able to process all of these messages within five minutes, which is the maximum timeout duration for Lambda functions.</p>',
    ),
  ),
  'next?': type(ActivityNameSchema).and(
    type('unknown').describe('The next activity in the pipeline.'),
  ),
})
  .describe('An activity that runs a Lambda function to modify the message.')
  .configure({ ref: 'LambdaActivity' })

export type LambdaActivity = typeof LambdaActivitySchema.infer

export const DatastoreActivitySchema = type({
  name: type(ActivityNameSchema).and(
    type('unknown').describe('The name of the datastore activity.'),
  ),
  datastoreName: type(DatastoreNameSchema).and(
    type('unknown').describe('The name of the data store where processed messages are stored.'),
  ),
})
  .describe('The datastore activity that specifies where to store the processed data.')
  .configure({ ref: 'DatastoreActivity' })

export type DatastoreActivity = typeof DatastoreActivitySchema.infer

export const AttributeNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'AttributeName' })

export type AttributeName = typeof AttributeNameSchema.infer

export const AttributeNameMappingSchema = type({ '[string]': AttributeNameSchema }).configure({
  ref: 'AttributeNameMapping',
})

export type AttributeNameMapping = typeof AttributeNameMappingSchema.infer

export const AddAttributesActivitySchema = type({
  name: type(ActivityNameSchema).and(
    type('unknown').describe('The name of the addAttributes activity.'),
  ),
  attributes: type(AttributeNameMappingSchema).and(
    type('unknown').describe(
      '<p>A list of 1-50 <code>AttributeNameMapping</code> objects that map an existing attribute to a new attribute.</p> <note> <p>The existing attributes remain in the message, so if you want to remove the originals, use <code>RemoveAttributeActivity</code>.</p> </note>',
    ),
  ),
  'next?': type(ActivityNameSchema).and(
    type('unknown').describe('The next activity in the pipeline.'),
  ),
})
  .describe('An activity that adds other attributes based on existing attributes in the message.')
  .configure({ ref: 'AddAttributesActivity' })

export type AddAttributesActivity = typeof AddAttributesActivitySchema.infer

export const AttributeNamesSchema = type(type(AttributeNameSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'AttributeNames' })

export type AttributeNames = typeof AttributeNamesSchema.infer

export const RemoveAttributesActivitySchema = type({
  name: type(ActivityNameSchema).and(
    type('unknown').describe('The name of the <code>removeAttributes</code> activity.'),
  ),
  attributes: type(AttributeNamesSchema).and(
    type('unknown').describe('A list of 1-50 attributes to remove from the message.'),
  ),
  'next?': type(ActivityNameSchema).and(
    type('unknown').describe('The next activity in the pipeline.'),
  ),
})
  .describe('An activity that removes attributes from a message.')
  .configure({ ref: 'RemoveAttributesActivity' })

export type RemoveAttributesActivity = typeof RemoveAttributesActivitySchema.infer

export const SelectAttributesActivitySchema = type({
  name: type(ActivityNameSchema).and(
    type('unknown').describe('The name of the <code>selectAttributes</code> activity.'),
  ),
  attributes: type(AttributeNamesSchema).and(
    type('unknown').describe('A list of the attributes to select from the message.'),
  ),
  'next?': type(ActivityNameSchema).and(
    type('unknown').describe('The next activity in the pipeline.'),
  ),
})
  .describe(
    'Used to create a new message using only the specified attributes from the original message.',
  )
  .configure({ ref: 'SelectAttributesActivity' })

export type SelectAttributesActivity = typeof SelectAttributesActivitySchema.infer

export const FilterExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'FilterExpression' })

export type FilterExpression = typeof FilterExpressionSchema.infer

export const FilterActivitySchema = type({
  name: type(ActivityNameSchema).and(type('unknown').describe('The name of the filter activity.')),
  filter: type(FilterExpressionSchema).and(
    type('unknown').describe(
      'An expression that looks like a SQL WHERE clause that must return a Boolean value. Messages that satisfy the condition are passed to the next activity. ',
    ),
  ),
  'next?': type(ActivityNameSchema).and(
    type('unknown').describe('The next activity in the pipeline.'),
  ),
})
  .describe('An activity that filters a message based on its attributes.')
  .configure({ ref: 'FilterActivity' })

export type FilterActivity = typeof FilterActivitySchema.infer

export const MathExpressionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'MathExpression' })

export type MathExpression = typeof MathExpressionSchema.infer

export const MathActivitySchema = type({
  name: type(ActivityNameSchema).and(type('unknown').describe('The name of the math activity.')),
  attribute: type(AttributeNameSchema).and(
    type('unknown').describe(
      'The name of the attribute that contains the result of the math operation.',
    ),
  ),
  math: type(MathExpressionSchema).and(
    type('unknown').describe(
      'An expression that uses one or more existing attributes and must return an integer value.',
    ),
  ),
  'next?': type(ActivityNameSchema).and(
    type('unknown').describe('The next activity in the pipeline.'),
  ),
})
  .describe("An activity that computes an arithmetic expression using the message's attributes.")
  .configure({ ref: 'MathActivity' })

export type MathActivity = typeof MathActivitySchema.infer

export const DeviceRegistryEnrichActivitySchema = type({
  name: type(ActivityNameSchema).and(
    type('unknown').describe('The name of the <code>deviceRegistryEnrich</code> activity.'),
  ),
  attribute: type(AttributeNameSchema).and(
    type('unknown').describe('The name of the attribute that is added to the message.'),
  ),
  thingName: type(AttributeNameSchema).and(
    type('unknown').describe(
      'The name of the IoT device whose registry information is added to the message.',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      "The ARN of the role that allows access to the device's registry information.",
    ),
  ),
  'next?': type(ActivityNameSchema).and(
    type('unknown').describe('The next activity in the pipeline.'),
  ),
})
  .describe('An activity that adds data from the IoT device registry to your message.')
  .configure({ ref: 'DeviceRegistryEnrichActivity' })

export type DeviceRegistryEnrichActivity = typeof DeviceRegistryEnrichActivitySchema.infer

export const DeviceShadowEnrichActivitySchema = type({
  name: type(ActivityNameSchema).and(
    type('unknown').describe('The name of the <code>deviceShadowEnrich</code> activity.'),
  ),
  attribute: type(AttributeNameSchema).and(
    type('unknown').describe('The name of the attribute that is added to the message.'),
  ),
  thingName: type(AttributeNameSchema).and(
    type('unknown').describe(
      'The name of the IoT device whose shadow information is added to the message.',
    ),
  ),
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe("The ARN of the role that allows access to the device's shadow."),
  ),
  'next?': type(ActivityNameSchema).and(
    type('unknown').describe('The next activity in the pipeline.'),
  ),
})
  .describe('An activity that adds information from the IoT Device Shadow service to a message.')
  .configure({ ref: 'DeviceShadowEnrichActivity' })

export type DeviceShadowEnrichActivity = typeof DeviceShadowEnrichActivitySchema.infer

export const PipelineActivitySchema = type({
  'channel?': type(ChannelActivitySchema).and(
    type('unknown').describe('Determines the source of the messages to be processed.'),
  ),
  'lambda?': type(LambdaActivitySchema).and(
    type('unknown').describe('Runs a Lambda function to modify the message.'),
  ),
  'datastore?': type(DatastoreActivitySchema).and(
    type('unknown').describe('Specifies where to store the processed message data.'),
  ),
  'addAttributes?': type(AddAttributesActivitySchema).and(
    type('unknown').describe('Adds other attributes based on existing attributes in the message.'),
  ),
  'removeAttributes?': type(RemoveAttributesActivitySchema).and(
    type('unknown').describe('Removes attributes from a message.'),
  ),
  'selectAttributes?': type(SelectAttributesActivitySchema).and(
    type('unknown').describe(
      'Used to create a new message using only the specified attributes from the original message. ',
    ),
  ),
  'filter?': type(FilterActivitySchema).and(
    type('unknown').describe('Filters a message based on its attributes.'),
  ),
  'math?': type(MathActivitySchema).and(
    type('unknown').describe(
      "Computes an arithmetic expression using the message's attributes and adds it to the message.",
    ),
  ),
  'deviceRegistryEnrich?': type(DeviceRegistryEnrichActivitySchema).and(
    type('unknown').describe('Adds data from the IoT device registry to your message.'),
  ),
  'deviceShadowEnrich?': type(DeviceShadowEnrichActivitySchema).and(
    type('unknown').describe('Adds information from the IoT Device Shadow service to a message.'),
  ),
})
  .describe('An activity that performs a transformation on a message.')
  .configure({ ref: 'PipelineActivity' })

export type PipelineActivity = typeof PipelineActivitySchema.infer

export const ChannelStorageSchema = type({
  'serviceManagedS3?': type(ServiceManagedChannelS3StorageSchema).and(
    type('unknown').describe(
      "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
    ),
  ),
  'customerManagedS3?': type(CustomerManagedChannelS3StorageSchema).and(
    type('unknown').describe(
      "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
    ),
  ),
})
  .describe(
    "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
  )
  .configure({ ref: 'ChannelStorage' })

export type ChannelStorage = typeof ChannelStorageSchema.infer

export const ChannelStatusSchema = type("'CREATING' | 'ACTIVE' | 'DELETING'").configure({
  ref: 'ChannelStatus',
})

export type ChannelStatus = typeof ChannelStatusSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const ChannelSchema = type({
  'name?': type(ChannelNameSchema).and(type('unknown').describe('The name of the channel.')),
  'storage?': type(ChannelStorageSchema).and(
    type('unknown').describe(
      "Where channel data is stored. You can choose one of <code>serviceManagedS3</code> or <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. You can't change this storage option after the channel is created.",
    ),
  ),
  'arn?': type(ChannelArnSchema).and(type('unknown').describe('The ARN of the channel.')),
  'status?': type(ChannelStatusSchema).and(type('unknown').describe('The status of the channel.')),
  'retentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe('How long, in days, message data is kept for the channel.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the channel was created.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('When the channel was last updated.'),
  ),
  'lastMessageArrivalTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time when a new message arrived in the channel.</p> <p>IoT Analytics updates this value at most once per minute for one channel. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
    ),
  ),
})
  .describe(
    'A collection of data from an MQTT topic. Channels archive the raw, unprocessed messages before publishing the data to a pipeline.',
  )
  .configure({ ref: 'Channel' })

export type Channel = typeof ChannelSchema.infer

export const SizeInBytesSchema = type('number').configure({ ref: 'SizeInBytes' })

export type SizeInBytes = typeof SizeInBytesSchema.infer

export const EstimatedResourceSizeSchema = type({
  'estimatedSizeInBytes?': type(SizeInBytesSchema).and(
    type('unknown').describe('The estimated size of the resource, in bytes.'),
  ),
  'estimatedOn?': type(TimestampSchema).and(
    type('unknown').describe('The time when the estimate of the size of the resource was made.'),
  ),
})
  .describe('The estimated size of the resource.')
  .configure({ ref: 'EstimatedResourceSize' })

export type EstimatedResourceSize = typeof EstimatedResourceSizeSchema.infer

export const ChannelStatisticsSchema = type({
  'size?': type(EstimatedResourceSizeSchema).and(
    type('unknown').describe('The estimated size of the channel.'),
  ),
})
  .describe('Statistics information about the channel.')
  .configure({ ref: 'ChannelStatistics' })

export type ChannelStatistics = typeof ChannelStatisticsSchema.infer

export const DescribeChannelResponseSchema = type({
  'channel?': type(ChannelSchema).and(
    type('unknown').describe('An object that contains information about the channel.'),
  ),
  'statistics?': type(ChannelStatisticsSchema).and(
    type('unknown').describe(
      'Statistics about the channel. Included if the <code>includeStatistics</code> parameter is set to <code>true</code> in the request.',
    ),
  ),
}).configure({ ref: 'DescribeChannelResponse' })

export type DescribeChannelResponse = typeof DescribeChannelResponseSchema.infer

export const DatasetActionsSchema = type(type(DatasetActionSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'DatasetActions' })

export type DatasetActions = typeof DatasetActionsSchema.infer

export const DatasetTriggersSchema = type(type(DatasetTriggerSchema).array())
  .and(type('0 <= unknown[] <= 5'))
  .configure({ ref: 'DatasetTriggers' })

export type DatasetTriggers = typeof DatasetTriggersSchema.infer

export const DatasetContentDeliveryRulesSchema = type(
  type(DatasetContentDeliveryRuleSchema).array(),
)
  .and(type('0 <= unknown[] <= 20'))
  .configure({ ref: 'DatasetContentDeliveryRules' })

export type DatasetContentDeliveryRules = typeof DatasetContentDeliveryRulesSchema.infer

export const DatasetStatusSchema = type("'CREATING' | 'ACTIVE' | 'DELETING'").configure({
  ref: 'DatasetStatus',
})

export type DatasetStatus = typeof DatasetStatusSchema.infer

export const VersioningConfigurationSchema = type({
  'unlimited?': type(UnlimitedVersioningSchema).and(
    type('unknown').describe('If true, unlimited versions of dataset contents are kept.'),
  ),
  'maxVersions?': type(MaxVersionsSchema).and(
    type('unknown').describe(
      'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
    ),
  ),
})
  .describe('Information about the versioning of dataset contents.')
  .configure({ ref: 'VersioningConfiguration' })

export type VersioningConfiguration = typeof VersioningConfigurationSchema.infer

export const LateDataRulesSchema = type(type(LateDataRuleSchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'LateDataRules' })

export type LateDataRules = typeof LateDataRulesSchema.infer

export const DatasetSchema = type({
  'name?': type(DatasetNameSchema).and(type('unknown').describe('The name of the dataset.')),
  'arn?': type(DatasetArnSchema).and(type('unknown').describe('The ARN of the dataset.')),
  'actions?': type(DatasetActionsSchema).and(
    type('unknown').describe(
      'The <code>DatasetAction</code> objects that automatically create the dataset contents.',
    ),
  ),
  'triggers?': type(DatasetTriggersSchema).and(
    type('unknown').describe(
      'The <code>DatasetTrigger</code> objects that specify when the dataset is automatically updated.',
    ),
  ),
  'contentDeliveryRules?': type(DatasetContentDeliveryRulesSchema).and(
    type('unknown').describe(
      'When dataset contents are created they are delivered to destinations specified here.',
    ),
  ),
  'status?': type(DatasetStatusSchema).and(type('unknown').describe('The status of the dataset.')),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the dataset was created.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time the dataset was updated.'),
  ),
  'retentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe('Optional. How long, in days, message data is kept for the dataset.'),
  ),
  'versioningConfiguration?': type(VersioningConfigurationSchema).and(
    type('unknown').describe(
      'Optional. How many versions of dataset contents are kept. If not specified or set to null, only the latest version plus the latest succeeded version (if they are different) are kept for the time period specified by the <code>retentionPeriod</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions"> Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
    ),
  ),
  'lateDataRules?': type(LateDataRulesSchema).and(
    type('unknown').describe(
      'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
    ),
  ),
})
  .describe('Information about a dataset.')
  .configure({ ref: 'Dataset' })

export type Dataset = typeof DatasetSchema.infer

export const DescribeDatasetResponseSchema = type({
  'dataset?': type(DatasetSchema).and(
    type('unknown').describe('An object that contains information about the dataset.'),
  ),
}).configure({ ref: 'DescribeDatasetResponse' })

export type DescribeDatasetResponse = typeof DescribeDatasetResponseSchema.infer

export const DatastoreStorageSchema = type({
  'serviceManagedS3?': type(ServiceManagedDatastoreS3StorageSchema).and(
    type('unknown').describe(
      "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
    ),
  ),
  'customerManagedS3?': type(CustomerManagedDatastoreS3StorageSchema).and(
    type('unknown').describe(
      "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
    ),
  ),
  'iotSiteWiseMultiLayerStorage?': type(DatastoreIotSiteWiseMultiLayerStorageSchema).and(
    type('unknown').describe(
      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
    ),
  ),
})
  .describe(
    "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
  )
  .configure({ ref: 'DatastoreStorage' })

export type DatastoreStorage = typeof DatastoreStorageSchema.infer

export const DatastoreStatusSchema = type("'CREATING' | 'ACTIVE' | 'DELETING'").configure({
  ref: 'DatastoreStatus',
})

export type DatastoreStatus = typeof DatastoreStatusSchema.infer

export const FileFormatConfigurationSchema = type({
  'jsonConfiguration?': type(JsonConfigurationSchema).and(
    type('unknown').describe('Contains the configuration information of the JSON format.'),
  ),
  'parquetConfiguration?': type(ParquetConfigurationSchema).and(
    type('unknown').describe('Contains the configuration information of the Parquet format.'),
  ),
})
  .describe(
    '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
  )
  .configure({ ref: 'FileFormatConfiguration' })

export type FileFormatConfiguration = typeof FileFormatConfigurationSchema.infer

export const DatastorePartitionsSchema = type({
  'partitions?': type(PartitionsSchema).and(
    type('unknown').describe(' A list of partition dimensions in a data store. '),
  ),
})
  .describe(' Contains information about the partition dimensions in a data store. ')
  .configure({ ref: 'DatastorePartitions' })

export type DatastorePartitions = typeof DatastorePartitionsSchema.infer

export const DatastoreSchema = type({
  'name?': type(DatastoreNameSchema).and(type('unknown').describe('The name of the data store.')),
  'storage?': type(DatastoreStorageSchema).and(
    type('unknown').describe(
      "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
    ),
  ),
  'arn?': type(DatastoreArnSchema).and(type('unknown').describe('The ARN of the data store.')),
  'status?': type(DatastoreStatusSchema).and(
    type('unknown').describe(
      '<p>The status of a data store:</p> <dl> <dt>CREATING</dt> <dd> <p>The data store is being created.</p> </dd> <dt>ACTIVE</dt> <dd> <p>The data store has been created and can be used.</p> </dd> <dt>DELETING</dt> <dd> <p>The data store is being deleted.</p> </dd> </dl>',
    ),
  ),
  'retentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe(
      'How long, in days, message data is kept for the data store. When <code>customerManagedS3</code> storage is selected, this parameter is ignored.',
    ),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the data store was created.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time the data store was updated.'),
  ),
  'lastMessageArrivalTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time when a new message arrived in the data store.</p> <p>IoT Analytics updates this value at most once per minute for Amazon Simple Storage Service one data store. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
    ),
  ),
  'fileFormatConfiguration?': type(FileFormatConfigurationSchema).and(
    type('unknown').describe(
      '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
    ),
  ),
  'datastorePartitions?': type(DatastorePartitionsSchema).and(
    type('unknown').describe(
      ' Contains information about the partition dimensions in a data store. ',
    ),
  ),
})
  .describe('Information about a data store.')
  .configure({ ref: 'Datastore' })

export type Datastore = typeof DatastoreSchema.infer

export const DatastoreStatisticsSchema = type({
  'size?': type(EstimatedResourceSizeSchema).and(
    type('unknown').describe('The estimated size of the data store.'),
  ),
})
  .describe('Statistical information about the data store.')
  .configure({ ref: 'DatastoreStatistics' })

export type DatastoreStatistics = typeof DatastoreStatisticsSchema.infer

export const DescribeDatastoreResponseSchema = type({
  'datastore?': type(DatastoreSchema).and(
    type('unknown').describe('Information about the data store.'),
  ),
  'statistics?': type(DatastoreStatisticsSchema).and(
    type('unknown').describe(
      'Additional statistical information about the data store. Included if the <code>includeStatistics</code> parameter is set to <code>true</code> in the request.',
    ),
  ),
}).configure({ ref: 'DescribeDatastoreResponse' })

export type DescribeDatastoreResponse = typeof DescribeDatastoreResponseSchema.infer

export const LoggingLevelSchema = type("'ERROR'").configure({ ref: 'LoggingLevel' })

export type LoggingLevel = typeof LoggingLevelSchema.infer

export const LoggingEnabledSchema = type('boolean').configure({ ref: 'LoggingEnabled' })

export type LoggingEnabled = typeof LoggingEnabledSchema.infer

export const LoggingOptionsSchema = type({
  roleArn: type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants permission to IoT Analytics to perform logging.',
    ),
  ),
  level: type(LoggingLevelSchema).and(
    type('unknown').describe('The logging level. Currently, only ERROR is supported.'),
  ),
  enabled: type(LoggingEnabledSchema).and(
    type('unknown').describe('If true, logging is enabled for IoT Analytics.'),
  ),
})
  .describe('Information about logging options.')
  .configure({ ref: 'LoggingOptions' })

export type LoggingOptions = typeof LoggingOptionsSchema.infer

export const DescribeLoggingOptionsResponseSchema = type({
  'loggingOptions?': type(LoggingOptionsSchema).and(
    type('unknown').describe('The current settings of the IoT Analytics logging options.'),
  ),
}).configure({ ref: 'DescribeLoggingOptionsResponse' })

export type DescribeLoggingOptionsResponse = typeof DescribeLoggingOptionsResponseSchema.infer

export const PipelineActivitiesSchema = type(type(PipelineActivitySchema).array())
  .and(type('1 <= unknown[] <= 25'))
  .configure({ ref: 'PipelineActivities' })

export type PipelineActivities = typeof PipelineActivitiesSchema.infer

export const ReprocessingIdSchema = type('string').configure({ ref: 'ReprocessingId' })

export type ReprocessingId = typeof ReprocessingIdSchema.infer

export const ReprocessingStatusSchema = type(
  "'RUNNING' | 'SUCCEEDED' | 'CANCELLED' | 'FAILED'",
).configure({ ref: 'ReprocessingStatus' })

export type ReprocessingStatus = typeof ReprocessingStatusSchema.infer

export const ReprocessingSummarySchema = type({
  'id?': type(ReprocessingIdSchema).and(
    type('unknown').describe(
      'The <code>reprocessingId</code> returned by <code>StartPipelineReprocessing</code>.',
    ),
  ),
  'status?': type(ReprocessingStatusSchema).and(
    type('unknown').describe('The status of the pipeline reprocessing.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the pipeline reprocessing was created.'),
  ),
})
  .describe('Information about pipeline reprocessing.')
  .configure({ ref: 'ReprocessingSummary' })

export type ReprocessingSummary = typeof ReprocessingSummarySchema.infer

export const ReprocessingSummariesSchema = type(ReprocessingSummarySchema)
  .array()
  .configure({ ref: 'ReprocessingSummaries' })

export type ReprocessingSummaries = typeof ReprocessingSummariesSchema.infer

export const PipelineSchema = type({
  'name?': type(PipelineNameSchema).and(type('unknown').describe('The name of the pipeline.')),
  'arn?': type(PipelineArnSchema).and(type('unknown').describe('The ARN of the pipeline.')),
  'activities?': type(PipelineActivitiesSchema).and(
    type('unknown').describe('The activities that perform transformations on the messages.'),
  ),
  'reprocessingSummaries?': type(ReprocessingSummariesSchema).and(
    type('unknown').describe('A summary of information about the pipeline reprocessing.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the pipeline was created.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time the pipeline was updated.'),
  ),
})
  .describe('Contains information about a pipeline.')
  .configure({ ref: 'Pipeline' })

export type Pipeline = typeof PipelineSchema.infer

export const DescribePipelineResponseSchema = type({
  'pipeline?': type(PipelineSchema).and(
    type('unknown').describe(
      'A <code>Pipeline</code> object that contains information about the pipeline.',
    ),
  ),
}).configure({ ref: 'DescribePipelineResponse' })

export type DescribePipelineResponse = typeof DescribePipelineResponseSchema.infer

export const PresignedURISchema = type('string').configure({ ref: 'PresignedURI' })

export type PresignedURI = typeof PresignedURISchema.infer

export const DatasetEntrySchema = type({
  'entryName?': type(EntryNameSchema).and(
    type('unknown').describe('The name of the dataset item.'),
  ),
  'dataURI?': type(PresignedURISchema).and(
    type('unknown').describe('The presigned URI of the dataset item.'),
  ),
})
  .describe('The reference to a dataset entry.')
  .configure({ ref: 'DatasetEntry' })

export type DatasetEntry = typeof DatasetEntrySchema.infer

export const DatasetEntriesSchema = type(DatasetEntrySchema)
  .array()
  .configure({ ref: 'DatasetEntries' })

export type DatasetEntries = typeof DatasetEntriesSchema.infer

export const DatasetContentStateSchema = type("'CREATING' | 'SUCCEEDED' | 'FAILED'").configure({
  ref: 'DatasetContentState',
})

export type DatasetContentState = typeof DatasetContentStateSchema.infer

export const ReasonSchema = type('string').configure({ ref: 'Reason' })

export type Reason = typeof ReasonSchema.infer

export const DatasetContentStatusSchema = type({
  'state?': type(DatasetContentStateSchema).and(
    type('unknown').describe(
      'The state of the dataset contents. Can be one of READY, CREATING, SUCCEEDED, or FAILED.',
    ),
  ),
  'reason?': type(ReasonSchema).and(
    type('unknown').describe('The reason the dataset contents are in this state.'),
  ),
})
  .describe('The state of the dataset contents and the reason they are in this state.')
  .configure({ ref: 'DatasetContentStatus' })

export type DatasetContentStatus = typeof DatasetContentStatusSchema.infer

export const GetDatasetContentResponseSchema = type({
  'entries?': type(DatasetEntriesSchema).and(
    type('unknown').describe('A list of <code>DatasetEntry</code> objects.'),
  ),
  'timestamp?': type(TimestampSchema).and(
    type('unknown').describe('The time when the request was made.'),
  ),
  'status?': type(DatasetContentStatusSchema).and(
    type('unknown').describe('The status of the dataset content.'),
  ),
}).configure({ ref: 'GetDatasetContentResponse' })

export type GetDatasetContentResponse = typeof GetDatasetContentResponseSchema.infer

export const ServiceManagedChannelS3StorageSummarySchema = type({})
  .describe('Used to store channel data in an S3 bucket managed by IoT Analytics.')
  .configure({ ref: 'ServiceManagedChannelS3StorageSummary' })

export type ServiceManagedChannelS3StorageSummary =
  typeof ServiceManagedChannelS3StorageSummarySchema.infer

export const CustomerManagedChannelS3StorageSummarySchema = type({
  'bucket?': type(BucketNameSchema).and(
    type('unknown').describe('The name of the S3 bucket in which channel data is stored.'),
  ),
  'keyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe(
      '(Optional) The prefix used to create the keys of the channel data objects. Each object in an S3 bucket has a key that is its unique identifier within the bucket (each object in a bucket has exactly one key). The prefix must end with a forward slash (/).',
    ),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
    ),
  ),
})
  .describe('Used to store channel data in an S3 bucket that you manage.')
  .configure({ ref: 'CustomerManagedChannelS3StorageSummary' })

export type CustomerManagedChannelS3StorageSummary =
  typeof CustomerManagedChannelS3StorageSummarySchema.infer

export const ChannelStorageSummarySchema = type({
  'serviceManagedS3?': type(ServiceManagedChannelS3StorageSummarySchema).and(
    type('unknown').describe(
      'Used to store channel data in an S3 bucket managed by IoT Analytics.',
    ),
  ),
  'customerManagedS3?': type(CustomerManagedChannelS3StorageSummarySchema).and(
    type('unknown').describe('Used to store channel data in an S3 bucket that you manage.'),
  ),
})
  .describe('Where channel data is stored.')
  .configure({ ref: 'ChannelStorageSummary' })

export type ChannelStorageSummary = typeof ChannelStorageSummarySchema.infer

export const ChannelSummarySchema = type({
  'channelName?': type(ChannelNameSchema).and(type('unknown').describe('The name of the channel.')),
  'channelStorage?': type(ChannelStorageSummarySchema).and(
    type('unknown').describe('Where channel data is stored.'),
  ),
  'status?': type(ChannelStatusSchema).and(type('unknown').describe('The status of the channel.')),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the channel was created.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time the channel was updated.'),
  ),
  'lastMessageArrivalTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time when a new message arrived in the channel.</p> <p>IoT Analytics updates this value at most once per minute for one channel. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
    ),
  ),
})
  .describe('A summary of information about a channel.')
  .configure({ ref: 'ChannelSummary' })

export type ChannelSummary = typeof ChannelSummarySchema.infer

export const ChannelSummariesSchema = type(ChannelSummarySchema)
  .array()
  .configure({ ref: 'ChannelSummaries' })

export type ChannelSummaries = typeof ChannelSummariesSchema.infer

export const NextTokenSchema = type('string').configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const ListChannelsResponseSchema = type({
  'channelSummaries?': type(ChannelSummariesSchema).and(
    type('unknown').describe('A list of <code>ChannelSummary</code> objects.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListChannelsResponse' })

export type ListChannelsResponse = typeof ListChannelsResponseSchema.infer

export const DatasetContentSummarySchema = type({
  'version?': type(DatasetContentVersionSchema).and(
    type('unknown').describe('The version of the dataset contents.'),
  ),
  'status?': type(DatasetContentStatusSchema).and(
    type('unknown').describe('The status of the dataset contents.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The actual time the creation of the dataset contents was started.'),
  ),
  'scheduleTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time the creation of the dataset contents was scheduled to start.',
    ),
  ),
  'completionTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The time the dataset content status was updated to SUCCEEDED or FAILED.',
    ),
  ),
})
  .describe('Summary information about dataset contents.')
  .configure({ ref: 'DatasetContentSummary' })

export type DatasetContentSummary = typeof DatasetContentSummarySchema.infer

export const DatasetContentSummariesSchema = type(DatasetContentSummarySchema)
  .array()
  .configure({ ref: 'DatasetContentSummaries' })

export type DatasetContentSummaries = typeof DatasetContentSummariesSchema.infer

export const ListDatasetContentsResponseSchema = type({
  'datasetContentSummaries?': type(DatasetContentSummariesSchema).and(
    type('unknown').describe('Summary information about dataset contents that have been created.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListDatasetContentsResponse' })

export type ListDatasetContentsResponse = typeof ListDatasetContentsResponseSchema.infer

export const DatasetActionTypeSchema = type("'QUERY' | 'CONTAINER'").configure({
  ref: 'DatasetActionType',
})

export type DatasetActionType = typeof DatasetActionTypeSchema.infer

export const DatasetActionSummarySchema = type({
  'actionName?': type(DatasetActionNameSchema).and(
    type('unknown').describe(
      "The name of the action that automatically creates the dataset's contents.",
    ),
  ),
  'actionType?': type(DatasetActionTypeSchema).and(
    type('unknown').describe(
      "The type of action by which the dataset's contents are automatically created.",
    ),
  ),
})
  .describe("Information about the action that automatically creates the dataset's contents.")
  .configure({ ref: 'DatasetActionSummary' })

export type DatasetActionSummary = typeof DatasetActionSummarySchema.infer

export const DatasetActionSummariesSchema = type(type(DatasetActionSummarySchema).array())
  .and(type('unknown[] == 1'))
  .configure({ ref: 'DatasetActionSummaries' })

export type DatasetActionSummaries = typeof DatasetActionSummariesSchema.infer

export const DatasetSummarySchema = type({
  'datasetName?': type(DatasetNameSchema).and(type('unknown').describe('The name of the dataset.')),
  'status?': type(DatasetStatusSchema).and(type('unknown').describe('The status of the dataset.')),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time the dataset was created.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time the dataset was updated.'),
  ),
  'triggers?': type(DatasetTriggersSchema).and(
    type('unknown').describe(
      'A list of triggers. A trigger causes dataset content to be populated at a specified time interval or when another dataset is populated. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects',
    ),
  ),
  'actions?': type(DatasetActionSummariesSchema).and(
    type('unknown').describe('A list of <code>DataActionSummary</code> objects.'),
  ),
})
  .describe('A summary of information about a dataset.')
  .configure({ ref: 'DatasetSummary' })

export type DatasetSummary = typeof DatasetSummarySchema.infer

export const DatasetSummariesSchema = type(DatasetSummarySchema)
  .array()
  .configure({ ref: 'DatasetSummaries' })

export type DatasetSummaries = typeof DatasetSummariesSchema.infer

export const ListDatasetsResponseSchema = type({
  'datasetSummaries?': type(DatasetSummariesSchema).and(
    type('unknown').describe('A list of <code>DatasetSummary</code> objects.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListDatasetsResponse' })

export type ListDatasetsResponse = typeof ListDatasetsResponseSchema.infer

export const ServiceManagedDatastoreS3StorageSummarySchema = type({})
  .describe('Contains information about the data store that is managed by IoT Analytics.')
  .configure({ ref: 'ServiceManagedDatastoreS3StorageSummary' })

export type ServiceManagedDatastoreS3StorageSummary =
  typeof ServiceManagedDatastoreS3StorageSummarySchema.infer

export const CustomerManagedDatastoreS3StorageSummarySchema = type({
  'bucket?': type(BucketNameSchema).and(
    type('unknown').describe('The name of the Amazon S3 bucket where your data is stored.'),
  ),
  'keyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe(
      '(Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/).',
    ),
  ),
  'roleArn?': type(RoleArnSchema).and(
    type('unknown').describe(
      'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
    ),
  ),
})
  .describe('Contains information about the data store that you manage.')
  .configure({ ref: 'CustomerManagedDatastoreS3StorageSummary' })

export type CustomerManagedDatastoreS3StorageSummary =
  typeof CustomerManagedDatastoreS3StorageSummarySchema.infer

export const IotSiteWiseCustomerManagedDatastoreS3StorageSummarySchema = type({
  'bucket?': type(BucketNameSchema).and(
    type('unknown').describe(' The name of the Amazon S3 bucket where your data is stored. '),
  ),
  'keyPrefix?': type(S3KeyPrefixSchema).and(
    type('unknown').describe(
      ' (Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). ',
    ),
  ),
})
  .describe(
    ' Contains information about the data store that you manage, which stores data used by IoT SiteWise. ',
  )
  .configure({ ref: 'IotSiteWiseCustomerManagedDatastoreS3StorageSummary' })

export type IotSiteWiseCustomerManagedDatastoreS3StorageSummary =
  typeof IotSiteWiseCustomerManagedDatastoreS3StorageSummarySchema.infer

export const DatastoreIotSiteWiseMultiLayerStorageSummarySchema = type({
  'customerManagedS3Storage?': type(IotSiteWiseCustomerManagedDatastoreS3StorageSummarySchema).and(
    type('unknown').describe(
      'Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage.',
    ),
  ),
})
  .describe(
    ' Contains information about the data store that you manage, which stores data used by IoT SiteWise. ',
  )
  .configure({ ref: 'DatastoreIotSiteWiseMultiLayerStorageSummary' })

export type DatastoreIotSiteWiseMultiLayerStorageSummary =
  typeof DatastoreIotSiteWiseMultiLayerStorageSummarySchema.infer

export const DatastoreStorageSummarySchema = type({
  'serviceManagedS3?': type(ServiceManagedDatastoreS3StorageSummarySchema).and(
    type('unknown').describe('Used to store data in an Amazon S3 bucket managed by IoT Analytics.'),
  ),
  'customerManagedS3?': type(CustomerManagedDatastoreS3StorageSummarySchema).and(
    type('unknown').describe('Used to store data in an Amazon S3 bucket managed by IoT Analytics.'),
  ),
  'iotSiteWiseMultiLayerStorage?': type(DatastoreIotSiteWiseMultiLayerStorageSummarySchema).and(
    type('unknown').describe(
      ' Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. ',
    ),
  ),
})
  .describe('Contains information about your data store.')
  .configure({ ref: 'DatastoreStorageSummary' })

export type DatastoreStorageSummary = typeof DatastoreStorageSummarySchema.infer

export const FileFormatTypeSchema = type("'JSON' | 'PARQUET'").configure({ ref: 'FileFormatType' })

export type FileFormatType = typeof FileFormatTypeSchema.infer

export const DatastoreSummarySchema = type({
  'datastoreName?': type(DatastoreNameSchema).and(
    type('unknown').describe('The name of the data store.'),
  ),
  'datastoreStorage?': type(DatastoreStorageSummarySchema).and(
    type('unknown').describe('Where data in a data store is stored.'),
  ),
  'status?': type(DatastoreStatusSchema).and(
    type('unknown').describe('The status of the data store.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the data store was created.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('The last time the data store was updated.'),
  ),
  'lastMessageArrivalTime?': type(TimestampSchema).and(
    type('unknown').describe(
      '<p>The last time when a new message arrived in the data store.</p> <p>IoT Analytics updates this value at most once per minute for Amazon Simple Storage Service one data store. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
    ),
  ),
  'fileFormatType?': type(FileFormatTypeSchema).and(
    type('unknown').describe('The file format of the data in the data store.'),
  ),
  'datastorePartitions?': type(DatastorePartitionsSchema).and(
    type('unknown').describe(
      ' Contains information about the partition dimensions in a data store. ',
    ),
  ),
})
  .describe('A summary of information about a data store.')
  .configure({ ref: 'DatastoreSummary' })

export type DatastoreSummary = typeof DatastoreSummarySchema.infer

export const DatastoreSummariesSchema = type(DatastoreSummarySchema)
  .array()
  .configure({ ref: 'DatastoreSummaries' })

export type DatastoreSummaries = typeof DatastoreSummariesSchema.infer

export const ListDatastoresResponseSchema = type({
  'datastoreSummaries?': type(DatastoreSummariesSchema).and(
    type('unknown').describe('A list of <code>DatastoreSummary</code> objects.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListDatastoresResponse' })

export type ListDatastoresResponse = typeof ListDatastoresResponseSchema.infer

export const PipelineSummarySchema = type({
  'pipelineName?': type(PipelineNameSchema).and(
    type('unknown').describe('The name of the pipeline.'),
  ),
  'reprocessingSummaries?': type(ReprocessingSummariesSchema).and(
    type('unknown').describe('A summary of information about the pipeline reprocessing.'),
  ),
  'creationTime?': type(TimestampSchema).and(
    type('unknown').describe('When the pipeline was created.'),
  ),
  'lastUpdateTime?': type(TimestampSchema).and(
    type('unknown').describe('When the pipeline was last updated.'),
  ),
})
  .describe('A summary of information about a pipeline.')
  .configure({ ref: 'PipelineSummary' })

export type PipelineSummary = typeof PipelineSummarySchema.infer

export const PipelineSummariesSchema = type(PipelineSummarySchema)
  .array()
  .configure({ ref: 'PipelineSummaries' })

export type PipelineSummaries = typeof PipelineSummariesSchema.infer

export const ListPipelinesResponseSchema = type({
  'pipelineSummaries?': type(PipelineSummariesSchema).and(
    type('unknown').describe('A list of <code>PipelineSummary</code> objects.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
    ),
  ),
}).configure({ ref: 'ListPipelinesResponse' })

export type ListPipelinesResponse = typeof ListPipelinesResponseSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const ListTagsForResourceResponseSchema = type({
  'tags?': type(TagListSchema).and(
    type('unknown').describe('The tags (metadata) that you have assigned to the resource.'),
  ),
}).configure({ ref: 'ListTagsForResourceResponse' })

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const MessagePayloadsSchema = type(type(MessagePayloadSchema).array())
  .and(type('1 <= unknown[] <= 10'))
  .configure({ ref: 'MessagePayloads' })

export type MessagePayloads = typeof MessagePayloadsSchema.infer

export const LogResultSchema = type('string').configure({ ref: 'LogResult' })

export type LogResult = typeof LogResultSchema.infer

export const RunPipelineActivityResponseSchema = type({
  'payloads?': type(MessagePayloadsSchema).and(
    type('unknown').describe(
      'The enriched or transformed sample message payloads as base64-encoded strings. (The results of running the pipeline activity on each input sample message payload, encoded in base64.)',
    ),
  ),
  'logResult?': type(LogResultSchema).and(
    type('unknown').describe(
      'In case the pipeline activity fails, the log message that is generated.',
    ),
  ),
}).configure({ ref: 'RunPipelineActivityResponse' })

export type RunPipelineActivityResponse = typeof RunPipelineActivityResponseSchema.infer

export const SampleChannelDataResponseSchema = type({
  'payloads?': type(MessagePayloadsSchema).and(
    type('unknown').describe(
      'The list of message samples. Each sample message is returned as a base64-encoded string.',
    ),
  ),
}).configure({ ref: 'SampleChannelDataResponse' })

export type SampleChannelDataResponse = typeof SampleChannelDataResponseSchema.infer

export const StartPipelineReprocessingResponseSchema = type({
  'reprocessingId?': type(ReprocessingIdSchema).and(
    type('unknown').describe('The ID of the pipeline reprocessing activity that was started.'),
  ),
}).configure({ ref: 'StartPipelineReprocessingResponse' })

export type StartPipelineReprocessingResponse = typeof StartPipelineReprocessingResponseSchema.infer

export const S3PathChannelMessageSchema = type('string')
  .and(/^[a-zA-Z0-9\/_!'(){}\*\s\.\-\=\:]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'S3PathChannelMessage' })

export type S3PathChannelMessage = typeof S3PathChannelMessageSchema.infer

export const S3PathChannelMessagesSchema = type(type(S3PathChannelMessageSchema).array())
  .and(type('1 <= unknown[] <= 100'))
  .configure({ ref: 'S3PathChannelMessages' })

export type S3PathChannelMessages = typeof S3PathChannelMessagesSchema.infer

export const TagResourceResponseSchema = type({}).configure({ ref: 'TagResourceResponse' })

export type TagResourceResponse = typeof TagResourceResponseSchema.infer

export const UntagResourceResponseSchema = type({}).configure({ ref: 'UntagResourceResponse' })

export type UntagResourceResponse = typeof UntagResourceResponseSchema.infer

export const MessagesSchema = type(MessageSchema).array().configure({ ref: 'Messages' })

export type Messages = typeof MessagesSchema.infer

export const BatchPutMessageRequestSchema = type({
  channelName: type(ChannelNameSchema).and(
    type('unknown').describe('The name of the channel where the messages are sent.'),
  ),
  messages: type(MessagesSchema).and(
    type('unknown').describe(
      '<p>The list of messages to be sent. Each message has the format: { "messageId": "string", "payload": "string"}.</p> <p>The field names of message payloads (data) that you send to IoT Analytics:</p> <ul> <li> <p>Must contain only alphanumeric characters and undescores (_). No other special characters are allowed.</p> </li> <li> <p>Must begin with an alphabetic character or single underscore (_).</p> </li> <li> <p>Cannot contain hyphens (-).</p> </li> <li> <p>In regular expression terms: "^[A-Za-z_]([A-Za-z0-9]*|[A-Za-z0-9][A-Za-z0-9_]*)$". </p> </li> <li> <p>Cannot be more than 255 characters.</p> </li> <li> <p>Are case insensitive. (Fields named foo and FOO in the same payload are considered duplicates.)</p> </li> </ul> <p>For example, {"temp_01": 29} or {"_temp_01": 29} are valid, but {"temp-01": 29}, {"01_temp": 29} or {"__temp_01": 29} are invalid in message payloads. </p>',
    ),
  ),
}).configure({ ref: 'BatchPutMessageRequest' })

export type BatchPutMessageRequest = typeof BatchPutMessageRequestSchema.infer

export const CancelPipelineReprocessingRequestSchema = type({}).configure({
  ref: 'CancelPipelineReprocessingRequest',
})

export type CancelPipelineReprocessingRequest = typeof CancelPipelineReprocessingRequestSchema.infer

export const ChannelMessagesSchema = type({
  's3Paths?': type(S3PathChannelMessagesSchema).and(
    type('unknown').describe(
      '<p>Specifies one or more keys that identify the Amazon Simple Storage Service (Amazon S3) objects that save your channel messages.</p> <p>You must use the full path for the key.</p> <p>Example path: <code>channel/mychannel/__dt=2020-02-29 00:00:00/1582940490000_1582940520000_123456789012_mychannel_0_2118.0.json.gz</code> </p>',
    ),
  ),
})
  .describe('Specifies one or more sets of channel messages.')
  .configure({ ref: 'ChannelMessages' })

export type ChannelMessages = typeof ChannelMessagesSchema.infer

export const CreateChannelRequestSchema = type({
  channelName: type(ChannelNameSchema).and(type('unknown').describe('The name of the channel.')),
  'channelStorage?': type(ChannelStorageSchema).and(
    type('unknown').describe(
      "Where channel data is stored. You can choose one of <code>serviceManagedS3</code> or <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. You can't change this storage option after the channel is created.",
    ),
  ),
  'retentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe(
      'How long, in days, message data is kept for the channel. When <code>customerManagedS3</code> storage is selected, this parameter is ignored.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata which can be used to manage the channel.'),
  ),
}).configure({ ref: 'CreateChannelRequest' })

export type CreateChannelRequest = typeof CreateChannelRequestSchema.infer

export const CreateDatasetContentRequestSchema = type({
  'versionId?': type(DatasetContentVersionSchema).and(
    type('unknown').describe(
      'The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
    ),
  ),
}).configure({ ref: 'CreateDatasetContentRequest' })

export type CreateDatasetContentRequest = typeof CreateDatasetContentRequestSchema.infer

export const CreateDatasetRequestSchema = type({
  datasetName: type(DatasetNameSchema).and(type('unknown').describe('The name of the dataset.')),
  actions: type(DatasetActionsSchema).and(
    type('unknown').describe('A list of actions that create the dataset contents.'),
  ),
  'triggers?': type(DatasetTriggersSchema).and(
    type('unknown').describe(
      "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
    ),
  ),
  'contentDeliveryRules?': type(DatasetContentDeliveryRulesSchema).and(
    type('unknown').describe(
      'When dataset contents are created, they are delivered to destinations specified here.',
    ),
  ),
  'retentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe(
      'Optional. How long, in days, versions of dataset contents are kept for the dataset. If not specified or set to <code>null</code>, versions of dataset contents are retained for at most 90 days. The number of versions of dataset contents retained is determined by the <code>versioningConfiguration</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions"> Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
    ),
  ),
  'versioningConfiguration?': type(VersioningConfigurationSchema).and(
    type('unknown').describe(
      'Optional. How many versions of dataset contents are kept. If not specified or set to null, only the latest version plus the latest succeeded version (if they are different) are kept for the time period specified by the <code>retentionPeriod</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions">Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata which can be used to manage the dataset.'),
  ),
  'lateDataRules?': type(LateDataRulesSchema).and(
    type('unknown').describe(
      'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
    ),
  ),
}).configure({ ref: 'CreateDatasetRequest' })

export type CreateDatasetRequest = typeof CreateDatasetRequestSchema.infer

export const CreateDatastoreRequestSchema = type({
  datastoreName: type(DatastoreNameSchema).and(
    type('unknown').describe('The name of the data store.'),
  ),
  'datastoreStorage?': type(DatastoreStorageSchema).and(
    type('unknown').describe(
      "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
    ),
  ),
  'retentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe(
      'How long, in days, message data is kept for the data store. When <code>customerManagedS3</code> storage is selected, this parameter is ignored.',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata which can be used to manage the data store.'),
  ),
  'fileFormatConfiguration?': type(FileFormatConfigurationSchema).and(
    type('unknown').describe(
      '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
    ),
  ),
  'datastorePartitions?': type(DatastorePartitionsSchema).and(
    type('unknown').describe(
      ' Contains information about the partition dimensions in a data store. ',
    ),
  ),
}).configure({ ref: 'CreateDatastoreRequest' })

export type CreateDatastoreRequest = typeof CreateDatastoreRequestSchema.infer

export const CreatePipelineRequestSchema = type({
  pipelineName: type(PipelineNameSchema).and(type('unknown').describe('The name of the pipeline.')),
  pipelineActivities: type(PipelineActivitiesSchema).and(
    type('unknown').describe(
      '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda unctions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
    ),
  ),
  'tags?': type(TagListSchema).and(
    type('unknown').describe('Metadata which can be used to manage the pipeline.'),
  ),
}).configure({ ref: 'CreatePipelineRequest' })

export type CreatePipelineRequest = typeof CreatePipelineRequestSchema.infer

export const DeleteChannelRequestSchema = type({}).configure({ ref: 'DeleteChannelRequest' })

export type DeleteChannelRequest = typeof DeleteChannelRequestSchema.infer

export const DeleteDatasetContentRequestSchema = type({}).configure({
  ref: 'DeleteDatasetContentRequest',
})

export type DeleteDatasetContentRequest = typeof DeleteDatasetContentRequestSchema.infer

export const DeleteDatasetRequestSchema = type({}).configure({ ref: 'DeleteDatasetRequest' })

export type DeleteDatasetRequest = typeof DeleteDatasetRequestSchema.infer

export const DeleteDatastoreRequestSchema = type({}).configure({ ref: 'DeleteDatastoreRequest' })

export type DeleteDatastoreRequest = typeof DeleteDatastoreRequestSchema.infer

export const DeletePipelineRequestSchema = type({}).configure({ ref: 'DeletePipelineRequest' })

export type DeletePipelineRequest = typeof DeletePipelineRequestSchema.infer

export const IncludeStatisticsFlagSchema = type('boolean').configure({
  ref: 'IncludeStatisticsFlag',
})

export type IncludeStatisticsFlag = typeof IncludeStatisticsFlagSchema.infer

export const DescribeChannelRequestSchema = type({}).configure({ ref: 'DescribeChannelRequest' })

export type DescribeChannelRequest = typeof DescribeChannelRequestSchema.infer

export const DescribeDatasetRequestSchema = type({}).configure({ ref: 'DescribeDatasetRequest' })

export type DescribeDatasetRequest = typeof DescribeDatasetRequestSchema.infer

export const DescribeDatastoreRequestSchema = type({}).configure({
  ref: 'DescribeDatastoreRequest',
})

export type DescribeDatastoreRequest = typeof DescribeDatastoreRequestSchema.infer

export const DescribeLoggingOptionsRequestSchema = type({}).configure({
  ref: 'DescribeLoggingOptionsRequest',
})

export type DescribeLoggingOptionsRequest = typeof DescribeLoggingOptionsRequestSchema.infer

export const DescribePipelineRequestSchema = type({}).configure({ ref: 'DescribePipelineRequest' })

export type DescribePipelineRequest = typeof DescribePipelineRequestSchema.infer

export const EndTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'EndTime' })

export type EndTime = typeof EndTimeSchema.infer

export const GetDatasetContentRequestSchema = type({}).configure({
  ref: 'GetDatasetContentRequest',
})

export type GetDatasetContentRequest = typeof GetDatasetContentRequestSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 250').configure({
  ref: 'MaxResults',
})

export type MaxResults = typeof MaxResultsSchema.infer

export const ListChannelsRequestSchema = type({}).configure({ ref: 'ListChannelsRequest' })

export type ListChannelsRequest = typeof ListChannelsRequestSchema.infer

export const ListDatasetContentsRequestSchema = type({}).configure({
  ref: 'ListDatasetContentsRequest',
})

export type ListDatasetContentsRequest = typeof ListDatasetContentsRequestSchema.infer

export const ListDatasetsRequestSchema = type({}).configure({ ref: 'ListDatasetsRequest' })

export type ListDatasetsRequest = typeof ListDatasetsRequestSchema.infer

export const ListDatastoresRequestSchema = type({}).configure({ ref: 'ListDatastoresRequest' })

export type ListDatastoresRequest = typeof ListDatastoresRequestSchema.infer

export const ListPipelinesRequestSchema = type({}).configure({ ref: 'ListPipelinesRequest' })

export type ListPipelinesRequest = typeof ListPipelinesRequestSchema.infer

export const ResourceArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'ResourceArn' })

export type ResourceArn = typeof ResourceArnSchema.infer

export const ListTagsForResourceRequestSchema = type({}).configure({
  ref: 'ListTagsForResourceRequest',
})

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const MaxMessagesSchema = type('number.integer >= 1 & number.integer <= 10').configure({
  ref: 'MaxMessages',
})

export type MaxMessages = typeof MaxMessagesSchema.infer

export const PutLoggingOptionsRequestSchema = type({
  loggingOptions: type(LoggingOptionsSchema).and(
    type('unknown').describe('The new values of the IoT Analytics logging options.'),
  ),
}).configure({ ref: 'PutLoggingOptionsRequest' })

export type PutLoggingOptionsRequest = typeof PutLoggingOptionsRequestSchema.infer

export const RunPipelineActivityRequestSchema = type({
  pipelineActivity: type(PipelineActivitySchema).and(
    type('unknown').describe(
      'The pipeline activity that is run. This must not be a channel activity or a data store activity because these activities are used in a pipeline only to load the original message and to store the (possibly) transformed message. If a Lambda activity is specified, only short-running Lambda functions (those with a timeout of less than 30 seconds or less) can be used.',
    ),
  ),
  payloads: type(MessagePayloadsSchema).and(
    type('unknown').describe('The sample message payloads on which the pipeline activity is run.'),
  ),
}).configure({ ref: 'RunPipelineActivityRequest' })

export type RunPipelineActivityRequest = typeof RunPipelineActivityRequestSchema.infer

export const StartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'StartTime' })

export type StartTime = typeof StartTimeSchema.infer

export const SampleChannelDataRequestSchema = type({}).configure({
  ref: 'SampleChannelDataRequest',
})

export type SampleChannelDataRequest = typeof SampleChannelDataRequestSchema.infer

export const StartPipelineReprocessingRequestSchema = type({
  'startTime?': type(StartTimeSchema).and(
    type('unknown').describe(
      '<p>The start time (inclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>startTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
    ),
  ),
  'endTime?': type(EndTimeSchema).and(
    type('unknown').describe(
      '<p>The end time (exclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>endTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
    ),
  ),
  'channelMessages?': type(ChannelMessagesSchema).and(
    type('unknown').describe(
      '<p>Specifies one or more sets of channel messages that you want to reprocess.</p> <p>If you use the <code>channelMessages</code> object, you must not specify a value for <code>startTime</code> and <code>endTime</code>.</p>',
    ),
  ),
}).configure({ ref: 'StartPipelineReprocessingRequest' })

export type StartPipelineReprocessingRequest = typeof StartPipelineReprocessingRequestSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagResourceRequestSchema = type({
  tags: type(TagListSchema).and(
    type('unknown').describe('The new or modified tags for the resource.'),
  ),
}).configure({ ref: 'TagResourceRequest' })

export type TagResourceRequest = typeof TagResourceRequestSchema.infer

export const UntagResourceRequestSchema = type({}).configure({ ref: 'UntagResourceRequest' })

export type UntagResourceRequest = typeof UntagResourceRequestSchema.infer

export const UpdateChannelRequestSchema = type({
  'channelStorage?': type(ChannelStorageSchema).and(
    type('unknown').describe(
      "Where channel data is stored. You can choose one of <code>serviceManagedS3</code> or <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. You can't change this storage option after the channel is created.",
    ),
  ),
  'retentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe(
      "How long, in days, message data is kept for the channel. The retention period can't be updated if the channel's Amazon S3 storage is customer-managed.",
    ),
  ),
}).configure({ ref: 'UpdateChannelRequest' })

export type UpdateChannelRequest = typeof UpdateChannelRequestSchema.infer

export const UpdateDatasetRequestSchema = type({
  actions: type(DatasetActionsSchema).and(
    type('unknown').describe('A list of <code>DatasetAction</code> objects.'),
  ),
  'triggers?': type(DatasetTriggersSchema).and(
    type('unknown').describe(
      'A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.',
    ),
  ),
  'contentDeliveryRules?': type(DatasetContentDeliveryRulesSchema).and(
    type('unknown').describe(
      'When dataset contents are created, they are delivered to destinations specified here.',
    ),
  ),
  'retentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe('How long, in days, dataset contents are kept for the dataset.'),
  ),
  'versioningConfiguration?': type(VersioningConfigurationSchema).and(
    type('unknown').describe(
      'Optional. How many versions of dataset contents are kept. If not specified or set to null, only the latest version plus the latest succeeded version (if they are different) are kept for the time period specified by the <code>retentionPeriod</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions">Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
    ),
  ),
  'lateDataRules?': type(LateDataRulesSchema).and(
    type('unknown').describe(
      'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
    ),
  ),
}).configure({ ref: 'UpdateDatasetRequest' })

export type UpdateDatasetRequest = typeof UpdateDatasetRequestSchema.infer

export const UpdateDatastoreRequestSchema = type({
  'retentionPeriod?': type(RetentionPeriodSchema).and(
    type('unknown').describe(
      "How long, in days, message data is kept for the data store. The retention period can't be updated if the data store's Amazon S3 storage is customer-managed.",
    ),
  ),
  'datastoreStorage?': type(DatastoreStorageSchema).and(
    type('unknown').describe(
      "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
    ),
  ),
  'fileFormatConfiguration?': type(FileFormatConfigurationSchema).and(
    type('unknown').describe(
      '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
    ),
  ),
}).configure({ ref: 'UpdateDatastoreRequest' })

export type UpdateDatastoreRequest = typeof UpdateDatastoreRequestSchema.infer

export const UpdatePipelineRequestSchema = type({
  pipelineActivities: type(PipelineActivitiesSchema).and(
    type('unknown').describe(
      '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda functions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
    ),
  ),
}).configure({ ref: 'UpdatePipelineRequest' })

export type UpdatePipelineRequest = typeof UpdatePipelineRequestSchema.infer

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
