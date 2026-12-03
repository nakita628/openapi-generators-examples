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

export const ResourceARNSchema = Type.String({
  ref: 'ResourceARN',
  pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
  minLength: 1,
  maxLength: 1024,
})

export type ResourceARN = Static<typeof ResourceARNSchema>

export const CreateSignalingChannelOutputSchema = Type.Object(
  {
    ChannelARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the created channel.' }),
      ]),
    ),
  },
  { ref: 'CreateSignalingChannelOutput' },
)

export type CreateSignalingChannelOutput = Static<typeof CreateSignalingChannelOutputSchema>

export const MessageTtlSecondsSchema = Type.Integer({
  ref: 'MessageTtlSeconds',
  minimum: 5,
  maximum: 120,
})

export type MessageTtlSeconds = Static<typeof MessageTtlSecondsSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description: 'The key of the tag that is associated with the specified signaling channel.',
      }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({
        description:
          'The value of the tag that is associated with the specified signaling channel.',
      }),
    ]),
  },
  {
    ref: 'Tag',
    description: 'A key and value pair that is associated with the specified signaling channel.',
  },
)

export type Tag = Static<typeof TagSchema>

export const InvalidArgumentExceptionSchema = Type.Any({ ref: 'InvalidArgumentException' })

export type InvalidArgumentException = Static<typeof InvalidArgumentExceptionSchema>

export const ClientLimitExceededExceptionSchema = Type.Any({ ref: 'ClientLimitExceededException' })

export type ClientLimitExceededException = Static<typeof ClientLimitExceededExceptionSchema>

export const AccountChannelLimitExceededExceptionSchema = Type.Any({
  ref: 'AccountChannelLimitExceededException',
})

export type AccountChannelLimitExceededException = Static<
  typeof AccountChannelLimitExceededExceptionSchema
>

export const ResourceInUseExceptionSchema = Type.Any({ ref: 'ResourceInUseException' })

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const TagsPerResourceExceededLimitExceptionSchema = Type.Any({
  ref: 'TagsPerResourceExceededLimitException',
})

export type TagsPerResourceExceededLimitException = Static<
  typeof TagsPerResourceExceededLimitExceptionSchema
>

export const CreateStreamOutputSchema = Type.Object(
  {
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the stream.' }),
      ]),
    ),
  },
  { ref: 'CreateStreamOutput' },
)

export type CreateStreamOutput = Static<typeof CreateStreamOutputSchema>

export const AccountStreamLimitExceededExceptionSchema = Type.Any({
  ref: 'AccountStreamLimitExceededException',
})

export type AccountStreamLimitExceededException = Static<
  typeof AccountStreamLimitExceededExceptionSchema
>

export const DeviceStreamLimitExceededExceptionSchema = Type.Any({
  ref: 'DeviceStreamLimitExceededException',
})

export type DeviceStreamLimitExceededException = Static<
  typeof DeviceStreamLimitExceededExceptionSchema
>

export const InvalidDeviceExceptionSchema = Type.Any({ ref: 'InvalidDeviceException' })

export type InvalidDeviceException = Static<typeof InvalidDeviceExceptionSchema>

export const DeleteSignalingChannelOutputSchema = Type.Object(
  {},
  { ref: 'DeleteSignalingChannelOutput' },
)

export type DeleteSignalingChannelOutput = Static<typeof DeleteSignalingChannelOutputSchema>

export const ResourceNotFoundExceptionSchema = Type.Any({ ref: 'ResourceNotFoundException' })

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const VersionMismatchExceptionSchema = Type.Any({ ref: 'VersionMismatchException' })

export type VersionMismatchException = Static<typeof VersionMismatchExceptionSchema>

export const DeleteStreamOutputSchema = Type.Object({}, { ref: 'DeleteStreamOutput' })

export type DeleteStreamOutput = Static<typeof DeleteStreamOutputSchema>

export const NotAuthorizedExceptionSchema = Type.Any({ ref: 'NotAuthorizedException' })

export type NotAuthorizedException = Static<typeof NotAuthorizedExceptionSchema>

