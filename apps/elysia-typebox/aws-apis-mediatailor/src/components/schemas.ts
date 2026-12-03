import { t } from 'elysia'

export const StringSchema = t.String()

export const LogTypeSchema = t.Literal('AS_RUN')

export const LogTypesSchema = t.Array(LogTypeSchema)

export const ConfigureLogsForChannelResponseSchema = t.Object({
  ChannelName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  LogTypes: t.Optional(t.Intersect([LogTypesSchema, t.Unknown()])),
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const ConfigureLogsForPlaybackConfigurationResponseSchema = t.Object({
  PercentEnabled: t.Intersect([IntegerSchema, t.Unknown()]),
  PlaybackConfigurationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ChannelStateSchema = t.UnionEnum(['RUNNING', 'STOPPED'], { default: undefined })

export const TimestampUnixSchema = t.Date()

export const SlateSourceSchema = t.Object(
  {
    SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VodSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Slate VOD source configuration.' },
)

export const DashPlaylistSettingsSchema = t.Object(
  {
    ManifestWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MinBufferTimeSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    MinUpdatePeriodSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SuggestedPresentationDelaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Dash manifest configuration parameters.' },
)

export const HlsPlaylistSettingsSchema = t.Object(
  { ManifestWindowSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
  { description: 'HLS playlist configuration parameters.' },
)

export const ResponseOutputItemSchema = t.Object(
  {
    DashPlaylistSettings: t.Optional(t.Intersect([DashPlaylistSettingsSchema, t.Unknown()])),
    HlsPlaylistSettings: t.Optional(t.Intersect([HlsPlaylistSettingsSchema, t.Unknown()])),
    ManifestName: t.Intersect([StringSchema, t.Unknown()]),
    PlaybackUrl: t.Intersect([StringSchema, t.Unknown()]),
    SourceGroup: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'The output item response.' },
)

export const ResponseOutputsSchema = t.Array(ResponseOutputItemSchema)

export const MapOfStringSchema = t.Record(t.String(), StringSchema)

export const CreateChannelResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ChannelName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ChannelState: t.Optional(t.Intersect([ChannelStateSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  FillerSlate: t.Optional(t.Intersect([SlateSourceSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  Outputs: t.Optional(t.Intersect([ResponseOutputsSchema, t.Unknown()])),
  PlaybackMode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  Tier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RequestOutputItemSchema = t.Object(
  {
    DashPlaylistSettings: t.Optional(t.Intersect([DashPlaylistSettingsSchema, t.Unknown()])),
    HlsPlaylistSettings: t.Optional(t.Intersect([HlsPlaylistSettingsSchema, t.Unknown()])),
    ManifestName: t.Intersect([StringSchema, t.Unknown()]),
    SourceGroup: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'The output configuration for this channel.' },
)

export const TypeSchema = t.UnionEnum(['DASH', 'HLS'], { default: undefined })

export const HttpPackageConfigurationSchema = t.Object(
  {
    Path: t.Intersect([StringSchema, t.Unknown()]),
    SourceGroup: t.Intersect([StringSchema, t.Unknown()]),
    Type: t.Intersect([TypeSchema, t.Unknown()]),
  },
  { description: 'The HTTP package configuration properties for the requested VOD source.' },
)

export const HttpPackageConfigurationsSchema = t.Array(HttpPackageConfigurationSchema, {
  description: "The VOD source's HTTP package configuration settings.",
})

export const CreateLiveSourceResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  HttpPackageConfigurations: t.Optional(
    t.Intersect([HttpPackageConfigurationsSchema, t.Unknown()]),
  ),
  LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  LiveSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const OperatorSchema = t.Literal('EQUALS')

export const AvailMatchingCriteriaSchema = t.Object(
  {
    DynamicVariable: t.Intersect([StringSchema, t.Unknown()]),
    Operator: t.Intersect([OperatorSchema, t.Unknown()]),
  },
  {
    description:
      "<p>MediaTailor only places (consumes) prefetched ads if the ad break meets the criteria defined by the dynamic variables. This gives you granular control over which ad break to place the prefetched ads into.</p> <p>As an example, let's say that you set <code>DynamicVariable</code> to <code>scte.event_id</code> and <code>Operator</code> to <code>EQUALS</code>, and your playback configuration has an ADS URL of <code>https://my.ads.server.com/path?&amp;podId=[scte.avail_num]&amp;event=[scte.event_id]&amp;duration=[session.avail_duration_secs]</code>. And the prefetch request to the ADS contains these values <code>https://my.ads.server.com/path?&amp;podId=3&amp;event=my-awesome-event&amp;duration=30</code>. MediaTailor will only insert the prefetched ads into the ad break if has a SCTE marker with an event id of <code>my-awesome-event</code>, since it must match the event id that MediaTailor uses to query the ADS.</p> <p>You can specify up to five <code>AvailMatchingCriteria</code>. If you specify multiple <code>AvailMatchingCriteria</code>, MediaTailor combines them to match using a logical <code>AND</code>. You can model logical <code>OR</code> combinations by creating multiple prefetch schedules.</p>",
  },
)

export const ListOfAvailMatchingCriteriaSchema = t.Array(AvailMatchingCriteriaSchema)

export const PrefetchConsumptionSchema = t.Object(
  {
    AvailMatchingCriteria: t.Optional(
      t.Intersect([ListOfAvailMatchingCriteriaSchema, t.Unknown()]),
    ),
    EndTime: t.Intersect([TimestampUnixSchema, t.Unknown()]),
    StartTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains settings that determine how and when that MediaTailor places prefetched ads into upcoming ad breaks.',
  },
)

export const PrefetchRetrievalSchema = t.Object(
  {
    DynamicVariables: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    EndTime: t.Intersect([TimestampUnixSchema, t.Unknown()]),
    StartTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains settings governing when MediaTailor prefetches ads, and which dynamic variables that MediaTailor includes in the request to the ad decision server.',
  },
)

export const CreatePrefetchScheduleResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Consumption: t.Optional(t.Intersect([PrefetchConsumptionSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PlaybackConfigurationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Retrieval: t.Optional(t.Intersect([PrefetchRetrievalSchema, t.Unknown()])),
  StreamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const MessageTypeSchema = t.UnionEnum(['SPLICE_INSERT', 'TIME_SIGNAL'], {
  default: undefined,
})

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const SpliceInsertMessageSchema = t.Object(
  {
    AvailNum: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    AvailsExpected: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    SpliceEventId: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    UniqueProgramId: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'Splice insert message configuration.' },
)

export const Integer2Schema = t.Integer({ maximum: 9007199254740991 })

export const String2Schema = t.String()

export const SegmentationDescriptorSchema = t.Object(
  {
    SegmentNum: t.Optional(t.Intersect([Integer2Schema, t.Unknown()])),
    SegmentationEventId: t.Optional(t.Intersect([Integer2Schema, t.Unknown()])),
    SegmentationTypeId: t.Optional(t.Intersect([Integer2Schema, t.Unknown()])),
    SegmentationUpid: t.Optional(t.Intersect([String2Schema, t.Unknown()])),
    SegmentationUpidType: t.Optional(t.Intersect([Integer2Schema, t.Unknown()])),
    SegmentsExpected: t.Optional(t.Intersect([Integer2Schema, t.Unknown()])),
    SubSegmentNum: t.Optional(t.Intersect([Integer2Schema, t.Unknown()])),
    SubSegmentsExpected: t.Optional(t.Intersect([Integer2Schema, t.Unknown()])),
  },
  {
    description:
      "<p>The <code>segmentation_descriptor</code> message can contain advanced metadata fields, like content identifiers, to convey a wide range of information about the ad break. MediaTailor writes the ad metadata in the egress manifest as part of the <code>EXT-X-DATERANGE</code> or <code>EventStream</code> ad marker's SCTE-35 data.</p> <p> <code>segmentation_descriptor</code> messages must be sent with the <code>time_signal</code> message type.</p> <p>See the <code>segmentation_descriptor()</code> table of the 2022 SCTE-35 specification for more information.</p>",
  },
)

export const SegmentationDescriptorListSchema = t.Array(SegmentationDescriptorSchema)

export const TimeSignalMessageSchema = t.Object(
  {
    SegmentationDescriptors: t.Optional(
      t.Intersect([SegmentationDescriptorListSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>The SCTE-35 <code>time_signal</code> message can be sent with one or more <code>segmentation_descriptor</code> messages. A <code>time_signal</code> message can be sent only if a single <code>segmentation_descriptor</code> message is sent.</p> <p>The <code>time_signal</code> message contains only the <code>splice_time</code> field which is constructed using a given presentation timestamp. When sending a <code>time_signal</code> message, the <code>splice_command_type</code> field in the <code>splice_info_section</code> message is set to 6 (0x06).</p> <p>See the <code>time_signal()</code> table of the 2022 SCTE-35 specification for more information.</p>',
  },
)

export const AdBreakSchema = t.Object(
  {
    MessageType: t.Optional(t.Intersect([MessageTypeSchema, t.Unknown()])),
    OffsetMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Slate: t.Optional(t.Intersect([SlateSourceSchema, t.Unknown()])),
    SpliceInsertMessage: t.Optional(t.Intersect([SpliceInsertMessageSchema, t.Unknown()])),
    TimeSignalMessage: t.Optional(t.Intersect([TimeSignalMessageSchema, t.Unknown()])),
  },
  { description: 'Ad break configuration parameters.' },
)

export const ListOfAdBreakSchema = t.Array(AdBreakSchema)

export const ClipRangeSchema = t.Object(
  { EndOffsetMillis: t.Intersect([LongSchema, t.Unknown()]) },
  { description: 'Clip range configuration for the VOD source associated with the program.' },
)

export const CreateProgramResponseSchema = t.Object({
  AdBreaks: t.Optional(t.Intersect([ListOfAdBreakSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ChannelName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClipRange: t.Optional(t.Intersect([ClipRangeSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  DurationMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  LiveSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ProgramName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ScheduledStartTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VodSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const RelativePositionSchema = t.UnionEnum(['BEFORE_PROGRAM', 'AFTER_PROGRAM'], {
  default: undefined,
})

export const TransitionSchema = t.Object(
  {
    DurationMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    RelativePosition: t.Intersect([RelativePositionSchema, t.Unknown()]),
    RelativeProgram: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScheduledStartTimeMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    Type: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Program transition configuration.' },
)

export const AccessTypeSchema = t.UnionEnum(['S3_SIGV4', 'SECRETS_MANAGER_ACCESS_TOKEN'], {
  default: undefined,
})

export const SecretsManagerAccessTokenConfigurationSchema = t.Object(
  {
    HeaderName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SecretStringKey: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'AWS Secrets Manager access token configuration parameters. For information about Secrets Manager access token authentication, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-access-configuration-access-token.html">Working with AWS Secrets Manager access token authentication</a>.',
  },
)

export const AccessConfigurationSchema = t.Object(
  {
    AccessType: t.Optional(t.Intersect([AccessTypeSchema, t.Unknown()])),
    SecretsManagerAccessTokenConfiguration: t.Optional(
      t.Intersect([SecretsManagerAccessTokenConfigurationSchema, t.Unknown()]),
    ),
  },
  { description: 'Access configuration parameters.' },
)

export const DefaultSegmentDeliveryConfigurationSchema = t.Object(
  { BaseUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  {
    description:
      "The optional configuration for a server that serves segments. Use this if you want the segment delivery server to be different from the source location server. For example, you can configure your source location server to be an origination server, such as MediaPackage, and the segment delivery server to be a content delivery network (CDN), such as CloudFront. If you don't specify a segment delivery server, then the source location server is used.",
  },
)

export const HttpConfigurationSchema = t.Object(
  { BaseUrl: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'The HTTP configuration for the source location.' },
)

export const SegmentDeliveryConfigurationSchema = t.Object(
  {
    BaseUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The segment delivery configuration settings.' },
)

export const ListOfSegmentDeliveryConfigurationSchema = t.Array(SegmentDeliveryConfigurationSchema)

export const CreateSourceLocationResponseSchema = t.Object({
  AccessConfiguration: t.Optional(t.Intersect([AccessConfigurationSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  DefaultSegmentDeliveryConfiguration: t.Optional(
    t.Intersect([DefaultSegmentDeliveryConfigurationSchema, t.Unknown()]),
  ),
  HttpConfiguration: t.Optional(t.Intersect([HttpConfigurationSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  SegmentDeliveryConfigurations: t.Optional(
    t.Intersect([ListOfSegmentDeliveryConfigurationSchema, t.Unknown()]),
  ),
  SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const CreateVodSourceResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  HttpPackageConfigurations: t.Optional(
    t.Intersect([HttpPackageConfigurationsSchema, t.Unknown()]),
  ),
  LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  VodSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DeleteChannelResponseSchema = t.Object({})

export const DeleteChannelPolicyResponseSchema = t.Object({})

export const DeleteLiveSourceResponseSchema = t.Object({})

export const DeletePlaybackConfigurationResponseSchema = t.Object({})

export const DeletePrefetchScheduleResponseSchema = t.Object({})

export const DeleteProgramResponseSchema = t.Object({})

export const DeleteSourceLocationResponseSchema = t.Object({})

export const DeleteVodSourceResponseSchema = t.Object({})

export const LogConfigurationForChannelSchema = t.Object(
  { LogTypes: t.Optional(t.Intersect([LogTypesSchema, t.Unknown()])) },
  { description: 'The log configuration for the channel.' },
)

export const DescribeChannelResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ChannelName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ChannelState: t.Optional(t.Intersect([ChannelStateSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  FillerSlate: t.Optional(t.Intersect([SlateSourceSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  LogConfiguration: t.Intersect([LogConfigurationForChannelSchema, t.Unknown()]),
  Outputs: t.Optional(t.Intersect([ResponseOutputsSchema, t.Unknown()])),
  PlaybackMode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  Tier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeLiveSourceResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  HttpPackageConfigurations: t.Optional(
    t.Intersect([HttpPackageConfigurationsSchema, t.Unknown()]),
  ),
  LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  LiveSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const Long2Schema = t.Integer({ maximum: 9007199254740991 })

export const DescribeProgramResponseSchema = t.Object({
  AdBreaks: t.Optional(t.Intersect([ListOfAdBreakSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ChannelName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClipRange: t.Optional(t.Intersect([ClipRangeSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  DurationMillis: t.Optional(t.Intersect([Long2Schema, t.Unknown()])),
  LiveSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ProgramName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ScheduledStartTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VodSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const DescribeSourceLocationResponseSchema = t.Object({
  AccessConfiguration: t.Optional(t.Intersect([AccessConfigurationSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  DefaultSegmentDeliveryConfiguration: t.Optional(
    t.Intersect([DefaultSegmentDeliveryConfigurationSchema, t.Unknown()]),
  ),
  HttpConfiguration: t.Optional(t.Intersect([HttpConfigurationSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  SegmentDeliveryConfigurations: t.Optional(
    t.Intersect([ListOfSegmentDeliveryConfigurationSchema, t.Unknown()]),
  ),
  SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const DescribeVodSourceResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  HttpPackageConfigurations: t.Optional(
    t.Intersect([HttpPackageConfigurationsSchema, t.Unknown()]),
  ),
  LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  VodSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetChannelPolicyResponseSchema = t.Object({
  Policy: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ScheduleAdBreakSchema = t.Object(
  {
    ApproximateDurationSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ApproximateStartTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VodSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: "The schedule's ad break properties." },
)

export const ListOfScheduleAdBreakSchema = t.Array(ScheduleAdBreakSchema)

export const ScheduleEntryTypeSchema = t.UnionEnum(['PROGRAM', 'FILLER_SLATE'], {
  default: undefined,
})

export const ScheduleEntrySchema = t.Object(
  {
    ApproximateDurationSeconds: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ApproximateStartTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    Arn: t.Intersect([StringSchema, t.Unknown()]),
    ChannelName: t.Intersect([StringSchema, t.Unknown()]),
    LiveSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ProgramName: t.Intersect([StringSchema, t.Unknown()]),
    ScheduleAdBreaks: t.Optional(t.Intersect([ListOfScheduleAdBreakSchema, t.Unknown()])),
    ScheduleEntryType: t.Optional(t.Intersect([ScheduleEntryTypeSchema, t.Unknown()])),
    SourceLocationName: t.Intersect([StringSchema, t.Unknown()]),
    VodSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The properties for a schedule.' },
)

export const ListOfScheduleEntrySchema = t.Array(ScheduleEntrySchema)

export const GetChannelScheduleResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfScheduleEntrySchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ModeSchema = t.UnionEnum(['OFF', 'BEHIND_LIVE_EDGE'], { default: undefined })

export const AvailSuppressionSchema = t.Object(
  {
    Mode: t.Optional(t.Intersect([ModeSchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration for avail suppression, also known as ad suppression. For more information about ad suppression, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/ad-behavior.html">Ad Suppression</a>.',
  },
)

export const BumperSchema = t.Object(
  {
    EndUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StartUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration for bumpers. Bumpers are short audio or video clips that play at the start or before the end of an ad break. To learn more about bumpers, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/bumpers.html">Bumpers</a>.',
  },
)

export const CdnConfigurationSchema = t.Object(
  {
    AdSegmentUrlPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ContentSegmentUrlPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The configuration for using a content delivery network (CDN), like Amazon CloudFront, for content and ad segment management.',
  },
)

export const ConfigurationAliasesResponseSchema = t.Record(t.String(), MapOfStringSchema, {
  description: 'The predefined aliases for dynamic variables.',
})

export const OriginManifestTypeSchema = t.UnionEnum(['SINGLE_PERIOD', 'MULTI_PERIOD'], {
  default: undefined,
})

export const DashConfigurationSchema = t.Object(
  {
    ManifestEndpointPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MpdLocation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OriginManifestType: t.Optional(t.Intersect([OriginManifestTypeSchema, t.Unknown()])),
  },
  { description: 'The configuration for DASH content.' },
)

export const HlsConfigurationSchema = t.Object(
  { ManifestEndpointPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])) },
  { description: 'The configuration for HLS content.' },
)

export const LivePreRollConfigurationSchema = t.Object(
  {
    AdDecisionServerUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  { description: 'The configuration for pre-roll ad insertion.' },
)

export const LogConfigurationSchema = t.Object(
  { PercentEnabled: t.Intersect([IntegerSchema, t.Unknown()]) },
  { description: 'Returns Amazon CloudWatch log settings for a playback configuration.' },
)

export const BooleanSchema = t.Boolean()

export const AdMarkerPassthroughSchema = t.Object(
  { Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])) },
  {
    description:
      '<p>For HLS, when set to <code>true</code>, MediaTailor passes through <code>EXT-X-CUE-IN</code>, <code>EXT-X-CUE-OUT</code>, and <code>EXT-X-SPLICEPOINT-SCTE35</code> ad markers from the origin manifest to the MediaTailor personalized manifest.</p> <p>No logic is applied to these ad markers. For example, if <code>EXT-X-CUE-OUT</code> has a value of <code>60</code>, but no ads are filled for that ad break, MediaTailor will not set the value to <code>0</code>.</p>',
  },
)

export const ManifestProcessingRulesSchema = t.Object(
  { AdMarkerPassthrough: t.Optional(t.Intersect([AdMarkerPassthroughSchema, t.Unknown()])) },
  {
    description:
      'The configuration for manifest processing rules. Manifest processing rules enable customization of the personalized manifests created by MediaTailor.',
  },
)

export const IntegerMin1Schema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const GetPlaybackConfigurationResponseSchema = t.Object({
  AdDecisionServerUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AvailSuppression: t.Optional(t.Intersect([AvailSuppressionSchema, t.Unknown()])),
  Bumper: t.Optional(t.Intersect([BumperSchema, t.Unknown()])),
  CdnConfiguration: t.Optional(t.Intersect([CdnConfigurationSchema, t.Unknown()])),
  ConfigurationAliases: t.Optional(t.Intersect([ConfigurationAliasesResponseSchema, t.Unknown()])),
  DashConfiguration: t.Optional(t.Intersect([DashConfigurationSchema, t.Unknown()])),
  HlsConfiguration: t.Optional(t.Intersect([HlsConfigurationSchema, t.Unknown()])),
  LivePreRollConfiguration: t.Optional(t.Intersect([LivePreRollConfigurationSchema, t.Unknown()])),
  LogConfiguration: t.Optional(t.Intersect([LogConfigurationSchema, t.Unknown()])),
  ManifestProcessingRules: t.Optional(t.Intersect([ManifestProcessingRulesSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PersonalizationThresholdSeconds: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
  PlaybackConfigurationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PlaybackEndpointPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SessionInitializationEndpointPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SlateAdUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  TranscodeProfileName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VideoContentSourceUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const GetPrefetchScheduleResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Consumption: t.Optional(t.Intersect([PrefetchConsumptionSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PlaybackConfigurationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Retrieval: t.Optional(t.Intersect([PrefetchRetrievalSchema, t.Unknown()])),
  StreamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListOfStringSchema = t.Array(StringSchema)

export const AlertSchema = t.Object(
  {
    AlertCode: t.Intersect([StringSchema, t.Unknown()]),
    AlertMessage: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampUnixSchema, t.Unknown()]),
    RelatedResourceArns: t.Intersect([ListOfStringSchema, t.Unknown()]),
    ResourceArn: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Alert configuration parameters.' },
)

export const ListOfAlertSchema = t.Array(AlertSchema)

export const ListAlertsResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfAlertSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ChannelSchema = t.Object(
  {
    Arn: t.Intersect([StringSchema, t.Unknown()]),
    ChannelName: t.Intersect([StringSchema, t.Unknown()]),
    ChannelState: t.Intersect([StringSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    FillerSlate: t.Optional(t.Intersect([SlateSourceSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    LogConfiguration: t.Intersect([LogConfigurationForChannelSchema, t.Unknown()]),
    Outputs: t.Intersect([ResponseOutputsSchema, t.Unknown()]),
    PlaybackMode: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    Tier: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'The configuration parameters for a channel. For information about MediaTailor channels, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-channels.html">Working with channels</a> in the <i>MediaTailor User Guide</i>.',
  },
)

export const ListOfChannelSchema = t.Array(ChannelSchema)

export const ListChannelsResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfChannelSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const LiveSourceSchema = t.Object(
  {
    Arn: t.Intersect([StringSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    HttpPackageConfigurations: t.Intersect([HttpPackageConfigurationsSchema, t.Unknown()]),
    LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    LiveSourceName: t.Intersect([StringSchema, t.Unknown()]),
    SourceLocationName: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  { description: 'Live source configuration parameters.' },
)

export const ListOfLiveSourceSchema = t.Array(LiveSourceSchema)

export const ListLiveSourcesResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfLiveSourceSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PlaybackConfigurationSchema = t.Object(
  {
    AdDecisionServerUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailSuppression: t.Optional(t.Intersect([AvailSuppressionSchema, t.Unknown()])),
    Bumper: t.Optional(t.Intersect([BumperSchema, t.Unknown()])),
    CdnConfiguration: t.Optional(t.Intersect([CdnConfigurationSchema, t.Unknown()])),
    ConfigurationAliases: t.Optional(
      t.Intersect([ConfigurationAliasesResponseSchema, t.Unknown()]),
    ),
    DashConfiguration: t.Optional(t.Intersect([DashConfigurationSchema, t.Unknown()])),
    HlsConfiguration: t.Optional(t.Intersect([HlsConfigurationSchema, t.Unknown()])),
    LivePreRollConfiguration: t.Optional(
      t.Intersect([LivePreRollConfigurationSchema, t.Unknown()]),
    ),
    LogConfiguration: t.Optional(t.Intersect([LogConfigurationSchema, t.Unknown()])),
    ManifestProcessingRules: t.Optional(t.Intersect([ManifestProcessingRulesSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PersonalizationThresholdSeconds: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    PlaybackConfigurationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    PlaybackEndpointPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SessionInitializationEndpointPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SlateAdUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TranscodeProfileName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VideoContentSourceUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A playback configuration. For information about MediaTailor configurations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/configurations.html">Working with configurations in AWS Elemental MediaTailor</a>.',
  },
)

export const ListOfPlaybackConfigurationSchema = t.Array(PlaybackConfigurationSchema)

export const ListPlaybackConfigurationsResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfPlaybackConfigurationSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PrefetchScheduleSchema = t.Object(
  {
    Arn: t.Intersect([StringSchema, t.Unknown()]),
    Consumption: t.Intersect([PrefetchConsumptionSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    PlaybackConfigurationName: t.Intersect([StringSchema, t.Unknown()]),
    Retrieval: t.Intersect([PrefetchRetrievalSchema, t.Unknown()]),
    StreamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/prefetching-ads.html">Using ad prefetching</a> in the <i>MediaTailor User Guide</i>.',
  },
)

export const ListOfPrefetchScheduleSchema = t.Array(PrefetchScheduleSchema)

export const ListPrefetchSchedulesResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfPrefetchScheduleSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const SourceLocationSchema = t.Object(
  {
    AccessConfiguration: t.Optional(t.Intersect([AccessConfigurationSchema, t.Unknown()])),
    Arn: t.Intersect([StringSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    DefaultSegmentDeliveryConfiguration: t.Optional(
      t.Intersect([DefaultSegmentDeliveryConfigurationSchema, t.Unknown()]),
    ),
    HttpConfiguration: t.Intersect([HttpConfigurationSchema, t.Unknown()]),
    LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    SegmentDeliveryConfigurations: t.Optional(
      t.Intersect([ListOfSegmentDeliveryConfigurationSchema, t.Unknown()]),
    ),
    SourceLocationName: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  {
    description:
      'A source location is a container for sources. For more information about source locations, see <a href="https://docs.aws.amazon.com/mediatailor/latest/ug/channel-assembly-source-locations.html">Working with source locations</a> in the <i>MediaTailor User Guide</i>.',
  },
)

export const ListOfSourceLocationSchema = t.Array(SourceLocationSchema)

export const ListSourceLocationsResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfSourceLocationSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const BadRequestExceptionSchema = t.Unknown()

export const VodSourceSchema = t.Object(
  {
    Arn: t.Intersect([StringSchema, t.Unknown()]),
    CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    HttpPackageConfigurations: t.Intersect([HttpPackageConfigurationsSchema, t.Unknown()]),
    LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
    SourceLocationName: t.Intersect([StringSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    VodSourceName: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'VOD source configuration parameters.' },
)

export const ListOfVodSourceSchema = t.Array(VodSourceSchema)

export const ListVodSourcesResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ListOfVodSourceSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const PutChannelPolicyResponseSchema = t.Object({})

export const PutPlaybackConfigurationResponseSchema = t.Object({
  AdDecisionServerUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  AvailSuppression: t.Optional(t.Intersect([AvailSuppressionSchema, t.Unknown()])),
  Bumper: t.Optional(t.Intersect([BumperSchema, t.Unknown()])),
  CdnConfiguration: t.Optional(t.Intersect([CdnConfigurationSchema, t.Unknown()])),
  ConfigurationAliases: t.Optional(t.Intersect([ConfigurationAliasesResponseSchema, t.Unknown()])),
  DashConfiguration: t.Optional(t.Intersect([DashConfigurationSchema, t.Unknown()])),
  HlsConfiguration: t.Optional(t.Intersect([HlsConfigurationSchema, t.Unknown()])),
  LivePreRollConfiguration: t.Optional(t.Intersect([LivePreRollConfigurationSchema, t.Unknown()])),
  LogConfiguration: t.Optional(t.Intersect([LogConfigurationSchema, t.Unknown()])),
  ManifestProcessingRules: t.Optional(t.Intersect([ManifestProcessingRulesSchema, t.Unknown()])),
  Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PersonalizationThresholdSeconds: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
  PlaybackConfigurationArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  PlaybackEndpointPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SessionInitializationEndpointPrefix: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SlateAdUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  TranscodeProfileName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VideoContentSourceUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const StartChannelResponseSchema = t.Object({})

export const StopChannelResponseSchema = t.Object({})

export const UpdateChannelResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ChannelName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ChannelState: t.Optional(t.Intersect([ChannelStateSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  FillerSlate: t.Optional(t.Intersect([SlateSourceSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  Outputs: t.Optional(t.Intersect([ResponseOutputsSchema, t.Unknown()])),
  PlaybackMode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  Tier: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateLiveSourceResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  HttpPackageConfigurations: t.Optional(
    t.Intersect([HttpPackageConfigurationsSchema, t.Unknown()]),
  ),
  LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  LiveSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const UpdateProgramResponseSchema = t.Object({
  AdBreaks: t.Optional(t.Intersect([ListOfAdBreakSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ChannelName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ClipRange: t.Optional(t.Intersect([ClipRangeSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  DurationMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  LiveSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ProgramName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  ScheduledStartTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  VodSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const UpdateProgramTransitionSchema = t.Object(
  {
    DurationMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    ScheduledStartTimeMillis: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { description: 'Program transition configuration.' },
)

export const UpdateSourceLocationResponseSchema = t.Object({
  AccessConfiguration: t.Optional(t.Intersect([AccessConfigurationSchema, t.Unknown()])),
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  DefaultSegmentDeliveryConfiguration: t.Optional(
    t.Intersect([DefaultSegmentDeliveryConfigurationSchema, t.Unknown()]),
  ),
  HttpConfiguration: t.Optional(t.Intersect([HttpConfigurationSchema, t.Unknown()])),
  LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  SegmentDeliveryConfigurations: t.Optional(
    t.Intersect([ListOfSegmentDeliveryConfigurationSchema, t.Unknown()]),
  ),
  SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
})

export const UpdateVodSourceResponseSchema = t.Object({
  Arn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  CreationTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  HttpPackageConfigurations: t.Optional(
    t.Intersect([HttpPackageConfigurationsSchema, t.Unknown()]),
  ),
  LastModifiedTime: t.Optional(t.Intersect([TimestampUnixSchema, t.Unknown()])),
  SourceLocationName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  VodSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
})

export const ConfigurationAliasesRequestSchema = t.Record(t.String(), MapOfStringSchema, {
  description: 'The predefined aliases for dynamic variables.',
})

export const ConfigureLogsForChannelRequestSchema = t.Object(
  {
    ChannelName: t.Intersect([StringSchema, t.Unknown()]),
    LogTypes: t.Intersect([LogTypesSchema, t.Unknown()]),
  },
  { title: 'ConfigureLogsForChannelRequest' },
)

export const ConfigureLogsForPlaybackConfigurationRequestSchema = t.Object(
  {
    PercentEnabled: t.Intersect([IntegerSchema, t.Unknown()]),
    PlaybackConfigurationName: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'ConfigureLogsForPlaybackConfigurationRequest',
    description: 'Configures Amazon CloudWatch log settings for a playback configuration.',
  },
)

export const RequestOutputsSchema = t.Array(RequestOutputItemSchema, {
  description: 'An object that represents an object in the CreateChannel request.',
})

export const PlaybackModeSchema = t.UnionEnum(['LOOP', 'LINEAR'], { default: undefined })

export const TierSchema = t.UnionEnum(['BASIC', 'STANDARD'], { default: undefined })

export const CreateChannelRequestSchema = t.Object(
  {
    FillerSlate: t.Optional(t.Intersect([SlateSourceSchema, t.Unknown()])),
    Outputs: t.Intersect([RequestOutputsSchema, t.Unknown()]),
    PlaybackMode: t.Intersect([PlaybackModeSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    Tier: t.Optional(t.Intersect([TierSchema, t.Unknown()])),
  },
  { title: 'CreateChannelRequest' },
)

export const CreateLiveSourceRequestSchema = t.Object(
  {
    HttpPackageConfigurations: t.Intersect([HttpPackageConfigurationsSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  { title: 'CreateLiveSourceRequest' },
)

export const CreatePrefetchScheduleRequestSchema = t.Object(
  {
    Consumption: t.Intersect([PrefetchConsumptionSchema, t.Unknown()]),
    Retrieval: t.Intersect([PrefetchRetrievalSchema, t.Unknown()]),
    StreamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreatePrefetchScheduleRequest' },
)

export const ScheduleConfigurationSchema = t.Object(
  {
    ClipRange: t.Optional(t.Intersect([ClipRangeSchema, t.Unknown()])),
    Transition: t.Intersect([TransitionSchema, t.Unknown()]),
  },
  {
    description:
      'Schedule configuration parameters. A channel must be stopped before changes can be made to the schedule.',
  },
)

export const CreateProgramRequestSchema = t.Object(
  {
    AdBreaks: t.Optional(t.Intersect([ListOfAdBreakSchema, t.Unknown()])),
    LiveSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ScheduleConfiguration: t.Intersect([ScheduleConfigurationSchema, t.Unknown()]),
    SourceLocationName: t.Intersect([StringSchema, t.Unknown()]),
    VodSourceName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'CreateProgramRequest' },
)

export const CreateSourceLocationRequestSchema = t.Object(
  {
    AccessConfiguration: t.Optional(t.Intersect([AccessConfigurationSchema, t.Unknown()])),
    DefaultSegmentDeliveryConfiguration: t.Optional(
      t.Intersect([DefaultSegmentDeliveryConfigurationSchema, t.Unknown()]),
    ),
    HttpConfiguration: t.Intersect([HttpConfigurationSchema, t.Unknown()]),
    SegmentDeliveryConfigurations: t.Optional(
      t.Intersect([ListOfSegmentDeliveryConfigurationSchema, t.Unknown()]),
    ),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  { title: 'CreateSourceLocationRequest' },
)

export const CreateVodSourceRequestSchema = t.Object(
  {
    HttpPackageConfigurations: t.Intersect([HttpPackageConfigurationsSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
  },
  { title: 'CreateVodSourceRequest' },
)

export const DashConfigurationForPutSchema = t.Object(
  {
    MpdLocation: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OriginManifestType: t.Optional(t.Intersect([OriginManifestTypeSchema, t.Unknown()])),
  },
  { description: 'The configuration for DASH PUT operations.' },
)

export const DeleteChannelPolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteChannelPolicyRequest' },
)

export const DeleteChannelRequestSchema = t.Object({}, { title: 'DeleteChannelRequest' })

export const DeleteLiveSourceRequestSchema = t.Object({}, { title: 'DeleteLiveSourceRequest' })

export const DeletePlaybackConfigurationRequestSchema = t.Object(
  {},
  { title: 'DeletePlaybackConfigurationRequest' },
)

export const DeletePrefetchScheduleRequestSchema = t.Object(
  {},
  { title: 'DeletePrefetchScheduleRequest' },
)

export const DeleteProgramRequestSchema = t.Object({}, { title: 'DeleteProgramRequest' })

export const DeleteSourceLocationRequestSchema = t.Object(
  {},
  { title: 'DeleteSourceLocationRequest' },
)

export const DeleteVodSourceRequestSchema = t.Object({}, { title: 'DeleteVodSourceRequest' })

export const DescribeChannelRequestSchema = t.Object({}, { title: 'DescribeChannelRequest' })

export const DescribeLiveSourceRequestSchema = t.Object({}, { title: 'DescribeLiveSourceRequest' })

export const DescribeProgramRequestSchema = t.Object({}, { title: 'DescribeProgramRequest' })

export const DescribeSourceLocationRequestSchema = t.Object(
  {},
  { title: 'DescribeSourceLocationRequest' },
)

export const DescribeVodSourceRequestSchema = t.Object({}, { title: 'DescribeVodSourceRequest' })

export const GetChannelPolicyRequestSchema = t.Object({}, { title: 'GetChannelPolicyRequest' })

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const GetChannelScheduleRequestSchema = t.Object({}, { title: 'GetChannelScheduleRequest' })

export const GetPlaybackConfigurationRequestSchema = t.Object(
  {},
  { title: 'GetPlaybackConfigurationRequest' },
)

export const GetPrefetchScheduleRequestSchema = t.Object(
  {},
  { title: 'GetPrefetchScheduleRequest' },
)

export const ListAlertsRequestSchema = t.Object({}, { title: 'ListAlertsRequest' })

export const ListChannelsRequestSchema = t.Object({}, { title: 'ListChannelsRequest' })

export const ListLiveSourcesRequestSchema = t.Object({}, { title: 'ListLiveSourcesRequest' })

export const ListPlaybackConfigurationsRequestSchema = t.Object(
  {},
  { title: 'ListPlaybackConfigurationsRequest' },
)

export const IntegerMin1Max100Schema = t.Integer({ minimum: 1, maximum: 100 })

export const ListPrefetchSchedulesRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([IntegerMin1Max100Schema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    StreamId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListPrefetchSchedulesRequest' },
)

export const ListSourceLocationsRequestSchema = t.Object(
  {},
  { title: 'ListSourceLocationsRequest' },
)

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  { title: 'ListTagsForResourceRequest' },
)

export const ListVodSourcesRequestSchema = t.Object({}, { title: 'ListVodSourcesRequest' })

export const PutChannelPolicyRequestSchema = t.Object(
  { Policy: t.Intersect([StringSchema, t.Unknown()]) },
  { title: 'PutChannelPolicyRequest' },
)

export const PutPlaybackConfigurationRequestSchema = t.Object(
  {
    AdDecisionServerUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AvailSuppression: t.Optional(t.Intersect([AvailSuppressionSchema, t.Unknown()])),
    Bumper: t.Optional(t.Intersect([BumperSchema, t.Unknown()])),
    CdnConfiguration: t.Optional(t.Intersect([CdnConfigurationSchema, t.Unknown()])),
    ConfigurationAliases: t.Optional(t.Intersect([ConfigurationAliasesRequestSchema, t.Unknown()])),
    DashConfiguration: t.Optional(t.Intersect([DashConfigurationForPutSchema, t.Unknown()])),
    LivePreRollConfiguration: t.Optional(
      t.Intersect([LivePreRollConfigurationSchema, t.Unknown()]),
    ),
    ManifestProcessingRules: t.Optional(t.Intersect([ManifestProcessingRulesSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    PersonalizationThresholdSeconds: t.Optional(t.Intersect([IntegerMin1Schema, t.Unknown()])),
    SlateAdUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Tags: t.Optional(t.Intersect([MapOfStringSchema, t.Unknown()])),
    TranscodeProfileName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    VideoContentSourceUrl: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'PutPlaybackConfigurationRequest' },
)

export const StartChannelRequestSchema = t.Object({}, { title: 'StartChannelRequest' })

export const StopChannelRequestSchema = t.Object({}, { title: 'StopChannelRequest' })

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([MapOfStringSchema, t.Unknown()]) },
  { title: 'TagResourceRequest' },
)

export const UntagResourceRequestSchema = t.Object({}, { title: 'UntagResourceRequest' })

export const UpdateChannelRequestSchema = t.Object(
  {
    FillerSlate: t.Optional(t.Intersect([SlateSourceSchema, t.Unknown()])),
    Outputs: t.Intersect([RequestOutputsSchema, t.Unknown()]),
  },
  { title: 'UpdateChannelRequest' },
)

export const UpdateLiveSourceRequestSchema = t.Object(
  { HttpPackageConfigurations: t.Intersect([HttpPackageConfigurationsSchema, t.Unknown()]) },
  { title: 'UpdateLiveSourceRequest' },
)

export const UpdateProgramScheduleConfigurationSchema = t.Object(
  {
    ClipRange: t.Optional(t.Intersect([ClipRangeSchema, t.Unknown()])),
    Transition: t.Optional(t.Intersect([UpdateProgramTransitionSchema, t.Unknown()])),
  },
  { description: 'Schedule configuration parameters.' },
)

export const UpdateProgramRequestSchema = t.Object(
  {
    AdBreaks: t.Optional(t.Intersect([ListOfAdBreakSchema, t.Unknown()])),
    ScheduleConfiguration: t.Intersect([UpdateProgramScheduleConfigurationSchema, t.Unknown()]),
  },
  { title: 'UpdateProgramRequest' },
)

export const UpdateSourceLocationRequestSchema = t.Object(
  {
    AccessConfiguration: t.Optional(t.Intersect([AccessConfigurationSchema, t.Unknown()])),
    DefaultSegmentDeliveryConfiguration: t.Optional(
      t.Intersect([DefaultSegmentDeliveryConfigurationSchema, t.Unknown()]),
    ),
    HttpConfiguration: t.Intersect([HttpConfigurationSchema, t.Unknown()]),
    SegmentDeliveryConfigurations: t.Optional(
      t.Intersect([ListOfSegmentDeliveryConfigurationSchema, t.Unknown()]),
    ),
  },
  { title: 'UpdateSourceLocationRequest' },
)

export const UpdateVodSourceRequestSchema = t.Object(
  { HttpPackageConfigurations: t.Intersect([HttpPackageConfigurationsSchema, t.Unknown()]) },
  { title: 'UpdateVodSourceRequest' },
)
