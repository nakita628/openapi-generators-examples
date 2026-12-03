import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ResourceARNSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/),
    v.minCodePoints(1),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'ResourceARN' }),
)

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const CreateSignalingChannelOutputSchema = v.pipe(
  v.partial(
    v.object({
      ChannelARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the created channel.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateSignalingChannelOutput' }),
)

export type CreateSignalingChannelOutput = v.InferOutput<typeof CreateSignalingChannelOutputSchema>

export const MessageTtlSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(5), v.maxValue(120)),
  v.metadata({ ref: 'MessageTtlSeconds' }),
)

export type MessageTtlSeconds = v.InferOutput<typeof MessageTtlSecondsSchema>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The key of the tag that is associated with the specified signaling channel.',
          ),
        ),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the tag that is associated with the specified signaling channel.',
          ),
        ),
      ]),
    }),
    v.description('A key and value pair that is associated with the specified signaling channel.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const InvalidArgumentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidArgumentException' }),
)

export type InvalidArgumentException = v.InferOutput<typeof InvalidArgumentExceptionSchema>

export const ClientLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ClientLimitExceededException' }),
)

export type ClientLimitExceededException = v.InferOutput<typeof ClientLimitExceededExceptionSchema>

export const AccountChannelLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccountChannelLimitExceededException' }),
)

export type AccountChannelLimitExceededException = v.InferOutput<
  typeof AccountChannelLimitExceededExceptionSchema
>

export const ResourceInUseExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceInUseException' }),
)

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const TagsPerResourceExceededLimitExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TagsPerResourceExceededLimitException' }),
)

export type TagsPerResourceExceededLimitException = v.InferOutput<
  typeof TagsPerResourceExceededLimitExceptionSchema
>

export const CreateStreamOutputSchema = v.pipe(
  v.partial(
    v.object({
      StreamARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the stream.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateStreamOutput' }),
)

export type CreateStreamOutput = v.InferOutput<typeof CreateStreamOutputSchema>

export const AccountStreamLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccountStreamLimitExceededException' }),
)

export type AccountStreamLimitExceededException = v.InferOutput<
  typeof AccountStreamLimitExceededExceptionSchema
>

export const DeviceStreamLimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DeviceStreamLimitExceededException' }),
)

export type DeviceStreamLimitExceededException = v.InferOutput<
  typeof DeviceStreamLimitExceededExceptionSchema
>

export const InvalidDeviceExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDeviceException' }),
)

export type InvalidDeviceException = v.InferOutput<typeof InvalidDeviceExceptionSchema>

export const DeleteSignalingChannelOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteSignalingChannelOutput' }),
)

export type DeleteSignalingChannelOutput = v.InferOutput<typeof DeleteSignalingChannelOutputSchema>

export const ResourceNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResourceNotFoundException' }),
)

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const VersionMismatchExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'VersionMismatchException' }),
)

export type VersionMismatchException = v.InferOutput<typeof VersionMismatchExceptionSchema>

export const DeleteStreamOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteStreamOutput' }),
)

export type DeleteStreamOutput = v.InferOutput<typeof DeleteStreamOutputSchema>

export const NotAuthorizedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NotAuthorizedException' }),
)

export type NotAuthorizedException = v.InferOutput<typeof NotAuthorizedExceptionSchema>

export const StreamNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'StreamName' }),
)

export type StreamName = v.InferOutput<typeof StreamNameSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const SyncStatusSchema = v.pipe(
  v.picklist(['SYNCING', 'ACKNOWLEDGED', 'IN_SYNC', 'SYNC_FAILED', 'DELETING', 'DELETE_FAILED']),
  v.metadata({ ref: 'SyncStatus' }),
)

export type SyncStatus = v.InferOutput<typeof SyncStatusSchema>

export const FailedStatusDetailsSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'FailedStatusDetails' }),
)

export type FailedStatusDetails = v.InferOutput<typeof FailedStatusDetailsSchema>

export const HubDeviceArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:[a-z\d-]+:iot:[a-z0-9-]+:[0-9]+:thing\/[a-zA-Z0-9_.-]+/),
    v.minCodePoints(1),
    v.maxCodePoints(1024),
  ),
  v.metadata({ ref: 'HubDeviceArn' }),
)

export type HubDeviceArn = v.InferOutput<typeof HubDeviceArnSchema>

export const MediaUriSecretArnSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:[a-z\d-]+:secretsmanager:[a-z0-9-]+:[0-9]+:secret:[a-zA-Z0-9_.-]+/),
    v.minCodePoints(20),
    v.maxCodePoints(2048),
  ),
  v.metadata({ ref: 'MediaUriSecretArn' }),
)

export type MediaUriSecretArn = v.InferOutput<typeof MediaUriSecretArnSchema>

export const MediaUriTypeSchema = v.pipe(
  v.picklist(['RTSP_URI', 'FILE_URI']),
  v.metadata({ ref: 'MediaUriType' }),
)

export type MediaUriType = v.InferOutput<typeof MediaUriTypeSchema>

export const MediaSourceConfigSchema = v.pipe(
  v.pipe(
    v.object({
      MediaUriSecretArn: v.intersect([
        MediaUriSecretArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS Secrets Manager ARN for the username and password of the camera, or a local media file location.',
          ),
        ),
      ]),
      MediaUriType: v.intersect([
        MediaUriTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Uniform Resource Identifier (URI) type. The <code>FILE_URI</code> value can be used to stream local media files.</p> <note> <p>Preview only supports the <code>RTSP_URI</code> media source URI format .</p> </note>',
          ),
        ),
      ]),
    }),
    v.description(
      'The configuration details that consist of the credentials required (<code>MediaUriSecretArn</code> and <code>MediaUriType</code>) to access the media files that are streamed to the camera.',
    ),
  ),
  v.metadata({ ref: 'MediaSourceConfig' }),
)

export type MediaSourceConfig = v.InferOutput<typeof MediaSourceConfigSchema>

export const ScheduleExpressionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[^\n]{11,100}/), v.minCodePoints(11), v.maxCodePoints(100)),
  v.metadata({ ref: 'ScheduleExpression' }),
)

export type ScheduleExpression = v.InferOutput<typeof ScheduleExpressionSchema>

export const DurationInSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(3600)),
  v.metadata({ ref: 'DurationInSeconds' }),
)

export type DurationInSeconds = v.InferOutput<typeof DurationInSecondsSchema>