export const StreamNameSchema = Type.String({
  ref: 'StreamName',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export type StreamName = Static<typeof StreamNameSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const SyncStatusSchema = Type.Union(
  [
    Type.Literal('SYNCING'),
    Type.Literal('ACKNOWLEDGED'),
    Type.Literal('IN_SYNC'),
    Type.Literal('SYNC_FAILED'),
    Type.Literal('DELETING'),
    Type.Literal('DELETE_FAILED'),
  ],
  { ref: 'SyncStatus' },
)

export type SyncStatus = Static<typeof SyncStatusSchema>

export const FailedStatusDetailsSchema = Type.String({ ref: 'FailedStatusDetails' })

export type FailedStatusDetails = Static<typeof FailedStatusDetailsSchema>

export const HubDeviceArnSchema = Type.String({
  ref: 'HubDeviceArn',
  pattern: 'arn:[a-z\\d-]+:iot:[a-z0-9-]+:[0-9]+:thing/[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 1024,
})

export type HubDeviceArn = Static<typeof HubDeviceArnSchema>

export const MediaUriSecretArnSchema = Type.String({
  ref: 'MediaUriSecretArn',
  pattern: 'arn:[a-z\\d-]+:secretsmanager:[a-z0-9-]+:[0-9]+:secret:[a-zA-Z0-9_.-]+',
  minLength: 20,
  maxLength: 2048,
})

export type MediaUriSecretArn = Static<typeof MediaUriSecretArnSchema>

export const MediaUriTypeSchema = Type.Union([Type.Literal('RTSP_URI'), Type.Literal('FILE_URI')], {
  ref: 'MediaUriType',
})

export type MediaUriType = Static<typeof MediaUriTypeSchema>

export const MediaSourceConfigSchema = Type.Object(
  {
    MediaUriSecretArn: Type.Intersect([
      MediaUriSecretArnSchema,
      Type.Any({
        description:
          'The AWS Secrets Manager ARN for the username and password of the camera, or a local media file location.',
      }),
    ]),
    MediaUriType: Type.Intersect([
      MediaUriTypeSchema,
      Type.Any({
        description:
          '<p>The Uniform Resource Identifier (URI) type. The <code>FILE_URI</code> value can be used to stream local media files.</p> <note> <p>Preview only supports the <code>RTSP_URI</code> media source URI format .</p> </note>',
      }),
    ]),
  },
  {
    ref: 'MediaSourceConfig',
    description:
      'The configuration details that consist of the credentials required (<code>MediaUriSecretArn</code> and <code>MediaUriType</code>) to access the media files that are streamed to the camera.',
  },
)

export type MediaSourceConfig = Static<typeof MediaSourceConfigSchema>

export const ScheduleExpressionSchema = Type.String({
  ref: 'ScheduleExpression',
  pattern: '[^\\n]{11,100}',
  minLength: 11,
  maxLength: 100,
})

export type ScheduleExpression = Static<typeof ScheduleExpressionSchema>

export const DurationInSecondsSchema = Type.Integer({
  ref: 'DurationInSeconds',
  minimum: 60,
  maximum: 3600,
})

export type DurationInSeconds = Static<typeof DurationInSecondsSchema>

export const ScheduleConfigSchema = Type.Object(
  {
    ScheduleExpression: Type.Intersect([
      ScheduleExpressionSchema,
      Type.Any({
        description:
          '<p>The Quartz cron expression that takes care of scheduling jobs to record from the camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> is not provided for the <code>RecorderConfig</code>, then the Edge Agent will always be set to recording mode.</p> <p>For more information about Quartz, refer to the <a href="http://www.quartz-scheduler.org/documentation/quartz-2.3.0/tutorials/crontrigger.html"> <i>Cron Trigger Tutorial</i> </a> page to understand the valid expressions and its use.</p>',
      }),
    ]),
    DurationInSeconds: Type.Intersect([
      DurationInSecondsSchema,
      Type.Any({
        description:
          'The total duration to record the media. If the <code>ScheduleExpression</code> attribute is provided, then the <code>DurationInSeconds</code> attribute should also be specified.',
      }),
    ]),
  },
  {
    ref: 'ScheduleConfig',
    description:
      '<p>This API enables you to specify the duration that the camera, or local media file, should record onto the Edge Agent. The <code>ScheduleConfig</code> consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutes</code> attributes. </p> <p>If the <code>ScheduleExpression</code> is not provided, then the Edge Agent will always be set to recording mode.</p>',
  },
)

export type ScheduleConfig = Static<typeof ScheduleConfigSchema>

export const RecorderConfigSchema = Type.Object(
  {
    MediaSourceConfig: Type.Intersect([
      MediaSourceConfigSchema,
      Type.Any({
        description:
          'The configuration details that consist of the credentials required (<code>MediaUriSecretArn</code> and <code>MediaUriType</code>) to access the media files streamed to the camera. ',
      }),
    ]),
    ScheduleConfig: Type.Optional(
      Type.Intersect([
        ScheduleConfigSchema,
        Type.Any({
          description:
            'The configuration that consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutes</code> details that specify the scheduling to record from a camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> attribute is not provided, then the Edge Agent will always be set to recording mode.',
        }),
      ]),
    ),
  },
  {
    ref: 'RecorderConfig',
    description:
      'The recorder configuration consists of the local <code>MediaSourceConfig</code> details that are used as credentials to accesss the local media files streamed on the camera. ',
  },
)

export type RecorderConfig = Static<typeof RecorderConfigSchema>

export const UploaderConfigSchema = Type.Object(
  {
    ScheduleConfig: Type.Intersect([
      ScheduleConfigSchema,
      Type.Any({
        description:
          'The configuration that consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutes</code>details that specify the scheduling to record from a camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> is not provided, then the Edge Agent will always be in recording mode.',
      }),
    ]),
  },
  {
    ref: 'UploaderConfig',
    description:
      'The configuration that consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutesdetails</code>, that specify the scheduling to record from a camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> is not provided, then the Edge Agent will always be in upload mode. ',
  },
)

export type UploaderConfig = Static<typeof UploaderConfigSchema>

export const EdgeRetentionInHoursSchema = Type.Integer({
  ref: 'EdgeRetentionInHours',
  minimum: 1,
  maximum: 720,
})

export type EdgeRetentionInHours = Static<typeof EdgeRetentionInHoursSchema>

export const MaxLocalMediaSizeInMBSchema = Type.Integer({
  ref: 'MaxLocalMediaSizeInMB',
  minimum: 64,
  maximum: 2000000,
})

export type MaxLocalMediaSizeInMB = Static<typeof MaxLocalMediaSizeInMBSchema>

export const StrategyOnFullSizeSchema = Type.Union(
  [Type.Literal('DELETE_OLDEST_MEDIA'), Type.Literal('DENY_NEW_MEDIA')],
  { ref: 'StrategyOnFullSize' },
)

export type StrategyOnFullSize = Static<typeof StrategyOnFullSizeSchema>

export const LocalSizeConfigSchema = Type.Object(
  {
    MaxLocalMediaSizeInMB: Type.Optional(
      Type.Intersect([
        MaxLocalMediaSizeInMBSchema,
        Type.Any({
          description:
            'The overall maximum size of the media that you want to store for a stream on the Edge Agent. ',
        }),
      ]),
    ),
    StrategyOnFullSize: Type.Optional(
      Type.Intersect([
        StrategyOnFullSizeSchema,
        Type.Any({
          description:
            'The strategy to perform when a stream’s <code>MaxLocalMediaSizeInMB</code> limit is reached.',
        }),
      ]),
    ),
  },
  {
    ref: 'LocalSizeConfig',
    description:
      "The configuration details that include the maximum size of the media (<code>MaxLocalMediaSizeInMB</code>) that you want to store for a stream on the Edge Agent, as well as the strategy that should be used (<code>StrategyOnFullSize</code>) when a stream's maximum size has been reached.",
  },
)

export type LocalSizeConfig = Static<typeof LocalSizeConfigSchema>

export const DeleteAfterUploadSchema = Type.Boolean({ ref: 'DeleteAfterUpload' })

export type DeleteAfterUpload = Static<typeof DeleteAfterUploadSchema>

export const DeletionConfigSchema = Type.Object(
  {
    EdgeRetentionInHours: Type.Optional(
      Type.Intersect([
        EdgeRetentionInHoursSchema,
        Type.Any({
          description:
            'The number of hours that you want to retain the data in the stream on the Edge Agent. The default value of the retention time is 720 hours, which translates to 30 days.',
        }),
      ]),
    ),
    LocalSizeConfig: Type.Optional(
      Type.Intersect([
        LocalSizeConfigSchema,
        Type.Any({
          description:
            'The value of the local size required in order to delete the edge configuration.',
        }),
      ]),
    ),
    DeleteAfterUpload: Type.Optional(
      Type.Intersect([
        DeleteAfterUploadSchema,
        Type.Any({
          description:
            '<p>The <code>boolean</code> value used to indicate whether or not you want to mark the media for deletion, once it has been uploaded to the Kinesis Video Stream cloud. The media files can be deleted if any of the deletion configuration values are set to <code>true</code>, such as when the limit for the <code>EdgeRetentionInHours</code>, or the <code>MaxLocalMediaSizeInMB</code>, has been reached. </p> <p>Since the default value is set to <code>true</code>, configure the uploader schedule such that the media files are not being deleted before they are initially uploaded to AWS cloud.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'DeletionConfig',
    description:
      'The configuration details required to delete the connection of the stream from the Edge Agent.',
  },
)

export type DeletionConfig = Static<typeof DeletionConfigSchema>

export const EdgeConfigSchema = Type.Object(
  {
    HubDeviceArn: Type.Intersect([
      HubDeviceArnSchema,
      Type.Any({ description: 'The "<b>Internet of Things (IoT) Thing</b>" Arn of the stream.' }),
    ]),
    RecorderConfig: Type.Intersect([
      RecorderConfigSchema,
      Type.Any({
        description:
          'The recorder configuration consists of the local <code>MediaSourceConfig</code> details, that are used as credentials to access the local media files streamed on the camera. ',
      }),
    ]),
    UploaderConfig: Type.Optional(
      Type.Intersect([
        UploaderConfigSchema,
        Type.Any({
          description:
            'The uploader configuration contains the <code>ScheduleExpression</code> details that are used to schedule upload jobs for the recorded media files from the Edge Agent to a Kinesis Video Stream.',
        }),
      ]),
    ),
    DeletionConfig: Type.Optional(
      Type.Intersect([
        DeletionConfigSchema,
        Type.Any({
          description:
            'The deletion configuration is made up of the retention time (<code>EdgeRetentionInHours</code>) and local size configuration (<code>LocalSizeConfig</code>) details that are used to make the deletion.',
        }),
      ]),
    ),
  },
  {
    ref: 'EdgeConfig',
    description:
      "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
  },
)

export type EdgeConfig = Static<typeof EdgeConfigSchema>

export const DescribeEdgeConfigurationOutputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description: 'The name of the stream from which the edge configuration was updated.',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the stream.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The timestamp at which a stream’s edge configuration was first created.',
        }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The timestamp at which a stream’s edge configuration was last updated.',
        }),
      ]),
    ),
    SyncStatus: Type.Optional(
      Type.Intersect([
        SyncStatusSchema,
        Type.Any({ description: 'The latest status of the edge configuration update.' }),
      ]),
    ),
    FailedStatusDetails: Type.Optional(
      Type.Intersect([
        FailedStatusDetailsSchema,
        Type.Any({ description: 'A description of the generated failure status.' }),
      ]),
    ),
    EdgeConfig: Type.Optional(
      Type.Intersect([
        EdgeConfigSchema,
        Type.Any({
          description:
            "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeEdgeConfigurationOutput' },
)

export type DescribeEdgeConfigurationOutput = Static<typeof DescribeEdgeConfigurationOutputSchema>

export const StreamEdgeConfigurationNotFoundExceptionSchema = Type.Any({
  ref: 'StreamEdgeConfigurationNotFoundException',
})

export type StreamEdgeConfigurationNotFoundException = Static<
  typeof StreamEdgeConfigurationNotFoundExceptionSchema
>

export const ConfigurationStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'ConfigurationStatus' },
)

export type ConfigurationStatus = Static<typeof ConfigurationStatusSchema>

export const ImageSelectorTypeSchema = Type.Union(
  [Type.Literal('SERVER_TIMESTAMP'), Type.Literal('PRODUCER_TIMESTAMP')],
  { ref: 'ImageSelectorType' },
)

export type ImageSelectorType = Static<typeof ImageSelectorTypeSchema>

export const DestinationUriSchema = Type.String({
  ref: 'DestinationUri',
  pattern: '^[a-zA-Z_0-9]+:(//)?([^/]+)/?([^*]*)$',
  minLength: 1,
  maxLength: 255,
})

export type DestinationUri = Static<typeof DestinationUriSchema>

export const DestinationRegionSchema = Type.String({
  ref: 'DestinationRegion',
  pattern: '^[a-z]+(-[a-z]+)?-[a-z]+-[0-9]$',
  minLength: 9,
  maxLength: 14,
})

export type DestinationRegion = Static<typeof DestinationRegionSchema>

export const ImageGenerationDestinationConfigSchema = Type.Object(
  {
    Uri: Type.Intersect([
      DestinationUriSchema,
      Type.Any({
        description:
          'The Uniform Resource Identifier (URI) that identifies where the images will be delivered.',
      }),
    ]),
    DestinationRegion: Type.Intersect([
      DestinationRegionSchema,
      Type.Any({
        description:
          'The AWS Region of the S3 bucket where images will be delivered. This <code>DestinationRegion</code> must match the Region where the stream is located.',
      }),
    ]),
  },
  {
    ref: 'ImageGenerationDestinationConfig',
    description:
      'The structure that contains the information required to deliver images to a customer.',
  },
)

export type ImageGenerationDestinationConfig = Static<typeof ImageGenerationDestinationConfigSchema>

export const SamplingIntervalSchema = Type.Integer({
  ref: 'SamplingInterval',
  minimum: 3000,
  maximum: 20000,
})

export type SamplingInterval = Static<typeof SamplingIntervalSchema>

export const FormatSchema = Type.Union([Type.Literal('JPEG'), Type.Literal('PNG')], {
  ref: 'Format',
})

export type Format = Static<typeof FormatSchema>

export const FormatConfigValueSchema = Type.String({
  ref: 'FormatConfigValue',
  pattern: '^[a-zA-Z_0-9]+',
  minLength: 0,
  maxLength: 256,
})

export type FormatConfigValue = Static<typeof FormatConfigValueSchema>

export const FormatConfigSchema = Type.Record(Type.String(), FormatConfigValueSchema, {
  ref: 'FormatConfig',
  minProperties: 1,
  maxProperties: 1,
})

export type FormatConfig = Static<typeof FormatConfigSchema>

export const WidthPixelsSchema = Type.Integer({ ref: 'WidthPixels', minimum: 1, maximum: 3840 })

export type WidthPixels = Static<typeof WidthPixelsSchema>

export const HeightPixelsSchema = Type.Integer({ ref: 'HeightPixels', minimum: 1, maximum: 2160 })

export type HeightPixels = Static<typeof HeightPixelsSchema>

export const ImageGenerationConfigurationSchema = Type.Object(
  {
    Status: Type.Intersect([
      ConfigurationStatusSchema,
      Type.Any({
        description:
          'Indicates whether the <code>ContinuousImageGenerationConfigurations</code> API is enabled or disabled.',
      }),
    ]),
    ImageSelectorType: Type.Intersect([
      ImageSelectorTypeSchema,
      Type.Any({
        description:
          'The origin of the Server or Producer timestamps to use to generate the images.',
      }),
    ]),
    DestinationConfig: Type.Intersect([
      ImageGenerationDestinationConfigSchema,
      Type.Any({
        description:
          'The structure that contains the information required to deliver images to a customer.',
      }),
    ]),
    SamplingInterval: Type.Intersect([
      SamplingIntervalSchema,
      Type.Any({
        description:
          'The time interval in milliseconds (ms) at which the images need to be generated from the stream. The minimum value that can be provided is 33 ms, because a camera that generates content at 30 FPS would create a frame every 33.3 ms. If the timestamp range is less than the sampling interval, the Image from the <code>StartTimestamp</code> will be returned if available. ',
      }),
    ]),
    Format: Type.Intersect([FormatSchema, Type.Any({ description: 'The accepted image format.' })]),
    FormatConfig: Type.Optional(
      Type.Intersect([
        FormatConfigSchema,
        Type.Any({
          description:
            'The list of a key-value pair structure that contains extra parameters that can be applied when the image is generated. The <code>FormatConfig</code> key is the <code>JPEGQuality</code>, which indicates the JPEG quality key to be used to generate the image. The <code>FormatConfig</code> value accepts ints from 1 to 100. If the value is 1, the image will be generated with less quality and the best compression. If the value is 100, the image will be generated with the best quality and less compression. If no value is provided, the default value of the <code>JPEGQuality</code> key will be set to 80.',
        }),
      ]),
    ),
    WidthPixels: Type.Optional(
      Type.Intersect([
        WidthPixelsSchema,
        Type.Any({
          description:
            'The width of the output image that is used in conjunction with the <code>HeightPixels</code> parameter. When both <code>WidthPixels</code> and <code>HeightPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>WidthPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>HeightPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
        }),
      ]),
    ),
    HeightPixels: Type.Optional(
      Type.Intersect([
        HeightPixelsSchema,
        Type.Any({
          description:
            'The height of the output image that is used in conjunction with the <code>WidthPixels</code> parameter. When both <code>HeightPixels</code> and <code>WidthPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>HeightPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>WidthPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
        }),
      ]),
    ),
  },
  {
    ref: 'ImageGenerationConfiguration',
    description:
      'The structure that contains the information required for the KVS images delivery. If null, the configuration will be deleted from the stream.',
  },
)

export type ImageGenerationConfiguration = Static<typeof ImageGenerationConfigurationSchema>

export const DescribeImageGenerationConfigurationOutputSchema = Type.Object(
  {
    ImageGenerationConfiguration: Type.Optional(
      Type.Intersect([
        ImageGenerationConfigurationSchema,
        Type.Any({
          description:
            'The structure that contains the information required for the Kinesis video stream (KVS) images delivery. If this structure is null, the configuration will be deleted from the stream.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeImageGenerationConfigurationOutput' },
)

export type DescribeImageGenerationConfigurationOutput = Static<
  typeof DescribeImageGenerationConfigurationOutputSchema
>

export const TypeSchema = Type.String({ ref: 'Type' })

export type TypeType = Static<typeof TypeSchema>

export const MappedResourceConfigurationListItemSchema = Type.Object(
  {
    Type: Type.Optional(
      Type.Intersect([
        TypeSchema,
        Type.Any({
          description: 'The type of the associated resource for the kinesis video stream.',
        }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Kinesis Video Stream resource, associated with the stream.',
        }),
      ]),
    ),
  },
  {
    ref: 'MappedResourceConfigurationListItem',
    description:
      'A structure that encapsulates, or contains, the media storage configuration properties.',
  },
)

export type MappedResourceConfigurationListItem = Static<
  typeof MappedResourceConfigurationListItemSchema
>

export const MappedResourceConfigurationListSchema = Type.Array(
  MappedResourceConfigurationListItemSchema,
  { ref: 'MappedResourceConfigurationList', minItems: 0, maxItems: 1 },
)

export type MappedResourceConfigurationList = Static<typeof MappedResourceConfigurationListSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  pattern: '[a-zA-Z0-9+/=]*',
  minLength: 0,
  maxLength: 512,
})

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeMappedResourceConfigurationOutputSchema = Type.Object(
  {
    MappedResourceConfigurationList: Type.Optional(
      Type.Intersect([
        MappedResourceConfigurationListSchema,
        Type.Any({
          description:
            'A structure that encapsulates, or contains, the media storage configuration properties.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token that was used in the <code>NextToken</code>request to fetch the next set of results. ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMappedResourceConfigurationOutput' },
)

export type DescribeMappedResourceConfigurationOutput = Static<
  typeof DescribeMappedResourceConfigurationOutputSchema
>

export const MediaStorageConfigurationStatusSchema = Type.Union(
  [Type.Literal('ENABLED'), Type.Literal('DISABLED')],
  { ref: 'MediaStorageConfigurationStatus' },
)

export type MediaStorageConfigurationStatus = Static<typeof MediaStorageConfigurationStatusSchema>

export const MediaStorageConfigurationSchema = Type.Object(
  {
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the stream ' }),
      ]),
    ),
    Status: Type.Intersect([
      MediaStorageConfigurationStatusSchema,
      Type.Any({ description: 'The status of the media storage configuration.' }),
    ]),
  },
  {
    ref: 'MediaStorageConfiguration',
    description:
      'A structure that encapsulates, or contains, the media storage configuration properties.',
  },
)

export type MediaStorageConfiguration = Static<typeof MediaStorageConfigurationSchema>

export const DescribeMediaStorageConfigurationOutputSchema = Type.Object(
  {
    MediaStorageConfiguration: Type.Optional(
      Type.Intersect([
        MediaStorageConfigurationSchema,
        Type.Any({
          description:
            'A structure that encapsulates, or contains, the media storage configuration properties.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMediaStorageConfigurationOutput' },
)

export type DescribeMediaStorageConfigurationOutput = Static<
  typeof DescribeMediaStorageConfigurationOutputSchema
>

export const NotificationDestinationConfigSchema = Type.Object(
  {
    Uri: Type.Intersect([
      DestinationUriSchema,
      Type.Any({
        description:
          'The Uniform Resource Identifier (URI) that identifies where the images will be delivered.',
      }),
    ]),
  },
  {
    ref: 'NotificationDestinationConfig',
    description:
      'The structure that contains the information required to deliver a notification to a customer.',
  },
)

export type NotificationDestinationConfig = Static<typeof NotificationDestinationConfigSchema>

export const NotificationConfigurationSchema = Type.Object(
  {
    Status: Type.Intersect([
      ConfigurationStatusSchema,
      Type.Any({
        description: 'Indicates if a notification configuration is enabled or disabled.',
      }),
    ]),
    DestinationConfig: Type.Intersect([
      NotificationDestinationConfigSchema,
      Type.Any({
        description:
          'The destination information required to deliver a notification to a customer.',
      }),
    ]),
  },
  {
    ref: 'NotificationConfiguration',
    description:
      'The structure that contains the notification information for the KVS images delivery. If this parameter is null, the configuration will be deleted from the stream.',
  },
)

export type NotificationConfiguration = Static<typeof NotificationConfigurationSchema>

export const DescribeNotificationConfigurationOutputSchema = Type.Object(
  {
    NotificationConfiguration: Type.Optional(
      Type.Intersect([
        NotificationConfigurationSchema,
        Type.Any({
          description:
            'The structure that contains the information required for notifications. If the structure is null, the configuration will be deleted from the stream.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeNotificationConfigurationOutput' },
)

export type DescribeNotificationConfigurationOutput = Static<
  typeof DescribeNotificationConfigurationOutputSchema
>

export const ChannelNameSchema = Type.String({
  ref: 'ChannelName',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export type ChannelName = Static<typeof ChannelNameSchema>

export const ChannelTypeSchema = Type.Union(
  [Type.Literal('SINGLE_MASTER'), Type.Literal('FULL_MESH')],
  { ref: 'ChannelType' },
)

export type ChannelType = Static<typeof ChannelTypeSchema>

export const StatusSchema = Type.Union(
  [
    Type.Literal('CREATING'),
    Type.Literal('ACTIVE'),
    Type.Literal('UPDATING'),
    Type.Literal('DELETING'),
  ],
  { ref: 'Status' },
)

export type Status = Static<typeof StatusSchema>

export const SingleMasterConfigurationSchema = Type.Object(
  {
    MessageTtlSeconds: Type.Optional(
      Type.Intersect([
        MessageTtlSecondsSchema,
        Type.Any({
          description:
            'The period of time a signaling channel retains undelivered messages before they are discarded.',
        }),
      ]),
    ),
  },
  {
    ref: 'SingleMasterConfiguration',
    description:
      'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
  },
)

export type SingleMasterConfiguration = Static<typeof SingleMasterConfigurationSchema>

export const VersionSchema = Type.String({
  ref: 'Version',
  pattern: '[a-zA-Z0-9]+',
  minLength: 1,
  maxLength: 64,
})

export type Version = Static<typeof VersionSchema>

export const ChannelInfoSchema = Type.Object(
  {
    ChannelName: Type.Optional(
      Type.Intersect([
        ChannelNameSchema,
        Type.Any({ description: 'The name of the signaling channel.' }),
      ]),
    ),
    ChannelARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the signaling channel.' }),
      ]),
    ),
    ChannelType: Type.Optional(
      Type.Intersect([
        ChannelTypeSchema,
        Type.Any({ description: 'The type of the signaling channel.' }),
      ]),
    ),
    ChannelStatus: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({ description: 'Current status of the signaling channel.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The time at which the signaling channel was created.' }),
      ]),
    ),
    SingleMasterConfiguration: Type.Optional(
      Type.Intersect([
        SingleMasterConfigurationSchema,
        Type.Any({
          description:
            'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({ description: 'The current version of the signaling channel.' }),
      ]),
    ),
  },
  {
    ref: 'ChannelInfo',
    description: "A structure that encapsulates a signaling channel's metadata and properties.",
  },
)

export type ChannelInfo = Static<typeof ChannelInfoSchema>

export const DescribeSignalingChannelOutputSchema = Type.Object(
  {
    ChannelInfo: Type.Optional(
      Type.Intersect([
        ChannelInfoSchema,
        Type.Any({
          description:
            "A structure that encapsulates the specified signaling channel's metadata and properties.",
        }),
      ]),
    ),
  },
  { ref: 'DescribeSignalingChannelOutput' },
)

export type DescribeSignalingChannelOutput = Static<typeof DescribeSignalingChannelOutputSchema>

export const DeviceNameSchema = Type.String({
  ref: 'DeviceName',
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 128,
})

export type DeviceName = Static<typeof DeviceNameSchema>

export const MediaTypeSchema = Type.String({
  ref: 'MediaType',
  pattern: '[\\w\\-\\.\\+]+/[\\w\\-\\.\\+]+(,[\\w\\-\\.\\+]+/[\\w\\-\\.\\+]+)*',
  minLength: 1,
  maxLength: 128,
})

export type MediaType = Static<typeof MediaTypeSchema>

export const KmsKeyIdSchema = Type.String({
  ref: 'KmsKeyId',
  pattern: '.+',
  minLength: 1,
  maxLength: 2048,
})

export type KmsKeyId = Static<typeof KmsKeyIdSchema>

export const DataRetentionInHoursSchema = Type.Integer({ ref: 'DataRetentionInHours', minimum: 0 })

export type DataRetentionInHours = Static<typeof DataRetentionInHoursSchema>

export const StreamInfoSchema = Type.Object(
  {
    DeviceName: Type.Optional(
      Type.Intersect([
        DeviceNameSchema,
        Type.Any({ description: 'The name of the device that is associated with the stream.' }),
      ]),
    ),
    StreamName: Type.Optional(
      Type.Intersect([StreamNameSchema, Type.Any({ description: 'The name of the stream.' })]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the stream.' }),
      ]),
    ),
    MediaType: Type.Optional(
      Type.Intersect([
        MediaTypeSchema,
        Type.Any({ description: 'The <code>MediaType</code> of the stream. ' }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            'The ID of the Key Management Service (KMS) key that Kinesis Video Streams uses to encrypt data on the stream.',
        }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([VersionSchema, Type.Any({ description: 'The version of the stream.' })]),
    ),
    Status: Type.Optional(
      Type.Intersect([StatusSchema, Type.Any({ description: 'The status of the stream.' })]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'A time stamp that indicates when the stream was created.' }),
      ]),
    ),
    DataRetentionInHours: Type.Optional(
      Type.Intersect([
        DataRetentionInHoursSchema,
        Type.Any({ description: 'How long the stream retains data, in hours.' }),
      ]),
    ),
  },
  { ref: 'StreamInfo', description: 'An object describing a Kinesis video stream.' },
)

export type StreamInfo = Static<typeof StreamInfoSchema>

export const DescribeStreamOutputSchema = Type.Object(
  {
    StreamInfo: Type.Optional(
      Type.Intersect([
        StreamInfoSchema,
        Type.Any({ description: 'An object that describes the stream.' }),
      ]),
    ),
  },
  { ref: 'DescribeStreamOutput' },
)

export type DescribeStreamOutput = Static<typeof DescribeStreamOutputSchema>

export const DataEndpointSchema = Type.String({ ref: 'DataEndpoint' })

export type DataEndpoint = Static<typeof DataEndpointSchema>

export const GetDataEndpointOutputSchema = Type.Object(
  {
    DataEndpoint: Type.Optional(
      Type.Intersect([
        DataEndpointSchema,
        Type.Any({
          description:
            'The endpoint value. To read data from the stream or to write data to it, specify this endpoint in your application.',
        }),
      ]),
    ),
  },
  { ref: 'GetDataEndpointOutput' },
)

export type GetDataEndpointOutput = Static<typeof GetDataEndpointOutputSchema>

export const ChannelProtocolSchema = Type.Union(
  [Type.Literal('WSS'), Type.Literal('HTTPS'), Type.Literal('WEBRTC')],
  { ref: 'ChannelProtocol' },
)

export type ChannelProtocol = Static<typeof ChannelProtocolSchema>

export const ResourceEndpointSchema = Type.String({ ref: 'ResourceEndpoint' })

export type ResourceEndpoint = Static<typeof ResourceEndpointSchema>

export const ResourceEndpointListItemSchema = Type.Object(
  {
    Protocol: Type.Optional(
      Type.Intersect([
        ChannelProtocolSchema,
        Type.Any({
          description:
            'The protocol of the signaling channel returned by the <code>GetSignalingChannelEndpoint</code> API.',
        }),
      ]),
    ),
    ResourceEndpoint: Type.Optional(
      Type.Intersect([
        ResourceEndpointSchema,
        Type.Any({
          description:
            'The endpoint of the signaling channel returned by the <code>GetSignalingChannelEndpoint</code> API.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResourceEndpointListItem',
    description:
      'An object that describes the endpoint of the signaling channel returned by the <code>GetSignalingChannelEndpoint</code> API.',
  },
)

export type ResourceEndpointListItem = Static<typeof ResourceEndpointListItemSchema>

export const ResourceEndpointListSchema = Type.Array(ResourceEndpointListItemSchema, {
  ref: 'ResourceEndpointList',
})

export type ResourceEndpointList = Static<typeof ResourceEndpointListSchema>

export const GetSignalingChannelEndpointOutputSchema = Type.Object(
  {
    ResourceEndpointList: Type.Optional(
      Type.Intersect([
        ResourceEndpointListSchema,
        Type.Any({ description: 'A list of endpoints for the specified signaling channel.' }),
      ]),
    ),
  },
  { ref: 'GetSignalingChannelEndpointOutput' },
)

export type GetSignalingChannelEndpointOutput = Static<
  typeof GetSignalingChannelEndpointOutputSchema
>

export const ListOfProtocolsSchema = Type.Array(ChannelProtocolSchema, {
  ref: 'ListOfProtocols',
  minItems: 1,
  maxItems: 5,
})

export type ListOfProtocols = Static<typeof ListOfProtocolsSchema>

export const ChannelRoleSchema = Type.Union([Type.Literal('MASTER'), Type.Literal('VIEWER')], {
  ref: 'ChannelRole',
})

export type ChannelRole = Static<typeof ChannelRoleSchema>

export const ChannelInfoListSchema = Type.Array(ChannelInfoSchema, { ref: 'ChannelInfoList' })

export type ChannelInfoList = Static<typeof ChannelInfoListSchema>

export const ListSignalingChannelsOutputSchema = Type.Object(
  {
    ChannelInfoList: Type.Optional(
      Type.Intersect([
        ChannelInfoListSchema,
        Type.Any({ description: 'An array of <code>ChannelInfo</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, the call returns this element with a token. To get the next batch of streams, use this token in your next request.',
        }),
      ]),
    ),
  },
  { ref: 'ListSignalingChannelsOutput' },
)

export type ListSignalingChannelsOutput = Static<typeof ListSignalingChannelsOutputSchema>

export const ComparisonOperatorSchema = Type.Literal('BEGINS_WITH', { ref: 'ComparisonOperator' })

export type ComparisonOperator = Static<typeof ComparisonOperatorSchema>

export const StreamInfoListSchema = Type.Array(StreamInfoSchema, { ref: 'StreamInfoList' })

export type StreamInfoList = Static<typeof StreamInfoListSchema>

export const ListStreamsOutputSchema = Type.Object(
  {
    StreamInfoList: Type.Optional(
      Type.Intersect([
        StreamInfoListSchema,
        Type.Any({ description: 'An array of <code>StreamInfo</code> objects.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the response is truncated, the call returns this element with a token. To get the next batch of streams, use this token in your next request. ',
        }),
      ]),
    ),
  },
  { ref: 'ListStreamsOutput' },
)

export type ListStreamsOutput = Static<typeof ListStreamsOutputSchema>

export const ResourceTagsSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'ResourceTags',
  minProperties: 1,
  maxProperties: 50,
})

export type ResourceTags = Static<typeof ResourceTagsSchema>

export const ListTagsForResourceOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If you specify this parameter and the result of a <code>ListTagsForResource</code> call is truncated, the response includes a token that you can use in the next request to fetch the next set of tags. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        ResourceTagsSchema,
        Type.Any({
          description:
            'A map of tag keys and values associated with the specified signaling channel.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceOutput' },
)

export type ListTagsForResourceOutput = Static<typeof ListTagsForResourceOutputSchema>

export const ListTagsForStreamOutputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If you specify this parameter and the result of a <code>ListTags</code> call is truncated, the response includes a token that you can use in the next request to fetch the next set of tags.',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        ResourceTagsSchema,
        Type.Any({
          description: 'A map of tag keys and values associated with the specified stream.',
        }),
      ]),
    ),
  },
  { ref: 'ListTagsForStreamOutput' },
)

export type ListTagsForStreamOutput = Static<typeof ListTagsForStreamOutputSchema>

export const InvalidResourceFormatExceptionSchema = Type.Any({
  ref: 'InvalidResourceFormatException',
})

export type InvalidResourceFormatException = Static<typeof InvalidResourceFormatExceptionSchema>

export const StartEdgeConfigurationUpdateOutputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description: 'The name of the stream from which the edge configuration was updated.',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the stream.' }),
      ]),
    ),
    CreationTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The timestamp at which a stream’s edge configuration was first created.',
        }),
      ]),
    ),
    LastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description: 'The timestamp at which a stream’s edge configuration was last updated.',
        }),
      ]),
    ),
    SyncStatus: Type.Optional(
      Type.Intersect([
        SyncStatusSchema,
        Type.Any({
          description:
            " The current sync status of the stream's edge configuration. When you invoke this API, the sync status will be set to the <code>SYNCING</code> state. Use the <code>DescribeEdgeConfiguration</code> API to get the latest status of the edge configuration.",
        }),
      ]),
    ),
    FailedStatusDetails: Type.Optional(
      Type.Intersect([
        FailedStatusDetailsSchema,
        Type.Any({ description: 'A description of the generated failure status.' }),
      ]),
    ),
    EdgeConfig: Type.Optional(
      Type.Intersect([
        EdgeConfigSchema,
        Type.Any({
          description:
            "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
        }),
      ]),
    ),
  },
  { ref: 'StartEdgeConfigurationUpdateOutput' },
)

