import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ResourceARNSchema = type('string')
  .and(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'ResourceARN' })

export type ResourceARN = typeof ResourceARNSchema.infer

export const CreateSignalingChannelOutputSchema = type({
  'ChannelARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the created channel.'),
  ),
}).configure({ ref: 'CreateSignalingChannelOutput' })

export type CreateSignalingChannelOutput = typeof CreateSignalingChannelOutputSchema.infer

export const MessageTtlSecondsSchema = type(
  'number.integer >= 5 & number.integer <= 120',
).configure({ ref: 'MessageTtlSeconds' })

export type MessageTtlSeconds = typeof MessageTtlSecondsSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'TagKey' })

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'TagValue' })

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      'The key of the tag that is associated with the specified signaling channel.',
    ),
  ),
  Value: type(TagValueSchema).and(
    type('unknown').describe(
      'The value of the tag that is associated with the specified signaling channel.',
    ),
  ),
})
  .describe('A key and value pair that is associated with the specified signaling channel.')
  .configure({ ref: 'Tag' })

export type Tag = typeof TagSchema.infer

export const InvalidArgumentExceptionSchema = type('unknown').configure({
  ref: 'InvalidArgumentException',
})

export type InvalidArgumentException = typeof InvalidArgumentExceptionSchema.infer

export const ClientLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'ClientLimitExceededException',
})

export type ClientLimitExceededException = typeof ClientLimitExceededExceptionSchema.infer

export const AccountChannelLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'AccountChannelLimitExceededException',
})

export type AccountChannelLimitExceededException =
  typeof AccountChannelLimitExceededExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown').configure({
  ref: 'ResourceInUseException',
})

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const AccessDeniedExceptionSchema = type('unknown').configure({
  ref: 'AccessDeniedException',
})

export type AccessDeniedException = typeof AccessDeniedExceptionSchema.infer

export const TagsPerResourceExceededLimitExceptionSchema = type('unknown').configure({
  ref: 'TagsPerResourceExceededLimitException',
})

export type TagsPerResourceExceededLimitException =
  typeof TagsPerResourceExceededLimitExceptionSchema.infer

export const CreateStreamOutputSchema = type({
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the stream.'),
  ),
}).configure({ ref: 'CreateStreamOutput' })

export type CreateStreamOutput = typeof CreateStreamOutputSchema.infer

export const AccountStreamLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'AccountStreamLimitExceededException',
})

export type AccountStreamLimitExceededException =
  typeof AccountStreamLimitExceededExceptionSchema.infer

export const DeviceStreamLimitExceededExceptionSchema = type('unknown').configure({
  ref: 'DeviceStreamLimitExceededException',
})

export type DeviceStreamLimitExceededException =
  typeof DeviceStreamLimitExceededExceptionSchema.infer

export const InvalidDeviceExceptionSchema = type('unknown').configure({
  ref: 'InvalidDeviceException',
})

export type InvalidDeviceException = typeof InvalidDeviceExceptionSchema.infer

export const DeleteSignalingChannelOutputSchema = type({}).configure({
  ref: 'DeleteSignalingChannelOutput',
})

export type DeleteSignalingChannelOutput = typeof DeleteSignalingChannelOutputSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown').configure({
  ref: 'ResourceNotFoundException',
})

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const VersionMismatchExceptionSchema = type('unknown').configure({
  ref: 'VersionMismatchException',
})

export type VersionMismatchException = typeof VersionMismatchExceptionSchema.infer

export const DeleteStreamOutputSchema = type({}).configure({ ref: 'DeleteStreamOutput' })

export type DeleteStreamOutput = typeof DeleteStreamOutputSchema.infer

export const NotAuthorizedExceptionSchema = type('unknown').configure({
  ref: 'NotAuthorizedException',
})

export type NotAuthorizedException = typeof NotAuthorizedExceptionSchema.infer

export const StreamNameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'StreamName' })

export type StreamName = typeof StreamNameSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).configure({ ref: 'Timestamp' })

export type Timestamp = typeof TimestampSchema.infer

export const SyncStatusSchema = type(
  "'SYNCING' | 'ACKNOWLEDGED' | 'IN_SYNC' | 'SYNC_FAILED' | 'DELETING' | 'DELETE_FAILED'",
).configure({ ref: 'SyncStatus' })

export type SyncStatus = typeof SyncStatusSchema.infer

export const FailedStatusDetailsSchema = type('string').configure({ ref: 'FailedStatusDetails' })

export type FailedStatusDetails = typeof FailedStatusDetailsSchema.infer