export const ScheduleConfigSchema = v.pipe(
  v.pipe(
    v.object({
      ScheduleExpression: v.intersect([
        ScheduleExpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Quartz cron expression that takes care of scheduling jobs to record from the camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> is not provided for the <code>RecorderConfig</code>, then the Edge Agent will always be set to recording mode.</p> <p>For more information about Quartz, refer to the <a href="http://www.quartz-scheduler.org/documentation/quartz-2.3.0/tutorials/crontrigger.html"> <i>Cron Trigger Tutorial</i> </a> page to understand the valid expressions and its use.</p>',
          ),
        ),
      ]),
      DurationInSeconds: v.intersect([
        DurationInSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total duration to record the media. If the <code>ScheduleExpression</code> attribute is provided, then the <code>DurationInSeconds</code> attribute should also be specified.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>This API enables you to specify the duration that the camera, or local media file, should record onto the Edge Agent. The <code>ScheduleConfig</code> consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutes</code> attributes. </p> <p>If the <code>ScheduleExpression</code> is not provided, then the Edge Agent will always be set to recording mode.</p>',
    ),
  ),
  v.metadata({ ref: 'ScheduleConfig' }),
)

export type ScheduleConfig = v.InferOutput<typeof ScheduleConfigSchema>

export const RecorderConfigSchema = v.pipe(
  v.pipe(
    v.object({
      MediaSourceConfig: v.intersect([
        MediaSourceConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration details that consist of the credentials required (<code>MediaUriSecretArn</code> and <code>MediaUriType</code>) to access the media files streamed to the camera. ',
          ),
        ),
      ]),
      ScheduleConfig: v.optional(
        v.intersect([
          ScheduleConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The configuration that consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutes</code> details that specify the scheduling to record from a camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> attribute is not provided, then the Edge Agent will always be set to recording mode.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The recorder configuration consists of the local <code>MediaSourceConfig</code> details that are used as credentials to accesss the local media files streamed on the camera. ',
    ),
  ),
  v.metadata({ ref: 'RecorderConfig' }),
)

export type RecorderConfig = v.InferOutput<typeof RecorderConfigSchema>

export const UploaderConfigSchema = v.pipe(
  v.pipe(
    v.object({
      ScheduleConfig: v.intersect([
        ScheduleConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration that consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutes</code>details that specify the scheduling to record from a camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> is not provided, then the Edge Agent will always be in recording mode.',
          ),
        ),
      ]),
    }),
    v.description(
      'The configuration that consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutesdetails</code>, that specify the scheduling to record from a camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> is not provided, then the Edge Agent will always be in upload mode. ',
    ),
  ),
  v.metadata({ ref: 'UploaderConfig' }),
)

export type UploaderConfig = v.InferOutput<typeof UploaderConfigSchema>

export const EdgeRetentionInHoursSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(720)),
  v.metadata({ ref: 'EdgeRetentionInHours' }),
)

export type EdgeRetentionInHours = v.InferOutput<typeof EdgeRetentionInHoursSchema>

export const MaxLocalMediaSizeInMBSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(64), v.maxValue(2000000)),
  v.metadata({ ref: 'MaxLocalMediaSizeInMB' }),
)

export type MaxLocalMediaSizeInMB = v.InferOutput<typeof MaxLocalMediaSizeInMBSchema>

export const StrategyOnFullSizeSchema = v.pipe(
  v.picklist(['DELETE_OLDEST_MEDIA', 'DENY_NEW_MEDIA']),
  v.metadata({ ref: 'StrategyOnFullSize' }),
)

export type StrategyOnFullSize = v.InferOutput<typeof StrategyOnFullSizeSchema>

export const LocalSizeConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MaxLocalMediaSizeInMB: v.intersect([
          MaxLocalMediaSizeInMBSchema,
          v.pipe(
            v.any(),
            v.description(
              'The overall maximum size of the media that you want to store for a stream on the Edge Agent. ',
            ),
          ),
        ]),
        StrategyOnFullSize: v.intersect([
          StrategyOnFullSizeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The strategy to perform when a stream’s <code>MaxLocalMediaSizeInMB</code> limit is reached.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "The configuration details that include the maximum size of the media (<code>MaxLocalMediaSizeInMB</code>) that you want to store for a stream on the Edge Agent, as well as the strategy that should be used (<code>StrategyOnFullSize</code>) when a stream's maximum size has been reached.",
    ),
  ),
  v.metadata({ ref: 'LocalSizeConfig' }),
)

export type LocalSizeConfig = v.InferOutput<typeof LocalSizeConfigSchema>

export const DeleteAfterUploadSchema = v.pipe(v.boolean(), v.metadata({ ref: 'DeleteAfterUpload' }))

export type DeleteAfterUpload = v.InferOutput<typeof DeleteAfterUploadSchema>

export const DeletionConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EdgeRetentionInHours: v.intersect([
          EdgeRetentionInHoursSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of hours that you want to retain the data in the stream on the Edge Agent. The default value of the retention time is 720 hours, which translates to 30 days.',
            ),
          ),
        ]),
        LocalSizeConfig: v.intersect([
          LocalSizeConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value of the local size required in order to delete the edge configuration.',
            ),
          ),
        ]),
        DeleteAfterUpload: v.intersect([
          DeleteAfterUploadSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The <code>boolean</code> value used to indicate whether or not you want to mark the media for deletion, once it has been uploaded to the Kinesis Video Stream cloud. The media files can be deleted if any of the deletion configuration values are set to <code>true</code>, such as when the limit for the <code>EdgeRetentionInHours</code>, or the <code>MaxLocalMediaSizeInMB</code>, has been reached. </p> <p>Since the default value is set to <code>true</code>, configure the uploader schedule such that the media files are not being deleted before they are initially uploaded to AWS cloud.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The configuration details required to delete the connection of the stream from the Edge Agent.',
    ),
  ),
  v.metadata({ ref: 'DeletionConfig' }),
)

export type DeletionConfig = v.InferOutput<typeof DeletionConfigSchema>

export const EdgeConfigSchema = v.pipe(
  v.pipe(
    v.object({
      HubDeviceArn: v.intersect([
        HubDeviceArnSchema,
        v.pipe(
          v.any(),
          v.description('The "<b>Internet of Things (IoT) Thing</b>" Arn of the stream.'),
        ),
      ]),
      RecorderConfig: v.intersect([
        RecorderConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The recorder configuration consists of the local <code>MediaSourceConfig</code> details, that are used as credentials to access the local media files streamed on the camera. ',
          ),
        ),
      ]),
      UploaderConfig: v.optional(
        v.intersect([
          UploaderConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The uploader configuration contains the <code>ScheduleExpression</code> details that are used to schedule upload jobs for the recorded media files from the Edge Agent to a Kinesis Video Stream.',
            ),
          ),
        ]),
      ),
      DeletionConfig: v.optional(
        v.intersect([
          DeletionConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The deletion configuration is made up of the retention time (<code>EdgeRetentionInHours</code>) and local size configuration (<code>LocalSizeConfig</code>) details that are used to make the deletion.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
    ),
  ),
  v.metadata({ ref: 'EdgeConfig' }),
)

export type EdgeConfig = v.InferOutput<typeof EdgeConfigSchema>

export const DescribeEdgeConfigurationOutputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the stream from which the edge configuration was updated.'),
        ),
      ]),
      StreamARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the stream.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp at which a stream’s edge configuration was first created.'),
        ),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp at which a stream’s edge configuration was last updated.'),
        ),
      ]),
      SyncStatus: v.intersect([
        SyncStatusSchema,
        v.pipe(v.any(), v.description('The latest status of the edge configuration update.')),
      ]),
      FailedStatusDetails: v.intersect([
        FailedStatusDetailsSchema,
        v.pipe(v.any(), v.description('A description of the generated failure status.')),
      ]),
      EdgeConfig: v.intersect([
        EdgeConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeEdgeConfigurationOutput' }),
)

export type DescribeEdgeConfigurationOutput = v.InferOutput<
  typeof DescribeEdgeConfigurationOutputSchema
>

export const StreamEdgeConfigurationNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'StreamEdgeConfigurationNotFoundException' }),
)

export type StreamEdgeConfigurationNotFoundException = v.InferOutput<
  typeof StreamEdgeConfigurationNotFoundExceptionSchema
>

export const ConfigurationStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'ConfigurationStatus' }),
)

export type ConfigurationStatus = v.InferOutput<typeof ConfigurationStatusSchema>

export const ImageSelectorTypeSchema = v.pipe(
  v.picklist(['SERVER_TIMESTAMP', 'PRODUCER_TIMESTAMP']),
  v.metadata({ ref: 'ImageSelectorType' }),
)

export type ImageSelectorType = v.InferOutput<typeof ImageSelectorTypeSchema>

export const DestinationUriSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-zA-Z_0-9]+:(\/\/)?([^\/]+)\/?([^*]*)$/),
    v.minCodePoints(1),
    v.maxCodePoints(255),
  ),
  v.metadata({ ref: 'DestinationUri' }),
)

