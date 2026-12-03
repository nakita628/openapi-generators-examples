import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResourceARNSchema = z
  .string()
  .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
  .min(1)
  .max(1024)

export type ResourceARN = z.infer<typeof ResourceARNSchema>

export const CreateSignalingChannelOutputSchema = z.object({
  ChannelARN: z
    .intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the created channel.' }),
    )
    .exactOptional(),
})

export type CreateSignalingChannelOutput = z.infer<typeof CreateSignalingChannelOutputSchema>

export const MessageTtlSecondsSchema = z.int().min(5).max(120)

export type MessageTtlSeconds = z.infer<typeof MessageTtlSecondsSchema>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/[\p{L}\p{Z}\p{N}_.:\/=+\-@]*/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            'The key of the tag that is associated with the specified signaling channel.',
        }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z
        .any()
        .meta({
          description:
            'The value of the tag that is associated with the specified signaling channel.',
        }),
    ),
  })
  .meta({
    description: 'A key and value pair that is associated with the specified signaling channel.',
  })

export type Tag = z.infer<typeof TagSchema>

export const InvalidArgumentExceptionSchema = z.any()

export type InvalidArgumentException = z.infer<typeof InvalidArgumentExceptionSchema>

export const ClientLimitExceededExceptionSchema = z.any()

export type ClientLimitExceededException = z.infer<typeof ClientLimitExceededExceptionSchema>

export const AccountChannelLimitExceededExceptionSchema = z.any()

export type AccountChannelLimitExceededException = z.infer<
  typeof AccountChannelLimitExceededExceptionSchema
>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const TagsPerResourceExceededLimitExceptionSchema = z.any()

export type TagsPerResourceExceededLimitException = z.infer<
  typeof TagsPerResourceExceededLimitExceptionSchema
>

export const CreateStreamOutputSchema = z.object({
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the stream.' }),
    )
    .exactOptional(),
})

export type CreateStreamOutput = z.infer<typeof CreateStreamOutputSchema>

export const AccountStreamLimitExceededExceptionSchema = z.any()

export type AccountStreamLimitExceededException = z.infer<
  typeof AccountStreamLimitExceededExceptionSchema
>

export const DeviceStreamLimitExceededExceptionSchema = z.any()

export type DeviceStreamLimitExceededException = z.infer<
  typeof DeviceStreamLimitExceededExceptionSchema
>

export const InvalidDeviceExceptionSchema = z.any()

export type InvalidDeviceException = z.infer<typeof InvalidDeviceExceptionSchema>

export const DeleteSignalingChannelOutputSchema = z.object({})

export type DeleteSignalingChannelOutput = z.infer<typeof DeleteSignalingChannelOutputSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const VersionMismatchExceptionSchema = z.any()

export type VersionMismatchException = z.infer<typeof VersionMismatchExceptionSchema>

export const DeleteStreamOutputSchema = z.object({})

export type DeleteStreamOutput = z.infer<typeof DeleteStreamOutputSchema>

export const NotAuthorizedExceptionSchema = z.any()

export type NotAuthorizedException = z.infer<typeof NotAuthorizedExceptionSchema>

export const StreamNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(256)

export type StreamName = z.infer<typeof StreamNameSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const SyncStatusSchema = z.enum([
  'SYNCING',
  'ACKNOWLEDGED',
  'IN_SYNC',
  'SYNC_FAILED',
  'DELETING',
  'DELETE_FAILED',
])

export type SyncStatus = z.infer<typeof SyncStatusSchema>

export const FailedStatusDetailsSchema = z.string()

export type FailedStatusDetails = z.infer<typeof FailedStatusDetailsSchema>

export const HubDeviceArnSchema = z
  .string()
  .regex(/arn:[a-z\d-]+:iot:[a-z0-9-]+:[0-9]+:thing\/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(1024)

export type HubDeviceArn = z.infer<typeof HubDeviceArnSchema>

export const MediaUriSecretArnSchema = z
  .string()
  .regex(/arn:[a-z\d-]+:secretsmanager:[a-z0-9-]+:[0-9]+:secret:[a-zA-Z0-9_.-]+/)
  .min(20)
  .max(2048)

export type MediaUriSecretArn = z.infer<typeof MediaUriSecretArnSchema>

export const MediaUriTypeSchema = z.enum(['RTSP_URI', 'FILE_URI'])

export type MediaUriType = z.infer<typeof MediaUriTypeSchema>

export const MediaSourceConfigSchema = z
  .object({
    MediaUriSecretArn: z.intersection(
      MediaUriSecretArnSchema,
      z
        .any()
        .meta({
          description:
            'The AWS Secrets Manager ARN for the username and password of the camera, or a local media file location.',
        }),
    ),
    MediaUriType: z.intersection(
      MediaUriTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Uniform Resource Identifier (URI) type. The <code>FILE_URI</code> value can be used to stream local media files.</p> <note> <p>Preview only supports the <code>RTSP_URI</code> media source URI format .</p> </note>',
        }),
    ),
  })
  .meta({
    description:
      'The configuration details that consist of the credentials required (<code>MediaUriSecretArn</code> and <code>MediaUriType</code>) to access the media files that are streamed to the camera.',
  })

export type MediaSourceConfig = z.infer<typeof MediaSourceConfigSchema>

export const ScheduleExpressionSchema = z
  .string()
  .regex(/[^\n]{11,100}/)
  .min(11)
  .max(100)

export type ScheduleExpression = z.infer<typeof ScheduleExpressionSchema>

export const DurationInSecondsSchema = z.int().min(60).max(3600)

export type DurationInSeconds = z.infer<typeof DurationInSecondsSchema>

export const ScheduleConfigSchema = z
  .object({
    ScheduleExpression: z.intersection(
      ScheduleExpressionSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Quartz cron expression that takes care of scheduling jobs to record from the camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> is not provided for the <code>RecorderConfig</code>, then the Edge Agent will always be set to recording mode.</p> <p>For more information about Quartz, refer to the <a href="http://www.quartz-scheduler.org/documentation/quartz-2.3.0/tutorials/crontrigger.html"> <i>Cron Trigger Tutorial</i> </a> page to understand the valid expressions and its use.</p>',
        }),
    ),
    DurationInSeconds: z.intersection(
      DurationInSecondsSchema,
      z
        .any()
        .meta({
          description:
            'The total duration to record the media. If the <code>ScheduleExpression</code> attribute is provided, then the <code>DurationInSeconds</code> attribute should also be specified.',
        }),
    ),
  })
  .meta({
    description:
      '<p>This API enables you to specify the duration that the camera, or local media file, should record onto the Edge Agent. The <code>ScheduleConfig</code> consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutes</code> attributes. </p> <p>If the <code>ScheduleExpression</code> is not provided, then the Edge Agent will always be set to recording mode.</p>',
  })

export type ScheduleConfig = z.infer<typeof ScheduleConfigSchema>

