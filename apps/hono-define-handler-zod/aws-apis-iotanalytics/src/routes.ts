import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MessageIdSchema = z
  .string()
  .regex(/\p{ASCII}*/u)
  .min(1)
  .max(128)

export type MessageId = z.infer<typeof MessageIdSchema>

export const ErrorCodeSchema = z.string()

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const BatchPutMessageErrorEntrySchema = z
  .object({
    messageId: z
      .intersection(
        MessageIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the message that caused the error. See the value corresponding to the <code>messageId</code> key in the message object.',
          }),
      )
      .exactOptional(),
    errorCode: z
      .intersection(
        ErrorCodeSchema,
        z.any().meta({ description: 'The code associated with the error.' }),
      )
      .exactOptional(),
    errorMessage: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: 'The message associated with the error.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains informations about errors.' })

export type BatchPutMessageErrorEntry = z.infer<typeof BatchPutMessageErrorEntrySchema>

export const BatchPutMessageErrorEntriesSchema = z.array(BatchPutMessageErrorEntrySchema)

export type BatchPutMessageErrorEntries = z.infer<typeof BatchPutMessageErrorEntriesSchema>

export const BatchPutMessageResponseSchema = z.object({
  batchPutMessageErrorEntries: z
    .intersection(
      BatchPutMessageErrorEntriesSchema,
      z
        .any()
        .meta({
          description: 'A list of any errors encountered when sending the messages to the channel.',
        }),
    )
    .exactOptional(),
})

export type BatchPutMessageResponse = z.infer<typeof BatchPutMessageResponseSchema>

export const MessagePayloadSchema = z.string()

export type MessagePayload = z.infer<typeof MessagePayloadSchema>

export const MessageSchema = z
  .object({
    messageId: z.intersection(
      MessageIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID you want to assign to the message. Each <code>messageId</code> must be unique within each batch sent.',
        }),
    ),
    payload: z.intersection(
      MessagePayloadSchema,
      z
        .any()
        .meta({
          description:
            'The payload of the message. This can be a JSON string or a base64-encoded string representing binary data, in which case you must decode it by means of a pipeline activity.',
        }),
    ),
  })
  .meta({ description: 'Information about a message.' })

export type Message = z.infer<typeof MessageSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const InvalidRequestExceptionSchema = z.any()

export type InvalidRequestException = z.infer<typeof InvalidRequestExceptionSchema>

export const InternalFailureExceptionSchema = z.any()

export type InternalFailureException = z.infer<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = z.any()

export type ServiceUnavailableException = z.infer<typeof ServiceUnavailableExceptionSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const CancelPipelineReprocessingResponseSchema = z.object({})

export type CancelPipelineReprocessingResponse = z.infer<
  typeof CancelPipelineReprocessingResponseSchema
>

export const ChannelNameSchema = z
  .string()
  .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
  .min(1)
  .max(128)

export type ChannelName = z.infer<typeof ChannelNameSchema>

export const ChannelArnSchema = z.string()

export type ChannelArn = z.infer<typeof ChannelArnSchema>

export const UnlimitedRetentionPeriodSchema = z.boolean()

export type UnlimitedRetentionPeriod = z.infer<typeof UnlimitedRetentionPeriodSchema>

export const RetentionPeriodInDaysSchema = z.int().min(1)

export type RetentionPeriodInDays = z.infer<typeof RetentionPeriodInDaysSchema>

export const RetentionPeriodSchema = z
  .object({
    unlimited: z
      .intersection(
        UnlimitedRetentionPeriodSchema,
        z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
      )
      .exactOptional(),
    numberOfDays: z
      .intersection(
        RetentionPeriodInDaysSchema,
        z
          .any()
          .meta({
            description:
              'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'How long, in days, message data is kept.' })

export type RetentionPeriod = z.infer<typeof RetentionPeriodSchema>

export const CreateChannelResponseSchema = z.object({
  channelName: z
    .intersection(ChannelNameSchema, z.any().meta({ description: 'The name of the channel.' }))
    .exactOptional(),
  channelArn: z
    .intersection(ChannelArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
    .exactOptional(),
  retentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z.any().meta({ description: 'How long, in days, message data is kept for the channel.' }),
    )
    .exactOptional(),
})

export type CreateChannelResponse = z.infer<typeof CreateChannelResponseSchema>

export const ServiceManagedChannelS3StorageSchema = z
  .object({})
  .meta({
    description:
      "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
  })

export type ServiceManagedChannelS3Storage = z.infer<typeof ServiceManagedChannelS3StorageSchema>

export const BucketNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9.\-_]*$/)
  .min(3)
  .max(255)

export type BucketName = z.infer<typeof BucketNameSchema>

export const S3KeyPrefixSchema = z
  .string()
  .regex(/^[a-zA-Z0-9!_.*'()\/{}:-]*\/$/)
  .min(1)
  .max(255)

export type S3KeyPrefix = z.infer<typeof S3KeyPrefixSchema>

export const RoleArnSchema = z.string().min(20).max(2048)

export type RoleArn = z.infer<typeof RoleArnSchema>

export const CustomerManagedChannelS3StorageSchema = z
  .object({
    bucket: z.intersection(
      BucketNameSchema,
      z.any().meta({ description: 'The name of the S3 bucket in which channel data is stored.' }),
    ),
    keyPrefix: z
      .intersection(
        S3KeyPrefixSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) The prefix used to create the keys of the channel data objects. Each object in an S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/).',
          }),
      )
      .exactOptional(),
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
        }),
    ),
  })
  .meta({
    description:
      "Used to store channel data in an S3 bucket that you manage. If customer-managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
  })

export type CustomerManagedChannelS3Storage = z.infer<typeof CustomerManagedChannelS3StorageSchema>

export const TagKeySchema = z.string().min(1).max(256)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(1).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    key: z.intersection(TagKeySchema, z.any().meta({ description: "The tag's key." })),
    value: z.intersection(TagValueSchema, z.any().meta({ description: "The tag's value." })),
  })
  .meta({ description: 'A set of key-value pairs that are used to manage the resource.' })

export type Tag = z.infer<typeof TagSchema>

export const ResourceAlreadyExistsExceptionSchema = z.any()

export type ResourceAlreadyExistsException = z.infer<typeof ResourceAlreadyExistsExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const DatasetNameSchema = z
  .string()
  .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
  .min(1)
  .max(128)

export type DatasetName = z.infer<typeof DatasetNameSchema>

export const DatasetArnSchema = z.string()

export type DatasetArn = z.infer<typeof DatasetArnSchema>

export const CreateDatasetResponseSchema = z.object({
  datasetName: z
    .intersection(DatasetNameSchema, z.any().meta({ description: 'The name of the dataset.' }))
    .exactOptional(),
  datasetArn: z
    .intersection(DatasetArnSchema, z.any().meta({ description: 'The ARN of the dataset.' }))
    .exactOptional(),
  retentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z
        .any()
        .meta({ description: 'How long, in days, dataset contents are kept for the dataset.' }),
    )
    .exactOptional(),
})

export type CreateDatasetResponse = z.infer<typeof CreateDatasetResponseSchema>

export const DatasetActionNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_]+$/)
  .min(1)
  .max(128)

export type DatasetActionName = z.infer<typeof DatasetActionNameSchema>

export const SqlQuerySchema = z.string()

export type SqlQuery = z.infer<typeof SqlQuerySchema>

export const OffsetSecondsSchema = z.int()

export type OffsetSeconds = z.infer<typeof OffsetSecondsSchema>

export const TimeExpressionSchema = z.string()

export type TimeExpression = z.infer<typeof TimeExpressionSchema>

export const DeltaTimeSchema = z
  .object({
    offsetSeconds: z.intersection(
      OffsetSecondsSchema,
      z
        .any()
        .meta({
          description:
            'The number of seconds of estimated in-flight lag time of message data. When you create dataset contents using message data from a specified timeframe, some message data might still be in flight when processing begins, and so do not arrive in time to be processed. Use this field to make allowances for the in flight time of your message data, so that data not processed from a previous timeframe is included with the next timeframe. Otherwise, missed message data would be excluded from processing during the next timeframe too, because its timestamp places it within the previous timeframe.',
        }),
    ),
    timeExpression: z.intersection(
      TimeExpressionSchema,
      z
        .any()
        .meta({
          description:
            'An expression by which the time of the message data might be determined. This can be the name of a timestamp field or a SQL expression that is used to derive the time the message data was generated.',
        }),
    ),
  })
  .meta({
    description:
      'Used to limit data to that which has arrived since the last execution of the action.',
  })

export type DeltaTime = z.infer<typeof DeltaTimeSchema>

export const QueryFilterSchema = z
  .object({
    deltaTime: z
      .intersection(
        DeltaTimeSchema,
        z
          .any()
          .meta({
            description:
              'Used to limit data to that which has arrived since the last execution of the action.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information that is used to filter message data, to segregate it according to the timeframe in which it arrives.',
  })

export type QueryFilter = z.infer<typeof QueryFilterSchema>

export const QueryFiltersSchema = z.array(QueryFilterSchema).min(0).max(1)

export type QueryFilters = z.infer<typeof QueryFiltersSchema>

export const SqlQueryDatasetActionSchema = z
  .object({
    sqlQuery: z.intersection(SqlQuerySchema, z.any().meta({ description: 'A SQL query string.' })),
    filters: z
      .intersection(
        QueryFiltersSchema,
        z.any().meta({ description: 'Prefilters applied to message data.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The SQL query to modify the message.' })

export type SqlQueryDatasetAction = z.infer<typeof SqlQueryDatasetActionSchema>

export const ImageSchema = z.string().max(255)

export type Image = z.infer<typeof ImageSchema>

export const ComputeTypeSchema = z.enum(['ACU_1', 'ACU_2'])

export type ComputeType = z.infer<typeof ComputeTypeSchema>

export const VolumeSizeInGBSchema = z.int().min(1).max(50)

export type VolumeSizeInGB = z.infer<typeof VolumeSizeInGBSchema>

export const ResourceConfigurationSchema = z
  .object({
    computeType: z.intersection(
      ComputeTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of the compute resource used to execute the <code>containerAction</code>. Possible values are: <code>ACU_1</code> (vCPU=4, memory=16 GiB) or <code>ACU_2</code> (vCPU=8, memory=32 GiB).',
        }),
    ),
    volumeSizeInGB: z.intersection(
      VolumeSizeInGBSchema,
      z
        .any()
        .meta({
          description:
            'The size, in GB, of the persistent storage available to the resource instance used to execute the <code>containerAction</code> (min: 1, max: 50).',
        }),
    ),
  })
  .meta({
    description:
      'The configuration of the resource used to execute the <code>containerAction</code>.',
  })

export type ResourceConfiguration = z.infer<typeof ResourceConfigurationSchema>

export const VariableNameSchema = z.string().min(1).max(256)

export type VariableName = z.infer<typeof VariableNameSchema>

export const StringValueSchema = z.string().min(0).max(1024)

export type StringValue = z.infer<typeof StringValueSchema>

export const DoubleValueSchema = z.number()

export type DoubleValue = z.infer<typeof DoubleValueSchema>

export const DatasetContentVersionValueSchema = z
  .object({
    datasetName: z.intersection(
      DatasetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the dataset whose latest contents are used as input to the notebook or application.',
        }),
    ),
  })
  .meta({
    description:
      'The dataset whose latest contents are used as input to the notebook or application.',
  })

export type DatasetContentVersionValue = z.infer<typeof DatasetContentVersionValueSchema>

export const OutputFileNameSchema = z.string().regex(/[\w\.-]{1,255}/)

export type OutputFileName = z.infer<typeof OutputFileNameSchema>

export const OutputFileUriValueSchema = z
  .object({
    fileName: z.intersection(
      OutputFileNameSchema,
      z
        .any()
        .meta({
          description:
            'The URI of the location where dataset contents are stored, usually the URI of a file in an S3 bucket.',
        }),
    ),
  })
  .meta({
    description: 'The value of the variable as a structure that specifies an output file URI.',
  })

export type OutputFileUriValue = z.infer<typeof OutputFileUriValueSchema>

export const VariableSchema = z
  .object({
    name: z.intersection(
      VariableNameSchema,
      z.any().meta({ description: 'The name of the variable.' }),
    ),
    stringValue: z
      .intersection(
        StringValueSchema,
        z.any().meta({ description: 'The value of the variable as a string.' }),
      )
      .exactOptional(),
    doubleValue: z
      .intersection(
        DoubleValueSchema,
        z.any().meta({ description: 'The value of the variable as a double (numeric).' }),
      )
      .exactOptional(),
    datasetContentVersionValue: z
      .intersection(
        DatasetContentVersionValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the variable as a structure that specifies a dataset content version.',
          }),
      )
      .exactOptional(),
    outputFileUriValue: z
      .intersection(
        OutputFileUriValueSchema,
        z
          .any()
          .meta({
            description:
              'The value of the variable as a structure that specifies an output file URI.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An instance of a variable to be passed to the <code>containerAction</code> execution. Each variable must have a name and a value given by one of <code>stringValue</code>, <code>datasetContentVersionValue</code>, or <code>outputFileUriValue</code>.',
  })

export type Variable = z.infer<typeof VariableSchema>

export const VariablesSchema = z.array(VariableSchema).min(0).max(50)

export type Variables = z.infer<typeof VariablesSchema>

export const ContainerDatasetActionSchema = z
  .object({
    image: z.intersection(
      ImageSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the Docker container stored in your account. The Docker container contains an application and required support libraries and is used to generate dataset contents.',
        }),
    ),
    executionRoleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that gives permission to the system to access required resources to run the <code>containerAction</code>. This includes, at minimum, permission to retrieve the dataset contents that are the input to the containerized application.',
        }),
    ),
    resourceConfiguration: z.intersection(
      ResourceConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Configuration of the resource that executes the <code>containerAction</code>.',
        }),
    ),
    variables: z
      .intersection(
        VariablesSchema,
        z
          .any()
          .meta({
            description:
              'The values of variables used in the context of the execution of the containerized application (basically, parameters passed to the application). Each variable must have a name and a value given by one of <code>stringValue</code>, <code>datasetContentVersionValue</code>, or <code>outputFileUriValue</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information required to run the <code>containerAction</code> to produce dataset contents.',
  })

export type ContainerDatasetAction = z.infer<typeof ContainerDatasetActionSchema>

export const DatasetActionSchema = z
  .object({
    actionName: z
      .intersection(
        DatasetActionNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the dataset action by which dataset contents are automatically created.',
          }),
      )
      .exactOptional(),
    queryAction: z
      .intersection(
        SqlQueryDatasetActionSchema,
        z
          .any()
          .meta({
            description:
              'An <code>SqlQueryDatasetAction</code> object that uses an SQL query to automatically create dataset contents.',
          }),
      )
      .exactOptional(),
    containerAction: z
      .intersection(
        ContainerDatasetActionSchema,
        z
          .any()
          .meta({
            description:
              'Information that allows the system to run a containerized application to create the dataset contents. The application must be in a Docker container along with any required support libraries.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A <code>DatasetAction</code> object that specifies how dataset contents are automatically created.',
  })

export type DatasetAction = z.infer<typeof DatasetActionSchema>

export const ScheduleExpressionSchema = z.string()

export type ScheduleExpression = z.infer<typeof ScheduleExpressionSchema>

export const ScheduleSchema = z
  .object({
    expression: z
      .intersection(
        ScheduleExpressionSchema,
        z
          .any()
          .meta({
            description:
              'The expression that defines when to trigger an update. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/events/ScheduledEvents.html">Schedule Expressions for Rules</a> in the <i>Amazon CloudWatch Events User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The schedule for when to trigger an update.' })

export type Schedule = z.infer<typeof ScheduleSchema>

export const TriggeringDatasetSchema = z
  .object({
    name: z.intersection(
      DatasetNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the dataset whose content generation triggers the new dataset content generation.',
        }),
    ),
  })
  .meta({
    description:
      'Information about the dataset whose content generation triggers the new dataset content generation.',
  })

export type TriggeringDataset = z.infer<typeof TriggeringDatasetSchema>

export const DatasetTriggerSchema = z
  .object({
    schedule: z
      .intersection(
        ScheduleSchema,
        z.any().meta({ description: 'The Schedule when the trigger is initiated.' }),
      )
      .exactOptional(),
    dataset: z
      .intersection(
        TriggeringDatasetSchema,
        z
          .any()
          .meta({
            description:
              "The dataset whose content creation triggers the creation of this dataset's contents.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <code>DatasetTrigger</code> that specifies when the dataset is automatically updated.',
  })

export type DatasetTrigger = z.infer<typeof DatasetTriggerSchema>

export const EntryNameSchema = z.string()

export type EntryName = z.infer<typeof EntryNameSchema>

export const IotEventsInputNameSchema = z
  .string()
  .regex(/^[a-zA-Z][a-zA-Z0-9_]*$/)
  .min(1)
  .max(128)

export type IotEventsInputName = z.infer<typeof IotEventsInputNameSchema>

export const IotEventsDestinationConfigurationSchema = z
  .object({
    inputName: z.intersection(
      IotEventsInputNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the IoT Events input to which dataset contents are delivered.',
        }),
    ),
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that grants IoT Analytics permission to deliver dataset contents to an IoT Events input.',
        }),
    ),
  })
  .meta({
    description: 'Configuration information for delivery of dataset contents to IoT Events.',
  })

export type IotEventsDestinationConfiguration = z.infer<
  typeof IotEventsDestinationConfigurationSchema
>

export const BucketKeyExpressionSchema = z
  .string()
  .regex(/^[a-zA-Z0-9!_.*'()\/{}:-]*$/)
  .min(1)
  .max(255)

export type BucketKeyExpression = z.infer<typeof BucketKeyExpressionSchema>

export const GlueTableNameSchema = z.string().min(1).max(150)

export type GlueTableName = z.infer<typeof GlueTableNameSchema>

export const GlueDatabaseNameSchema = z.string().min(1).max(150)

export type GlueDatabaseName = z.infer<typeof GlueDatabaseNameSchema>

export const GlueConfigurationSchema = z
  .object({
    tableName: z.intersection(
      GlueTableNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the table in your Glue Data Catalog that is used to perform the ETL operations. An Glue Data Catalog table contains partitioned data and descriptions of data sources and targets.',
        }),
    ),
    databaseName: z.intersection(
      GlueDatabaseNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the database in your Glue Data Catalog in which the table is located. An Glue Data Catalog database contains metadata tables.',
        }),
    ),
  })
  .meta({
    description:
      'Configuration information for coordination with Glue, a fully managed extract, transform and load (ETL) service.',
  })