export const HubDeviceArnSchema = type('string')
  .and(/arn:[a-z\d-]+:iot:[a-z0-9-]+:[0-9]+:thing\/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .configure({ ref: 'HubDeviceArn' })

export type HubDeviceArn = typeof HubDeviceArnSchema.infer

export const MediaUriSecretArnSchema = type('string')
  .and(/arn:[a-z\d-]+:secretsmanager:[a-z0-9-]+:[0-9]+:secret:[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'MediaUriSecretArn' })

export type MediaUriSecretArn = typeof MediaUriSecretArnSchema.infer

export const MediaUriTypeSchema = type("'RTSP_URI' | 'FILE_URI'").configure({ ref: 'MediaUriType' })

export type MediaUriType = typeof MediaUriTypeSchema.infer

export const MediaSourceConfigSchema = type({
  MediaUriSecretArn: type(MediaUriSecretArnSchema).and(
    type('unknown').describe(
      'The AWS Secrets Manager ARN for the username and password of the camera, or a local media file location.',
    ),
  ),
  MediaUriType: type(MediaUriTypeSchema).and(
    type('unknown').describe(
      '<p>The Uniform Resource Identifier (URI) type. The <code>FILE_URI</code> value can be used to stream local media files.</p> <note> <p>Preview only supports the <code>RTSP_URI</code> media source URI format .</p> </note>',
    ),
  ),
})
  .describe(
    'The configuration details that consist of the credentials required (<code>MediaUriSecretArn</code> and <code>MediaUriType</code>) to access the media files that are streamed to the camera.',
  )
  .configure({ ref: 'MediaSourceConfig' })

export type MediaSourceConfig = typeof MediaSourceConfigSchema.infer

export const ScheduleExpressionSchema = type('string')
  .and(/[^\n]{11,100}/)
  .narrow((data, ctx) => [...data].length >= 11 || ctx.mustBe('at least 11 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
  .configure({ ref: 'ScheduleExpression' })

export type ScheduleExpression = typeof ScheduleExpressionSchema.infer

export const DurationInSecondsSchema = type(
  'number.integer >= 60 & number.integer <= 3600',
).configure({ ref: 'DurationInSeconds' })

export type DurationInSeconds = typeof DurationInSecondsSchema.infer

export const ScheduleConfigSchema = type({
  ScheduleExpression: type(ScheduleExpressionSchema).and(
    type('unknown').describe(
      '<p>The Quartz cron expression that takes care of scheduling jobs to record from the camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> is not provided for the <code>RecorderConfig</code>, then the Edge Agent will always be set to recording mode.</p> <p>For more information about Quartz, refer to the <a href="http://www.quartz-scheduler.org/documentation/quartz-2.3.0/tutorials/crontrigger.html"> <i>Cron Trigger Tutorial</i> </a> page to understand the valid expressions and its use.</p>',
    ),
  ),
  DurationInSeconds: type(DurationInSecondsSchema).and(
    type('unknown').describe(
      'The total duration to record the media. If the <code>ScheduleExpression</code> attribute is provided, then the <code>DurationInSeconds</code> attribute should also be specified.',
    ),
  ),
})
  .describe(
    '<p>This API enables you to specify the duration that the camera, or local media file, should record onto the Edge Agent. The <code>ScheduleConfig</code> consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutes</code> attributes. </p> <p>If the <code>ScheduleExpression</code> is not provided, then the Edge Agent will always be set to recording mode.</p>',
  )
  .configure({ ref: 'ScheduleConfig' })

export type ScheduleConfig = typeof ScheduleConfigSchema.infer

export const RecorderConfigSchema = type({
  MediaSourceConfig: type(MediaSourceConfigSchema).and(
    type('unknown').describe(
      'The configuration details that consist of the credentials required (<code>MediaUriSecretArn</code> and <code>MediaUriType</code>) to access the media files streamed to the camera. ',
    ),
  ),
  'ScheduleConfig?': type(ScheduleConfigSchema).and(
    type('unknown').describe(
      'The configuration that consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutes</code> details that specify the scheduling to record from a camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> attribute is not provided, then the Edge Agent will always be set to recording mode.',
    ),
  ),
})
  .describe(
    'The recorder configuration consists of the local <code>MediaSourceConfig</code> details that are used as credentials to accesss the local media files streamed on the camera. ',
  )
  .configure({ ref: 'RecorderConfig' })

export type RecorderConfig = typeof RecorderConfigSchema.infer

export const UploaderConfigSchema = type({
  ScheduleConfig: type(ScheduleConfigSchema).and(
    type('unknown').describe(
      'The configuration that consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutes</code>details that specify the scheduling to record from a camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> is not provided, then the Edge Agent will always be in recording mode.',
    ),
  ),
})
  .describe(
    'The configuration that consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutesdetails</code>, that specify the scheduling to record from a camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> is not provided, then the Edge Agent will always be in upload mode. ',
  )
  .configure({ ref: 'UploaderConfig' })

export type UploaderConfig = typeof UploaderConfigSchema.infer

export const EdgeRetentionInHoursSchema = type(
  'number.integer >= 1 & number.integer <= 720',
).configure({ ref: 'EdgeRetentionInHours' })

export type EdgeRetentionInHours = typeof EdgeRetentionInHoursSchema.infer

export const MaxLocalMediaSizeInMBSchema = type(
  'number.integer >= 64 & number.integer <= 2000000',
).configure({ ref: 'MaxLocalMediaSizeInMB' })

export type MaxLocalMediaSizeInMB = typeof MaxLocalMediaSizeInMBSchema.infer

export const StrategyOnFullSizeSchema = type("'DELETE_OLDEST_MEDIA' | 'DENY_NEW_MEDIA'").configure({
  ref: 'StrategyOnFullSize',
})

export type StrategyOnFullSize = typeof StrategyOnFullSizeSchema.infer

export const LocalSizeConfigSchema = type({
  'MaxLocalMediaSizeInMB?': type(MaxLocalMediaSizeInMBSchema).and(
    type('unknown').describe(
      'The overall maximum size of the media that you want to store for a stream on the Edge Agent. ',
    ),
  ),
  'StrategyOnFullSize?': type(StrategyOnFullSizeSchema).and(
    type('unknown').describe(
      'The strategy to perform when a stream’s <code>MaxLocalMediaSizeInMB</code> limit is reached.',
    ),
  ),
})
  .describe(
    "The configuration details that include the maximum size of the media (<code>MaxLocalMediaSizeInMB</code>) that you want to store for a stream on the Edge Agent, as well as the strategy that should be used (<code>StrategyOnFullSize</code>) when a stream's maximum size has been reached.",
  )
  .configure({ ref: 'LocalSizeConfig' })

export type LocalSizeConfig = typeof LocalSizeConfigSchema.infer

export const DeleteAfterUploadSchema = type('boolean').configure({ ref: 'DeleteAfterUpload' })

export type DeleteAfterUpload = typeof DeleteAfterUploadSchema.infer

export const DeletionConfigSchema = type({
  'EdgeRetentionInHours?': type(EdgeRetentionInHoursSchema).and(
    type('unknown').describe(
      'The number of hours that you want to retain the data in the stream on the Edge Agent. The default value of the retention time is 720 hours, which translates to 30 days.',
    ),
  ),
  'LocalSizeConfig?': type(LocalSizeConfigSchema).and(
    type('unknown').describe(
      'The value of the local size required in order to delete the edge configuration.',
    ),
  ),
  'DeleteAfterUpload?': type(DeleteAfterUploadSchema).and(
    type('unknown').describe(
      '<p>The <code>boolean</code> value used to indicate whether or not you want to mark the media for deletion, once it has been uploaded to the Kinesis Video Stream cloud. The media files can be deleted if any of the deletion configuration values are set to <code>true</code>, such as when the limit for the <code>EdgeRetentionInHours</code>, or the <code>MaxLocalMediaSizeInMB</code>, has been reached. </p> <p>Since the default value is set to <code>true</code>, configure the uploader schedule such that the media files are not being deleted before they are initially uploaded to AWS cloud.</p>',
    ),
  ),
})
  .describe(
    'The configuration details required to delete the connection of the stream from the Edge Agent.',
  )
  .configure({ ref: 'DeletionConfig' })

export type DeletionConfig = typeof DeletionConfigSchema.infer

export const EdgeConfigSchema = type({
  HubDeviceArn: type(HubDeviceArnSchema).and(
    type('unknown').describe('The "<b>Internet of Things (IoT) Thing</b>" Arn of the stream.'),
  ),
  RecorderConfig: type(RecorderConfigSchema).and(
    type('unknown').describe(
      'The recorder configuration consists of the local <code>MediaSourceConfig</code> details, that are used as credentials to access the local media files streamed on the camera. ',
    ),
  ),
  'UploaderConfig?': type(UploaderConfigSchema).and(
    type('unknown').describe(
      'The uploader configuration contains the <code>ScheduleExpression</code> details that are used to schedule upload jobs for the recorded media files from the Edge Agent to a Kinesis Video Stream.',
    ),
  ),
  'DeletionConfig?': type(DeletionConfigSchema).and(
    type('unknown').describe(
      'The deletion configuration is made up of the retention time (<code>EdgeRetentionInHours</code>) and local size configuration (<code>LocalSizeConfig</code>) details that are used to make the deletion.',
    ),
  ),
})
  .describe(
    "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
  )
  .configure({ ref: 'EdgeConfig' })

export type EdgeConfig = typeof EdgeConfigSchema.infer

export const DescribeEdgeConfigurationOutputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe(
      'The name of the stream from which the edge configuration was updated.',
    ),
  ),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the stream.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp at which a stream’s edge configuration was first created.',
    ),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp at which a stream’s edge configuration was last updated.',
    ),
  ),
  'SyncStatus?': type(SyncStatusSchema).and(
    type('unknown').describe('The latest status of the edge configuration update.'),
  ),
  'FailedStatusDetails?': type(FailedStatusDetailsSchema).and(
    type('unknown').describe('A description of the generated failure status.'),
  ),
  'EdgeConfig?': type(EdgeConfigSchema).and(
    type('unknown').describe(
      "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
    ),
  ),
}).configure({ ref: 'DescribeEdgeConfigurationOutput' })

export type DescribeEdgeConfigurationOutput = typeof DescribeEdgeConfigurationOutputSchema.infer

export const StreamEdgeConfigurationNotFoundExceptionSchema = type('unknown').configure({
  ref: 'StreamEdgeConfigurationNotFoundException',
})

export type StreamEdgeConfigurationNotFoundException =
  typeof StreamEdgeConfigurationNotFoundExceptionSchema.infer

export const ConfigurationStatusSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'ConfigurationStatus',
})

export type ConfigurationStatus = typeof ConfigurationStatusSchema.infer