export type StartEdgeConfigurationUpdateOutput = Static<
  typeof StartEdgeConfigurationUpdateOutputSchema
>

export const NoDataRetentionExceptionSchema = Type.Any({ ref: 'NoDataRetentionException' })

export type NoDataRetentionException = Static<typeof NoDataRetentionExceptionSchema>

export const TagResourceOutputSchema = Type.Object({}, { ref: 'TagResourceOutput' })

export type TagResourceOutput = Static<typeof TagResourceOutputSchema>

export const TagStreamOutputSchema = Type.Object({}, { ref: 'TagStreamOutput' })

export type TagStreamOutput = Static<typeof TagStreamOutputSchema>

export const UntagResourceOutputSchema = Type.Object({}, { ref: 'UntagResourceOutput' })

export type UntagResourceOutput = Static<typeof UntagResourceOutputSchema>

export const UntagStreamOutputSchema = Type.Object({}, { ref: 'UntagStreamOutput' })

export type UntagStreamOutput = Static<typeof UntagStreamOutputSchema>

export const UpdateDataRetentionOutputSchema = Type.Object({}, { ref: 'UpdateDataRetentionOutput' })

export type UpdateDataRetentionOutput = Static<typeof UpdateDataRetentionOutputSchema>

export const UpdateImageGenerationConfigurationOutputSchema = Type.Object(
  {},
  { ref: 'UpdateImageGenerationConfigurationOutput' },
)