export type GlueConfiguration = z.infer<typeof GlueConfigurationSchema>

export const S3DestinationConfigurationSchema = z
  .object({
    bucket: z.intersection(
      BucketNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the S3 bucket to which dataset contents are delivered.',
        }),
    ),
    key: z.intersection(
      BucketKeyExpressionSchema,
      z
        .any()
        .meta({
          description:
            "<p>The key of the dataset contents object in an S3 bucket. Each object has a key that is a unique identifier. Each object has exactly one key.</p> <p>You can create a unique key with the following options:</p> <ul> <li> <p>Use <code>!{iotanalytics:scheduleTime}</code> to insert the time of a scheduled SQL query run.</p> </li> <li> <p>Use <code>!{iotanalytics:versionId}</code> to insert a unique hash that identifies a dataset content.</p> </li> <li> <p>Use <code>!{iotanalytics:creationTime}</code> to insert the creation time of a dataset content.</p> </li> </ul> <p>The following example creates a unique key for a CSV file: <code>dataset/mydataset/!{iotanalytics:scheduleTime}/!{iotanalytics:versionId}.csv</code> </p> <note> <p>If you don't use <code>!{iotanalytics:versionId}</code> to specify the key, you might get duplicate keys. For example, you might have two dataset contents with the same <code>scheduleTime</code> but different <code>versionId</code>s. This means that one dataset content overwrites the other. </p> </note>",
        }),
    ),
    glueConfiguration: z
      .intersection(
        GlueConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for coordination with Glue, a fully managed extract, transform and load (ETL) service.',
          }),
      )
      .exactOptional(),
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 and Glue resources.',
        }),
    ),
  })
  .meta({
    description:
      'Configuration information for delivery of dataset contents to Amazon Simple Storage Service (Amazon S3).',
  })

export type S3DestinationConfiguration = z.infer<typeof S3DestinationConfigurationSchema>

export const DatasetContentDeliveryDestinationSchema = z
  .object({
    iotEventsDestinationConfiguration: z
      .intersection(
        IotEventsDestinationConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Configuration information for delivery of dataset contents to IoT Events.',
          }),
      )
      .exactOptional(),
    s3DestinationConfiguration: z
      .intersection(
        S3DestinationConfigurationSchema,
        z
          .any()
          .meta({
            description: 'Configuration information for delivery of dataset contents to Amazon S3.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The destination to which dataset contents are delivered.' })

export type DatasetContentDeliveryDestination = z.infer<
  typeof DatasetContentDeliveryDestinationSchema
>

export const DatasetContentDeliveryRuleSchema = z
  .object({
    entryName: z
      .intersection(
        EntryNameSchema,
        z.any().meta({ description: 'The name of the dataset content delivery rules entry.' }),
      )
      .exactOptional(),
    destination: z.intersection(
      DatasetContentDeliveryDestinationSchema,
      z.any().meta({ description: 'The destination to which dataset contents are delivered.' }),
    ),
  })
  .meta({
    description:
      'When dataset contents are created, they are delivered to destination specified here.',
  })

export type DatasetContentDeliveryRule = z.infer<typeof DatasetContentDeliveryRuleSchema>

export const UnlimitedVersioningSchema = z.boolean()

export type UnlimitedVersioning = z.infer<typeof UnlimitedVersioningSchema>

export const MaxVersionsSchema = z.int().min(1).max(1000)

export type MaxVersions = z.infer<typeof MaxVersionsSchema>

export const LateDataRuleNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_]+$/)
  .min(1)
  .max(128)

export type LateDataRuleName = z.infer<typeof LateDataRuleNameSchema>

export const SessionTimeoutInMinutesSchema = z.int().min(1).max(60)

export type SessionTimeoutInMinutes = z.infer<typeof SessionTimeoutInMinutesSchema>

export const DeltaTimeSessionWindowConfigurationSchema = z
  .object({
    timeoutInMinutes: z.intersection(
      SessionTimeoutInMinutesSchema,
      z
        .any()
        .meta({
          description:
            '<p>A time interval. You can use <code>timeoutInMinutes</code> so that IoT Analytics can batch up late data notifications that have been generated since the last execution. IoT Analytics sends one batch of notifications to Amazon CloudWatch Events at one time.</p> <p>For more information about how to write a timestamp expression, see <a href="https://prestodb.io/docs/0.172/functions/datetime.html">Date and Time Functions and Operators</a>, in the <i>Presto 0.172 Documentation</i>.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>A structure that contains the configuration information of a delta time session window.</p> <p> <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html"> <code>DeltaTime</code> </a> specifies a time interval. You can use <code>DeltaTime</code> to create dataset contents with data that has arrived in the data store since the last execution. For an example of <code>DeltaTime</code>, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/automate-create-dataset.html#automate-example6"> Creating a SQL dataset with a delta window (CLI)</a> in the <i>IoT Analytics User Guide</i>.</p>',
  })

export type DeltaTimeSessionWindowConfiguration = z.infer<
  typeof DeltaTimeSessionWindowConfigurationSchema
>

export const LateDataRuleConfigurationSchema = z
  .object({
    deltaTimeSessionWindowConfiguration: z
      .intersection(
        DeltaTimeSessionWindowConfigurationSchema,
        z
          .any()
          .meta({
            description: 'The information needed to configure a delta time session window.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The information needed to configure a delta time session window.' })

export type LateDataRuleConfiguration = z.infer<typeof LateDataRuleConfigurationSchema>

export const LateDataRuleSchema = z
  .object({
    ruleName: z
      .intersection(
        LateDataRuleNameSchema,
        z.any().meta({ description: 'The name of the late data rule.' }),
      )
      .exactOptional(),
    ruleConfiguration: z.intersection(
      LateDataRuleConfigurationSchema,
      z.any().meta({ description: 'The information needed to configure the late data rule.' }),
    ),
  })
  .meta({
    description:
      'A structure that contains the name and configuration information of a late data rule.',
  })

export type LateDataRule = z.infer<typeof LateDataRuleSchema>

export const DatasetContentVersionSchema = z.string().min(7).max(36)

export type DatasetContentVersion = z.infer<typeof DatasetContentVersionSchema>

export const CreateDatasetContentResponseSchema = z.object({
  versionId: z
    .intersection(
      DatasetContentVersionSchema,
      z
        .any()
        .meta({ description: 'The version ID of the dataset contents that are being created.' }),
    )
    .exactOptional(),
})

export type CreateDatasetContentResponse = z.infer<typeof CreateDatasetContentResponseSchema>

export const DatastoreNameSchema = z
  .string()
  .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
  .min(1)
  .max(128)

export type DatastoreName = z.infer<typeof DatastoreNameSchema>

export const DatastoreArnSchema = z.string()

export type DatastoreArn = z.infer<typeof DatastoreArnSchema>

export const CreateDatastoreResponseSchema = z.object({
  datastoreName: z
    .intersection(DatastoreNameSchema, z.any().meta({ description: 'The name of the data store.' }))
    .exactOptional(),
  datastoreArn: z
    .intersection(DatastoreArnSchema, z.any().meta({ description: 'The ARN of the data store.' }))
    .exactOptional(),
  retentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z.any().meta({ description: 'How long, in days, message data is kept for the data store.' }),
    )
    .exactOptional(),
})

export type CreateDatastoreResponse = z.infer<typeof CreateDatastoreResponseSchema>

export const ServiceManagedDatastoreS3StorageSchema = z
  .object({})
  .meta({
    description:
      "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
  })

export type ServiceManagedDatastoreS3Storage = z.infer<
  typeof ServiceManagedDatastoreS3StorageSchema
>

export const CustomerManagedDatastoreS3StorageSchema = z
  .object({
    bucket: z.intersection(
      BucketNameSchema,
      z.any().meta({ description: 'The name of the Amazon S3 bucket where your data is stored.' }),
    ),
    keyPrefix: z
      .intersection(
        S3KeyPrefixSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/).',
          }),
      )
      .exactOptional(),
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
        }),
    ),
  })
  .meta({
    description:
      "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
  })

export type CustomerManagedDatastoreS3Storage = z.infer<
  typeof CustomerManagedDatastoreS3StorageSchema
>