export type DestinationUri = v.InferOutput<typeof DestinationUriSchema>

export const DestinationRegionSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^[a-z]+(-[a-z]+)?-[a-z]+-[0-9]$/),
    v.minCodePoints(9),
    v.maxCodePoints(14),
  ),
  v.metadata({ ref: 'DestinationRegion' }),
)

export type DestinationRegion = v.InferOutput<typeof DestinationRegionSchema>

export const ImageGenerationDestinationConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Uri: v.intersect([
        DestinationUriSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Uniform Resource Identifier (URI) that identifies where the images will be delivered.',
          ),
        ),
      ]),
      DestinationRegion: v.intersect([
        DestinationRegionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The AWS Region of the S3 bucket where images will be delivered. This <code>DestinationRegion</code> must match the Region where the stream is located.',
          ),
        ),
      ]),
    }),
    v.description(
      'The structure that contains the information required to deliver images to a customer.',
    ),
  ),
  v.metadata({ ref: 'ImageGenerationDestinationConfig' }),
)

export type ImageGenerationDestinationConfig = v.InferOutput<
  typeof ImageGenerationDestinationConfigSchema
>

export const SamplingIntervalSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(3000), v.maxValue(20000)),
  v.metadata({ ref: 'SamplingInterval' }),
)

export type SamplingInterval = v.InferOutput<typeof SamplingIntervalSchema>

export const FormatSchema = v.pipe(v.picklist(['JPEG', 'PNG']), v.metadata({ ref: 'Format' }))

export type Format = v.InferOutput<typeof FormatSchema>

export const FormatConfigValueSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z_0-9]+/), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'FormatConfigValue' }),
)

export type FormatConfigValue = v.InferOutput<typeof FormatConfigValueSchema>

export const FormatConfigSchema = v.pipe(
  v.record(v.string(), FormatConfigValueSchema),
  v.metadata({ ref: 'FormatConfig' }),
)

export type FormatConfig = v.InferOutput<typeof FormatConfigSchema>

export const WidthPixelsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3840)),
  v.metadata({ ref: 'WidthPixels' }),
)

export type WidthPixels = v.InferOutput<typeof WidthPixelsSchema>

export const HeightPixelsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2160)),
  v.metadata({ ref: 'HeightPixels' }),
)

export type HeightPixels = v.InferOutput<typeof HeightPixelsSchema>

export const ImageGenerationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Status: v.intersect([
        ConfigurationStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether the <code>ContinuousImageGenerationConfigurations</code> API is enabled or disabled.',
          ),
        ),
      ]),
      ImageSelectorType: v.intersect([
        ImageSelectorTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The origin of the Server or Producer timestamps to use to generate the images.',
          ),
        ),
      ]),
      DestinationConfig: v.intersect([
        ImageGenerationDestinationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The structure that contains the information required to deliver images to a customer.',
          ),
        ),
      ]),
      SamplingInterval: v.intersect([
        SamplingIntervalSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time interval in milliseconds (ms) at which the images need to be generated from the stream. The minimum value that can be provided is 33 ms, because a camera that generates content at 30 FPS would create a frame every 33.3 ms. If the timestamp range is less than the sampling interval, the Image from the <code>StartTimestamp</code> will be returned if available. ',
          ),
        ),
      ]),
      Format: v.intersect([
        FormatSchema,
        v.pipe(v.any(), v.description('The accepted image format.')),
      ]),
      FormatConfig: v.optional(
        v.intersect([
          FormatConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of a key-value pair structure that contains extra parameters that can be applied when the image is generated. The <code>FormatConfig</code> key is the <code>JPEGQuality</code>, which indicates the JPEG quality key to be used to generate the image. The <code>FormatConfig</code> value accepts ints from 1 to 100. If the value is 1, the image will be generated with less quality and the best compression. If the value is 100, the image will be generated with the best quality and less compression. If no value is provided, the default value of the <code>JPEGQuality</code> key will be set to 80.',
            ),
          ),
        ]),
      ),
      WidthPixels: v.optional(
        v.intersect([
          WidthPixelsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The width of the output image that is used in conjunction with the <code>HeightPixels</code> parameter. When both <code>WidthPixels</code> and <code>HeightPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>WidthPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>HeightPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
            ),
          ),
        ]),
      ),
      HeightPixels: v.optional(
        v.intersect([
          HeightPixelsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The height of the output image that is used in conjunction with the <code>WidthPixels</code> parameter. When both <code>HeightPixels</code> and <code>WidthPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>HeightPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>WidthPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The structure that contains the information required for the KVS images delivery. If null, the configuration will be deleted from the stream.',
    ),
  ),
  v.metadata({ ref: 'ImageGenerationConfiguration' }),
)

export type ImageGenerationConfiguration = v.InferOutput<typeof ImageGenerationConfigurationSchema>

export const DescribeImageGenerationConfigurationOutputSchema = v.pipe(
  v.partial(
    v.object({
      ImageGenerationConfiguration: v.intersect([
        ImageGenerationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The structure that contains the information required for the Kinesis video stream (KVS) images delivery. If this structure is null, the configuration will be deleted from the stream.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeImageGenerationConfigurationOutput' }),
)

export type DescribeImageGenerationConfigurationOutput = v.InferOutput<
  typeof DescribeImageGenerationConfigurationOutputSchema
>

export const TypeSchema = v.pipe(v.string(), v.metadata({ ref: 'Type' }))

export type Type = v.InferOutput<typeof TypeSchema>

export const MappedResourceConfigurationListItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Type: v.intersect([
          TypeSchema,
          v.pipe(
            v.any(),
            v.description('The type of the associated resource for the kinesis video stream.'),
          ),
        ]),
        ARN: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Kinesis Video Stream resource, associated with the stream.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A structure that encapsulates, or contains, the media storage configuration properties.',
    ),
  ),
  v.metadata({ ref: 'MappedResourceConfigurationListItem' }),
)

export type MappedResourceConfigurationListItem = v.InferOutput<
  typeof MappedResourceConfigurationListItemSchema
>

export const MappedResourceConfigurationListSchema = v.pipe(
  v.pipe(v.array(MappedResourceConfigurationListItemSchema), v.minLength(0), v.maxLength(1)),
  v.metadata({ ref: 'MappedResourceConfigurationList' }),
)

export type MappedResourceConfigurationList = v.InferOutput<
  typeof MappedResourceConfigurationListSchema
>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9+\/=]*/), v.minCodePoints(0), v.maxCodePoints(512)),
  v.metadata({ ref: 'NextToken' }),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const DescribeMappedResourceConfigurationOutputSchema = v.pipe(
  v.partial(
    v.object({
      MappedResourceConfigurationList: v.intersect([
        MappedResourceConfigurationListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure that encapsulates, or contains, the media storage configuration properties.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token that was used in the <code>NextToken</code>request to fetch the next set of results. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeMappedResourceConfigurationOutput' }),
)

export type DescribeMappedResourceConfigurationOutput = v.InferOutput<
  typeof DescribeMappedResourceConfigurationOutputSchema
>

export const MediaStorageConfigurationStatusSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED']),
  v.metadata({ ref: 'MediaStorageConfigurationStatus' }),
)

export type MediaStorageConfigurationStatus = v.InferOutput<
  typeof MediaStorageConfigurationStatusSchema
>

export const MediaStorageConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      StreamARN: v.optional(
        v.intersect([
          ResourceARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the stream ')),
        ]),
      ),
      Status: v.intersect([
        MediaStorageConfigurationStatusSchema,
        v.pipe(v.any(), v.description('The status of the media storage configuration.')),
      ]),
    }),
    v.description(
      'A structure that encapsulates, or contains, the media storage configuration properties.',
    ),
  ),
  v.metadata({ ref: 'MediaStorageConfiguration' }),
)