export const RecorderConfigSchema = z
  .object({
    MediaSourceConfig: z.intersection(
      MediaSourceConfigSchema,
      z
        .any()
        .meta({
          description:
            'The configuration details that consist of the credentials required (<code>MediaUriSecretArn</code> and <code>MediaUriType</code>) to access the media files streamed to the camera. ',
        }),
    ),
    ScheduleConfig: z
      .intersection(
        ScheduleConfigSchema,
        z
          .any()
          .meta({
            description:
              'The configuration that consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutes</code> details that specify the scheduling to record from a camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> attribute is not provided, then the Edge Agent will always be set to recording mode.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The recorder configuration consists of the local <code>MediaSourceConfig</code> details that are used as credentials to accesss the local media files streamed on the camera. ',
  })

export type RecorderConfig = z.infer<typeof RecorderConfigSchema>

export const UploaderConfigSchema = z
  .object({
    ScheduleConfig: z.intersection(
      ScheduleConfigSchema,
      z
        .any()
        .meta({
          description:
            'The configuration that consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutes</code>details that specify the scheduling to record from a camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> is not provided, then the Edge Agent will always be in recording mode.',
        }),
    ),
  })
  .meta({
    description:
      'The configuration that consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutesdetails</code>, that specify the scheduling to record from a camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> is not provided, then the Edge Agent will always be in upload mode. ',
  })

export type UploaderConfig = z.infer<typeof UploaderConfigSchema>

export const EdgeRetentionInHoursSchema = z.int().min(1).max(720)

export type EdgeRetentionInHours = z.infer<typeof EdgeRetentionInHoursSchema>

export const MaxLocalMediaSizeInMBSchema = z.int().min(64).max(2000000)

export type MaxLocalMediaSizeInMB = z.infer<typeof MaxLocalMediaSizeInMBSchema>

export const StrategyOnFullSizeSchema = z.enum(['DELETE_OLDEST_MEDIA', 'DENY_NEW_MEDIA'])

export type StrategyOnFullSize = z.infer<typeof StrategyOnFullSizeSchema>

export const LocalSizeConfigSchema = z
  .object({
    MaxLocalMediaSizeInMB: z
      .intersection(
        MaxLocalMediaSizeInMBSchema,
        z
          .any()
          .meta({
            description:
              'The overall maximum size of the media that you want to store for a stream on the Edge Agent. ',
          }),
      )
      .exactOptional(),
    StrategyOnFullSize: z
      .intersection(
        StrategyOnFullSizeSchema,
        z
          .any()
          .meta({
            description:
              'The strategy to perform when a stream’s <code>MaxLocalMediaSizeInMB</code> limit is reached.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "The configuration details that include the maximum size of the media (<code>MaxLocalMediaSizeInMB</code>) that you want to store for a stream on the Edge Agent, as well as the strategy that should be used (<code>StrategyOnFullSize</code>) when a stream's maximum size has been reached.",
  })

export type LocalSizeConfig = z.infer<typeof LocalSizeConfigSchema>

export const DeleteAfterUploadSchema = z.boolean()

export type DeleteAfterUpload = z.infer<typeof DeleteAfterUploadSchema>

export const DeletionConfigSchema = z
  .object({
    EdgeRetentionInHours: z
      .intersection(
        EdgeRetentionInHoursSchema,
        z
          .any()
          .meta({
            description:
              'The number of hours that you want to retain the data in the stream on the Edge Agent. The default value of the retention time is 720 hours, which translates to 30 days.',
          }),
      )
      .exactOptional(),
    LocalSizeConfig: z
      .intersection(
        LocalSizeConfigSchema,
        z
          .any()
          .meta({
            description:
              'The value of the local size required in order to delete the edge configuration.',
          }),
      )
      .exactOptional(),
    DeleteAfterUpload: z
      .intersection(
        DeleteAfterUploadSchema,
        z
          .any()
          .meta({
            description:
              '<p>The <code>boolean</code> value used to indicate whether or not you want to mark the media for deletion, once it has been uploaded to the Kinesis Video Stream cloud. The media files can be deleted if any of the deletion configuration values are set to <code>true</code>, such as when the limit for the <code>EdgeRetentionInHours</code>, or the <code>MaxLocalMediaSizeInMB</code>, has been reached. </p> <p>Since the default value is set to <code>true</code>, configure the uploader schedule such that the media files are not being deleted before they are initially uploaded to AWS cloud.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The configuration details required to delete the connection of the stream from the Edge Agent.',
  })

export type DeletionConfig = z.infer<typeof DeletionConfigSchema>

export const EdgeConfigSchema = z
  .object({
    HubDeviceArn: z.intersection(
      HubDeviceArnSchema,
      z
        .any()
        .meta({ description: 'The "<b>Internet of Things (IoT) Thing</b>" Arn of the stream.' }),
    ),
    RecorderConfig: z.intersection(
      RecorderConfigSchema,
      z
        .any()
        .meta({
          description:
            'The recorder configuration consists of the local <code>MediaSourceConfig</code> details, that are used as credentials to access the local media files streamed on the camera. ',
        }),
    ),
    UploaderConfig: z
      .intersection(
        UploaderConfigSchema,
        z
          .any()
          .meta({
            description:
              'The uploader configuration contains the <code>ScheduleExpression</code> details that are used to schedule upload jobs for the recorded media files from the Edge Agent to a Kinesis Video Stream.',
          }),
      )
      .exactOptional(),
    DeletionConfig: z
      .intersection(
        DeletionConfigSchema,
        z
          .any()
          .meta({
            description:
              'The deletion configuration is made up of the retention time (<code>EdgeRetentionInHours</code>) and local size configuration (<code>LocalSizeConfig</code>) details that are used to make the deletion.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
  })

export type EdgeConfig = z.infer<typeof EdgeConfigSchema>

export const DescribeEdgeConfigurationOutputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the stream from which the edge configuration was updated.',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the stream.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The timestamp at which a stream’s edge configuration was first created.',
        }),
    )
    .exactOptional(),
  LastUpdatedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The timestamp at which a stream’s edge configuration was last updated.',
        }),
    )
    .exactOptional(),
  SyncStatus: z
    .intersection(
      SyncStatusSchema,
      z.any().meta({ description: 'The latest status of the edge configuration update.' }),
    )
    .exactOptional(),
  FailedStatusDetails: z
    .intersection(
      FailedStatusDetailsSchema,
      z.any().meta({ description: 'A description of the generated failure status.' }),
    )
    .exactOptional(),
  EdgeConfig: z
    .intersection(
      EdgeConfigSchema,
      z
        .any()
        .meta({
          description:
            "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
        }),
    )
    .exactOptional(),
})

export type DescribeEdgeConfigurationOutput = z.infer<typeof DescribeEdgeConfigurationOutputSchema>

export const StreamEdgeConfigurationNotFoundExceptionSchema = z.any()

export type StreamEdgeConfigurationNotFoundException = z.infer<
  typeof StreamEdgeConfigurationNotFoundExceptionSchema
>

export const ConfigurationStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type ConfigurationStatus = z.infer<typeof ConfigurationStatusSchema>

export const ImageSelectorTypeSchema = z.enum(['SERVER_TIMESTAMP', 'PRODUCER_TIMESTAMP'])

export type ImageSelectorType = z.infer<typeof ImageSelectorTypeSchema>

export const DestinationUriSchema = z
  .string()
  .regex(/^[a-zA-Z_0-9]+:(\/\/)?([^\/]+)\/?([^*]*)$/)
  .min(1)
  .max(255)

export type DestinationUri = z.infer<typeof DestinationUriSchema>

export const DestinationRegionSchema = z
  .string()
  .regex(/^[a-z]+(-[a-z]+)?-[a-z]+-[0-9]$/)
  .min(9)
  .max(14)

export type DestinationRegion = z.infer<typeof DestinationRegionSchema>

export const ImageGenerationDestinationConfigSchema = z
  .object({
    Uri: z.intersection(
      DestinationUriSchema,
      z
        .any()
        .meta({
          description:
            'The Uniform Resource Identifier (URI) that identifies where the images will be delivered.',
        }),
    ),
    DestinationRegion: z.intersection(
      DestinationRegionSchema,
      z
        .any()
        .meta({
          description:
            'The AWS Region of the S3 bucket where images will be delivered. This <code>DestinationRegion</code> must match the Region where the stream is located.',
        }),
    ),
  })
  .meta({
    description:
      'The structure that contains the information required to deliver images to a customer.',
  })

export type ImageGenerationDestinationConfig = z.infer<
  typeof ImageGenerationDestinationConfigSchema
>

export const SamplingIntervalSchema = z.int().min(3000).max(20000)

export type SamplingInterval = z.infer<typeof SamplingIntervalSchema>

export const FormatSchema = z.enum(['JPEG', 'PNG'])

export type Format = z.infer<typeof FormatSchema>

export const FormatConfigValueSchema = z
  .string()
  .regex(/^[a-zA-Z_0-9]+/)
  .min(0)
  .max(256)

export type FormatConfigValue = z.infer<typeof FormatConfigValueSchema>

export const FormatConfigSchema = z.record(z.string(), FormatConfigValueSchema)

export type FormatConfig = z.infer<typeof FormatConfigSchema>

export const WidthPixelsSchema = z.int().min(1).max(3840)

export type WidthPixels = z.infer<typeof WidthPixelsSchema>

export const HeightPixelsSchema = z.int().min(1).max(2160)

export type HeightPixels = z.infer<typeof HeightPixelsSchema>

export const ImageGenerationConfigurationSchema = z
  .object({
    Status: z.intersection(
      ConfigurationStatusSchema,
      z
        .any()
        .meta({
          description:
            'Indicates whether the <code>ContinuousImageGenerationConfigurations</code> API is enabled or disabled.',
        }),
    ),
    ImageSelectorType: z.intersection(
      ImageSelectorTypeSchema,
      z
        .any()
        .meta({
          description:
            'The origin of the Server or Producer timestamps to use to generate the images.',
        }),
    ),
    DestinationConfig: z.intersection(
      ImageGenerationDestinationConfigSchema,
      z
        .any()
        .meta({
          description:
            'The structure that contains the information required to deliver images to a customer.',
        }),
    ),
    SamplingInterval: z.intersection(
      SamplingIntervalSchema,
      z
        .any()
        .meta({
          description:
            'The time interval in milliseconds (ms) at which the images need to be generated from the stream. The minimum value that can be provided is 33 ms, because a camera that generates content at 30 FPS would create a frame every 33.3 ms. If the timestamp range is less than the sampling interval, the Image from the <code>StartTimestamp</code> will be returned if available. ',
        }),
    ),
    Format: z.intersection(
      FormatSchema,
      z.any().meta({ description: 'The accepted image format.' }),
    ),
    FormatConfig: z
      .intersection(
        FormatConfigSchema,
        z
          .any()
          .meta({
            description:
              'The list of a key-value pair structure that contains extra parameters that can be applied when the image is generated. The <code>FormatConfig</code> key is the <code>JPEGQuality</code>, which indicates the JPEG quality key to be used to generate the image. The <code>FormatConfig</code> value accepts ints from 1 to 100. If the value is 1, the image will be generated with less quality and the best compression. If the value is 100, the image will be generated with the best quality and less compression. If no value is provided, the default value of the <code>JPEGQuality</code> key will be set to 80.',
          }),
      )
      .exactOptional(),
    WidthPixels: z
      .intersection(
        WidthPixelsSchema,
        z
          .any()
          .meta({
            description:
              'The width of the output image that is used in conjunction with the <code>HeightPixels</code> parameter. When both <code>WidthPixels</code> and <code>HeightPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>WidthPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>HeightPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
          }),
      )
      .exactOptional(),
    HeightPixels: z
      .intersection(
        HeightPixelsSchema,
        z
          .any()
          .meta({
            description:
              'The height of the output image that is used in conjunction with the <code>WidthPixels</code> parameter. When both <code>HeightPixels</code> and <code>WidthPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>HeightPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>WidthPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The structure that contains the information required for the KVS images delivery. If null, the configuration will be deleted from the stream.',
  })

export type ImageGenerationConfiguration = z.infer<typeof ImageGenerationConfigurationSchema>

export const DescribeImageGenerationConfigurationOutputSchema = z.object({
  ImageGenerationConfiguration: z
    .intersection(
      ImageGenerationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The structure that contains the information required for the Kinesis video stream (KVS) images delivery. If this structure is null, the configuration will be deleted from the stream.',
        }),
    )
    .exactOptional(),
})

export type DescribeImageGenerationConfigurationOutput = z.infer<
  typeof DescribeImageGenerationConfigurationOutputSchema
>

export const TypeSchema = z.string()

export type Type = z.infer<typeof TypeSchema>

export const MappedResourceConfigurationListItemSchema = z
  .object({
    Type: z
      .intersection(
        TypeSchema,
        z
          .any()
          .meta({
            description: 'The type of the associated resource for the kinesis video stream.',
          }),
      )
      .exactOptional(),
    ARN: z
      .intersection(
        ResourceARNSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the Kinesis Video Stream resource, associated with the stream.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure that encapsulates, or contains, the media storage configuration properties.',
  })

export type MappedResourceConfigurationListItem = z.infer<
  typeof MappedResourceConfigurationListItemSchema
>

export const MappedResourceConfigurationListSchema = z
  .array(MappedResourceConfigurationListItemSchema)
  .min(0)
  .max(1)

export type MappedResourceConfigurationList = z.infer<typeof MappedResourceConfigurationListSchema>

export const NextTokenSchema = z
  .string()
  .regex(/[a-zA-Z0-9+\/=]*/)
  .min(0)
  .max(512)

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeMappedResourceConfigurationOutputSchema = z.object({
  MappedResourceConfigurationList: z
    .intersection(
      MappedResourceConfigurationListSchema,
      z
        .any()
        .meta({
          description:
            'A structure that encapsulates, or contains, the media storage configuration properties.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token that was used in the <code>NextToken</code>request to fetch the next set of results. ',
        }),
    )
    .exactOptional(),
})

export type DescribeMappedResourceConfigurationOutput = z.infer<
  typeof DescribeMappedResourceConfigurationOutputSchema
>

export const MediaStorageConfigurationStatusSchema = z.enum(['ENABLED', 'DISABLED'])

export type MediaStorageConfigurationStatus = z.infer<typeof MediaStorageConfigurationStatusSchema>

export const MediaStorageConfigurationSchema = z
  .object({
    StreamARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the stream ' }),
      )
      .exactOptional(),
    Status: z.intersection(
      MediaStorageConfigurationStatusSchema,
      z.any().meta({ description: 'The status of the media storage configuration.' }),
    ),
  })
  .meta({
    description:
      'A structure that encapsulates, or contains, the media storage configuration properties.',
  })

export type MediaStorageConfiguration = z.infer<typeof MediaStorageConfigurationSchema>

export const DescribeMediaStorageConfigurationOutputSchema = z.object({
  MediaStorageConfiguration: z
    .intersection(
      MediaStorageConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A structure that encapsulates, or contains, the media storage configuration properties.',
        }),
    )
    .exactOptional(),
})

export type DescribeMediaStorageConfigurationOutput = z.infer<
  typeof DescribeMediaStorageConfigurationOutputSchema
>

export const NotificationDestinationConfigSchema = z
  .object({
    Uri: z.intersection(
      DestinationUriSchema,
      z
        .any()
        .meta({
          description:
            'The Uniform Resource Identifier (URI) that identifies where the images will be delivered.',
        }),
    ),
  })
  .meta({
    description:
      'The structure that contains the information required to deliver a notification to a customer.',
  })

export type NotificationDestinationConfig = z.infer<typeof NotificationDestinationConfigSchema>

export const NotificationConfigurationSchema = z
  .object({
    Status: z.intersection(
      ConfigurationStatusSchema,
      z
        .any()
        .meta({ description: 'Indicates if a notification configuration is enabled or disabled.' }),
    ),
    DestinationConfig: z.intersection(
      NotificationDestinationConfigSchema,
      z
        .any()
        .meta({
          description:
            'The destination information required to deliver a notification to a customer.',
        }),
    ),
  })
  .meta({
    description:
      'The structure that contains the notification information for the KVS images delivery. If this parameter is null, the configuration will be deleted from the stream.',
  })

export type NotificationConfiguration = z.infer<typeof NotificationConfigurationSchema>

export const DescribeNotificationConfigurationOutputSchema = z.object({
  NotificationConfiguration: z
    .intersection(
      NotificationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The structure that contains the information required for notifications. If the structure is null, the configuration will be deleted from the stream.',
        }),
    )
    .exactOptional(),
})

export type DescribeNotificationConfigurationOutput = z.infer<
  typeof DescribeNotificationConfigurationOutputSchema
>

export const ChannelNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(256)

export type ChannelName = z.infer<typeof ChannelNameSchema>

export const ChannelTypeSchema = z.enum(['SINGLE_MASTER', 'FULL_MESH'])

export type ChannelType = z.infer<typeof ChannelTypeSchema>

export const StatusSchema = z.enum(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING'])

export type Status = z.infer<typeof StatusSchema>

export const SingleMasterConfigurationSchema = z
  .object({
    MessageTtlSeconds: z
      .intersection(
        MessageTtlSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The period of time a signaling channel retains undelivered messages before they are discarded.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
  })

export type SingleMasterConfiguration = z.infer<typeof SingleMasterConfigurationSchema>

export const VersionSchema = z
  .string()
  .regex(/[a-zA-Z0-9]+/)
  .min(1)
  .max(64)

export type Version = z.infer<typeof VersionSchema>

export const ChannelInfoSchema = z
  .object({
    ChannelName: z
      .intersection(
        ChannelNameSchema,
        z.any().meta({ description: 'The name of the signaling channel.' }),
      )
      .exactOptional(),
    ChannelARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the signaling channel.' }),
      )
      .exactOptional(),
    ChannelType: z
      .intersection(
        ChannelTypeSchema,
        z.any().meta({ description: 'The type of the signaling channel.' }),
      )
      .exactOptional(),
    ChannelStatus: z
      .intersection(
        StatusSchema,
        z.any().meta({ description: 'Current status of the signaling channel.' }),
      )
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The time at which the signaling channel was created.' }),
      )
      .exactOptional(),
    SingleMasterConfiguration: z
      .intersection(
        SingleMasterConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        VersionSchema,
        z.any().meta({ description: 'The current version of the signaling channel.' }),
      )
      .exactOptional(),
  })
  .meta({
    description: "A structure that encapsulates a signaling channel's metadata and properties.",
  })

export type ChannelInfo = z.infer<typeof ChannelInfoSchema>

export const DescribeSignalingChannelOutputSchema = z.object({
  ChannelInfo: z
    .intersection(
      ChannelInfoSchema,
      z
        .any()
        .meta({
          description:
            "A structure that encapsulates the specified signaling channel's metadata and properties.",
        }),
    )
    .exactOptional(),
})

export type DescribeSignalingChannelOutput = z.infer<typeof DescribeSignalingChannelOutputSchema>

export const DeviceNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_.-]+/)
  .min(1)
  .max(128)