export type UpdateImageGenerationConfigurationOutput = Static<
  typeof UpdateImageGenerationConfigurationOutputSchema
>

export const UpdateMediaStorageConfigurationOutputSchema = Type.Object(
  {},
  { ref: 'UpdateMediaStorageConfigurationOutput' },
)

export type UpdateMediaStorageConfigurationOutput = Static<
  typeof UpdateMediaStorageConfigurationOutputSchema
>

export const UpdateNotificationConfigurationOutputSchema = Type.Object(
  {},
  { ref: 'UpdateNotificationConfigurationOutput' },
)

export type UpdateNotificationConfigurationOutput = Static<
  typeof UpdateNotificationConfigurationOutputSchema
>

export const UpdateSignalingChannelOutputSchema = Type.Object(
  {},
  { ref: 'UpdateSignalingChannelOutput' },
)

export type UpdateSignalingChannelOutput = Static<typeof UpdateSignalingChannelOutputSchema>

export const UpdateStreamOutputSchema = Type.Object({}, { ref: 'UpdateStreamOutput' })

export type UpdateStreamOutput = Static<typeof UpdateStreamOutputSchema>

export const APINameSchema = Type.Union(
  [
    Type.Literal('PUT_MEDIA'),
    Type.Literal('GET_MEDIA'),
    Type.Literal('LIST_FRAGMENTS'),
    Type.Literal('GET_MEDIA_FOR_FRAGMENT_LIST'),
    Type.Literal('GET_HLS_STREAMING_SESSION_URL'),
    Type.Literal('GET_DASH_STREAMING_SESSION_URL'),
    Type.Literal('GET_CLIP'),
    Type.Literal('GET_IMAGES'),
  ],
  { ref: 'APIName' },
)