export const IotSiteWiseCustomerManagedDatastoreS3StorageSchema = z
  .object({
    bucket: z.intersection(
      BucketNameSchema,
      z
        .any()
        .meta({ description: ' The name of the Amazon S3 bucket where your data is stored. ' }),
    ),
    keyPrefix: z
      .intersection(
        S3KeyPrefixSchema,
        z
          .any()
          .meta({
            description:
              ' (Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
  })

export type IotSiteWiseCustomerManagedDatastoreS3Storage = z.infer<
  typeof IotSiteWiseCustomerManagedDatastoreS3StorageSchema
>

export const DatastoreIotSiteWiseMultiLayerStorageSchema = z
  .object({
    customerManagedS3Storage: z.intersection(
      IotSiteWiseCustomerManagedDatastoreS3StorageSchema,
      z
        .any()
        .meta({
          description:
            ' Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. ',
        }),
    ),
  })
  .meta({
    description:
      " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
  })

export type DatastoreIotSiteWiseMultiLayerStorage = z.infer<
  typeof DatastoreIotSiteWiseMultiLayerStorageSchema
>

export const JsonConfigurationSchema = z
  .object({})
  .meta({ description: 'Contains the configuration information of the JSON format.' })

export type JsonConfiguration = z.infer<typeof JsonConfigurationSchema>

export const ColumnNameSchema = z
  .string()
  .regex(/^[A-Za-z_]([A-Za-z0-9]*|[A-Za-z0-9][A-Za-z0-9_]*)$/)
  .min(1)
  .max(255)

export type ColumnName = z.infer<typeof ColumnNameSchema>

export const ColumnDataTypeSchema = z.string().min(1).max(131072)

export type ColumnDataType = z.infer<typeof ColumnDataTypeSchema>

export const ColumnSchema = z
  .object({
    name: z.intersection(
      ColumnNameSchema,
      z.any().meta({ description: 'The name of the column.' }),
    ),
    type: z.intersection(
      ColumnDataTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of data. For more information about the supported data types, see <a href="https://docs.aws.amazon.com/glue/latest/dg/aws-glue-api-common.html">Common data types</a> in the <i>Glue Developer Guide</i>.',
        }),
    ),
  })
  .meta({ description: 'Contains information about a column that stores your data.' })

export type Column = z.infer<typeof ColumnSchema>

export const ColumnsSchema = z.array(ColumnSchema)

export type Columns = z.infer<typeof ColumnsSchema>

export const SchemaDefinitionSchema = z
  .object({
    columns: z
      .intersection(
        ColumnsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies one or more columns that store your data.</p> <p>Each schema can have up to 100 columns. Each column can have up to 100 nested types.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information needed to define a schema.' })

export type SchemaDefinition = z.infer<typeof SchemaDefinitionSchema>

export const ParquetConfigurationSchema = z
  .object({
    schemaDefinition: z
      .intersection(
        SchemaDefinitionSchema,
        z.any().meta({ description: 'Information needed to define a schema.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration information of the Parquet format.' })

export type ParquetConfiguration = z.infer<typeof ParquetConfigurationSchema>

export const PartitionAttributeNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_]+$/)
  .min(1)
  .max(128)

export type PartitionAttributeName = z.infer<typeof PartitionAttributeNameSchema>

export const PartitionSchema = z
  .object({
    attributeName: z.intersection(
      PartitionAttributeNameSchema,
      z
        .any()
        .meta({ description: ' The name of the attribute that defines a partition dimension. ' }),
    ),
  })
  .meta({ description: ' A partition dimension defined by an attribute. ' })

export type Partition = z.infer<typeof PartitionSchema>

export const TimestampFormatSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\s\[\]_,.'\/:-]*$/)
  .min(1)
  .max(50)

export type TimestampFormat = z.infer<typeof TimestampFormatSchema>

export const TimestampPartitionSchema = z
  .object({
    attributeName: z.intersection(
      PartitionAttributeNameSchema,
      z
        .any()
        .meta({ description: ' The attribute name of the partition defined by a timestamp. ' }),
    ),
    timestampFormat: z
      .intersection(
        TimestampFormatSchema,
        z
          .any()
          .meta({
            description:
              ' The timestamp format of a partition defined by a timestamp. The default format is seconds since epoch (January 1, 1970 at midnight UTC time). ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' A partition dimension defined by a timestamp attribute. ' })

export type TimestampPartition = z.infer<typeof TimestampPartitionSchema>

export const DatastorePartitionSchema = z
  .object({
    attributePartition: z
      .intersection(
        PartitionSchema,
        z
          .any()
          .meta({
            description: ' A partition dimension defined by an <code>attributeName</code>. ',
          }),
      )
      .exactOptional(),
    timestampPartition: z
      .intersection(
        TimestampPartitionSchema,
        z.any().meta({ description: ' A partition dimension defined by a timestamp attribute. ' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' A single dimension to partition a data store. The dimension must be an <code>AttributePartition</code> or a <code>TimestampPartition</code>. ',
  })

export type DatastorePartition = z.infer<typeof DatastorePartitionSchema>

export const PartitionsSchema = z.array(DatastorePartitionSchema).min(0).max(25)

export type Partitions = z.infer<typeof PartitionsSchema>

export const PipelineNameSchema = z
  .string()
  .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
  .min(1)
  .max(128)

export type PipelineName = z.infer<typeof PipelineNameSchema>

export const PipelineArnSchema = z.string()

export type PipelineArn = z.infer<typeof PipelineArnSchema>

export const CreatePipelineResponseSchema = z.object({
  pipelineName: z
    .intersection(PipelineNameSchema, z.any().meta({ description: 'The name of the pipeline.' }))
    .exactOptional(),
  pipelineArn: z
    .intersection(PipelineArnSchema, z.any().meta({ description: 'The ARN of the pipeline.' }))
    .exactOptional(),
})

export type CreatePipelineResponse = z.infer<typeof CreatePipelineResponseSchema>

export const ActivityNameSchema = z.string().min(1).max(128)

export type ActivityName = z.infer<typeof ActivityNameSchema>

export const ChannelActivitySchema = z
  .object({
    name: z.intersection(
      ActivityNameSchema,
      z.any().meta({ description: 'The name of the channel activity.' }),
    ),
    channelName: z.intersection(
      ChannelNameSchema,
      z
        .any()
        .meta({ description: 'The name of the channel from which the messages are processed.' }),
    ),
    next: z
      .intersection(
        ActivityNameSchema,
        z.any().meta({ description: 'The next activity in the pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The activity that determines the source of the messages to be processed.' })

export type ChannelActivity = z.infer<typeof ChannelActivitySchema>

export const LambdaNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9_-]+$/)
  .min(1)
  .max(64)

export type LambdaName = z.infer<typeof LambdaNameSchema>

export const ActivityBatchSizeSchema = z.int().min(1).max(1000)

export type ActivityBatchSize = z.infer<typeof ActivityBatchSizeSchema>

export const LambdaActivitySchema = z
  .object({
    name: z.intersection(
      ActivityNameSchema,
      z.any().meta({ description: 'The name of the lambda activity.' }),
    ),
    lambdaName: z.intersection(
      LambdaNameSchema,
      z.any().meta({ description: 'The name of the Lambda function that is run on the message.' }),
    ),
    batchSize: z.intersection(
      ActivityBatchSizeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of messages passed to the Lambda function for processing.</p> <p>The Lambda function must be able to process all of these messages within five minutes, which is the maximum timeout duration for Lambda functions.</p>',
        }),
    ),
    next: z
      .intersection(
        ActivityNameSchema,
        z.any().meta({ description: 'The next activity in the pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An activity that runs a Lambda function to modify the message.' })

export type LambdaActivity = z.infer<typeof LambdaActivitySchema>

export const DatastoreActivitySchema = z
  .object({
    name: z.intersection(
      ActivityNameSchema,
      z.any().meta({ description: 'The name of the datastore activity.' }),
    ),
    datastoreName: z.intersection(
      DatastoreNameSchema,
      z
        .any()
        .meta({ description: 'The name of the data store where processed messages are stored.' }),
    ),
  })
  .meta({ description: 'The datastore activity that specifies where to store the processed data.' })

export type DatastoreActivity = z.infer<typeof DatastoreActivitySchema>

export const AttributeNameSchema = z.string().min(1).max(256)

export type AttributeName = z.infer<typeof AttributeNameSchema>

export const AttributeNameMappingSchema = z.record(z.string(), AttributeNameSchema)

export type AttributeNameMapping = z.infer<typeof AttributeNameMappingSchema>

export const AddAttributesActivitySchema = z
  .object({
    name: z.intersection(
      ActivityNameSchema,
      z.any().meta({ description: 'The name of the addAttributes activity.' }),
    ),
    attributes: z.intersection(
      AttributeNameMappingSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of 1-50 <code>AttributeNameMapping</code> objects that map an existing attribute to a new attribute.</p> <note> <p>The existing attributes remain in the message, so if you want to remove the originals, use <code>RemoveAttributeActivity</code>.</p> </note>',
        }),
    ),
    next: z
      .intersection(
        ActivityNameSchema,
        z.any().meta({ description: 'The next activity in the pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An activity that adds other attributes based on existing attributes in the message.',
  })

export type AddAttributesActivity = z.infer<typeof AddAttributesActivitySchema>

export const AttributeNamesSchema = z.array(AttributeNameSchema).min(1).max(50)

export type AttributeNames = z.infer<typeof AttributeNamesSchema>

export const RemoveAttributesActivitySchema = z
  .object({
    name: z.intersection(
      ActivityNameSchema,
      z.any().meta({ description: 'The name of the <code>removeAttributes</code> activity.' }),
    ),
    attributes: z.intersection(
      AttributeNamesSchema,
      z.any().meta({ description: 'A list of 1-50 attributes to remove from the message.' }),
    ),
    next: z
      .intersection(
        ActivityNameSchema,
        z.any().meta({ description: 'The next activity in the pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An activity that removes attributes from a message.' })

export type RemoveAttributesActivity = z.infer<typeof RemoveAttributesActivitySchema>

export const SelectAttributesActivitySchema = z
  .object({
    name: z.intersection(
      ActivityNameSchema,
      z.any().meta({ description: 'The name of the <code>selectAttributes</code> activity.' }),
    ),
    attributes: z.intersection(
      AttributeNamesSchema,
      z.any().meta({ description: 'A list of the attributes to select from the message.' }),
    ),
    next: z
      .intersection(
        ActivityNameSchema,
        z.any().meta({ description: 'The next activity in the pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Used to create a new message using only the specified attributes from the original message.',
  })

export type SelectAttributesActivity = z.infer<typeof SelectAttributesActivitySchema>

export const FilterExpressionSchema = z.string().min(1).max(256)

export type FilterExpression = z.infer<typeof FilterExpressionSchema>

export const FilterActivitySchema = z
  .object({
    name: z.intersection(
      ActivityNameSchema,
      z.any().meta({ description: 'The name of the filter activity.' }),
    ),
    filter: z.intersection(
      FilterExpressionSchema,
      z
        .any()
        .meta({
          description:
            'An expression that looks like a SQL WHERE clause that must return a Boolean value. Messages that satisfy the condition are passed to the next activity. ',
        }),
    ),
    next: z
      .intersection(
        ActivityNameSchema,
        z.any().meta({ description: 'The next activity in the pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An activity that filters a message based on its attributes.' })

export type FilterActivity = z.infer<typeof FilterActivitySchema>

export const MathExpressionSchema = z.string().min(1).max(256)

export type MathExpression = z.infer<typeof MathExpressionSchema>

export const MathActivitySchema = z
  .object({
    name: z.intersection(
      ActivityNameSchema,
      z.any().meta({ description: 'The name of the math activity.' }),
    ),
    attribute: z.intersection(
      AttributeNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the attribute that contains the result of the math operation.',
        }),
    ),
    math: z.intersection(
      MathExpressionSchema,
      z
        .any()
        .meta({
          description:
            'An expression that uses one or more existing attributes and must return an integer value.',
        }),
    ),
    next: z
      .intersection(
        ActivityNameSchema,
        z.any().meta({ description: 'The next activity in the pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An activity that computes an arithmetic expression using the message's attributes.",
  })

export type MathActivity = z.infer<typeof MathActivitySchema>

export const DeviceRegistryEnrichActivitySchema = z
  .object({
    name: z.intersection(
      ActivityNameSchema,
      z.any().meta({ description: 'The name of the <code>deviceRegistryEnrich</code> activity.' }),
    ),
    attribute: z.intersection(
      AttributeNameSchema,
      z.any().meta({ description: 'The name of the attribute that is added to the message.' }),
    ),
    thingName: z.intersection(
      AttributeNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the IoT device whose registry information is added to the message.',
        }),
    ),
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            "The ARN of the role that allows access to the device's registry information.",
        }),
    ),
    next: z
      .intersection(
        ActivityNameSchema,
        z.any().meta({ description: 'The next activity in the pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An activity that adds data from the IoT device registry to your message.' })

export type DeviceRegistryEnrichActivity = z.infer<typeof DeviceRegistryEnrichActivitySchema>

export const DeviceShadowEnrichActivitySchema = z
  .object({
    name: z.intersection(
      ActivityNameSchema,
      z.any().meta({ description: 'The name of the <code>deviceShadowEnrich</code> activity.' }),
    ),
    attribute: z.intersection(
      AttributeNameSchema,
      z.any().meta({ description: 'The name of the attribute that is added to the message.' }),
    ),
    thingName: z.intersection(
      AttributeNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the IoT device whose shadow information is added to the message.',
        }),
    ),
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({ description: "The ARN of the role that allows access to the device's shadow." }),
    ),
    next: z
      .intersection(
        ActivityNameSchema,
        z.any().meta({ description: 'The next activity in the pipeline.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An activity that adds information from the IoT Device Shadow service to a message.',
  })

export type DeviceShadowEnrichActivity = z.infer<typeof DeviceShadowEnrichActivitySchema>

export const PipelineActivitySchema = z
  .object({
    channel: z
      .intersection(
        ChannelActivitySchema,
        z.any().meta({ description: 'Determines the source of the messages to be processed.' }),
      )
      .exactOptional(),
    lambda: z
      .intersection(
        LambdaActivitySchema,
        z.any().meta({ description: 'Runs a Lambda function to modify the message.' }),
      )
      .exactOptional(),
    datastore: z
      .intersection(
        DatastoreActivitySchema,
        z.any().meta({ description: 'Specifies where to store the processed message data.' }),
      )
      .exactOptional(),
    addAttributes: z
      .intersection(
        AddAttributesActivitySchema,
        z
          .any()
          .meta({
            description: 'Adds other attributes based on existing attributes in the message.',
          }),
      )
      .exactOptional(),
    removeAttributes: z
      .intersection(
        RemoveAttributesActivitySchema,
        z.any().meta({ description: 'Removes attributes from a message.' }),
      )
      .exactOptional(),
    selectAttributes: z
      .intersection(
        SelectAttributesActivitySchema,
        z
          .any()
          .meta({
            description:
              'Used to create a new message using only the specified attributes from the original message. ',
          }),
      )
      .exactOptional(),
    filter: z
      .intersection(
        FilterActivitySchema,
        z.any().meta({ description: 'Filters a message based on its attributes.' }),
      )
      .exactOptional(),
    math: z
      .intersection(
        MathActivitySchema,
        z
          .any()
          .meta({
            description:
              "Computes an arithmetic expression using the message's attributes and adds it to the message.",
          }),
      )
      .exactOptional(),
    deviceRegistryEnrich: z
      .intersection(
        DeviceRegistryEnrichActivitySchema,
        z.any().meta({ description: 'Adds data from the IoT device registry to your message.' }),
      )
      .exactOptional(),
    deviceShadowEnrich: z
      .intersection(
        DeviceShadowEnrichActivitySchema,
        z
          .any()
          .meta({
            description: 'Adds information from the IoT Device Shadow service to a message.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An activity that performs a transformation on a message.' })

export type PipelineActivity = z.infer<typeof PipelineActivitySchema>

export const ChannelStorageSchema = z
  .object({
    serviceManagedS3: z
      .intersection(
        ServiceManagedChannelS3StorageSchema,
        z
          .any()
          .meta({
            description:
              "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
          }),
      )
      .exactOptional(),
    customerManagedS3: z
      .intersection(
        CustomerManagedChannelS3StorageSchema,
        z
          .any()
          .meta({
            description:
              "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
  })

export type ChannelStorage = z.infer<typeof ChannelStorageSchema>

export const ChannelStatusSchema = z.enum(['CREATING', 'ACTIVE', 'DELETING'])

export type ChannelStatus = z.infer<typeof ChannelStatusSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ChannelSchema = z
  .object({
    name: z
      .intersection(ChannelNameSchema, z.any().meta({ description: 'The name of the channel.' }))
      .exactOptional(),
    storage: z
      .intersection(
        ChannelStorageSchema,
        z
          .any()
          .meta({
            description:
              "Where channel data is stored. You can choose one of <code>serviceManagedS3</code> or <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. You can't change this storage option after the channel is created.",
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(ChannelArnSchema, z.any().meta({ description: 'The ARN of the channel.' }))
      .exactOptional(),
    status: z
      .intersection(
        ChannelStatusSchema,
        z.any().meta({ description: 'The status of the channel.' }),
      )
      .exactOptional(),
    retentionPeriod: z
      .intersection(
        RetentionPeriodSchema,
        z.any().meta({ description: 'How long, in days, message data is kept for the channel.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(TimestampSchema, z.any().meta({ description: 'When the channel was created.' }))
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the channel was last updated.' }),
      )
      .exactOptional(),
    lastMessageArrivalTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time when a new message arrived in the channel.</p> <p>IoT Analytics updates this value at most once per minute for one channel. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A collection of data from an MQTT topic. Channels archive the raw, unprocessed messages before publishing the data to a pipeline.',
  })

export type Channel = z.infer<typeof ChannelSchema>

export const SizeInBytesSchema = z.number()

export type SizeInBytes = z.infer<typeof SizeInBytesSchema>

export const EstimatedResourceSizeSchema = z
  .object({
    estimatedSizeInBytes: z
      .intersection(
        SizeInBytesSchema,
        z.any().meta({ description: 'The estimated size of the resource, in bytes.' }),
      )
      .exactOptional(),
    estimatedOn: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time when the estimate of the size of the resource was made.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The estimated size of the resource.' })

export type EstimatedResourceSize = z.infer<typeof EstimatedResourceSizeSchema>

export const ChannelStatisticsSchema = z
  .object({
    size: z
      .intersection(
        EstimatedResourceSizeSchema,
        z.any().meta({ description: 'The estimated size of the channel.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Statistics information about the channel.' })

export type ChannelStatistics = z.infer<typeof ChannelStatisticsSchema>

export const DescribeChannelResponseSchema = z.object({
  channel: z
    .intersection(
      ChannelSchema,
      z.any().meta({ description: 'An object that contains information about the channel.' }),
    )
    .exactOptional(),
  statistics: z
    .intersection(
      ChannelStatisticsSchema,
      z
        .any()
        .meta({
          description:
            'Statistics about the channel. Included if the <code>includeStatistics</code> parameter is set to <code>true</code> in the request.',
        }),
    )
    .exactOptional(),
})

export type DescribeChannelResponse = z.infer<typeof DescribeChannelResponseSchema>

export const DatasetActionsSchema = z.array(DatasetActionSchema).length(1)

export type DatasetActions = z.infer<typeof DatasetActionsSchema>

export const DatasetTriggersSchema = z.array(DatasetTriggerSchema).min(0).max(5)

export type DatasetTriggers = z.infer<typeof DatasetTriggersSchema>

export const DatasetContentDeliveryRulesSchema = z
  .array(DatasetContentDeliveryRuleSchema)
  .min(0)
  .max(20)

export type DatasetContentDeliveryRules = z.infer<typeof DatasetContentDeliveryRulesSchema>

export const DatasetStatusSchema = z.enum(['CREATING', 'ACTIVE', 'DELETING'])

export type DatasetStatus = z.infer<typeof DatasetStatusSchema>

export const VersioningConfigurationSchema = z
  .object({
    unlimited: z
      .intersection(
        UnlimitedVersioningSchema,
        z.any().meta({ description: 'If true, unlimited versions of dataset contents are kept.' }),
      )
      .exactOptional(),
    maxVersions: z
      .intersection(
        MaxVersionsSchema,
        z
          .any()
          .meta({
            description:
              'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the versioning of dataset contents.' })

export type VersioningConfiguration = z.infer<typeof VersioningConfigurationSchema>

export const LateDataRulesSchema = z.array(LateDataRuleSchema).length(1)

export type LateDataRules = z.infer<typeof LateDataRulesSchema>

export const DatasetSchema = z
  .object({
    name: z
      .intersection(DatasetNameSchema, z.any().meta({ description: 'The name of the dataset.' }))
      .exactOptional(),
    arn: z
      .intersection(DatasetArnSchema, z.any().meta({ description: 'The ARN of the dataset.' }))
      .exactOptional(),
    actions: z
      .intersection(
        DatasetActionsSchema,
        z
          .any()
          .meta({
            description:
              'The <code>DatasetAction</code> objects that automatically create the dataset contents.',
          }),
      )
      .exactOptional(),
    triggers: z
      .intersection(
        DatasetTriggersSchema,
        z
          .any()
          .meta({
            description:
              'The <code>DatasetTrigger</code> objects that specify when the dataset is automatically updated.',
          }),
      )
      .exactOptional(),
    contentDeliveryRules: z
      .intersection(
        DatasetContentDeliveryRulesSchema,
        z
          .any()
          .meta({
            description:
              'When dataset contents are created they are delivered to destinations specified here.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DatasetStatusSchema,
        z.any().meta({ description: 'The status of the dataset.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(TimestampSchema, z.any().meta({ description: 'When the dataset was created.' }))
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time the dataset was updated.' }),
      )
      .exactOptional(),
    retentionPeriod: z
      .intersection(
        RetentionPeriodSchema,
        z
          .any()
          .meta({
            description: 'Optional. How long, in days, message data is kept for the dataset.',
          }),
      )
      .exactOptional(),
    versioningConfiguration: z
      .intersection(
        VersioningConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'Optional. How many versions of dataset contents are kept. If not specified or set to null, only the latest version plus the latest succeeded version (if they are different) are kept for the time period specified by the <code>retentionPeriod</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions"> Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
          }),
      )
      .exactOptional(),
    lateDataRules: z
      .intersection(
        LateDataRulesSchema,
        z
          .any()
          .meta({
            description:
              'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a dataset.' })

export type Dataset = z.infer<typeof DatasetSchema>

export const DescribeDatasetResponseSchema = z.object({
  dataset: z
    .intersection(
      DatasetSchema,
      z.any().meta({ description: 'An object that contains information about the dataset.' }),
    )
    .exactOptional(),
})

export type DescribeDatasetResponse = z.infer<typeof DescribeDatasetResponseSchema>

export const DatastoreStorageSchema = z
  .object({
    serviceManagedS3: z
      .intersection(
        ServiceManagedDatastoreS3StorageSchema,
        z
          .any()
          .meta({
            description:
              "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
          }),
      )
      .exactOptional(),
    customerManagedS3: z
      .intersection(
        CustomerManagedDatastoreS3StorageSchema,
        z
          .any()
          .meta({
            description:
              "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
          }),
      )
      .exactOptional(),
    iotSiteWiseMultiLayerStorage: z
      .intersection(
        DatastoreIotSiteWiseMultiLayerStorageSchema,
        z
          .any()
          .meta({
            description:
              " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
  })

export type DatastoreStorage = z.infer<typeof DatastoreStorageSchema>

export const DatastoreStatusSchema = z.enum(['CREATING', 'ACTIVE', 'DELETING'])

export type DatastoreStatus = z.infer<typeof DatastoreStatusSchema>

export const FileFormatConfigurationSchema = z
  .object({
    jsonConfiguration: z
      .intersection(
        JsonConfigurationSchema,
        z.any().meta({ description: 'Contains the configuration information of the JSON format.' }),
      )
      .exactOptional(),
    parquetConfiguration: z
      .intersection(
        ParquetConfigurationSchema,
        z
          .any()
          .meta({ description: 'Contains the configuration information of the Parquet format.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
  })

export type FileFormatConfiguration = z.infer<typeof FileFormatConfigurationSchema>

export const DatastorePartitionsSchema = z
  .object({
    partitions: z
      .intersection(
        PartitionsSchema,
        z.any().meta({ description: ' A list of partition dimensions in a data store. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Contains information about the partition dimensions in a data store. ' })

export type DatastorePartitions = z.infer<typeof DatastorePartitionsSchema>

export const DatastoreSchema = z
  .object({
    name: z
      .intersection(
        DatastoreNameSchema,
        z.any().meta({ description: 'The name of the data store.' }),
      )
      .exactOptional(),
    storage: z
      .intersection(
        DatastoreStorageSchema,
        z
          .any()
          .meta({
            description:
              "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
          }),
      )
      .exactOptional(),
    arn: z
      .intersection(DatastoreArnSchema, z.any().meta({ description: 'The ARN of the data store.' }))
      .exactOptional(),
    status: z
      .intersection(
        DatastoreStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>The status of a data store:</p> <dl> <dt>CREATING</dt> <dd> <p>The data store is being created.</p> </dd> <dt>ACTIVE</dt> <dd> <p>The data store has been created and can be used.</p> </dd> <dt>DELETING</dt> <dd> <p>The data store is being deleted.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    retentionPeriod: z
      .intersection(
        RetentionPeriodSchema,
        z
          .any()
          .meta({
            description:
              'How long, in days, message data is kept for the data store. When <code>customerManagedS3</code> storage is selected, this parameter is ignored.',
          }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the data store was created.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time the data store was updated.' }),
      )
      .exactOptional(),
    lastMessageArrivalTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time when a new message arrived in the data store.</p> <p>IoT Analytics updates this value at most once per minute for Amazon Simple Storage Service one data store. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
          }),
      )
      .exactOptional(),
    fileFormatConfiguration: z
      .intersection(
        FileFormatConfigurationSchema,
        z
          .any()
          .meta({
            description:
              '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
          }),
      )
      .exactOptional(),
    datastorePartitions: z
      .intersection(
        DatastorePartitionsSchema,
        z
          .any()
          .meta({
            description: ' Contains information about the partition dimensions in a data store. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about a data store.' })

export type Datastore = z.infer<typeof DatastoreSchema>

export const DatastoreStatisticsSchema = z
  .object({
    size: z
      .intersection(
        EstimatedResourceSizeSchema,
        z.any().meta({ description: 'The estimated size of the data store.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Statistical information about the data store.' })

export type DatastoreStatistics = z.infer<typeof DatastoreStatisticsSchema>

export const DescribeDatastoreResponseSchema = z.object({
  datastore: z
    .intersection(
      DatastoreSchema,
      z.any().meta({ description: 'Information about the data store.' }),
    )
    .exactOptional(),
  statistics: z
    .intersection(
      DatastoreStatisticsSchema,
      z
        .any()
        .meta({
          description:
            'Additional statistical information about the data store. Included if the <code>includeStatistics</code> parameter is set to <code>true</code> in the request.',
        }),
    )
    .exactOptional(),
})

export type DescribeDatastoreResponse = z.infer<typeof DescribeDatastoreResponseSchema>

export const LoggingLevelSchema = z.literal('ERROR')

export type LoggingLevel = z.infer<typeof LoggingLevelSchema>

export const LoggingEnabledSchema = z.boolean()

export type LoggingEnabled = z.infer<typeof LoggingEnabledSchema>

export const LoggingOptionsSchema = z
  .object({
    roleArn: z.intersection(
      RoleArnSchema,
      z
        .any()
        .meta({
          description:
            'The ARN of the role that grants permission to IoT Analytics to perform logging.',
        }),
    ),
    level: z.intersection(
      LoggingLevelSchema,
      z.any().meta({ description: 'The logging level. Currently, only ERROR is supported.' }),
    ),
    enabled: z.intersection(
      LoggingEnabledSchema,
      z.any().meta({ description: 'If true, logging is enabled for IoT Analytics.' }),
    ),
  })
  .meta({ description: 'Information about logging options.' })

export type LoggingOptions = z.infer<typeof LoggingOptionsSchema>

export const DescribeLoggingOptionsResponseSchema = z.object({
  loggingOptions: z
    .intersection(
      LoggingOptionsSchema,
      z.any().meta({ description: 'The current settings of the IoT Analytics logging options.' }),
    )
    .exactOptional(),
})

export type DescribeLoggingOptionsResponse = z.infer<typeof DescribeLoggingOptionsResponseSchema>

export const PipelineActivitiesSchema = z.array(PipelineActivitySchema).min(1).max(25)

export type PipelineActivities = z.infer<typeof PipelineActivitiesSchema>

export const ReprocessingIdSchema = z.string()

export type ReprocessingId = z.infer<typeof ReprocessingIdSchema>

export const ReprocessingStatusSchema = z.enum(['RUNNING', 'SUCCEEDED', 'CANCELLED', 'FAILED'])

export type ReprocessingStatus = z.infer<typeof ReprocessingStatusSchema>

export const ReprocessingSummarySchema = z
  .object({
    id: z
      .intersection(
        ReprocessingIdSchema,
        z
          .any()
          .meta({
            description:
              'The <code>reprocessingId</code> returned by <code>StartPipelineReprocessing</code>.',
          }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ReprocessingStatusSchema,
        z.any().meta({ description: 'The status of the pipeline reprocessing.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the pipeline reprocessing was created.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about pipeline reprocessing.' })

export type ReprocessingSummary = z.infer<typeof ReprocessingSummarySchema>

export const ReprocessingSummariesSchema = z.array(ReprocessingSummarySchema)

export type ReprocessingSummaries = z.infer<typeof ReprocessingSummariesSchema>

export const PipelineSchema = z
  .object({
    name: z
      .intersection(PipelineNameSchema, z.any().meta({ description: 'The name of the pipeline.' }))
      .exactOptional(),
    arn: z
      .intersection(PipelineArnSchema, z.any().meta({ description: 'The ARN of the pipeline.' }))
      .exactOptional(),
    activities: z
      .intersection(
        PipelineActivitiesSchema,
        z
          .any()
          .meta({ description: 'The activities that perform transformations on the messages.' }),
      )
      .exactOptional(),
    reprocessingSummaries: z
      .intersection(
        ReprocessingSummariesSchema,
        z.any().meta({ description: 'A summary of information about the pipeline reprocessing.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the pipeline was created.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time the pipeline was updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a pipeline.' })

export type Pipeline = z.infer<typeof PipelineSchema>

export const DescribePipelineResponseSchema = z.object({
  pipeline: z
    .intersection(
      PipelineSchema,
      z
        .any()
        .meta({
          description:
            'A <code>Pipeline</code> object that contains information about the pipeline.',
        }),
    )
    .exactOptional(),
})

export type DescribePipelineResponse = z.infer<typeof DescribePipelineResponseSchema>

export const PresignedURISchema = z.string()

export type PresignedURI = z.infer<typeof PresignedURISchema>

export const DatasetEntrySchema = z
  .object({
    entryName: z
      .intersection(EntryNameSchema, z.any().meta({ description: 'The name of the dataset item.' }))
      .exactOptional(),
    dataURI: z
      .intersection(
        PresignedURISchema,
        z.any().meta({ description: 'The presigned URI of the dataset item.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The reference to a dataset entry.' })

export type DatasetEntry = z.infer<typeof DatasetEntrySchema>

export const DatasetEntriesSchema = z.array(DatasetEntrySchema)

export type DatasetEntries = z.infer<typeof DatasetEntriesSchema>

export const DatasetContentStateSchema = z.enum(['CREATING', 'SUCCEEDED', 'FAILED'])

export type DatasetContentState = z.infer<typeof DatasetContentStateSchema>

export const ReasonSchema = z.string()

export type Reason = z.infer<typeof ReasonSchema>

export const DatasetContentStatusSchema = z
  .object({
    state: z
      .intersection(
        DatasetContentStateSchema,
        z
          .any()
          .meta({
            description:
              'The state of the dataset contents. Can be one of READY, CREATING, SUCCEEDED, or FAILED.',
          }),
      )
      .exactOptional(),
    reason: z
      .intersection(
        ReasonSchema,
        z.any().meta({ description: 'The reason the dataset contents are in this state.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The state of the dataset contents and the reason they are in this state.' })

export type DatasetContentStatus = z.infer<typeof DatasetContentStatusSchema>

export const GetDatasetContentResponseSchema = z.object({
  entries: z
    .intersection(
      DatasetEntriesSchema,
      z.any().meta({ description: 'A list of <code>DatasetEntry</code> objects.' }),
    )
    .exactOptional(),
  timestamp: z
    .intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time when the request was made.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      DatasetContentStatusSchema,
      z.any().meta({ description: 'The status of the dataset content.' }),
    )
    .exactOptional(),
})

export type GetDatasetContentResponse = z.infer<typeof GetDatasetContentResponseSchema>

export const ServiceManagedChannelS3StorageSummarySchema = z
  .object({})
  .meta({ description: 'Used to store channel data in an S3 bucket managed by IoT Analytics.' })

export type ServiceManagedChannelS3StorageSummary = z.infer<
  typeof ServiceManagedChannelS3StorageSummarySchema
>

export const CustomerManagedChannelS3StorageSummarySchema = z
  .object({
    bucket: z
      .intersection(
        BucketNameSchema,
        z.any().meta({ description: 'The name of the S3 bucket in which channel data is stored.' }),
      )
      .exactOptional(),
    keyPrefix: z
      .intersection(
        S3KeyPrefixSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) The prefix used to create the keys of the channel data objects. Each object in an S3 bucket has a key that is its unique identifier within the bucket (each object in a bucket has exactly one key). The prefix must end with a forward slash (/).',
          }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Used to store channel data in an S3 bucket that you manage.' })

export type CustomerManagedChannelS3StorageSummary = z.infer<
  typeof CustomerManagedChannelS3StorageSummarySchema
>

export const ChannelStorageSummarySchema = z
  .object({
    serviceManagedS3: z
      .intersection(
        ServiceManagedChannelS3StorageSummarySchema,
        z
          .any()
          .meta({
            description: 'Used to store channel data in an S3 bucket managed by IoT Analytics.',
          }),
      )
      .exactOptional(),
    customerManagedS3: z
      .intersection(
        CustomerManagedChannelS3StorageSummarySchema,
        z
          .any()
          .meta({ description: 'Used to store channel data in an S3 bucket that you manage.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Where channel data is stored.' })

export type ChannelStorageSummary = z.infer<typeof ChannelStorageSummarySchema>

export const ChannelSummarySchema = z
  .object({
    channelName: z
      .intersection(ChannelNameSchema, z.any().meta({ description: 'The name of the channel.' }))
      .exactOptional(),
    channelStorage: z
      .intersection(
        ChannelStorageSummarySchema,
        z.any().meta({ description: 'Where channel data is stored.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        ChannelStatusSchema,
        z.any().meta({ description: 'The status of the channel.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(TimestampSchema, z.any().meta({ description: 'When the channel was created.' }))
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time the channel was updated.' }),
      )
      .exactOptional(),
    lastMessageArrivalTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time when a new message arrived in the channel.</p> <p>IoT Analytics updates this value at most once per minute for one channel. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of information about a channel.' })

export type ChannelSummary = z.infer<typeof ChannelSummarySchema>

export const ChannelSummariesSchema = z.array(ChannelSummarySchema)

export type ChannelSummaries = z.infer<typeof ChannelSummariesSchema>

export const NextTokenSchema = z.string()

export type NextToken = z.infer<typeof NextTokenSchema>

export const ListChannelsResponseSchema = z.object({
  channelSummaries: z
    .intersection(
      ChannelSummariesSchema,
      z.any().meta({ description: 'A list of <code>ChannelSummary</code> objects.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListChannelsResponse = z.infer<typeof ListChannelsResponseSchema>

export const DatasetContentSummarySchema = z
  .object({
    version: z
      .intersection(
        DatasetContentVersionSchema,
        z.any().meta({ description: 'The version of the dataset contents.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DatasetContentStatusSchema,
        z.any().meta({ description: 'The status of the dataset contents.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The actual time the creation of the dataset contents was started.',
          }),
      )
      .exactOptional(),
    scheduleTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time the creation of the dataset contents was scheduled to start.',
          }),
      )
      .exactOptional(),
    completionTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description: 'The time the dataset content status was updated to SUCCEEDED or FAILED.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about dataset contents.' })

export type DatasetContentSummary = z.infer<typeof DatasetContentSummarySchema>

export const DatasetContentSummariesSchema = z.array(DatasetContentSummarySchema)

export type DatasetContentSummaries = z.infer<typeof DatasetContentSummariesSchema>

export const ListDatasetContentsResponseSchema = z.object({
  datasetContentSummaries: z
    .intersection(
      DatasetContentSummariesSchema,
      z
        .any()
        .meta({
          description: 'Summary information about dataset contents that have been created.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListDatasetContentsResponse = z.infer<typeof ListDatasetContentsResponseSchema>

export const DatasetActionTypeSchema = z.enum(['QUERY', 'CONTAINER'])

export type DatasetActionType = z.infer<typeof DatasetActionTypeSchema>

export const DatasetActionSummarySchema = z
  .object({
    actionName: z
      .intersection(
        DatasetActionNameSchema,
        z
          .any()
          .meta({
            description:
              "The name of the action that automatically creates the dataset's contents.",
          }),
      )
      .exactOptional(),
    actionType: z
      .intersection(
        DatasetActionTypeSchema,
        z
          .any()
          .meta({
            description:
              "The type of action by which the dataset's contents are automatically created.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: "Information about the action that automatically creates the dataset's contents.",
  })

export type DatasetActionSummary = z.infer<typeof DatasetActionSummarySchema>

export const DatasetActionSummariesSchema = z.array(DatasetActionSummarySchema).length(1)

export type DatasetActionSummaries = z.infer<typeof DatasetActionSummariesSchema>

export const DatasetSummarySchema = z
  .object({
    datasetName: z
      .intersection(DatasetNameSchema, z.any().meta({ description: 'The name of the dataset.' }))
      .exactOptional(),
    status: z
      .intersection(
        DatasetStatusSchema,
        z.any().meta({ description: 'The status of the dataset.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time the dataset was created.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time the dataset was updated.' }),
      )
      .exactOptional(),
    triggers: z
      .intersection(
        DatasetTriggersSchema,
        z
          .any()
          .meta({
            description:
              'A list of triggers. A trigger causes dataset content to be populated at a specified time interval or when another dataset is populated. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects',
          }),
      )
      .exactOptional(),
    actions: z
      .intersection(
        DatasetActionSummariesSchema,
        z.any().meta({ description: 'A list of <code>DataActionSummary</code> objects.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of information about a dataset.' })

export type DatasetSummary = z.infer<typeof DatasetSummarySchema>

export const DatasetSummariesSchema = z.array(DatasetSummarySchema)

export type DatasetSummaries = z.infer<typeof DatasetSummariesSchema>

export const ListDatasetsResponseSchema = z.object({
  datasetSummaries: z
    .intersection(
      DatasetSummariesSchema,
      z.any().meta({ description: 'A list of <code>DatasetSummary</code> objects.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListDatasetsResponse = z.infer<typeof ListDatasetsResponseSchema>

export const ServiceManagedDatastoreS3StorageSummarySchema = z
  .object({})
  .meta({
    description: 'Contains information about the data store that is managed by IoT Analytics.',
  })

export type ServiceManagedDatastoreS3StorageSummary = z.infer<
  typeof ServiceManagedDatastoreS3StorageSummarySchema
>

export const CustomerManagedDatastoreS3StorageSummarySchema = z
  .object({
    bucket: z
      .intersection(
        BucketNameSchema,
        z
          .any()
          .meta({ description: 'The name of the Amazon S3 bucket where your data is stored.' }),
      )
      .exactOptional(),
    keyPrefix: z
      .intersection(
        S3KeyPrefixSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/).',
          }),
      )
      .exactOptional(),
    roleArn: z
      .intersection(
        RoleArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the role that grants IoT Analytics permission to interact with your Amazon S3 resources.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about the data store that you manage.' })

export type CustomerManagedDatastoreS3StorageSummary = z.infer<
  typeof CustomerManagedDatastoreS3StorageSummarySchema
>

export const IotSiteWiseCustomerManagedDatastoreS3StorageSummarySchema = z
  .object({
    bucket: z
      .intersection(
        BucketNameSchema,
        z
          .any()
          .meta({ description: ' The name of the Amazon S3 bucket where your data is stored. ' }),
      )
      .exactOptional(),
    keyPrefix: z
      .intersection(
        S3KeyPrefixSchema,
        z
          .any()
          .meta({
            description:
              ' (Optional) The prefix used to create the keys of the data store data objects. Each object in an Amazon S3 bucket has a key that is its unique identifier in the bucket. Each object in a bucket has exactly one key. The prefix must end with a forward slash (/). ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Contains information about the data store that you manage, which stores data used by IoT SiteWise. ',
  })

export type IotSiteWiseCustomerManagedDatastoreS3StorageSummary = z.infer<
  typeof IotSiteWiseCustomerManagedDatastoreS3StorageSummarySchema
>

export const DatastoreIotSiteWiseMultiLayerStorageSummarySchema = z
  .object({
    customerManagedS3Storage: z
      .intersection(
        IotSiteWiseCustomerManagedDatastoreS3StorageSummarySchema,
        z
          .any()
          .meta({
            description:
              'Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Contains information about the data store that you manage, which stores data used by IoT SiteWise. ',
  })

export type DatastoreIotSiteWiseMultiLayerStorageSummary = z.infer<
  typeof DatastoreIotSiteWiseMultiLayerStorageSummarySchema
>

export const DatastoreStorageSummarySchema = z
  .object({
    serviceManagedS3: z
      .intersection(
        ServiceManagedDatastoreS3StorageSummarySchema,
        z
          .any()
          .meta({
            description: 'Used to store data in an Amazon S3 bucket managed by IoT Analytics.',
          }),
      )
      .exactOptional(),
    customerManagedS3: z
      .intersection(
        CustomerManagedDatastoreS3StorageSummarySchema,
        z
          .any()
          .meta({
            description: 'Used to store data in an Amazon S3 bucket managed by IoT Analytics.',
          }),
      )
      .exactOptional(),
    iotSiteWiseMultiLayerStorage: z
      .intersection(
        DatastoreIotSiteWiseMultiLayerStorageSummarySchema,
        z
          .any()
          .meta({
            description:
              ' Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about your data store.' })

export type DatastoreStorageSummary = z.infer<typeof DatastoreStorageSummarySchema>

export const FileFormatTypeSchema = z.enum(['JSON', 'PARQUET'])

export type FileFormatType = z.infer<typeof FileFormatTypeSchema>

export const DatastoreSummarySchema = z
  .object({
    datastoreName: z
      .intersection(
        DatastoreNameSchema,
        z.any().meta({ description: 'The name of the data store.' }),
      )
      .exactOptional(),
    datastoreStorage: z
      .intersection(
        DatastoreStorageSummarySchema,
        z.any().meta({ description: 'Where data in a data store is stored.' }),
      )
      .exactOptional(),
    status: z
      .intersection(
        DatastoreStatusSchema,
        z.any().meta({ description: 'The status of the data store.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the data store was created.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The last time the data store was updated.' }),
      )
      .exactOptional(),
    lastMessageArrivalTime: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              '<p>The last time when a new message arrived in the data store.</p> <p>IoT Analytics updates this value at most once per minute for Amazon Simple Storage Service one data store. Hence, the <code>lastMessageArrivalTime</code> value is an approximation.</p> <p>This feature only applies to messages that arrived in the data store after October 23, 2020. </p>',
          }),
      )
      .exactOptional(),
    fileFormatType: z
      .intersection(
        FileFormatTypeSchema,
        z.any().meta({ description: 'The file format of the data in the data store.' }),
      )
      .exactOptional(),
    datastorePartitions: z
      .intersection(
        DatastorePartitionsSchema,
        z
          .any()
          .meta({
            description: ' Contains information about the partition dimensions in a data store. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of information about a data store.' })

export type DatastoreSummary = z.infer<typeof DatastoreSummarySchema>

export const DatastoreSummariesSchema = z.array(DatastoreSummarySchema)

export type DatastoreSummaries = z.infer<typeof DatastoreSummariesSchema>

export const ListDatastoresResponseSchema = z.object({
  datastoreSummaries: z
    .intersection(
      DatastoreSummariesSchema,
      z.any().meta({ description: 'A list of <code>DatastoreSummary</code> objects.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListDatastoresResponse = z.infer<typeof ListDatastoresResponseSchema>

export const PipelineSummarySchema = z
  .object({
    pipelineName: z
      .intersection(PipelineNameSchema, z.any().meta({ description: 'The name of the pipeline.' }))
      .exactOptional(),
    reprocessingSummaries: z
      .intersection(
        ReprocessingSummariesSchema,
        z.any().meta({ description: 'A summary of information about the pipeline reprocessing.' }),
      )
      .exactOptional(),
    creationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the pipeline was created.' }),
      )
      .exactOptional(),
    lastUpdateTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'When the pipeline was last updated.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of information about a pipeline.' })

export type PipelineSummary = z.infer<typeof PipelineSummarySchema>

export const PipelineSummariesSchema = z.array(PipelineSummarySchema)

export type PipelineSummaries = z.infer<typeof PipelineSummariesSchema>

export const ListPipelinesResponseSchema = z.object({
  pipelineSummaries: z
    .intersection(
      PipelineSummariesSchema,
      z.any().meta({ description: 'A list of <code>PipelineSummary</code> objects.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to retrieve the next set of results, or <code>null</code> if there are no more results.',
        }),
    )
    .exactOptional(),
})

export type ListPipelinesResponse = z.infer<typeof ListPipelinesResponseSchema>

export const TagListSchema = z.array(TagSchema).min(1).max(50)

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForResourceResponseSchema = z.object({
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'The tags (metadata) that you have assigned to the resource.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const MessagePayloadsSchema = z.array(MessagePayloadSchema).min(1).max(10)

export type MessagePayloads = z.infer<typeof MessagePayloadsSchema>

export const LogResultSchema = z.string()

export type LogResult = z.infer<typeof LogResultSchema>

export const RunPipelineActivityResponseSchema = z.object({
  payloads: z
    .intersection(
      MessagePayloadsSchema,
      z
        .any()
        .meta({
          description:
            'The enriched or transformed sample message payloads as base64-encoded strings. (The results of running the pipeline activity on each input sample message payload, encoded in base64.)',
        }),
    )
    .exactOptional(),
  logResult: z
    .intersection(
      LogResultSchema,
      z
        .any()
        .meta({
          description: 'In case the pipeline activity fails, the log message that is generated.',
        }),
    )
    .exactOptional(),
})

export type RunPipelineActivityResponse = z.infer<typeof RunPipelineActivityResponseSchema>

export const SampleChannelDataResponseSchema = z.object({
  payloads: z
    .intersection(
      MessagePayloadsSchema,
      z
        .any()
        .meta({
          description:
            'The list of message samples. Each sample message is returned as a base64-encoded string.',
        }),
    )
    .exactOptional(),
})

export type SampleChannelDataResponse = z.infer<typeof SampleChannelDataResponseSchema>

export const StartPipelineReprocessingResponseSchema = z.object({
  reprocessingId: z
    .intersection(
      ReprocessingIdSchema,
      z
        .any()
        .meta({ description: 'The ID of the pipeline reprocessing activity that was started.' }),
    )
    .exactOptional(),
})

export type StartPipelineReprocessingResponse = z.infer<
  typeof StartPipelineReprocessingResponseSchema
>

export const S3PathChannelMessageSchema = z
  .string()
  .regex(/^[a-zA-Z0-9\/_!'(){}\*\s\.\-\=\:]+$/)
  .min(1)
  .max(1024)

export type S3PathChannelMessage = z.infer<typeof S3PathChannelMessageSchema>

export const S3PathChannelMessagesSchema = z.array(S3PathChannelMessageSchema).min(1).max(100)

export type S3PathChannelMessages = z.infer<typeof S3PathChannelMessagesSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const MessagesSchema = z.array(MessageSchema)

export type Messages = z.infer<typeof MessagesSchema>

export const BatchPutMessageRequestSchema = z.object({
  channelName: z.intersection(
    ChannelNameSchema,
    z.any().meta({ description: 'The name of the channel where the messages are sent.' }),
  ),
  messages: z.intersection(
    MessagesSchema,
    z
      .any()
      .meta({
        description:
          '<p>The list of messages to be sent. Each message has the format: { "messageId": "string", "payload": "string"}.</p> <p>The field names of message payloads (data) that you send to IoT Analytics:</p> <ul> <li> <p>Must contain only alphanumeric characters and undescores (_). No other special characters are allowed.</p> </li> <li> <p>Must begin with an alphabetic character or single underscore (_).</p> </li> <li> <p>Cannot contain hyphens (-).</p> </li> <li> <p>In regular expression terms: "^[A-Za-z_]([A-Za-z0-9]*|[A-Za-z0-9][A-Za-z0-9_]*)$". </p> </li> <li> <p>Cannot be more than 255 characters.</p> </li> <li> <p>Are case insensitive. (Fields named foo and FOO in the same payload are considered duplicates.)</p> </li> </ul> <p>For example, {"temp_01": 29} or {"_temp_01": 29} are valid, but {"temp-01": 29}, {"01_temp": 29} or {"__temp_01": 29} are invalid in message payloads. </p>',
      }),
  ),
})

export type BatchPutMessageRequest = z.infer<typeof BatchPutMessageRequestSchema>

export const CancelPipelineReprocessingRequestSchema = z.object({})

export type CancelPipelineReprocessingRequest = z.infer<
  typeof CancelPipelineReprocessingRequestSchema
>

export const ChannelMessagesSchema = z
  .object({
    s3Paths: z
      .intersection(
        S3PathChannelMessagesSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies one or more keys that identify the Amazon Simple Storage Service (Amazon S3) objects that save your channel messages.</p> <p>You must use the full path for the key.</p> <p>Example path: <code>channel/mychannel/__dt=2020-02-29 00:00:00/1582940490000_1582940520000_123456789012_mychannel_0_2118.0.json.gz</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Specifies one or more sets of channel messages.' })

export type ChannelMessages = z.infer<typeof ChannelMessagesSchema>

export const CreateChannelRequestSchema = z.object({
  channelName: z.intersection(
    ChannelNameSchema,
    z.any().meta({ description: 'The name of the channel.' }),
  ),
  channelStorage: z
    .intersection(
      ChannelStorageSchema,
      z
        .any()
        .meta({
          description:
            "Where channel data is stored. You can choose one of <code>serviceManagedS3</code> or <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. You can't change this storage option after the channel is created.",
        }),
    )
    .exactOptional(),
  retentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z
        .any()
        .meta({
          description:
            'How long, in days, message data is kept for the channel. When <code>customerManagedS3</code> storage is selected, this parameter is ignored.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata which can be used to manage the channel.' }),
    )
    .exactOptional(),
})

export type CreateChannelRequest = z.infer<typeof CreateChannelRequestSchema>

export const CreateDatasetContentRequestSchema = z.object({
  versionId: z
    .intersection(
      DatasetContentVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
        }),
    )
    .exactOptional(),
})

export type CreateDatasetContentRequest = z.infer<typeof CreateDatasetContentRequestSchema>

export const CreateDatasetRequestSchema = z.object({
  datasetName: z.intersection(
    DatasetNameSchema,
    z.any().meta({ description: 'The name of the dataset.' }),
  ),
  actions: z.intersection(
    DatasetActionsSchema,
    z.any().meta({ description: 'A list of actions that create the dataset contents.' }),
  ),
  triggers: z
    .intersection(
      DatasetTriggersSchema,
      z
        .any()
        .meta({
          description:
            "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
        }),
    )
    .exactOptional(),
  contentDeliveryRules: z
    .intersection(
      DatasetContentDeliveryRulesSchema,
      z
        .any()
        .meta({
          description:
            'When dataset contents are created, they are delivered to destinations specified here.',
        }),
    )
    .exactOptional(),
  retentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z
        .any()
        .meta({
          description:
            'Optional. How long, in days, versions of dataset contents are kept for the dataset. If not specified or set to <code>null</code>, versions of dataset contents are retained for at most 90 days. The number of versions of dataset contents retained is determined by the <code>versioningConfiguration</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions"> Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
        }),
    )
    .exactOptional(),
  versioningConfiguration: z
    .intersection(
      VersioningConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Optional. How many versions of dataset contents are kept. If not specified or set to null, only the latest version plus the latest succeeded version (if they are different) are kept for the time period specified by the <code>retentionPeriod</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions">Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata which can be used to manage the dataset.' }),
    )
    .exactOptional(),
  lateDataRules: z
    .intersection(
      LateDataRulesSchema,
      z
        .any()
        .meta({
          description:
            'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
        }),
    )
    .exactOptional(),
})

export type CreateDatasetRequest = z.infer<typeof CreateDatasetRequestSchema>

export const CreateDatastoreRequestSchema = z.object({
  datastoreName: z.intersection(
    DatastoreNameSchema,
    z.any().meta({ description: 'The name of the data store.' }),
  ),
  datastoreStorage: z
    .intersection(
      DatastoreStorageSchema,
      z
        .any()
        .meta({
          description:
            "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
        }),
    )
    .exactOptional(),
  retentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z
        .any()
        .meta({
          description:
            'How long, in days, message data is kept for the data store. When <code>customerManagedS3</code> storage is selected, this parameter is ignored.',
        }),
    )
    .exactOptional(),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata which can be used to manage the data store.' }),
    )
    .exactOptional(),
  fileFormatConfiguration: z
    .intersection(
      FileFormatConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        }),
    )
    .exactOptional(),
  datastorePartitions: z
    .intersection(
      DatastorePartitionsSchema,
      z
        .any()
        .meta({
          description: ' Contains information about the partition dimensions in a data store. ',
        }),
    )
    .exactOptional(),
})

export type CreateDatastoreRequest = z.infer<typeof CreateDatastoreRequestSchema>

export const CreatePipelineRequestSchema = z.object({
  pipelineName: z.intersection(
    PipelineNameSchema,
    z.any().meta({ description: 'The name of the pipeline.' }),
  ),
  pipelineActivities: z.intersection(
    PipelineActivitiesSchema,
    z
      .any()
      .meta({
        description:
          '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda unctions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
      }),
  ),
  tags: z
    .intersection(
      TagListSchema,
      z.any().meta({ description: 'Metadata which can be used to manage the pipeline.' }),
    )
    .exactOptional(),
})

export type CreatePipelineRequest = z.infer<typeof CreatePipelineRequestSchema>

export const DeleteChannelRequestSchema = z.object({})

export type DeleteChannelRequest = z.infer<typeof DeleteChannelRequestSchema>

export const DeleteDatasetContentRequestSchema = z.object({})

export type DeleteDatasetContentRequest = z.infer<typeof DeleteDatasetContentRequestSchema>

export const DeleteDatasetRequestSchema = z.object({})

export type DeleteDatasetRequest = z.infer<typeof DeleteDatasetRequestSchema>

export const DeleteDatastoreRequestSchema = z.object({})

export type DeleteDatastoreRequest = z.infer<typeof DeleteDatastoreRequestSchema>

export const DeletePipelineRequestSchema = z.object({})

export type DeletePipelineRequest = z.infer<typeof DeletePipelineRequestSchema>

export const IncludeStatisticsFlagSchema = z.boolean()

export type IncludeStatisticsFlag = z.infer<typeof IncludeStatisticsFlagSchema>

export const DescribeChannelRequestSchema = z.object({})

export type DescribeChannelRequest = z.infer<typeof DescribeChannelRequestSchema>

export const DescribeDatasetRequestSchema = z.object({})

export type DescribeDatasetRequest = z.infer<typeof DescribeDatasetRequestSchema>

export const DescribeDatastoreRequestSchema = z.object({})

export type DescribeDatastoreRequest = z.infer<typeof DescribeDatastoreRequestSchema>

export const DescribeLoggingOptionsRequestSchema = z.object({})

export type DescribeLoggingOptionsRequest = z.infer<typeof DescribeLoggingOptionsRequestSchema>

export const DescribePipelineRequestSchema = z.object({})

export type DescribePipelineRequest = z.infer<typeof DescribePipelineRequestSchema>

export const EndTimeSchema = z.iso.datetime({ offset: true })

export type EndTime = z.infer<typeof EndTimeSchema>

export const GetDatasetContentRequestSchema = z.object({})

export type GetDatasetContentRequest = z.infer<typeof GetDatasetContentRequestSchema>

export const MaxResultsSchema = z.int().min(1).max(250)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListChannelsRequestSchema = z.object({})

export type ListChannelsRequest = z.infer<typeof ListChannelsRequestSchema>

export const ListDatasetContentsRequestSchema = z.object({})

export type ListDatasetContentsRequest = z.infer<typeof ListDatasetContentsRequestSchema>

export const ListDatasetsRequestSchema = z.object({})

export type ListDatasetsRequest = z.infer<typeof ListDatasetsRequestSchema>

export const ListDatastoresRequestSchema = z.object({})

export type ListDatastoresRequest = z.infer<typeof ListDatastoresRequestSchema>

export const ListPipelinesRequestSchema = z.object({})

export type ListPipelinesRequest = z.infer<typeof ListPipelinesRequestSchema>

export const ResourceArnSchema = z.string().min(20).max(2048)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = z.object({})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const MaxMessagesSchema = z.int().min(1).max(10)

export type MaxMessages = z.infer<typeof MaxMessagesSchema>

export const PutLoggingOptionsRequestSchema = z.object({
  loggingOptions: z.intersection(
    LoggingOptionsSchema,
    z.any().meta({ description: 'The new values of the IoT Analytics logging options.' }),
  ),
})

export type PutLoggingOptionsRequest = z.infer<typeof PutLoggingOptionsRequestSchema>

export const RunPipelineActivityRequestSchema = z.object({
  pipelineActivity: z.intersection(
    PipelineActivitySchema,
    z
      .any()
      .meta({
        description:
          'The pipeline activity that is run. This must not be a channel activity or a data store activity because these activities are used in a pipeline only to load the original message and to store the (possibly) transformed message. If a Lambda activity is specified, only short-running Lambda functions (those with a timeout of less than 30 seconds or less) can be used.',
      }),
  ),
  payloads: z.intersection(
    MessagePayloadsSchema,
    z
      .any()
      .meta({ description: 'The sample message payloads on which the pipeline activity is run.' }),
  ),
})

export type RunPipelineActivityRequest = z.infer<typeof RunPipelineActivityRequestSchema>

export const StartTimeSchema = z.iso.datetime({ offset: true })

export type StartTime = z.infer<typeof StartTimeSchema>

export const SampleChannelDataRequestSchema = z.object({})

export type SampleChannelDataRequest = z.infer<typeof SampleChannelDataRequestSchema>

export const StartPipelineReprocessingRequestSchema = z.object({
  startTime: z
    .intersection(
      StartTimeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The start time (inclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>startTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
        }),
    )
    .exactOptional(),
  endTime: z
    .intersection(
      EndTimeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The end time (exclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>endTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
        }),
    )
    .exactOptional(),
  channelMessages: z
    .intersection(
      ChannelMessagesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies one or more sets of channel messages that you want to reprocess.</p> <p>If you use the <code>channelMessages</code> object, you must not specify a value for <code>startTime</code> and <code>endTime</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type StartPipelineReprocessingRequest = z.infer<
  typeof StartPipelineReprocessingRequestSchema
>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagResourceRequestSchema = z.object({
  tags: z.intersection(
    TagListSchema,
    z.any().meta({ description: 'The new or modified tags for the resource.' }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceRequestSchema = z.object({})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateChannelRequestSchema = z.object({
  channelStorage: z
    .intersection(
      ChannelStorageSchema,
      z
        .any()
        .meta({
          description:
            "Where channel data is stored. You can choose one of <code>serviceManagedS3</code> or <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. You can't change this storage option after the channel is created.",
        }),
    )
    .exactOptional(),
  retentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z
        .any()
        .meta({
          description:
            "How long, in days, message data is kept for the channel. The retention period can't be updated if the channel's Amazon S3 storage is customer-managed.",
        }),
    )
    .exactOptional(),
})

export type UpdateChannelRequest = z.infer<typeof UpdateChannelRequestSchema>

export const UpdateDatasetRequestSchema = z.object({
  actions: z.intersection(
    DatasetActionsSchema,
    z.any().meta({ description: 'A list of <code>DatasetAction</code> objects.' }),
  ),
  triggers: z
    .intersection(
      DatasetTriggersSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.',
        }),
    )
    .exactOptional(),
  contentDeliveryRules: z
    .intersection(
      DatasetContentDeliveryRulesSchema,
      z
        .any()
        .meta({
          description:
            'When dataset contents are created, they are delivered to destinations specified here.',
        }),
    )
    .exactOptional(),
  retentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z
        .any()
        .meta({ description: 'How long, in days, dataset contents are kept for the dataset.' }),
    )
    .exactOptional(),
  versioningConfiguration: z
    .intersection(
      VersioningConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'Optional. How many versions of dataset contents are kept. If not specified or set to null, only the latest version plus the latest succeeded version (if they are different) are kept for the time period specified by the <code>retentionPeriod</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/iotanalytics/latest/userguide/getting-started.html#aws-iot-analytics-dataset-versions">Keeping Multiple Versions of IoT Analytics datasets</a> in the <i>IoT Analytics User Guide</i>.',
        }),
    )
    .exactOptional(),
  lateDataRules: z
    .intersection(
      LateDataRulesSchema,
      z
        .any()
        .meta({
          description:
            'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
        }),
    )
    .exactOptional(),
})

export type UpdateDatasetRequest = z.infer<typeof UpdateDatasetRequestSchema>

export const UpdateDatastoreRequestSchema = z.object({
  retentionPeriod: z
    .intersection(
      RetentionPeriodSchema,
      z
        .any()
        .meta({
          description:
            "How long, in days, message data is kept for the data store. The retention period can't be updated if the data store's Amazon S3 storage is customer-managed.",
        }),
    )
    .exactOptional(),
  datastoreStorage: z
    .intersection(
      DatastoreStorageSchema,
      z
        .any()
        .meta({
          description:
            "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
        }),
    )
    .exactOptional(),
  fileFormatConfiguration: z
    .intersection(
      FileFormatConfigurationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateDatastoreRequest = z.infer<typeof UpdateDatastoreRequestSchema>

export const UpdatePipelineRequestSchema = z.object({
  pipelineActivities: z.intersection(
    PipelineActivitiesSchema,
    z
      .any()
      .meta({
        description:
          '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda functions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
      }),
  ),
})

export type UpdatePipelineRequest = z.infer<typeof UpdatePipelineRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postMessagesBatchHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    channelName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the channel where the messages are sent.' }),
    messages: z
      .array(MessageSchema)
      .meta({
        description:
          '<p>The list of messages to be sent. Each message has the format: { "messageId": "string", "payload": "string"}.</p> <p>The field names of message payloads (data) that you send to IoT Analytics:</p> <ul> <li> <p>Must contain only alphanumeric characters and undescores (_). No other special characters are allowed.</p> </li> <li> <p>Must begin with an alphabetic character or single underscore (_).</p> </li> <li> <p>Cannot contain hyphens (-).</p> </li> <li> <p>In regular expression terms: "^[A-Za-z_]([A-Za-z0-9]*|[A-Za-z0-9][A-Za-z0-9_]*)$". </p> </li> <li> <p>Cannot be more than 255 characters.</p> </li> <li> <p>Are case insensitive. (Fields named foo and FOO in the same payload are considered duplicates.)</p> </li> </ul> <p>For example, {"temp_01": 29} or {"_temp_01": 29} are valid, but {"temp-01": 29}, {"01_temp": 29} or {"__temp_01": 29} are invalid in message payloads. </p>',
      }),
  }),
  response: BatchPutMessageResponseSchema,
})

export const deletePipelinesPipelineNameReprocessingReprocessingIdHandler = defineHandler({
  param: z.object({
    pipelineName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
    reprocessingId: z.string(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: CancelPipelineReprocessingResponseSchema,
})

export const getPipelinesHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListPipelinesResponseSchema,
})

export const postPipelinesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    pipelineName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the pipeline.' }),
    pipelineActivities: z
      .array(PipelineActivitySchema)
      .min(1)
      .max(25)
      .meta({
        description:
          '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda unctions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
      }),
    tags: z
      .array(TagSchema)
      .min(1)
      .max(50)
      .meta({ description: 'Metadata which can be used to manage the pipeline.' })
      .exactOptional(),
  }),
  response: CreatePipelineResponseSchema,
})

export const getPipelinesPipelineNameHandler = defineHandler({
  param: z.object({
    pipelineName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribePipelineResponseSchema,
})

export const putPipelinesPipelineNameHandler = defineHandler({
  param: z.object({
    pipelineName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    pipelineActivities: z
      .array(PipelineActivitySchema)
      .min(1)
      .max(25)
      .meta({
        description:
          '<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda functions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { "channel": { ... } }, { "lambda": { ... } }, ... ]</code> </p>',
      }),
  }),
})

export const deletePipelinesPipelineNameHandler = defineHandler({
  param: z.object({
    pipelineName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const postPipelinesPipelineNameReprocessingHandler = defineHandler({
  param: z.object({
    pipelineName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    startTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '<p>The start time (inclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>startTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
      })
      .exactOptional(),
    endTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          '<p>The end time (exclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>endTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>',
      })
      .exactOptional(),
    channelMessages: z
      .object({
        s3Paths: z
          .intersection(
            S3PathChannelMessagesSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Specifies one or more keys that identify the Amazon Simple Storage Service (Amazon S3) objects that save your channel messages.</p> <p>You must use the full path for the key.</p> <p>Example path: <code>channel/mychannel/__dt=2020-02-29 00:00:00/1582940490000_1582940520000_123456789012_mychannel_0_2118.0.json.gz</code> </p>',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Specifies one or more sets of channel messages.' })
      .exactOptional(),
  }),
  response: StartPipelineReprocessingResponseSchema,
})

export const getChannelsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListChannelsResponseSchema,
})

export const postChannelsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    channelName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the channel.' }),
    channelStorage: z
      .object({
        serviceManagedS3: z
          .intersection(
            ServiceManagedChannelS3StorageSchema,
            z
              .any()
              .meta({
                description:
                  "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
              }),
          )
          .exactOptional(),
        customerManagedS3: z
          .intersection(
            CustomerManagedChannelS3StorageSchema,
            z
              .any()
              .meta({
                description:
                  "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
      })
      .exactOptional(),
    retentionPeriod: z
      .object({
        unlimited: z
          .intersection(
            UnlimitedRetentionPeriodSchema,
            z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
          )
          .exactOptional(),
        numberOfDays: z
          .intersection(
            RetentionPeriodInDaysSchema,
            z
              .any()
              .meta({
                description:
                  'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'How long, in days, message data is kept.' })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .min(1)
      .max(50)
      .meta({ description: 'Metadata which can be used to manage the channel.' })
      .exactOptional(),
  }),
  response: CreateChannelResponseSchema,
})

export const getChannelsChannelNameHandler = defineHandler({
  param: z.object({
    channelName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  query: z.object({ includeStatistics: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeChannelResponseSchema,
})

export const putChannelsChannelNameHandler = defineHandler({
  param: z.object({
    channelName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    channelStorage: z
      .object({
        serviceManagedS3: z
          .intersection(
            ServiceManagedChannelS3StorageSchema,
            z
              .any()
              .meta({
                description:
                  "Used to store channel data in an S3 bucket managed by IoT Analytics. You can't change the choice of S3 storage after the data store is created.",
              }),
          )
          .exactOptional(),
        customerManagedS3: z
          .intersection(
            CustomerManagedChannelS3StorageSchema,
            z
              .any()
              .meta({
                description:
                  "Used to store channel data in an S3 bucket that you manage. If customer managed storage is selected, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of S3 storage after the data store is created.",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
      })
      .exactOptional(),
    retentionPeriod: z
      .object({
        unlimited: z
          .intersection(
            UnlimitedRetentionPeriodSchema,
            z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
          )
          .exactOptional(),
        numberOfDays: z
          .intersection(
            RetentionPeriodInDaysSchema,
            z
              .any()
              .meta({
                description:
                  'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'How long, in days, message data is kept.' })
      .exactOptional(),
  }),
})

export const deleteChannelsChannelNameHandler = defineHandler({
  param: z.object({
    channelName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getChannelsChannelNameSampleHandler = defineHandler({
  param: z.object({
    channelName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    maxMessages: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10),
      )
      .exactOptional(),
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
    endTime: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: SampleChannelDataResponseSchema,
})

export const getDatasetsHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDatasetsResponseSchema,
})

export const postDatasetsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    datasetName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the dataset.' }),
    actions: z
      .array(DatasetActionSchema)
      .length(1)
      .meta({ description: 'A list of actions that create the dataset contents.' }),
    triggers: z
      .array(DatasetTriggerSchema)
      .min(0)
      .max(5)
      .meta({
        description:
          "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
      })
      .exactOptional(),
    contentDeliveryRules: z
      .array(DatasetContentDeliveryRuleSchema)
      .min(0)
      .max(20)
      .meta({
        description:
          'When dataset contents are created, they are delivered to destinations specified here.',
      })
      .exactOptional(),
    retentionPeriod: z
      .object({
        unlimited: z
          .intersection(
            UnlimitedRetentionPeriodSchema,
            z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
          )
          .exactOptional(),
        numberOfDays: z
          .intersection(
            RetentionPeriodInDaysSchema,
            z
              .any()
              .meta({
                description:
                  'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'How long, in days, message data is kept.' })
      .exactOptional(),
    versioningConfiguration: z
      .object({
        unlimited: z
          .intersection(
            UnlimitedVersioningSchema,
            z
              .any()
              .meta({ description: 'If true, unlimited versions of dataset contents are kept.' }),
          )
          .exactOptional(),
        maxVersions: z
          .intersection(
            MaxVersionsSchema,
            z
              .any()
              .meta({
                description:
                  'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about the versioning of dataset contents.' })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .min(1)
      .max(50)
      .meta({ description: 'Metadata which can be used to manage the dataset.' })
      .exactOptional(),
    lateDataRules: z
      .array(LateDataRuleSchema)
      .length(1)
      .meta({
        description:
          'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
      })
      .exactOptional(),
  }),
  response: CreateDatasetResponseSchema,
})

export const getDatasetsDatasetNameContentHandler = defineHandler({
  param: z.object({
    datasetName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  query: z.object({ versionId: z.string().min(7).max(36).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetDatasetContentResponseSchema,
})

export const postDatasetsDatasetNameContentHandler = defineHandler({
  param: z.object({
    datasetName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    versionId: z
      .string()
      .min(7)
      .max(36)
      .meta({
        description:
          'The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
      })
      .exactOptional(),
  }),
  response: CreateDatasetContentResponseSchema,
})

export const deleteDatasetsDatasetNameContentHandler = defineHandler({
  param: z.object({
    datasetName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  query: z.object({ versionId: z.string().min(7).max(36).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getDatasetsDatasetNameHandler = defineHandler({
  param: z.object({
    datasetName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeDatasetResponseSchema,
})

export const putDatasetsDatasetNameHandler = defineHandler({
  param: z.object({
    datasetName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    actions: z
      .array(DatasetActionSchema)
      .length(1)
      .meta({ description: 'A list of <code>DatasetAction</code> objects.' }),
    triggers: z
      .array(DatasetTriggerSchema)
      .min(0)
      .max(5)
      .meta({
        description:
          'A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.',
      })
      .exactOptional(),
    contentDeliveryRules: z
      .array(DatasetContentDeliveryRuleSchema)
      .min(0)
      .max(20)
      .meta({
        description:
          'When dataset contents are created, they are delivered to destinations specified here.',
      })
      .exactOptional(),
    retentionPeriod: z
      .object({
        unlimited: z
          .intersection(
            UnlimitedRetentionPeriodSchema,
            z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
          )
          .exactOptional(),
        numberOfDays: z
          .intersection(
            RetentionPeriodInDaysSchema,
            z
              .any()
              .meta({
                description:
                  'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'How long, in days, message data is kept.' })
      .exactOptional(),
    versioningConfiguration: z
      .object({
        unlimited: z
          .intersection(
            UnlimitedVersioningSchema,
            z
              .any()
              .meta({ description: 'If true, unlimited versions of dataset contents are kept.' }),
          )
          .exactOptional(),
        maxVersions: z
          .intersection(
            MaxVersionsSchema,
            z
              .any()
              .meta({
                description:
                  'How many versions of dataset contents are kept. The <code>unlimited</code> parameter must be <code>false</code>.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about the versioning of dataset contents.' })
      .exactOptional(),
    lateDataRules: z
      .array(LateDataRuleSchema)
      .length(1)
      .meta({
        description:
          'A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href="https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html">DeltaTimer</a> filter.',
      })
      .exactOptional(),
  }),
})

export const deleteDatasetsDatasetNameHandler = defineHandler({
  param: z.object({
    datasetName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getDatasetsDatasetNameContentsHandler = defineHandler({
  param: z.object({
    datasetName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
    scheduledOnOrAfter: z.iso.datetime({ offset: true }).exactOptional(),
    scheduledBefore: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDatasetContentsResponseSchema,
})

export const getDatastoresHandler = defineHandler({
  query: z.object({
    nextToken: z.string().exactOptional(),
    maxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(250),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListDatastoresResponseSchema,
})

export const postDatastoresHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    datastoreName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128)
      .meta({ description: 'The name of the data store.' }),
    datastoreStorage: z
      .object({
        serviceManagedS3: z
          .intersection(
            ServiceManagedDatastoreS3StorageSchema,
            z
              .any()
              .meta({
                description:
                  "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
              }),
          )
          .exactOptional(),
        customerManagedS3: z
          .intersection(
            CustomerManagedDatastoreS3StorageSchema,
            z
              .any()
              .meta({
                description:
                  "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
              }),
          )
          .exactOptional(),
        iotSiteWiseMultiLayerStorage: z
          .intersection(
            DatastoreIotSiteWiseMultiLayerStorageSchema,
            z
              .any()
              .meta({
                description:
                  " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
      })
      .exactOptional(),
    retentionPeriod: z
      .object({
        unlimited: z
          .intersection(
            UnlimitedRetentionPeriodSchema,
            z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
          )
          .exactOptional(),
        numberOfDays: z
          .intersection(
            RetentionPeriodInDaysSchema,
            z
              .any()
              .meta({
                description:
                  'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'How long, in days, message data is kept.' })
      .exactOptional(),
    tags: z
      .array(TagSchema)
      .min(1)
      .max(50)
      .meta({ description: 'Metadata which can be used to manage the data store.' })
      .exactOptional(),
    fileFormatConfiguration: z
      .object({
        jsonConfiguration: z
          .intersection(
            JsonConfigurationSchema,
            z
              .any()
              .meta({ description: 'Contains the configuration information of the JSON format.' }),
          )
          .exactOptional(),
        parquetConfiguration: z
          .intersection(
            ParquetConfigurationSchema,
            z
              .any()
              .meta({
                description: 'Contains the configuration information of the Parquet format.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
      })
      .exactOptional(),
    datastorePartitions: z
      .object({
        partitions: z
          .intersection(
            PartitionsSchema,
            z.any().meta({ description: ' A list of partition dimensions in a data store. ' }),
          )
          .exactOptional(),
      })
      .meta({
        description: ' Contains information about the partition dimensions in a data store. ',
      })
      .exactOptional(),
  }),
  response: CreateDatastoreResponseSchema,
})

export const getDatastoresDatastoreNameHandler = defineHandler({
  param: z.object({
    datastoreName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  query: z.object({ includeStatistics: z.stringbool().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeDatastoreResponseSchema,
})

export const putDatastoresDatastoreNameHandler = defineHandler({
  param: z.object({
    datastoreName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    retentionPeriod: z
      .object({
        unlimited: z
          .intersection(
            UnlimitedRetentionPeriodSchema,
            z.any().meta({ description: 'If true, message data is kept indefinitely.' }),
          )
          .exactOptional(),
        numberOfDays: z
          .intersection(
            RetentionPeriodInDaysSchema,
            z
              .any()
              .meta({
                description:
                  'The number of days that message data is kept. The <code>unlimited</code> parameter must be false.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'How long, in days, message data is kept.' })
      .exactOptional(),
    datastoreStorage: z
      .object({
        serviceManagedS3: z
          .intersection(
            ServiceManagedDatastoreS3StorageSchema,
            z
              .any()
              .meta({
                description:
                  "Used to store data in an Amazon S3 bucket managed by IoT Analytics. You can't change the choice of Amazon S3 storage after your data store is created. ",
              }),
          )
          .exactOptional(),
        customerManagedS3: z
          .intersection(
            CustomerManagedDatastoreS3StorageSchema,
            z
              .any()
              .meta({
                description:
                  "S3-customer-managed; When you choose customer-managed storage, the <code>retentionPeriod</code> parameter is ignored. You can't change the choice of Amazon S3 storage after your data store is created. ",
              }),
          )
          .exactOptional(),
        iotSiteWiseMultiLayerStorage: z
          .intersection(
            DatastoreIotSiteWiseMultiLayerStorageSchema,
            z
              .any()
              .meta({
                description:
                  " Used to store data used by IoT SiteWise in an Amazon S3 bucket that you manage. You can't change the choice of Amazon S3 storage after your data store is created. ",
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
      })
      .exactOptional(),
    fileFormatConfiguration: z
      .object({
        jsonConfiguration: z
          .intersection(
            JsonConfigurationSchema,
            z
              .any()
              .meta({ description: 'Contains the configuration information of the JSON format.' }),
          )
          .exactOptional(),
        parquetConfiguration: z
          .intersection(
            ParquetConfigurationSchema,
            z
              .any()
              .meta({
                description: 'Contains the configuration information of the Parquet format.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href="https://parquet.apache.org/">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can\'t change the file format after you create the data store.</p>',
      })
      .exactOptional(),
  }),
})

export const deleteDatastoresDatastoreNameHandler = defineHandler({
  param: z.object({
    datastoreName: z
      .string()
      .regex(/(^(?!_{2}))(^[a-zA-Z0-9_]+$)/)
      .min(1)
      .max(128),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const getLoggingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeLoggingOptionsResponseSchema,
})

export const putLoggingHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    loggingOptions: z
      .object({
        roleArn: z
          .intersection(
            RoleArnSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the role that grants permission to IoT Analytics to perform logging.',
              }),
          )
          .exactOptional(),
        level: z
          .intersection(
            LoggingLevelSchema,
            z.any().meta({ description: 'The logging level. Currently, only ERROR is supported.' }),
          )
          .exactOptional(),
        enabled: z
          .intersection(
            LoggingEnabledSchema,
            z.any().meta({ description: 'If true, logging is enabled for IoT Analytics.' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Information about logging options.' }),
  }),
})

export const getTagsResourceArnHandler = defineHandler({
  query: z.object({ resourceArn: z.string().min(20).max(2048) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListTagsForResourceResponseSchema,
})

export const postTagsResourceArnHandler = defineHandler({
  query: z.object({ resourceArn: z.string().min(20).max(2048) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    tags: z
      .array(TagSchema)
      .min(1)
      .max(50)
      .meta({ description: 'The new or modified tags for the resource.' }),
  }),
  response: TagResourceResponseSchema,
})

export const postPipelineactivitiesRunHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    pipelineActivity: z
      .object({
        channel: z
          .intersection(
            ChannelActivitySchema,
            z.any().meta({ description: 'Determines the source of the messages to be processed.' }),
          )
          .exactOptional(),
        lambda: z
          .intersection(
            LambdaActivitySchema,
            z.any().meta({ description: 'Runs a Lambda function to modify the message.' }),
          )
          .exactOptional(),
        datastore: z
          .intersection(
            DatastoreActivitySchema,
            z.any().meta({ description: 'Specifies where to store the processed message data.' }),
          )
          .exactOptional(),
        addAttributes: z
          .intersection(
            AddAttributesActivitySchema,
            z
              .any()
              .meta({
                description: 'Adds other attributes based on existing attributes in the message.',
              }),
          )
          .exactOptional(),
        removeAttributes: z
          .intersection(
            RemoveAttributesActivitySchema,
            z.any().meta({ description: 'Removes attributes from a message.' }),
          )
          .exactOptional(),
        selectAttributes: z
          .intersection(
            SelectAttributesActivitySchema,
            z
              .any()
              .meta({
                description:
                  'Used to create a new message using only the specified attributes from the original message. ',
              }),
          )
          .exactOptional(),
        filter: z
          .intersection(
            FilterActivitySchema,
            z.any().meta({ description: 'Filters a message based on its attributes.' }),
          )
          .exactOptional(),
        math: z
          .intersection(
            MathActivitySchema,
            z
              .any()
              .meta({
                description:
                  "Computes an arithmetic expression using the message's attributes and adds it to the message.",
              }),
          )
          .exactOptional(),
        deviceRegistryEnrich: z
          .intersection(
            DeviceRegistryEnrichActivitySchema,
            z
              .any()
              .meta({ description: 'Adds data from the IoT device registry to your message.' }),
          )
          .exactOptional(),
        deviceShadowEnrich: z
          .intersection(
            DeviceShadowEnrichActivitySchema,
            z
              .any()
              .meta({
                description: 'Adds information from the IoT Device Shadow service to a message.',
              }),
          )
          .exactOptional(),
      })
      .meta({ description: 'An activity that performs a transformation on a message.' }),
    payloads: z
      .array(MessagePayloadSchema)
      .min(1)
      .max(10)
      .meta({ description: 'The sample message payloads on which the pipeline activity is run.' }),
  }),
  response: RunPipelineActivityResponseSchema,
})

export const deleteTagsResourceArnTagKeysHandler = defineHandler({
  query: z.object({
    resourceArn: z.string().min(20).max(2048),
    tagKeys: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TagKeySchema).min(1).max(50),
    ),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: UntagResourceResponseSchema,
})