export type DeviceName = z.infer<typeof DeviceNameSchema>

export const MediaTypeSchema = z
  .string()
  .regex(/[\w\-\.\+]+\/[\w\-\.\+]+(,[\w\-\.\+]+\/[\w\-\.\+]+)*/)
  .min(1)
  .max(128)

export type MediaType = z.infer<typeof MediaTypeSchema>

export const KmsKeyIdSchema = z.string().regex(/.+/).min(1).max(2048)

export type KmsKeyId = z.infer<typeof KmsKeyIdSchema>

export const DataRetentionInHoursSchema = z.int().min(0)

export type DataRetentionInHours = z.infer<typeof DataRetentionInHoursSchema>

export const StreamInfoSchema = z
  .object({
    DeviceName: z
      .intersection(
        DeviceNameSchema,
        z.any().meta({ description: 'The name of the device that is associated with the stream.' }),
      )
      .exactOptional(),
    StreamName: z
      .intersection(StreamNameSchema, z.any().meta({ description: 'The name of the stream.' }))
      .exactOptional(),
    StreamARN: z
      .intersection(
        ResourceARNSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the stream.' }),
      )
      .exactOptional(),
    MediaType: z
      .intersection(
        MediaTypeSchema,
        z.any().meta({ description: 'The <code>MediaType</code> of the stream. ' }),
      )
      .exactOptional(),
    KmsKeyId: z
      .intersection(
        KmsKeyIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID of the Key Management Service (KMS) key that Kinesis Video Streams uses to encrypt data on the stream.',
          }),
      )
      .exactOptional(),
    Version: z
      .intersection(VersionSchema, z.any().meta({ description: 'The version of the stream.' }))
      .exactOptional(),
    Status: z
      .intersection(StatusSchema, z.any().meta({ description: 'The status of the stream.' }))
      .exactOptional(),
    CreationTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'A time stamp that indicates when the stream was created.' }),
      )
      .exactOptional(),
    DataRetentionInHours: z
      .intersection(
        DataRetentionInHoursSchema,
        z.any().meta({ description: 'How long the stream retains data, in hours.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An object describing a Kinesis video stream.' })

export type StreamInfo = z.infer<typeof StreamInfoSchema>

export const DescribeStreamOutputSchema = z.object({
  StreamInfo: z
    .intersection(
      StreamInfoSchema,
      z.any().meta({ description: 'An object that describes the stream.' }),
    )
    .exactOptional(),
})

export type DescribeStreamOutput = z.infer<typeof DescribeStreamOutputSchema>

export const DataEndpointSchema = z.string()

export type DataEndpoint = z.infer<typeof DataEndpointSchema>

export const GetDataEndpointOutputSchema = z.object({
  DataEndpoint: z
    .intersection(
      DataEndpointSchema,
      z
        .any()
        .meta({
          description:
            'The endpoint value. To read data from the stream or to write data to it, specify this endpoint in your application.',
        }),
    )
    .exactOptional(),
})

export type GetDataEndpointOutput = z.infer<typeof GetDataEndpointOutputSchema>

export const ChannelProtocolSchema = z.enum(['WSS', 'HTTPS', 'WEBRTC'])

export type ChannelProtocol = z.infer<typeof ChannelProtocolSchema>

export const ResourceEndpointSchema = z.string()

export type ResourceEndpoint = z.infer<typeof ResourceEndpointSchema>

export const ResourceEndpointListItemSchema = z
  .object({
    Protocol: z
      .intersection(
        ChannelProtocolSchema,
        z
          .any()
          .meta({
            description:
              'The protocol of the signaling channel returned by the <code>GetSignalingChannelEndpoint</code> API.',
          }),
      )
      .exactOptional(),
    ResourceEndpoint: z
      .intersection(
        ResourceEndpointSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint of the signaling channel returned by the <code>GetSignalingChannelEndpoint</code> API.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that describes the endpoint of the signaling channel returned by the <code>GetSignalingChannelEndpoint</code> API.',
  })

export type ResourceEndpointListItem = z.infer<typeof ResourceEndpointListItemSchema>

export const ResourceEndpointListSchema = z.array(ResourceEndpointListItemSchema)

export type ResourceEndpointList = z.infer<typeof ResourceEndpointListSchema>

export const GetSignalingChannelEndpointOutputSchema = z.object({
  ResourceEndpointList: z
    .intersection(
      ResourceEndpointListSchema,
      z.any().meta({ description: 'A list of endpoints for the specified signaling channel.' }),
    )
    .exactOptional(),
})

export type GetSignalingChannelEndpointOutput = z.infer<
  typeof GetSignalingChannelEndpointOutputSchema
>

export const ListOfProtocolsSchema = z.array(ChannelProtocolSchema).min(1).max(5)

export type ListOfProtocols = z.infer<typeof ListOfProtocolsSchema>

export const ChannelRoleSchema = z.enum(['MASTER', 'VIEWER'])

export type ChannelRole = z.infer<typeof ChannelRoleSchema>

export const ChannelInfoListSchema = z.array(ChannelInfoSchema)

export type ChannelInfoList = z.infer<typeof ChannelInfoListSchema>

export const ListSignalingChannelsOutputSchema = z.object({
  ChannelInfoList: z
    .intersection(
      ChannelInfoListSchema,
      z.any().meta({ description: 'An array of <code>ChannelInfo</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, the call returns this element with a token. To get the next batch of streams, use this token in your next request.',
        }),
    )
    .exactOptional(),
})

export type ListSignalingChannelsOutput = z.infer<typeof ListSignalingChannelsOutputSchema>

export const ComparisonOperatorSchema = z.literal('BEGINS_WITH')

export type ComparisonOperator = z.infer<typeof ComparisonOperatorSchema>

export const StreamInfoListSchema = z.array(StreamInfoSchema)

export type StreamInfoList = z.infer<typeof StreamInfoListSchema>

export const ListStreamsOutputSchema = z.object({
  StreamInfoList: z
    .intersection(
      StreamInfoListSchema,
      z.any().meta({ description: 'An array of <code>StreamInfo</code> objects.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the response is truncated, the call returns this element with a token. To get the next batch of streams, use this token in your next request. ',
        }),
    )
    .exactOptional(),
})

export type ListStreamsOutput = z.infer<typeof ListStreamsOutputSchema>

export const ResourceTagsSchema = z.record(z.string(), TagValueSchema)

export type ResourceTags = z.infer<typeof ResourceTagsSchema>

export const ListTagsForResourceOutputSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you specify this parameter and the result of a <code>ListTagsForResource</code> call is truncated, the response includes a token that you can use in the next request to fetch the next set of tags. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      ResourceTagsSchema,
      z
        .any()
        .meta({
          description:
            'A map of tag keys and values associated with the specified signaling channel.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForResourceOutput = z.infer<typeof ListTagsForResourceOutputSchema>

export const ListTagsForStreamOutputSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you specify this parameter and the result of a <code>ListTags</code> call is truncated, the response includes a token that you can use in the next request to fetch the next set of tags.',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      ResourceTagsSchema,
      z
        .any()
        .meta({
          description: 'A map of tag keys and values associated with the specified stream.',
        }),
    )
    .exactOptional(),
})

export type ListTagsForStreamOutput = z.infer<typeof ListTagsForStreamOutputSchema>

export const InvalidResourceFormatExceptionSchema = z.any()

export type InvalidResourceFormatException = z.infer<typeof InvalidResourceFormatExceptionSchema>

export const StartEdgeConfigurationUpdateOutputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the stream from which the edge configuration was updated.',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the stream.' }),
    )
    .exactOptional(),
  CreationTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The timestamp at which a stream’s edge configuration was first created.',
        }),
    )
    .exactOptional(),
  LastUpdatedTime: z
    .intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The timestamp at which a stream’s edge configuration was last updated.',
        }),
    )
    .exactOptional(),
  SyncStatus: z
    .intersection(
      SyncStatusSchema,
      z
        .any()
        .meta({
          description:
            " The current sync status of the stream's edge configuration. When you invoke this API, the sync status will be set to the <code>SYNCING</code> state. Use the <code>DescribeEdgeConfiguration</code> API to get the latest status of the edge configuration.",
        }),
    )
    .exactOptional(),
  FailedStatusDetails: z
    .intersection(
      FailedStatusDetailsSchema,
      z.any().meta({ description: 'A description of the generated failure status.' }),
    )
    .exactOptional(),
  EdgeConfig: z
    .intersection(
      EdgeConfigSchema,
      z
        .any()
        .meta({
          description:
            "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
        }),
    )
    .exactOptional(),
})