export const ImageSelectorTypeSchema = type("'SERVER_TIMESTAMP' | 'PRODUCER_TIMESTAMP'").configure({
  ref: 'ImageSelectorType',
})

export type ImageSelectorType = typeof ImageSelectorTypeSchema.infer

export const DestinationUriSchema = type('string')
  .and(/^[a-zA-Z_0-9]+:(\/\/)?([^\/]+)\/?([^*]*)$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
  .configure({ ref: 'DestinationUri' })

export type DestinationUri = typeof DestinationUriSchema.infer

export const DestinationRegionSchema = type('string')
  .and(/^[a-z]+(-[a-z]+)?-[a-z]+-[0-9]$/)
  .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
  .narrow((data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'))
  .configure({ ref: 'DestinationRegion' })

export type DestinationRegion = typeof DestinationRegionSchema.infer

export const ImageGenerationDestinationConfigSchema = type({
  Uri: type(DestinationUriSchema).and(
    type('unknown').describe(
      'The Uniform Resource Identifier (URI) that identifies where the images will be delivered.',
    ),
  ),
  DestinationRegion: type(DestinationRegionSchema).and(
    type('unknown').describe(
      'The AWS Region of the S3 bucket where images will be delivered. This <code>DestinationRegion</code> must match the Region where the stream is located.',
    ),
  ),
})
  .describe('The structure that contains the information required to deliver images to a customer.')
  .configure({ ref: 'ImageGenerationDestinationConfig' })

export type ImageGenerationDestinationConfig = typeof ImageGenerationDestinationConfigSchema.infer

export const SamplingIntervalSchema = type(
  'number.integer >= 3000 & number.integer <= 20000',
).configure({ ref: 'SamplingInterval' })

export type SamplingInterval = typeof SamplingIntervalSchema.infer

export const FormatSchema = type("'JPEG' | 'PNG'").configure({ ref: 'Format' })

export type Format = typeof FormatSchema.infer

export const FormatConfigValueSchema = type('string')
  .and(/^[a-zA-Z_0-9]+/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'FormatConfigValue' })

export type FormatConfigValue = typeof FormatConfigValueSchema.infer

export const FormatConfigSchema = type({ '[string]': FormatConfigValueSchema }).configure({
  ref: 'FormatConfig',
})

export type FormatConfig = typeof FormatConfigSchema.infer

export const WidthPixelsSchema = type('number.integer >= 1 & number.integer <= 3840').configure({
  ref: 'WidthPixels',
})

export type WidthPixels = typeof WidthPixelsSchema.infer

export const HeightPixelsSchema = type('number.integer >= 1 & number.integer <= 2160').configure({
  ref: 'HeightPixels',
})

export type HeightPixels = typeof HeightPixelsSchema.infer

export const ImageGenerationConfigurationSchema = type({
  Status: type(ConfigurationStatusSchema).and(
    type('unknown').describe(
      'Indicates whether the <code>ContinuousImageGenerationConfigurations</code> API is enabled or disabled.',
    ),
  ),
  ImageSelectorType: type(ImageSelectorTypeSchema).and(
    type('unknown').describe(
      'The origin of the Server or Producer timestamps to use to generate the images.',
    ),
  ),
  DestinationConfig: type(ImageGenerationDestinationConfigSchema).and(
    type('unknown').describe(
      'The structure that contains the information required to deliver images to a customer.',
    ),
  ),
  SamplingInterval: type(SamplingIntervalSchema).and(
    type('unknown').describe(
      'The time interval in milliseconds (ms) at which the images need to be generated from the stream. The minimum value that can be provided is 33 ms, because a camera that generates content at 30 FPS would create a frame every 33.3 ms. If the timestamp range is less than the sampling interval, the Image from the <code>StartTimestamp</code> will be returned if available. ',
    ),
  ),
  Format: type(FormatSchema).and(type('unknown').describe('The accepted image format.')),
  'FormatConfig?': type(FormatConfigSchema).and(
    type('unknown').describe(
      'The list of a key-value pair structure that contains extra parameters that can be applied when the image is generated. The <code>FormatConfig</code> key is the <code>JPEGQuality</code>, which indicates the JPEG quality key to be used to generate the image. The <code>FormatConfig</code> value accepts ints from 1 to 100. If the value is 1, the image will be generated with less quality and the best compression. If the value is 100, the image will be generated with the best quality and less compression. If no value is provided, the default value of the <code>JPEGQuality</code> key will be set to 80.',
    ),
  ),
  'WidthPixels?': type(WidthPixelsSchema).and(
    type('unknown').describe(
      'The width of the output image that is used in conjunction with the <code>HeightPixels</code> parameter. When both <code>WidthPixels</code> and <code>HeightPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>WidthPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>HeightPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
    ),
  ),
  'HeightPixels?': type(HeightPixelsSchema).and(
    type('unknown').describe(
      'The height of the output image that is used in conjunction with the <code>WidthPixels</code> parameter. When both <code>HeightPixels</code> and <code>WidthPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>HeightPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>WidthPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
    ),
  ),
})
  .describe(
    'The structure that contains the information required for the KVS images delivery. If null, the configuration will be deleted from the stream.',
  )
  .configure({ ref: 'ImageGenerationConfiguration' })

export type ImageGenerationConfiguration = typeof ImageGenerationConfigurationSchema.infer

export const DescribeImageGenerationConfigurationOutputSchema = type({
  'ImageGenerationConfiguration?': type(ImageGenerationConfigurationSchema).and(
    type('unknown').describe(
      'The structure that contains the information required for the Kinesis video stream (KVS) images delivery. If this structure is null, the configuration will be deleted from the stream.',
    ),
  ),
}).configure({ ref: 'DescribeImageGenerationConfigurationOutput' })

export type DescribeImageGenerationConfigurationOutput =
  typeof DescribeImageGenerationConfigurationOutputSchema.infer

export const TypeSchema = type('string').configure({ ref: 'Type' })

export type Type = typeof TypeSchema.infer

export const MappedResourceConfigurationListItemSchema = type({
  'Type?': type(TypeSchema).and(
    type('unknown').describe('The type of the associated resource for the kinesis video stream.'),
  ),
  'ARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Kinesis Video Stream resource, associated with the stream.',
    ),
  ),
})
  .describe(
    'A structure that encapsulates, or contains, the media storage configuration properties.',
  )
  .configure({ ref: 'MappedResourceConfigurationListItem' })

export type MappedResourceConfigurationListItem =
  typeof MappedResourceConfigurationListItemSchema.infer

export const MappedResourceConfigurationListSchema = type(
  type(MappedResourceConfigurationListItemSchema).array(),
)
  .and(type('0 <= unknown[] <= 1'))
  .configure({ ref: 'MappedResourceConfigurationList' })

export type MappedResourceConfigurationList = typeof MappedResourceConfigurationListSchema.infer

export const NextTokenSchema = type('string')
  .and(/[a-zA-Z0-9+\/=]*/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .configure({ ref: 'NextToken' })

export type NextToken = typeof NextTokenSchema.infer

export const DescribeMappedResourceConfigurationOutputSchema = type({
  'MappedResourceConfigurationList?': type(MappedResourceConfigurationListSchema).and(
    type('unknown').describe(
      'A structure that encapsulates, or contains, the media storage configuration properties.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token that was used in the <code>NextToken</code>request to fetch the next set of results. ',
    ),
  ),
}).configure({ ref: 'DescribeMappedResourceConfigurationOutput' })

export type DescribeMappedResourceConfigurationOutput =
  typeof DescribeMappedResourceConfigurationOutputSchema.infer

export const MediaStorageConfigurationStatusSchema = type("'ENABLED' | 'DISABLED'").configure({
  ref: 'MediaStorageConfigurationStatus',
})

export type MediaStorageConfigurationStatus = typeof MediaStorageConfigurationStatusSchema.infer

export const MediaStorageConfigurationSchema = type({
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the stream '),
  ),
  Status: type(MediaStorageConfigurationStatusSchema).and(
    type('unknown').describe('The status of the media storage configuration.'),
  ),
})
  .describe(
    'A structure that encapsulates, or contains, the media storage configuration properties.',
  )
  .configure({ ref: 'MediaStorageConfiguration' })