export type MediaStorageConfiguration = v.InferOutput<typeof MediaStorageConfigurationSchema>

export const DescribeMediaStorageConfigurationOutputSchema = v.pipe(
  v.partial(
    v.object({
      MediaStorageConfiguration: v.intersect([
        MediaStorageConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure that encapsulates, or contains, the media storage configuration properties.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeMediaStorageConfigurationOutput' }),
)

export type DescribeMediaStorageConfigurationOutput = v.InferOutput<
  typeof DescribeMediaStorageConfigurationOutputSchema
>

export const NotificationDestinationConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Uri: v.intersect([
        DestinationUriSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Uniform Resource Identifier (URI) that identifies where the images will be delivered.',
          ),
        ),
      ]),
    }),
    v.description(
      'The structure that contains the information required to deliver a notification to a customer.',
    ),
  ),
  v.metadata({ ref: 'NotificationDestinationConfig' }),
)

export type NotificationDestinationConfig = v.InferOutput<
  typeof NotificationDestinationConfigSchema
>

export const NotificationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      Status: v.intersect([
        ConfigurationStatusSchema,
        v.pipe(
          v.any(),
          v.description('Indicates if a notification configuration is enabled or disabled.'),
        ),
      ]),
      DestinationConfig: v.intersect([
        NotificationDestinationConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The destination information required to deliver a notification to a customer.',
          ),
        ),
      ]),
    }),
    v.description(
      'The structure that contains the notification information for the KVS images delivery. If this parameter is null, the configuration will be deleted from the stream.',
    ),
  ),
  v.metadata({ ref: 'NotificationConfiguration' }),
)

export type NotificationConfiguration = v.InferOutput<typeof NotificationConfigurationSchema>

export const DescribeNotificationConfigurationOutputSchema = v.pipe(
  v.partial(
    v.object({
      NotificationConfiguration: v.intersect([
        NotificationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The structure that contains the information required for notifications. If the structure is null, the configuration will be deleted from the stream.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeNotificationConfigurationOutput' }),
)

export type DescribeNotificationConfigurationOutput = v.InferOutput<
  typeof DescribeNotificationConfigurationOutputSchema
>

export const ChannelNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(256)),
  v.metadata({ ref: 'ChannelName' }),
)

export type ChannelName = v.InferOutput<typeof ChannelNameSchema>

export const ChannelTypeSchema = v.pipe(
  v.picklist(['SINGLE_MASTER', 'FULL_MESH']),
  v.metadata({ ref: 'ChannelType' }),
)

export type ChannelType = v.InferOutput<typeof ChannelTypeSchema>

export const StatusSchema = v.pipe(
  v.picklist(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING']),
  v.metadata({ ref: 'Status' }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const SingleMasterConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MessageTtlSeconds: v.intersect([
          MessageTtlSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The period of time a signaling channel retains undelivered messages before they are discarded.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
    ),
  ),
  v.metadata({ ref: 'SingleMasterConfiguration' }),
)

export type SingleMasterConfiguration = v.InferOutput<typeof SingleMasterConfigurationSchema>

export const VersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'Version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const ChannelInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ChannelName: v.intersect([
          ChannelNameSchema,
          v.pipe(v.any(), v.description('The name of the signaling channel.')),
        ]),
        ChannelARN: v.intersect([
          ResourceARNSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the signaling channel.'),
          ),
        ]),
        ChannelType: v.intersect([
          ChannelTypeSchema,
          v.pipe(v.any(), v.description('The type of the signaling channel.')),
        ]),
        ChannelStatus: v.intersect([
          StatusSchema,
          v.pipe(v.any(), v.description('Current status of the signaling channel.')),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The time at which the signaling channel was created.')),
        ]),
        SingleMasterConfiguration: v.intersect([
          SingleMasterConfigurationSchema,
          v.pipe(
            v.any(),
            v.description(
              'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
            ),
          ),
        ]),
        Version: v.intersect([
          VersionSchema,
          v.pipe(v.any(), v.description('The current version of the signaling channel.')),
        ]),
      }),
    ),
    v.description("A structure that encapsulates a signaling channel's metadata and properties."),
  ),
  v.metadata({ ref: 'ChannelInfo' }),
)

export type ChannelInfo = v.InferOutput<typeof ChannelInfoSchema>

export const DescribeSignalingChannelOutputSchema = v.pipe(
  v.partial(
    v.object({
      ChannelInfo: v.intersect([
        ChannelInfoSchema,
        v.pipe(
          v.any(),
          v.description(
            "A structure that encapsulates the specified signaling channel's metadata and properties.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeSignalingChannelOutput' }),
)

export type DescribeSignalingChannelOutput = v.InferOutput<
  typeof DescribeSignalingChannelOutputSchema
>

export const DeviceNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-zA-Z0-9_.-]+/), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'DeviceName' }),
)

export type DeviceName = v.InferOutput<typeof DeviceNameSchema>

export const MediaTypeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/[\w\-\.\+]+\/[\w\-\.\+]+(,[\w\-\.\+]+\/[\w\-\.\+]+)*/),
    v.minCodePoints(1),
    v.maxCodePoints(128),
  ),
  v.metadata({ ref: 'MediaType' }),
)

export type MediaType = v.InferOutput<typeof MediaTypeSchema>

export const KmsKeyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/.+/), v.minCodePoints(1), v.maxCodePoints(2048)),
  v.metadata({ ref: 'KmsKeyId' }),
)

export type KmsKeyId = v.InferOutput<typeof KmsKeyIdSchema>

export const DataRetentionInHoursSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.metadata({ ref: 'DataRetentionInHours' }),
)

export type DataRetentionInHours = v.InferOutput<typeof DataRetentionInHoursSchema>

export const StreamInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DeviceName: v.intersect([
          DeviceNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the device that is associated with the stream.'),
          ),
        ]),
        StreamName: v.intersect([
          StreamNameSchema,
          v.pipe(v.any(), v.description('The name of the stream.')),
        ]),
        StreamARN: v.intersect([
          ResourceARNSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the stream.')),
        ]),
        MediaType: v.intersect([
          MediaTypeSchema,
          v.pipe(v.any(), v.description('The <code>MediaType</code> of the stream. ')),
        ]),
        KmsKeyId: v.intersect([
          KmsKeyIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the Key Management Service (KMS) key that Kinesis Video Streams uses to encrypt data on the stream.',
            ),
          ),
        ]),
        Version: v.intersect([
          VersionSchema,
          v.pipe(v.any(), v.description('The version of the stream.')),
        ]),
        Status: v.intersect([
          StatusSchema,
          v.pipe(v.any(), v.description('The status of the stream.')),
        ]),
        CreationTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A time stamp that indicates when the stream was created.'),
          ),
        ]),
        DataRetentionInHours: v.intersect([
          DataRetentionInHoursSchema,
          v.pipe(v.any(), v.description('How long the stream retains data, in hours.')),
        ]),
      }),
    ),
    v.description('An object describing a Kinesis video stream.'),
  ),
  v.metadata({ ref: 'StreamInfo' }),
)

export type StreamInfo = v.InferOutput<typeof StreamInfoSchema>