export type StartEdgeConfigurationUpdateOutput = z.infer<
  typeof StartEdgeConfigurationUpdateOutputSchema
>

export const NoDataRetentionExceptionSchema = z.any()

export type NoDataRetentionException = z.infer<typeof NoDataRetentionExceptionSchema>

export const TagResourceOutputSchema = z.object({})

export type TagResourceOutput = z.infer<typeof TagResourceOutputSchema>

export const TagStreamOutputSchema = z.object({})

export type TagStreamOutput = z.infer<typeof TagStreamOutputSchema>

export const UntagResourceOutputSchema = z.object({})

export type UntagResourceOutput = z.infer<typeof UntagResourceOutputSchema>

export const UntagStreamOutputSchema = z.object({})

export type UntagStreamOutput = z.infer<typeof UntagStreamOutputSchema>

export const UpdateDataRetentionOutputSchema = z.object({})

export type UpdateDataRetentionOutput = z.infer<typeof UpdateDataRetentionOutputSchema>

export const UpdateImageGenerationConfigurationOutputSchema = z.object({})

export type UpdateImageGenerationConfigurationOutput = z.infer<
  typeof UpdateImageGenerationConfigurationOutputSchema
>

export const UpdateMediaStorageConfigurationOutputSchema = z.object({})

export type UpdateMediaStorageConfigurationOutput = z.infer<
  typeof UpdateMediaStorageConfigurationOutputSchema
>

export const UpdateNotificationConfigurationOutputSchema = z.object({})

export type UpdateNotificationConfigurationOutput = z.infer<
  typeof UpdateNotificationConfigurationOutputSchema
>

export const UpdateSignalingChannelOutputSchema = z.object({})

export type UpdateSignalingChannelOutput = z.infer<typeof UpdateSignalingChannelOutputSchema>

export const UpdateStreamOutputSchema = z.object({})

export type UpdateStreamOutput = z.infer<typeof UpdateStreamOutputSchema>

export const APINameSchema = z.enum([
  'PUT_MEDIA',
  'GET_MEDIA',
  'LIST_FRAGMENTS',
  'GET_MEDIA_FOR_FRAGMENT_LIST',
  'GET_HLS_STREAMING_SESSION_URL',
  'GET_DASH_STREAMING_SESSION_URL',
  'GET_CLIP',
  'GET_IMAGES',
])

export type APIName = z.infer<typeof APINameSchema>

export const ChannelNameConditionSchema = z
  .object({
    ComparisonOperator: z
      .intersection(
        ComparisonOperatorSchema,
        z
          .any()
          .meta({
            description:
              'A comparison operator. Currently, you can only specify the <code>BEGINS_WITH</code> operator, which finds signaling channels whose names begin with a given prefix.',
          }),
      )
      .exactOptional(),
    ComparisonValue: z
      .intersection(ChannelNameSchema, z.any().meta({ description: 'A value to compare.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
  })

export type ChannelNameCondition = z.infer<typeof ChannelNameConditionSchema>

export const TagOnCreateListSchema = z.array(TagSchema).min(0).max(50)

export type TagOnCreateList = z.infer<typeof TagOnCreateListSchema>

export const CreateSignalingChannelInputSchema = z.object({
  ChannelName: z.intersection(
    ChannelNameSchema,
    z
      .any()
      .meta({
        description:
          'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
      }),
  ),
  ChannelType: z
    .intersection(
      ChannelTypeSchema,
      z
        .any()
        .meta({
          description:
            'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
        }),
    )
    .exactOptional(),
  SingleMasterConfiguration: z
    .intersection(
      SingleMasterConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A structure containing the configuration for the <code>SINGLE_MASTER</code> channel type. ',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      TagOnCreateListSchema,
      z
        .any()
        .meta({
          description:
            'A set of tags (key-value pairs) that you want to associate with this channel.',
        }),
    )
    .exactOptional(),
})

export type CreateSignalingChannelInput = z.infer<typeof CreateSignalingChannelInputSchema>

export const CreateStreamInputSchema = z.object({
  DeviceName: z
    .intersection(
      DeviceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the device that is writing to the stream. </p> <note> <p>In the current implementation, Kinesis Video Streams does not use this name.</p> </note>',
        }),
    )
    .exactOptional(),
  StreamName: z.intersection(
    StreamNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>A name for the stream that you are creating.</p> <p>The stream name is an identifier for the stream, and must be unique for each account and region.</p>',
      }),
  ),
  MediaType: z
    .intersection(
      MediaTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The media type of the stream. Consumers of the stream can use this information when processing the stream. For more information about media types, see <a href="http://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a>. If you choose to specify the <code>MediaType</code>, see <a href="https://tools.ietf.org/html/rfc6838#section-4.2">Naming Requirements</a> for guidelines.</p> <p>Example valid values include "video/h264" and "video/h264,audio/aac".</p> <p>This parameter is optional; the default value is <code>null</code> (or empty in JSON).</p>',
        }),
    )
    .exactOptional(),
  KmsKeyId: z
    .intersection(
      KmsKeyIdSchema,
      z
        .any()
        .meta({
          description:
            '<p>The ID of the Key Management Service (KMS) key that you want Kinesis Video Streams to use to encrypt stream data.</p> <p>If no key ID is specified, the default, Kinesis Video-managed key (<code>aws/kinesisvideo</code>) is used.</p> <p> For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">DescribeKey</a>. </p>',
        }),
    )
    .exactOptional(),
  DataRetentionInHours: z
    .intersection(
      DataRetentionInHoursSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of hours that you want to retain the data in the stream. Kinesis Video Streams retains the data in a data store that is associated with the stream.</p> <p>The default value is 0, indicating that the stream does not persist data.</p> <p>When the <code>DataRetentionInHours</code> value is 0, consumers can still consume the fragments that remain in the service host buffer, which has a retention time limit of 5 minutes and a retention memory limit of 200 MB. Fragments are removed from the buffer when either limit is reached.</p>',
        }),
    )
    .exactOptional(),
  Tags: z
    .intersection(
      ResourceTagsSchema,
      z
        .any()
        .meta({
          description:
            'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
        }),
    )
    .exactOptional(),
})