export type MediaStorageConfiguration = typeof MediaStorageConfigurationSchema.infer

export const DescribeMediaStorageConfigurationOutputSchema = type({
  'MediaStorageConfiguration?': type(MediaStorageConfigurationSchema).and(
    type('unknown').describe(
      'A structure that encapsulates, or contains, the media storage configuration properties.',
    ),
  ),
}).configure({ ref: 'DescribeMediaStorageConfigurationOutput' })

export type DescribeMediaStorageConfigurationOutput =
  typeof DescribeMediaStorageConfigurationOutputSchema.infer

export const NotificationDestinationConfigSchema = type({
  Uri: type(DestinationUriSchema).and(
    type('unknown').describe(
      'The Uniform Resource Identifier (URI) that identifies where the images will be delivered.',
    ),
  ),
})
  .describe(
    'The structure that contains the information required to deliver a notification to a customer.',
  )
  .configure({ ref: 'NotificationDestinationConfig' })

export type NotificationDestinationConfig = typeof NotificationDestinationConfigSchema.infer

export const NotificationConfigurationSchema = type({
  Status: type(ConfigurationStatusSchema).and(
    type('unknown').describe('Indicates if a notification configuration is enabled or disabled.'),
  ),
  DestinationConfig: type(NotificationDestinationConfigSchema).and(
    type('unknown').describe(
      'The destination information required to deliver a notification to a customer.',
    ),
  ),
})
  .describe(
    'The structure that contains the notification information for the KVS images delivery. If this parameter is null, the configuration will be deleted from the stream.',
  )
  .configure({ ref: 'NotificationConfiguration' })

export type NotificationConfiguration = typeof NotificationConfigurationSchema.infer

export const DescribeNotificationConfigurationOutputSchema = type({
  'NotificationConfiguration?': type(NotificationConfigurationSchema).and(
    type('unknown').describe(
      'The structure that contains the information required for notifications. If the structure is null, the configuration will be deleted from the stream.',
    ),
  ),
}).configure({ ref: 'DescribeNotificationConfigurationOutput' })

export type DescribeNotificationConfigurationOutput =
  typeof DescribeNotificationConfigurationOutputSchema.infer

export const ChannelNameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .configure({ ref: 'ChannelName' })

export type ChannelName = typeof ChannelNameSchema.infer

export const ChannelTypeSchema = type("'SINGLE_MASTER' | 'FULL_MESH'").configure({
  ref: 'ChannelType',
})

export type ChannelType = typeof ChannelTypeSchema.infer

export const StatusSchema = type("'CREATING' | 'ACTIVE' | 'UPDATING' | 'DELETING'").configure({
  ref: 'Status',
})

export type Status = typeof StatusSchema.infer

export const SingleMasterConfigurationSchema = type({
  'MessageTtlSeconds?': type(MessageTtlSecondsSchema).and(
    type('unknown').describe(
      'The period of time a signaling channel retains undelivered messages before they are discarded.',
    ),
  ),
})
  .describe(
    'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
  )
  .configure({ ref: 'SingleMasterConfiguration' })

export type SingleMasterConfiguration = typeof SingleMasterConfigurationSchema.infer

export const VersionSchema = type('string')
  .and(/[a-zA-Z0-9]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .configure({ ref: 'Version' })

export type Version = typeof VersionSchema.infer

export const ChannelInfoSchema = type({
  'ChannelName?': type(ChannelNameSchema).and(
    type('unknown').describe('The name of the signaling channel.'),
  ),
  'ChannelARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the signaling channel.'),
  ),
  'ChannelType?': type(ChannelTypeSchema).and(
    type('unknown').describe('The type of the signaling channel.'),
  ),
  'ChannelStatus?': type(StatusSchema).and(
    type('unknown').describe('Current status of the signaling channel.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('The time at which the signaling channel was created.'),
  ),
  'SingleMasterConfiguration?': type(SingleMasterConfigurationSchema).and(
    type('unknown').describe(
      'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
    ),
  ),
  'Version?': type(VersionSchema).and(
    type('unknown').describe('The current version of the signaling channel.'),
  ),
})
  .describe("A structure that encapsulates a signaling channel's metadata and properties.")
  .configure({ ref: 'ChannelInfo' })

export type ChannelInfo = typeof ChannelInfoSchema.infer

export const DescribeSignalingChannelOutputSchema = type({
  'ChannelInfo?': type(ChannelInfoSchema).and(
    type('unknown').describe(
      "A structure that encapsulates the specified signaling channel's metadata and properties.",
    ),
  ),
}).configure({ ref: 'DescribeSignalingChannelOutput' })

export type DescribeSignalingChannelOutput = typeof DescribeSignalingChannelOutputSchema.infer

export const DeviceNameSchema = type('string')
  .and(/[a-zA-Z0-9_.-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'DeviceName' })

export type DeviceName = typeof DeviceNameSchema.infer

export const MediaTypeSchema = type('string')
  .and(/[\w\-\.\+]+\/[\w\-\.\+]+(,[\w\-\.\+]+\/[\w\-\.\+]+)*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .configure({ ref: 'MediaType' })

export type MediaType = typeof MediaTypeSchema.infer

export const KmsKeyIdSchema = type('string')
  .and(/.+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
  .configure({ ref: 'KmsKeyId' })

export type KmsKeyId = typeof KmsKeyIdSchema.infer

export const DataRetentionInHoursSchema = type('number.integer >= 0').configure({
  ref: 'DataRetentionInHours',
})

export type DataRetentionInHours = typeof DataRetentionInHoursSchema.infer

export const StreamInfoSchema = type({
  'DeviceName?': type(DeviceNameSchema).and(
    type('unknown').describe('The name of the device that is associated with the stream.'),
  ),
  'StreamName?': type(StreamNameSchema).and(type('unknown').describe('The name of the stream.')),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the stream.'),
  ),
  'MediaType?': type(MediaTypeSchema).and(
    type('unknown').describe('The <code>MediaType</code> of the stream. '),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      'The ID of the Key Management Service (KMS) key that Kinesis Video Streams uses to encrypt data on the stream.',
    ),
  ),
  'Version?': type(VersionSchema).and(type('unknown').describe('The version of the stream.')),
  'Status?': type(StatusSchema).and(type('unknown').describe('The status of the stream.')),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe('A time stamp that indicates when the stream was created.'),
  ),
  'DataRetentionInHours?': type(DataRetentionInHoursSchema).and(
    type('unknown').describe('How long the stream retains data, in hours.'),
  ),
})
  .describe('An object describing a Kinesis video stream.')
  .configure({ ref: 'StreamInfo' })

export type StreamInfo = typeof StreamInfoSchema.infer

export const DescribeStreamOutputSchema = type({
  'StreamInfo?': type(StreamInfoSchema).and(
    type('unknown').describe('An object that describes the stream.'),
  ),
}).configure({ ref: 'DescribeStreamOutput' })

export type DescribeStreamOutput = typeof DescribeStreamOutputSchema.infer

export const DataEndpointSchema = type('string').configure({ ref: 'DataEndpoint' })

export type DataEndpoint = typeof DataEndpointSchema.infer