export const DescribeStreamOutputSchema = v.pipe(
  v.partial(
    v.object({
      StreamInfo: v.intersect([
        StreamInfoSchema,
        v.pipe(v.any(), v.description('An object that describes the stream.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeStreamOutput' }),
)

export type DescribeStreamOutput = v.InferOutput<typeof DescribeStreamOutputSchema>

export const DataEndpointSchema = v.pipe(v.string(), v.metadata({ ref: 'DataEndpoint' }))

export type DataEndpoint = v.InferOutput<typeof DataEndpointSchema>

export const GetDataEndpointOutputSchema = v.pipe(
  v.partial(
    v.object({
      DataEndpoint: v.intersect([
        DataEndpointSchema,
        v.pipe(
          v.any(),
          v.description(
            'The endpoint value. To read data from the stream or to write data to it, specify this endpoint in your application.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetDataEndpointOutput' }),
)

export type GetDataEndpointOutput = v.InferOutput<typeof GetDataEndpointOutputSchema>

export const ChannelProtocolSchema = v.pipe(
  v.picklist(['WSS', 'HTTPS', 'WEBRTC']),
  v.metadata({ ref: 'ChannelProtocol' }),
)

export type ChannelProtocol = v.InferOutput<typeof ChannelProtocolSchema>

export const ResourceEndpointSchema = v.pipe(v.string(), v.metadata({ ref: 'ResourceEndpoint' }))

export type ResourceEndpoint = v.InferOutput<typeof ResourceEndpointSchema>

export const ResourceEndpointListItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Protocol: v.intersect([
          ChannelProtocolSchema,
          v.pipe(
            v.any(),
            v.description(
              'The protocol of the signaling channel returned by the <code>GetSignalingChannelEndpoint</code> API.',
            ),
          ),
        ]),
        ResourceEndpoint: v.intersect([
          ResourceEndpointSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint of the signaling channel returned by the <code>GetSignalingChannelEndpoint</code> API.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that describes the endpoint of the signaling channel returned by the <code>GetSignalingChannelEndpoint</code> API.',
    ),
  ),
  v.metadata({ ref: 'ResourceEndpointListItem' }),
)

export type ResourceEndpointListItem = v.InferOutput<typeof ResourceEndpointListItemSchema>

export const ResourceEndpointListSchema = v.pipe(
  v.array(ResourceEndpointListItemSchema),
  v.metadata({ ref: 'ResourceEndpointList' }),
)

export type ResourceEndpointList = v.InferOutput<typeof ResourceEndpointListSchema>

export const GetSignalingChannelEndpointOutputSchema = v.pipe(
  v.partial(
    v.object({
      ResourceEndpointList: v.intersect([
        ResourceEndpointListSchema,
        v.pipe(v.any(), v.description('A list of endpoints for the specified signaling channel.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetSignalingChannelEndpointOutput' }),
)

export type GetSignalingChannelEndpointOutput = v.InferOutput<
  typeof GetSignalingChannelEndpointOutputSchema
>

export const ListOfProtocolsSchema = v.pipe(
  v.pipe(v.array(ChannelProtocolSchema), v.minLength(1), v.maxLength(5)),
  v.metadata({ ref: 'ListOfProtocols' }),
)

export type ListOfProtocols = v.InferOutput<typeof ListOfProtocolsSchema>

export const ChannelRoleSchema = v.pipe(
  v.picklist(['MASTER', 'VIEWER']),
  v.metadata({ ref: 'ChannelRole' }),
)

export type ChannelRole = v.InferOutput<typeof ChannelRoleSchema>

export const ChannelInfoListSchema = v.pipe(
  v.array(ChannelInfoSchema),
  v.metadata({ ref: 'ChannelInfoList' }),
)

export type ChannelInfoList = v.InferOutput<typeof ChannelInfoListSchema>

export const ListSignalingChannelsOutputSchema = v.pipe(
  v.partial(
    v.object({
      ChannelInfoList: v.intersect([
        ChannelInfoListSchema,
        v.pipe(v.any(), v.description('An array of <code>ChannelInfo</code> objects.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, the call returns this element with a token. To get the next batch of streams, use this token in your next request.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSignalingChannelsOutput' }),
)

export type ListSignalingChannelsOutput = v.InferOutput<typeof ListSignalingChannelsOutputSchema>

export const ComparisonOperatorSchema = v.pipe(
  v.literal('BEGINS_WITH'),
  v.metadata({ ref: 'ComparisonOperator' }),
)

export type ComparisonOperator = v.InferOutput<typeof ComparisonOperatorSchema>

export const StreamInfoListSchema = v.pipe(
  v.array(StreamInfoSchema),
  v.metadata({ ref: 'StreamInfoList' }),
)

export type StreamInfoList = v.InferOutput<typeof StreamInfoListSchema>

export const ListStreamsOutputSchema = v.pipe(
  v.partial(
    v.object({
      StreamInfoList: v.intersect([
        StreamInfoListSchema,
        v.pipe(v.any(), v.description('An array of <code>StreamInfo</code> objects.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the response is truncated, the call returns this element with a token. To get the next batch of streams, use this token in your next request. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListStreamsOutput' }),
)

export type ListStreamsOutput = v.InferOutput<typeof ListStreamsOutputSchema>

export const ResourceTagsSchema = v.pipe(
  v.record(v.string(), TagValueSchema),
  v.metadata({ ref: 'ResourceTags' }),
)

export type ResourceTags = v.InferOutput<typeof ResourceTagsSchema>

export const ListTagsForResourceOutputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you specify this parameter and the result of a <code>ListTagsForResource</code> call is truncated, the response includes a token that you can use in the next request to fetch the next set of tags. ',
          ),
        ),
      ]),
      Tags: v.intersect([
        ResourceTagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A map of tag keys and values associated with the specified signaling channel.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceOutput' }),
)

export type ListTagsForResourceOutput = v.InferOutput<typeof ListTagsForResourceOutputSchema>

export const ListTagsForStreamOutputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you specify this parameter and the result of a <code>ListTags</code> call is truncated, the response includes a token that you can use in the next request to fetch the next set of tags.',
          ),
        ),
      ]),
      Tags: v.intersect([
        ResourceTagsSchema,
        v.pipe(
          v.any(),
          v.description('A map of tag keys and values associated with the specified stream.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForStreamOutput' }),
)

export type ListTagsForStreamOutput = v.InferOutput<typeof ListTagsForStreamOutputSchema>

export const InvalidResourceFormatExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidResourceFormatException' }),
)

export type InvalidResourceFormatException = v.InferOutput<
  typeof InvalidResourceFormatExceptionSchema
>

export const StartEdgeConfigurationUpdateOutputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the stream from which the edge configuration was updated.'),
        ),
      ]),
      StreamARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the stream.')),
      ]),
      CreationTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp at which a stream’s edge configuration was first created.'),
        ),
      ]),
      LastUpdatedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The timestamp at which a stream’s edge configuration was last updated.'),
        ),
      ]),
      SyncStatus: v.intersect([
        SyncStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            " The current sync status of the stream's edge configuration. When you invoke this API, the sync status will be set to the <code>SYNCING</code> state. Use the <code>DescribeEdgeConfiguration</code> API to get the latest status of the edge configuration.",
          ),
        ),
      ]),
      FailedStatusDetails: v.intersect([
        FailedStatusDetailsSchema,
        v.pipe(v.any(), v.description('A description of the generated failure status.')),
      ]),
      EdgeConfig: v.intersect([
        EdgeConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'StartEdgeConfigurationUpdateOutput' }),
)

export type StartEdgeConfigurationUpdateOutput = v.InferOutput<
  typeof StartEdgeConfigurationUpdateOutputSchema
>

export const NoDataRetentionExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoDataRetentionException' }),
)

export type NoDataRetentionException = v.InferOutput<typeof NoDataRetentionExceptionSchema>

export const TagResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceOutput' }),
)

export type TagResourceOutput = v.InferOutput<typeof TagResourceOutputSchema>

export const TagStreamOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagStreamOutput' }),
)

export type TagStreamOutput = v.InferOutput<typeof TagStreamOutputSchema>