export type CreateStreamInput = z.infer<typeof CreateStreamInputSchema>

export const DataRetentionChangeInHoursSchema = z.int().min(1)

export type DataRetentionChangeInHours = z.infer<typeof DataRetentionChangeInHoursSchema>

export const DeleteSignalingChannelInputSchema = z.object({
  ChannelARN: z.intersection(
    ResourceARNSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel that you want to delete.',
      }),
  ),
  CurrentVersion: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            'The current version of the signaling channel that you want to delete. You can obtain the current version by invoking the <code>DescribeSignalingChannel</code> or <code>ListSignalingChannels</code> API operations.',
        }),
    )
    .exactOptional(),
})

export type DeleteSignalingChannelInput = z.infer<typeof DeleteSignalingChannelInputSchema>

export const DeleteStreamInputSchema = z.object({
  StreamARN: z.intersection(
    ResourceARNSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the stream that you want to delete. ',
      }),
  ),
  CurrentVersion: z
    .intersection(
      VersionSchema,
      z
        .any()
        .meta({
          description:
            '<p>Optional: The version of the stream that you want to delete. </p> <p>Specify the version as a safeguard to ensure that your are deleting the correct stream. To get the stream version, use the <code>DescribeStream</code> API.</p> <p>If not specified, only the <code>CreationTime</code> is checked before deleting the stream.</p>',
        }),
    )
    .exactOptional(),
})

export type DeleteStreamInput = z.infer<typeof DeleteStreamInputSchema>

export const DescribeEdgeConfigurationInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code>or the <code>StreamARN</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeEdgeConfigurationInput = z.infer<typeof DescribeEdgeConfigurationInputSchema>

export const DescribeImageGenerationConfigurationInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Kinesis video stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
    )
    .exactOptional(),
})

export type DescribeImageGenerationConfigurationInput = z.infer<
  typeof DescribeImageGenerationConfigurationInputSchema
>

export const MappedResourceConfigurationListLimitSchema = z.int().min(1).max(1)

export type MappedResourceConfigurationListLimit = z.infer<
  typeof MappedResourceConfigurationListLimitSchema
>

export const DescribeMappedResourceConfigurationInputSchema = z.object({
  StreamName: z
    .intersection(StreamNameSchema, z.any().meta({ description: 'The name of the stream.' }))
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the stream.' }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      MappedResourceConfigurationListLimitSchema,
      z.any().meta({ description: 'The maximum number of results to return in the response.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token to provide in your next request, to get another batch of results.',
        }),
    )
    .exactOptional(),
})

export type DescribeMappedResourceConfigurationInput = z.infer<
  typeof DescribeMappedResourceConfigurationInputSchema
>

export const DescribeMediaStorageConfigurationInputSchema = z.object({
  ChannelName: z
    .intersection(ChannelNameSchema, z.any().meta({ description: 'The name of the channel.' }))
    .exactOptional(),
  ChannelARN: z
    .intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the channel.' }),
    )
    .exactOptional(),
})

export type DescribeMediaStorageConfigurationInput = z.infer<
  typeof DescribeMediaStorageConfigurationInputSchema
>

export const DescribeNotificationConfigurationInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the stream from which to retrieve the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to retrieve the notification configuration. You must specify either the <code>StreamName</code> or the StreamARN.',
        }),
    )
    .exactOptional(),
})

export type DescribeNotificationConfigurationInput = z.infer<
  typeof DescribeNotificationConfigurationInputSchema
>

export const DescribeSignalingChannelInputSchema = z.object({
  ChannelName: z
    .intersection(
      ChannelNameSchema,
      z.any().meta({ description: 'The name of the signaling channel that you want to describe.' }),
    )
    .exactOptional(),
  ChannelARN: z
    .intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The ARN of the signaling channel that you want to describe.' }),
    )
    .exactOptional(),
})

export type DescribeSignalingChannelInput = z.infer<typeof DescribeSignalingChannelInputSchema>

export const DescribeStreamInputSchema = z.object({
  StreamName: z
    .intersection(StreamNameSchema, z.any().meta({ description: 'The name of the stream.' }))
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the stream.' }),
    )
    .exactOptional(),
})

export type DescribeStreamInput = z.infer<typeof DescribeStreamInputSchema>

export const FormatConfigKeySchema = z.literal('JPEGQuality')

export type FormatConfigKey = z.infer<typeof FormatConfigKeySchema>

export const GetDataEndpointInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamARN</code> in the request.',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamName</code> in the request. ',
        }),
    )
    .exactOptional(),
  APIName: z.intersection(
    APINameSchema,
    z.any().meta({ description: 'The name of the API action for which to get an endpoint.' }),
  ),
})

export type GetDataEndpointInput = z.infer<typeof GetDataEndpointInputSchema>

export const SingleMasterChannelEndpointConfigurationSchema = z
  .object({
    Protocols: z
      .intersection(
        ListOfProtocolsSchema,
        z
          .any()
          .meta({
            description:
              'This property is used to determine the nature of communication over this <code>SINGLE_MASTER</code> signaling channel. If <code>WSS</code> is specified, this API returns a websocket endpoint. If <code>HTTPS</code> is specified, this API returns an <code>HTTPS</code> endpoint.',
          }),
      )
      .exactOptional(),
    Role: z
      .intersection(
        ChannelRoleSchema,
        z
          .any()
          .meta({
            description:
              'This property is used to determine messaging permissions in this <code>SINGLE_MASTER</code> signaling channel. If <code>MASTER</code> is specified, this API returns an endpoint that a client can use to receive offers from and send answers to any of the viewers on this signaling channel. If <code>VIEWER</code> is specified, this API returns an endpoint that a client can use only to send offers to another <code>MASTER</code> client on this signaling channel. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that contains the endpoint configuration for the <code>SINGLE_MASTER</code> channel type. ',
  })

export type SingleMasterChannelEndpointConfiguration = z.infer<
  typeof SingleMasterChannelEndpointConfigurationSchema
>

export const GetSignalingChannelEndpointInputSchema = z.object({
  ChannelARN: z.intersection(
    ResourceARNSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the signalling channel for which you want to get an endpoint.',
      }),
  ),
  SingleMasterChannelEndpointConfiguration: z
    .intersection(
      SingleMasterChannelEndpointConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'A structure containing the endpoint configuration for the <code>SINGLE_MASTER</code> channel type.',
        }),
    )
    .exactOptional(),
})

export type GetSignalingChannelEndpointInput = z.infer<
  typeof GetSignalingChannelEndpointInputSchema
>

export const ListStreamsInputLimitSchema = z.int().min(1).max(10000)

export type ListStreamsInputLimit = z.infer<typeof ListStreamsInputLimitSchema>

export const ListSignalingChannelsInputSchema = z.object({
  MaxResults: z
    .intersection(
      ListStreamsInputLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of channels to return in the response. The default is 500.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you specify this parameter, when the result of a <code>ListSignalingChannels</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of channels, provide this token in your next request.',
        }),
    )
    .exactOptional(),
  ChannelNameCondition: z
    .intersection(
      ChannelNameConditionSchema,
      z
        .any()
        .meta({
          description: 'Optional: Returns only the channels that satisfy a specific condition.',
        }),
    )
    .exactOptional(),
})

export type ListSignalingChannelsInput = z.infer<typeof ListSignalingChannelsInputSchema>

export const StreamNameConditionSchema = z
  .object({
    ComparisonOperator: z
      .intersection(
        ComparisonOperatorSchema,
        z
          .any()
          .meta({
            description:
              'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
          }),
      )
      .exactOptional(),
    ComparisonValue: z
      .intersection(StreamNameSchema, z.any().meta({ description: 'A value to compare.' }))
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
  })

export type StreamNameCondition = z.infer<typeof StreamNameConditionSchema>

export const ListStreamsInputSchema = z.object({
  MaxResults: z
    .intersection(
      ListStreamsInputLimitSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of streams to return in the response. The default is 10,000.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you specify this parameter, when the result of a <code>ListStreams</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of streams, provide this token in your next request.',
        }),
    )
    .exactOptional(),
  StreamNameCondition: z
    .intersection(
      StreamNameConditionSchema,
      z
        .any()
        .meta({
          description:
            'Optional: Returns only streams that satisfy a specific condition. Currently, you can specify only the prefix of a stream name as a condition. ',
        }),
    )
    .exactOptional(),
})

export type ListStreamsInput = z.infer<typeof ListStreamsInputSchema>

export const ListTagsForResourceInputSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you specify this parameter and the result of a <code>ListTagsForResource</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags. ',
        }),
    )
    .exactOptional(),
  ResourceARN: z.intersection(
    ResourceARNSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel for which you want to list tags.',
      }),
  ),
})

export type ListTagsForResourceInput = z.infer<typeof ListTagsForResourceInputSchema>

export const ListTagsForStreamInputSchema = z.object({
  NextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If you specify this parameter and the result of a <code>ListTagsForStream</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags.',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the stream that you want to list tags for.',
        }),
    )
    .exactOptional(),
  StreamName: z
    .intersection(
      StreamNameSchema,
      z.any().meta({ description: 'The name of the stream that you want to list tags for.' }),
    )
    .exactOptional(),
})

export type ListTagsForStreamInput = z.infer<typeof ListTagsForStreamInputSchema>

export const StartEdgeConfigurationUpdateInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            ' The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
    )
    .exactOptional(),
  EdgeConfig: z.intersection(
    EdgeConfigSchema,
    z
      .any()
      .meta({
        description: 'The edge configuration details required to invoke the update process.',
      }),
  ),
})

export type StartEdgeConfigurationUpdateInput = z.infer<
  typeof StartEdgeConfigurationUpdateInputSchema
>

export const TagKeyListSchema = z.array(TagKeySchema).min(1).max(50)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const TagListSchema = z.array(TagSchema).min(1).max(50)

export type TagList = z.infer<typeof TagListSchema>