export type APIName = Static<typeof APINameSchema>

export const ChannelNameConditionSchema = Type.Object(
  {
    ComparisonOperator: Type.Optional(
      Type.Intersect([
        ComparisonOperatorSchema,
        Type.Any({
          description:
            'A comparison operator. Currently, you can only specify the <code>BEGINS_WITH</code> operator, which finds signaling channels whose names begin with a given prefix.',
        }),
      ]),
    ),
    ComparisonValue: Type.Optional(
      Type.Intersect([ChannelNameSchema, Type.Any({ description: 'A value to compare.' })]),
    ),
  },
  {
    ref: 'ChannelNameCondition',
    description:
      'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
  },
)

export type ChannelNameCondition = Static<typeof ChannelNameConditionSchema>

export const TagOnCreateListSchema = Type.Array(TagSchema, {
  ref: 'TagOnCreateList',
  minItems: 0,
  maxItems: 50,
})

export type TagOnCreateList = Static<typeof TagOnCreateListSchema>

export const CreateSignalingChannelInputSchema = Type.Object(
  {
    ChannelName: Type.Intersect([
      ChannelNameSchema,
      Type.Any({
        description:
          'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
      }),
    ]),
    ChannelType: Type.Optional(
      Type.Intersect([
        ChannelTypeSchema,
        Type.Any({
          description:
            'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
        }),
      ]),
    ),
    SingleMasterConfiguration: Type.Optional(
      Type.Intersect([
        SingleMasterConfigurationSchema,
        Type.Any({
          description:
            'A structure containing the configuration for the <code>SINGLE_MASTER</code> channel type. ',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagOnCreateListSchema,
        Type.Any({
          description:
            'A set of tags (key-value pairs) that you want to associate with this channel.',
        }),
      ]),
    ),
  },
  { ref: 'CreateSignalingChannelInput' },
)

export type CreateSignalingChannelInput = Static<typeof CreateSignalingChannelInputSchema>

export const CreateStreamInputSchema = Type.Object(
  {
    DeviceName: Type.Optional(
      Type.Intersect([
        DeviceNameSchema,
        Type.Any({
          description:
            '<p>The name of the device that is writing to the stream. </p> <note> <p>In the current implementation, Kinesis Video Streams does not use this name.</p> </note>',
        }),
      ]),
    ),
    StreamName: Type.Intersect([
      StreamNameSchema,
      Type.Any({
        description:
          '<p>A name for the stream that you are creating.</p> <p>The stream name is an identifier for the stream, and must be unique for each account and region.</p>',
      }),
    ]),
    MediaType: Type.Optional(
      Type.Intersect([
        MediaTypeSchema,
        Type.Any({
          description:
            '<p>The media type of the stream. Consumers of the stream can use this information when processing the stream. For more information about media types, see <a href="http://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a>. If you choose to specify the <code>MediaType</code>, see <a href="https://tools.ietf.org/html/rfc6838#section-4.2">Naming Requirements</a> for guidelines.</p> <p>Example valid values include "video/h264" and "video/h264,audio/aac".</p> <p>This parameter is optional; the default value is <code>null</code> (or empty in JSON).</p>',
        }),
      ]),
    ),
    KmsKeyId: Type.Optional(
      Type.Intersect([
        KmsKeyIdSchema,
        Type.Any({
          description:
            '<p>The ID of the Key Management Service (KMS) key that you want Kinesis Video Streams to use to encrypt stream data.</p> <p>If no key ID is specified, the default, Kinesis Video-managed key (<code>aws/kinesisvideo</code>) is used.</p> <p> For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">DescribeKey</a>. </p>',
        }),
      ]),
    ),
    DataRetentionInHours: Type.Optional(
      Type.Intersect([
        DataRetentionInHoursSchema,
        Type.Any({
          description:
            '<p>The number of hours that you want to retain the data in the stream. Kinesis Video Streams retains the data in a data store that is associated with the stream.</p> <p>The default value is 0, indicating that the stream does not persist data.</p> <p>When the <code>DataRetentionInHours</code> value is 0, consumers can still consume the fragments that remain in the service host buffer, which has a retention time limit of 5 minutes and a retention memory limit of 200 MB. Fragments are removed from the buffer when either limit is reached.</p>',
        }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        ResourceTagsSchema,
        Type.Any({
          description:
            'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
        }),
      ]),
    ),
  },
  { ref: 'CreateStreamInput' },
)

export type CreateStreamInput = Static<typeof CreateStreamInputSchema>

export const DataRetentionChangeInHoursSchema = Type.Integer({
  ref: 'DataRetentionChangeInHours',
  minimum: 1,
})

export type DataRetentionChangeInHours = Static<typeof DataRetentionChangeInHoursSchema>

export const DeleteSignalingChannelInputSchema = Type.Object(
  {
    ChannelARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel that you want to delete.',
      }),
    ]),
    CurrentVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            'The current version of the signaling channel that you want to delete. You can obtain the current version by invoking the <code>DescribeSignalingChannel</code> or <code>ListSignalingChannels</code> API operations.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteSignalingChannelInput' },
)