export const GetDataEndpointOutputSchema = type({
  'DataEndpoint?': type(DataEndpointSchema).and(
    type('unknown').describe(
      'The endpoint value. To read data from the stream or to write data to it, specify this endpoint in your application.',
    ),
  ),
}).configure({ ref: 'GetDataEndpointOutput' })

export type GetDataEndpointOutput = typeof GetDataEndpointOutputSchema.infer

export const ChannelProtocolSchema = type("'WSS' | 'HTTPS' | 'WEBRTC'").configure({
  ref: 'ChannelProtocol',
})

export type ChannelProtocol = typeof ChannelProtocolSchema.infer

export const ResourceEndpointSchema = type('string').configure({ ref: 'ResourceEndpoint' })

export type ResourceEndpoint = typeof ResourceEndpointSchema.infer

export const ResourceEndpointListItemSchema = type({
  'Protocol?': type(ChannelProtocolSchema).and(
    type('unknown').describe(
      'The protocol of the signaling channel returned by the <code>GetSignalingChannelEndpoint</code> API.',
    ),
  ),
  'ResourceEndpoint?': type(ResourceEndpointSchema).and(
    type('unknown').describe(
      'The endpoint of the signaling channel returned by the <code>GetSignalingChannelEndpoint</code> API.',
    ),
  ),
})
  .describe(
    'An object that describes the endpoint of the signaling channel returned by the <code>GetSignalingChannelEndpoint</code> API.',
  )
  .configure({ ref: 'ResourceEndpointListItem' })

export type ResourceEndpointListItem = typeof ResourceEndpointListItemSchema.infer

export const ResourceEndpointListSchema = type(ResourceEndpointListItemSchema)
  .array()
  .configure({ ref: 'ResourceEndpointList' })

export type ResourceEndpointList = typeof ResourceEndpointListSchema.infer

export const GetSignalingChannelEndpointOutputSchema = type({
  'ResourceEndpointList?': type(ResourceEndpointListSchema).and(
    type('unknown').describe('A list of endpoints for the specified signaling channel.'),
  ),
}).configure({ ref: 'GetSignalingChannelEndpointOutput' })

export type GetSignalingChannelEndpointOutput = typeof GetSignalingChannelEndpointOutputSchema.infer

export const ListOfProtocolsSchema = type(type(ChannelProtocolSchema).array())
  .and(type('1 <= unknown[] <= 5'))
  .configure({ ref: 'ListOfProtocols' })

export type ListOfProtocols = typeof ListOfProtocolsSchema.infer

export const ChannelRoleSchema = type("'MASTER' | 'VIEWER'").configure({ ref: 'ChannelRole' })

export type ChannelRole = typeof ChannelRoleSchema.infer

export const ChannelInfoListSchema = type(ChannelInfoSchema)
  .array()
  .configure({ ref: 'ChannelInfoList' })

export type ChannelInfoList = typeof ChannelInfoListSchema.infer

export const ListSignalingChannelsOutputSchema = type({
  'ChannelInfoList?': type(ChannelInfoListSchema).and(
    type('unknown').describe('An array of <code>ChannelInfo</code> objects.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, the call returns this element with a token. To get the next batch of streams, use this token in your next request.',
    ),
  ),
}).configure({ ref: 'ListSignalingChannelsOutput' })

export type ListSignalingChannelsOutput = typeof ListSignalingChannelsOutputSchema.infer

export const ComparisonOperatorSchema = type("'BEGINS_WITH'").configure({
  ref: 'ComparisonOperator',
})

export type ComparisonOperator = typeof ComparisonOperatorSchema.infer

export const StreamInfoListSchema = type(StreamInfoSchema)
  .array()
  .configure({ ref: 'StreamInfoList' })

export type StreamInfoList = typeof StreamInfoListSchema.infer

export const ListStreamsOutputSchema = type({
  'StreamInfoList?': type(StreamInfoListSchema).and(
    type('unknown').describe('An array of <code>StreamInfo</code> objects.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the response is truncated, the call returns this element with a token. To get the next batch of streams, use this token in your next request. ',
    ),
  ),
}).configure({ ref: 'ListStreamsOutput' })

export type ListStreamsOutput = typeof ListStreamsOutputSchema.infer

export const ResourceTagsSchema = type({ '[string]': TagValueSchema }).configure({
  ref: 'ResourceTags',
})

export type ResourceTags = typeof ResourceTagsSchema.infer

export const ListTagsForResourceOutputSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If you specify this parameter and the result of a <code>ListTagsForResource</code> call is truncated, the response includes a token that you can use in the next request to fetch the next set of tags. ',
    ),
  ),
  'Tags?': type(ResourceTagsSchema).and(
    type('unknown').describe(
      'A map of tag keys and values associated with the specified signaling channel.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceOutput' })

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutputSchema.infer

export const ListTagsForStreamOutputSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If you specify this parameter and the result of a <code>ListTags</code> call is truncated, the response includes a token that you can use in the next request to fetch the next set of tags.',
    ),
  ),
  'Tags?': type(ResourceTagsSchema).and(
    type('unknown').describe('A map of tag keys and values associated with the specified stream.'),
  ),
}).configure({ ref: 'ListTagsForStreamOutput' })

export type ListTagsForStreamOutput = typeof ListTagsForStreamOutputSchema.infer

export const InvalidResourceFormatExceptionSchema = type('unknown').configure({
  ref: 'InvalidResourceFormatException',
})

export type InvalidResourceFormatException = typeof InvalidResourceFormatExceptionSchema.infer

export const StartEdgeConfigurationUpdateOutputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe(
      'The name of the stream from which the edge configuration was updated.',
    ),
  ),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the stream.'),
  ),
  'CreationTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp at which a stream’s edge configuration was first created.',
    ),
  ),
  'LastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe(
      'The timestamp at which a stream’s edge configuration was last updated.',
    ),
  ),
  'SyncStatus?': type(SyncStatusSchema).and(
    type('unknown').describe(
      " The current sync status of the stream's edge configuration. When you invoke this API, the sync status will be set to the <code>SYNCING</code> state. Use the <code>DescribeEdgeConfiguration</code> API to get the latest status of the edge configuration.",
    ),
  ),
  'FailedStatusDetails?': type(FailedStatusDetailsSchema).and(
    type('unknown').describe('A description of the generated failure status.'),
  ),
  'EdgeConfig?': type(EdgeConfigSchema).and(
    type('unknown').describe(
      "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
    ),
  ),
}).configure({ ref: 'StartEdgeConfigurationUpdateOutput' })

export type StartEdgeConfigurationUpdateOutput =
  typeof StartEdgeConfigurationUpdateOutputSchema.infer

export const NoDataRetentionExceptionSchema = type('unknown').configure({
  ref: 'NoDataRetentionException',
})

export type NoDataRetentionException = typeof NoDataRetentionExceptionSchema.infer

export const TagResourceOutputSchema = type({}).configure({ ref: 'TagResourceOutput' })

export type TagResourceOutput = typeof TagResourceOutputSchema.infer

export const TagStreamOutputSchema = type({}).configure({ ref: 'TagStreamOutput' })

export type TagStreamOutput = typeof TagStreamOutputSchema.infer

export const UntagResourceOutputSchema = type({}).configure({ ref: 'UntagResourceOutput' })

export type UntagResourceOutput = typeof UntagResourceOutputSchema.infer

export const UntagStreamOutputSchema = type({}).configure({ ref: 'UntagStreamOutput' })

export type UntagStreamOutput = typeof UntagStreamOutputSchema.infer

export const UpdateDataRetentionOutputSchema = type({}).configure({
  ref: 'UpdateDataRetentionOutput',
})