export const TagResourceInputSchema = z.object({
  ResourceARN: z.intersection(
    ResourceARNSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel to which you want to add tags.',
      }),
  ),
  Tags: z.intersection(
    TagListSchema,
    z
      .any()
      .meta({
        description:
          'A list of tags to associate with the specified signaling channel. Each tag is a key-value pair.',
      }),
  ),
})

export type TagResourceInput = z.infer<typeof TagResourceInputSchema>

export const TagStreamInputSchema = z.object({
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the resource that you want to add the tag or tags to.',
        }),
    )
    .exactOptional(),
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({ description: 'The name of the stream that you want to add the tag or tags to.' }),
    )
    .exactOptional(),
  Tags: z.intersection(
    ResourceTagsSchema,
    z
      .any()
      .meta({
        description:
          'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
      }),
  ),
})

export type TagStreamInput = z.infer<typeof TagStreamInputSchema>

export const UntagResourceInputSchema = z.object({
  ResourceARN: z.intersection(
    ResourceARNSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel from which you want to remove tags.',
      }),
  ),
  TagKeyList: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'A list of the keys of the tags that you want to remove.' }),
  ),
})

export type UntagResourceInput = z.infer<typeof UntagResourceInputSchema>

export const UntagStreamInputSchema = z.object({
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the stream that you want to remove tags from.',
        }),
    )
    .exactOptional(),
  StreamName: z
    .intersection(
      StreamNameSchema,
      z.any().meta({ description: 'The name of the stream that you want to remove tags from.' }),
    )
    .exactOptional(),
  TagKeyList: z.intersection(
    TagKeyListSchema,
    z.any().meta({ description: 'A list of the keys of the tags that you want to remove.' }),
  ),
})

export type UntagStreamInput = z.infer<typeof UntagStreamInputSchema>

export const UpdateDataRetentionOperationSchema = z.enum([
  'INCREASE_DATA_RETENTION',
  'DECREASE_DATA_RETENTION',
])

export type UpdateDataRetentionOperation = z.infer<typeof UpdateDataRetentionOperationSchema>

export const UpdateDataRetentionInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({ description: 'The name of the stream whose retention period you want to change.' }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the stream whose retention period you want to change.',
        }),
    )
    .exactOptional(),
  CurrentVersion: z.intersection(
    VersionSchema,
    z
      .any()
      .meta({
        description:
          'The version of the stream whose retention period you want to change. To get the version, call either the <code>DescribeStream</code> or the <code>ListStreams</code> API.',
      }),
  ),
  Operation: z.intersection(
    UpdateDataRetentionOperationSchema,
    z
      .any()
      .meta({
        description: 'Indicates whether you want to increase or decrease the retention period.',
      }),
  ),
  DataRetentionChangeInHours: z.intersection(
    DataRetentionChangeInHoursSchema,
    z
      .any()
      .meta({
        description:
          'The retention period, in hours. The value you specify replaces the current value. The maximum value for this parameter is 87600 (ten years).',
      }),
  ),
})

export type UpdateDataRetentionInput = z.infer<typeof UpdateDataRetentionInputSchema>

export const UpdateImageGenerationConfigurationInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the stream from which to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
    )
    .exactOptional(),
  ImageGenerationConfiguration: z
    .intersection(
      ImageGenerationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The structure that contains the information required for the KVS images delivery. If the structure is null, the configuration will be deleted from the stream.',
        }),
    )
    .exactOptional(),
})

export type UpdateImageGenerationConfigurationInput = z.infer<
  typeof UpdateImageGenerationConfigurationInputSchema
>

export const UpdateMediaStorageConfigurationInputSchema = z.object({
  ChannelARN: z.intersection(
    ResourceARNSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the channel.' }),
  ),
  MediaStorageConfiguration: z.intersection(
    MediaStorageConfigurationSchema,
    z
      .any()
      .meta({
        description:
          'A structure that encapsulates, or contains, the media storage configuration properties.',
      }),
  ),
})

export type UpdateMediaStorageConfigurationInput = z.infer<
  typeof UpdateMediaStorageConfigurationInputSchema
>

export const UpdateNotificationConfigurationInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the stream from which to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
        }),
    )
    .exactOptional(),
  NotificationConfiguration: z
    .intersection(
      NotificationConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The structure containing the information required for notifications. If the structure is null, the configuration will be deleted from the stream.',
        }),
    )
    .exactOptional(),
})

export type UpdateNotificationConfigurationInput = z.infer<
  typeof UpdateNotificationConfigurationInputSchema
>

export const UpdateSignalingChannelInputSchema = z.object({
  ChannelARN: z.intersection(
    ResourceARNSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel that you want to update.',
      }),
  ),
  CurrentVersion: z.intersection(
    VersionSchema,
    z
      .any()
      .meta({
        description: 'The current version of the signaling channel that you want to update.',
      }),
  ),
  SingleMasterConfiguration: z
    .intersection(
      SingleMasterConfigurationSchema,
      z
        .any()
        .meta({
          description:
            'The structure containing the configuration for the <code>SINGLE_MASTER</code> type of the signaling channel that you want to update. ',
        }),
    )
    .exactOptional(),
})

export type UpdateSignalingChannelInput = z.infer<typeof UpdateSignalingChannelInputSchema>

export const UpdateStreamInputSchema = z.object({
  StreamName: z
    .intersection(
      StreamNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the stream whose metadata you want to update.</p> <p>The stream name is an identifier for the stream, and must be unique for each account and region.</p>',
        }),
    )
    .exactOptional(),
  StreamARN: z
    .intersection(
      ResourceARNSchema,
      z.any().meta({ description: 'The ARN of the stream whose metadata you want to update.' }),
    )
    .exactOptional(),
  CurrentVersion: z.intersection(
    VersionSchema,
    z.any().meta({ description: 'The version of the stream whose metadata you want to update.' }),
  ),
  DeviceName: z
    .intersection(
      DeviceNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the device that is writing to the stream. </p> <note> <p> In the current implementation, Kinesis Video Streams does not use this name. </p> </note>',
        }),
    )
    .exactOptional(),
  MediaType: z
    .intersection(
      MediaTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The stream\'s media type. Use <code>MediaType</code> to specify the type of content that the stream contains to the consumers of the stream. For more information about media types, see <a href="http://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a>. If you choose to specify the <code>MediaType</code>, see <a href="https://tools.ietf.org/html/rfc6838#section-4.2">Naming Requirements</a>.</p> <p>To play video on the console, you must specify the correct video type. For example, if the video in the stream is H.264, specify <code>video/h264</code> as the <code>MediaType</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateStreamInput = z.infer<typeof UpdateStreamInputSchema>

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

export const postCreateSignalingChannelHandler = defineHandler({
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
    ChannelName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'A name for the signaling channel that you are creating. It must be unique for each Amazon Web Services account and Amazon Web Services Region.',
      }),
    ChannelType: z
      .enum(['SINGLE_MASTER', 'FULL_MESH'])
      .meta({
        description:
          'A type of the signaling channel that you are creating. Currently, <code>SINGLE_MASTER</code> is the only supported channel type. ',
      })
      .exactOptional(),
    SingleMasterConfiguration: z
      .object({
        MessageTtlSeconds: z
          .intersection(
            MessageTtlSecondsSchema,
            z
              .any()
              .meta({
                description:
                  'The period of time a signaling channel retains undelivered messages before they are discarded.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
      })
      .exactOptional(),
    Tags: z
      .array(TagSchema)
      .min(0)
      .max(50)
      .meta({
        description:
          'A set of tags (key-value pairs) that you want to associate with this channel.',
      })
      .exactOptional(),
  }),
  response: CreateSignalingChannelOutputSchema,
})

export const postCreateStreamHandler = defineHandler({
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
    DeviceName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(128)
      .meta({
        description:
          '<p>The name of the device that is writing to the stream. </p> <note> <p>In the current implementation, Kinesis Video Streams does not use this name.</p> </note>',
      })
      .exactOptional(),
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          '<p>A name for the stream that you are creating.</p> <p>The stream name is an identifier for the stream, and must be unique for each account and region.</p>',
      }),
    MediaType: z
      .string()
      .regex(/[\w\-\.\+]+\/[\w\-\.\+]+(,[\w\-\.\+]+\/[\w\-\.\+]+)*/)
      .min(1)
      .max(128)
      .meta({
        description:
          '<p>The media type of the stream. Consumers of the stream can use this information when processing the stream. For more information about media types, see <a href="http://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a>. If you choose to specify the <code>MediaType</code>, see <a href="https://tools.ietf.org/html/rfc6838#section-4.2">Naming Requirements</a> for guidelines.</p> <p>Example valid values include "video/h264" and "video/h264,audio/aac".</p> <p>This parameter is optional; the default value is <code>null</code> (or empty in JSON).</p>',
      })
      .exactOptional(),
    KmsKeyId: z
      .string()
      .regex(/.+/)
      .min(1)
      .max(2048)
      .meta({
        description:
          '<p>The ID of the Key Management Service (KMS) key that you want Kinesis Video Streams to use to encrypt stream data.</p> <p>If no key ID is specified, the default, Kinesis Video-managed key (<code>aws/kinesisvideo</code>) is used.</p> <p> For more information, see <a href="https://docs.aws.amazon.com/kms/latest/APIReference/API_DescribeKey.html#API_DescribeKey_RequestParameters">DescribeKey</a>. </p>',
      })
      .exactOptional(),
    DataRetentionInHours: z
      .int()
      .min(0)
      .meta({
        description:
          '<p>The number of hours that you want to retain the data in the stream. Kinesis Video Streams retains the data in a data store that is associated with the stream.</p> <p>The default value is 0, indicating that the stream does not persist data.</p> <p>When the <code>DataRetentionInHours</code> value is 0, consumers can still consume the fragments that remain in the service host buffer, which has a retention time limit of 5 minutes and a retention memory limit of 200 MB. Fragments are removed from the buffer when either limit is reached.</p>',
      })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
      })
      .exactOptional(),
  }),
  response: CreateStreamOutputSchema,
})