export type DeleteSignalingChannelInput = Static<typeof DeleteSignalingChannelInputSchema>

export const DeleteStreamInputSchema = Type.Object(
  {
    StreamARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the stream that you want to delete. ',
      }),
    ]),
    CurrentVersion: Type.Optional(
      Type.Intersect([
        VersionSchema,
        Type.Any({
          description:
            '<p>Optional: The version of the stream that you want to delete. </p> <p>Specify the version as a safeguard to ensure that your are deleting the correct stream. To get the stream version, use the <code>DescribeStream</code> API.</p> <p>If not specified, only the <code>CreationTime</code> is checked before deleting the stream.</p>',
        }),
      ]),
    ),
  },
  { ref: 'DeleteStreamInput' },
)

export type DeleteStreamInput = Static<typeof DeleteStreamInputSchema>

export const DescribeEdgeConfigurationInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description:
            'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code>or the <code>StreamARN</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEdgeConfigurationInput' },
)

export type DescribeEdgeConfigurationInput = Static<typeof DescribeEdgeConfigurationInputSchema>

export const DescribeImageGenerationConfigurationInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description:
            'The name of the stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Kinesis video stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeImageGenerationConfigurationInput' },
)

export type DescribeImageGenerationConfigurationInput = Static<
  typeof DescribeImageGenerationConfigurationInputSchema