export type UpdateDataRetentionOutput = typeof UpdateDataRetentionOutputSchema.infer

export const UpdateImageGenerationConfigurationOutputSchema = type({}).configure({
  ref: 'UpdateImageGenerationConfigurationOutput',
})

export type UpdateImageGenerationConfigurationOutput =
  typeof UpdateImageGenerationConfigurationOutputSchema.infer

export const UpdateMediaStorageConfigurationOutputSchema = type({}).configure({
  ref: 'UpdateMediaStorageConfigurationOutput',
})

export type UpdateMediaStorageConfigurationOutput =
  typeof UpdateMediaStorageConfigurationOutputSchema.infer

export const UpdateNotificationConfigurationOutputSchema = type({}).configure({
  ref: 'UpdateNotificationConfigurationOutput',
})

export type UpdateNotificationConfigurationOutput =
  typeof UpdateNotificationConfigurationOutputSchema.infer

export const UpdateSignalingChannelOutputSchema = type({}).configure({
  ref: 'UpdateSignalingChannelOutput',
})

export type UpdateSignalingChannelOutput = typeof UpdateSignalingChannelOutputSchema.infer

export const UpdateStreamOutputSchema = type({}).configure({ ref: 'UpdateStreamOutput' })

export type UpdateStreamOutput = typeof UpdateStreamOutputSchema.infer

export const APINameSchema = type(
  "'PUT_MEDIA' | 'GET_MEDIA' | 'LIST_FRAGMENTS' | 'GET_MEDIA_FOR_FRAGMENT_LIST' | 'GET_HLS_STREAMING_SESSION_URL' | 'GET_DASH_STREAMING_SESSION_URL' | 'GET_CLIP' | 'GET_IMAGES'",
).configure({ ref: 'APIName' })

export type APIName = typeof APINameSchema.infer

export const ChannelNameConditionSchema = type({
  'ComparisonOperator?': type(ComparisonOperatorSchema).and(
    type('unknown').describe(
      'A comparison operator. Currently, you can only specify the <code>BEGINS_WITH</code> operator, which finds signaling channels whose names begin with a given prefix.',
    ),
  ),
  'ComparisonValue?': type(ChannelNameSchema).and(type('unknown').describe('A value to compare.')),
})
  .describe(
    'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
  )
  .configure({ ref: 'ChannelNameCondition' })

export type ChannelNameCondition = typeof ChannelNameConditionSchema.infer

export const TagOnCreateListSchema = type(type(TagSchema).array())
  .and(type('0 <= unknown[] <= 50'))
  .configure({ ref: 'TagOnCreateList' })

export type TagOnCreateList = typeof TagOnCreateListSchema.infer

export const CreateSignalingChannelInputSchema = type({
  ChannelName: type(ChannelNameSchema).and(
    type('unknown').describe(
      'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
    ),
  ),
  'ChannelType?': type(ChannelTypeSchema).and(
    type('unknown').describe(
      'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
    ),
  ),
  'SingleMasterConfiguration?': type(SingleMasterConfigurationSchema).and(
    type('unknown').describe(
      'A structure containing the configuration for the <code>SINGLE_MASTER</code> channel type. ',
    ),
  ),
  'Tags?': type(TagOnCreateListSchema).and(
    type('unknown').describe(
      'A set of tags (key-value pairs) that you want to associate with this channel.',
    ),
  ),
}).configure({ ref: 'CreateSignalingChannelInput' })

export type CreateSignalingChannelInput = typeof CreateSignalingChannelInputSchema.infer

export const CreateStreamInputSchema = type({
  'DeviceName?': type(DeviceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the device that is writing to the stream. </p> <note> <p>In the current implementation, Kinesis Video Streams does not use this name.</p> </note>',
    ),
  ),
  StreamName: type(StreamNameSchema).and(
    type('unknown').describe(
      '<p>A name for the stream that you are creating.</p> <p>The stream name is an identifier for the stream, and must be unique for each account and region.</p>',
    ),
  ),
  'MediaType?': type(MediaTypeSchema).and(
    type('unknown').describe(
      '<p>The media type of the stream. Consumers of the stream can use this information when processing the stream. For more information about media types, see <a href="http://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a>. If you choose to specify the <code>MediaType</code>, see <a href="https://tools.ietf.org/html/rfc6838#section-4.2">Naming Requirements</a> for guidelines.</p> <p>Example valid values include "video/h264" and "video/h264,audio/aac".</p> <p>This parameter is optional; the default value is <code>null</code> (or empty in JSON).</p>',
    ),
  ),
  'KmsKeyId?': type(KmsKeyIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the Key Management Service (KMS) key that you want Kinesis Video Streams to use to encrypt stream data.</p> <p>If no key ID is specified, the default, Kinesis Video-managed key (<code>aws/kinesisvideo</code>) is used.</p> <p> For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">DescribeKey</a>. </p>',
    ),
  ),
  'DataRetentionInHours?': type(DataRetentionInHoursSchema).and(
    type('unknown').describe(
      '<p>The number of hours that you want to retain the data in the stream. Kinesis Video Streams retains the data in a data store that is associated with the stream.</p> <p>The default value is 0, indicating that the stream does not persist data.</p> <p>When the <code>DataRetentionInHours</code> value is 0, consumers can still consume the fragments that remain in the service host buffer, which has a retention time limit of 5 minutes and a retention memory limit of 200 MB. Fragments are removed from the buffer when either limit is reached.</p>',
    ),
  ),
  'Tags?': type(ResourceTagsSchema).and(
    type('unknown').describe(
      'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
    ),
  ),
}).configure({ ref: 'CreateStreamInput' })

export type CreateStreamInput = typeof CreateStreamInputSchema.infer

export const DataRetentionChangeInHoursSchema = type('number.integer >= 1').configure({
  ref: 'DataRetentionChangeInHours',
})

export type DataRetentionChangeInHours = typeof DataRetentionChangeInHoursSchema.infer

export const DeleteSignalingChannelInputSchema = type({
  ChannelARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the signaling channel that you want to delete.',
    ),
  ),
  'CurrentVersion?': type(VersionSchema).and(
    type('unknown').describe(
      'The current version of the signaling channel that you want to delete. You can obtain the current version by invoking the <code>DescribeSignalingChannel</code> or <code>ListSignalingChannels</code> API operations.',
    ),
  ),
}).configure({ ref: 'DeleteSignalingChannelInput' })

export type DeleteSignalingChannelInput = typeof DeleteSignalingChannelInputSchema.infer

export const DeleteStreamInputSchema = type({
  StreamARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the stream that you want to delete. ',
    ),
  ),
  'CurrentVersion?': type(VersionSchema).and(
    type('unknown').describe(
      '<p>Optional: The version of the stream that you want to delete. </p> <p>Specify the version as a safeguard to ensure that your are deleting the correct stream. To get the stream version, use the <code>DescribeStream</code> API.</p> <p>If not specified, only the <code>CreationTime</code> is checked before deleting the stream.</p>',
    ),
  ),
}).configure({ ref: 'DeleteStreamInput' })

export type DeleteStreamInput = typeof DeleteStreamInputSchema.infer

export const DescribeEdgeConfigurationInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe(
      'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
    ),
  ),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code>or the <code>StreamARN</code>.',
    ),
  ),
}).configure({ ref: 'DescribeEdgeConfigurationInput' })

export type DescribeEdgeConfigurationInput = typeof DescribeEdgeConfigurationInputSchema.infer

export const DescribeImageGenerationConfigurationInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe(
      'The name of the stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
    ),
  ),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Kinesis video stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
    ),
  ),
}).configure({ ref: 'DescribeImageGenerationConfigurationInput' })