export const postDeleteSignalingChannelHandler = defineHandler({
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
    ChannelARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel that you want to delete.',
      }),
    CurrentVersion: z
      .string()
      .regex(/[a-zA-Z0-9]+/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The current version of the signaling channel that you want to delete. You can obtain the current version by invoking the <code>DescribeSignalingChannel</code> or <code>ListSignalingChannels</code> API operations.',
      })
      .exactOptional(),
  }),
  response: DeleteSignalingChannelOutputSchema,
})

export const postDeleteStreamHandler = defineHandler({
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
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description: 'The Amazon Resource Name (ARN) of the stream that you want to delete. ',
      }),
    CurrentVersion: z
      .string()
      .regex(/[a-zA-Z0-9]+/)
      .min(1)
      .max(64)
      .meta({
        description:
          '<p>Optional: The version of the stream that you want to delete. </p> <p>Specify the version as a safeguard to ensure that your are deleting the correct stream. To get the stream version, use the <code>DescribeStream</code> API.</p> <p>If not specified, only the <code>CreationTime</code> is checked before deleting the stream.</p>',
      })
      .exactOptional(),
  }),
  response: DeleteStreamOutputSchema,
})

export const postDescribeEdgeConfigurationHandler = defineHandler({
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code>or the <code>StreamARN</code>.',
      })
      .exactOptional(),
  }),
  response: DescribeEdgeConfigurationOutputSchema,
})

export const postDescribeImageGenerationConfigurationHandler = defineHandler({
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The name of the stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>. ',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Kinesis video stream from which to retrieve the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      })
      .exactOptional(),
  }),
  response: DescribeImageGenerationConfigurationOutputSchema,
})

export const postDescribeMappedResourceConfigurationHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({ description: 'The name of the stream.' })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({ description: 'The Amazon Resource Name (ARN) of the stream.' })
      .exactOptional(),
    MaxResults: z
      .int()
      .min(1)
      .max(1)
      .meta({ description: 'The maximum number of results to return in the response.' })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/[a-zA-Z0-9+\/=]*/)
      .min(0)
      .max(512)
      .meta({
        description: 'The token to provide in your next request, to get another batch of results.',
      })
      .exactOptional(),
  }),
  response: DescribeMappedResourceConfigurationOutputSchema,
})

export const postDescribeMediaStorageConfigurationHandler = defineHandler({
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
    ChannelName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({ description: 'The name of the channel.' })
      .exactOptional(),
    ChannelARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({ description: 'The Amazon Resource Name (ARN) of the channel.' })
      .exactOptional(),
  }),
  response: DescribeMediaStorageConfigurationOutputSchema,
})

export const postDescribeNotificationConfigurationHandler = defineHandler({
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The name of the stream from which to retrieve the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to retrieve the notification configuration. You must specify either the <code>StreamName</code> or the StreamARN.',
      })
      .exactOptional(),
  }),
  response: DescribeNotificationConfigurationOutputSchema,
})

export const postDescribeSignalingChannelHandler = defineHandler({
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
    ChannelName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({ description: 'The name of the signaling channel that you want to describe.' })
      .exactOptional(),
    ChannelARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({ description: 'The ARN of the signaling channel that you want to describe.' })
      .exactOptional(),
  }),
  response: DescribeSignalingChannelOutputSchema,
})

export const postDescribeStreamHandler = defineHandler({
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({ description: 'The name of the stream.' })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({ description: 'The Amazon Resource Name (ARN) of the stream.' })
      .exactOptional(),
  }),
  response: DescribeStreamOutputSchema,
})

export const postGetDataEndpointHandler = defineHandler({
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The name of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamARN</code> in the request.',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the stream that you want to get the endpoint for. You must specify either this parameter or a <code>StreamName</code> in the request. ',
      })
      .exactOptional(),
    APIName: z
      .enum([
        'PUT_MEDIA',
        'GET_MEDIA',
        'LIST_FRAGMENTS',
        'GET_MEDIA_FOR_FRAGMENT_LIST',
        'GET_HLS_STREAMING_SESSION_URL',
        'GET_DASH_STREAMING_SESSION_URL',
        'GET_CLIP',
        'GET_IMAGES',
      ])
      .meta({ description: 'The name of the API action for which to get an endpoint.' }),
  }),
  response: GetDataEndpointOutputSchema,
})

export const postGetSignalingChannelEndpointHandler = defineHandler({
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
    ChannelARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the signalling channel for which you want to get an endpoint.',
      }),
    SingleMasterChannelEndpointConfiguration: z
      .object({
        Protocols: z
          .intersection(
            ListOfProtocolsSchema,
            z
              .any()
              .meta({
                description:
                  'This property is used to determine the nature of communication over this <code>SINGLE_MASTER</code> signaling channel. If <code>WSS</code> is specified, this API returns a websocket endpoint. If <code>HTTPS</code> is specified, this API returns an <code>HTTPS</code> endpoint.',
              }),
          )
          .exactOptional(),
        Role: z
          .intersection(
            ChannelRoleSchema,
            z
              .any()
              .meta({
                description:
                  'This property is used to determine messaging permissions in this <code>SINGLE_MASTER</code> signaling channel. If <code>MASTER</code> is specified, this API returns an endpoint that a client can use to receive offers from and send answers to any of the viewers on this signaling channel. If <code>VIEWER</code> is specified, this API returns an endpoint that a client can use only to send offers to another <code>MASTER</code> client on this signaling channel. ',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'An object that contains the endpoint configuration for the <code>SINGLE_MASTER</code> channel type. ',
      })
      .exactOptional(),
  }),
  response: GetSignalingChannelEndpointOutputSchema,
})

export const postListSignalingChannelsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
    MaxResults: z
      .int()
      .min(1)
      .max(10000)
      .meta({
        description:
          'The maximum number of channels to return in the response. The default is 500.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/[a-zA-Z0-9+\/=]*/)
      .min(0)
      .max(512)
      .meta({
        description:
          'If you specify this parameter, when the result of a <code>ListSignalingChannels</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of channels, provide this token in your next request.',
      })
      .exactOptional(),
    ChannelNameCondition: z
      .object({
        ComparisonOperator: z
          .intersection(
            ComparisonOperatorSchema,
            z
              .any()
              .meta({
                description:
                  'A comparison operator. Currently, you can only specify the <code>BEGINS_WITH</code> operator, which finds signaling channels whose names begin with a given prefix.',
              }),
          )
          .exactOptional(),
        ComparisonValue: z
          .intersection(ChannelNameSchema, z.any().meta({ description: 'A value to compare.' }))
          .exactOptional(),
      })
      .meta({
        description:
          'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
      })
      .exactOptional(),
  }),
  response: ListSignalingChannelsOutputSchema,
})

export const postListStreamsHandler = defineHandler({
  query: z.object({
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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
    MaxResults: z
      .int()
      .min(1)
      .max(10000)
      .meta({
        description:
          'The maximum number of streams to return in the response. The default is 10,000.',
      })
      .exactOptional(),
    NextToken: z
      .string()
      .regex(/[a-zA-Z0-9+\/=]*/)
      .min(0)
      .max(512)
      .meta({
        description:
          'If you specify this parameter, when the result of a <code>ListStreams</code> operation is truncated, the call returns the <code>NextToken</code> in the response. To get another batch of streams, provide this token in your next request.',
      })
      .exactOptional(),
    StreamNameCondition: z
      .object({
        ComparisonOperator: z
          .intersection(
            ComparisonOperatorSchema,
            z
              .any()
              .meta({
                description:
                  'A comparison operator. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix.',
              }),
          )
          .exactOptional(),
        ComparisonValue: z
          .intersection(StreamNameSchema, z.any().meta({ description: 'A value to compare.' }))
          .exactOptional(),
      })
      .meta({
        description:
          'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
      })
      .exactOptional(),
  }),
  response: ListStreamsOutputSchema,
})

export const postListTagsForResourceHandler = defineHandler({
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
    NextToken: z
      .string()
      .regex(/[a-zA-Z0-9+\/=]*/)
      .min(0)
      .max(512)
      .meta({
        description:
          'If you specify this parameter and the result of a <code>ListTagsForResource</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags. ',
      })
      .exactOptional(),
    ResourceARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel for which you want to list tags.',
      }),
  }),
  response: ListTagsForResourceOutputSchema,
})

export const postListTagsForStreamHandler = defineHandler({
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
    NextToken: z
      .string()
      .regex(/[a-zA-Z0-9+\/=]*/)
      .min(0)
      .max(512)
      .meta({
        description:
          'If you specify this parameter and the result of a <code>ListTagsForStream</code> call is truncated, the response includes a token that you can use in the next request to fetch the next batch of tags.',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description: 'The Amazon Resource Name (ARN) of the stream that you want to list tags for.',
      })
      .exactOptional(),
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({ description: 'The name of the stream that you want to list tags for.' })
      .exactOptional(),
  }),
  response: ListTagsForStreamOutputSchema,
})

export const postStartEdgeConfigurationUpdateHandler = defineHandler({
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The name of the stream whose edge configuration you want to update. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          ' The Amazon Resource Name (ARN) of the stream. Specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      })
      .exactOptional(),
    EdgeConfig: z
      .object({
        HubDeviceArn: z
          .intersection(
            HubDeviceArnSchema,
            z
              .any()
              .meta({
                description: 'The "<b>Internet of Things (IoT) Thing</b>" Arn of the stream.',
              }),
          )
          .exactOptional(),
        RecorderConfig: z
          .intersection(
            RecorderConfigSchema,
            z
              .any()
              .meta({
                description:
                  'The recorder configuration consists of the local <code>MediaSourceConfig</code> details, that are used as credentials to access the local media files streamed on the camera. ',
              }),
          )
          .exactOptional(),
        UploaderConfig: z
          .intersection(
            UploaderConfigSchema,
            z
              .any()
              .meta({
                description:
                  'The uploader configuration contains the <code>ScheduleExpression</code> details that are used to schedule upload jobs for the recorded media files from the Edge Agent to a Kinesis Video Stream.',
              }),
          )
          .exactOptional(),
        DeletionConfig: z
          .intersection(
            DeletionConfigSchema,
            z
              .any()
              .meta({
                description:
                  'The deletion configuration is made up of the retention time (<code>EdgeRetentionInHours</code>) and local size configuration (<code>LocalSizeConfig</code>) details that are used to make the deletion.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
      }),
  }),
  response: StartEdgeConfigurationUpdateOutputSchema,
})

export const postTagResourceHandler = defineHandler({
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
    ResourceARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel to which you want to add tags.',
      }),
    Tags: z
      .array(TagSchema)
      .min(1)
      .max(50)
      .meta({
        description:
          'A list of tags to associate with the specified signaling channel. Each tag is a key-value pair.',
      }),
  }),
  response: TagResourceOutputSchema,
})

