import { t } from 'elysia'

export const ResourceARNSchema = t.String({
  pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
  minLength: 1,
  maxLength: 1024,
})

export const CreateSignalingChannelOutputSchema = t.Object({
  ChannelARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
})

export const MessageTtlSecondsSchema = t.Integer({ minimum: 5, maximum: 120 })

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
})

export const TagValueSchema = t.String({
  pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  { description: 'A key and value pair that is associated with the specified signaling channel.' },
)

export const InvalidArgumentExceptionSchema = t.Unknown()

export const ClientLimitExceededExceptionSchema = t.Unknown()

export const AccountChannelLimitExceededExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const TagsPerResourceExceededLimitExceptionSchema = t.Unknown()

export const CreateStreamOutputSchema = t.Object({
  StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
})

export const AccountStreamLimitExceededExceptionSchema = t.Unknown()

export const DeviceStreamLimitExceededExceptionSchema = t.Unknown()

export const InvalidDeviceExceptionSchema = t.Unknown()

export const DeleteSignalingChannelOutputSchema = t.Object({})

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const VersionMismatchExceptionSchema = t.Unknown()

export const DeleteStreamOutputSchema = t.Object({})

export const NotAuthorizedExceptionSchema = t.Unknown()

export const StreamNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export const TimestampSchema = t.Date()

export const SyncStatusSchema = t.UnionEnum(
  ['SYNCING', 'ACKNOWLEDGED', 'IN_SYNC', 'SYNC_FAILED', 'DELETING', 'DELETE_FAILED'],
  { default: undefined },
)

export const FailedStatusDetailsSchema = t.String()

export const HubDeviceArnSchema = t.String({
  pattern: 'arn:[a-z\\d-]+:iot:[a-z0-9-]+:[0-9]+:thing/[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 1024,
})

export const MediaUriSecretArnSchema = t.String({
  pattern: 'arn:[a-z\\d-]+:secretsmanager:[a-z0-9-]+:[0-9]+:secret:[a-zA-Z0-9_.-]+',
  minLength: 20,
  maxLength: 2048,
})

export const MediaUriTypeSchema = t.UnionEnum(['RTSP_URI', 'FILE_URI'], { default: undefined })

export const MediaSourceConfigSchema = t.Object(
  {
    MediaUriSecretArn: t.Intersect([MediaUriSecretArnSchema, t.Unknown()]),
    MediaUriType: t.Intersect([MediaUriTypeSchema, t.Unknown()]),
  },
  {
    description:
      'The configuration details that consist of the credentials required (<code>MediaUriSecretArn</code> and <code>MediaUriType</code>) to access the media files that are streamed to the camera.',
  },
)

export const ScheduleExpressionSchema = t.String({
  pattern: '[^\\n]{11,100}',
  minLength: 11,
  maxLength: 100,
})

export const DurationInSecondsSchema = t.Integer({ minimum: 60, maximum: 3600 })

export const ScheduleConfigSchema = t.Object(
  {
    ScheduleExpression: t.Intersect([ScheduleExpressionSchema, t.Unknown()]),
    DurationInSeconds: t.Intersect([DurationInSecondsSchema, t.Unknown()]),
  },
  {
    description:
      '<p>This API enables you to specify the duration that the camera, or local media file, should record onto the Edge Agent. The <code>ScheduleConfig</code> consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutes</code> attributes. </p> <p>If the <code>ScheduleExpression</code> is not provided, then the Edge Agent will always be set to recording mode.</p>',
  },
)

export const RecorderConfigSchema = t.Object(
  {
    MediaSourceConfig: t.Intersect([MediaSourceConfigSchema, t.Unknown()]),
    ScheduleConfig: t.Optional(t.Intersect([ScheduleConfigSchema, t.Unknown()])),
  },
  {
    description:
      'The recorder configuration consists of the local <code>MediaSourceConfig</code> details that are used as credentials to accesss the local media files streamed on the camera. ',
  },
)

export const UploaderConfigSchema = t.Object(
  { ScheduleConfig: t.Intersect([ScheduleConfigSchema, t.Unknown()]) },
  {
    description:
      'The configuration that consists of the <code>ScheduleExpression</code> and the <code>DurationInMinutesdetails</code>, that specify the scheduling to record from a camera, or local media file, onto the Edge Agent. If the <code>ScheduleExpression</code> is not provided, then the Edge Agent will always be in upload mode. ',
  },
)

export const EdgeRetentionInHoursSchema = t.Integer({ minimum: 1, maximum: 720 })

export const MaxLocalMediaSizeInMBSchema = t.Integer({ minimum: 64, maximum: 2000000 })

export const StrategyOnFullSizeSchema = t.UnionEnum(['DELETE_OLDEST_MEDIA', 'DENY_NEW_MEDIA'], {
  default: undefined,
})

export const LocalSizeConfigSchema = t.Object(
  {
    MaxLocalMediaSizeInMB: t.Optional(t.Intersect([MaxLocalMediaSizeInMBSchema, t.Unknown()])),
    StrategyOnFullSize: t.Optional(t.Intersect([StrategyOnFullSizeSchema, t.Unknown()])),
  },
  {
    description:
      "The configuration details that include the maximum size of the media (<code>MaxLocalMediaSizeInMB</code>) that you want to store for a stream on the Edge Agent, as well as the strategy that should be used (<code>StrategyOnFullSize</code>) when a stream's maximum size has been reached.",
  },
)

export const DeleteAfterUploadSchema = t.Boolean()

export const DeletionConfigSchema = t.Object(
  {
    EdgeRetentionInHours: t.Optional(t.Intersect([EdgeRetentionInHoursSchema, t.Unknown()])),
    LocalSizeConfig: t.Optional(t.Intersect([LocalSizeConfigSchema, t.Unknown()])),
    DeleteAfterUpload: t.Optional(t.Intersect([DeleteAfterUploadSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration details required to delete the connection of the stream from the Edge Agent.',
  },
)

export const EdgeConfigSchema = t.Object(
  {
    HubDeviceArn: t.Intersect([HubDeviceArnSchema, t.Unknown()]),
    RecorderConfig: t.Intersect([RecorderConfigSchema, t.Unknown()]),
    UploaderConfig: t.Optional(t.Intersect([UploaderConfigSchema, t.Unknown()])),
    DeletionConfig: t.Optional(t.Intersect([DeletionConfigSchema, t.Unknown()])),
  },
  {
    description:
      "A description of the stream's edge configuration that will be used to sync with the Edge Agent IoT Greengrass component. The Edge Agent component will run on an IoT Hub Device setup at your premise.",
  },
)

export const DescribeEdgeConfigurationOutputSchema = t.Object({
  StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
  StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  SyncStatus: t.Optional(t.Intersect([SyncStatusSchema, t.Unknown()])),
  FailedStatusDetails: t.Optional(t.Intersect([FailedStatusDetailsSchema, t.Unknown()])),
  EdgeConfig: t.Optional(t.Intersect([EdgeConfigSchema, t.Unknown()])),
})

export const StreamEdgeConfigurationNotFoundExceptionSchema = t.Unknown()

export const ConfigurationStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const ImageSelectorTypeSchema = t.UnionEnum(['SERVER_TIMESTAMP', 'PRODUCER_TIMESTAMP'], {
  default: undefined,
})

export const DestinationUriSchema = t.String({
  pattern: '^[a-zA-Z_0-9]+:(//)?([^/]+)/?([^*]*)$',
  minLength: 1,
  maxLength: 255,
})

export const DestinationRegionSchema = t.String({
  pattern: '^[a-z]+(-[a-z]+)?-[a-z]+-[0-9]$',
  minLength: 9,
  maxLength: 14,
})

export const ImageGenerationDestinationConfigSchema = t.Object(
  {
    Uri: t.Intersect([DestinationUriSchema, t.Unknown()]),
    DestinationRegion: t.Intersect([DestinationRegionSchema, t.Unknown()]),
  },
  {
    description:
      'The structure that contains the information required to deliver images to a customer.',
  },
)

export const SamplingIntervalSchema = t.Integer({ minimum: 3000, maximum: 20000 })

export const FormatSchema = t.UnionEnum(['JPEG', 'PNG'], { default: undefined })

export const FormatConfigValueSchema = t.String({
  pattern: '^[a-zA-Z_0-9]+',
  minLength: 0,
  maxLength: 256,
})

export const FormatConfigSchema = t.Record(t.String(), FormatConfigValueSchema, {
  minProperties: 1,
  maxProperties: 1,
})

export const WidthPixelsSchema = t.Integer({ minimum: 1, maximum: 3840 })

export const HeightPixelsSchema = t.Integer({ minimum: 1, maximum: 2160 })

export const ImageGenerationConfigurationSchema = t.Object(
  {
    Status: t.Intersect([ConfigurationStatusSchema, t.Unknown()]),
    ImageSelectorType: t.Intersect([ImageSelectorTypeSchema, t.Unknown()]),
    DestinationConfig: t.Intersect([ImageGenerationDestinationConfigSchema, t.Unknown()]),
    SamplingInterval: t.Intersect([SamplingIntervalSchema, t.Unknown()]),
    Format: t.Intersect([FormatSchema, t.Unknown()]),
    FormatConfig: t.Optional(t.Intersect([FormatConfigSchema, t.Unknown()])),
    WidthPixels: t.Optional(t.Intersect([WidthPixelsSchema, t.Unknown()])),
    HeightPixels: t.Optional(t.Intersect([HeightPixelsSchema, t.Unknown()])),
  },
  {
    description:
      'The structure that contains the information required for the KVS images delivery. If null, the configuration will be deleted from the stream.',
  },
)

export const DescribeImageGenerationConfigurationOutputSchema = t.Object({
  ImageGenerationConfiguration: t.Optional(
    t.Intersect([ImageGenerationConfigurationSchema, t.Unknown()]),
  ),
})

export const TypeSchema = t.String()

export const MappedResourceConfigurationListItemSchema = t.Object(
  {
    Type: t.Optional(t.Intersect([TypeSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  },
  {
    description:
      'A structure that encapsulates, or contains, the media storage configuration properties.',
  },
)

export const MappedResourceConfigurationListSchema = t.Array(
  MappedResourceConfigurationListItemSchema,
  { minItems: 0, maxItems: 1 },
)

export const NextTokenSchema = t.String({
  pattern: '[a-zA-Z0-9+/=]*',
  minLength: 0,
  maxLength: 512,
})

export const DescribeMappedResourceConfigurationOutputSchema = t.Object({
  MappedResourceConfigurationList: t.Optional(
    t.Intersect([MappedResourceConfigurationListSchema, t.Unknown()]),
  ),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const MediaStorageConfigurationStatusSchema = t.UnionEnum(['ENABLED', 'DISABLED'], {
  default: undefined,
})

export const MediaStorageConfigurationSchema = t.Object(
  {
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    Status: t.Intersect([MediaStorageConfigurationStatusSchema, t.Unknown()]),
  },
  {
    description:
      'A structure that encapsulates, or contains, the media storage configuration properties.',
  },
)

export const DescribeMediaStorageConfigurationOutputSchema = t.Object({
  MediaStorageConfiguration: t.Optional(
    t.Intersect([MediaStorageConfigurationSchema, t.Unknown()]),
  ),
})

export const NotificationDestinationConfigSchema = t.Object(
  { Uri: t.Intersect([DestinationUriSchema, t.Unknown()]) },
  {
    description:
      'The structure that contains the information required to deliver a notification to a customer.',
  },
)

export const NotificationConfigurationSchema = t.Object(
  {
    Status: t.Intersect([ConfigurationStatusSchema, t.Unknown()]),
    DestinationConfig: t.Intersect([NotificationDestinationConfigSchema, t.Unknown()]),
  },
  {
    description:
      'The structure that contains the notification information for the KVS images delivery. If this parameter is null, the configuration will be deleted from the stream.',
  },
)

export const DescribeNotificationConfigurationOutputSchema = t.Object({
  NotificationConfiguration: t.Optional(
    t.Intersect([NotificationConfigurationSchema, t.Unknown()]),
  ),
})

export const ChannelNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 256,
})

export const ChannelTypeSchema = t.UnionEnum(['SINGLE_MASTER', 'FULL_MESH'], { default: undefined })

export const StatusSchema = t.UnionEnum(['CREATING', 'ACTIVE', 'UPDATING', 'DELETING'], {
  default: undefined,
})

export const SingleMasterConfigurationSchema = t.Object(
  { MessageTtlSeconds: t.Optional(t.Intersect([MessageTtlSecondsSchema, t.Unknown()])) },
  {
    description:
      'A structure that contains the configuration for the <code>SINGLE_MASTER</code> channel type.',
  },
)

export const VersionSchema = t.String({ pattern: '[a-zA-Z0-9]+', minLength: 1, maxLength: 64 })

export const ChannelInfoSchema = t.Object(
  {
    ChannelName: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
    ChannelARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    ChannelType: t.Optional(t.Intersect([ChannelTypeSchema, t.Unknown()])),
    ChannelStatus: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    SingleMasterConfiguration: t.Optional(
      t.Intersect([SingleMasterConfigurationSchema, t.Unknown()]),
    ),
    Version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { description: "A structure that encapsulates a signaling channel's metadata and properties." },
)

export const DescribeSignalingChannelOutputSchema = t.Object({
  ChannelInfo: t.Optional(t.Intersect([ChannelInfoSchema, t.Unknown()])),
})

export const DeviceNameSchema = t.String({
  pattern: '[a-zA-Z0-9_.-]+',
  minLength: 1,
  maxLength: 128,
})

export const MediaTypeSchema = t.String({
  pattern: '[\\w\\-\\.\\+]+/[\\w\\-\\.\\+]+(,[\\w\\-\\.\\+]+/[\\w\\-\\.\\+]+)*',
  minLength: 1,
  maxLength: 128,
})

export const KmsKeyIdSchema = t.String({ pattern: '.+', minLength: 1, maxLength: 2048 })

export const DataRetentionInHoursSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const StreamInfoSchema = t.Object(
  {
    DeviceName: t.Optional(t.Intersect([DeviceNameSchema, t.Unknown()])),
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    MediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    Version: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([StatusSchema, t.Unknown()])),
    CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DataRetentionInHours: t.Optional(t.Intersect([DataRetentionInHoursSchema, t.Unknown()])),
  },
  { description: 'An object describing a Kinesis video stream.' },
)

export const DescribeStreamOutputSchema = t.Object({
  StreamInfo: t.Optional(t.Intersect([StreamInfoSchema, t.Unknown()])),
})

export const DataEndpointSchema = t.String()

export const GetDataEndpointOutputSchema = t.Object({
  DataEndpoint: t.Optional(t.Intersect([DataEndpointSchema, t.Unknown()])),
})

export const ChannelProtocolSchema = t.UnionEnum(['WSS', 'HTTPS', 'WEBRTC'], { default: undefined })

export const ResourceEndpointSchema = t.String()

export const ResourceEndpointListItemSchema = t.Object(
  {
    Protocol: t.Optional(t.Intersect([ChannelProtocolSchema, t.Unknown()])),
    ResourceEndpoint: t.Optional(t.Intersect([ResourceEndpointSchema, t.Unknown()])),
  },
  {
    description:
      'An object that describes the endpoint of the signaling channel returned by the <code>GetSignalingChannelEndpoint</code> API.',
  },
)

export const ResourceEndpointListSchema = t.Array(ResourceEndpointListItemSchema)

export const GetSignalingChannelEndpointOutputSchema = t.Object({
  ResourceEndpointList: t.Optional(t.Intersect([ResourceEndpointListSchema, t.Unknown()])),
})

export const ListOfProtocolsSchema = t.Array(ChannelProtocolSchema, { minItems: 1, maxItems: 5 })

export const ChannelRoleSchema = t.UnionEnum(['MASTER', 'VIEWER'], { default: undefined })

export const ChannelInfoListSchema = t.Array(ChannelInfoSchema)

export const ListSignalingChannelsOutputSchema = t.Object({
  ChannelInfoList: t.Optional(t.Intersect([ChannelInfoListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ComparisonOperatorSchema = t.Literal('BEGINS_WITH')

export const StreamInfoListSchema = t.Array(StreamInfoSchema)

export const ListStreamsOutputSchema = t.Object({
  StreamInfoList: t.Optional(t.Intersect([StreamInfoListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const ResourceTagsSchema = t.Record(t.String(), TagValueSchema, {
  minProperties: 1,
  maxProperties: 50,
})

export const ListTagsForResourceOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([ResourceTagsSchema, t.Unknown()])),
})

export const ListTagsForStreamOutputSchema = t.Object({
  NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([ResourceTagsSchema, t.Unknown()])),
})

export const InvalidResourceFormatExceptionSchema = t.Unknown()

export const StartEdgeConfigurationUpdateOutputSchema = t.Object({
  StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
  StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  LastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  SyncStatus: t.Optional(t.Intersect([SyncStatusSchema, t.Unknown()])),
  FailedStatusDetails: t.Optional(t.Intersect([FailedStatusDetailsSchema, t.Unknown()])),
  EdgeConfig: t.Optional(t.Intersect([EdgeConfigSchema, t.Unknown()])),
})

export const NoDataRetentionExceptionSchema = t.Unknown()

export const TagResourceOutputSchema = t.Object({})

export const TagStreamOutputSchema = t.Object({})

export const UntagResourceOutputSchema = t.Object({})

export const UntagStreamOutputSchema = t.Object({})

export const UpdateDataRetentionOutputSchema = t.Object({})

export const UpdateImageGenerationConfigurationOutputSchema = t.Object({})

export const UpdateMediaStorageConfigurationOutputSchema = t.Object({})

export const UpdateNotificationConfigurationOutputSchema = t.Object({})

export const UpdateSignalingChannelOutputSchema = t.Object({})

export const UpdateStreamOutputSchema = t.Object({})

export const APINameSchema = t.UnionEnum(
  [
    'PUT_MEDIA',
    'GET_MEDIA',
    'LIST_FRAGMENTS',
    'GET_MEDIA_FOR_FRAGMENT_LIST',
    'GET_HLS_STREAMING_SESSION_URL',
    'GET_DASH_STREAMING_SESSION_URL',
    'GET_CLIP',
    'GET_IMAGES',
  ],
  { default: undefined },
)

export const ChannelNameConditionSchema = t.Object(
  {
    ComparisonOperator: t.Optional(t.Intersect([ComparisonOperatorSchema, t.Unknown()])),
    ComparisonValue: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
  },
  {
    description:
      'An optional input parameter for the <code>ListSignalingChannels</code> API. When this parameter is specified while invoking <code>ListSignalingChannels</code>, the API returns only the channels that satisfy a condition specified in <code>ChannelNameCondition</code>.',
  },
)

export const TagOnCreateListSchema = t.Array(TagSchema, { minItems: 0, maxItems: 50 })

export const CreateSignalingChannelInputSchema = t.Object(
  {
    ChannelName: t.Intersect([ChannelNameSchema, t.Unknown()]),
    ChannelType: t.Optional(t.Intersect([ChannelTypeSchema, t.Unknown()])),
    SingleMasterConfiguration: t.Optional(
      t.Intersect([SingleMasterConfigurationSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([TagOnCreateListSchema, t.Unknown()])),
  },
  { title: 'CreateSignalingChannelInput' },
)

export const CreateStreamInputSchema = t.Object(
  {
    DeviceName: t.Optional(t.Intersect([DeviceNameSchema, t.Unknown()])),
    StreamName: t.Intersect([StreamNameSchema, t.Unknown()]),
    MediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
    KmsKeyId: t.Optional(t.Intersect([KmsKeyIdSchema, t.Unknown()])),
    DataRetentionInHours: t.Optional(t.Intersect([DataRetentionInHoursSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([ResourceTagsSchema, t.Unknown()])),
  },
  { title: 'CreateStreamInput' },
)

export const DataRetentionChangeInHoursSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const DeleteSignalingChannelInputSchema = t.Object(
  {
    ChannelARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    CurrentVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'DeleteSignalingChannelInput' },
)

export const DeleteStreamInputSchema = t.Object(
  {
    StreamARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    CurrentVersion: t.Optional(t.Intersect([VersionSchema, t.Unknown()])),
  },
  { title: 'DeleteStreamInput' },
)

export const DescribeEdgeConfigurationInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  },
  { title: 'DescribeEdgeConfigurationInput' },
)

export const DescribeImageGenerationConfigurationInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  },
  { title: 'DescribeImageGenerationConfigurationInput' },
)

export const MappedResourceConfigurationListLimitSchema = t.Integer({ minimum: 1, maximum: 1 })

export const DescribeMappedResourceConfigurationInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([MappedResourceConfigurationListLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeMappedResourceConfigurationInput' },
)

export const DescribeMediaStorageConfigurationInputSchema = t.Object(
  {
    ChannelName: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
    ChannelARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  },
  { title: 'DescribeMediaStorageConfigurationInput' },
)

export const DescribeNotificationConfigurationInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  },
  { title: 'DescribeNotificationConfigurationInput' },
)

export const DescribeSignalingChannelInputSchema = t.Object(
  {
    ChannelName: t.Optional(t.Intersect([ChannelNameSchema, t.Unknown()])),
    ChannelARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  },
  { title: 'DescribeSignalingChannelInput' },
)

export const DescribeStreamInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
  },
  { title: 'DescribeStreamInput' },
)

export const FormatConfigKeySchema = t.Literal('JPEGQuality')

export const GetDataEndpointInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    APIName: t.Intersect([APINameSchema, t.Unknown()]),
  },
  { title: 'GetDataEndpointInput' },
)

export const SingleMasterChannelEndpointConfigurationSchema = t.Object(
  {
    Protocols: t.Optional(t.Intersect([ListOfProtocolsSchema, t.Unknown()])),
    Role: t.Optional(t.Intersect([ChannelRoleSchema, t.Unknown()])),
  },
  {
    description:
      'An object that contains the endpoint configuration for the <code>SINGLE_MASTER</code> channel type. ',
  },
)

export const GetSignalingChannelEndpointInputSchema = t.Object(
  {
    ChannelARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    SingleMasterChannelEndpointConfiguration: t.Optional(
      t.Intersect([SingleMasterChannelEndpointConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'GetSignalingChannelEndpointInput' },
)

export const ListStreamsInputLimitSchema = t.Integer({ minimum: 1, maximum: 10000 })

export const ListSignalingChannelsInputSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListStreamsInputLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    ChannelNameCondition: t.Optional(t.Intersect([ChannelNameConditionSchema, t.Unknown()])),
  },
  { title: 'ListSignalingChannelsInput' },
)

export const StreamNameConditionSchema = t.Object(
  {
    ComparisonOperator: t.Optional(t.Intersect([ComparisonOperatorSchema, t.Unknown()])),
    ComparisonValue: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
  },
  {
    description:
      'Specifies the condition that streams must satisfy to be returned when you list streams (see the <code>ListStreams</code> API). A condition has a comparison operation and a value. Currently, you can specify only the <code>BEGINS_WITH</code> operator, which finds streams whose names start with a given prefix. ',
  },
)

export const ListStreamsInputSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([ListStreamsInputLimitSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    StreamNameCondition: t.Optional(t.Intersect([StreamNameConditionSchema, t.Unknown()])),
  },
  { title: 'ListStreamsInput' },
)

export const ListTagsForResourceInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
  },
  { title: 'ListTagsForResourceInput' },
)

export const ListTagsForStreamInputSchema = t.Object(
  {
    NextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
  },
  { title: 'ListTagsForStreamInput' },
)

export const StartEdgeConfigurationUpdateInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    EdgeConfig: t.Intersect([EdgeConfigSchema, t.Unknown()]),
  },
  { title: 'StartEdgeConfigurationUpdateInput' },
)

export const TagKeyListSchema = t.Array(TagKeySchema, { minItems: 1, maxItems: 50 })

export const TagListSchema = t.Array(TagSchema, { minItems: 1, maxItems: 50 })

export const TagResourceInputSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    Tags: t.Intersect([TagListSchema, t.Unknown()]),
  },
  { title: 'TagResourceInput' },
)

export const TagStreamInputSchema = t.Object(
  {
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    Tags: t.Intersect([ResourceTagsSchema, t.Unknown()]),
  },
  { title: 'TagStreamInput' },
)

export const UntagResourceInputSchema = t.Object(
  {
    ResourceARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    TagKeyList: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagResourceInput' },
)

export const UntagStreamInputSchema = t.Object(
  {
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    TagKeyList: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  { title: 'UntagStreamInput' },
)

export const UpdateDataRetentionOperationSchema = t.UnionEnum(
  ['INCREASE_DATA_RETENTION', 'DECREASE_DATA_RETENTION'],
  { default: undefined },
)

export const UpdateDataRetentionInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    CurrentVersion: t.Intersect([VersionSchema, t.Unknown()]),
    Operation: t.Intersect([UpdateDataRetentionOperationSchema, t.Unknown()]),
    DataRetentionChangeInHours: t.Intersect([DataRetentionChangeInHoursSchema, t.Unknown()]),
  },
  { title: 'UpdateDataRetentionInput' },
)

export const UpdateImageGenerationConfigurationInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    ImageGenerationConfiguration: t.Optional(
      t.Intersect([ImageGenerationConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateImageGenerationConfigurationInput' },
)

export const UpdateMediaStorageConfigurationInputSchema = t.Object(
  {
    ChannelARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    MediaStorageConfiguration: t.Intersect([MediaStorageConfigurationSchema, t.Unknown()]),
  },
  { title: 'UpdateMediaStorageConfigurationInput' },
)

export const UpdateNotificationConfigurationInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    NotificationConfiguration: t.Optional(
      t.Intersect([NotificationConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateNotificationConfigurationInput' },
)

export const UpdateSignalingChannelInputSchema = t.Object(
  {
    ChannelARN: t.Intersect([ResourceARNSchema, t.Unknown()]),
    CurrentVersion: t.Intersect([VersionSchema, t.Unknown()]),
    SingleMasterConfiguration: t.Optional(
      t.Intersect([SingleMasterConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateSignalingChannelInput' },
)

export const UpdateStreamInputSchema = t.Object(
  {
    StreamName: t.Optional(t.Intersect([StreamNameSchema, t.Unknown()])),
    StreamARN: t.Optional(t.Intersect([ResourceARNSchema, t.Unknown()])),
    CurrentVersion: t.Intersect([VersionSchema, t.Unknown()]),
    DeviceName: t.Optional(t.Intersect([DeviceNameSchema, t.Unknown()])),
    MediaType: t.Optional(t.Intersect([MediaTypeSchema, t.Unknown()])),
  },
  { title: 'UpdateStreamInput' },
)