export const UntagResourceOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceOutput' }),
)

export type UntagResourceOutput = v.InferOutput<typeof UntagResourceOutputSchema>

export const UntagStreamOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagStreamOutput' }),
)

export type UntagStreamOutput = v.InferOutput<typeof UntagStreamOutputSchema>

export const UpdateDataRetentionOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDataRetentionOutput' }),
)

export type UpdateDataRetentionOutput = v.InferOutput<typeof UpdateDataRetentionOutputSchema>

export const UpdateImageGenerationConfigurationOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateImageGenerationConfigurationOutput' }),
)

export type UpdateImageGenerationConfigurationOutput = v.InferOutput<
  typeof UpdateImageGenerationConfigurationOutputSchema
>

export const UpdateMediaStorageConfigurationOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateMediaStorageConfigurationOutput' }),
)

export type UpdateMediaStorageConfigurationOutput = v.InferOutput<
  typeof UpdateMediaStorageConfigurationOutputSchema
>

export const UpdateNotificationConfigurationOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateNotificationConfigurationOutput' }),
)

export type UpdateNotificationConfigurationOutput = v.InferOutput<
  typeof UpdateNotificationConfigurationOutputSchema
>

export const UpdateSignalingChannelOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateSignalingChannelOutput' }),
)

export type UpdateSignalingChannelOutput = v.InferOutput<typeof UpdateSignalingChannelOutputSchema>

export const UpdateStreamOutputSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateStreamOutput' }),
)

export type UpdateStreamOutput = v.InferOutput<typeof UpdateStreamOutputSchema>

export const APINameSchema = v.pipe(
  v.picklist([
    'PUT_MEDIA',
    'GET_MEDIA',
    'LIST_FRAGMENTS',
    'GET_MEDIA_FOR_FRAGMENT_LIST',
    'GET_HLS_STREAMING_SESSION_URL',
    'GET_DASH_STREAMING_SESSION_URL',
    'GET_CLIP',
    'GET_IMAGES',
  ]),
  v.metadata({ ref: 'APIName' }),
)

export type APIName = v.InferOutput<typeof APINameSchema>

export const ChannelNameConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ComparisonOperator: v.intersect([
          ComparisonOperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              'A comparison operator. Currently, you can only specify the <code>BEGINS_WITH</code> operator, which finds signaling channels whose names begin with a given prefix.',
            ),
          ),
        ]),
        ComparisonValue: v.intersect([
          ChannelNameSchema,
          v.pipe(v.any(), v.description('A value to compare.')),
        ]),
      }),
    ),
    v.description(
      'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
    ),
  ),
  v.metadata({ ref: 'ChannelNameCondition' }),
)

export type ChannelNameCondition = v.InferOutput<typeof ChannelNameConditionSchema>

export const TagOnCreateListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(50)),
  v.metadata({ ref: 'TagOnCreateList' }),
)

export type TagOnCreateList = v.InferOutput<typeof TagOnCreateListSchema>

export const CreateSignalingChannelInputSchema = v.pipe(
  v.object({
    ChannelName: v.intersect([
      ChannelNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
        ),
      ),
    ]),
    ChannelType: v.optional(
      v.intersect([
        ChannelTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
          ),
        ),
      ]),
    ),
    SingleMasterConfiguration: v.optional(
      v.intersect([
        SingleMasterConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure containing the configuration for the <code>SINGLE_MASTER</code> channel type. ',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        TagOnCreateListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A set of tags (key-value pairs) that you want to associate with this channel.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateSignalingChannelInput' }),
)

export type CreateSignalingChannelInput = v.InferOutput<typeof CreateSignalingChannelInputSchema>

export const CreateStreamInputSchema = v.pipe(
  v.object({
    DeviceName: v.optional(
      v.intersect([
        DeviceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the device that is writing to the stream. </p> <note> <p>In the current implementation, Kinesis Video Streams does not use this name.</p> </note>',
          ),
        ),
      ]),
    ),
    StreamName: v.intersect([
      StreamNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A name for the stream that you are creating.</p> <p>The stream name is an identifier for the stream, and must be unique for each account and region.</p>',
        ),
      ),
    ]),
    MediaType: v.optional(
      v.intersect([
        MediaTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The media type of the stream. Consumers of the stream can use this information when processing the stream. For more information about media types, see <a href="http://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a>. If you choose to specify the <code>MediaType</code>, see <a href="https://tools.ietf.org/html/rfc6838#section-4.2">Naming Requirements</a> for guidelines.</p> <p>Example valid values include "video/h264" and "video/h264,audio/aac".</p> <p>This parameter is optional; the default value is <code>null</code> (or empty in JSON).</p>',
          ),
        ),
      ]),
    ),
    KmsKeyId: v.optional(
      v.intersect([
        KmsKeyIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the Key Management Service (KMS) key that you want Kinesis Video Streams to use to encrypt stream data.</p> <p>If no key ID is specified, the default, Kinesis Video-managed key (<code>aws/kinesisvideo</code>) is used.</p> <p> For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">DescribeKey</a>. </p>',
          ),
        ),
      ]),
    ),
    DataRetentionInHours: v.optional(
      v.intersect([
        DataRetentionInHoursSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of hours that you want to retain the data in the stream. Kinesis Video Streams retains the data in a data store that is associated with the stream.</p> <p>The default value is 0, indicating that the stream does not persist data.</p> <p>When the <code>DataRetentionInHours</code> value is 0, consumers can still consume the fragments that remain in the service host buffer, which has a retention time limit of 5 minutes and a retention memory limit of 200 MB. Fragments are removed from the buffer when either limit is reached.</p>',
          ),
        ),
      ]),
    ),
    Tags: v.optional(
      v.intersect([
        ResourceTagsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateStreamInput' }),
)

export type CreateStreamInput = v.InferOutput<typeof CreateStreamInputSchema>

export const DataRetentionChangeInHoursSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1)),
  v.metadata({ ref: 'DataRetentionChangeInHours' }),
)

export type DataRetentionChangeInHours = v.InferOutput<typeof DataRetentionChangeInHoursSchema>

export const DeleteSignalingChannelInputSchema = v.pipe(
  v.object({
    ChannelARN: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the signaling channel that you want to delete.',
        ),
      ),
    ]),
    CurrentVersion: v.optional(
      v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The current version of the signaling channel that you want to delete. You can obtain the current version by invoking the <code>DescribeSignalingChannel</code> or <code>ListSignalingChannels</code> API operations.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteSignalingChannelInput' }),
)

export type DeleteSignalingChannelInput = v.InferOutput<typeof DeleteSignalingChannelInputSchema>

export const DeleteStreamInputSchema = v.pipe(
  v.object({
    StreamARN: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the stream that you want to delete. '),
      ),
    ]),
    CurrentVersion: v.optional(
      v.intersect([
        VersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Optional: The version of the stream that you want to delete. </p> <p>Specify the version as a safeguard to ensure that your are deleting the correct stream. To get the stream version, use the <code>DescribeStream</code> API.</p> <p>If not specified, only the <code>CreationTime</code> is checked before deleting the stream.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DeleteStreamInput' }),
)

export type DeleteStreamInput = v.InferOutput<typeof DeleteStreamInputSchema>

export const DescribeEdgeConfigurationInputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
          ),
        ),
      ]),
      StreamARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code>or the <code>StreamARN</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeEdgeConfigurationInput' }),
)

export type DescribeEdgeConfigurationInput = v.InferOutput<
  typeof DescribeEdgeConfigurationInputSchema
>

export const DescribeImageGenerationConfigurationInputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
          ),
        ),
      ]),
      StreamARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Kinesis video stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeImageGenerationConfigurationInput' }),
)