export const postTagStreamHandler = defineHandler({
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
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the resource that you want to add the tag or tags to.',
      })
      .exactOptional(),
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({ description: 'The name of the stream that you want to add the tag or tags to.' })
      .exactOptional(),
    Tags: z
      .record(z.string(), TagValueSchema)
      .meta({
        description:
          'A list of tags to associate with the specified stream. Each tag is a key-value pair (the value is optional).',
      }),
  }),
  response: TagStreamOutputSchema,
})

export const postUntagResourceHandler = defineHandler({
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
    ResourceARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel from which you want to remove tags.',
      }),
    TagKeyList: z
      .array(TagKeySchema)
      .min(1)
      .max(50)
      .meta({ description: 'A list of the keys of the tags that you want to remove.' }),
  }),
  response: UntagResourceOutputSchema,
})

export const postUntagStreamHandler = defineHandler({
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
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the stream that you want to remove tags from.',
      })
      .exactOptional(),
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({ description: 'The name of the stream that you want to remove tags from.' })
      .exactOptional(),
    TagKeyList: z
      .array(TagKeySchema)
      .min(1)
      .max(50)
      .meta({ description: 'A list of the keys of the tags that you want to remove.' }),
  }),
  response: UntagStreamOutputSchema,
})

export const postUpdateDataRetentionHandler = defineHandler({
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({ description: 'The name of the stream whose retention period you want to change.' })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the stream whose retention period you want to change.',
      })
      .exactOptional(),
    CurrentVersion: z
      .string()
      .regex(/[a-zA-Z0-9]+/)
      .min(1)
      .max(64)
      .meta({
        description:
          'The version of the stream whose retention period you want to change. To get the version, call either the <code>DescribeStream</code> or the <code>ListStreams</code> API.',
      }),
    Operation: z
      .enum(['INCREASE_DATA_RETENTION', 'DECREASE_DATA_RETENTION'])
      .meta({
        description: 'Indicates whether you want to increase or decrease the retention period.',
      }),
    DataRetentionChangeInHours: z
      .int()
      .min(1)
      .meta({
        description:
          'The retention period, in hours. The value you specify replaces the current value. The maximum value for this parameter is 87600 (ten years).',
      }),
  }),
  response: UpdateDataRetentionOutputSchema,
})

export const postUpdateImageGenerationConfigurationHandler = defineHandler({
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The name of the stream from which to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the image generation configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      })
      .exactOptional(),
    ImageGenerationConfiguration: z
      .object({
        Status: z
          .intersection(
            ConfigurationStatusSchema,
            z
              .any()
              .meta({
                description:
                  'Indicates whether the <code>ContinuousImageGenerationConfigurations</code> API is enabled or disabled.',
              }),
          )
          .exactOptional(),
        ImageSelectorType: z
          .intersection(
            ImageSelectorTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The origin of the Server or Producer timestamps to use to generate the images.',
              }),
          )
          .exactOptional(),
        DestinationConfig: z
          .intersection(
            ImageGenerationDestinationConfigSchema,
            z
              .any()
              .meta({
                description:
                  'The structure that contains the information required to deliver images to a customer.',
              }),
          )
          .exactOptional(),
        SamplingInterval: z
          .intersection(
            SamplingIntervalSchema,
            z
              .any()
              .meta({
                description:
                  'The time interval in milliseconds (ms) at which the images need to be generated from the stream. The minimum value that can be provided is 33 ms, because a camera that generates content at 30 FPS would create a frame every 33.3 ms. If the timestamp range is less than the sampling interval, the Image from the <code>StartTimestamp</code> will be returned if available. ',
              }),
          )
          .exactOptional(),
        Format: z
          .intersection(FormatSchema, z.any().meta({ description: 'The accepted image format.' }))
          .exactOptional(),
        FormatConfig: z
          .intersection(
            FormatConfigSchema,
            z
              .any()
              .meta({
                description:
                  'The list of a key-value pair structure that contains extra parameters that can be applied when the image is generated. The <code>FormatConfig</code> key is the <code>JPEGQuality</code>, which indicates the JPEG quality key to be used to generate the image. The <code>FormatConfig</code> value accepts ints from 1 to 100. If the value is 1, the image will be generated with less quality and the best compression. If the value is 100, the image will be generated with the best quality and less compression. If no value is provided, the default value of the <code>JPEGQuality</code> key will be set to 80.',
              }),
          )
          .exactOptional(),
        WidthPixels: z
          .intersection(
            WidthPixelsSchema,
            z
              .any()
              .meta({
                description:
                  'The width of the output image that is used in conjunction with the <code>HeightPixels</code> parameter. When both <code>WidthPixels</code> and <code>HeightPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>WidthPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>HeightPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
              }),
          )
          .exactOptional(),
        HeightPixels: z
          .intersection(
            HeightPixelsSchema,
            z
              .any()
              .meta({
                description:
                  'The height of the output image that is used in conjunction with the <code>WidthPixels</code> parameter. When both <code>HeightPixels</code> and <code>WidthPixels</code> parameters are provided, the image will be stretched to fit the specified aspect ratio. If only the <code>HeightPixels</code> parameter is provided, its original aspect ratio will be used to calculate the <code>WidthPixels</code> ratio. If neither parameter is provided, the original image size will be returned.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The structure that contains the information required for the KVS images delivery. If null, the configuration will be deleted from the stream.',
      })
      .exactOptional(),
  }),
  response: UpdateImageGenerationConfigurationOutputSchema,
})

export const postUpdateMediaStorageConfigurationHandler = defineHandler({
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
    ChannelARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({ description: 'The Amazon Resource Name (ARN) of the channel.' }),
    MediaStorageConfiguration: z
      .object({
        StreamARN: z
          .intersection(
            ResourceARNSchema,
            z.any().meta({ description: 'The Amazon Resource Name (ARN) of the stream ' }),
          )
          .exactOptional(),
        Status: z
          .intersection(
            MediaStorageConfigurationStatusSchema,
            z.any().meta({ description: 'The status of the media storage configuration.' }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A structure that encapsulates, or contains, the media storage configuration properties.',
      }),
  }),
  response: UpdateMediaStorageConfigurationOutputSchema,
})

export const postUpdateNotificationConfigurationHandler = defineHandler({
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          'The name of the stream from which to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Kinesis video stream from where you want to update the notification configuration. You must specify either the <code>StreamName</code> or the <code>StreamARN</code>.',
      })
      .exactOptional(),
    NotificationConfiguration: z
      .object({
        Status: z
          .intersection(
            ConfigurationStatusSchema,
            z
              .any()
              .meta({
                description: 'Indicates if a notification configuration is enabled or disabled.',
              }),
          )
          .exactOptional(),
        DestinationConfig: z
          .intersection(
            NotificationDestinationConfigSchema,
            z
              .any()
              .meta({
                description:
                  'The destination information required to deliver a notification to a customer.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'The structure that contains the notification information for the KVS images delivery. If this parameter is null, the configuration will be deleted from the stream.',
      })
      .exactOptional(),
  }),
  response: UpdateNotificationConfigurationOutputSchema,
})

export const postUpdateSignalingChannelHandler = defineHandler({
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
    ChannelARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the signaling channel that you want to update.',
      }),
    CurrentVersion: z
      .string()
      .regex(/[a-zA-Z0-9]+/)
      .min(1)
      .max(64)
      .meta({
        description: 'The current version of the signaling channel that you want to update.',
      }),
    SingleMasterConfiguration: z
      .object({
        MessageTtlSeconds: z
          .intersection(
            MessageTtlSecondsSchema,
            z
              .any()
              .meta({
                description:
                  'The period of time a signaling channel retains undelivered messages before they are discarded.',
              }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
      })
      .exactOptional(),
  }),
  response: UpdateSignalingChannelOutputSchema,
})

export const postUpdateStreamHandler = defineHandler({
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
    StreamName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(256)
      .meta({
        description:
          '<p>The name of the stream whose metadata you want to update.</p> <p>The stream name is an identifier for the stream, and must be unique for each account and region.</p>',
      })
      .exactOptional(),
    StreamARN: z
      .string()
      .regex(/arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/)
      .min(1)
      .max(1024)
      .meta({ description: 'The ARN of the stream whose metadata you want to update.' })
      .exactOptional(),
    CurrentVersion: z
      .string()
      .regex(/[a-zA-Z0-9]+/)
      .min(1)
      .max(64)
      .meta({ description: 'The version of the stream whose metadata you want to update.' }),
    DeviceName: z
      .string()
      .regex(/[a-zA-Z0-9_.-]+/)
      .min(1)
      .max(128)
      .meta({
        description:
          '<p>The name of the device that is writing to the stream. </p> <note> <p> In the current implementation, Kinesis Video Streams does not use this name. </p> </note>',
      })
      .exactOptional(),
    MediaType: z
      .string()
      .regex(/[\w\-\.\+]+\/[\w\-\.\+]+(,[\w\-\.\+]+\/[\w\-\.\+]+)*/)
      .min(1)
      .max(128)
      .meta({
        description:
          '<p>The stream\'s media type. Use <code>MediaType</code> to specify the type of content that the stream contains to the consumers of the stream. For more information about media types, see <a href="http://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a>. If you choose to specify the <code>MediaType</code>, see <a href="https://tools.ietf.org/html/rfc6838#section-4.2">Naming Requirements</a>.</p> <p>To play video on the console, you must specify the correct video type. For example, if the video in the stream is H.264, specify <code>video/h264</code> as the <code>MediaType</code>.</p>',
      })
      .exactOptional(),
  }),
  response: UpdateStreamOutputSchema,
})