>

export const MappedResourceConfigurationListLimitSchema = Type.Integer({
  ref: 'MappedResourceConfigurationListLimit',
  minimum: 1,
  maximum: 1,
})

export type MappedResourceConfigurationListLimit = Static<
  typeof MappedResourceConfigurationListLimitSchema
>

export const DescribeMappedResourceConfigurationInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([StreamNameSchema, Type.Any({ description: 'The name of the stream.' })]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the stream.' }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        MappedResourceConfigurationListLimitSchema,
        Type.Any({ description: 'The maximum number of results to return in the response.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'The token to provide in your next request, to get another batch of results.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeMappedResourceConfigurationInput' },
)

export type DescribeMappedResourceConfigurationInput = Static<
  typeof DescribeMappedResourceConfigurationInputSchema
>

export const DescribeMediaStorageConfigurationInputSchema = Type.Object(
  {
    ChannelName: Type.Optional(
      Type.Intersect([ChannelNameSchema, Type.Any({ description: 'The name of the channel.' })]),
    ),
    ChannelARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the channel.' }),
      ]),
    ),
  },
  { ref: 'DescribeMediaStorageConfigurationInput' },
)

export type DescribeMediaStorageConfigurationInput = Static<
  typeof DescribeMediaStorageConfigurationInputSchema
>

export const DescribeNotificationConfigurationInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description:
            'The name of the stream from which to retrieve the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to retrieve the notification configuration. You must specify either the <code>StreamName</code> or the StreamARN.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeNotificationConfigurationInput' },
)

export type DescribeNotificationConfigurationInput = Static<
  typeof DescribeNotificationConfigurationInputSchema
>

export const DescribeSignalingChannelInputSchema = Type.Object(
  {
    ChannelName: Type.Optional(
      Type.Intersect([
        ChannelNameSchema,
        Type.Any({ description: 'The name of the signaling channel that you want to describe.' }),
      ]),
    ),
    ChannelARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The ARN of the signaling channel that you want to describe.' }),
      ]),
    ),
  },
  { ref: 'DescribeSignalingChannelInput' },
)

export type DescribeSignalingChannelInput = Static<typeof DescribeSignalingChannelInputSchema>

export const DescribeStreamInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([StreamNameSchema, Type.Any({ description: 'The name of the stream.' })]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the stream.' }),
      ]),
    ),
  },
  { ref: 'DescribeStreamInput' },
)

export type DescribeStreamInput = Static<typeof DescribeStreamInputSchema>

export const FormatConfigKeySchema = Type.Literal('JPEGQuality', { ref: 'FormatConfigKey' })

export type FormatConfigKey = Static<typeof FormatConfigKeySchema>

export const GetDataEndpointInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description:
            'The name of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamARN</code> in the request.',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamName</code> in the request. ',
        }),
      ]),
    ),
    APIName: Type.Intersect([
      APINameSchema,
      Type.Any({ description: 'The name of the API action for which to get an endpoint.' }),
    ]),
  },
  { ref: 'GetDataEndpointInput' },
)

export type GetDataEndpointInput = Static<typeof GetDataEndpointInputSchema>

export const SingleMasterChannelEndpointConfigurationSchema = Type.Object(
  {
    Protocols: Type.Optional(
      Type.Intersect([
        ListOfProtocolsSchema,
        Type.Any({
          description:
            'This property is used to determine the nature of communication over this <code>SINGLE_MASTER</code> signaling channel. If <code>WSS</code> is specified, this API returns a websocket endpoint. If <code>HTTPS</code> is specified, this API returns an <code>HTTPS</code> endpoint.',
        }),
      ]),
    ),
    Role: Type.Optional(
      Type.Intersect([
        ChannelRoleSchema,
        Type.Any({
          description:
            'This property is used to determine messaging permissions in this <code>SINGLE_MASTER</code> signaling channel. If <code>MASTER</code> is specified, this API returns an endpoint that a client can use to receive offers from and send answers to any of the viewers on this signaling channel. If <code>VIEWER</code> is specified, this API returns an endpoint that a client can use only to send offers to another <code>MASTER</code> client on this signaling channel. ',
        }),
      ]),
    ),
  },
  {
    ref: 'SingleMasterChannelEndpointConfiguration',
    description:
      'An object that contains the endpoint configuration for the <code>SINGLE_MASTER</code> channel type. ',
  },
)

export type SingleMasterChannelEndpointConfiguration = Static<
  typeof SingleMasterChannelEndpointConfigurationSchema
>

export const GetSignalingChannelEndpointInputSchema = Type.Object(
  {
    ChannelARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the signalling channel for which you want to get an endpoint.',
      }),
    ]),
    SingleMasterChannelEndpointConfiguration: Type.Optional(
      Type.Intersect([
        SingleMasterChannelEndpointConfigurationSchema,
        Type.Any({
          description:
            'A structure containing the endpoint configuration for the <code>SINGLE_MASTER</code> channel type.',
        }),
      ]),
    ),
  },
  { ref: 'GetSignalingChannelEndpointInput' },
)

export type GetSignalingChannelEndpointInput = Static<typeof GetSignalingChannelEndpointInputSchema>

export const ListStreamsInputLimitSchema = Type.Integer({
  ref: 'ListStreamsInputLimit',
  minimum: 1,
  maximum: 10000,
})

export type ListStreamsInputLimit = Static<typeof ListStreamsInputLimitSchema>

export const ListSignalingChannelsInputSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListStreamsInputLimitSchema,
        Type.Any({
          description:
            'The maximum number of channels to return in the response. The default is 500.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If you specify this parameter, when the result of a <code>ListSignalingChannels</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of channels, provide this token in your next request.',
        }),
      ]),
    ),
    ChannelNameCondition: Type.Optional(
      Type.Intersect([
        ChannelNameConditionSchema,
        Type.Any({
          description: 'Optional: Returns only the channels that satisfy a specific condition.',
        }),
      ]),
    ),
  },
  { ref: 'ListSignalingChannelsInput' },
)

export type ListSignalingChannelsInput = Static<typeof ListSignalingChannelsInputSchema>

export const StreamNameConditionSchema = Type.Object(
  {
    ComparisonOperator: Type.Optional(
      Type.Intersect([
        ComparisonOperatorSchema,
        Type.Any({
          description:
            'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
        }),
      ]),
    ),
    ComparisonValue: Type.Optional(
      Type.Intersect([StreamNameSchema, Type.Any({ description: 'A value to compare.' })]),
    ),
  },
  {
    ref: 'StreamNameCondition',
    description:
      'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
  },
)

export type StreamNameCondition = Static<typeof StreamNameConditionSchema>

export const ListStreamsInputSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        ListStreamsInputLimitSchema,
        Type.Any({
          description:
            'The maximum number of streams to return in the response. The default is 10,000.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If you specify this parameter, when the result of a <code>ListStreams</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of streams, provide this token in your next request.',
        }),
      ]),
    ),
    StreamNameCondition: Type.Optional(
      Type.Intersect([
        StreamNameConditionSchema,
        Type.Any({
          description:
            'Optional: Returns only streams that satisfy a specific condition. Currently, you can specify only the prefix of a stream name as a condition. ',
        }),
      ]),
    ),
  },
  { ref: 'ListStreamsInput' },
)

export type ListStreamsInput = Static<typeof ListStreamsInputSchema>

export const ListTagsForResourceInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If you specify this parameter and the result of a <code>ListTagsForResource</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags. ',
        }),
      ]),
    ),
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel for which you want to list tags.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceInput' },
)

export type ListTagsForResourceInput = Static<typeof ListTagsForResourceInputSchema>