export type DescribeImageGenerationConfigurationInput =
  typeof DescribeImageGenerationConfigurationInputSchema.infer

export const MappedResourceConfigurationListLimitSchema = type(
  'number.integer >= 1 & number.integer <= 1',
).configure({ ref: 'MappedResourceConfigurationListLimit' })

export type MappedResourceConfigurationListLimit =
  typeof MappedResourceConfigurationListLimitSchema.infer

export const DescribeMappedResourceConfigurationInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(type('unknown').describe('The name of the stream.')),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the stream.'),
  ),
  'MaxResults?': type(MappedResourceConfigurationListLimitSchema).and(
    type('unknown').describe('The maximum number of results to return in the response.'),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'The token to provide in your next request, to get another batch of results.',
    ),
  ),
}).configure({ ref: 'DescribeMappedResourceConfigurationInput' })

export type DescribeMappedResourceConfigurationInput =
  typeof DescribeMappedResourceConfigurationInputSchema.infer

export const DescribeMediaStorageConfigurationInputSchema = type({
  'ChannelName?': type(ChannelNameSchema).and(type('unknown').describe('The name of the channel.')),
  'ChannelARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the channel.'),
  ),
}).configure({ ref: 'DescribeMediaStorageConfigurationInput' })

export type DescribeMediaStorageConfigurationInput =
  typeof DescribeMediaStorageConfigurationInputSchema.infer

export const DescribeNotificationConfigurationInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe(
      'The name of the stream from which to retrieve the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
    ),
  ),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to retrieve the notification configuration. You must specify either the <code>StreamName</code> or the StreamARN.',
    ),
  ),
}).configure({ ref: 'DescribeNotificationConfigurationInput' })

export type DescribeNotificationConfigurationInput =
  typeof DescribeNotificationConfigurationInputSchema.infer

export const DescribeSignalingChannelInputSchema = type({
  'ChannelName?': type(ChannelNameSchema).and(
    type('unknown').describe('The name of the signaling channel that you want to describe.'),
  ),
  'ChannelARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The ARN of the signaling channel that you want to describe.'),
  ),
}).configure({ ref: 'DescribeSignalingChannelInput' })

export type DescribeSignalingChannelInput = typeof DescribeSignalingChannelInputSchema.infer

export const DescribeStreamInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(type('unknown').describe('The name of the stream.')),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the stream.'),
  ),
}).configure({ ref: 'DescribeStreamInput' })

export type DescribeStreamInput = typeof DescribeStreamInputSchema.infer

export const FormatConfigKeySchema = type("'JPEGQuality'").configure({ ref: 'FormatConfigKey' })

export type FormatConfigKey = typeof FormatConfigKeySchema.infer

export const GetDataEndpointInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe(
      'The name of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamARN</code> in the request.',
    ),
  ),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamName</code> in the request. ',
    ),
  ),
  APIName: type(APINameSchema).and(
    type('unknown').describe('The name of the API action for which to get an endpoint.'),
  ),
}).configure({ ref: 'GetDataEndpointInput' })

export type GetDataEndpointInput = typeof GetDataEndpointInputSchema.infer

export const SingleMasterChannelEndpointConfigurationSchema = type({
  'Protocols?': type(ListOfProtocolsSchema).and(
    type('unknown').describe(
      'This property is used to determine the nature of communication over this <code>SINGLE_MASTER</code> signaling channel. If <code>WSS</code> is specified, this API returns a websocket endpoint. If <code>HTTPS</code> is specified, this API returns an <code>HTTPS</code> endpoint.',
    ),
  ),
  'Role?': type(ChannelRoleSchema).and(
    type('unknown').describe(
      'This property is used to determine messaging permissions in this <code>SINGLE_MASTER</code> signaling channel. If <code>MASTER</code> is specified, this API returns an endpoint that a client can use to receive offers from and send answers to any of the viewers on this signaling channel. If <code>VIEWER</code> is specified, this API returns an endpoint that a client can use only to send offers to another <code>MASTER</code> client on this signaling channel. ',
    ),
  ),
})
  .describe(
    'An object that contains the endpoint configuration for the <code>SINGLE_MASTER</code> channel type. ',
  )
  .configure({ ref: 'SingleMasterChannelEndpointConfiguration' })

export type SingleMasterChannelEndpointConfiguration =
  typeof SingleMasterChannelEndpointConfigurationSchema.infer

export const GetSignalingChannelEndpointInputSchema = type({
  ChannelARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the signalling channel for which you want to get an endpoint.',
    ),
  ),
  'SingleMasterChannelEndpointConfiguration?': type(
    SingleMasterChannelEndpointConfigurationSchema,
  ).and(
    type('unknown').describe(
      'A structure containing the endpoint configuration for the <code>SINGLE_MASTER</code> channel type.',
    ),
  ),
}).configure({ ref: 'GetSignalingChannelEndpointInput' })

export type GetSignalingChannelEndpointInput = typeof GetSignalingChannelEndpointInputSchema.infer

export const ListStreamsInputLimitSchema = type(
  'number.integer >= 1 & number.integer <= 10000',
).configure({ ref: 'ListStreamsInputLimit' })

export type ListStreamsInputLimit = typeof ListStreamsInputLimitSchema.infer

export const ListSignalingChannelsInputSchema = type({
  'MaxResults?': type(ListStreamsInputLimitSchema).and(
    type('unknown').describe(
      'The maximum number of channels to return in the response. The default is 500.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If you specify this parameter, when the result of a <code>ListSignalingChannels</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of channels, provide this token in your next request.',
    ),
  ),
  'ChannelNameCondition?': type(ChannelNameConditionSchema).and(
    type('unknown').describe(
      'Optional: Returns only the channels that satisfy a specific condition.',
    ),
  ),
}).configure({ ref: 'ListSignalingChannelsInput' })

export type ListSignalingChannelsInput = typeof ListSignalingChannelsInputSchema.infer

export const StreamNameConditionSchema = type({
  'ComparisonOperator?': type(ComparisonOperatorSchema).and(
    type('unknown').describe(
      'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
    ),
  ),
  'ComparisonValue?': type(StreamNameSchema).and(type('unknown').describe('A value to compare.')),
})
  .describe(
    'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
  )
  .configure({ ref: 'StreamNameCondition' })

export type StreamNameCondition = typeof StreamNameConditionSchema.infer

export const ListStreamsInputSchema = type({
  'MaxResults?': type(ListStreamsInputLimitSchema).and(
    type('unknown').describe(
      'The maximum number of streams to return in the response. The default is 10,000.',
    ),
  ),
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If you specify this parameter, when the result of a <code>ListStreams</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of streams, provide this token in your next request.',
    ),
  ),
  'StreamNameCondition?': type(StreamNameConditionSchema).and(
    type('unknown').describe(
      'Optional: Returns only streams that satisfy a specific condition. Currently, you can specify only the prefix of a stream name as a condition. ',
    ),
  ),
}).configure({ ref: 'ListStreamsInput' })

export type ListStreamsInput = typeof ListStreamsInputSchema.infer

export const ListTagsForResourceInputSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If you specify this parameter and the result of a <code>ListTagsForResource</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags. ',
    ),
  ),
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the signaling channel for which you want to list tags.',
    ),
  ),
}).configure({ ref: 'ListTagsForResourceInput' })

export type ListTagsForResourceInput = typeof ListTagsForResourceInputSchema.infer

export const ListTagsForStreamInputSchema = type({
  'NextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If you specify this parameter and the result of a <code>ListTagsForStream</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags.',
    ),
  ),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the stream that you want to list tags for.',
    ),
  ),
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream that you want to list tags for.'),
  ),
}).configure({ ref: 'ListTagsForStreamInput' })