export type DescribeImageGenerationConfigurationInput = v.InferOutput<
  typeof DescribeImageGenerationConfigurationInputSchema
>

export const MappedResourceConfigurationListLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1)),
  v.metadata({ ref: 'MappedResourceConfigurationListLimit' }),
)

export type MappedResourceConfigurationListLimit = v.InferOutput<
  typeof MappedResourceConfigurationListLimitSchema
>

export const DescribeMappedResourceConfigurationInputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the stream.')),
      ]),
      StreamARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the stream.')),
      ]),
      MaxResults: v.intersect([
        MappedResourceConfigurationListLimitSchema,
        v.pipe(v.any(), v.description('The maximum number of results to return in the response.')),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token to provide in your next request, to get another batch of results.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeMappedResourceConfigurationInput' }),
)

export type DescribeMappedResourceConfigurationInput = v.InferOutput<
  typeof DescribeMappedResourceConfigurationInputSchema
>

export const DescribeMediaStorageConfigurationInputSchema = v.pipe(
  v.partial(
    v.object({
      ChannelName: v.intersect([
        ChannelNameSchema,
        v.pipe(v.any(), v.description('The name of the channel.')),
      ]),
      ChannelARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the channel.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeMediaStorageConfigurationInput' }),
)

export type DescribeMediaStorageConfigurationInput = v.InferOutput<
  typeof DescribeMediaStorageConfigurationInputSchema
>

export const DescribeNotificationConfigurationInputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the stream from which to retrieve the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        ),
      ]),
      StreamARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to retrieve the notification configuration. You must specify either the <code>StreamName</code> or the StreamARN.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeNotificationConfigurationInput' }),
)

export type DescribeNotificationConfigurationInput = v.InferOutput<
  typeof DescribeNotificationConfigurationInputSchema
>

export const DescribeSignalingChannelInputSchema = v.pipe(
  v.partial(
    v.object({
      ChannelName: v.intersect([
        ChannelNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the signaling channel that you want to describe.'),
        ),
      ]),
      ChannelARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description('The ARN of the signaling channel that you want to describe.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeSignalingChannelInput' }),
)

export type DescribeSignalingChannelInput = v.InferOutput<
  typeof DescribeSignalingChannelInputSchema
>

export const DescribeStreamInputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the stream.')),
      ]),
      StreamARN: v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the stream.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeStreamInput' }),
)

export type DescribeStreamInput = v.InferOutput<typeof DescribeStreamInputSchema>

export const FormatConfigKeySchema = v.pipe(
  v.literal('JPEGQuality'),
  v.metadata({ ref: 'FormatConfigKey' }),
)

export type FormatConfigKey = v.InferOutput<typeof FormatConfigKeySchema>

export const GetDataEndpointInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamARN</code> in the request.',
          ),
        ),
      ]),
    ),
    StreamARN: v.optional(
      v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamName</code> in the request. ',
          ),
        ),
      ]),
    ),
    APIName: v.intersect([
      APINameSchema,
      v.pipe(v.any(), v.description('The name of the API action for which to get an endpoint.')),
    ]),
  }),
  v.metadata({ ref: 'GetDataEndpointInput' }),
)

export type GetDataEndpointInput = v.InferOutput<typeof GetDataEndpointInputSchema>

export const SingleMasterChannelEndpointConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Protocols: v.intersect([
          ListOfProtocolsSchema,
          v.pipe(
            v.any(),
            v.description(
              'This property is used to determine the nature of communication over this <code>SINGLE_MASTER</code> signaling channel. If <code>WSS</code> is specified, this API returns a websocket endpoint. If <code>HTTPS</code> is specified, this API returns an <code>HTTPS</code> endpoint.',
            ),
          ),
        ]),
        Role: v.intersect([
          ChannelRoleSchema,
          v.pipe(
            v.any(),
            v.description(
              'This property is used to determine messaging permissions in this <code>SINGLE_MASTER</code> signaling channel. If <code>MASTER</code> is specified, this API returns an endpoint that a client can use to receive offers from and send answers to any of the viewers on this signaling channel. If <code>VIEWER</code> is specified, this API returns an endpoint that a client can use only to send offers to another <code>MASTER</code> client on this signaling channel. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An object that contains the endpoint configuration for the <code>SINGLE_MASTER</code> channel type. ',
    ),
  ),
  v.metadata({ ref: 'SingleMasterChannelEndpointConfiguration' }),
)

export type SingleMasterChannelEndpointConfiguration = v.InferOutput<
  typeof SingleMasterChannelEndpointConfigurationSchema
>

export const GetSignalingChannelEndpointInputSchema = v.pipe(
  v.object({
    ChannelARN: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the signalling channel for which you want to get an endpoint.',
        ),
      ),
    ]),
    SingleMasterChannelEndpointConfiguration: v.optional(
      v.intersect([
        SingleMasterChannelEndpointConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A structure containing the endpoint configuration for the <code>SINGLE_MASTER</code> channel type.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'GetSignalingChannelEndpointInput' }),
)

export type GetSignalingChannelEndpointInput = v.InferOutput<
  typeof GetSignalingChannelEndpointInputSchema
>

export const ListStreamsInputLimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
  v.metadata({ ref: 'ListStreamsInputLimit' }),
)

export type ListStreamsInputLimit = v.InferOutput<typeof ListStreamsInputLimitSchema>

export const ListSignalingChannelsInputSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        ListStreamsInputLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of channels to return in the response. The default is 500.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you specify this parameter, when the result of a <code>ListSignalingChannels</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of channels, provide this token in your next request.',
          ),
        ),
      ]),
      ChannelNameCondition: v.intersect([
        ChannelNameConditionSchema,
        v.pipe(
          v.any(),
          v.description('Optional: Returns only the channels that satisfy a specific condition.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListSignalingChannelsInput' }),
)

export type ListSignalingChannelsInput = v.InferOutput<typeof ListSignalingChannelsInputSchema>

export const StreamNameConditionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ComparisonOperator: v.intersect([
          ComparisonOperatorSchema,
          v.pipe(
            v.any(),
            v.description(
              'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
            ),
          ),
        ]),
        ComparisonValue: v.intersect([
          StreamNameSchema,
          v.pipe(v.any(), v.description('A value to compare.')),
        ]),
      }),
    ),
    v.description(
      'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
    ),
  ),
  v.metadata({ ref: 'StreamNameCondition' }),
)

export type StreamNameCondition = v.InferOutput<typeof StreamNameConditionSchema>

export const ListStreamsInputSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        ListStreamsInputLimitSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of streams to return in the response. The default is 10,000.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you specify this parameter, when the result of a <code>ListStreams</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of streams, provide this token in your next request.',
          ),
        ),
      ]),
      StreamNameCondition: v.intersect([
        StreamNameConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Optional: Returns only streams that satisfy a specific condition. Currently, you can specify only the prefix of a stream name as a condition. ',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListStreamsInput' }),
)

export type ListStreamsInput = v.InferOutput<typeof ListStreamsInputSchema>

export const ListTagsForResourceInputSchema = v.pipe(
  v.object({
    NextToken: v.optional(
      v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you specify this parameter and the result of a <code>ListTagsForResource</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags. ',
          ),
        ),
      ]),
    ),
    ResourceARN: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the signaling channel for which you want to list tags.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceInput' }),
)

export type ListTagsForResourceInput = v.InferOutput<typeof ListTagsForResourceInputSchema>

export const ListTagsForStreamInputSchema = v.pipe(
  v.partial(
    v.object({
      NextToken: v.intersect([
        NextTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'If you specify this parameter and the result of a <code>ListTagsForStream</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags.',
          ),
        ),
      ]),
      StreamARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the stream that you want to list tags for.',
          ),
        ),
      ]),
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the stream that you want to list tags for.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForStreamInput' }),
)