export const ListTagsForStreamInputSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If you specify this parameter and the result of a <code>ListTagsForStream</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags.',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the stream that you want to list tags for.',
        }),
      ]),
    ),
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the stream that you want to list tags for.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForStreamInput' },
)

export type ListTagsForStreamInput = Static<typeof ListTagsForStreamInputSchema>

export const StartEdgeConfigurationUpdateInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description:
            'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            ' The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
      ]),
    ),
    EdgeConfig: Type.Intersect([
      EdgeConfigSchema,
      Type.Any({
        description: 'The edge configuration details required to invoke the update process.',
      }),
    ]),
  },
  { ref: 'StartEdgeConfigurationUpdateInput' },
)

export type StartEdgeConfigurationUpdateInput = Static<
  typeof StartEdgeConfigurationUpdateInputSchema
>

export const TagKeyListSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 50,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList', minItems: 1, maxItems: 50 })

export type TagList = Static<typeof TagListSchema>

export const TagResourceInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel to which you want to add tags.',
      }),
    ]),
    Tags: Type.Intersect([
      TagListSchema,
      Type.Any({
        description:
          'A list of tags to associate with the specified signaling channel. Each tag is a key-value pair.',
      }),
    ]),
  },
  { ref: 'TagResourceInput' },
)

export type TagResourceInput = Static<typeof TagResourceInputSchema>

export const TagStreamInputSchema = Type.Object(
  {
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the resource that you want to add the tag or tags to.',
        }),
      ]),
    ),
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description: 'The name of the stream that you want to add the tag or tags to.',
        }),
      ]),
    ),
    Tags: Type.Intersect([
      ResourceTagsSchema,
      Type.Any({
        description:
          'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
      }),
    ]),
  },
  { ref: 'TagStreamInput' },
)

export type TagStreamInput = Static<typeof TagStreamInputSchema>

export const UntagResourceInputSchema = Type.Object(
  {
    ResourceARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel from which you want to remove tags.',
      }),
    ]),
    TagKeyList: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'A list of the keys of the tags that you want to remove.' }),
    ]),
  },
  { ref: 'UntagResourceInput' },
)

export type UntagResourceInput = Static<typeof UntagResourceInputSchema>

export const UntagStreamInputSchema = Type.Object(
  {
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the stream that you want to remove tags from.',
        }),
      ]),
    ),
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({ description: 'The name of the stream that you want to remove tags from.' }),
      ]),
    ),
    TagKeyList: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'A list of the keys of the tags that you want to remove.' }),
    ]),
  },
  { ref: 'UntagStreamInput' },
)

export type UntagStreamInput = Static<typeof UntagStreamInputSchema>

export const UpdateDataRetentionOperationSchema = Type.Union(
  [Type.Literal('INCREASE_DATA_RETENTION'), Type.Literal('DECREASE_DATA_RETENTION')],
  { ref: 'UpdateDataRetentionOperation' },
)

export type UpdateDataRetentionOperation = Static<typeof UpdateDataRetentionOperationSchema>

export const UpdateDataRetentionInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description: 'The name of the stream whose retention period you want to change.',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the stream whose retention period you want to change.',
        }),
      ]),
    ),
    CurrentVersion: Type.Intersect([
      VersionSchema,
      Type.Any({
        description:
          'The version of the stream whose retention period you want to change. To get the version, call either the <code>DescribeStream</code> or the <code>ListStreams</code> API.',
      }),
    ]),
    Operation: Type.Intersect([
      UpdateDataRetentionOperationSchema,
      Type.Any({
        description: 'Indicates whether you want to increase or decrease the retention period.',
      }),
    ]),
    DataRetentionChangeInHours: Type.Intersect([
      DataRetentionChangeInHoursSchema,
      Type.Any({
        description:
          'The retention period, in hours. The value you specify replaces the current value. The maximum value for this parameter is 87600 (ten years).',
      }),
    ]),
  },
  { ref: 'UpdateDataRetentionInput' },
)

export type UpdateDataRetentionInput = Static<typeof UpdateDataRetentionInputSchema>

export const UpdateImageGenerationConfigurationInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description:
            'The name of the stream from which to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
      ]),
    ),
    ImageGenerationConfiguration: Type.Optional(
      Type.Intersect([
        ImageGenerationConfigurationSchema,
        Type.Any({
          description:
            'The structure that contains the information required for the KVS images delivery. If the structure is null, the configuration will be deleted from the stream.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateImageGenerationConfigurationInput' },
)

export type UpdateImageGenerationConfigurationInput = Static<
  typeof UpdateImageGenerationConfigurationInputSchema
>

export const UpdateMediaStorageConfigurationInputSchema = Type.Object(
  {
    ChannelARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the channel.' }),
    ]),
    MediaStorageConfiguration: Type.Intersect([
      MediaStorageConfigurationSchema,
      Type.Any({
        description:
          'A structure that encapsulates, or contains, the media storage configuration properties.',
      }),
    ]),
  },
  { ref: 'UpdateMediaStorageConfigurationInput' },
)

export type UpdateMediaStorageConfigurationInput = Static<
  typeof UpdateMediaStorageConfigurationInputSchema
>

export const UpdateNotificationConfigurationInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description:
            'The name of the stream from which to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
      ]),
    ),
    NotificationConfiguration: Type.Optional(
      Type.Intersect([
        NotificationConfigurationSchema,
        Type.Any({
          description:
            'The structure containing the information required for notifications. If the structure is null, the configuration will be deleted from the stream.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateNotificationConfigurationInput' },
)

export type UpdateNotificationConfigurationInput = Static<
  typeof UpdateNotificationConfigurationInputSchema
>

export const UpdateSignalingChannelInputSchema = Type.Object(
  {
    ChannelARN: Type.Intersect([
      ResourceARNSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel that you want to update.',
      }),
    ]),
    CurrentVersion: Type.Intersect([
      VersionSchema,
      Type.Any({
        description: 'The current version of the signaling channel that you want to update.',
      }),
    ]),
    SingleMasterConfiguration: Type.Optional(
      Type.Intersect([
        SingleMasterConfigurationSchema,
        Type.Any({
          description:
            'The structure containing the configuration for the <code>SINGLE_MASTER</code> type of the signaling channel that you want to update. ',
        }),
      ]),
    ),
  },
  { ref: 'UpdateSignalingChannelInput' },
)

export type UpdateSignalingChannelInput = Static<typeof UpdateSignalingChannelInputSchema>

export const UpdateStreamInputSchema = Type.Object(
  {
    StreamName: Type.Optional(
      Type.Intersect([
        StreamNameSchema,
        Type.Any({
          description:
            '<p>The name of the stream whose metadata you want to update.</p> <p>The stream name is an identifier for the stream, and must be unique for each account and region.</p>',
        }),
      ]),
    ),
    StreamARN: Type.Optional(
      Type.Intersect([
        ResourceARNSchema,
        Type.Any({ description: 'The ARN of the stream whose metadata you want to update.' }),
      ]),
    ),
    CurrentVersion: Type.Intersect([
      VersionSchema,
      Type.Any({ description: 'The version of the stream whose metadata you want to update.' }),
    ]),
    DeviceName: Type.Optional(
      Type.Intersect([
        DeviceNameSchema,
        Type.Any({
          description:
            '<p>The name of the device that is writing to the stream. </p> <note> <p> In the current implementation, Kinesis Video Streams does not use this name. </p> </note>',
        }),
      ]),
    ),
    MediaType: Type.Optional(
      Type.Intersect([
        MediaTypeSchema,
        Type.Any({
          description:
            '<p>The stream\'s media type. Use <code>MediaType</code> to specify the type of content that the stream contains to the consumers of the stream. For more information about media types, see <a href="http://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a>. If you choose to specify the <code>MediaType</code>, see <a href="https://tools.ietf.org/html/rfc6838#section-4.2">Naming Requirements</a>.</p> <p>To play video on the console, you must specify the correct video type. For example, if the video in the stream is H.264, specify <code>video/h264</code> as the <code>MediaType</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateStreamInput' },
)

export type UpdateStreamInput = Static<typeof UpdateStreamInputSchema>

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