export type ListTagsForStreamInput = typeof ListTagsForStreamInputSchema.infer

export const StartEdgeConfigurationUpdateInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe(
      'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
    ),
  ),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      ' The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
    ),
  ),
  EdgeConfig: type(EdgeConfigSchema).and(
    type('unknown').describe(
      'The edge configuration details required to invoke the update process.',
    ),
  ),
}).configure({ ref: 'StartEdgeConfigurationUpdateInput' })

export type StartEdgeConfigurationUpdateInput = typeof StartEdgeConfigurationUpdateInputSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'TagKeyList' })

export type TagKeyList = typeof TagKeyListSchema.infer

export const TagListSchema = type(type(TagSchema).array())
  .and(type('1 <= unknown[] <= 50'))
  .configure({ ref: 'TagList' })

export type TagList = typeof TagListSchema.infer

export const TagResourceInputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the signaling channel to which you want to add tags.',
    ),
  ),
  Tags: type(TagListSchema).and(
    type('unknown').describe(
      'A list of tags to associate with the specified signaling channel. Each tag is a key-value pair.',
    ),
  ),
}).configure({ ref: 'TagResourceInput' })

export type TagResourceInput = typeof TagResourceInputSchema.infer

export const TagStreamInputSchema = type({
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the resource that you want to add the tag or tags to.',
    ),
  ),
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream that you want to add the tag or tags to.'),
  ),
  Tags: type(ResourceTagsSchema).and(
    type('unknown').describe(
      'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
    ),
  ),
}).configure({ ref: 'TagStreamInput' })

export type TagStreamInput = typeof TagStreamInputSchema.infer

export const UntagResourceInputSchema = type({
  ResourceARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the signaling channel from which you want to remove tags.',
    ),
  ),
  TagKeyList: type(TagKeyListSchema).and(
    type('unknown').describe('A list of the keys of the tags that you want to remove.'),
  ),
}).configure({ ref: 'UntagResourceInput' })

export type UntagResourceInput = typeof UntagResourceInputSchema.infer

export const UntagStreamInputSchema = type({
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the stream that you want to remove tags from.',
    ),
  ),
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream that you want to remove tags from.'),
  ),
  TagKeyList: type(TagKeyListSchema).and(
    type('unknown').describe('A list of the keys of the tags that you want to remove.'),
  ),
}).configure({ ref: 'UntagStreamInput' })

export type UntagStreamInput = typeof UntagStreamInputSchema.infer

export const UpdateDataRetentionOperationSchema = type(
  "'INCREASE_DATA_RETENTION' | 'DECREASE_DATA_RETENTION'",
).configure({ ref: 'UpdateDataRetentionOperation' })

export type UpdateDataRetentionOperation = typeof UpdateDataRetentionOperationSchema.infer

export const UpdateDataRetentionInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe('The name of the stream whose retention period you want to change.'),
  ),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the stream whose retention period you want to change.',
    ),
  ),
  CurrentVersion: type(VersionSchema).and(
    type('unknown').describe(
      'The version of the stream whose retention period you want to change. To get the version, call either the <code>DescribeStream</code> or the <code>ListStreams</code> API.',
    ),
  ),
  Operation: type(UpdateDataRetentionOperationSchema).and(
    type('unknown').describe(
      'Indicates whether you want to increase or decrease the retention period.',
    ),
  ),
  DataRetentionChangeInHours: type(DataRetentionChangeInHoursSchema).and(
    type('unknown').describe(
      'The retention period, in hours. The value you specify replaces the current value. The maximum value for this parameter is 87600 (ten years).',
    ),
  ),
}).configure({ ref: 'UpdateDataRetentionInput' })

export type UpdateDataRetentionInput = typeof UpdateDataRetentionInputSchema.infer

export const UpdateImageGenerationConfigurationInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe(
      'The name of the stream from which to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
    ),
  ),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
    ),
  ),
  'ImageGenerationConfiguration?': type(ImageGenerationConfigurationSchema).and(
    type('unknown').describe(
      'The structure that contains the information required for the KVS images delivery. If the structure is null, the configuration will be deleted from the stream.',
    ),
  ),
}).configure({ ref: 'UpdateImageGenerationConfigurationInput' })

export type UpdateImageGenerationConfigurationInput =
  typeof UpdateImageGenerationConfigurationInputSchema.infer

export const UpdateMediaStorageConfigurationInputSchema = type({
  ChannelARN: type(ResourceARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the channel.'),
  ),
  MediaStorageConfiguration: type(MediaStorageConfigurationSchema).and(
    type('unknown').describe(
      'A structure that encapsulates, or contains, the media storage configuration properties.',
    ),
  ),
}).configure({ ref: 'UpdateMediaStorageConfigurationInput' })

export type UpdateMediaStorageConfigurationInput =
  typeof UpdateMediaStorageConfigurationInputSchema.infer

export const UpdateNotificationConfigurationInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe(
      'The name of the stream from which to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
    ),
  ),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
    ),
  ),
  'NotificationConfiguration?': type(NotificationConfigurationSchema).and(
    type('unknown').describe(
      'The structure containing the information required for notifications. If the structure is null, the configuration will be deleted from the stream.',
    ),
  ),
}).configure({ ref: 'UpdateNotificationConfigurationInput' })

export type UpdateNotificationConfigurationInput =
  typeof UpdateNotificationConfigurationInputSchema.infer

export const UpdateSignalingChannelInputSchema = type({
  ChannelARN: type(ResourceARNSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the signaling channel that you want to update.',
    ),
  ),
  CurrentVersion: type(VersionSchema).and(
    type('unknown').describe(
      'The current version of the signaling channel that you want to update.',
    ),
  ),
  'SingleMasterConfiguration?': type(SingleMasterConfigurationSchema).and(
    type('unknown').describe(
      'The structure containing the configuration for the <code>SINGLE_MASTER</code> type of the signaling channel that you want to update. ',
    ),
  ),
}).configure({ ref: 'UpdateSignalingChannelInput' })

export type UpdateSignalingChannelInput = typeof UpdateSignalingChannelInputSchema.infer

export const UpdateStreamInputSchema = type({
  'StreamName?': type(StreamNameSchema).and(
    type('unknown').describe(
      '<p>The name of the stream whose metadata you want to update.</p> <p>The stream name is an identifier for the stream, and must be unique for each account and region.</p>',
    ),
  ),
  'StreamARN?': type(ResourceARNSchema).and(
    type('unknown').describe('The ARN of the stream whose metadata you want to update.'),
  ),
  CurrentVersion: type(VersionSchema).and(
    type('unknown').describe('The version of the stream whose metadata you want to update.'),
  ),
  'DeviceName?': type(DeviceNameSchema).and(
    type('unknown').describe(
      '<p>The name of the device that is writing to the stream. </p> <note> <p> In the current implementation, Kinesis Video Streams does not use this name. </p> </note>',
    ),
  ),
  'MediaType?': type(MediaTypeSchema).and(
    type('unknown').describe(
      '<p>The stream\'s media type. Use <code>MediaType</code> to specify the type of content that the stream contains to the consumers of the stream. For more information about media types, see <a href="http://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a>. If you choose to specify the <code>MediaType</code>, see <a href="https://tools.ietf.org/html/rfc6838#section-4.2">Naming Requirements</a>.</p> <p>To play video on the console, you must specify the correct video type. For example, if the video in the stream is H.264, specify <code>video/h264</code> as the <code>MediaType</code>.</p>',
    ),
  ),
}).configure({ ref: 'UpdateStreamInput' })

export type UpdateStreamInput = typeof UpdateStreamInputSchema.infer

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