export type ListTagsForStreamInput = v.InferOutput<typeof ListTagsForStreamInputSchema>

export const StartEdgeConfigurationUpdateInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        ),
      ]),
    ),
    StreamARN: v.optional(
      v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        ),
      ]),
    ),
    EdgeConfig: v.intersect([
      EdgeConfigSchema,
      v.pipe(
        v.any(),
        v.description('The edge configuration details required to invoke the update process.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'StartEdgeConfigurationUpdateInput' }),
)

export type StartEdgeConfigurationUpdateInput = v.InferOutput<
  typeof StartEdgeConfigurationUpdateInputSchema
>

export const TagKeyListSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const TagListSchema = v.pipe(
  v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const TagResourceInputSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the signaling channel to which you want to add tags.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tags to associate with the specified signaling channel. Each tag is a key-value pair.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceInput' }),
)

export type TagResourceInput = v.InferOutput<typeof TagResourceInputSchema>

export const TagStreamInputSchema = v.pipe(
  v.object({
    StreamARN: v.optional(
      v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the resource that you want to add the tag or tags to.',
          ),
        ),
      ]),
    ),
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the stream that you want to add the tag or tags to.'),
        ),
      ]),
    ),
    Tags: v.intersect([
      ResourceTagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagStreamInput' }),
)

export type TagStreamInput = v.InferOutput<typeof TagStreamInputSchema>

export const UntagResourceInputSchema = v.pipe(
  v.object({
    ResourceARN: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the signaling channel from which you want to remove tags.',
        ),
      ),
    ]),
    TagKeyList: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('A list of the keys of the tags that you want to remove.')),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceInput' }),
)

export type UntagResourceInput = v.InferOutput<typeof UntagResourceInputSchema>

export const UntagStreamInputSchema = v.pipe(
  v.object({
    StreamARN: v.optional(
      v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the stream that you want to remove tags from.',
          ),
        ),
      ]),
    ),
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(v.any(), v.description('The name of the stream that you want to remove tags from.')),
      ]),
    ),
    TagKeyList: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('A list of the keys of the tags that you want to remove.')),
    ]),
  }),
  v.metadata({ ref: 'UntagStreamInput' }),
)

export type UntagStreamInput = v.InferOutput<typeof UntagStreamInputSchema>

export const UpdateDataRetentionOperationSchema = v.pipe(
  v.picklist(['INCREASE_DATA_RETENTION', 'DECREASE_DATA_RETENTION']),
  v.metadata({ ref: 'UpdateDataRetentionOperation' }),
)

export type UpdateDataRetentionOperation = v.InferOutput<typeof UpdateDataRetentionOperationSchema>

export const UpdateDataRetentionInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the stream whose retention period you want to change.'),
        ),
      ]),
    ),
    StreamARN: v.optional(
      v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the stream whose retention period you want to change.',
          ),
        ),
      ]),
    ),
    CurrentVersion: v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the stream whose retention period you want to change. To get the version, call either the <code>DescribeStream</code> or the <code>ListStreams</code> API.',
        ),
      ),
    ]),
    Operation: v.intersect([
      UpdateDataRetentionOperationSchema,
      v.pipe(
        v.any(),
        v.description('Indicates whether you want to increase or decrease the retention period.'),
      ),
    ]),
    DataRetentionChangeInHours: v.intersect([
      DataRetentionChangeInHoursSchema,
      v.pipe(
        v.any(),
        v.description(
          'The retention period, in hours. The value you specify replaces the current value. The maximum value for this parameter is 87600 (ten years).',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateDataRetentionInput' }),
)

export type UpdateDataRetentionInput = v.InferOutput<typeof UpdateDataRetentionInputSchema>

export const UpdateImageGenerationConfigurationInputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the stream from which to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        ),
      ]),
      StreamARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        ),
      ]),
      ImageGenerationConfiguration: v.intersect([
        ImageGenerationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The structure that contains the information required for the KVS images delivery. If the structure is null, the configuration will be deleted from the stream.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateImageGenerationConfigurationInput' }),
)

export type UpdateImageGenerationConfigurationInput = v.InferOutput<
  typeof UpdateImageGenerationConfigurationInputSchema
>

export const UpdateMediaStorageConfigurationInputSchema = v.pipe(
  v.object({
    ChannelARN: v.intersect([
      ResourceARNSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the channel.')),
    ]),
    MediaStorageConfiguration: v.intersect([
      MediaStorageConfigurationSchema,
      v.pipe(
        v.any(),
        v.description(
          'A structure that encapsulates, or contains, the media storage configuration properties.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateMediaStorageConfigurationInput' }),
)

export type UpdateMediaStorageConfigurationInput = v.InferOutput<
  typeof UpdateMediaStorageConfigurationInputSchema
>

export const UpdateNotificationConfigurationInputSchema = v.pipe(
  v.partial(
    v.object({
      StreamName: v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the stream from which to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        ),
      ]),
      StreamARN: v.intersect([
        ResourceARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
          ),
        ),
      ]),
      NotificationConfiguration: v.intersect([
        NotificationConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The structure containing the information required for notifications. If the structure is null, the configuration will be deleted from the stream.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateNotificationConfigurationInput' }),
)

export type UpdateNotificationConfigurationInput = v.InferOutput<
  typeof UpdateNotificationConfigurationInputSchema
>

export const UpdateSignalingChannelInputSchema = v.pipe(
  v.object({
    ChannelARN: v.intersect([
      ResourceARNSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the signaling channel that you want to update.',
        ),
      ),
    ]),
    CurrentVersion: v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description('The current version of the signaling channel that you want to update.'),
      ),
    ]),
    SingleMasterConfiguration: v.optional(
      v.intersect([
        SingleMasterConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'The structure containing the configuration for the <code>SINGLE_MASTER</code> type of the signaling channel that you want to update. ',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateSignalingChannelInput' }),
)

export type UpdateSignalingChannelInput = v.InferOutput<typeof UpdateSignalingChannelInputSchema>

export const UpdateStreamInputSchema = v.pipe(
  v.object({
    StreamName: v.optional(
      v.intersect([
        StreamNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the stream whose metadata you want to update.</p> <p>The stream name is an identifier for the stream, and must be unique for each account and region.</p>',
          ),
        ),
      ]),
    ),
    StreamARN: v.optional(
      v.intersect([
        ResourceARNSchema,
        v.pipe(v.any(), v.description('The ARN of the stream whose metadata you want to update.')),
      ]),
    ),
    CurrentVersion: v.intersect([
      VersionSchema,
      v.pipe(
        v.any(),
        v.description('The version of the stream whose metadata you want to update.'),
      ),
    ]),
    DeviceName: v.optional(
      v.intersect([
        DeviceNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The name of the device that is writing to the stream. </p> <note> <p> In the current implementation, Kinesis Video Streams does not use this name. </p> </note>',
          ),
        ),
      ]),
    ),
    MediaType: v.optional(
      v.intersect([
        MediaTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The stream\'s media type. Use <code>MediaType</code> to specify the type of content that the stream contains to the consumers of the stream. For more information about media types, see <a href="http://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a>. If you choose to specify the <code>MediaType</code>, see <a href="https://tools.ietf.org/html/rfc6838#section-4.2">Naming Requirements</a>.</p> <p>To play video on the console, you must specify the correct video type. For example, if the video in the stream is H.264, specify <code>video/h264</code> as the <code>MediaType</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateStreamInput' }),
)

export type UpdateStreamInput = v.InferOutput<typeof UpdateStreamInputSchema>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
